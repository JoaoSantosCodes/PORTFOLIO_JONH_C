/**
 * Error Tracking Utilities
 * 
 * Centralized error tracking for production monitoring.
 * Prepared for integration with Sentry, LogRocket, or custom service.
 * 
 * @see docs/guides/SENTRY_SETUP.md for Sentry configuration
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
 * Log error (alias for trackError for consistency)
 * @param error - Error object
 * @param context - Additional context
 */
export const logError = (error: Error, context?: ErrorContext) => {
  trackError(error, context);
};

/**
 * Format error message for user display
 * @param error - Error object or string
 * @returns User-friendly error message
 */
export const formatErrorMessage = (error: Error | string): string => {
  if (typeof error === 'string') {
    return error;
  }

  // User-friendly error messages
  const errorMessages: Record<string, string> = {
    'NetworkError': 'Erro de conexão. Verifique sua internet.',
    'TimeoutError': 'A operação demorou muito. Tente novamente.',
    'ValidationError': 'Dados inválidos. Verifique os campos.',
    'NotFoundError': 'Recurso não encontrado.',
    'PermissionError': 'Você não tem permissão para esta ação.',
    'StorageError': 'Erro ao salvar dados. Tente novamente.',
  };

  const errorName = error.name || '';
  if (errorMessages[errorName]) {
    return errorMessages[errorName];
  }

  // Fallback to error message or generic message
  return error.message || 'Ocorreu um erro inesperado. Tente novamente.';
};

/**
 * Track error
 * @param error - Error object
 * @param context - Additional context
 */
import { errorLogger } from './logger';
import { captureException } from './sentry-config';

export const trackError = (error: Error, context?: ErrorContext) => {
  if (import.meta.env.DEV) {
    errorLogger.error('Error tracked:', error, context);
    return;
  }

  // Try to capture with Sentry (if configured)
  try {
    captureException(error, context);
  } catch (err) {
    // Sentry not available or not configured, continue silently
  }

  // Fallback: Custom error reporting service
  // Uncomment and configure when ready:
  // fetch('/api/errors', {
  //   method: 'POST',
  //   body: JSON.stringify({
  //     message: error.message,
  //     stack: error.stack,
  //     ...context,
  //   }),
  //   headers: { 'Content-Type': 'application/json' },
  // }).catch((err) => {
  //   // Silent fail - don't break the app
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
