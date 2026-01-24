import { useEffect, useMemo } from 'react';
import { setPageSEO } from '@/lib/seo';

interface SEOData {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: string;
  keywords?: string;
}

interface ArticleSchemaData {
  headline: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author?: {
    name: string;
  };
  publisher?: {
    name: string;
  };
}

interface UseSEOOptions {
  seo: SEOData;
  articleSchema?: ArticleSchemaData;
  twitterCard?: string;
}

/**
 * Custom hook for managing SEO metadata
 * 
 * Automatically updates page title, meta tags, Open Graph, Twitter Card,
 * canonical URL, and structured data (JSON-LD) for articles.
 */
export const useSEO = ({ seo, articleSchema, twitterCard }: UseSEOOptions) => {
  // Memoize full URL to avoid recalculations
  const fullUrl = useMemo(() => {
    if (typeof window === 'undefined') return seo.url || '';
    return seo.url
      ? `${window.location.origin}${seo.url}`
      : window.location.href;
  }, [seo.url]);

  useEffect(() => {
    // Set basic SEO metadata
    setPageSEO(seo);

    // Update Twitter Card type if custom
    if (twitterCard) {
      const updateTwitterCardType = (card: string) => {
        let element = document.querySelector('meta[name="twitter:card"]');
        if (!element) {
          element = document.createElement('meta');
          element.setAttribute('name', 'twitter:card');
          document.head.appendChild(element);
        }
        element.setAttribute('content', card);
      };
      updateTwitterCardType(twitterCard);
    }

    // Add article structured data if provided
    if (articleSchema) {
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: articleSchema.headline,
        description: articleSchema.description,
        ...(articleSchema.image && { image: articleSchema.image }),
        datePublished: articleSchema.datePublished,
        dateModified: articleSchema.dateModified || articleSchema.datePublished,
        author: {
          '@type': 'Person',
          name: articleSchema.author?.name || 'Jonh C.',
        },
        publisher: {
          '@type': 'Organization',
          name: articleSchema.publisher?.name || 'Jonh C.',
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': fullUrl,
        },
      };

      // Remove existing article schema if any
      const existingSchema = document.querySelector('script[type="application/ld+json"][data-article]');
      if (existingSchema) {
        existingSchema.remove();
      }

      // Add new article schema
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-article', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [seo, articleSchema, twitterCard, fullUrl]);
};
