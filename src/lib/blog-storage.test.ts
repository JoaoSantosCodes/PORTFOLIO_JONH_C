import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  generateSlug,
  calculateReadTime,
  getAllBlogPosts,
  getBlogPostBySlug,
} from './blog-storage';

describe('blog-storage', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  describe('generateSlug', () => {
    it('should generate slug from title', () => {
      expect(generateSlug('Hello World')).toBe('hello-world');
      expect(generateSlug('Test Post 123')).toBe('test-post-123');
    });

    it('should handle special characters', () => {
      expect(generateSlug('Café & Cia')).toBe('cafe-cia');
      expect(generateSlug('São Paulo')).toBe('sao-paulo');
    });

    it('should remove leading/trailing dashes', () => {
      expect(generateSlug('---Test---')).toBe('test');
    });
  });

  describe('calculateReadTime', () => {
    it('should calculate read time correctly', () => {
      const shortContent = '<p>Short content</p>';
      expect(calculateReadTime(shortContent)).toBe('1 min');

      const longContent = '<p>' + 'word '.repeat(300) + '</p>';
      expect(calculateReadTime(longContent)).toBe('2 min');
    });

    it('should handle HTML tags', () => {
      const contentWithTags = '<h1>Title</h1><p>Content</p><div>More content</div>';
      const readTime = calculateReadTime(contentWithTags);
      expect(readTime).toMatch(/\d+ min/);
    });
  });

  describe('getAllBlogPosts', () => {
    it('should return posts array', async () => {
      const posts = await getAllBlogPosts();
      expect(Array.isArray(posts)).toBe(true);
    });

    it('should filter out drafts by default', async () => {
      const posts = await getAllBlogPosts(false);
      // All returned posts should be published
      posts.forEach(post => {
        expect(post.published).not.toBe(false);
      });
    });
  });

  describe('getBlogPostBySlug', () => {
    it('should return post by slug', async () => {
      const post = await getBlogPostBySlug('arquitetando-solucoes-escalaveis');
      expect(post).toBeTruthy();
      if (post) {
        expect(post.slug).toBe('arquitetando-solucoes-escalaveis');
        expect(post.tags).toBeDefined();
        expect(Array.isArray(post.tags)).toBe(true);
      }
    });

    it('should return null for non-existent slug', async () => {
      const post = await getBlogPostBySlug('non-existent-slug-12345');
      expect(post).toBeNull();
    });
  });
});
