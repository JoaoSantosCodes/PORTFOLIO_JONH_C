/**
 * Blog post comments via Supabase
 *
 * Table: post_comments (post_slug, author_name, author_email, content, approved, created_at)
 * SQL: docs/sql/create-post-comments-table.sql
 */

import { getSupabaseClient, isSupabaseAvailable } from './client';
import { logger } from '@/lib/logger';

export interface PostComment {
  id: string;
  post_slug: string;
  author_name: string;
  author_email: string;
  content: string;
  approved: boolean;
  created_at: string;
}

/**
 * Submit a comment for a post (anon allowed)
 */
export const submitComment = async (data: {
  post_slug: string;
  author_name: string;
  author_email: string;
  content: string;
}): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (!isSupabaseAvailable() || !supabase) {
    if (import.meta.env.DEV) {
      logger.info('Comment submit (Supabase not available):', data.post_slug);
    }
    return { success: true };
  }

  const name = (data.author_name ?? '').trim();
  const email = (data.author_email ?? '').trim().toLowerCase();
  const content = (data.content ?? '').trim();

  if (!name || !email || !content) {
    return { success: false, error: 'Preencha nome, e-mail e comentário.' };
  }
  if (!data.post_slug) {
    return { success: false, error: 'Post inválido.' };
  }

  try {
    const { error } = await supabase.from('post_comments').insert({
      post_slug: data.post_slug,
      author_name: name,
      author_email: email,
      content,
      approved: true,
    });

    if (error) {
      logger.error('Comment submit error:', error);
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (e) {
    logger.error('Comment submit error:', e);
    return {
      success: false,
      error: e instanceof Error ? e.message : 'Erro ao enviar comentário.',
    };
  }
};

/**
 * Fetch approved comments for a post (public)
 */
export const getCommentsForPost = async (postSlug: string): Promise<PostComment[]> => {
  const supabase = getSupabaseClient();

  if (!isSupabaseAvailable() || !supabase) {
    return [];
  }

  try {
    const { data, error } = await supabase
      .from('post_comments')
      .select('id, post_slug, author_name, content, created_at, approved')
      .eq('post_slug', postSlug)
      .eq('approved', true)
      .order('created_at', { ascending: true });

    if (error) {
      logger.error('Comments fetch error:', error);
      return [];
    }

    return (data || []).map((r) => ({
      id: r.id,
      post_slug: r.post_slug,
      author_name: r.author_name,
      author_email: '',
      content: r.content,
      approved: r.approved ?? true,
      created_at: r.created_at,
    }));
  } catch (e) {
    logger.error('Comments fetch error:', e);
    return [];
  }
};

/**
 * Fetch all comments for admin (requires authenticated Supabase)
 */
export const getAllCommentsForAdmin = async (): Promise<PostComment[]> => {
  const supabase = getSupabaseClient();
  if (!isSupabaseAvailable() || !supabase) return [];
  try {
    const { data, error } = await supabase
      .from('post_comments')
      .select('id, post_slug, author_name, author_email, content, approved, created_at')
      .order('created_at', { ascending: false });
    if (error) {
      logger.error('Comments admin list error:', error);
      return [];
    }
    return (data ?? []).map((r: Record<string, unknown>) => ({
      id: r.id as string,
      post_slug: r.post_slug as string,
      author_name: r.author_name as string,
      author_email: (r.author_email as string) ?? '',
      content: r.content as string,
      approved: (r.approved as boolean) ?? false,
      created_at: r.created_at as string,
    }));
  } catch (e) {
    logger.error('Comments admin list error:', e);
    return [];
  }
};

/**
 * Update comment approved state (admin only)
 */
export const updateCommentApproved = async (
  id: string,
  approved: boolean
): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();
  if (!isSupabaseAvailable() || !supabase)
    return { success: false, error: 'Supabase não configurado.' };
  try {
    const { error } = await supabase.from('post_comments').update({ approved }).eq('id', id);
    if (error) {
      logger.error('Comment update error:', error);
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (e) {
    logger.error('Comment update error:', e);
    return { success: false, error: e instanceof Error ? e.message : 'Erro ao atualizar.' };
  }
};

/**
 * Delete comment (admin only)
 */
export const deleteComment = async (id: string): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();
  if (!isSupabaseAvailable() || !supabase)
    return { success: false, error: 'Supabase não configurado.' };
  try {
    const { error } = await supabase.from('post_comments').delete().eq('id', id);
    if (error) {
      logger.error('Comment delete error:', error);
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (e) {
    logger.error('Comment delete error:', e);
    return { success: false, error: e instanceof Error ? e.message : 'Erro ao excluir.' };
  }
};
