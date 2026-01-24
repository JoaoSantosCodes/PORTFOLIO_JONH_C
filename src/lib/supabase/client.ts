/**
 * Supabase Client
 * 
 * Client initialization for Supabase.
 * This file will be used when @supabase/supabase-js is installed.
 * 
 * To enable Supabase:
 * 1. Install: npm install @supabase/supabase-js
 * 2. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env
 * 3. Uncomment the code below
 * 4. Update imports in other files
 */

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { isSupabaseConfigured, getSupabaseUrl, getSupabaseAnonKey } from './config';

/**
 * Supabase client instance
 */
export const supabase: SupabaseClient | null = isSupabaseConfigured()
  ? createClient(getSupabaseUrl(), getSupabaseAnonKey(), {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

/**
 * Check if Supabase client is available
 */
export const isSupabaseAvailable = (): boolean => {
  return isSupabaseConfigured() && supabase !== null;
};

/**
 * Get Supabase client (returns null if not configured)
 */
export const getSupabaseClient = (): SupabaseClient | null => {
  if (!isSupabaseAvailable()) {
    return null;
  }
  return supabase;
};
