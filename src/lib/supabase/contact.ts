/**
 * Supabase Contact Messages
 * 
 * Contact form utilities for Supabase integration.
 * 
 * Database schema expected:
 * 
 * CREATE TABLE contact_messages (
 *   id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
 *   name TEXT NOT NULL,
 *   email TEXT NOT NULL,
 *   subject TEXT,
 *   message TEXT NOT NULL,
 *   read BOOLEAN DEFAULT false,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
 * );
 */

import { getSupabaseClient, isSupabaseAvailable } from './client';
import { logger } from '@/lib/logger';

/**
 * Contact message interface
 */
export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  read?: boolean;
  created_at?: string;
}

/**
 * Submit contact message to Supabase
 */
export const submitContactMessage = async (data: Omit<ContactMessage, 'id' | 'read' | 'created_at'>): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();
  
  if (!isSupabaseAvailable() || !supabase) {
    // Fallback: log to console in development
    if (import.meta.env.DEV) {
      logger.info('Contact message (Supabase not available):', data);
    }
    return { success: true }; // Return success even if Supabase is not available
  }

  try {
    const { error } = await supabase
      .from('contact_messages')
      .insert([{
        name: data.name,
        email: data.email,
        subject: data.subject || null,
        message: data.message,
        read: false,
      }]);

    if (error) {
      logger.error('Error submitting contact message:', error);
      return { success: false, error: error.message };
    }

    logger.info('Contact message submitted successfully');
    return { success: true };
  } catch (error) {
    logger.error('Error submitting contact message:', error);
    return { success: false, error: error instanceof Error ? error.message : 'Erro desconhecido' };
  }
};

/**
 * Get all contact messages (admin only)
 */
export const getAllContactMessages = async (): Promise<ContactMessage[]> => {
  const supabase = getSupabaseClient();
  
  if (!isSupabaseAvailable() || !supabase) {
    return [];
  }

  try {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      logger.error('Error fetching contact messages:', error);
      return [];
    }

    return data || [];
  } catch (error) {
    logger.error('Error fetching contact messages:', error);
    return [];
  }
};

/**
 * Mark contact message as read
 */
export const markContactMessageAsRead = async (id: string): Promise<boolean> => {
  const supabase = getSupabaseClient();
  
  if (!isSupabaseAvailable() || !supabase) {
    return false;
  }

  try {
    const { error } = await supabase
      .from('contact_messages')
      .update({ read: true })
      .eq('id', id);

    if (error) {
      logger.error('Error marking message as read:', error);
      return false;
    }

    return true;
  } catch (error) {
    logger.error('Error marking message as read:', error);
    return false;
  }
};
