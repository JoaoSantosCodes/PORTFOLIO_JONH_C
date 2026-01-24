import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { setPageSEO, updateTitle, updateMetaTag, updateCanonical } from './seo';

describe('SEO Utilities', () => {
  beforeEach(() => {
    // Clear document head
    document.head.innerHTML = '';
    document.title = '';
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('updateTitle', () => {
    it('should update document title', () => {
      updateTitle('Test Title');
      expect(document.title).toBe('Test Title');
    });
  });

  describe('updateMetaTag', () => {
    it('should create meta tag if it does not exist', () => {
      updateMetaTag('description', 'Test description');
      const meta = document.querySelector('meta[name="description"]');
      expect(meta).toBeInTheDocument();
      expect(meta?.getAttribute('content')).toBe('Test description');
    });

    it('should update existing meta tag', () => {
      const meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      meta.setAttribute('content', 'Old description');
      document.head.appendChild(meta);

      updateMetaTag('description', 'New description');
      expect(meta.getAttribute('content')).toBe('New description');
    });

    it('should handle property meta tags', () => {
      updateMetaTag('og:title', 'OG Title', true);
      const meta = document.querySelector('meta[property="og:title"]');
      expect(meta).toBeInTheDocument();
      expect(meta?.getAttribute('content')).toBe('OG Title');
    });
  });

  describe('updateCanonical', () => {
    it('should create canonical link if it does not exist', () => {
      updateCanonical('https://example.com/page');
      const link = document.querySelector('link[rel="canonical"]');
      expect(link).toBeInTheDocument();
      expect(link?.getAttribute('href')).toBe('https://example.com/page');
    });

    it('should update existing canonical link', () => {
      const link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      link.setAttribute('href', 'https://example.com/old');
      document.head.appendChild(link);

      updateCanonical('https://example.com/new');
      expect(link.getAttribute('href')).toBe('https://example.com/new');
    });
  });

  describe('setPageSEO', () => {
    beforeEach(() => {
      // Mock window.location
      Object.defineProperty(window, 'location', {
        value: {
          origin: 'https://example.com',
          href: 'https://example.com',
        },
        writable: true,
      });
    });

    it('should set all SEO tags', () => {
      setPageSEO({
        title: 'Test Page',
        description: 'Test description',
        url: '/test',
      });

      expect(document.title).toBe('Test Page');
      expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe('Test description');
      expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe('Test Page');
      expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://example.com/test');
    });
  });
});
