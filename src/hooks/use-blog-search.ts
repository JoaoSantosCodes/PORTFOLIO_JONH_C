import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { trackSearch } from '@/lib/analytics';
import { getBlogPostContent } from '@/lib/blog-storage';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  slug: string;
  date?: string;
  readTime?: string;
  tags?: string[];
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
  selectedDateRange: string;
  setSelectedDateRange: (range: string) => void;
  selectedReadTime: string;
  setSelectedReadTime: (time: string) => void;
  selectedTags: string[];
  setSelectedTags: (tags: string[]) => void;
  filteredPosts: BlogPost[];
  categories: string[];
  dateRanges: string[];
  readTimeOptions: string[];
  availableTags: string[];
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
  const [selectedDateRange, setSelectedDateRange] = useState<string>('all');
  const [selectedReadTime, setSelectedReadTime] = useState<string>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set(posts.map((post) => post.category));
    return Array.from(cats).sort();
  }, [posts]);

  // Date range options
  const dateRanges = useMemo(() => {
    return ['all', 'today', 'week', 'month', '3months', '6months', 'year'];
  }, []);

  // Read time options
  const readTimeOptions = useMemo(() => {
    return ['all', '1-5min', '5-10min', '10-15min', '15+min'];
  }, []);

  // Get all available tags from posts
  const availableTags = useMemo(() => {
    const tagsSet = new Set<string>();
    posts.forEach((post) => {
      if (post.tags && Array.isArray(post.tags)) {
        post.tags.forEach((tag) => {
          if (tag && tag.trim().length > 0) {
            tagsSet.add(tag.trim());
          }
        });
      }
    });
    return Array.from(tagsSet).sort();
  }, [posts]);

  // Helper function to parse read time
  const parseReadTime = (readTime?: string): number => {
    if (!readTime) return 0;
    const match = readTime.match(/(\d+)/);
    return match ? parseInt(match[1], 10) : 0;
  };

  // Helper function to check date range
  const isInDateRange = (date?: string, range: string = 'all'): boolean => {
    if (!date || range === 'all') return true;
    
    const postDate = new Date(date);
    const now = new Date();
    const diffTime = now.getTime() - postDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    switch (range) {
      case 'today':
        return diffDays === 0;
      case 'week':
        return diffDays <= 7;
      case 'month':
        return diffDays <= 30;
      case '3months':
        return diffDays <= 90;
      case '6months':
        return diffDays <= 180;
      case 'year':
        return diffDays <= 365;
      default:
        return true;
    }
  };

  // Helper function to check read time range
  const isInReadTimeRange = (readTime?: string, range: string = 'all'): boolean => {
    if (!readTime || range === 'all') return true;
    
    const minutes = parseReadTime(readTime);

    switch (range) {
      case '1-5min':
        return minutes >= 1 && minutes <= 5;
      case '5-10min':
        return minutes > 5 && minutes <= 10;
      case '10-15min':
        return minutes > 10 && minutes <= 15;
      case '15+min':
        return minutes > 15;
      default:
        return true;
    }
  };

  // Filter posts based on search, category, date, and read time
  const filteredPosts = useMemo(() => {
    let filtered = posts;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((post) => post.category === selectedCategory);
    }

    // Filter by date range
    if (selectedDateRange !== 'all') {
      filtered = filtered.filter((post) => isInDateRange(post.date, selectedDateRange));
    }

    // Filter by read time
    if (selectedReadTime !== 'all') {
      filtered = filtered.filter((post) => isInReadTimeRange(post.readTime, selectedReadTime));
    }

    // Filter by tags
    if (selectedTags.length > 0) {
      filtered = filtered.filter((post) => {
        if (!post.tags || !Array.isArray(post.tags)) return false;
        // Post must have at least one of the selected tags
        return selectedTags.some((selectedTag) =>
          post.tags!.some((postTag) => postTag.toLowerCase() === selectedTag.toLowerCase())
        );
      });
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
        
        // Search in tags
        const tagsMatch = post.tags?.some((tag) =>
          tag.toLowerCase().includes(query)
        ) || false;
        
        // If basic search matches, return early (performance optimization)
        if (titleMatch || excerptMatch || categoryMatch || tagsMatch) {
          return true;
        }
        
        // Full-text search in content (lazy load when needed)
        // Only search content if basic search didn't match
        if (post.content) {
          const contentLower = post.content.toLowerCase();
          // Match all words in content (AND logic)
          return queryWords.every(word => contentLower.includes(word));
        }
        
        return false;
      });
    }

    return filtered;
  }, [posts, searchQuery, selectedCategory, selectedDateRange, selectedReadTime, selectedTags]);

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
    setSelectedDateRange('all');
    setSelectedReadTime('all');
    setSelectedTags([]);
  }, []);

  const hasActiveFilters = 
    searchQuery.trim().length > 0 || 
    selectedCategory !== 'all' || 
    selectedDateRange !== 'all' || 
    selectedReadTime !== 'all' ||
    selectedTags.length > 0;

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedDateRange,
    setSelectedDateRange,
    selectedReadTime,
    setSelectedReadTime,
    selectedTags,
    setSelectedTags,
    filteredPosts,
    categories,
    dateRanges,
    readTimeOptions,
    availableTags,
    hasActiveFilters,
    clearFilters,
  };
};
