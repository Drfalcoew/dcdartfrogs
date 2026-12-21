import { mergeFeed, needsOnboarding } from './feed';
import { Listing, Thread, WallPost } from './types';

const post = (id: string, created_at: string): WallPost => ({
  id,
  author_id: 'a',
  body: 'hello',
  image_urls: [],
  like_count: 0,
  comment_count: 0,
  deleted_at: null,
  created_at,
});

const thread = (id: string, created_at: string): Thread => ({
  id,
  category_id: 'c',
  author_id: 'a',
  title: 'Thread',
  body: 'Body',
  image_urls: [],
  pinned: false,
  locked: false,
  deleted_at: null,
  like_count: 0,
  reply_count: 0,
  last_activity_at: created_at,
  created_at,
});

const listing = (id: string, created_at: string): Listing => ({
  id,
  seller_id: 'a',
  title: 'Listing',
  description: 'Desc',
  category: 'frogs',
  species: null,
  morph: null,
  sex: null,
  age: null,
  quantity: 1,
  price_cents: 1000,
  photo_urls: [],
  state: 'CA',
  city: null,
  shipping: false,
  local_pickup: true,
  status: 'active',
  deleted_at: null,
  created_at,
});

test('mergeFeed sorts wall posts, threads, and listings newest first', () => {
  const items = mergeFeed(
    [post('1', '2026-12-21T10:00:00Z')],
    [thread('2', '2026-12-21T12:00:00Z')],
    [listing('3', '2026-12-21T11:00:00Z')],
  );
  expect(items.map((item) => item.kind)).toEqual(['thread', 'listing', 'wall']);
});

test('needsOnboarding is true until onboarded_at is set', () => {
  expect(needsOnboarding(null)).toBe(true);
  expect(needsOnboarding({ onboarded_at: null })).toBe(true);
  expect(needsOnboarding({ onboarded_at: '2026-12-21T00:00:00Z' })).toBe(false);
});
