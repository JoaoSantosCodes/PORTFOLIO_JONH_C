import { describe, it, expect } from 'vitest';
import {
  validateBlogPost,
  validateImageURL,
} from './validation';

describe('validation', () => {
  describe('validateBlogPost', () => {
    it('should validate required fields', () => {
      const result = validateBlogPost({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        date: '',
        category: '',
      });

      expect(result.valid).toBe(false);
      expect(result.errors.title).toBeTruthy();
    });

    it('should pass with valid data', () => {
      const result = validateBlogPost({
        title: 'Valid Title',
        slug: 'valid-slug',
        excerpt: 'Valid excerpt with enough characters',
        content: '<p>Valid content with enough characters to pass validation</p>',
        date: '2026-01-25',
        category: 'Tecnologia',
      });

      expect(result.valid).toBe(true);
      expect(Object.keys(result.errors)).toHaveLength(0);
    });

    it('should validate title length', () => {
      const result = validateBlogPost({
        title: 'A',
        slug: 'test',
        excerpt: 'Test',
        content: '<p>Test</p>',
        date: '2026-01-25',
        category: 'Test',
      });

      expect(result.valid).toBe(false);
      expect(result.errors.title).toBeTruthy();
    });
  });

  describe('validateImageURL', () => {
    it('should validate valid image URLs', () => {
      const result1 = validateImageURL('https://example.com/image.jpg');
      expect(result1.valid).toBe(true);

      const result2 = validateImageURL('https://example.com/image.png');
      expect(result2.valid).toBe(true);

      const result3 = validateImageURL('https://example.com/image.webp');
      expect(result3.valid).toBe(true);
    });

    it('should reject invalid URLs', () => {
      const result1 = validateImageURL('not-a-url');
      expect(result1.valid).toBe(false);

      const result2 = validateImageURL('http://');
      expect(result2.valid).toBe(false);
    });

    it('should accept data URLs', () => {
      const dataUrl = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
      const result = validateImageURL(dataUrl);
      expect(result.valid).toBe(true);
    });
  });
});
