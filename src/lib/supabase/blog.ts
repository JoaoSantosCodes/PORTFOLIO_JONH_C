/**
 * Supabase Blog Posts
 * 
 * Blog posts utilities for Supabase integration.
 * 
 * Database schema expected:
 * 
 * CREATE TABLE blog_posts (
 *   id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
 *   title TEXT NOT NULL,
 *   slug TEXT UNIQUE NOT NULL,
 *   excerpt TEXT,
 *   content TEXT,
 *   category TEXT,
 *   date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
 *   read_time TEXT,
 *   tags TEXT[] DEFAULT '{}',
 *   published BOOLEAN DEFAULT true,
 *   seo_meta_description TEXT,
 *   seo_keywords TEXT,
 *   seo_og_image TEXT,
 *   seo_twitter_card TEXT,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
 *   updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
 * );
 */

import { getSupabaseClient, isSupabaseAvailable } from './client';
import type { BlogPost } from '@/data/blog-posts';
import { logError } from '@/lib/logger';

/**
 * Get all blog posts from Supabase
 */
export const getAllBlogPostsFromSupabase = async (includeDrafts = false): Promise<Omit<BlogPost, 'content'>[]> => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return [];
  }

  try {
    let query = supabase
      .from('blog_posts')
      .select('id, title, slug, excerpt, category, date, read_time, published, tags, seo_meta_description, seo_keywords, seo_og_image, seo_twitter_card')
      .order('date', { ascending: false });

    if (!includeDrafts) {
      query = query.eq('published', true);
    }

    const { data, error } = await query;

    if (error) {
      logError(error, { context: 'getAllBlogPostsFromSupabase' });
      return [];
    }

    // Transform Supabase data to BlogPost format
    return (data || []).map((post: {
      id?: string;
      slug: string;
      title: string;
      excerpt?: string;
      category?: string;
      date?: string;
      read_time?: string;
      published?: boolean;
      tags?: string[] | null;
      seo_meta_description?: string;
      seo_keywords?: string;
      seo_og_image?: string;
      seo_twitter_card?: string;
    }) => ({
      id: post.id || post.slug,
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt || '',
      category: post.category || '',
      date: post.date || new Date().toISOString(),
      readTime: post.read_time || '5 min',
      tags: post.tags || [],
      published: post.published !== false,
      seo: {
        metaDescription: post.seo_meta_description || '',
        keywords: post.seo_keywords || '',
        ogImage: post.seo_og_image || '',
        twitterCard: post.seo_twitter_card || '',
      },
    }));
  } catch (error) {
    logError(error as Error, { context: 'getAllBlogPostsFromSupabase' });
    return [];
  }
};

/**
 * Get blog post by slug from Supabase
 */
export const getBlogPostBySlugFromSupabase = async (slug: string): Promise<BlogPost | null> => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return null;
  }

  try {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('id, title, slug, excerpt, content, category, date, read_time, published, tags, seo_meta_description, seo_keywords, seo_og_image, seo_twitter_card')
      .eq('slug', slug)
      .single();

    if (error) {
      logError(error, { context: 'getBlogPostBySlugFromSupabase', slug });
      return null;
    }

    if (!data) {
      return null;
    }

    // Transform Supabase data to BlogPost format
    const postData = data as {
      id?: string;
      slug: string;
      title: string;
      excerpt?: string;
      content?: string;
      category?: string;
      date?: string;
      read_time?: string;
      tags?: string[] | null;
      published?: boolean;
      seo_meta_description?: string;
      seo_keywords?: string;
      seo_og_image?: string;
      seo_twitter_card?: string;
    };

    return {
      id: postData.id || postData.slug,
      title: postData.title,
      slug: postData.slug,
      excerpt: postData.excerpt || '',
      content: postData.content || '',
      category: postData.category || '',
      date: postData.date || new Date().toISOString(),
      readTime: postData.read_time || '5 min',
      tags: postData.tags || [],
      published: postData.published !== false,
      seo: {
        metaDescription: postData.seo_meta_description || '',
        keywords: postData.seo_keywords || '',
        ogImage: postData.seo_og_image || '',
        twitterCard: postData.seo_twitter_card || '',
      },
    };
  } catch (error) {
    logError(error as Error, { context: 'getBlogPostBySlugFromSupabase', slug });
    return null;
  }
};

/**
 * Save blog post to Supabase
 */
export const saveBlogPostToSupabase = async (post: BlogPost): Promise<void> => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error('Supabase not configured');
  }

  try {
    const postData = {
      id: post.id || crypto.randomUUID(),
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt || '',
      content: post.content || '',
      category: post.category || '',
      date: post.date || new Date().toISOString(),
      read_time: post.readTime || '5 min',
      tags: post.tags || [],
      published: post.published !== false,
      seo_meta_description: post.seo?.metaDescription || '',
      seo_keywords: post.seo?.keywords || '',
      seo_og_image: post.seo?.ogImage || '',
      seo_twitter_card: post.seo?.twitterCard || '',
    };

    const { error } = await supabase
      .from('blog_posts')
      .upsert(postData, {
        onConflict: 'slug',
      });

    if (error) {
      throw error;
    }
  } catch (error) {
    logError(error as Error, { context: 'saveBlogPostToSupabase', slug: post.slug });
    throw error;
  }
};

/**
 * Delete blog post from Supabase
 */
export const deleteBlogPostFromSupabase = async (slug: string): Promise<void> => {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error('Supabase not configured');
  }

  try {
    const { error } = await supabase
      .from('blog_posts')
      .delete()
      .eq('slug', slug);

    if (error) {
      throw error;
    }
  } catch (error) {
    logError(error as Error, { context: 'deleteBlogPostFromSupabase', slug });
    throw error;
  }
};
