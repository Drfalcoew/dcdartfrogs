-- Transactional email: welcome on signup, throttled reply notifications.
-- Apply after the existing community migrations.
-- Mail is sent only after the send-email Edge Function is deployed and secrets are set.
-- Safe to re-run.

do $$
begin
  create extension if not exists pg_net with schema extensions;
exception
  when others then
    raise notice 'pg_net is not available in this database: %', sqlerrm;
end;
$$;

alter table public.profiles
  add column if not exists email_notifications boolean not null default true;

alter table public.profiles
  add column if not exists last_notified_at timestamptz;

alter table public.profiles
  add column if not exists welcome_emailed_at timestamptz;

create or replace function public.protect_profile_privileges()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'UPDATE' then
    if new.id <> old.id then
      raise exception 'Profile id cannot change';
    end if;
    if new.joined_at <> old.joined_at then
      raise exception 'Joined date cannot change';
    end if;
    -- Dashboard / SQL editor sessions have no auth.uid(); members always do.
    if (new.role is distinct from old.role or new.verified_breeder is distinct from old.verified_breeder)
       and auth.uid() is not null
       and not public.is_admin() then
      raise exception 'Only an admin can change role or verified breeder status';
    end if;
    if auth.uid() is not null then
      if new.last_notified_at is distinct from old.last_notified_at then
        raise exception 'Notification timing cannot be changed';
      end if;
      if new.welcome_emailed_at is distinct from old.welcome_emailed_at then
        raise exception 'Welcome email status cannot be changed';
      end if;
    end if;
  end if;
  return new;
end;
$$;

create or replace function public.email_is_unmailable(p_user_id uuid)
returns boolean
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  member_username text;
  member_email text;
  domain text;
begin
  select username into member_username
  from public.profiles
  where id = p_user_id;

  if member_username is null then
    return true;
  end if;

  -- Existing client helper treats usernames like seed_keeper as seed accounts.
  if member_username ~* '(^|_)seed(_|$)' then
    return true;
  end if;

  select email into member_email
  from auth.users
  where id = p_user_id;

  if member_email is null or position('@' in member_email) = 0 then
    return true;
  end if;

  domain := lower(split_part(member_email, '@', 2));

  -- Live seed members use @seed.dcdartfrogs.invalid. Also skip reserved/example domains.
  if domain = 'seed.dcdartfrogs.invalid'
     or domain like '%.invalid'
     or domain in ('example.com', 'example.org', 'example.net', 'localhost', 'invalid')
     or domain like '%.example'
     or domain like '%.localhost'
     or domain like '%.test' then
    return true;
  end if;

  return false;
end;
$$;

revoke all on function public.email_is_unmailable(uuid) from public, anon, authenticated;

create or replace function public.email_hook_secret(secret_name text)
returns text
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  value text;
begin
  if to_regclass('vault.decrypted_secrets') is null then
    return null;
  end if;
  select decrypted_secret into value
  from vault.decrypted_secrets
  where name = secret_name
  limit 1;
  return nullif(trim(value), '');
exception
  when others then
    return null;
end;
$$;

revoke all on function public.email_hook_secret(text) from public, anon, authenticated;

create or replace function public.invoke_email_hook(payload jsonb)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  hook_secret text;
  project_url text;
  anon_key text;
  headers jsonb;
begin
  if to_regprocedure('net.http_post(text,jsonb,jsonb,jsonb,integer)') is null then
    raise notice 'Skipping email hook because pg_net is not installed';
    return;
  end if;

  hook_secret := public.email_hook_secret('email_hook_secret');
  if hook_secret is null then
    raise notice 'Skipping email hook because vault secret email_hook_secret is not set';
    return;
  end if;

  project_url := coalesce(
    public.email_hook_secret('email_project_url'),
    'https://ohefnbpfshsgkpzhparh.supabase.co'
  );
  anon_key := public.email_hook_secret('email_anon_key');

  headers := jsonb_build_object(
    'Content-Type', 'application/json',
    'x-email-hook-secret', hook_secret
  );
  if anon_key is not null then
    headers := headers || jsonb_build_object('apikey', anon_key);
  end if;

  perform net.http_post(
    url := rtrim(project_url, '/') || '/functions/v1/send-email',
    body := payload,
    headers := headers,
    timeout_milliseconds := 10000
  );
exception
  when others then
    raise warning 'Email hook failed: %', sqlerrm;
end;
$$;

revoke all on function public.invoke_email_hook(jsonb) from public, anon, authenticated;

create or replace function public.email_snippet(body text)
returns text
language sql
immutable
as $$
  select left(regexp_replace(coalesce(body, ''), '\s+', ' ', 'g'), 140);
$$;

create or replace function public.enqueue_welcome_email()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  claimed uuid;
begin
  if public.email_is_unmailable(new.id) then
    return new;
  end if;
  if public.email_hook_secret('email_hook_secret') is null then
    return new;
  end if;
  if to_regprocedure('net.http_post(text,jsonb,jsonb,jsonb,integer)') is null then
    return new;
  end if;

  update public.profiles
  set welcome_emailed_at = now()
  where id = new.id
    and welcome_emailed_at is null
  returning id into claimed;

  if claimed is null then
    return new;
  end if;

  perform public.invoke_email_hook(
    jsonb_build_object(
      'type', 'welcome',
      'recipient_id', new.id
    )
  );
  return new;
exception
  when others then
    raise warning 'Welcome email enqueue failed: %', sqlerrm;
    return new;
end;
$$;

drop trigger if exists profiles_welcome_email on public.profiles;
create trigger profiles_welcome_email
after insert on public.profiles
for each row execute function public.enqueue_welcome_email();

create or replace function public.enqueue_reply_email(
  recipient_id uuid,
  actor_id uuid,
  post_url text,
  snippet text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  claimed uuid;
  actor_name text;
begin
  if recipient_id is null or actor_id is null or recipient_id = actor_id then
    return;
  end if;
  if public.email_is_unmailable(recipient_id) then
    return;
  end if;
  if public.email_hook_secret('email_hook_secret') is null then
    return;
  end if;
  if to_regprocedure('net.http_post(text,jsonb,jsonb,jsonb,integer)') is null then
    return;
  end if;

  update public.profiles
  set last_notified_at = now()
  where id = recipient_id
    and email_notifications = true
    and (last_notified_at is null or last_notified_at <= now() - interval '3 hours')
  returning id into claimed;

  if claimed is null then
    return;
  end if;

  select display_name into actor_name
  from public.profiles
  where id = actor_id;

  perform public.invoke_email_hook(
    jsonb_build_object(
      'type', 'reply',
      'recipient_id', recipient_id,
      'post_url', post_url,
      'snippet', public.email_snippet(snippet),
      'actor_name', coalesce(nullif(trim(actor_name), ''), 'A keeper')
    )
  );
end;
$$;

revoke all on function public.enqueue_reply_email(uuid, uuid, text, text) from public, anon, authenticated;

create or replace function public.enqueue_wall_comment_email()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  post_author uuid;
  post_deleted timestamptz;
begin
  if new.deleted_at is not null then
    return new;
  end if;

  select author_id, deleted_at into post_author, post_deleted
  from public.wall_posts
  where id = new.post_id;

  if post_author is null or post_deleted is not null then
    return new;
  end if;

  perform public.enqueue_reply_email(
    post_author,
    new.author_id,
    'https://frogtradingpost.com/?post=' || new.post_id::text,
    new.body
  );
  return new;
exception
  when others then
    raise warning 'Wall comment email enqueue failed: %', sqlerrm;
    return new;
end;
$$;

drop trigger if exists wall_comments_reply_email on public.wall_comments;
create trigger wall_comments_reply_email
after insert on public.wall_comments
for each row execute function public.enqueue_wall_comment_email();

create or replace function public.enqueue_forum_reply_email()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  thread_author uuid;
  thread_deleted timestamptz;
begin
  if new.deleted_at is not null then
    return new;
  end if;

  select author_id, deleted_at into thread_author, thread_deleted
  from public.threads
  where id = new.thread_id;

  if thread_author is null or thread_deleted is not null then
    return new;
  end if;

  perform public.enqueue_reply_email(
    thread_author,
    new.author_id,
    'https://frogtradingpost.com/forum/t/' || new.thread_id::text,
    new.body
  );
  return new;
exception
  when others then
    raise warning 'Forum reply email enqueue failed: %', sqlerrm;
    return new;
end;
$$;

drop trigger if exists posts_reply_email on public.posts;
create trigger posts_reply_email
after insert on public.posts
for each row execute function public.enqueue_forum_reply_email();

create or replace function public.enqueue_listing_comment_email()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  seller uuid;
  listing_deleted timestamptz;
begin
  if new.deleted_at is not null then
    return new;
  end if;

  select seller_id, deleted_at into seller, listing_deleted
  from public.listings
  where id = new.listing_id;

  if seller is null or listing_deleted is not null then
    return new;
  end if;

  perform public.enqueue_reply_email(
    seller,
    new.author_id,
    'https://frogtradingpost.com/marketplace/' || new.listing_id::text,
    new.body
  );
  return new;
exception
  when others then
    raise warning 'Listing comment email enqueue failed: %', sqlerrm;
    return new;
end;
$$;

drop trigger if exists listing_comments_reply_email on public.listing_comments;
create trigger listing_comments_reply_email
after insert on public.listing_comments
for each row execute function public.enqueue_listing_comment_email();
