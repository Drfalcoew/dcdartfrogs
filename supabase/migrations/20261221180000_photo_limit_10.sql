-- Allow up to 10 photos on wall posts, threads, replies, and listings.
-- Safe to re-run. Apply before merging the photo-grid change.

alter table public.wall_posts drop constraint if exists wall_posts_images_cap;
alter table public.wall_posts
  add constraint wall_posts_images_cap check (coalesce(array_length(image_urls, 1), 0) <= 10);

alter table public.threads drop constraint if exists threads_images_cap;
alter table public.threads
  add constraint threads_images_cap check (coalesce(array_length(image_urls, 1), 0) <= 10);

alter table public.posts drop constraint if exists posts_images_cap;
alter table public.posts
  add constraint posts_images_cap check (coalesce(array_length(image_urls, 1), 0) <= 10);

alter table public.listings drop constraint if exists listings_photos_cap;
alter table public.listings
  add constraint listings_photos_cap check (coalesce(array_length(photo_urls, 1), 0) <= 10);
