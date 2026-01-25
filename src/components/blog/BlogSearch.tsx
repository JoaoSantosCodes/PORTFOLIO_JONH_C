import { X, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useBlogSearch, type BlogPost } from '@/hooks/use-blog-search';
import SearchAutocomplete from './SearchAutocomplete';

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
      className="space-y-4 mb-8 w-full"
    >
      {/* Search Input with Autocomplete */}
      <div className="relative">
        <SearchAutocomplete
          posts={posts}
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Buscar artigos... (título, resumo, categoria, tags ou conteúdo)"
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
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0 z-10"
                aria-label="Limpar busca"
              >
                <X size={16} />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Filters */}
      <div className="space-y-3 w-full">
        {/* Category Filter */}
        <div className="flex items-center gap-2 w-full overflow-hidden">
          <Filter className="text-muted-foreground shrink-0" size={16} aria-hidden="true" />
          <span className="text-sm text-muted-foreground shrink-0 whitespace-nowrap">Categoria:</span>
          <div 
            className="flex-1 overflow-x-auto scrollbar-hide" 
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
              maxWidth: '100%'
            }}
          >
            <div className="flex gap-2" style={{ width: 'max-content' }}>
              <Button
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory('all')}
                className="text-xs shrink-0 whitespace-nowrap"
                aria-pressed={selectedCategory === 'all'}
              >
                Todas
              </Button>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="text-xs shrink-0 whitespace-nowrap"
                  aria-pressed={selectedCategory === category}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Date Range Filter */}
        <div className="flex items-center gap-2 w-full overflow-hidden">
          <span className="text-sm text-muted-foreground shrink-0 whitespace-nowrap">Data:</span>
          <div 
            className="flex-1 overflow-x-auto scrollbar-hide" 
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
              maxWidth: '100%'
            }}
          >
            <div className="flex gap-2" style={{ width: 'max-content' }}>
              {dateRanges.map((range) => {
                const labels: Record<string, string> = {
                  all: 'Todas',
                  today: 'Hoje',
                  week: 'Esta semana',
                  month: 'Este mês',
                  '3months': '3 meses',
                  '6months': '6 meses',
                  year: 'Este ano',
                };
                return (
                  <Button
                    key={range}
                    variant={selectedDateRange === range ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedDateRange(range)}
                    className="text-xs shrink-0 whitespace-nowrap"
                    aria-pressed={selectedDateRange === range}
                  >
                    {labels[range] || range}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Read Time Filter */}
        <div className="flex items-center gap-2 w-full overflow-hidden">
          <span className="text-sm text-muted-foreground shrink-0 whitespace-nowrap">Tempo de leitura:</span>
          <div 
            className="flex-1 overflow-x-auto scrollbar-hide" 
            style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
              maxWidth: '100%'
            }}
          >
            <div className="flex gap-2" style={{ width: 'max-content' }}>
              {readTimeOptions.map((time) => {
                const labels: Record<string, string> = {
                  all: 'Todos',
                  '1-5min': '1-5 min',
                  '5-10min': '5-10 min',
                  '10-15min': '10-15 min',
                  '15+min': '15+ min',
                };
                return (
                  <Button
                    key={time}
                    variant={selectedReadTime === time ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedReadTime(time)}
                    className="text-xs shrink-0 whitespace-nowrap"
                    aria-pressed={selectedReadTime === time}
                  >
                    {labels[time] || time}
                  </Button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Tags Filter */}
        {availableTags.length > 0 && (
          <div className="flex items-center gap-2 w-full overflow-hidden">
            <span className="text-sm text-muted-foreground shrink-0 whitespace-nowrap">Tags:</span>
            <div 
              className="flex-1 overflow-x-auto scrollbar-hide" 
              style={{ 
                scrollbarWidth: 'none', 
                msOverflowStyle: 'none',
                WebkitOverflowScrolling: 'touch',
                maxWidth: '100%'
              }}
            >
              <div className="flex gap-2" style={{ width: 'max-content' }}>
                {availableTags.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <Button
                      key={tag}
                      variant={isSelected ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => {
                        if (isSelected) {
                          setSelectedTags(selectedTags.filter((t) => t !== tag));
                        } else {
                          setSelectedTags([...selectedTags, tag]);
                        }
                      }}
                      className="text-xs shrink-0 whitespace-nowrap"
                      aria-pressed={isSelected}
                    >
                      {tag}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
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
