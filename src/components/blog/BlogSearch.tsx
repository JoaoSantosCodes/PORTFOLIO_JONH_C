import { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { trackSearch } from '@/lib/analytics';

/**
 * Blog post interface (for search component - without content)
 */
interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  slug: string;
}

/**
 * BlogSearch Component
 * 
 * Search and filter component for blog posts.
 * 
 * @param posts - Array of blog posts
 * @param onFilterChange - Callback when filter changes
 * @returns Search and filter UI
 */
const BlogSearch = ({
  posts,
  onFilterChange,
  onSearchQueryChange,
}: {
  posts: BlogPost[];
  onFilterChange: (filtered: BlogPost[]) => void;
  onSearchQueryChange?: (query: string) => void;
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Get unique categories
  const categories = useMemo(() => {
    const cats = new Set(posts.map((post) => post.category));
    return Array.from(cats);
  }, [posts]);

  // Filter posts based on search and category
  const filteredPosts = useMemo(() => {
    let filtered = posts;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((post) => post.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(query) ||
          post.excerpt.toLowerCase().includes(query) ||
          post.category.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [posts, searchQuery, selectedCategory]);

  // Notify parent of filter changes
  useMemo(() => {
    onFilterChange(filteredPosts);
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
      }, 500); // Debounce for 500ms
    }

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [searchQuery, filteredPosts.length]);

  const clearSearch = () => {
    setSearchQuery('');
  };

  const hasActiveFilters = searchQuery.trim() || selectedCategory !== 'all';

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 mb-8"
    >
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} aria-hidden="true" />
        <Input
          type="text"
          placeholder="Buscar artigos... (título, resumo ou categoria)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 pr-10"
          aria-label="Buscar artigos"
          aria-describedby={searchQuery ? 'search-results-count' : undefined}
        />
        <AnimatePresence>
          {searchQuery && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={clearSearch}
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                aria-label="Limpar busca"
              >
                <X size={16} />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 items-center">
        <Filter className="text-muted-foreground" size={16} aria-hidden="true" />
        <Button
          variant={selectedCategory === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setSelectedCategory('all')}
          className="text-xs"
          aria-pressed={selectedCategory === 'all'}
        >
          Todos
        </Button>
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className="text-xs"
            aria-pressed={selectedCategory === category}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Results count */}
      <AnimatePresence>
        {hasActiveFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <p
              id="search-results-count"
              className="text-sm text-muted-foreground flex items-center gap-2"
              role="status"
              aria-live="polite"
            >
              <span>
                {filteredPosts.length} {filteredPosts.length === 1 ? 'artigo encontrado' : 'artigos encontrados'}
              </span>
              {(searchQuery || selectedCategory !== 'all') && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="h-auto p-0 text-xs text-primary hover:text-primary/80"
                  aria-label="Limpar todos os filtros"
                >
                  Limpar filtros
                </Button>
              )}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default BlogSearch;
