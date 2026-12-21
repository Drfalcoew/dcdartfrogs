import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { isCommunityConfigured, supabaseAnonKey, supabaseUrl } from './community/config';

export const supabase: SupabaseClient | null = isCommunityConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export const requireSupabase = (): SupabaseClient => {
  if (!supabase) {
    throw new Error('Community is not configured yet.');
  }
  return supabase;
};
