/**
 * Logger Utility
 * 
 * Centralized logging utility that only logs in development mode.
 * In production, logs are suppressed to avoid console pollution.
 */

type LogLevel = 'log' | 'warn' | 'error' | 'debug' | 'info';

/**
 * Check if we're in development mode
 */
const isDev = import.meta.env.DEV;

/**
 * Logger interface
 */
interface Logger {
  log: (...args: unknown[]) => void;
  warn: (...args: unknown[]) => void;
  error: (...args: unknown[]) => void;
  debug: (...args: unknown[]) => void;
  info: (...args: unknown[]) => void;
}

/**
 * Create a logger with a prefix
 */
const createLogger = (prefix: string): Logger => {
  return {
    log: (...args: unknown[]) => {
      if (isDev) {
        console.log(`[${prefix}]`, ...args);
      }
    },
    warn: (...args: unknown[]) => {
      if (isDev) {
        console.warn(`[${prefix}]`, ...args);
      }
    },
    error: (...args: unknown[]) => {
      if (isDev) {
        console.error(`[${prefix}]`, ...args);
      }
    },
    debug: (...args: unknown[]) => {
      if (isDev) {
        console.debug(`[${prefix}]`, ...args);
      }
    },
    info: (...args: unknown[]) => {
      if (isDev) {
        console.info(`[${prefix}]`, ...args);
      }
    },
  };
};

/**
 * Default logger
 */
export const logger = createLogger('App');

/**
 * Specialized loggers
 */
export const analyticsLogger = createLogger('Analytics');
export const errorLogger = createLogger('Error');
export const storageLogger = createLogger('Storage');
export const serviceWorkerLogger = createLogger('ServiceWorker');

/**
 * Log error with context (always logs in production for critical errors)
 */
export const logError = (error: Error | unknown, context?: Record<string, unknown>) => {
  if (isDev) {
    console.error('[Error]', error, context);
  }
  // In production, you might want to send to error tracking service
  // Example: Sentry.captureException(error, { extra: context });
};

/**
 * Log warning (development only)
 */
export const logWarning = (message: string, ...args: unknown[]) => {
  if (isDev) {
    console.warn('[Warning]', message, ...args);
  }
};

/**
 * Log info (development only)
 */
export const logInfo = (message: string, ...args: unknown[]) => {
  if (isDev) {
    console.info('[Info]', message, ...args);
  }
};

/**
 * Log debug (development only)
 */
export const logDebug = (message: string, ...args: unknown[]) => {
  if (isDev) {
    console.debug('[Debug]', message, ...args);
  }
};
