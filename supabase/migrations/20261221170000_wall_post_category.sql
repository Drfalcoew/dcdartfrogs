-- Optional category on wall posts so the unified composer can tag a post
-- without creating a forum thread. Safe to re-run.

alter table public.wall_posts
  add column if not exists category_id uuid references public.forum_categories (id);

create index if not exists wall_posts_category_idx
  on public.wall_posts (category_id, created_at desc)
  where deleted_at is null;
