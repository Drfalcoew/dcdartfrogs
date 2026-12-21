export const supabaseUrl = (process.env.REACT_APP_SUPABASE_URL ?? '').trim();
export const supabaseAnonKey = (process.env.REACT_APP_SUPABASE_ANON_KEY ?? '').trim();

export const isCommunityConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const COMMUNITY_OPENING_SOON =
  'The community is opening soon. Guides, species notes, and the kit shop are already here.';
