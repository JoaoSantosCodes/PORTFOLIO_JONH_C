/**
 * Newsletter subscriptions via Supabase
 *
 * Table: newsletter_subscribers (email, subscribed_at, active)
 * SQL: docs/sql/create-newsletter-table.sql
 */

import { getSupabaseClient, isSupabaseAvailable } from './client';
import { logger } from '@/lib/logger';

export interface NewsletterSubscriber {
  id?: string;
  email: string;
  subscribed_at?: string;
  active?: boolean;
}

/**
 * Subscribe email to newsletter
 */
export const subscribeNewsletter = async (
  email: string
): Promise<{ success: boolean; error?: string; alreadySubscribed?: boolean }> => {
  const supabase = getSupabaseClient();

  if (!isSupabaseAvailable() || !supabase) {
    if (import.meta.env.DEV) {
      logger.info('Newsletter subscribe (Supabase not available):', email);
    }
    return { success: true };
  }

  const normalized = email.trim().toLowerCase();
  if (!normalized) {
    return { success: false, error: 'E-mail é obrigatório.' };
  }

  try {
    const { error } = await supabase.from('newsletter_subscribers').insert([
      {
        email: normalized,
        active: true,
      },
    ]);

    if (error) {
      if (error.code === '23505') {
        return { success: false, alreadySubscribed: true, error: 'Este e-mail já está inscrito.' };
      }
      logger.error('Newsletter subscribe error:', error);
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (e) {
    logger.error('Newsletter subscribe error:', e);
    return {
      success: false,
      error: e instanceof Error ? e.message : 'Erro ao inscrever.',
    };
  }
};

/**
 * List all newsletter subscribers (admin only; requires authenticated Supabase)
 */
export const getNewsletterSubscribers = async (): Promise<NewsletterSubscriber[]> => {
  const supabase = getSupabaseClient();
  if (!isSupabaseAvailable() || !supabase) return [];
  try {
    const { data, error } = await supabase
      .from('newsletter_subscribers')
      .select('id, email, subscribed_at, active')
      .order('subscribed_at', { ascending: false });
    if (error) {
      logger.error('Newsletter list error:', error);
      return [];
    }
    return (data ?? []) as NewsletterSubscriber[];
  } catch (e) {
    logger.error('Newsletter list error:', e);
    return [];
  }
};
