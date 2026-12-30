-- Email the recipient when a private message arrives.
-- Apply after 20261230183000_email_function_privileges.sql.
-- Redeploy the send-email Edge Function after applying this file.
-- Safe to re-run.

create table if not exists public.dm_email_notices (
  recipient_id uuid not null references public.profiles (id) on delete cascade,
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  last_notified_at timestamptz not null default now(),
  primary key (recipient_id, conversation_id)
);

alter table public.dm_email_notices enable row level security;

revoke all on table public.dm_email_notices from public, anon, authenticated;

create or replace function public.enqueue_dm_email()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  conv public.conversations%rowtype;
  recipient uuid;
  claimed uuid;
  actor_name text;
begin
  select * into conv
  from public.conversations
  where id = new.conversation_id;

  if conv.id is null then
    return new;
  end if;

  if new.sender_id = conv.user_low then
    recipient := conv.user_high;
  elsif new.sender_id = conv.user_high then
    recipient := conv.user_low;
  else
    return new;
  end if;

  if recipient is null or recipient = new.sender_id then
    return new;
  end if;
  if public.email_is_unmailable(recipient) then
    return new;
  end if;
  if public.email_hook_secret('email_hook_secret') is null then
    return new;
  end if;
  if to_regprocedure('net.http_post(text,jsonb,jsonb,jsonb,integer)') is null then
    return new;
  end if;
  if not exists (
    select 1
    from public.profiles
    where id = recipient
      and email_notifications = true
  ) then
    return new;
  end if;

  insert into public.dm_email_notices (recipient_id, conversation_id, last_notified_at)
  values (recipient, new.conversation_id, now())
  on conflict (recipient_id, conversation_id) do update
    set last_notified_at = excluded.last_notified_at
    where public.dm_email_notices.last_notified_at <= now() - interval '1 hour'
  returning recipient_id into claimed;

  if claimed is null then
    return new;
  end if;

  select display_name into actor_name
  from public.profiles
  where id = new.sender_id;

  perform public.invoke_email_hook(
    jsonb_build_object(
      'type', 'message',
      'recipient_id', recipient,
      'conversation_url', 'https://frogtradingpost.com/messages/' || new.conversation_id::text,
      'snippet', public.email_snippet(new.body),
      'actor_name', coalesce(nullif(trim(actor_name), ''), 'A keeper')
    )
  );
  return new;
exception
  when others then
    raise warning 'Direct message email enqueue failed: %', sqlerrm;
    return new;
end;
$$;

revoke all on function public.enqueue_dm_email() from public, anon, authenticated;

drop trigger if exists messages_dm_email on public.messages;
create trigger messages_dm_email
after insert on public.messages
for each row execute function public.enqueue_dm_email();
