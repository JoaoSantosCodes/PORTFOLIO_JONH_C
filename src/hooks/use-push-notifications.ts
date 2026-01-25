import { useState, useCallback } from 'react';
import { logger } from '@/lib/logger';

type Permission = 'default' | 'granted' | 'denied';

/**
 * Hook for requesting push/notification permission and showing a welcome notification.
 * Does not implement server push (would require VAPID + backend). Only local notifications.
 */
export function usePushNotifications() {
  const [permission, setPermission] = useState<Permission>(() => {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'denied';
    return (Notification.permission as Permission) ?? 'default';
  });

  const requestPermission = useCallback(async (): Promise<boolean> => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      return false;
    }
    try {
      const result = await Notification.requestPermission();
      setPermission(result as Permission);
      return result === 'granted';
    } catch (e) {
      logger.error('Notification.requestPermission error', e);
      return false;
    }
  }, []);

  /**
   * Show a one-off local notification (e.g. "Obrigado! Você receberá novidades.").
   * Only works if permission is already granted.
   */
  const showWelcomeNotification = useCallback(() => {
    if (typeof window === 'undefined' || !('Notification' in window) || Notification.permission !== 'granted') {
      return;
    }
    try {
      const n = new Notification('Jonh C.', {
        body: 'Obrigado! Você receberá novidades por aqui.',
        icon: '/favicon.ico',
        tag: 'welcome',
      });
      n.onclick = () => {
        window.focus();
        n.close();
      };
    } catch (e) {
      logger.error('Show notification error', e);
    }
  }, []);

  const askAndNotify = useCallback(async () => {
    const granted = await requestPermission();
    if (granted) {
      showWelcomeNotification();
    }
    return granted;
  }, [requestPermission, showWelcomeNotification]);

  return {
    permission,
    supported: typeof window !== 'undefined' && 'Notification' in window,
    requestPermission,
    showWelcomeNotification,
    askAndNotify,
  };
}
