import { memo } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Plus, Download, Image as ImageIcon, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface DashboardHeaderProps {
  postsCount: number;
  onLogout: () => void;
  onExport: () => void;
  onOpenMediaManager: () => void;
}

/**
 * DashboardHeader Component
 * 
 * Header section of the dashboard with actions.
 * Memoized to prevent unnecessary re-renders.
 */
export const DashboardHeader = memo(({
  postsCount,
  onLogout,
  onExport,
  onOpenMediaManager,
}: DashboardHeaderProps) => {
  return (
    <header className="bg-background/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl text-gold-gradient">Painel Administrativo</h1>
            <p className="text-sm text-muted-foreground">Gerenciamento de conteúdo</p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/admin/site"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1.5"
            >
              <Settings className="w-4 h-4" />
              Configurações do site
            </Link>
            <Link
              to="/blog"
              target="_blank"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Ver Blog
            </Link>
            <Button variant="outline" onClick={onLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-serif text-3xl text-gold-gradient mb-2">Posts do Blog</h2>
            <p className="text-muted-foreground">Gerencie seus artigos e publicações</p>
          </div>
          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" onClick={onOpenMediaManager}>
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Mídia
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Gerenciar imagens e mídia</p>
              </TooltipContent>
            </Tooltip>
            {postsCount > 0 && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" onClick={onExport}>
                    <Download className="w-4 h-4 mr-2" />
                    Exportar
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Exportar todos os posts como JSON</p>
                </TooltipContent>
              </Tooltip>
            )}
            <Tooltip>
              <TooltipTrigger asChild>
                <Link to="/admin/posts/new">
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Novo Post
                  </Button>
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>Criar novo post (Ctrl+N)</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>
    </header>
  );
});

DashboardHeader.displayName = 'DashboardHeader';
