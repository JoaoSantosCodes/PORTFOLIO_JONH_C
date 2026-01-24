import { memo, useMemo } from 'react';
import type { RefObject } from 'react';
import { Search, Filter, ArrowUp, ArrowDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface DashboardFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categoryFilter: string;
  onCategoryChange: (category: string) => void;
  statusFilter: string;
  onStatusChange: (status: string) => void;
  sortBy: 'date' | 'title' | 'category';
  onSortByChange: (sort: 'date' | 'title' | 'category') => void;
  sortOrder: 'asc' | 'desc';
  onSortOrderChange: (order: 'asc' | 'desc') => void;
  categories: string[];
  filteredCount: number;
  searchInputRef: RefObject<HTMLInputElement>;
  onClearFilters: () => void;
}

/**
 * DashboardFilters Component
 * 
 * Search and filter controls for the dashboard.
 * Memoized to prevent unnecessary re-renders.
 */
export const DashboardFilters = memo(({
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  statusFilter,
  onStatusChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
  categories,
  filteredCount,
  searchInputRef,
  onClearFilters,
}: DashboardFiltersProps) => {
  const hasActiveFilters = useMemo(
    () => searchQuery || categoryFilter !== 'all' || statusFilter !== 'all',
    [searchQuery, categoryFilter, statusFilter]
  );

  const filterText = useMemo(
    () => filteredCount === 1 ? 'post encontrado' : 'posts encontrados',
    [filteredCount]
  );

  return (
    <Card className="mb-8">
      <CardContent className="pt-6">
        <div className="grid md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              ref={searchInputRef}
              placeholder="Buscar posts... (Ctrl+K)"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
              aria-label="Buscar posts"
            />
          </div>
          <Select value={categoryFilter} onValueChange={onCategoryChange}>
            <SelectTrigger>
              <SelectValue placeholder="Todas as categorias" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as categorias</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={onStatusChange}>
            <SelectTrigger>
              <SelectValue placeholder="Todos os status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os status</SelectItem>
              <SelectItem value="published">Publicados</SelectItem>
              <SelectItem value="drafts">Rascunhos</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <Select value={sortBy} onValueChange={(v) => onSortByChange(v as 'date' | 'title' | 'category')}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Data</SelectItem>
                <SelectItem value="title">Título</SelectItem>
                <SelectItem value="category">Categoria</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSortOrderChange(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="px-3"
              aria-label={`Ordenar ${sortOrder === 'asc' ? 'decrescente' : 'crescente'}`}
            >
              {sortOrder === 'asc' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
            </Button>
          </div>
        </div>
        {hasActiveFilters && (
          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Filter className="w-4 h-4" />
            <span>
              {filteredCount} {filteredCount === 1 ? 'post encontrado' : 'posts encontrados'}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="ml-auto"
              aria-label="Limpar todos os filtros"
            >
              Limpar filtros
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
});

DashboardFilters.displayName = 'DashboardFilters';
