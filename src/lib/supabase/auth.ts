/**
 * Supabase Authentication
 * 
 * Authentication utilities for Supabase.
 * 
 * To use:
 * 1. Install @supabase/supabase-js
 * 2. Configure Supabase client
 * 3. Uncomment the code below
 */

import { getSupabaseClient, isSupabaseAvailable } from './client';

/**
 * Sign in with email and password
 */
export const signIn = async (email: string, password: string) => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error('Supabase not configured');
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) throw error;
  return data;
};

/**
 * Sign up with email and password
 */
export const signUp = async (email: string, password: string) => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error('Supabase not configured');
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) throw error;
  return data;
};

/**
 * Sign out
 */
export const signOut = async () => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return;
  }

  await supabase.auth.signOut();
};

/**
 * Get current user
 */
export const getCurrentUser = async () => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return null;
  }

  const { data: { user } } = await supabase.auth.getUser();
  return user;
};

/**
 * Get current session
 */
export const getCurrentSession = async () => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return null;
  }

  const { data: { session } } = await supabase.auth.getSession();
  return session;
};
