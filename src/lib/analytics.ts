/**
 * Analytics utility functions
 * 
 * Provides a unified interface for analytics tracking.
 * Currently prepared for integration with analytics services.
 */

/**
 * Track a page view
 * @param path - The page path
 * @param title - The page title
 */
export const trackPageView = (path: string, title?: string) => {
  if (import.meta.env.DEV) {
    console.log('[Analytics] Page view:', { path, title });
  }
  
  // Uncomment and configure when ready to use analytics
  // Example with Google Analytics:
  // if (window.gtag) {
  //   window.gtag('config', 'GA_MEASUREMENT_ID', {
  //     page_path: path,
  //     page_title: title,
  //   });
  // }
  
  // Example with Plausible:
  // if (window.plausible) {
  //   window.plausible('pageview', { u: path });
  // }
};

/**
 * Track an event
 * @param eventName - The event name
 * @param properties - Event properties
 */
export const trackEvent = (eventName: string, properties?: Record<string, unknown>) => {
  if (import.meta.env.DEV) {
    console.log('[Analytics] Event:', eventName, properties);
  }
  
  // Uncomment and configure when ready to use analytics
  // Example with Google Analytics:
  // if (window.gtag) {
  //   window.gtag('event', eventName, properties);
  // }
  
  // Example with Plausible:
  // if (window.plausible) {
  //   window.plausible(eventName, { props: properties });
  // }
};

/**
 * Track a 404 error
 * @param path - The path that resulted in 404
 */
export const track404 = (path: string) => {
  trackEvent('404_error', { path });
};

// Type declarations for analytics
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    plausible?: (event: string, options?: { u?: string; props?: Record<string, unknown> }) => void;
  }
}
