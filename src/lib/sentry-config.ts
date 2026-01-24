/**
 * Sentry Configuration
 * 
 * Error tracking configuration for Sentry.
 * This file is prepared for Sentry integration but doesn't require
 * the package to be installed until needed.
 * 
 * To enable Sentry:
 * 1. Install: npm install @sentry/react
 * 2. Set VITE_SENTRY_DSN in .env
 * 3. Uncomment the initialization code in this file
 * 4. Update error-tracking.ts to use Sentry
 */

/**
 * Check if Sentry is available
 */
export const isSentryAvailable = (): boolean => {
  try {
    // Check if Sentry is installed and DSN is configured
    return !!(
      import.meta.env.VITE_SENTRY_DSN &&
      typeof window !== 'undefined'
    );
  } catch {
    return false;
  }
};

/**
 * Initialize Sentry (when package is installed)
 * 
 * Uncomment and configure when ready:
 * 
 * import * as Sentry from '@sentry/react';
 * 
 * export const initSentry = () => {
 *   if (!isSentryAvailable()) return;
 * 
 *   const dsn = import.meta.env.VITE_SENTRY_DSN;
 *   const environment = import.meta.env.MODE || 'production';
 *   const release = import.meta.env.VITE_APP_VERSION || '1.0.0';
 * 
 *   Sentry.init({
 *     dsn,
 *     environment,
 *     release,
 *     integrations: [
 *       Sentry.browserTracingIntegration(),
 *       Sentry.replayIntegration({
 *         maskAllText: true,
 *         blockAllMedia: true,
 *       }),
 *     ],
 *     tracesSampleRate: 1.0, // Adjust based on traffic
 *     replaysSessionSampleRate: 0.1, // 10% of sessions
 *     replaysOnErrorSampleRate: 1.0, // 100% of sessions with errors
 *     beforeSend(event, hint) {
 *       // Filter out non-critical errors
 *       if (event.exception) {
 *         const error = hint.originalException;
 *         if (error instanceof Error) {
 *           // Ignore specific errors if needed
 *           if (error.message.includes('ResizeObserver')) {
 *             return null;
 *           }
 *         }
 *       }
 *       return event;
 *     },
 *   });
 * };
 */

/**
 * Capture exception with Sentry (when available)
 */
export const captureException = (error: Error, context?: Record<string, unknown>): void => {
  if (!isSentryAvailable()) return;

  // Uncomment when Sentry is installed:
  // import * as Sentry from '@sentry/react';
  // Sentry.captureException(error, {
  //   extra: context,
  //   tags: {
  //     component: context?.component as string,
  //   },
  // });
};

/**
 * Capture message with Sentry (when available)
 */
export const captureMessage = (message: string, level: 'info' | 'warning' | 'error' = 'info'): void => {
  if (!isSentryAvailable()) return;

  // Uncomment when Sentry is installed:
  // import * as Sentry from '@sentry/react';
  // Sentry.captureMessage(message, level);
};

/**
 * Set user context for Sentry (when available)
 */
export const setUser = (user: { id?: string; email?: string; username?: string }): void => {
  if (!isSentryAvailable()) return;

  // Uncomment when Sentry is installed:
  // import * as Sentry from '@sentry/react';
  // Sentry.setUser(user);
};

/**
 * Set additional context for Sentry (when available)
 */
export const setContext = (key: string, context: Record<string, unknown>): void => {
  if (!isSentryAvailable()) return;

  // Uncomment when Sentry is installed:
  // import * as Sentry from '@sentry/react';
  // Sentry.setContext(key, context);
};
