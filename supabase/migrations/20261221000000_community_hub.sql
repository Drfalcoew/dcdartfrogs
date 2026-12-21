-- DC Dart Frogs community hub (v1)
-- Paste into the Supabase SQL editor, or apply with: supabase db push
-- Safe to re-run: uses IF NOT EXISTS / DROP POLICY IF EXISTS where practical.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- Profiles
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique,
  display_name text not null,
  avatar_url text,
  region text,
  bio text,
  joined_at timestamptz not null default now(),
  role text not null default 'member' check (role in ('member', 'moderator', 'admin')),
  verified_breeder boolean not null default false,
  updated_at timestamptz not null default now(),
  constraint profiles_username_format check (username ~ '^[a-z0-9_]{3,24}$'),
  constraint profiles_display_name_len check (char_length(display_name) between 1 and 60),
  constraint profiles_bio_len check (bio is null or char_length(bio) <= 600),
  constraint profiles_region_len check (region is null or char_length(region) <= 40)
);

create index if not exists profiles_username_idx on public.profiles (username);
create index if not exists profiles_role_idx on public.profiles (role);

drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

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
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_protect_privileges on public.profiles;
create trigger profiles_protect_privileges
before update on public.profiles
for each row execute function public.protect_profile_privileges();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  base text;
  candidate text;
  n integer := 0;
  meta_name text;
begin
  base := lower(regexp_replace(split_part(coalesce(new.email, 'keeper'), '@', 1), '[^a-z0-9_]', '', 'g'));
  if base is null or char_length(base) < 3 then
    base := 'keeper';
  end if;
  base := left(base, 20);
  candidate := base;
  while exists (select 1 from public.profiles where username = candidate) loop
    n := n + 1;
    candidate := left(base, 16) || n::text;
  end loop;

  meta_name := nullif(trim(coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', '')), '');

  insert into public.profiles (id, username, display_name, avatar_url)
  values (
    new.id,
    candidate,
    left(coalesce(meta_name, candidate), 60),
    nullif(new.raw_user_meta_data->>'avatar_url', '')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.current_profile_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.is_moderator()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select role in ('moderator', 'admin') from public.profiles where id = auth.uid()),
    false
  );
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select role = 'admin' from public.profiles where id = auth.uid()),
    false
  );
$$;

-- ---------------------------------------------------------------------------
-- Forum
-- ---------------------------------------------------------------------------

create table if not exists public.forum_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null,
  sort_order integer not null default 0
);

create table if not exists public.threads (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.forum_categories (id),
  author_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  body text not null,
  image_urls text[] not null default '{}',
  pinned boolean not null default false,
  locked boolean not null default false,
  deleted_at timestamptz,
  like_count integer not null default 0,
  reply_count integer not null default 0,
  last_activity_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  search_vector tsvector,
  constraint threads_title_len check (char_length(title) between 4 and 140),
  constraint threads_body_len check (char_length(body) between 1 and 12000),
  constraint threads_images_cap check (coalesce(array_length(image_urls, 1), 0) <= 4)
);

create index if not exists threads_category_activity_idx
  on public.threads (category_id, pinned desc, last_activity_at desc)
  where deleted_at is null;
create index if not exists threads_activity_idx
  on public.threads (pinned desc, last_activity_at desc)
  where deleted_at is null;
create index if not exists threads_author_idx on public.threads (author_id, created_at desc);
create index if not exists threads_search_idx on public.threads using gin (search_vector);

create or replace function public.protect_thread_moderation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.author_id <> old.author_id then
    raise exception 'Thread author cannot change';
  end if;
  if not public.is_moderator() then
    if new.pinned is distinct from old.pinned or new.locked is distinct from old.locked then
      raise exception 'Only moderators can pin or lock threads';
    end if;
    if old.locked and new.deleted_at is not distinct from old.deleted_at then
      raise exception 'This thread is locked';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists threads_protect_moderation on public.threads;
create trigger threads_protect_moderation
before update on public.threads
for each row execute function public.protect_thread_moderation();

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.threads (id) on delete cascade,
  author_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  image_urls text[] not null default '{}',
  deleted_at timestamptz,
  like_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint posts_body_len check (char_length(body) between 1 and 8000),
  constraint posts_images_cap check (coalesce(array_length(image_urls, 1), 0) <= 4)
);

create index if not exists posts_thread_idx on public.posts (thread_id, created_at) where deleted_at is null;
create index if not exists posts_author_idx on public.posts (author_id, created_at desc);

create table if not exists public.thread_likes (
  thread_id uuid not null references public.threads (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (thread_id, user_id)
);

create table if not exists public.post_likes (
  post_id uuid not null references public.posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create or replace function public.threads_search_update()
returns trigger
language plpgsql
as $$
begin
  new.search_vector :=
    setweight(to_tsvector('english', coalesce(new.title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(new.body, '')), 'B');
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists threads_search_update on public.threads;
create trigger threads_search_update
before insert or update of title, body on public.threads
for each row execute function public.threads_search_update();

create or replace function public.refresh_thread_reply_stats()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  tid uuid;
begin
  tid := coalesce(new.thread_id, old.thread_id);
  update public.threads
  set
    reply_count = (
      select count(*) from public.posts
      where thread_id = tid and deleted_at is null
    ),
    last_activity_at = now()
  where id = tid;
  return coalesce(new, old);
end;
$$;

drop trigger if exists posts_refresh_thread on public.posts;
create trigger posts_refresh_thread
after insert or update of deleted_at or delete on public.posts
for each row execute function public.refresh_thread_reply_stats();

create or replace function public.refresh_thread_like_count()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  tid uuid;
begin
  tid := coalesce(new.thread_id, old.thread_id);
  update public.threads
  set like_count = (select count(*) from public.thread_likes where thread_id = tid)
  where id = tid;
  return coalesce(new, old);
end;
$$;

drop trigger if exists thread_likes_count on public.thread_likes;
create trigger thread_likes_count
after insert or delete on public.thread_likes
for each row execute function public.refresh_thread_like_count();

create or replace function public.refresh_post_like_count()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  pid uuid;
begin
  pid := coalesce(new.post_id, old.post_id);
  update public.posts
  set like_count = (select count(*) from public.post_likes where post_id = pid)
  where id = pid;
  return coalesce(new, old);
end;
$$;

drop trigger if exists post_likes_count on public.post_likes;
create trigger post_likes_count
after insert or delete on public.post_likes
for each row execute function public.refresh_post_like_count();

-- ---------------------------------------------------------------------------
-- Marketplace
-- ---------------------------------------------------------------------------

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  description text not null,
  category text not null check (category in ('frogs', 'plants', 'feeders', 'supplies')),
  species text,
  morph text,
  sex text check (sex is null or sex in ('male', 'female', 'unsexed', 'group', 'unknown')),
  age text,
  quantity integer not null default 1 check (quantity between 1 and 999),
  price_cents integer not null check (price_cents >= 0 and price_cents <= 100000000),
  photo_urls text[] not null default '{}',
  state text not null,
  city text,
  shipping boolean not null default false,
  local_pickup boolean not null default true,
  status text not null default 'active' check (status in ('active', 'pending', 'sold')),
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  search_vector tsvector,
  constraint listings_title_len check (char_length(title) between 4 and 120),
  constraint listings_description_len check (char_length(description) between 1 and 8000),
  constraint listings_photos_cap check (coalesce(array_length(photo_urls, 1), 0) <= 6),
  constraint listings_state_len check (char_length(state) between 2 and 40),
  constraint listings_fulfillment check (shipping or local_pickup)
);

create index if not exists listings_browse_idx
  on public.listings (status, created_at desc)
  where deleted_at is null;
create index if not exists listings_seller_idx on public.listings (seller_id, created_at desc);
create index if not exists listings_filter_idx
  on public.listings (category, state, price_cents)
  where deleted_at is null;
create index if not exists listings_search_idx on public.listings using gin (search_vector);

create or replace function public.protect_listing_owner()
returns trigger
language plpgsql
as $$
begin
  if new.seller_id <> old.seller_id then
    raise exception 'Listing seller cannot change';
  end if;
  return new;
end;
$$;

drop trigger if exists listings_protect_owner on public.listings;
create trigger listings_protect_owner
before update on public.listings
for each row execute function public.protect_listing_owner();

create or replace function public.listings_search_update()
returns trigger
language plpgsql
as $$
begin
  new.search_vector :=
    setweight(to_tsvector('english', coalesce(new.title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(new.species, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(new.morph, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(new.description, '')), 'C');
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists listings_search_update on public.listings;
create trigger listings_search_update
before insert or update of title, species, morph, description on public.listings
for each row execute function public.listings_search_update();

-- ---------------------------------------------------------------------------
-- Messaging
-- ---------------------------------------------------------------------------

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_low uuid not null references public.profiles (id) on delete cascade,
  user_high uuid not null references public.profiles (id) on delete cascade,
  listing_id uuid references public.listings (id) on delete set null,
  created_at timestamptz not null default now(),
  last_message_at timestamptz not null default now(),
  constraint conversations_distinct check (user_low <> user_high),
  constraint conversations_ordered check (user_low < user_high),
  unique (user_low, user_high)
);

create index if not exists conversations_low_idx on public.conversations (user_low, last_message_at desc);
create index if not exists conversations_high_idx on public.conversations (user_high, last_message_at desc);

create table if not exists public.conversation_reads (
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  last_read_at timestamptz not null default now(),
  primary key (conversation_id, user_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now(),
  constraint messages_body_len check (char_length(body) between 1 and 4000)
);

create index if not exists messages_conversation_idx on public.messages (conversation_id, created_at);

create or replace function public.touch_conversation()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.conversations
  set last_message_at = new.created_at
  where id = new.conversation_id;
  return new;
end;
$$;

drop trigger if exists messages_touch_conversation on public.messages;
create trigger messages_touch_conversation
after insert on public.messages
for each row execute function public.touch_conversation();

-- ---------------------------------------------------------------------------
-- Trust and safety
-- ---------------------------------------------------------------------------

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles (id) on delete cascade,
  target_type text not null check (target_type in ('thread', 'post', 'listing', 'user', 'message')),
  target_id uuid not null,
  reason text not null,
  details text,
  status text not null default 'open' check (status in ('open', 'resolved', 'dismissed')),
  resolver_id uuid references public.profiles (id),
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  constraint reports_reason_len check (char_length(reason) between 3 and 80),
  constraint reports_details_len check (details is null or char_length(details) <= 1000)
);

create index if not exists reports_status_idx on public.reports (status, created_at desc);
create unique index if not exists reports_one_open_per_target
  on public.reports (reporter_id, target_type, target_id)
  where status = 'open';

create table if not exists public.blocks (
  blocker_id uuid not null references public.profiles (id) on delete cascade,
  blocked_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  constraint blocks_not_self check (blocker_id <> blocked_id)
);

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  from_id uuid not null references public.profiles (id) on delete cascade,
  to_id uuid not null references public.profiles (id) on delete cascade,
  listing_id uuid not null references public.listings (id) on delete cascade,
  rating text not null check (rating in ('positive', 'neutral', 'negative')),
  comment text,
  created_at timestamptz not null default now(),
  constraint feedback_not_self check (from_id <> to_id),
  constraint feedback_comment_len check (comment is null or char_length(comment) <= 600),
  unique (from_id, listing_id)
);

create index if not exists feedback_to_idx on public.feedback (to_id, created_at desc);

create or replace function public.is_blocked_pair(a uuid, b uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.blocks
    where (blocker_id = a and blocked_id = b)
       or (blocker_id = b and blocked_id = a)
  );
$$;

create or replace function public.start_conversation(other_id uuid, about_listing uuid default null)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  low uuid;
  high uuid;
  cid uuid;
begin
  if me is null then
    raise exception 'Sign in to send a message';
  end if;
  if other_id is null or other_id = me then
    raise exception 'Pick another member to message';
  end if;
  if not exists (select 1 from public.profiles where id = other_id) then
    raise exception 'That member was not found';
  end if;
  if public.is_blocked_pair(me, other_id) then
    raise exception 'You cannot message this member';
  end if;

  if me < other_id then
    low := me;
    high := other_id;
  else
    low := other_id;
    high := me;
  end if;

  insert into public.conversations (user_low, user_high, listing_id)
  values (low, high, about_listing)
  on conflict (user_low, user_high) do update
    set listing_id = coalesce(excluded.listing_id, public.conversations.listing_id)
  returning id into cid;

  insert into public.conversation_reads (conversation_id, user_id, last_read_at)
  values (cid, me, now())
  on conflict (conversation_id, user_id) do nothing;

  return cid;
end;
$$;

revoke all on function public.start_conversation(uuid, uuid) from public;
grant execute on function public.start_conversation(uuid, uuid) to authenticated;

create or replace function public.feedback_allowed()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  listing public.listings%rowtype;
  conv public.conversations%rowtype;
begin
  select * into listing from public.listings where id = new.listing_id;
  if listing.id is null or listing.deleted_at is not null then
    raise exception 'Listing not found';
  end if;
  if listing.status <> 'sold' then
    raise exception 'Feedback opens after the listing is marked sold';
  end if;
  if new.from_id <> listing.seller_id and new.to_id <> listing.seller_id then
    raise exception 'Feedback must involve the seller';
  end if;
  if new.from_id <> auth.uid() then
    raise exception 'You can only leave feedback as yourself';
  end if;

  select * into conv
  from public.conversations
  where (user_low = least(new.from_id, new.to_id) and user_high = greatest(new.from_id, new.to_id));

  if conv.id is null then
    raise exception 'Feedback requires a conversation about the sale';
  end if;
  if conv.listing_id is not null and conv.listing_id <> new.listing_id then
    -- Allow if they messaged, even if the stored listing context later changed.
    null;
  end if;
  if not exists (
    select 1 from public.messages m
    where m.conversation_id = conv.id
      and m.sender_id in (new.from_id, new.to_id)
  ) then
    raise exception 'Feedback requires messages between buyer and seller';
  end if;
  return new;
end;
$$;

drop trigger if exists feedback_allowed on public.feedback;
create trigger feedback_allowed
before insert on public.feedback
for each row execute function public.feedback_allowed();

-- ---------------------------------------------------------------------------
-- Rate limits
-- ---------------------------------------------------------------------------

create or replace function public.enforce_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  recent integer;
  cap integer;
  window_interval interval;
  actor uuid;
begin
  if public.is_moderator() then
    return new;
  end if;

  if tg_table_name = 'threads' then
    actor := new.author_id;
    cap := 5;
    window_interval := interval '1 hour';
    select count(*) into recent from public.threads
      where author_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'posts' then
    actor := new.author_id;
    cap := 30;
    window_interval := interval '1 hour';
    select count(*) into recent from public.posts
      where author_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'listings' then
    actor := new.seller_id;
    cap := 5;
    window_interval := interval '1 hour';
    select count(*) into recent from public.listings
      where seller_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'messages' then
    actor := new.sender_id;
    cap := 40;
    window_interval := interval '10 minutes';
    select count(*) into recent from public.messages
      where sender_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'reports' then
    actor := new.reporter_id;
    cap := 10;
    window_interval := interval '1 hour';
    select count(*) into recent from public.reports
      where reporter_id = actor and created_at > now() - window_interval;
  else
    return new;
  end if;

  if recent >= cap then
    raise exception 'Rate limit reached. Wait a bit and try again.';
  end if;
  return new;
end;
$$;

drop trigger if exists threads_rate_limit on public.threads;
create trigger threads_rate_limit
before insert on public.threads
for each row execute function public.enforce_rate_limit();

drop trigger if exists posts_rate_limit on public.posts;
create trigger posts_rate_limit
before insert on public.posts
for each row execute function public.enforce_rate_limit();

drop trigger if exists listings_rate_limit on public.listings;
create trigger listings_rate_limit
before insert on public.listings
for each row execute function public.enforce_rate_limit();

drop trigger if exists messages_rate_limit on public.messages;
create trigger messages_rate_limit
before insert on public.messages
for each row execute function public.enforce_rate_limit();

drop trigger if exists reports_rate_limit on public.reports;
create trigger reports_rate_limit
before insert on public.reports
for each row execute function public.enforce_rate_limit();

create or replace function public.enforce_thread_writable()
returns trigger
language plpgsql
as $$
declare
  t public.threads%rowtype;
begin
  select * into t from public.threads where id = new.thread_id;
  if t.id is null or t.deleted_at is not null then
    raise exception 'Thread not found';
  end if;
  if t.locked and not public.is_moderator() then
    raise exception 'This thread is locked';
  end if;
  return new;
end;
$$;

drop trigger if exists posts_thread_writable on public.posts;
create trigger posts_thread_writable
before insert on public.posts
for each row execute function public.enforce_thread_writable();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.forum_categories enable row level security;
alter table public.threads enable row level security;
alter table public.posts enable row level security;
alter table public.thread_likes enable row level security;
alter table public.post_likes enable row level security;
alter table public.listings enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_reads enable row level security;
alter table public.messages enable row level security;
alter table public.reports enable row level security;
alter table public.blocks enable row level security;
alter table public.feedback enable row level security;

-- profiles
drop policy if exists profiles_select on public.profiles;
create policy profiles_select on public.profiles
  for select using (true);

drop policy if exists profiles_update_own on public.profiles;
create policy profiles_update_own on public.profiles
  for update
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- forum categories
drop policy if exists forum_categories_select on public.forum_categories;
create policy forum_categories_select on public.forum_categories
  for select using (true);

-- threads
drop policy if exists threads_select on public.threads;
create policy threads_select on public.threads
  for select using (
    deleted_at is null
    or author_id = auth.uid()
    or public.is_moderator()
  );

drop policy if exists threads_insert on public.threads;
create policy threads_insert on public.threads
  for insert
  with check (
    auth.uid() is not null
    and author_id = auth.uid()
    and pinned = false
    and locked = false
    and deleted_at is null
  );

drop policy if exists threads_update on public.threads;
create policy threads_update on public.threads
  for update
  using (author_id = auth.uid() or public.is_moderator())
  with check (author_id = auth.uid() or public.is_moderator());

-- posts
drop policy if exists posts_select on public.posts;
create policy posts_select on public.posts
  for select using (
    deleted_at is null
    or author_id = auth.uid()
    or public.is_moderator()
  );

drop policy if exists posts_insert on public.posts;
create policy posts_insert on public.posts
  for insert
  with check (
    auth.uid() is not null
    and author_id = auth.uid()
    and deleted_at is null
  );

drop policy if exists posts_update on public.posts;
create policy posts_update on public.posts
  for update
  using (author_id = auth.uid() or public.is_moderator())
  with check (author_id = auth.uid() or public.is_moderator());

-- likes
drop policy if exists thread_likes_select on public.thread_likes;
create policy thread_likes_select on public.thread_likes
  for select using (true);

drop policy if exists thread_likes_insert on public.thread_likes;
create policy thread_likes_insert on public.thread_likes
  for insert with check (user_id = auth.uid());

drop policy if exists thread_likes_delete on public.thread_likes;
create policy thread_likes_delete on public.thread_likes
  for delete using (user_id = auth.uid());

drop policy if exists post_likes_select on public.post_likes;
create policy post_likes_select on public.post_likes
  for select using (true);

drop policy if exists post_likes_insert on public.post_likes;
create policy post_likes_insert on public.post_likes
  for insert with check (user_id = auth.uid());

drop policy if exists post_likes_delete on public.post_likes;
create policy post_likes_delete on public.post_likes
  for delete using (user_id = auth.uid());

-- listings
drop policy if exists listings_select on public.listings;
create policy listings_select on public.listings
  for select using (
    deleted_at is null
    or seller_id = auth.uid()
    or public.is_moderator()
  );

drop policy if exists listings_insert on public.listings;
create policy listings_insert on public.listings
  for insert
  with check (
    auth.uid() is not null
    and seller_id = auth.uid()
    and deleted_at is null
    and status = 'active'
  );

drop policy if exists listings_update on public.listings;
create policy listings_update on public.listings
  for update
  using (seller_id = auth.uid() or public.is_moderator())
  with check (seller_id = auth.uid() or public.is_moderator());

-- conversations / messages
drop policy if exists conversations_select on public.conversations;
create policy conversations_select on public.conversations
  for select using (auth.uid() in (user_low, user_high) or public.is_moderator());

drop policy if exists conversation_reads_select on public.conversation_reads;
create policy conversation_reads_select on public.conversation_reads
  for select using (user_id = auth.uid());

drop policy if exists conversation_reads_upsert on public.conversation_reads;
create policy conversation_reads_upsert on public.conversation_reads
  for insert with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.conversations c
      where c.id = conversation_id
        and auth.uid() in (c.user_low, c.user_high)
    )
  );

drop policy if exists conversation_reads_update on public.conversation_reads;
create policy conversation_reads_update on public.conversation_reads
  for update
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists messages_select on public.messages;
create policy messages_select on public.messages
  for select using (
    public.is_moderator()
    or exists (
      select 1 from public.conversations c
      where c.id = conversation_id
        and auth.uid() in (c.user_low, c.user_high)
        and not public.is_blocked_pair(c.user_low, c.user_high)
    )
  );

drop policy if exists messages_insert on public.messages;
create policy messages_insert on public.messages
  for insert with check (
    sender_id = auth.uid()
    and exists (
      select 1 from public.conversations c
      where c.id = conversation_id
        and auth.uid() in (c.user_low, c.user_high)
        and not public.is_blocked_pair(c.user_low, c.user_high)
    )
  );

-- reports
drop policy if exists reports_insert on public.reports;
create policy reports_insert on public.reports
  for insert with check (reporter_id = auth.uid() and status = 'open');

drop policy if exists reports_select on public.reports;
create policy reports_select on public.reports
  for select using (reporter_id = auth.uid() or public.is_moderator());

drop policy if exists reports_update on public.reports;
create policy reports_update on public.reports
  for update
  using (public.is_moderator())
  with check (public.is_moderator());

-- blocks
drop policy if exists blocks_select on public.blocks;
create policy blocks_select on public.blocks
  for select using (blocker_id = auth.uid() or public.is_moderator());

drop policy if exists blocks_insert on public.blocks;
create policy blocks_insert on public.blocks
  for insert with check (blocker_id = auth.uid());

drop policy if exists blocks_delete on public.blocks;
create policy blocks_delete on public.blocks
  for delete using (blocker_id = auth.uid());

-- feedback
drop policy if exists feedback_select on public.feedback;
create policy feedback_select on public.feedback
  for select using (true);

drop policy if exists feedback_insert on public.feedback;
create policy feedback_insert on public.feedback
  for insert with check (from_id = auth.uid());

-- ---------------------------------------------------------------------------
-- Grants
-- ---------------------------------------------------------------------------

grant usage on schema public to anon, authenticated;

grant select on public.profiles, public.forum_categories, public.threads, public.posts,
  public.thread_likes, public.post_likes, public.listings, public.feedback
  to anon, authenticated;

grant insert, update on public.profiles to authenticated;
grant insert, update on public.threads, public.posts, public.listings to authenticated;
grant insert, delete on public.thread_likes, public.post_likes to authenticated;
grant select, insert, update on public.conversations, public.conversation_reads, public.messages
  to authenticated;
grant select, insert, update on public.reports to authenticated;
grant select, insert, delete on public.blocks to authenticated;
grant insert on public.feedback to authenticated;

grant execute on function public.is_moderator() to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.is_blocked_pair(uuid, uuid) to anon, authenticated;
grant execute on function public.current_profile_role() to authenticated;

-- ---------------------------------------------------------------------------
-- Storage
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('avatars', 'avatars', true, 204800, array['image/jpeg', 'image/png', 'image/webp']),
  ('forum', 'forum', true, 524288, array['image/jpeg', 'image/png', 'image/webp']),
  ('listings', 'listings', true, 524288, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists storage_public_read_community on storage.objects;
create policy storage_public_read_community on storage.objects
  for select using (bucket_id in ('avatars', 'forum', 'listings'));

drop policy if exists storage_avatars_insert on storage.objects;
create policy storage_avatars_insert on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists storage_avatars_update on storage.objects;
create policy storage_avatars_update on storage.objects
  for update to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists storage_avatars_delete on storage.objects;
create policy storage_avatars_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists storage_forum_insert on storage.objects;
create policy storage_forum_insert on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'forum'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists storage_forum_delete on storage.objects;
create policy storage_forum_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'forum'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_moderator()
    )
  );

drop policy if exists storage_listings_insert on storage.objects;
create policy storage_listings_insert on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'listings'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists storage_listings_delete on storage.objects;
create policy storage_listings_delete on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'listings'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_moderator()
    )
  );

-- ---------------------------------------------------------------------------
-- Realtime
-- ---------------------------------------------------------------------------

alter table public.messages replica identity full;
alter table public.conversations replica identity full;

do $$
begin
  begin
    alter publication supabase_realtime add table public.messages;
  exception
    when duplicate_object then null;
    when undefined_object then null;
  end;
  begin
    alter publication supabase_realtime add table public.conversations;
  exception
    when duplicate_object then null;
    when undefined_object then null;
  end;
end;
$$;

-- ---------------------------------------------------------------------------
-- Seed categories
-- ---------------------------------------------------------------------------

insert into public.forum_categories (slug, name, description, sort_order)
values
  ('general-discussion', 'General Discussion', 'Anything dart-frog related that does not fit another board.', 1),
  ('species-morphs', 'Species & Morphs', 'Species, locales, morphs, and identification questions.', 2),
  ('vivarium-builds', 'Vivarium Builds', 'Tanks, drainage, plants, lighting, and build photos.', 3),
  ('feeders-cultures', 'Feeders & Cultures', 'Fruit flies, springtails, isopods, and culture troubleshooting.', 4),
  ('health-husbandry', 'Health & Husbandry', 'Care questions. This is not veterinary advice.', 5),
  ('show-off', 'Show Off Your Frogs', 'Photos of frogs, froglets, and finished tanks.', 6),
  ('events-meetups', 'Events & Meetups', 'Shows, swaps, and local get-togethers.', 7)
on conflict (slug) do update
set
  name = excluded.name,
  description = excluded.description,
  sort_order = excluded.sort_order;
