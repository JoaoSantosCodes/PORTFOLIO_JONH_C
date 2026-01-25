/**
 * Web Vitals Tracking
 * 
 * Tracks Core Web Vitals and other performance metrics.
 */

import { logger } from '@/lib/logger';

/**
 * Web Vitals metric
 */
interface Metric {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  delta: number;
  id: string;
}

/**
 * Send metric to analytics
 * @param metric - Web Vitals metric
 */
const sendToAnalytics = (metric: Metric) => {
  if (import.meta.env.DEV) {
    console.log('[Web Vitals]', metric);
  }

  // Uncomment and configure when ready to use analytics
  // Example with Google Analytics:
  // if (window.gtag) {
  //   window.gtag('event', metric.name, {
  //     value: Math.round(metric.value),
  //     metric_id: metric.id,
  //     metric_value: metric.value,
  //     metric_delta: metric.delta,
  //   });
  // }

  // Example with custom analytics:
  // fetch('/api/analytics', {
  //   method: 'POST',
  //   body: JSON.stringify(metric),
  //   headers: { 'Content-Type': 'application/json' },
  // });
};

/**
 * Report Web Vitals
 * Uses web-vitals library if available, otherwise manual tracking
 */
export const reportWebVitals = () => {
  // Check if web-vitals is available
  if (typeof window === 'undefined') return;

  // Try to use web-vitals library
  try {
    // Dynamic import to avoid bundle size if not needed
    import('web-vitals').then(({ onCLS, onFID, onFCP, onLCP, onTTFB, onINP }) => {
      onCLS(sendToAnalytics);
      onFID(sendToAnalytics);
      onFCP(sendToAnalytics);
      onLCP(sendToAnalytics);
      onTTFB(sendToAnalytics);
      onINP(sendToAnalytics);
    }).catch(() => {
      // Fallback to manual tracking if library not available
      trackWebVitalsManually();
    });
  } catch {
    trackWebVitalsManually();
  }
};

/**
 * Manual Web Vitals tracking (fallback)
 */
const trackWebVitalsManually = () => {
  // Track Largest Contentful Paint (LCP)
  if ('PerformanceObserver' in window) {
    try {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1] as PerformanceEntry & {
          renderTime?: number;
          loadTime?: number;
        };

        if (lastEntry) {
          const lcp = lastEntry.renderTime || lastEntry.loadTime || 0;
          sendToAnalytics({
            name: 'LCP',
            value: lcp,
            rating: lcp < 2500 ? 'good' : lcp < 4000 ? 'needs-improvement' : 'poor',
            delta: lcp,
            id: 'lcp',
          });
        }
      });

      observer.observe({ entryTypes: ['largest-contentful-paint'] });
    } catch (e) {
      // PerformanceObserver not supported
      logger.warn('PerformanceObserver not supported:', e);
    }
  }

  // Track First Input Delay (FID)
  if ('PerformanceObserver' in window) {
    try {
      const observer = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        entries.forEach((entry) => {
          const fid = (entry as PerformanceEventTiming).processingStart - entry.startTime;
          sendToAnalytics({
            name: 'FID',
            value: fid,
            rating: fid < 100 ? 'good' : fid < 300 ? 'needs-improvement' : 'poor',
            delta: fid,
            id: 'fid',
          });
        });
      });

      observer.observe({ entryTypes: ['first-input'] });
    } catch (e) {
      // PerformanceObserver not supported
    }
  }
};

// Type declarations
declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}
