import { describe, it, expect } from 'vitest';
import { generateSitemap, getSitemapRoutes, getSitemapXML } from './sitemap';

describe('Sitemap Utilities', () => {
  describe('generateSitemap', () => {
    it('should generate valid sitemap XML', () => {
      const routes = [
        { path: '/', priority: 1.0 },
        { path: '/blog', priority: 0.9 },
      ];
      const sitemap = generateSitemap(routes, 'https://example.com');
      
      expect(sitemap).toContain('<?xml version="1.0" encoding="UTF-8"?>');
      expect(sitemap).toContain('<urlset');
      expect(sitemap).toContain('https://example.com/');
      expect(sitemap).toContain('https://example.com/blog');
    });

    it('should include all route properties', () => {
      const routes = [
        {
          path: '/test',
          lastmod: '2026-01-24',
          changefreq: 'daily',
          priority: 0.8,
        },
      ];
      const sitemap = generateSitemap(routes, 'https://example.com');
      
      expect(sitemap).toContain('https://example.com/test');
      expect(sitemap).toContain('2026-01-24');
      expect(sitemap).toContain('daily');
      expect(sitemap).toContain('0.8');
    });
  });

  describe('getSitemapRoutes', () => {
    it('should return array of routes', () => {
      const routes = getSitemapRoutes();
      expect(Array.isArray(routes)).toBe(true);
      expect(routes.length).toBeGreaterThan(0);
    });

    it('should include home route', () => {
      const routes = getSitemapRoutes();
      const homeRoute = routes.find((r) => r.path === '/');
      expect(homeRoute).toBeDefined();
      expect(homeRoute?.priority).toBe(1.0);
    });

    it('should include blog route', () => {
      const routes = getSitemapRoutes();
      const blogRoute = routes.find((r) => r.path === '/blog');
      expect(blogRoute).toBeDefined();
    });
  });

  describe('getSitemapXML', () => {
    it('should generate sitemap XML with default base URL', () => {
      // Mock window.location
      Object.defineProperty(window, 'location', {
        value: {
          origin: 'https://example.com',
        },
        writable: true,
      });

      const xml = getSitemapXML();
      expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
      expect(xml).toContain('<urlset');
    });

    it('should use provided base URL', () => {
      const xml = getSitemapXML('https://custom.com');
      expect(xml).toContain('https://custom.com/');
    });
  });
});
