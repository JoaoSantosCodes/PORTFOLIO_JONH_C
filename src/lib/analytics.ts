/**
 * Analytics Integration
 * 
 * Google Analytics 4 integration with event tracking.
 */

declare global {
  interface Window {
    gtag?: (
      command: 'config' | 'event' | 'set' | 'js',
      targetId: string | Date,
      config?: Record<string, unknown>
    ) => void;
    dataLayer?: unknown[];
  }
}

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';

/**
 * Initialize Google Analytics
 */
import { analyticsLogger } from '@/lib/logger';

export const initAnalytics = () => {
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID) {
    analyticsLogger.warn('Measurement ID not configured');
    return;
  }

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];
  window.gtag = function (...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  // Set initial timestamp
  window.gtag('js', new Date());

  // Load GA script
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);

  // Configure GA
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: window.location.pathname,
    send_page_view: true,
  });

  analyticsLogger.info('Google Analytics initialized');
};

/**
 * Track page view
 */
export const trackPageView = (path: string, title?: string) => {
  if (!window.gtag || !GA_MEASUREMENT_ID) {
    if (import.meta.env.DEV) {
      console.log('[Analytics] Page view:', { path, title: title || (typeof document !== 'undefined' ? document.title : '') });
    }
    return;
  }
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: path,
    page_title: title || document.title,
  });
};

/**
 * Track custom event
 */
export const trackEvent = (
  eventName: string,
  eventParams?: {
    category?: string;
    label?: string;
    value?: number;
    [key: string]: unknown;
  }
) => {
  if (!window.gtag || !GA_MEASUREMENT_ID) {
    if (import.meta.env.DEV) {
      console.log('[Analytics] Event:', eventName, eventParams);
    }
    return;
  }
  window.gtag('event', eventName, {
    event_category: eventParams?.category || 'general',
    event_label: eventParams?.label,
    value: eventParams?.value,
    ...eventParams,
  });
};

/**
 * Track blog post view
 */
export const trackBlogPostView = (postSlug: string, postTitle: string) => {
  trackEvent('blog_post_view', {
    category: 'blog',
    label: postTitle,
    post_slug: postSlug,
  });
};

/**
 * Track blog post share
 */
export const trackBlogPostShare = (platform: string, postSlug: string) => {
  trackEvent('blog_post_share', {
    category: 'blog',
    label: platform,
    post_slug: postSlug,
  });
};

/**
 * Track search
 */
export const trackSearch = (query: string, resultsCount: number) => {
  trackEvent('search', {
    category: 'engagement',
    label: query,
    value: resultsCount,
  });
};

/**
 * Track button click
 */
export const trackButtonClick = (buttonName: string, location?: string) => {
  trackEvent('button_click', {
    category: 'engagement',
    label: buttonName,
    location: location || window.location.pathname,
  });
};

/**
 * Track form submission
 */
export const trackFormSubmission = (formName: string, success: boolean) => {
  trackEvent('form_submission', {
    category: 'engagement',
    label: formName,
    value: success ? 1 : 0,
  });
};

/**
 * Track download
 */
export const trackDownload = (fileName: string, fileType: string) => {
  trackEvent('file_download', {
    category: 'engagement',
    label: fileName,
    file_type: fileType,
  });
};

/**
 * Track time on page
 */
export const trackTimeOnPage = (pagePath: string, timeInSeconds: number) => {
  trackEvent('time_on_page', {
    category: 'engagement',
    label: pagePath,
    value: timeInSeconds,
  });
};

/**
 * Track 404 error
 */
export const track404 = (path: string) => {
  trackEvent('404_error', {
    category: 'error',
    label: path,
  });
};
