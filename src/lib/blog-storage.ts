/**
 * Blog Storage
 * 
 * Manages blog posts storage (Supabase + localStorage fallback)
 */

import type { BlogPost } from '@/data/blog-posts';
import { blogPostsList, blogPosts } from '@/data/blog-posts';
import { logError } from '@/lib/logger';
import { isSupabaseAvailable } from './supabase';
import {
  getAllBlogPostsFromSupabase,
  getBlogPostBySlugFromSupabase,
  saveBlogPostToSupabase,
  deleteBlogPostFromSupabase,
} from './supabase/blog';

const STORAGE_KEY = 'blog_posts_custom';
const STORAGE_KEY_FULL = 'blog_posts_full_custom';

/**
 * Get all blog posts (from Supabase, localStorage, or default data)
 * @param includeDrafts - Include unpublished drafts
 */
export const getAllBlogPosts = async (includeDrafts = false): Promise<Omit<BlogPost, 'content'>[]> => {
  // Try Supabase first
  if (isSupabaseAvailable()) {
    try {
      const posts = await getAllBlogPostsFromSupabase(includeDrafts);
      if (posts.length > 0) {
        return posts;
      }
    } catch (error) {
      logError(error as Error, { context: 'getAllBlogPosts', source: 'supabase' });
      // Fall through to localStorage
    }
  }

  // Fallback to localStorage
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const posts = JSON.parse(stored);
      if (includeDrafts) {
        return posts;
      }
      // Filter out unpublished posts
      return posts.filter((post: BlogPost) => post.published !== false);
    }
  } catch (error) {
    logError(error as Error, { context: 'getAllBlogPosts', source: 'localStorage' });
  }
  return blogPostsList;
};

/**
 * Get blog post by slug (from Supabase, localStorage, or default data)
 */
export const getBlogPostBySlug = async (slug: string): Promise<BlogPost | null> => {
  // Try Supabase first
  if (isSupabaseAvailable()) {
    try {
      const post = await getBlogPostBySlugFromSupabase(slug);
      if (post) {
        return post;
      }
    } catch (error) {
      logError(error as Error, { context: 'getBlogPostBySlug', slug, source: 'supabase' });
      // Fall through to localStorage
    }
  }

  // Fallback to localStorage
  try {
    const stored = localStorage.getItem(STORAGE_KEY_FULL);
    if (stored) {
      const posts: Record<string, BlogPost> = JSON.parse(stored);
      if (posts[slug]) {
        return posts[slug];
      }
    }
  } catch (error) {
    logError(error as Error, { context: 'getBlogPostBySlug', slug, source: 'localStorage' });
  }
  return blogPosts[slug] || null;
};

/**
 * Get content for a blog post by slug (for full-text search)
 */
export const getBlogPostContent = async (slug: string): Promise<string | null> => {
  const post = await getBlogPostBySlug(slug);
  return post?.content || null;
};

/**
 * Get all blog posts with content (for full-text search)
 * Note: This loads all content, use sparingly
 */
export const getAllBlogPostsWithContent = async (): Promise<BlogPost[]> => {
  // Try Supabase first
  if (isSupabaseAvailable()) {
    try {
      const posts = await getAllBlogPostsFromSupabase(true);
      // Fetch full content for each post
      const fullPosts: BlogPost[] = [];
      for (const post of posts) {
        const fullPost = await getBlogPostBySlugFromSupabase(post.slug);
        if (fullPost) {
          fullPosts.push(fullPost);
        }
      }
      if (fullPosts.length > 0) {
        return fullPosts.filter((post: BlogPost) => post.published !== false);
      }
    } catch (error) {
      logError(error as Error, { context: 'getAllBlogPostsWithContent', source: 'supabase' });
      // Fall through to localStorage
    }
  }

  // Fallback to localStorage
  try {
    const stored = localStorage.getItem(STORAGE_KEY_FULL);
    if (stored) {
      const posts: Record<string, BlogPost> = JSON.parse(stored);
      return Object.values(posts).filter((post: BlogPost) => post.published !== false);
    }
  } catch (error) {
    logError(error as Error, { context: 'getAllBlogPostsWithContent', source: 'localStorage' });
  }
  return Object.values(blogPosts).filter((post: BlogPost) => post.published !== false);
};

/**
 * Save blog post
 */
export const saveBlogPost = async (post: BlogPost): Promise<void> => {
  // Try Supabase first
  if (isSupabaseAvailable()) {
    try {
      await saveBlogPostToSupabase(post);
      // Also save to localStorage as backup
      saveBlogPostToLocalStorage(post);
      return;
    } catch (error) {
      logError(error as Error, { context: 'saveBlogPost', slug: post.slug, source: 'supabase' });
      // Fall through to localStorage
    }
  }

  // Fallback to localStorage
  saveBlogPostToLocalStorage(post);
};

/**
 * Save blog post to localStorage (helper function)
 */
const saveBlogPostToLocalStorage = (post: BlogPost): void => {
  try {
    // Get current list (synchronously for localStorage)
    const stored = localStorage.getItem(STORAGE_KEY);
    const list: Omit<BlogPost, 'content'>[] = stored ? JSON.parse(stored) : [];
    
    const existingIndex = list.findIndex((p) => p.id === post.id);
    const postWithoutContent: Omit<BlogPost, 'content'> = {
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      date: post.date,
      readTime: post.readTime,
      category: post.category,
      slug: post.slug,
      tags: post.tags || [],
    };

    if (existingIndex >= 0) {
      list[existingIndex] = postWithoutContent;
    } else {
      list.push(postWithoutContent);
    }

    // Sort by date (newest first)
    list.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));

    // Save full post (with content)
    const storedFull = localStorage.getItem(STORAGE_KEY_FULL);
    const fullPosts: Record<string, BlogPost> = storedFull ? JSON.parse(storedFull) : {};
    fullPosts[post.slug] = post;
    localStorage.setItem(STORAGE_KEY_FULL, JSON.stringify(fullPosts));
  } catch (error) {
    logError(error as Error, { context: 'saveBlogPostToLocalStorage', slug: post.slug });
    throw error;
  }
};

/**
 * Delete blog post
 */
export const deleteBlogPost = async (slug: string): Promise<void> => {
  // Try Supabase first
  if (isSupabaseAvailable()) {
    try {
      await deleteBlogPostFromSupabase(slug);
      // Also delete from localStorage
      deleteBlogPostFromLocalStorage(slug);
      return;
    } catch (error) {
      logError(error as Error, { context: 'deleteBlogPost', slug, source: 'supabase' });
      // Fall through to localStorage
    }
  }

  // Fallback to localStorage
  deleteBlogPostFromLocalStorage(slug);
};

/**
 * Delete blog post from localStorage (helper function)
 */
const deleteBlogPostFromLocalStorage = (slug: string): void => {
  try {
    // Remove from list
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const list: Omit<BlogPost, 'content'>[] = JSON.parse(stored);
      const filtered = list.filter((p) => p.slug !== slug);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    }

    // Remove from full posts
    const storedFull = localStorage.getItem(STORAGE_KEY_FULL);
    if (storedFull) {
      const fullPosts: Record<string, BlogPost> = JSON.parse(storedFull);
      delete fullPosts[slug];
      localStorage.setItem(STORAGE_KEY_FULL, JSON.stringify(fullPosts));
    }
  } catch (error) {
    logError(error as Error, { context: 'deleteBlogPostFromLocalStorage', slug });
    throw error;
  }
};

/**
 * Generate slug from title
 */
export const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove accents
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

/**
 * Calculate read time from content
 */
export const calculateReadTime = (content: string): string => {
  const wordsPerMinute = 200;
  const text = content.replace(/<[^>]*>/g, ''); // Remove HTML tags
  const wordCount = text.trim().split(/\s+/).filter((w) => w.length > 0).length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return `${minutes} min`;
};

/**
 * Export all blog posts as JSON
 */
export const exportBlogPosts = async (): Promise<string> => {
  try {
    const posts = await getAllBlogPosts(true);
    const fullPosts: BlogPost[] = [];
    
    for (const post of posts) {
      const fullPost = await getBlogPostBySlug(post.slug);
      if (fullPost) {
        fullPosts.push(fullPost);
      }
    }
    
    return JSON.stringify(fullPosts, null, 2);
  } catch (error) {
    logError(error as Error, { context: 'exportBlogPosts' });
    throw error;
  }
};

/**
 * Import blog posts from JSON
 */
export const importBlogPosts = (json: string): void => {
  try {
    const posts: BlogPost[] = JSON.parse(json);
    
    posts.forEach((post) => {
      saveBlogPost(post);
    });
  } catch (error) {
    logError(error as Error, { context: 'importBlogPosts' });
    throw error;
  }
};
