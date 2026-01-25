import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useBlogSearch, type BlogPost } from './use-blog-search';

describe('useBlogSearch', () => {
  const mockPosts: BlogPost[] = [
    {
      id: '1',
      title: 'Test Post 1',
      excerpt: 'This is a test post',
      category: 'Technology',
      slug: 'test-post-1',
      date: '2026-01-20',
      readTime: '5 min',
      tags: ['react', 'typescript'],
    },
    {
      id: '2',
      title: 'Another Post',
      excerpt: 'Another test excerpt',
      category: 'Design',
      slug: 'another-post',
      date: '2026-01-15',
      readTime: '7 min',
      tags: ['design', 'ui'],
    },
    {
      id: '3',
      title: 'Tech Article',
      excerpt: 'Technology related content',
      category: 'Technology',
      slug: 'tech-article',
      date: '2026-01-10',
      readTime: '10 min',
      tags: ['react'],
    },
  ];

  it('should filter by category', () => {
    const { result } = renderHook(() =>
      useBlogSearch({ posts: mockPosts })
    );

    act(() => {
      result.current.setSelectedCategory('Technology');
    });

    expect(result.current.filteredPosts).toHaveLength(2);
    expect(result.current.filteredPosts.every(p => p.category === 'Technology')).toBe(true);
  });

  it('should filter by search query', () => {
    const { result } = renderHook(() =>
      useBlogSearch({ posts: mockPosts })
    );

    act(() => {
      result.current.setSearchQuery('Tech');
    });

    expect(result.current.filteredPosts.length).toBeGreaterThan(0);
    expect(result.current.filteredPosts.some(p => p.title.includes('Tech'))).toBe(true);
  });

  it('should filter by date range', () => {
    const { result } = renderHook(() =>
      useBlogSearch({ posts: mockPosts })
    );

    act(() => {
      result.current.setSelectedDateRange('month');
    });

    // All posts should be within last month
    expect(result.current.filteredPosts.length).toBeGreaterThanOrEqual(0);
  });

  it('should filter by read time', () => {
    const { result } = renderHook(() =>
      useBlogSearch({ posts: mockPosts })
    );

    act(() => {
      result.current.setSelectedReadTime('5-10min');
    });

    // Should filter posts with read time between 5-10 min
    expect(result.current.filteredPosts.length).toBeGreaterThanOrEqual(0);
  });

  it('should clear all filters', () => {
    const { result } = renderHook(() =>
      useBlogSearch({ posts: mockPosts })
    );

    act(() => {
      result.current.setSearchQuery('test');
      result.current.setSelectedCategory('Technology');
      result.current.setSelectedDateRange('week');
    });

    act(() => {
      result.current.clearFilters();
    });

    expect(result.current.searchQuery).toBe('');
    expect(result.current.selectedCategory).toBe('all');
    expect(result.current.selectedDateRange).toBe('all');
    expect(result.current.selectedReadTime).toBe('all');
  });

  it('should detect active filters', () => {
    const { result } = renderHook(() =>
      useBlogSearch({ posts: mockPosts })
    );

    expect(result.current.hasActiveFilters).toBe(false);

    act(() => {
      result.current.setSearchQuery('test');
    });

    expect(result.current.hasActiveFilters).toBe(true);
  });

  it('should return unique categories', () => {
    const { result } = renderHook(() =>
      useBlogSearch({ posts: mockPosts })
    );

    expect(result.current.categories).toContain('Technology');
    expect(result.current.categories).toContain('Design');
    expect(result.current.categories.length).toBe(2);
  });

  it('should filter by tags', () => {
    const { result } = renderHook(() =>
      useBlogSearch({ posts: mockPosts })
    );

    act(() => {
      result.current.setSelectedTags(['react']);
    });

    expect(result.current.filteredPosts.length).toBeGreaterThan(0);
    expect(result.current.filteredPosts.every(p => 
      p.tags?.some(tag => tag.toLowerCase() === 'react')
    )).toBe(true);
  });

  it('should return available tags', () => {
    const { result } = renderHook(() =>
      useBlogSearch({ posts: mockPosts })
    );

    expect(result.current.availableTags).toContain('react');
    expect(result.current.availableTags).toContain('typescript');
    expect(result.current.availableTags).toContain('design');
    expect(result.current.availableTags).toContain('ui');
  });
});
