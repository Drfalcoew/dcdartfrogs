-- DC Dart Frogs: My Frog Room + Frog of the Week
-- Apply after 20261221000000_community_hub.sql and 20261221120000_community_wall.sql
-- Safe to re-run. No cron: week windows and winners are computed on read.

create or replace function public.fotw_week_start(ts timestamptz default now())
returns date
language sql
immutable
as $$
  select (date_trunc('week', timezone('utc', ts)))::date;
$$;

create table if not exists public.frog_room_frogs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  nickname text not null,
  species text not null,
  morph text,
  photo_url text,
  acquired_on date,
  breeder text,
  notes text,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint frog_room_frogs_nickname_len check (char_length(nickname) between 1 and 40),
  constraint frog_room_frogs_species_len check (char_length(species) between 1 and 80),
  constraint frog_room_frogs_morph_len check (morph is null or char_length(morph) <= 80),
  constraint frog_room_frogs_breeder_len check (breeder is null or char_length(breeder) <= 80),
  constraint frog_room_frogs_notes_len check (notes is null or char_length(notes) <= 600)
);

create index if not exists frog_room_frogs_owner_idx
  on public.frog_room_frogs (owner_id, created_at desc)
  where deleted_at is null;

create table if not exists public.frog_room_vivariums (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  name text not null,
  size_label text,
  photo_url text,
  notes text,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint frog_room_vivs_name_len check (char_length(name) between 1 and 60),
  constraint frog_room_vivs_size_len check (size_label is null or char_length(size_label) <= 40),
  constraint frog_room_vivs_notes_len check (notes is null or char_length(notes) <= 600)
);

create index if not exists frog_room_vivs_owner_idx
  on public.frog_room_vivariums (owner_id, created_at desc)
  where deleted_at is null;

create table if not exists public.fotw_entries (
  id uuid primary key default gen_random_uuid(),
  frog_id uuid not null references public.frog_room_frogs (id) on delete cascade,
  owner_id uuid not null references public.profiles (id) on delete cascade,
  week_start date not null,
  photo_url text not null,
  caption text,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  constraint fotw_entries_caption_len check (caption is null or char_length(caption) <= 200),
  unique (frog_id, week_start)
);

create index if not exists fotw_entries_week_idx
  on public.fotw_entries (week_start, created_at desc)
  where deleted_at is null;

create table if not exists public.fotw_votes (
  entry_id uuid not null references public.fotw_entries (id) on delete cascade,
  voter_id uuid not null references public.profiles (id) on delete cascade,
  week_start date not null,
  created_at timestamptz not null default now(),
  primary key (voter_id, week_start)
);

create index if not exists fotw_votes_entry_idx on public.fotw_votes (entry_id);

drop trigger if exists frog_room_frogs_updated_at on public.frog_room_frogs;
create trigger frog_room_frogs_updated_at
before update on public.frog_room_frogs
for each row execute function public.set_updated_at();

drop trigger if exists frog_room_vivs_updated_at on public.frog_room_vivariums;
create trigger frog_room_vivs_updated_at
before update on public.frog_room_vivariums
for each row execute function public.set_updated_at();

create or replace function public.fotw_entry_guard()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  frog public.frog_room_frogs%rowtype;
begin
  select * into frog from public.frog_room_frogs where id = new.frog_id;
  if frog.id is null or frog.deleted_at is not null then
    raise exception 'Frog not found';
  end if;
  if frog.owner_id <> new.owner_id then
    raise exception 'You can only enter your own frog';
  end if;
  if frog.photo_url is null or frog.photo_url = '' then
    raise exception 'Add a photo before entering Frog of the Week';
  end if;
  new.week_start := public.fotw_week_start(now());
  new.photo_url := coalesce(nullif(new.photo_url, ''), frog.photo_url);
  return new;
end;
$$;

drop trigger if exists fotw_entries_guard on public.fotw_entries;
create trigger fotw_entries_guard
before insert on public.fotw_entries
for each row execute function public.fotw_entry_guard();

create or replace function public.fotw_vote_guard()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  entry public.fotw_entries%rowtype;
begin
  select * into entry from public.fotw_entries where id = new.entry_id;
  if entry.id is null or entry.deleted_at is not null then
    raise exception 'Entry not found';
  end if;
  if entry.week_start <> public.fotw_week_start(now()) then
    raise exception 'Voting is only open for this week';
  end if;
  if entry.owner_id = new.voter_id then
    raise exception 'You cannot vote for your own frog';
  end if;
  new.week_start := entry.week_start;
  return new;
end;
$$;

drop trigger if exists fotw_votes_guard on public.fotw_votes;
create trigger fotw_votes_guard
before insert on public.fotw_votes
for each row execute function public.fotw_vote_guard();

create or replace function public.fotw_winner_for_week(target_week date)
returns table (
  entry_id uuid,
  frog_id uuid,
  owner_id uuid,
  photo_url text,
  caption text,
  vote_count bigint
)
language sql
stable
security definer
set search_path = public
as $$
  select
    e.id,
    e.frog_id,
    e.owner_id,
    e.photo_url,
    e.caption,
    count(v.voter_id) as vote_count
  from public.fotw_entries e
  left join public.fotw_votes v on v.entry_id = e.id
  where e.week_start = target_week
    and e.deleted_at is null
  group by e.id
  order by count(v.voter_id) desc, e.created_at asc
  limit 1;
$$;

create or replace view public.fotw_current_entries as
select
  e.id,
  e.frog_id,
  e.owner_id,
  e.week_start,
  e.photo_url,
  e.caption,
  e.created_at,
  f.nickname,
  f.species,
  f.morph,
  count(v.voter_id) as vote_count
from public.fotw_entries e
join public.frog_room_frogs f on f.id = e.frog_id
left join public.fotw_votes v on v.entry_id = e.id
where e.deleted_at is null
  and f.deleted_at is null
  and e.week_start = public.fotw_week_start(now())
group by e.id, f.id;

create or replace view public.fotw_last_winner as
select *
from public.fotw_winner_for_week(public.fotw_week_start(now()) - 7);

alter table public.reports drop constraint if exists reports_target_type_check;
alter table public.reports
  add constraint reports_target_type_check
  check (target_type in (
    'thread', 'post', 'listing', 'user', 'message',
    'wall_post', 'wall_comment', 'frog', 'vivarium', 'fotw_entry', 'listing_comment'
  ));

-- Listing questions/comments, likes, and saves. Wall posts already allow any
-- signed-in member to comment on someone else's post; this repeats that rule
-- for listing comments and reasserts the wall comment insert policy.
alter table public.listings add column if not exists like_count integer not null default 0;
alter table public.listings add column if not exists comment_count integer not null default 0;

create table if not exists public.listing_comments (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings (id) on delete cascade,
  author_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  constraint listing_comments_body_len check (char_length(body) between 1 and 2000)
);

create index if not exists listing_comments_listing_idx
  on public.listing_comments (listing_id, created_at)
  where deleted_at is null;

create table if not exists public.listing_likes (
  listing_id uuid not null references public.listings (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (listing_id, user_id)
);

create table if not exists public.listing_saves (
  listing_id uuid not null references public.listings (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (listing_id, user_id)
);

create or replace function public.refresh_listing_like_count()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  lid uuid;
begin
  lid := coalesce(new.listing_id, old.listing_id);
  update public.listings
  set like_count = (select count(*) from public.listing_likes where listing_id = lid)
  where id = lid;
  return coalesce(new, old);
end;
$$;

drop trigger if exists listing_likes_count on public.listing_likes;
create trigger listing_likes_count
after insert or delete on public.listing_likes
for each row execute function public.refresh_listing_like_count();

create or replace function public.refresh_listing_comment_count()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  lid uuid;
begin
  lid := coalesce(new.listing_id, old.listing_id);
  update public.listings
  set comment_count = (
    select count(*) from public.listing_comments
    where listing_id = lid and deleted_at is null
  )
  where id = lid;
  return coalesce(new, old);
end;
$$;

drop trigger if exists listing_comments_count on public.listing_comments;
create trigger listing_comments_count
after insert or update of deleted_at or delete on public.listing_comments
for each row execute function public.refresh_listing_comment_count();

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
        and (
          p.author_id = auth.uid()
          or not public.is_blocked_pair(auth.uid(), p.author_id)
        )
    )
  );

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
    actor := new.author_id; cap := 5; window_interval := interval '1 hour';
    select count(*) into recent from public.threads where author_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'posts' then
    actor := new.author_id; cap := 30; window_interval := interval '1 hour';
    select count(*) into recent from public.posts where author_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'listings' then
    actor := new.seller_id; cap := 5; window_interval := interval '1 hour';
    select count(*) into recent from public.listings where seller_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'messages' then
    actor := new.sender_id; cap := 40; window_interval := interval '10 minutes';
    select count(*) into recent from public.messages where sender_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'reports' then
    actor := new.reporter_id; cap := 10; window_interval := interval '1 hour';
    select count(*) into recent from public.reports where reporter_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'wall_posts' then
    actor := new.author_id; cap := 10; window_interval := interval '1 hour';
    select count(*) into recent from public.wall_posts where author_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'wall_comments' then
    actor := new.author_id; cap := 40; window_interval := interval '1 hour';
    select count(*) into recent from public.wall_comments where author_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'frog_room_frogs' then
    actor := new.owner_id; cap := 20; window_interval := interval '1 hour';
    select count(*) into recent from public.frog_room_frogs where owner_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'frog_room_vivariums' then
    actor := new.owner_id; cap := 10; window_interval := interval '1 hour';
    select count(*) into recent from public.frog_room_vivariums where owner_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'fotw_entries' then
    actor := new.owner_id; cap := 5; window_interval := interval '1 hour';
    select count(*) into recent from public.fotw_entries where owner_id = actor and created_at > now() - window_interval;
  elsif tg_table_name = 'listing_comments' then
    actor := new.author_id; cap := 40; window_interval := interval '1 hour';
    select count(*) into recent from public.listing_comments where author_id = actor and created_at > now() - window_interval;
  else
    return new;
  end if;

  if recent >= cap then
    raise exception 'Rate limit reached. Wait a bit and try again.';
  end if;
  return new;
end;
$$;

drop trigger if exists frog_room_frogs_rate_limit on public.frog_room_frogs;
create trigger frog_room_frogs_rate_limit
before insert on public.frog_room_frogs
for each row execute function public.enforce_rate_limit();

drop trigger if exists frog_room_vivs_rate_limit on public.frog_room_vivariums;
create trigger frog_room_vivs_rate_limit
before insert on public.frog_room_vivariums
for each row execute function public.enforce_rate_limit();

drop trigger if exists fotw_entries_rate_limit on public.fotw_entries;
create trigger fotw_entries_rate_limit
before insert on public.fotw_entries
for each row execute function public.enforce_rate_limit();

drop trigger if exists listing_comments_rate_limit on public.listing_comments;
create trigger listing_comments_rate_limit
before insert on public.listing_comments
for each row execute function public.enforce_rate_limit();

alter table public.frog_room_frogs enable row level security;
alter table public.frog_room_vivariums enable row level security;
alter table public.fotw_entries enable row level security;
alter table public.fotw_votes enable row level security;

drop policy if exists frog_room_frogs_select on public.frog_room_frogs;
create policy frog_room_frogs_select on public.frog_room_frogs
  for select using (
    (deleted_at is null or owner_id = auth.uid() or public.is_moderator())
    and (
      auth.uid() is null
      or owner_id = auth.uid()
      or public.is_moderator()
      or not public.is_blocked_pair(auth.uid(), owner_id)
    )
  );

drop policy if exists frog_room_frogs_insert on public.frog_room_frogs;
create policy frog_room_frogs_insert on public.frog_room_frogs
  for insert with check (auth.uid() is not null and owner_id = auth.uid() and deleted_at is null);

drop policy if exists frog_room_frogs_update on public.frog_room_frogs;
create policy frog_room_frogs_update on public.frog_room_frogs
  for update
  using (owner_id = auth.uid() or public.is_moderator())
  with check (owner_id = auth.uid() or public.is_moderator());

drop policy if exists frog_room_vivs_select on public.frog_room_vivariums;
create policy frog_room_vivs_select on public.frog_room_vivariums
  for select using (
    (deleted_at is null or owner_id = auth.uid() or public.is_moderator())
    and (
      auth.uid() is null
      or owner_id = auth.uid()
      or public.is_moderator()
      or not public.is_blocked_pair(auth.uid(), owner_id)
    )
  );

drop policy if exists frog_room_vivs_insert on public.frog_room_vivariums;
create policy frog_room_vivs_insert on public.frog_room_vivariums
  for insert with check (auth.uid() is not null and owner_id = auth.uid() and deleted_at is null);

drop policy if exists frog_room_vivs_update on public.frog_room_vivariums;
create policy frog_room_vivs_update on public.frog_room_vivariums
  for update
  using (owner_id = auth.uid() or public.is_moderator())
  with check (owner_id = auth.uid() or public.is_moderator());

drop policy if exists fotw_entries_select on public.fotw_entries;
create policy fotw_entries_select on public.fotw_entries
  for select using (
    (deleted_at is null or owner_id = auth.uid() or public.is_moderator())
    and (
      auth.uid() is null
      or owner_id = auth.uid()
      or public.is_moderator()
      or not public.is_blocked_pair(auth.uid(), owner_id)
    )
  );

drop policy if exists fotw_entries_insert on public.fotw_entries;
create policy fotw_entries_insert on public.fotw_entries
  for insert with check (auth.uid() is not null and owner_id = auth.uid() and deleted_at is null);

drop policy if exists fotw_entries_update on public.fotw_entries;
create policy fotw_entries_update on public.fotw_entries
  for update
  using (owner_id = auth.uid() or public.is_moderator())
  with check (owner_id = auth.uid() or public.is_moderator());

drop policy if exists fotw_votes_select on public.fotw_votes;
create policy fotw_votes_select on public.fotw_votes
  for select using (true);

drop policy if exists fotw_votes_insert on public.fotw_votes;
create policy fotw_votes_insert on public.fotw_votes
  for insert with check (voter_id = auth.uid());

drop policy if exists fotw_votes_update on public.fotw_votes;
create policy fotw_votes_update on public.fotw_votes
  for update
  using (voter_id = auth.uid())
  with check (voter_id = auth.uid());

drop policy if exists fotw_votes_delete on public.fotw_votes;
create policy fotw_votes_delete on public.fotw_votes
  for delete using (voter_id = auth.uid());

alter table public.listing_comments enable row level security;
alter table public.listing_likes enable row level security;
alter table public.listing_saves enable row level security;

drop policy if exists listing_comments_select on public.listing_comments;
create policy listing_comments_select on public.listing_comments
  for select using (
    (deleted_at is null or author_id = auth.uid() or public.is_moderator())
    and (
      auth.uid() is null
      or author_id = auth.uid()
      or public.is_moderator()
      or not public.is_blocked_pair(auth.uid(), author_id)
    )
  );

drop policy if exists listing_comments_insert on public.listing_comments;
create policy listing_comments_insert on public.listing_comments
  for insert
  with check (
    auth.uid() is not null
    and author_id = auth.uid()
    and deleted_at is null
    and exists (
      select 1 from public.listings l
      where l.id = listing_id
        and l.deleted_at is null
        and (
          l.seller_id = auth.uid()
          or not public.is_blocked_pair(auth.uid(), l.seller_id)
        )
    )
  );

drop policy if exists listing_comments_update on public.listing_comments;
create policy listing_comments_update on public.listing_comments
  for update
  using (author_id = auth.uid() or public.is_moderator())
  with check (author_id = auth.uid() or public.is_moderator());

drop policy if exists listing_likes_select on public.listing_likes;
create policy listing_likes_select on public.listing_likes
  for select using (true);

drop policy if exists listing_likes_insert on public.listing_likes;
create policy listing_likes_insert on public.listing_likes
  for insert with check (user_id = auth.uid());

drop policy if exists listing_likes_delete on public.listing_likes;
create policy listing_likes_delete on public.listing_likes
  for delete using (user_id = auth.uid());

drop policy if exists listing_saves_select on public.listing_saves;
create policy listing_saves_select on public.listing_saves
  for select using (user_id = auth.uid());

drop policy if exists listing_saves_insert on public.listing_saves;
create policy listing_saves_insert on public.listing_saves
  for insert with check (user_id = auth.uid());

drop policy if exists listing_saves_delete on public.listing_saves;
create policy listing_saves_delete on public.listing_saves
  for delete using (user_id = auth.uid());

grant select on public.frog_room_frogs, public.frog_room_vivariums, public.fotw_entries, public.fotw_votes
  to anon, authenticated;
grant insert, update on public.frog_room_frogs, public.frog_room_vivariums, public.fotw_entries to authenticated;
grant insert, update, delete on public.fotw_votes to authenticated;
grant select on public.listing_comments, public.listing_likes to anon, authenticated;
grant insert, update on public.listing_comments to authenticated;
grant insert, delete on public.listing_likes to authenticated;
grant select, insert, delete on public.listing_saves to authenticated;
grant select on public.fotw_current_entries, public.fotw_last_winner to anon, authenticated;
grant execute on function public.fotw_week_start(timestamptz) to anon, authenticated;
grant execute on function public.fotw_winner_for_week(date) to anon, authenticated;

-- Views run as the owner by default in Postgres, which would bypass RLS.
-- Recreate them as security invoker so the underlying table policies apply.
drop view if exists public.fotw_current_entries;
create view public.fotw_current_entries
with (security_invoker = true) as
select
  e.id,
  e.frog_id,
  e.owner_id,
  e.week_start,
  e.photo_url,
  e.caption,
  e.created_at,
  f.nickname,
  f.species,
  f.morph,
  count(v.voter_id) as vote_count
from public.fotw_entries e
join public.frog_room_frogs f on f.id = e.frog_id
left join public.fotw_votes v on v.entry_id = e.id
where e.deleted_at is null
  and f.deleted_at is null
  and e.week_start = public.fotw_week_start(now())
group by e.id, f.id;

drop view if exists public.fotw_last_winner;
create view public.fotw_last_winner
with (security_invoker = true) as
select *
from public.fotw_winner_for_week(public.fotw_week_start(now()) - 7);

grant select on public.fotw_current_entries, public.fotw_last_winner to anon, authenticated;
