/**
 * Blog Storage
 * 
 * Manages blog posts storage (localStorage + API ready)
 */

import type { BlogPost } from '@/data/blog-posts';
import { blogPostsList, blogPosts } from '@/data/blog-posts';
import { logError } from '@/lib/logger';

const STORAGE_KEY = 'blog_posts_custom';
const STORAGE_KEY_FULL = 'blog_posts_full_custom';

/**
 * Get all blog posts (from localStorage or default data)
 * @param includeDrafts - Include unpublished drafts
 */
export const getAllBlogPosts = (includeDrafts = false): Omit<BlogPost, 'content'>[] => {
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
    logError(error as Error, { context: 'getAllBlogPosts' });
  }
  return blogPostsList;
};

/**
 * Get blog post by slug (from localStorage or default data)
 */
export const getBlogPostBySlug = (slug: string): BlogPost | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_FULL);
    if (stored) {
      const posts: Record<string, BlogPost> = JSON.parse(stored);
      if (posts[slug]) {
        return posts[slug];
      }
    }
  } catch (error) {
    logError(error as Error, { context: 'getBlogPostBySlug', slug });
  }
  return blogPosts[slug] || null;
};

/**
 * Get content for a blog post by slug (for full-text search)
 */
export const getBlogPostContent = (slug: string): string | null => {
  const post = getBlogPostBySlug(slug);
  return post?.content || null;
};

/**
 * Get all blog posts with content (for full-text search)
 * Note: This loads all content, use sparingly
 */
export const getAllBlogPostsWithContent = (): BlogPost[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY_FULL);
    if (stored) {
      const posts: Record<string, BlogPost> = JSON.parse(stored);
      return Object.values(posts).filter((post: BlogPost) => post.published !== false);
    }
  } catch (error) {
    logError(error as Error, { context: 'getAllBlogPostsWithContent' });
  }
  return Object.values(blogPosts).filter((post: BlogPost) => post.published !== false);
};

/**
 * Save blog post
 */
export const saveBlogPost = (post: BlogPost): void => {
  try {
    // Save to list (without content)
    const list = getAllBlogPosts();
    const existingIndex = list.findIndex((p) => p.id === post.id);
    const postWithoutContent: Omit<BlogPost, 'content'> = {
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      date: post.date,
      readTime: post.readTime,
      category: post.category,
      slug: post.slug,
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
    logError(error as Error, { context: 'saveBlogPost', slug: post.slug });
    throw error;
  }
};

/**
 * Delete blog post
 */
export const deleteBlogPost = (slug: string): void => {
  try {
    // Remove from list
    const list = getAllBlogPosts();
    const filtered = list.filter((p) => p.slug !== slug);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));

    // Remove from full posts
    const storedFull = localStorage.getItem(STORAGE_KEY_FULL);
    if (storedFull) {
      const fullPosts: Record<string, BlogPost> = JSON.parse(storedFull);
      delete fullPosts[slug];
      localStorage.setItem(STORAGE_KEY_FULL, JSON.stringify(fullPosts));
    }
  } catch (error) {
    logError(error as Error, { context: 'deleteBlogPost', slug });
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
export const exportBlogPosts = (): string => {
  try {
    const posts = getAllBlogPosts(true);
    const fullPosts: BlogPost[] = [];
    
    posts.forEach((post) => {
      const fullPost = getBlogPostBySlug(post.slug);
      if (fullPost) {
        fullPosts.push(fullPost);
      }
    });
    
    return JSON.stringify(fullPosts, null, 2);
  } catch (error) {
    console.error('Error exporting blog posts:', error);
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
