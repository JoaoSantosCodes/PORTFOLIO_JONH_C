import React from 'react';

/**
 * Search Utilities
 * 
 * Utility functions for search functionality including text highlighting.
 */

/**
 * Highlights search terms in text
 * 
 * @param text - Text to highlight
 * @param query - Search query
 * @returns JSX element with highlighted text
 */
export const highlightText = (text: string, query: string): React.ReactNode => {
  if (!query.trim()) {
    return text;
  }

  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, index) => {
    if (regex.test(part)) {
      return (
        <mark
          key={index}
          className="bg-primary/20 text-primary font-medium px-1 rounded"
          aria-label={`Termo destacado: ${part}`}
        >
          {part}
        </mark>
      );
    }
    return <span key={index}>{part}</span>;
  });
};

/**
 * Escapes special regex characters in a string
 * 
 * @param str - String to escape
 * @returns Escaped string
 */
export const escapeRegex = (str: string): string => {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

/**
 * Checks if text matches search query
 * 
 * @param text - Text to check
 * @param query - Search query
 * @returns True if text matches query
 */
export const matchesQuery = (text: string, query: string): boolean => {
  if (!query.trim()) {
    return true;
  }

  const escapedQuery = escapeRegex(query);
  const regex = new RegExp(escapedQuery, 'gi');
  return regex.test(text);
};
