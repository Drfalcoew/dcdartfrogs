-- Admins and moderators can soft-delete any comment, post, listing, or Frog Room entry.
-- is_moderator() already covers both roles. is_admin_or_mod() is the explicit staff helper.

create or replace function public.is_admin_or_mod()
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

grant execute on function public.is_admin_or_mod() to anon, authenticated;

drop policy if exists wall_comments_update on public.wall_comments;
create policy wall_comments_update on public.wall_comments
  for update
  using (author_id = auth.uid() or public.is_admin_or_mod())
  with check (author_id = auth.uid() or public.is_admin_or_mod());

drop policy if exists wall_posts_update on public.wall_posts;
create policy wall_posts_update on public.wall_posts
  for update
  using (author_id = auth.uid() or public.is_admin_or_mod())
  with check (author_id = auth.uid() or public.is_admin_or_mod());

drop policy if exists listing_comments_update on public.listing_comments;
create policy listing_comments_update on public.listing_comments
  for update
  using (author_id = auth.uid() or public.is_admin_or_mod())
  with check (author_id = auth.uid() or public.is_admin_or_mod());

drop policy if exists listings_update on public.listings;
create policy listings_update on public.listings
  for update
  using (seller_id = auth.uid() or public.is_admin_or_mod())
  with check (seller_id = auth.uid() or public.is_admin_or_mod());

drop policy if exists posts_update on public.posts;
create policy posts_update on public.posts
  for update
  using (author_id = auth.uid() or public.is_admin_or_mod())
  with check (author_id = auth.uid() or public.is_admin_or_mod());

drop policy if exists frog_room_frogs_update on public.frog_room_frogs;
create policy frog_room_frogs_update on public.frog_room_frogs
  for update
  using (owner_id = auth.uid() or public.is_admin_or_mod())
  with check (owner_id = auth.uid() or public.is_admin_or_mod());

drop policy if exists frog_room_vivs_update on public.frog_room_vivariums;
create policy frog_room_vivs_update on public.frog_room_vivariums
  for update
  using (owner_id = auth.uid() or public.is_admin_or_mod())
  with check (owner_id = auth.uid() or public.is_admin_or_mod());
