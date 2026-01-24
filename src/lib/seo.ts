/**
 * SEO Utilities
 * 
 * Functions to dynamically update meta tags for better SEO.
 */

import { trackPageView } from './analytics';

/**
 * Update page title
 * @param title - Page title
 */
export const updateTitle = (title: string) => {
  document.title = title;
};

/**
 * Update meta tag
 * @param name - Meta tag name or property
 * @param content - Meta tag content
 * @param isProperty - Whether it's a property (og:) or name
 */
export const updateMetaTag = (
  name: string,
  content: string,
  isProperty = false
) => {
  const attribute = isProperty ? 'property' : 'name';
  let element = document.querySelector(`meta[${attribute}="${name}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
};

/**
 * Update Open Graph tags
 * @param data - Open Graph data
 */
export const updateOpenGraph = (data: {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: string;
}) => {
  if (data.title) {
    updateMetaTag('og:title', data.title, true);
  }
  if (data.description) {
    updateMetaTag('og:description', data.description, true);
  }
  if (data.image) {
    updateMetaTag('og:image', data.image, true);
  }
  if (data.url) {
    updateMetaTag('og:url', data.url, true);
  }
  if (data.type) {
    updateMetaTag('og:type', data.type, true);
  }
};

/**
 * Update Twitter Card tags
 * @param data - Twitter Card data
 */
export const updateTwitterCard = (data: {
  title?: string;
  description?: string;
  image?: string;
  card?: string;
}) => {
  if (data.title) {
    updateMetaTag('twitter:title', data.title);
  }
  if (data.description) {
    updateMetaTag('twitter:description', data.description);
  }
  if (data.image) {
    updateMetaTag('twitter:image', data.image);
  }
  if (data.card) {
    updateMetaTag('twitter:card', data.card);
  }
};

/**
 * Update canonical URL
 * @param url - Canonical URL
 */
export const updateCanonical = (url: string) => {
  let element = document.querySelector('link[rel="canonical"]');

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }

  element.setAttribute('href', url);
};

/**
 * Set SEO metadata for a page
 * @param data - SEO data
 */
export const setPageSEO = (data: {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: string;
  keywords?: string;
}) => {
  if (typeof window === 'undefined') return;
  
  const fullUrl = data.url
    ? `${window.location.origin}${data.url}`
    : window.location.href;

  // Update title
  updateTitle(data.title);

  // Update meta description
  updateMetaTag('description', data.description);

  // Update keywords if provided
  if (data.keywords) {
    updateMetaTag('keywords', data.keywords);
  }

  // Update Open Graph
  updateOpenGraph({
    title: data.title,
    description: data.description,
    image: data.image || `${window.location.origin}/og-image.png`,
    url: fullUrl,
    type: data.type || 'website',
  });

  // Update Twitter Card
  updateTwitterCard({
    title: data.title,
    description: data.description,
    image: data.image || `${window.location.origin}/og-image.png`,
    card: 'summary_large_image',
  });

  // Update canonical
  updateCanonical(fullUrl);

  // Track page view
  trackPageView(fullUrl, data.title);
};
