import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { trackSearch } from '@/lib/analytics';
import { getBlogPostContent } from '@/lib/blog-storage';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  slug: string;
  content?: string; // Optional for full-text search
}

interface UseBlogSearchOptions {
  posts: BlogPost[];
  onFilterChange?: (filtered: BlogPost[]) => void;
  onSearchQueryChange?: (query: string) => void;
  debounceMs?: number;
}

interface UseBlogSearchReturn {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  filteredPosts: BlogPost[];
  categories: string[];
  hasActiveFilters: boolean;
  clearFilters: () => void;
}

/**
 * Custom hook for blog search and filtering logic
 */
export const useBlogSearch = (options: UseBlogSearchOptions): UseBlogSearchReturn => {
  const {
    posts,
    onFilterChange,
    onSearchQueryChange,
    debounceMs = 500,
  } = options;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set(posts.map((post) => post.category));
    return Array.from(cats).sort();
  }, [posts]);

  // Filter posts based on search and category
  const filteredPosts = useMemo(() => {
    let filtered = posts;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((post) => post.category === selectedCategory);
    }

    // Filter by search query (full-text search)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const queryWords = query.split(/\s+/).filter(word => word.length > 0);
      
      filtered = filtered.filter((post) => {
        // Search in title, excerpt, category (always available)
        const titleMatch = post.title.toLowerCase().includes(query);
        const excerptMatch = post.excerpt.toLowerCase().includes(query);
        const categoryMatch = post.category.toLowerCase().includes(query);
        
        // If basic search matches, return early (performance optimization)
        if (titleMatch || excerptMatch || categoryMatch) {
          return true;
        }
        
        // Full-text search in content (lazy load when needed)
        // Only search content if basic search didn't match
        if (post.content) {
          const contentLower = post.content.toLowerCase();
          // Match all words in content (AND logic)
          return queryWords.every(word => contentLower.includes(word));
        }
        
        // Try to get content from storage for full-text search
        // This is a performance trade-off: we load content only when needed
        const content = getBlogPostContent(post.slug);
        if (content) {
          const contentLower = content.toLowerCase();
          // Remove HTML tags for better search
          const textContent = contentLower.replace(/<[^>]*>/g, ' ');
          return queryWords.every(word => textContent.includes(word));
        }
        
        return false;
      });
    }

    return filtered;
  }, [posts, searchQuery, selectedCategory]);

  // Notify parent of filter changes
  useEffect(() => {
    onFilterChange?.(filteredPosts);
  }, [filteredPosts, onFilterChange]);

  // Notify parent of search query changes
  useEffect(() => {
    onSearchQueryChange?.(searchQuery);
  }, [searchQuery, onSearchQueryChange]);

  // Track search queries (debounced)
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    if (searchQuery.trim()) {
      searchTimeoutRef.current = setTimeout(() => {
        trackSearch(searchQuery, filteredPosts.length);
      }, debounceMs);
    }

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchQuery, filteredPosts.length, debounceMs]);

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('all');
  }, []);

  const hasActiveFilters = searchQuery.trim().length > 0 || selectedCategory !== 'all';

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredPosts,
    categories,
    hasActiveFilters,
    clearFilters,
  };
};
