import { X, Filter, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Category Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <Filter className="text-muted-foreground" size={16} aria-hidden="true" />
            Categoria
          </label>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Selecione uma categoria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Date Range Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Data</label>
          <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Selecione um período" />
            </SelectTrigger>
            <SelectContent>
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
                  <SelectItem key={range} value={range}>
                    {labels[range] || range}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>

        {/* Read Time Filter */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Tempo de leitura</label>
          <Select value={selectedReadTime} onValueChange={setSelectedReadTime}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Selecione o tempo" />
            </SelectTrigger>
            <SelectContent>
              {readTimeOptions.map((time) => {
                const labels: Record<string, string> = {
                  all: 'Todos',
                  '1-5min': '1-5 min',
                  '5-10min': '5-10 min',
                  '10-15min': '10-15 min',
                  '15+min': '15+ min',
                };
                return (
                  <SelectItem key={time} value={time}>
                    {labels[time] || time}
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>

        {/* Tags Filter */}
        {availableTags.length > 0 && (
          <div className="space-y-2 md:col-span-3">
            <label className="text-sm font-medium">Tags</label>
            <Select 
              value={selectedTags.length > 0 ? selectedTags[0] : 'all'} 
              onValueChange={(value) => {
                if (value === 'all') {
                  setSelectedTags([]);
                } else {
                  if (selectedTags.includes(value)) {
                    setSelectedTags(selectedTags.filter((t) => t !== value));
                  } else {
                    setSelectedTags([...selectedTags, value]);
                  }
                }
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Selecione tags" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                {availableTags.map((tag) => (
                  <SelectItem key={tag} value={tag}>
                    {tag}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedTags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {selectedTags.map((tag) => (
                  <Button
                    key={tag}
                    variant="secondary"
                    size="sm"
                    onClick={() => setSelectedTags(selectedTags.filter((t) => t !== tag))}
                    className="text-xs"
                  >
                    {tag}
                    <X className="ml-1 h-3 w-3" />
                  </Button>
                ))}
              </div>
            )}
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
