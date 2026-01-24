import { Search, X, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useBlogSearch, type BlogPost } from '@/hooks/use-blog-search';

/**
 * BlogSearch Component
 * 
 * Search and filter component for blog posts.
 * Uses the useBlogSearch hook for modularized logic.
 * 
 * @param posts - Array of blog posts
 * @param onFilterChange - Callback when filter changes
 * @param onSearchQueryChange - Callback when search query changes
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
  // Use the custom hook for all search and filter logic
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredPosts,
    categories,
    hasActiveFilters,
    clearFilters,
  } = useBlogSearch({
    posts,
    onFilterChange,
    onSearchQueryChange,
  });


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
          placeholder="Buscar artigos... (título, resumo, categoria ou conteúdo)"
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
                onClick={() => setSearchQuery('')}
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
              {hasActiveFilters && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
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
