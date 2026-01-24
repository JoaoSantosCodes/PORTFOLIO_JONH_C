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

import { isSupabaseConfigured, getSupabaseUrl, getSupabaseAnonKey } from './config';

/**
 * Supabase client instance
 * 
 * Uncomment when @supabase/supabase-js is installed:
 * 
 * import { createClient } from '@supabase/supabase-js';
 * 
 * export const supabase = isSupabaseConfigured()
 *   ? createClient(getSupabaseUrl(), getSupabaseAnonKey(), {
 *       auth: {
 *         persistSession: true,
 *         autoRefreshToken: true,
 *         detectSessionInUrl: true,
 *       },
 *     })
 *   : null;
 */

/**
 * Check if Supabase client is available
 */
export const isSupabaseAvailable = (): boolean => {
  return isSupabaseConfigured();
  // When Supabase is installed, also check:
  // return isSupabaseConfigured() && supabase !== null;
};

/**
 * Get Supabase client (returns null if not configured)
 * 
 * Uncomment when @supabase/supabase-js is installed:
 * 
 * export const getSupabaseClient = () => {
 *   if (!isSupabaseAvailable()) {
 *     return null;
 *   }
 *   return supabase;
 * };
 */
