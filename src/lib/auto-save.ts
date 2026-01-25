/**
 * Auto-save Utilities
 * 
 * Auto-save drafts to localStorage.
 */

import { storageLogger } from '@/lib/logger';

const DRAFT_KEY_PREFIX = 'blog_draft_';

/**
 * Save draft
 */
export const saveDraft = (slug: string | null, data: {
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  tags?: string[];
  customSlug?: string;
}): void => {
  try {
    const key = slug ? `${DRAFT_KEY_PREFIX}${slug}` : `${DRAFT_KEY_PREFIX}new`;
    localStorage.setItem(key, JSON.stringify({
      ...data,
      savedAt: new Date().toISOString(),
    }));
  } catch (error) {
    storageLogger.error('Error saving draft:', error);
  }
};

/**
 * Load draft
 */
export const loadDraft = (slug: string | null): {
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  tags?: string[];
  customSlug?: string;
  savedAt?: string;
} | null => {
  try {
    const key = slug ? `${DRAFT_KEY_PREFIX}${slug}` : `${DRAFT_KEY_PREFIX}new`;
    const draft = localStorage.getItem(key);
    if (draft) {
      return JSON.parse(draft);
    }
  } catch (error) {
    storageLogger.error('Error loading draft:', error);
  }
  return null;
};

/**
 * Clear draft
 */
export const clearDraft = (slug: string | null): void => {
  try {
    const key = slug ? `${DRAFT_KEY_PREFIX}${slug}` : `${DRAFT_KEY_PREFIX}new`;
    localStorage.removeItem(key);
  } catch (error) {
    console.error('Error clearing draft:', error);
  }
};

/**
 * Get all drafts
 */
export const getAllDrafts = (): Array<{
  slug: string | null;
  title: string;
  savedAt: string;
}> => {
  const drafts: Array<{ slug: string | null; title: string; savedAt: string }> = [];
  
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(DRAFT_KEY_PREFIX)) {
        const draft = localStorage.getItem(key);
        if (draft) {
          const parsed = JSON.parse(draft);
          const slug = key.replace(DRAFT_KEY_PREFIX, '') === 'new' ? null : key.replace(DRAFT_KEY_PREFIX, '');
          drafts.push({
            slug,
            title: parsed.title || 'Sem título',
            savedAt: parsed.savedAt || new Date().toISOString(),
          });
        }
      }
    }
  } catch (error) {
    storageLogger.error('Error getting drafts:', error);
  }

  return drafts.sort((a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime());
};
