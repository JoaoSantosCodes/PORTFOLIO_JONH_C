/**
 * Sitemap Generator
 * 
 * Generates dynamic sitemap.xml for SEO.
 */

/**
 * Route definition for sitemap
 */
interface SitemapRoute {
  path: string;
  lastmod?: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

/**
 * Generate sitemap XML
 * @param routes - Array of routes
 * @param baseUrl - Base URL of the site
 * @returns Sitemap XML string
 */
export const generateSitemap = (routes: SitemapRoute[], baseUrl: string): string => {
  const currentDate = new Date().toISOString().split('T')[0];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((route) => {
    const url = `${baseUrl}${route.path}`;
    const lastmod = route.lastmod || currentDate;
    const changefreq = route.changefreq || 'weekly';
    const priority = route.priority || 0.8;

    return `  <url>
    <loc>${url}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>`;

  return sitemap;
};

/**
 * Get all routes for sitemap
 * @returns Array of routes
 */
export const getSitemapRoutes = (): SitemapRoute[] => {
  const currentDate = new Date().toISOString().split('T')[0];

  // Static routes
  const staticRoutes: SitemapRoute[] = [
    {
      path: '/',
      lastmod: currentDate,
      changefreq: 'weekly',
      priority: 1.0,
    },
    {
      path: '/blog',
      lastmod: currentDate,
      changefreq: 'daily',
      priority: 0.9,
    },
  ];

  // Blog posts (from mock data - em produção viria de API/CMS)
  const blogPosts: SitemapRoute[] = [
    {
      path: '/blog/arquitetando-solucoes-escalaveis',
      lastmod: '2026-01-20',
      changefreq: 'monthly',
      priority: 0.8,
    },
    {
      path: '/blog/processo-criativo-ideia-codigo',
      lastmod: '2026-01-15',
      changefreq: 'monthly',
      priority: 0.8,
    },
    {
      path: '/blog/automacao-inteligente-n8n',
      lastmod: '2026-01-10',
      changefreq: 'monthly',
      priority: 0.8,
    },
  ];

  return [...staticRoutes, ...blogPosts];
};

/**
 * Generate and return sitemap XML
 * @param baseUrl - Base URL (default: current origin)
 * @returns Sitemap XML string
 */
export const getSitemapXML = (baseUrl?: string): string => {
  const url = baseUrl || (typeof window !== 'undefined' ? window.location.origin : '');
  const routes = getSitemapRoutes();
  return generateSitemap(routes, url);
};
