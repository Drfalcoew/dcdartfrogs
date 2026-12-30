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
  email_notifications?: boolean;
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
  category: 'frogs' | 'reptiles' | 'amphibians' | 'inverts' | 'supplies' | 'other' | 'plants' | 'feeders';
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
  buyer_id?: string | null;
  deleted_at: string | null;
  created_at: string;
  like_count?: number;
  comment_count?: number;
  seller?: Profile | null;
  buyer?: Profile | null;
};

export type ListingComment = {
  id: string;
  listing_id: string;
  author_id: string;
  body: string;
  deleted_at: string | null;
  created_at: string;
  author?: Profile | null;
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

export type InboxRow = Conversation & {
  other: Profile | null;
  preview: string;
  unread: boolean;
};

export type Report = {
  id: string;
  reporter_id: string;
  target_type:
    | 'thread'
    | 'post'
    | 'listing'
    | 'user'
    | 'message'
    | 'wall_post'
    | 'wall_comment'
    | 'frog'
    | 'vivarium'
    | 'fotw_entry'
    | 'listing_comment';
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
  category_id?: string | null;
  author?: Profile | null;
  category?: ForumCategory | null;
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

export type FrogRoomFrog = {
  id: string;
  owner_id: string;
  nickname: string;
  species: string;
  morph: string | null;
  photo_url: string | null;
  acquired_on: string | null;
  breeder: string | null;
  notes: string | null;
  deleted_at: string | null;
  created_at: string;
};

export type FrogRoomVivarium = {
  id: string;
  owner_id: string;
  name: string;
  size_label: string | null;
  photo_url: string | null;
  notes: string | null;
  deleted_at: string | null;
  created_at: string;
};

export type FotwEntry = {
  id: string;
  frog_id: string;
  owner_id: string;
  week_start: string;
  photo_url: string;
  caption: string | null;
  created_at: string;
  nickname: string;
  species: string;
  morph: string | null;
  vote_count: number;
};

export type FotwWinner = {
  entry_id: string;
  frog_id: string;
  owner_id: string;
  photo_url: string;
  caption: string | null;
  vote_count: number;
};

export type Feedback = {
  id: string;
  from_id: string;
  to_id: string;
  listing_id: string;
  rating: 'positive' | 'neutral' | 'negative';
  stars?: number | null;
  comment: string | null;
  created_at: string;
  from_profile?: Profile | null;
  listing?: Pick<Listing, 'id' | 'seller_id' | 'buyer_id' | 'title'> | null;
};
