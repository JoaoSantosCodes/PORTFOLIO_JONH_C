/**
 * Error Tracking Utilities
 * 
 * Centralized error tracking for production monitoring.
 * Prepared for integration with Sentry, LogRocket, or custom service.
 */

/**
 * Error context
 */
interface ErrorContext {
  userId?: string;
  userAgent?: string;
  url?: string;
  timestamp?: string;
  [key: string]: unknown;
}

/**
 * Track error
 * @param error - Error object
 * @param context - Additional context
 */
export const trackError = (error: Error, context?: ErrorContext) => {
  if (import.meta.env.DEV) {
    console.error('[Error Tracking]', error, context);
    return;
  }

  // Uncomment and configure when ready to use error tracking
  // Example with Sentry:
  // import * as Sentry from '@sentry/react';
  // Sentry.captureException(error, {
  //   extra: context,
  // });

  // Example with custom service:
  // fetch('/api/errors', {
  //   method: 'POST',
  //   body: JSON.stringify({
  //     message: error.message,
  //     stack: error.stack,
  //     ...context,
  //   }),
  //   headers: { 'Content-Type': 'application/json' },
  // }).catch((err) => {
  //   console.error('Failed to report error:', err);
  // });
};

/**
 * Track unhandled promise rejection
 */
export const setupUnhandledRejectionTracking = () => {
  if (typeof window === 'undefined') return;

  window.addEventListener('unhandledrejection', (event) => {
    const error = event.reason instanceof Error 
      ? event.reason 
      : new Error(String(event.reason));
    
    trackError(error, {
      type: 'unhandledrejection',
      url: window.location.href,
      timestamp: new Date().toISOString(),
    });
  });
};

/**
 * Track uncaught errors
 */
export const setupUncaughtErrorTracking = () => {
  if (typeof window === 'undefined') return;

  window.addEventListener('error', (event) => {
    const error = event.error || new Error(event.message);
    
    trackError(error, {
      type: 'uncaught',
      filename: event.filename,
      lineno: event.lineno,
      colno: event.colno,
      url: window.location.href,
      timestamp: new Date().toISOString(),
    });
  });
};

/**
 * Initialize error tracking
 */
export const initErrorTracking = () => {
  setupUnhandledRejectionTracking();
  setupUncaughtErrorTracking();
};
