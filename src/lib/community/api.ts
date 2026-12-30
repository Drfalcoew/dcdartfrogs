import { PAGE_SIZE } from '../../data/community';
import { requireSupabase, supabase } from '../supabase';
import { assertMaxLength, COMMENT_MAX_LENGTH, POST_MAX_LENGTH } from './limits';
import { dollarsToCentsBound, ListingFilters, listingSortColumn } from './filters';
import {
  Conversation,
  Feedback,
  ForumCategory,
  Listing,
  ListingComment,
  InboxRow,
  Message,
  Post,
  Profile,
  Report,
  Thread,
  WallComment,
  WallPost,
  FrogRoomFrog,
  FrogRoomVivarium,
  FotwEntry,
  FotwWinner,
} from './types';

const PROFILE_FIELDS =
  'id, username, display_name, avatar_url, region, bio, joined_at, role, verified_breeder, onboarded_at, email_notifications';
const PROFILE_FIELDS_ONBOARDED =
  'id, username, display_name, avatar_url, region, bio, joined_at, role, verified_breeder, onboarded_at';
const PROFILE_FIELDS_BASE =
  'id, username, display_name, avatar_url, region, bio, joined_at, role, verified_breeder';

const assertDeleted = (rows: { id: string }[] | null, message: string) => {
  if (!rows?.length) {
    throw new Error(message);
  }
};

const asProfile = (value: unknown): Profile | null => {
  if (!value || typeof value !== 'object') {
    return null;
  }
  return value as Profile;
};

const missingOnboardedColumn = (error: { message?: string } | null): boolean =>
  Boolean(error?.message && error.message.includes('onboarded_at'));

const missingEmailNotificationsColumn = (error: { message?: string } | null): boolean =>
  Boolean(error?.message && error.message.includes('email_notifications'));

const missingProfileColumn = (error: { message?: string } | null): boolean =>
  missingOnboardedColumn(error) || missingEmailNotificationsColumn(error);

export const fetchProfileById = async (id: string): Promise<Profile | null> => {
  const client = requireSupabase();
  const first = await client.from('profiles').select(PROFILE_FIELDS).eq('id', id).maybeSingle();
  if (first.error && missingEmailNotificationsColumn(first.error)) {
    const onboarded = await client.from('profiles').select(PROFILE_FIELDS_ONBOARDED).eq('id', id).maybeSingle();
    if (onboarded.error && missingOnboardedColumn(onboarded.error)) {
      const fallback = await client.from('profiles').select(PROFILE_FIELDS_BASE).eq('id', id).maybeSingle();
      if (fallback.error) {
        throw fallback.error;
      }
      return (fallback.data as Profile | null) ?? null;
    }
    if (onboarded.error) {
      throw onboarded.error;
    }
    return (onboarded.data as Profile | null) ?? null;
  }
  if (first.error && missingOnboardedColumn(first.error)) {
    const fallback = await client.from('profiles').select(PROFILE_FIELDS_BASE).eq('id', id).maybeSingle();
    if (fallback.error) {
      throw fallback.error;
    }
    return (fallback.data as Profile | null) ?? null;
  }
  if (first.error) {
    throw first.error;
  }
  return (first.data as Profile | null) ?? null;
};

export const searchProfiles = async (query: string, limit = 6): Promise<Profile[]> => {
  const client = requireSupabase();
  const needle = query.replace(/[^a-z0-9_ ]/gi, '').trim();
  if (!needle) {
    return [];
  }
  const { data, error } = await client
    .from('profiles')
    .select(PROFILE_FIELDS_BASE)
    .or(`username.ilike.%${needle}%,display_name.ilike.%${needle}%`)
    .limit(limit);
  if (error) {
    throw error;
  }
  return (data as Profile[]) ?? [];
};

export const fetchProfilesByUsernames = async (usernames: string[]): Promise<Profile[]> => {
  const names = Array.from(new Set(usernames.map((name) => name.toLowerCase()).filter(Boolean)));
  if (!names.length) {
    return [];
  }
  const client = requireSupabase();
  const { data, error } = await client.from('profiles').select(PROFILE_FIELDS_BASE).in('username', names);
  if (error) {
    throw error;
  }
  return (data as Profile[]) ?? [];
};

export const fetchProfileByUsername = async (username: string): Promise<Profile | null> => {
  const client = requireSupabase();
  const first = await client
    .from('profiles')
    .select(PROFILE_FIELDS)
    .eq('username', username.toLowerCase())
    .maybeSingle();
  if (first.error && missingProfileColumn(first.error)) {
    const fallback = await client
      .from('profiles')
      .select(PROFILE_FIELDS_BASE)
      .eq('username', username.toLowerCase())
      .maybeSingle();
    if (fallback.error) {
      throw fallback.error;
    }
    return (fallback.data as Profile | null) ?? null;
  }
  if (first.error) {
    throw first.error;
  }
  return (first.data as Profile | null) ?? null;
};

export const updateOwnProfile = async (
  id: string,
  patch: Partial<
    Pick<Profile, 'username' | 'display_name' | 'avatar_url' | 'region' | 'bio' | 'onboarded_at' | 'email_notifications'>
  >,
): Promise<Profile> => {
  const client = requireSupabase();
  const first = await client.from('profiles').update(patch).eq('id', id).select(PROFILE_FIELDS).single();
  if (first.error && missingEmailNotificationsColumn(first.error)) {
    const { email_notifications: _ignoredEmail, ...withoutEmail } = patch;
    const retry = await client.from('profiles').update(withoutEmail).eq('id', id).select(PROFILE_FIELDS_ONBOARDED).single();
    if (retry.error && missingOnboardedColumn(retry.error)) {
      const { onboarded_at: _ignored, ...rest } = withoutEmail;
      const fallback = await client.from('profiles').update(rest).eq('id', id).select(PROFILE_FIELDS_BASE).single();
      if (fallback.error) {
        throw fallback.error;
      }
      return fallback.data as Profile;
    }
    if (retry.error) {
      throw retry.error;
    }
    return retry.data as Profile;
  }
  if (first.error && missingOnboardedColumn(first.error)) {
    const { onboarded_at: _ignored, ...rest } = patch;
    const fallback = await client.from('profiles').update(rest).eq('id', id).select(PROFILE_FIELDS_BASE).single();
    if (fallback.error) {
      throw fallback.error;
    }
    return fallback.data as Profile;
  }
  if (first.error) {
    throw first.error;
  }
  return first.data as Profile;
};

export const fetchCategories = async (): Promise<ForumCategory[]> => {
  if (!supabase) {
    return [];
  }
  const { data, error } = await supabase.from('forum_categories').select('*').order('sort_order');
  if (error) {
    throw error;
  }
  return (data as ForumCategory[]) ?? [];
};

export const fetchThreads = async (options: {
  categoryId?: string;
  query?: string;
  page?: number;
  limit?: number;
  sort?: 'latest' | 'top' | 'unanswered';
}): Promise<{ threads: Thread[]; count: number }> => {
  if (!supabase) {
    return { threads: [], count: 0 };
  }
  const page = options.page ?? 1;
  const size = options.limit ?? PAGE_SIZE;
  const from = (page - 1) * size;
  const to = from + size - 1;
  let request = supabase
    .from('threads')
    .select(`*, author:profiles!threads_author_id_fkey(${PROFILE_FIELDS_BASE}), category:forum_categories(*)`, {
      count: 'exact',
    })
    .is('deleted_at', null)
    .order('pinned', { ascending: false })
    .range(from, to);

  if (options.sort === 'top') {
    request = request.order('like_count', { ascending: false }).order('last_activity_at', { ascending: false });
  } else {
    request = request.order('last_activity_at', { ascending: false });
  }
  if (options.sort === 'unanswered') {
    request = request.eq('reply_count', 0);
  }

  if (options.categoryId) {
    request = request.eq('category_id', options.categoryId);
  }
  if (options.query?.trim()) {
    request = request.textSearch('search_vector', options.query.trim(), { type: 'plain', config: 'english' });
  }

  const { data, error, count } = await request;
  if (error) {
    throw error;
  }
  const threads = ((data as Thread[]) ?? []).map((thread) => ({
    ...thread,
    author: asProfile(thread.author),
    category: (thread.category as ForumCategory | null) ?? null,
  }));
  return { threads, count: count ?? threads.length };
};

export const fetchThreadsByAuthor = async (authorId: string, limit = 40): Promise<Thread[]> => {
  if (!supabase) {
    return [];
  }
  const { data, error } = await supabase
    .from('threads')
    .select(`*, author:profiles!threads_author_id_fkey(${PROFILE_FIELDS_BASE}), category:forum_categories(*)`)
    .eq('author_id', authorId)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) {
    throw error;
  }
  return ((data as Thread[]) ?? []).map((thread) => ({
    ...thread,
    author: asProfile(thread.author),
    category: (thread.category as ForumCategory | null) ?? null,
  }));
};

export const fetchThread = async (id: string): Promise<Thread | null> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('threads')
    .select(`*, author:profiles!threads_author_id_fkey(${PROFILE_FIELDS_BASE}), category:forum_categories(*)`)
    .eq('id', id)
    .maybeSingle();
  if (error) {
    throw error;
  }
  if (!data) {
    return null;
  }
  const thread = data as Thread;
  return {
    ...thread,
    author: asProfile(thread.author),
    category: (thread.category as ForumCategory | null) ?? null,
  };
};

export const fetchLatestPosts = async (threadId: string, limit = 2): Promise<Post[]> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('posts')
    .select(`*, author:profiles!posts_author_id_fkey(${PROFILE_FIELDS_BASE})`)
    .eq('thread_id', threadId)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) {
    throw error;
  }
  return ((data as Post[]) ?? [])
    .map((post) => ({ ...post, author: asProfile(post.author) }))
    .reverse();
};

export const fetchPosts = async (threadId: string, page = 1): Promise<{ posts: Post[]; count: number }> => {
  const client = requireSupabase();
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;
  const { data, error, count } = await client
    .from('posts')
    .select(`*, author:profiles!posts_author_id_fkey(${PROFILE_FIELDS_BASE})`, { count: 'exact' })
    .eq('thread_id', threadId)
    .is('deleted_at', null)
    .order('created_at', { ascending: true })
    .range(from, to);
  if (error) {
    throw error;
  }
  const posts = ((data as Post[]) ?? []).map((post) => ({ ...post, author: asProfile(post.author) }));
  return { posts, count: count ?? posts.length };
};

export const createThread = async (input: {
  categoryId: string;
  authorId: string;
  title: string;
  body: string;
  imageUrls: string[];
}): Promise<Thread> => {
  assertMaxLength(input.body, POST_MAX_LENGTH, 'Post');
  const client = requireSupabase();
  const { data, error } = await client
    .from('threads')
    .insert({
      category_id: input.categoryId,
      author_id: input.authorId,
      title: input.title,
      body: input.body,
      image_urls: input.imageUrls,
    })
    .select('*')
    .single();
  if (error) {
    throw error;
  }
  return data as Thread;
};

export const createPost = async (input: {
  threadId: string;
  authorId: string;
  body: string;
  imageUrls: string[];
}): Promise<Post> => {
  assertMaxLength(input.body, COMMENT_MAX_LENGTH, 'Reply');
  const client = requireSupabase();
  const { data, error } = await client
    .from('posts')
    .insert({
      thread_id: input.threadId,
      author_id: input.authorId,
      body: input.body,
      image_urls: input.imageUrls,
    })
    .select('*')
    .single();
  if (error) {
    throw error;
  }
  return data as Post;
};

export const toggleThreadLike = async (threadId: string, userId: string, liked: boolean): Promise<void> => {
  const client = requireSupabase();
  if (liked) {
    const { error } = await client.from('thread_likes').delete().eq('thread_id', threadId).eq('user_id', userId);
    if (error) {
      throw error;
    }
    return;
  }
  const { error } = await client.from('thread_likes').insert({ thread_id: threadId, user_id: userId });
  if (error) {
    throw error;
  }
};

export const togglePostLike = async (postId: string, userId: string, liked: boolean): Promise<void> => {
  const client = requireSupabase();
  if (liked) {
    const { error } = await client.from('post_likes').delete().eq('post_id', postId).eq('user_id', userId);
    if (error) {
      throw error;
    }
    return;
  }
  const { error } = await client.from('post_likes').insert({ post_id: postId, user_id: userId });
  if (error) {
    throw error;
  }
};

export const fetchLikedThreadIds = async (userId: string, threadIds: string[]): Promise<Set<string>> => {
  if (!threadIds.length) {
    return new Set();
  }
  const client = requireSupabase();
  const { data, error } = await client
    .from('thread_likes')
    .select('thread_id')
    .eq('user_id', userId)
    .in('thread_id', threadIds);
  if (error) {
    throw error;
  }
  return new Set((data ?? []).map((row) => row.thread_id as string));
};

export const fetchLikedPostIds = async (userId: string, postIds: string[]): Promise<Set<string>> => {
  if (!postIds.length) {
    return new Set();
  }
  const client = requireSupabase();
  const { data, error } = await client.from('post_likes').select('post_id').eq('user_id', userId).in('post_id', postIds);
  if (error) {
    throw error;
  }
  return new Set((data ?? []).map((row) => row.post_id as string));
};

export const moderateThread = async (
  threadId: string,
  patch: Partial<Pick<Thread, 'pinned' | 'locked' | 'deleted_at'>>,
): Promise<void> => {
  const client = requireSupabase();
  const { error } = await client.from('threads').update(patch).eq('id', threadId);
  if (error) {
    throw error;
  }
};

export const moderatePost = async (postId: string, deletedAt: string): Promise<void> => {
  const client = requireSupabase();
  const { data, error } = await client.from('posts').update({ deleted_at: deletedAt }).eq('id', postId).select('id');
  if (error) {
    throw error;
  }
  assertDeleted(data, 'Could not delete that reply.');
};

export const fetchListings = async (
  filters: ListingFilters,
  page = 1,
  limit = PAGE_SIZE,
): Promise<{ listings: Listing[]; count: number }> => {
  if (!supabase) {
    return { listings: [], count: 0 };
  }
  const from = (page - 1) * limit;
  const to = from + limit - 1;
  const sort = listingSortColumn(filters.sort);
  let request = supabase
    .from('listings')
    .select(`*, seller:profiles!listings_seller_id_fkey(${PROFILE_FIELDS_BASE})`, { count: 'exact' })
    .is('deleted_at', null)
    .order(sort.column, { ascending: sort.ascending })
    .range(from, to);

  const status = filters.status ?? 'active';
  if (status !== 'all') {
    request = request.eq('status', status);
  }
  if (filters.category === 'supplies') {
    request = request.in('category', ['supplies', 'plants', 'feeders']);
  } else if (filters.category) {
    request = request.eq('category', filters.category);
  }
  if (filters.state) {
    request = request.eq('state', filters.state);
  }
  if (filters.species?.trim()) {
    request = request.ilike('species', `%${filters.species.trim()}%`);
  }
  const min = dollarsToCentsBound(filters.minPrice);
  const max = dollarsToCentsBound(filters.maxPrice);
  if (min !== null) {
    request = request.gte('price_cents', min);
  }
  if (max !== null) {
    request = request.lte('price_cents', max);
  }
  if (filters.query?.trim()) {
    request = request.textSearch('search_vector', filters.query.trim(), { type: 'plain', config: 'english' });
  }

  const { data, error, count } = await request;
  if (error) {
    throw error;
  }
  const listings = ((data as Listing[]) ?? []).map((listing) => ({
    ...listing,
    seller: asProfile(listing.seller),
  }));
  return { listings, count: count ?? listings.length };
};

export const fetchListing = async (id: string): Promise<Listing | null> => {
  const client = requireSupabase();
  const first = await client
    .from('listings')
    .select(
      `*, seller:profiles!listings_seller_id_fkey(${PROFILE_FIELDS_BASE}), buyer:profiles!listings_buyer_id_fkey(${PROFILE_FIELDS_BASE})`,
    )
    .eq('id', id)
    .maybeSingle();
  if (first.error && (first.error.message.includes('buyer_id') || first.error.message.includes('listings_buyer_id_fkey'))) {
    const fallback = await client
      .from('listings')
      .select(`*, seller:profiles!listings_seller_id_fkey(${PROFILE_FIELDS_BASE})`)
      .eq('id', id)
      .maybeSingle();
    if (fallback.error) {
      throw fallback.error;
    }
    if (!fallback.data) {
      return null;
    }
    const listing = fallback.data as Listing;
    return { ...listing, seller: asProfile(listing.seller) };
  }
  if (first.error) {
    throw first.error;
  }
  if (!first.data) {
    return null;
  }
  const listing = first.data as Listing;
  return { ...listing, seller: asProfile(listing.seller), buyer: asProfile(listing.buyer) };
};

export const fetchSellerListings = async (sellerId: string): Promise<Listing[]> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('listings')
    .select(`*, seller:profiles!listings_seller_id_fkey(${PROFILE_FIELDS_BASE})`)
    .eq('seller_id', sellerId)
    .is('deleted_at', null)
    .order('created_at', { ascending: false });
  if (error) {
    throw error;
  }
  return ((data as Listing[]) ?? []).map((listing) => ({ ...listing, seller: asProfile(listing.seller) }));
};

export const createListing = async (
  input: Omit<Listing, 'id' | 'created_at' | 'deleted_at' | 'seller' | 'status'> & { status?: Listing['status'] },
): Promise<Listing> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('listings')
    .insert({
      seller_id: input.seller_id,
      title: input.title,
      description: input.description,
      category: input.category,
      species: input.species,
      morph: input.morph,
      sex: input.sex,
      age: input.age,
      quantity: input.quantity,
      price_cents: input.price_cents,
      photo_urls: input.photo_urls,
      state: input.state,
      city: input.city,
      shipping: input.shipping,
      local_pickup: input.local_pickup,
      status: 'active',
    })
    .select('*')
    .single();
  if (error) {
    throw error;
  }
  return data as Listing;
};

export const updateListing = async (id: string, patch: Partial<Listing>): Promise<void> => {
  const client = requireSupabase();
  const { seller: _seller, ...rest } = patch;
  const { error } = await client.from('listings').update(rest).eq('id', id);
  if (error) {
    throw error;
  }
};

export const startConversation = async (otherId: string, listingId?: string | null): Promise<string> => {
  const client = requireSupabase();
  const { data, error } = await client.rpc('start_conversation', {
    other_id: otherId,
    about_listing: listingId ?? null,
  });
  if (error) {
    throw error;
  }
  return data as string;
};

export const fetchConversations = async (userId: string): Promise<Conversation[]> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('conversations')
    .select('*')
    .or(`user_low.eq.${userId},user_high.eq.${userId}`)
    .order('last_message_at', { ascending: false });
  if (error) {
    throw error;
  }
  return (data as Conversation[]) ?? [];
};

export const fetchConversation = async (id: string): Promise<Conversation | null> => {
  const client = requireSupabase();
  const { data, error } = await client.from('conversations').select('*').eq('id', id).maybeSingle();
  if (error) {
    throw error;
  }
  return (data as Conversation | null) ?? null;
};

export const fetchMessages = async (conversationId: string): Promise<Message[]> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('messages')
    .select('*')
    .eq('conversation_id', conversationId)
    .order('created_at', { ascending: true });
  if (error) {
    throw error;
  }
  return (data as Message[]) ?? [];
};

export const sendMessage = async (conversationId: string, senderId: string, body: string): Promise<void> => {
  const client = requireSupabase();
  const { error } = await client.from('messages').insert({
    conversation_id: conversationId,
    sender_id: senderId,
    body,
  });
  if (error) {
    throw error;
  }
};

export const markConversationRead = async (conversationId: string, userId: string): Promise<void> => {
  const client = requireSupabase();
  const { error } = await client.from('conversation_reads').upsert({
    conversation_id: conversationId,
    user_id: userId,
    last_read_at: new Date().toISOString(),
  });
  if (error) {
    throw error;
  }
};

export const fetchUnreadCount = async (userId: string): Promise<number> => {
  if (!supabase) {
    return 0;
  }
  const conversations = await fetchConversations(userId);
  if (!conversations.length) {
    return 0;
  }
  const ids = conversations.map((item) => item.id);
  const { data: reads, error: readError } = await supabase
    .from('conversation_reads')
    .select('conversation_id, last_read_at')
    .eq('user_id', userId)
    .in('conversation_id', ids);
  if (readError) {
    throw readError;
  }
  const readMap = new Map((reads ?? []).map((row) => [row.conversation_id as string, row.last_read_at as string]));
  let unread = 0;
  for (const conversation of conversations) {
    const since = readMap.get(conversation.id) ?? '1970-01-01T00:00:00Z';
    const { count, error } = await supabase
      .from('messages')
      .select('id', { count: 'exact', head: true })
      .eq('conversation_id', conversation.id)
      .neq('sender_id', userId)
      .gt('created_at', since);
    if (error) {
      throw error;
    }
    unread += count ?? 0;
  }
  return unread;
};

export const fetchInboxRows = async (userId: string): Promise<InboxRow[]> => {
  const conversations = await fetchConversations(userId);
  if (!conversations.length) {
    return [];
  }
  const ids = conversations.map((item) => item.id);
  const otherIds = conversations.map((item) => (item.user_low === userId ? item.user_high : item.user_low));
  const client = requireSupabase();
  const [{ data: profiles, error: profileError }, { data: messages, error: messageError }, { data: reads, error: readError }] =
    await Promise.all([
      client.from('profiles').select(PROFILE_FIELDS_BASE).in('id', otherIds),
      client
        .from('messages')
        .select('id, conversation_id, sender_id, body, created_at')
        .in('conversation_id', ids)
        .order('created_at', { ascending: false }),
      client.from('conversation_reads').select('conversation_id, last_read_at').eq('user_id', userId).in('conversation_id', ids),
    ]);
  if (profileError) {
    throw profileError;
  }
  if (messageError) {
    throw messageError;
  }
  if (readError) {
    throw readError;
  }
  const profileMap = new Map(((profiles as Profile[]) ?? []).map((profile) => [profile.id, profile]));
  const latest = new Map<string, Message>();
  for (const message of (messages as Message[]) ?? []) {
    if (!latest.has(message.conversation_id)) {
      latest.set(message.conversation_id, message);
    }
  }
  const readMap = new Map((reads ?? []).map((row) => [row.conversation_id as string, row.last_read_at as string]));
  return conversations.map((conversation) => {
    const otherId = conversation.user_low === userId ? conversation.user_high : conversation.user_low;
    const last = latest.get(conversation.id);
    const since = readMap.get(conversation.id) ?? '1970-01-01T00:00:00Z';
    const unread = Boolean(last && last.sender_id !== userId && last.created_at > since);
    return {
      ...conversation,
      other: profileMap.get(otherId) ?? null,
      preview: last?.body ?? '',
      unread,
    };
  });
};

export const createReport = async (input: {
  reporterId: string;
  targetType: Report['target_type'];
  targetId: string;
  reason: string;
  details?: string;
}): Promise<void> => {
  const client = requireSupabase();
  const { error } = await client.from('reports').insert({
    reporter_id: input.reporterId,
    target_type: input.targetType,
    target_id: input.targetId,
    reason: input.reason,
    details: input.details ?? null,
  });
  if (error) {
    throw error;
  }
};

export const fetchOpenReports = async (): Promise<Report[]> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('reports')
    .select('*')
    .eq('status', 'open')
    .order('created_at', { ascending: false });
  if (error) {
    throw error;
  }
  return (data as Report[]) ?? [];
};

export const resolveReport = async (
  id: string,
  status: 'resolved' | 'dismissed',
  resolverId: string,
): Promise<void> => {
  const client = requireSupabase();
  const { error } = await client
    .from('reports')
    .update({ status, resolver_id: resolverId, resolved_at: new Date().toISOString() })
    .eq('id', id);
  if (error) {
    throw error;
  }
};

export const blockUser = async (blockerId: string, blockedId: string): Promise<void> => {
  const client = requireSupabase();
  const { error } = await client.from('blocks').insert({ blocker_id: blockerId, blocked_id: blockedId });
  if (error) {
    throw error;
  }
};

export const unblockUser = async (blockerId: string, blockedId: string): Promise<void> => {
  const client = requireSupabase();
  const { error } = await client.from('blocks').delete().eq('blocker_id', blockerId).eq('blocked_id', blockedId);
  if (error) {
    throw error;
  }
};

export const fetchBlockedIds = async (userId: string): Promise<Set<string>> => {
  const client = requireSupabase();
  const { data, error } = await client.from('blocks').select('blocked_id').eq('blocker_id', userId);
  if (error) {
    throw error;
  }
  return new Set((data ?? []).map((row) => row.blocked_id as string));
};

export const fetchFeedbackForUser = async (userId: string): Promise<Feedback[]> => {
  const client = requireSupabase();
  const first = await client
    .from('feedback')
    .select(
      `*, from_profile:profiles!feedback_from_id_fkey(${PROFILE_FIELDS_BASE}), listing:listings!feedback_listing_id_fkey(id, seller_id, buyer_id, title)`,
    )
    .eq('to_id', userId)
    .order('created_at', { ascending: false });
  if (first.error && first.error.message.includes('buyer_id')) {
    const fallback = await client
      .from('feedback')
      .select(`*, from_profile:profiles!feedback_from_id_fkey(${PROFILE_FIELDS_BASE})`)
      .eq('to_id', userId)
      .order('created_at', { ascending: false });
    if (fallback.error) {
      throw fallback.error;
    }
    return ((fallback.data as Feedback[]) ?? []).map((item) => ({
      ...item,
      from_profile: asProfile(item.from_profile),
    }));
  }
  if (first.error) {
    throw first.error;
  }
  return ((first.data as Feedback[]) ?? []).map((item) => ({
    ...item,
    from_profile: asProfile(item.from_profile),
    listing: item.listing ?? null,
  }));
};

export const fetchFeedbackForListing = async (listingId: string): Promise<Feedback[]> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('feedback')
    .select(`*, from_profile:profiles!feedback_from_id_fkey(${PROFILE_FIELDS_BASE})`)
    .eq('listing_id', listingId)
    .order('created_at', { ascending: false });
  if (error) {
    throw error;
  }
  return ((data as Feedback[]) ?? []).map((item) => ({
    ...item,
    from_profile: asProfile(item.from_profile),
  }));
};

export const fetchListingBuyerCandidates = async (listingId: string): Promise<Profile[]> => {
  const client = requireSupabase();
  const { data, error } = await client.rpc('listing_buyer_candidates', { p_listing_id: listingId });
  if (error) {
    throw error;
  }
  return (data as Profile[]) ?? [];
};

export const leaveFeedback = async (input: {
  fromId: string;
  toId: string;
  listingId: string;
  stars: number;
  rating?: Feedback['rating'];
  comment?: string;
}): Promise<void> => {
  const client = requireSupabase();
  const stars = Math.min(5, Math.max(1, Math.round(input.stars)));
  const rating = input.rating ?? (stars >= 4 ? 'positive' : stars === 3 ? 'neutral' : 'negative');
  const payload = {
    from_id: input.fromId,
    to_id: input.toId,
    listing_id: input.listingId,
    rating,
    stars,
    comment: input.comment?.trim() ? input.comment.trim() : null,
  };
  const first = await client.from('feedback').insert(payload);
  if (first.error && first.error.message.includes('stars')) {
    const { stars: _stars, ...legacy } = payload;
    const retry = await client.from('feedback').insert(legacy);
    if (retry.error) {
      throw retry.error;
    }
    return;
  }
  if (first.error) {
    throw first.error;
  }
};

export const uploadCommunityImage = async (
  bucket: 'avatars' | 'forum' | 'listings',
  userId: string,
  blob: Blob,
): Promise<string> => {
  const client = requireSupabase();
  const path = `${userId}/${crypto.randomUUID()}.jpg`;
  const { error } = await client.storage.from(bucket).upload(path, blob, {
    contentType: 'image/jpeg',
    upsert: false,
  });
  if (error) {
    throw error;
  }
  const { data } = client.storage.from(bucket).getPublicUrl(path);
  return data.publicUrl;
};

export const setVerifiedBreeder = async (userId: string, verified: boolean): Promise<void> => {
  const client = requireSupabase();
  const { error } = await client.from('profiles').update({ verified_breeder: verified }).eq('id', userId);
  if (error) {
    throw error;
  }
};

export const setUserRole = async (userId: string, role: Profile['role']): Promise<void> => {
  const client = requireSupabase();
  const { error } = await client.from('profiles').update({ role }).eq('id', userId);
  if (error) {
    throw error;
  }
};

const mapWallPost = (post: WallPost): WallPost => ({
  ...post,
  author: asProfile(post.author),
  category: Array.isArray(post.category) ? post.category[0] ?? null : post.category ?? null,
});

export const fetchWallPosts = async (
  limit = 12,
  options?: { categoryId?: string; includeUncategorized?: boolean },
): Promise<WallPost[]> => {
  if (!supabase) {
    return [];
  }
  let request = supabase
    .from('wall_posts')
    .select(`*, author:profiles!wall_posts_author_id_fkey(${PROFILE_FIELDS_BASE}), category:forum_categories(*)`)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (options?.categoryId && options.includeUncategorized) {
    request = request.or(`category_id.eq.${options.categoryId},category_id.is.null`);
  } else if (options?.categoryId) {
    request = request.eq('category_id', options.categoryId);
  }
  const first = await request;
  if (first.error && /category_id|forum_categories/i.test(first.error.message)) {
    const fallback = await supabase
      .from('wall_posts')
      .select(`*, author:profiles!wall_posts_author_id_fkey(${PROFILE_FIELDS_BASE})`)
      .is('deleted_at', null)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (fallback.error) {
      throw fallback.error;
    }
    return ((fallback.data as WallPost[]) ?? []).map(mapWallPost);
  }
  if (first.error) {
    throw first.error;
  }
  return ((first.data as WallPost[]) ?? []).map(mapWallPost);
};

export const fetchWallPostById = async (postId: string): Promise<WallPost | null> => {
  if (!supabase) {
    return null;
  }
  const first = await supabase
    .from('wall_posts')
    .select(`*, author:profiles!wall_posts_author_id_fkey(${PROFILE_FIELDS_BASE}), category:forum_categories(*)`)
    .eq('id', postId)
    .is('deleted_at', null)
    .maybeSingle();
  if (first.error && /category_id|forum_categories/i.test(first.error.message)) {
    const fallback = await supabase
      .from('wall_posts')
      .select(`*, author:profiles!wall_posts_author_id_fkey(${PROFILE_FIELDS_BASE})`)
      .eq('id', postId)
      .is('deleted_at', null)
      .maybeSingle();
    if (fallback.error) {
      throw fallback.error;
    }
    return fallback.data ? mapWallPost(fallback.data as WallPost) : null;
  }
  if (first.error) {
    throw first.error;
  }
  return first.data ? mapWallPost(first.data as WallPost) : null;
};

export const fetchWallPostsByAuthor = async (authorId: string, limit = 40): Promise<WallPost[]> => {
  if (!supabase) {
    return [];
  }
  const first = await supabase
    .from('wall_posts')
    .select(`*, author:profiles!wall_posts_author_id_fkey(${PROFILE_FIELDS_BASE}), category:forum_categories(*)`)
    .eq('author_id', authorId)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (first.error && /category_id|forum_categories/i.test(first.error.message)) {
    const fallback = await supabase
      .from('wall_posts')
      .select(`*, author:profiles!wall_posts_author_id_fkey(${PROFILE_FIELDS_BASE})`)
      .eq('author_id', authorId)
      .is('deleted_at', null)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (fallback.error) {
      throw fallback.error;
    }
    return ((fallback.data as WallPost[]) ?? []).map(mapWallPost);
  }
  if (first.error) {
    throw first.error;
  }
  return ((first.data as WallPost[]) ?? []).map(mapWallPost);
};

export const createWallPost = async (input: {
  authorId: string;
  body: string;
  imageUrls: string[];
  categoryId?: string | null;
}): Promise<WallPost> => {
  assertMaxLength(input.body, POST_MAX_LENGTH, 'Post');
  const client = requireSupabase();
  const payload: Record<string, unknown> = {
    author_id: input.authorId,
    body: input.body,
    image_urls: input.imageUrls,
  };
  if (input.categoryId) {
    payload.category_id = input.categoryId;
  }
  const first = await client
    .from('wall_posts')
    .insert(payload)
    .select(`*, author:profiles!wall_posts_author_id_fkey(${PROFILE_FIELDS_BASE})`)
    .single();
  if (first.error && input.categoryId && /category_id/i.test(first.error.message)) {
    const fallback = await client
      .from('wall_posts')
      .insert({
        author_id: input.authorId,
        body: input.body,
        image_urls: input.imageUrls,
      })
      .select(`*, author:profiles!wall_posts_author_id_fkey(${PROFILE_FIELDS_BASE})`)
      .single();
    if (fallback.error) {
      throw fallback.error;
    }
    const post = fallback.data as WallPost;
    return { ...post, author: asProfile(post.author) };
  }
  if (first.error) {
    throw first.error;
  }
  const post = first.data as WallPost;
  return { ...post, author: asProfile(post.author) };
};

export const deleteWallPost = async (postId: string): Promise<void> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('wall_posts')
    .update({ deleted_at: new Date().toISOString() })
    .eq('id', postId)
    .select('id');
  if (error) {
    throw error;
  }
  assertDeleted(data, 'Could not delete that post.');
};

export const fetchWallComments = async (postId: string): Promise<WallComment[]> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('wall_comments')
    .select(`*, author:profiles!wall_comments_author_id_fkey(${PROFILE_FIELDS_BASE})`)
    .eq('post_id', postId)
    .is('deleted_at', null)
    .order('created_at', { ascending: true });
  if (error) {
    throw error;
  }
  return ((data as WallComment[]) ?? []).map((comment) => ({ ...comment, author: asProfile(comment.author) }));
};

export const createWallComment = async (input: {
  postId: string;
  authorId: string;
  body: string;
}): Promise<WallComment> => {
  assertMaxLength(input.body, COMMENT_MAX_LENGTH, 'Comment');
  const client = requireSupabase();
  const { data, error } = await client
    .from('wall_comments')
    .insert({
      post_id: input.postId,
      author_id: input.authorId,
      body: input.body,
    })
    .select(`*, author:profiles!wall_comments_author_id_fkey(${PROFILE_FIELDS_BASE})`)
    .single();
  if (error) {
    throw error;
  }
  const comment = data as WallComment;
  return { ...comment, author: asProfile(comment.author) };
};

export const deleteWallComment = async (commentId: string): Promise<void> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('wall_comments')
    .update({ deleted_at: new Date().toISOString() })
    .eq('id', commentId)
    .select('id');
  if (error) {
    throw error;
  }
  assertDeleted(data, 'Could not delete that comment.');
};

export const toggleWallLike = async (postId: string, userId: string, liked: boolean): Promise<void> => {
  const client = requireSupabase();
  if (liked) {
    const { error } = await client.from('wall_post_likes').delete().eq('post_id', postId).eq('user_id', userId);
    if (error) {
      throw error;
    }
    return;
  }
  const { error } = await client.from('wall_post_likes').insert({ post_id: postId, user_id: userId });
  if (error) {
    throw error;
  }
};

export const fetchLikedWallPostIds = async (userId: string, postIds: string[]): Promise<Set<string>> => {
  if (!postIds.length) {
    return new Set();
  }
  const client = requireSupabase();
  const { data, error } = await client
    .from('wall_post_likes')
    .select('post_id')
    .eq('user_id', userId)
    .in('post_id', postIds);
  if (error) {
    throw error;
  }
  return new Set((data ?? []).map((row) => row.post_id as string));
};

export const fetchFrogRoom = async (
  ownerId: string,
): Promise<{ frogs: FrogRoomFrog[]; vivariums: FrogRoomVivarium[] }> => {
  const client = requireSupabase();
  const [frogs, vivariums] = await Promise.all([
    client
      .from('frog_room_frogs')
      .select('*')
      .eq('owner_id', ownerId)
      .is('deleted_at', null)
      .order('created_at', { ascending: false }),
    client
      .from('frog_room_vivariums')
      .select('*')
      .eq('owner_id', ownerId)
      .is('deleted_at', null)
      .order('created_at', { ascending: false }),
  ]);
  if (frogs.error) {
    throw frogs.error;
  }
  if (vivariums.error) {
    throw vivariums.error;
  }
  return {
    frogs: (frogs.data as FrogRoomFrog[]) ?? [],
    vivariums: (vivariums.data as FrogRoomVivarium[]) ?? [],
  };
};

export const createFrog = async (
  input: Omit<FrogRoomFrog, 'id' | 'deleted_at' | 'created_at'>,
): Promise<FrogRoomFrog> => {
  const client = requireSupabase();
  const { data, error } = await client.from('frog_room_frogs').insert(input).select('*').single();
  if (error) {
    throw error;
  }
  return data as FrogRoomFrog;
};

export const createVivarium = async (
  input: Omit<FrogRoomVivarium, 'id' | 'deleted_at' | 'created_at'>,
): Promise<FrogRoomVivarium> => {
  const client = requireSupabase();
  const { data, error } = await client.from('frog_room_vivariums').insert(input).select('*').single();
  if (error) {
    throw error;
  }
  return data as FrogRoomVivarium;
};

export const softDeleteFrog = async (id: string): Promise<void> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('frog_room_frogs')
    .update({ deleted_at: new Date().toISOString() })
    .eq('id', id)
    .select('id');
  if (error) {
    throw error;
  }
  assertDeleted(data, 'Could not remove that frog.');
};

export const softDeleteVivarium = async (id: string): Promise<void> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('frog_room_vivariums')
    .update({ deleted_at: new Date().toISOString() })
    .eq('id', id)
    .select('id');
  if (error) {
    throw error;
  }
  assertDeleted(data, 'Could not remove that vivarium.');
};

export const fetchFotwEntries = async (): Promise<FotwEntry[]> => {
  if (!supabase) {
    return [];
  }
  const { data, error } = await supabase
    .from('fotw_current_entries')
    .select('*')
    .order('vote_count', { ascending: false })
    .order('created_at', { ascending: true });
  if (error) {
    throw error;
  }
  return ((data as FotwEntry[]) ?? []).map((entry) => ({
    ...entry,
    vote_count: Number(entry.vote_count) || 0,
  }));
};

export const fetchFotwWinner = async (): Promise<FotwWinner | null> => {
  if (!supabase) {
    return null;
  }
  const { data, error } = await supabase.from('fotw_last_winner').select('*').maybeSingle();
  if (error) {
    throw error;
  }
  if (!data) {
    return null;
  }
  return { ...(data as FotwWinner), vote_count: Number((data as FotwWinner).vote_count) || 0 };
};

export const fetchMyFotwVote = async (userId: string, weekStart: string): Promise<string | null> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('fotw_votes')
    .select('entry_id')
    .eq('voter_id', userId)
    .eq('week_start', weekStart)
    .maybeSingle();
  if (error) {
    throw error;
  }
  return (data?.entry_id as string | undefined) ?? null;
};

export const enterFotw = async (input: {
  frogId: string;
  ownerId: string;
  photoUrl: string;
  caption?: string;
}): Promise<void> => {
  const client = requireSupabase();
  const { error } = await client.from('fotw_entries').insert({
    frog_id: input.frogId,
    owner_id: input.ownerId,
    photo_url: input.photoUrl,
    caption: input.caption ?? null,
    week_start: '1970-01-01',
  });
  if (error) {
    throw error;
  }
};

export const fetchListingComments = async (listingId: string, limit = 20): Promise<ListingComment[]> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('listing_comments')
    .select(`*, author:profiles!listing_comments_author_id_fkey(${PROFILE_FIELDS_BASE})`)
    .eq('listing_id', listingId)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) {
    throw error;
  }
  return ((data as ListingComment[]) ?? [])
    .map((comment) => ({ ...comment, author: asProfile(comment.author) }))
    .reverse();
};

export const createListingComment = async (input: {
  listingId: string;
  authorId: string;
  body: string;
}): Promise<ListingComment> => {
  assertMaxLength(input.body, COMMENT_MAX_LENGTH, 'Comment');
  const client = requireSupabase();
  const { data, error } = await client
    .from('listing_comments')
    .insert({
      listing_id: input.listingId,
      author_id: input.authorId,
      body: input.body,
    })
    .select(`*, author:profiles!listing_comments_author_id_fkey(${PROFILE_FIELDS_BASE})`)
    .single();
  if (error) {
    throw error;
  }
  const comment = data as ListingComment;
  return { ...comment, author: asProfile(comment.author) };
};

export const deleteListingComment = async (id: string): Promise<void> => {
  const client = requireSupabase();
  const { data, error } = await client
    .from('listing_comments')
    .update({ deleted_at: new Date().toISOString() })
    .eq('id', id)
    .select('id');
  if (error) {
    throw error;
  }
  assertDeleted(data, 'Could not delete that comment.');
};

export const toggleListingLike = async (listingId: string, userId: string, liked: boolean): Promise<void> => {
  const client = requireSupabase();
  if (liked) {
    const { error } = await client.from('listing_likes').delete().eq('listing_id', listingId).eq('user_id', userId);
    if (error) {
      throw error;
    }
    return;
  }
  const { error } = await client.from('listing_likes').insert({ listing_id: listingId, user_id: userId });
  if (error) {
    throw error;
  }
};

export const fetchLikedListingIds = async (userId: string, listingIds: string[]): Promise<Set<string>> => {
  if (!listingIds.length) {
    return new Set();
  }
  const client = requireSupabase();
  const { data, error } = await client
    .from('listing_likes')
    .select('listing_id')
    .eq('user_id', userId)
    .in('listing_id', listingIds);
  if (error) {
    throw error;
  }
  return new Set((data ?? []).map((row) => row.listing_id as string));
};

export const toggleListingSave = async (listingId: string, userId: string, saved: boolean): Promise<void> => {
  const client = requireSupabase();
  if (saved) {
    const { error } = await client.from('listing_saves').delete().eq('listing_id', listingId).eq('user_id', userId);
    if (error) {
      throw error;
    }
    return;
  }
  const { error } = await client.from('listing_saves').insert({ listing_id: listingId, user_id: userId });
  if (error) {
    throw error;
  }
};

export const fetchSavedListingIds = async (userId: string, listingIds: string[]): Promise<Set<string>> => {
  if (!listingIds.length) {
    return new Set();
  }
  const client = requireSupabase();
  const { data, error } = await client
    .from('listing_saves')
    .select('listing_id')
    .eq('user_id', userId)
    .in('listing_id', listingIds);
  if (error) {
    throw error;
  }
  return new Set((data ?? []).map((row) => row.listing_id as string));
};

export const voteFotw = async (entryId: string, voterId: string, weekStart: string): Promise<void> => {
  const client = requireSupabase();
  const { error } = await client.from('fotw_votes').upsert(
    { entry_id: entryId, voter_id: voterId, week_start: weekStart },
    { onConflict: 'voter_id,week_start' },
  );
  if (error) {
    throw error;
  }
};
