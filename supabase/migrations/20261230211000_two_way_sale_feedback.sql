-- Record the buyer when a listing is marked sold, then allow one star rating
-- each way. Existing positive/neutral/negative seller ratings stay readable.
-- Safe to re-run.

alter table public.listings
  add column if not exists buyer_id uuid references public.profiles (id) on delete set null;

alter table public.listings
  drop constraint if exists listings_buyer_not_seller;

alter table public.listings
  add constraint listings_buyer_not_seller
  check (buyer_id is null or buyer_id <> seller_id);

create index if not exists listings_buyer_idx
  on public.listings (buyer_id)
  where buyer_id is not null;

alter table public.feedback
  add column if not exists stars smallint;

update public.feedback
set stars = case rating
  when 'positive' then 5
  when 'neutral' then 3
  when 'negative' then 1
  else 3
end
where stars is null;

alter table public.feedback
  alter column stars set not null;

alter table public.feedback
  drop constraint if exists feedback_stars_range;

alter table public.feedback
  add constraint feedback_stars_range
  check (stars between 1 and 5);

alter table public.feedback
  drop constraint if exists feedback_comment_len;

alter table public.feedback
  add constraint feedback_comment_len
  check (comment is null or char_length(comment) <= 600);

create or replace function public.protect_listing_sale()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'UPDATE' and new.seller_id <> old.seller_id then
    raise exception 'Listing seller cannot change';
  end if;

  if new.buyer_id is not null and new.buyer_id = new.seller_id then
    raise exception 'The seller cannot be recorded as the buyer';
  end if;

  if new.status <> 'sold' then
    new.buyer_id := null;
  end if;

  if tg_op = 'UPDATE'
     and old.buyer_id is not null
     and new.buyer_id is distinct from old.buyer_id
     and exists (select 1 from public.feedback where listing_id = new.id) then
    raise exception 'The buyer cannot change after feedback is left';
  end if;

  if new.buyer_id is not null
     and not exists (select 1 from public.profiles where id = new.buyer_id) then
    raise exception 'That buyer was not found';
  end if;

  return new;
end;
$$;

revoke all on function public.protect_listing_sale() from public, anon, authenticated;

drop trigger if exists listings_protect_owner on public.listings;
drop trigger if exists listings_protect_sale on public.listings;
create trigger listings_protect_sale
before insert or update on public.listings
for each row execute function public.protect_listing_sale();

create or replace function public.listing_buyer_candidates(p_listing_id uuid)
returns table (
  id uuid,
  username text,
  display_name text,
  avatar_url text
)
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  listing public.listings%rowtype;
begin
  if auth.uid() is null then
    raise exception 'Sign in to record a buyer';
  end if;

  select * into listing
  from public.listings
  where listings.id = p_listing_id;

  if listing.id is null or listing.deleted_at is not null then
    raise exception 'Listing not found';
  end if;
  if listing.seller_id <> auth.uid() and not public.is_admin_or_mod() then
    raise exception 'Only the seller can record a buyer';
  end if;

  return query
  select distinct p.id, p.username, p.display_name, p.avatar_url
  from public.profiles p
  where p.id <> listing.seller_id
    and (
      exists (
        select 1
        from public.conversations c
        where c.listing_id = listing.id
          and listing.seller_id in (c.user_low, c.user_high)
          and p.id in (c.user_low, c.user_high)
          and exists (
            select 1 from public.messages m where m.conversation_id = c.id
          )
      )
      or exists (
        select 1
        from public.conversations c
        join public.messages m on m.conversation_id = c.id
        where listing.seller_id in (c.user_low, c.user_high)
          and p.id in (c.user_low, c.user_high)
          and m.created_at >= listing.created_at
      )
    )
  order by p.display_name, p.username;
end;
$$;

revoke all on function public.listing_buyer_candidates(uuid) from public, anon;
grant execute on function public.listing_buyer_candidates(uuid) to authenticated;

create or replace function public.feedback_sync_rating()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.stars is null and new.rating is not null then
    new.stars := case new.rating
      when 'positive' then 5
      when 'neutral' then 3
      when 'negative' then 1
      else 3
    end;
  end if;

  if new.stars is not null then
    new.rating := case
      when new.stars >= 4 then 'positive'
      when new.stars = 3 then 'neutral'
      else 'negative'
    end;
  end if;

  if new.comment is not null then
    new.comment := nullif(trim(new.comment), '');
  end if;

  return new;
end;
$$;

revoke all on function public.feedback_sync_rating() from public, anon, authenticated;

drop trigger if exists feedback_sync_rating on public.feedback;
create trigger feedback_sync_rating
before insert or update on public.feedback
for each row execute function public.feedback_sync_rating();

create or replace function public.feedback_allowed()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  listing public.listings%rowtype;
begin
  select * into listing from public.listings where id = new.listing_id;
  if listing.id is null or listing.deleted_at is not null then
    raise exception 'Listing not found';
  end if;
  if listing.status <> 'sold' then
    raise exception 'Feedback opens after the listing is marked sold';
  end if;
  if listing.buyer_id is null then
    raise exception 'Record the buyer before leaving feedback';
  end if;
  if new.from_id <> auth.uid() then
    raise exception 'You can only leave feedback as yourself';
  end if;
  if new.from_id = listing.buyer_id and new.to_id = listing.seller_id then
    return new;
  end if;
  if new.from_id = listing.seller_id and new.to_id = listing.buyer_id then
    return new;
  end if;
  raise exception 'Only the buyer and seller can rate each other for this sale';
end;
$$;

revoke all on function public.feedback_allowed() from public, anon, authenticated;

drop trigger if exists feedback_allowed on public.feedback;
create trigger feedback_allowed
before insert on public.feedback
for each row execute function public.feedback_allowed();

drop policy if exists feedback_insert on public.feedback;
create policy feedback_insert on public.feedback
  for insert
  to authenticated
  with check (
    from_id = auth.uid()
    and exists (
      select 1
      from public.listings l
      where l.id = listing_id
        and l.deleted_at is null
        and l.status = 'sold'
        and l.buyer_id is not null
        and (
          (auth.uid() = l.buyer_id and to_id = l.seller_id)
          or (auth.uid() = l.seller_id and to_id = l.buyer_id)
        )
    )
  );
