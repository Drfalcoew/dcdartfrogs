export type ProfileRole = 'member' | 'moderator' | 'admin';

export type Profile = {
  id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  region: string | null;
  bio: string | null;
  joined_at: string;
  role: ProfileRole;
  verified_breeder: boolean;
  onboarded_at?: string | null;
};

export type ForumCategory = {
  id: string;
  slug: string;
  name: string;
  description: string;
  sort_order: number;
};

export type Thread = {
  id: string;
  category_id: string;
  author_id: string;
  title: string;
  body: string;
  image_urls: string[];
  pinned: boolean;
  locked: boolean;
  deleted_at: string | null;
  like_count: number;
  reply_count: number;
  last_activity_at: string;
  created_at: string;
  author?: Profile | null;
  category?: ForumCategory | null;
};

export type Post = {
  id: string;
  thread_id: string;
  author_id: string;
  body: string;
  image_urls: string[];
  deleted_at: string | null;
  like_count: number;
  created_at: string;
  author?: Profile | null;
};

export type Listing = {
  id: string;
  seller_id: string;
  title: string;
  description: string;
  category: 'frogs' | 'plants' | 'feeders' | 'supplies';
  species: string | null;
  morph: string | null;
  sex: string | null;
  age: string | null;
  quantity: number;
  price_cents: number;
  photo_urls: string[];
  state: string;
  city: string | null;
  shipping: boolean;
  local_pickup: boolean;
  status: 'active' | 'pending' | 'sold';
  deleted_at: string | null;
  created_at: string;
  seller?: Profile | null;
};

export type Conversation = {
  id: string;
  user_low: string;
  user_high: string;
  listing_id: string | null;
  created_at: string;
  last_message_at: string;
};

export type Message = {
  id: string;
  conversation_id: string;
  sender_id: string;
  body: string;
  created_at: string;
};

export type Report = {
  id: string;
  reporter_id: string;
  target_type: 'thread' | 'post' | 'listing' | 'user' | 'message' | 'wall_post' | 'wall_comment';
  target_id: string;
  reason: string;
  details: string | null;
  status: 'open' | 'resolved' | 'dismissed';
  created_at: string;
};

export type WallPost = {
  id: string;
  author_id: string;
  body: string;
  image_urls: string[];
  like_count: number;
  comment_count: number;
  deleted_at: string | null;
  created_at: string;
  author?: Profile | null;
};

export type WallComment = {
  id: string;
  post_id: string;
  author_id: string;
  body: string;
  deleted_at: string | null;
  created_at: string;
  author?: Profile | null;
};

export type FeedItem =
  | { kind: 'wall'; id: string; created_at: string; post: WallPost }
  | { kind: 'thread'; id: string; created_at: string; thread: Thread }
  | { kind: 'listing'; id: string; created_at: string; listing: Listing };

export type Feedback = {
  id: string;
  from_id: string;
  to_id: string;
  listing_id: string;
  rating: 'positive' | 'neutral' | 'negative';
  comment: string | null;
  created_at: string;
  from_profile?: Profile | null;
};
