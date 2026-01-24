import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Edit, Trash2, Calendar, Clock, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export interface DashboardPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: number;
  slug: string;
  published?: boolean;
}

interface DashboardPostCardProps {
  post: DashboardPost;
  index: number;
  onDeleteClick: (slug: string, title: string) => void;
}

/**
 * DashboardPostCard Component
 * 
 * Individual post card in the dashboard list.
 */
export const DashboardPostCard = ({
  post,
  index,
  onDeleteClick,
}: DashboardPostCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Card className="hover:border-primary/30 transition-colors">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="mb-2">{post.title}</CardTitle>
              <p className="text-sm text-muted-foreground line-clamp-2">{post.excerpt}</p>
            </div>
            <div className="flex items-center gap-2 ml-4">
              {post.published === false && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  <EyeOff className="w-3 h-3" />
                  Rascunho
                </Badge>
              )}
              {post.published !== false && (
                <Badge variant="default" className="flex items-center gap-1">
                  <Eye className="w-3 h-3" />
                  Publicado
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {new Date(post.date).toLocaleDateString('pt-BR')}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readTime} min
              </div>
              <Badge variant="outline">{post.category}</Badge>
            </div>
            <div className="flex items-center gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link to={`/admin/posts/edit/${post.slug}`}>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4 mr-2" />
                      Editar
                    </Button>
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Editar post</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onDeleteClick(post.slug, post.title)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Excluir
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Excluir post permanentemente</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};
