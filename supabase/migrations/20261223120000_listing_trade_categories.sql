-- Additive category values for Frog Trading Post.
-- Existing listings.category stays NOT NULL. New rows default to frogs.
-- Old plants/feeders rows remain valid so current listings keep working.

alter table public.listings
  alter column category set default 'frogs';

alter table public.listings
  drop constraint if exists listings_category_check;

alter table public.listings
  add constraint listings_category_check
  check (category in (
    'frogs',
    'reptiles',
    'amphibians',
    'inverts',
    'supplies',
    'other',
    'plants',
    'feeders'
  ));
