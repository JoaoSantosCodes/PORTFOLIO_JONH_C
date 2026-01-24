/**
 * Supabase Configuration
 * 
 * Configuration and client setup for Supabase integration.
 * 
 * Environment variables required:
 * - VITE_SUPABASE_URL: Your Supabase project URL
 * - VITE_SUPABASE_ANON_KEY: Your Supabase anonymous/public key
 * - VITE_SUPABASE_SERVICE_KEY: Your Supabase service role key (server-side only)
 */

/**
 * Supabase configuration
 * 
 * Default values from provided credentials:
 * - URL: https://qbapuboiqfxzarygmxlc.supabase.co
 * - Anon Key: sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu
 * 
 * Configure via environment variables:
 * - VITE_SUPABASE_URL
 * - VITE_SUPABASE_ANON_KEY
 */
export const supabaseConfig = {
  url: import.meta.env.VITE_SUPABASE_URL || 'https://qbapuboiqfxzarygmxlc.supabase.co',
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu',
  serviceKey: import.meta.env.VITE_SUPABASE_SERVICE_KEY || '',
};

/**
 * Check if Supabase is configured
 */
export const isSupabaseConfigured = (): boolean => {
  return !!(supabaseConfig.url && supabaseConfig.anonKey);
};

/**
 * Get Supabase URL
 */
export const getSupabaseUrl = (): string => {
  return supabaseConfig.url;
};

/**
 * Get Supabase anonymous key
 */
export const getSupabaseAnonKey = (): string => {
  return supabaseConfig.anonKey;
};
