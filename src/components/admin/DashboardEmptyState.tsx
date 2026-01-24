import { Link } from 'react-router-dom';
import { FileText, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface DashboardEmptyStateProps {
  hasActiveFilters: boolean;
  onClearFilters?: () => void;
}

/**
 * DashboardEmptyState Component
 * 
 * Empty state when no posts are found.
 */
export const DashboardEmptyState = ({
  hasActiveFilters,
  onClearFilters,
}: DashboardEmptyStateProps) => {
  return (
    <Card>
      <CardContent className="p-12 text-center">
        <FileText className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
        <h3 className="font-serif text-xl mb-2">
          {hasActiveFilters ? 'Nenhum post encontrado' : 'Nenhum post encontrado'}
        </h3>
        <p className="text-muted-foreground mb-6">
          {hasActiveFilters
            ? 'Tente ajustar os filtros de busca'
            : 'Comece criando seu primeiro post do blog'}
        </p>
        {!hasActiveFilters && (
          <Link to="/admin/posts/new">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Criar Primeiro Post
            </Button>
          </Link>
        )}
        {hasActiveFilters && onClearFilters && (
          <Button variant="outline" onClick={onClearFilters}>
            Limpar Filtros
          </Button>
        )}
      </CardContent>
    </Card>
  );
};
