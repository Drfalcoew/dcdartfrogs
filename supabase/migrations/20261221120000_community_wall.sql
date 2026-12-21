-- DC Dart Frogs community wall (follow-up to 20261221000000_community_hub.sql)
-- Paste into the Supabase SQL editor after the first migration, or apply with: supabase db push
-- Safe to re-run.

-- First-time profile setup. Existing members who already filled a profile skip onboarding.
alter table public.profiles
  add column if not exists onboarded_at timestamptz;

update public.profiles
set onboarded_at = joined_at
where onboarded_at is null
  and (
    bio is not null
    or region is not null
    or avatar_url is not null
  );

-- ---------------------------------------------------------------------------
-- Wall tables
-- ---------------------------------------------------------------------------

create table if not exists public.wall_posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  image_urls text[] not null default '{}',
  like_count integer not null default 0,
  comment_count integer not null default 0,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint wall_posts_body_len check (char_length(body) between 1 and 4000),
  constraint wall_posts_images_cap check (coalesce(array_length(image_urls, 1), 0) <= 4)
);

create index if not exists wall_posts_created_idx
  on public.wall_posts (created_at desc)
  where deleted_at is null;
create index if not exists wall_posts_author_idx
  on public.wall_posts (author_id, created_at desc);

create table if not exists public.wall_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.wall_posts (id) on delete cascade,
  author_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  constraint wall_comments_body_len check (char_length(body) between 1 and 2000)
);

create index if not exists wall_comments_post_idx
  on public.wall_comments (post_id, created_at)
  where deleted_at is null;

create table if not exists public.wall_post_likes (
  post_id uuid not null references public.wall_posts (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create or replace function public.refresh_wall_like_count()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  pid uuid;
begin
  pid := coalesce(new.post_id, old.post_id);
  update public.wall_posts
  set like_count = (select count(*) from public.wall_post_likes where post_id = pid)
  where id = pid;
  return coalesce(new, old);
end;
$$;

drop trigger if exists wall_post_likes_count on public.wall_post_likes;
create trigger wall_post_likes_count
after insert or delete on public.wall_post_likes
for each row execute function public.refresh_wall_like_count();

create or replace function public.refresh_wall_comment_count()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  pid uuid;
begin
  pid := coalesce(new.post_id, old.post_id);
  update public.wall_posts
  set comment_count = (
    select count(*) from public.wall_comments
    where post_id = pid and deleted_at is null
  )
  where id = pid;
  return coalesce(new, old);
end;
$$;

drop trigger if exists wall_comments_count on public.wall_comments;
create trigger wall_comments_count
after insert or update of deleted_at or delete on public.wall_comments
for each row execute function public.refresh_wall_comment_count();

drop trigger if exists wall_posts_updated_at on public.wall_posts;
create trigger wall_posts_updated_at
before update on public.wall_posts
for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Reports can target wall posts and comments
-- ---------------------------------------------------------------------------

alter table public.reports drop constraint if exists reports_target_type_check;
alter table public.reports
  add constraint reports_target_type_check
  check (target_type in ('thread', 'post', 'listing', 'user', 'message', 'wall_post', 'wall_comment'));

-- ---------------------------------------------------------------------------
-- Rate limits, including wall activity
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
  elsif tg_table_name = 'wall_posts' then
    actor := new.author_id;
    cap := 10;
    window_interval := interval '1 hour';
    select count(*) into recent from public.wall_posts
      where author_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'wall_comments' then
    actor := new.author_id;
    cap := 40;
    window_interval := interval '1 hour';
    select count(*) into recent from public.wall_comments
      where author_id = actor and created_at > now() - window_interval;
  else
    return new;
  end if;

  if recent >= cap then
    raise exception 'Rate limit reached. Wait a bit and try again.';
  end if;
  return new;
end;
$$;

drop trigger if exists wall_posts_rate_limit on public.wall_posts;
create trigger wall_posts_rate_limit
before insert on public.wall_posts
for each row execute function public.enforce_rate_limit();

drop trigger if exists wall_comments_rate_limit on public.wall_comments;
create trigger wall_comments_rate_limit
before insert on public.wall_comments
for each row execute function public.enforce_rate_limit();

-- ---------------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------------

alter table public.wall_posts enable row level security;
alter table public.wall_comments enable row level security;
alter table public.wall_post_likes enable row level security;

drop policy if exists wall_posts_select on public.wall_posts;
create policy wall_posts_select on public.wall_posts
  for select using (
    (deleted_at is null or author_id = auth.uid() or public.is_moderator())
    and (
      auth.uid() is null
      or author_id = auth.uid()
      or public.is_moderator()
      or not public.is_blocked_pair(auth.uid(), author_id)
    )
  );

drop policy if exists wall_posts_insert on public.wall_posts;
create policy wall_posts_insert on public.wall_posts
  for insert
  with check (
    auth.uid() is not null
    and author_id = auth.uid()
    and deleted_at is null
  );

drop policy if exists wall_posts_update on public.wall_posts;
create policy wall_posts_update on public.wall_posts
  for update
  using (author_id = auth.uid() or public.is_moderator())
  with check (author_id = auth.uid() or public.is_moderator());

drop policy if exists wall_comments_select on public.wall_comments;
create policy wall_comments_select on public.wall_comments
  for select using (
    (deleted_at is null or author_id = auth.uid() or public.is_moderator())
    and (
      auth.uid() is null
      or author_id = auth.uid()
      or public.is_moderator()
      or not public.is_blocked_pair(auth.uid(), author_id)
    )
  );

drop policy if exists wall_comments_insert on public.wall_comments;
create policy wall_comments_insert on public.wall_comments
  for insert
  with check (
    auth.uid() is not null
    and author_id = auth.uid()
    and deleted_at is null
    and exists (
      select 1 from public.wall_posts p
      where p.id = post_id
        and p.deleted_at is null
        and not public.is_blocked_pair(auth.uid(), p.author_id)
    )
  );

drop policy if exists wall_comments_update on public.wall_comments;
create policy wall_comments_update on public.wall_comments
  for update
  using (author_id = auth.uid() or public.is_moderator())
  with check (author_id = auth.uid() or public.is_moderator());

drop policy if exists wall_post_likes_select on public.wall_post_likes;
create policy wall_post_likes_select on public.wall_post_likes
  for select using (true);

drop policy if exists wall_post_likes_insert on public.wall_post_likes;
create policy wall_post_likes_insert on public.wall_post_likes
  for insert
  with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.wall_posts p
      where p.id = post_id
        and p.deleted_at is null
        and not public.is_blocked_pair(auth.uid(), p.author_id)
    )
  );

drop policy if exists wall_post_likes_delete on public.wall_post_likes;
create policy wall_post_likes_delete on public.wall_post_likes
  for delete using (user_id = auth.uid());

grant select on public.wall_posts, public.wall_comments, public.wall_post_likes
  to anon, authenticated;
grant insert, update on public.wall_posts, public.wall_comments to authenticated;
grant insert, delete on public.wall_post_likes to authenticated;
