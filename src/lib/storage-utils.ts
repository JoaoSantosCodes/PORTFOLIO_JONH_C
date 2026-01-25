/**
 * Storage Utilities
 * 
 * Helper functions for managing localStorage and storage quotas.
 */

import { storageLogger } from '@/lib/logger';

/**
 * Get localStorage usage (approximate)
 */
export const getLocalStorageUsage = (): {
  used: number;
  available: number;
  percentage: number;
} => {
  if (typeof Storage === 'undefined') {
    return { used: 0, available: 0, percentage: 0 };
  }

  let used = 0;
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        const value = localStorage.getItem(key) || '';
        used += key.length + value.length;
      }
    }
  } catch (error) {
    storageLogger.warn('Error calculating localStorage usage:', error);
  }

  // Most browsers have ~5-10MB limit, use 5MB as conservative estimate
  const available = 5 * 1024 * 1024; // 5MB in bytes
  const percentage = (used / available) * 100;

  return {
    used,
    available,
    percentage: Math.min(percentage, 100),
  };
};

/**
 * Check if there's enough space for new data
 */
export const hasEnoughSpace = (sizeInBytes: number): {
  hasSpace: boolean;
  available: number;
  needed: number;
} => {
  const usage = getLocalStorageUsage();
  const available = usage.available - usage.used;
  const hasSpace = available >= sizeInBytes;

  return {
    hasSpace,
    available,
    needed: sizeInBytes,
  };
};

/**
 * Format bytes to human-readable string
 */
export const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

/**
 * Get storage warning threshold (80% of available)
 */
export const getStorageWarning = (): {
  warning: boolean;
  message: string;
} => {
  const usage = getLocalStorageUsage();
  
  if (usage.percentage >= 90) {
    return {
      warning: true,
      message: `⚠️ Armazenamento quase cheio (${usage.percentage.toFixed(1)}%). Considere excluir imagens antigas.`,
    };
  }
  
  if (usage.percentage >= 80) {
    return {
      warning: true,
      message: `⚠️ Armazenamento em ${usage.percentage.toFixed(1)}%. Considere limpar imagens não utilizadas.`,
    };
  }
  
  return {
    warning: false,
    message: '',
  };
};
