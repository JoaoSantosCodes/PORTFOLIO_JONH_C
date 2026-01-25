import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import * as analytics from './analytics';

describe('Analytics', () => {
  let consoleSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleSpy.mockRestore();
    vi.restoreAllMocks();
  });

  describe('trackPageView', () => {
    it('should log page view in development', () => {
      analytics.trackPageView('/test', 'Test Page');
      expect(consoleSpy).toHaveBeenCalledWith(
        '[Analytics] Page view:',
        { path: '/test', title: 'Test Page' }
      );
    });
  });

  describe('trackEvent', () => {
    it('should log event in development', () => {
      analytics.trackEvent('button_click', { button: 'submit' });
      expect(consoleSpy).toHaveBeenCalledWith(
        '[Analytics] Event:',
        'button_click',
        { button: 'submit' }
      );
    });

    it('should handle events without properties', () => {
      analytics.trackEvent('page_load');
      expect(consoleSpy).toHaveBeenCalledWith(
        '[Analytics] Event:',
        'page_load',
        undefined
      );
    });
  });

  describe('track404', () => {
    it('should log 404 error in development', () => {
      analytics.track404('/non-existent-page');
      // track404 calls trackEvent which logs in DEV mode with { category, label }
      expect(consoleSpy).toHaveBeenCalledWith(
        '[Analytics] Event:',
        '404_error',
        { category: 'error', label: '/non-existent-page' }
      );
    });
  });
});
