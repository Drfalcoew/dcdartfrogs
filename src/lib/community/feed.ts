import { FeedItem, Listing, Thread, WallPost } from './types';

export const mergeFeed = (posts: WallPost[], threads: Thread[], listings: Listing[]): FeedItem[] => {
  const items: FeedItem[] = [
    ...posts.map((post) => ({ kind: 'wall' as const, id: `wall-${post.id}`, created_at: post.created_at, post })),
    ...threads.map((thread) => ({
      kind: 'thread' as const,
      id: `thread-${thread.id}`,
      created_at: thread.created_at,
      thread,
    })),
    ...listings.map((listing) => ({
      kind: 'listing' as const,
      id: `listing-${listing.id}`,
      created_at: listing.created_at,
      listing,
    })),
  ];

  return items.sort((a, b) => {
    const delta = new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    if (delta !== 0) {
      return delta;
    }
    return a.id.localeCompare(b.id);
  });
};

export const needsOnboarding = (profile: { onboarded_at?: string | null } | null | undefined): boolean =>
  !profile?.onboarded_at;
