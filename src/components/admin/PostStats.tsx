import { useMemo } from 'react';
import { FileText, Eye, EyeOff, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { BlogPost } from '@/data/blog-posts';

interface PostStatsProps {
  posts: Omit<BlogPost, 'content'>[];
}

/**
 * Post Stats Component
 * 
 * Displays statistics about blog posts.
 */
const PostStats = ({ posts }: PostStatsProps) => {
  const stats = useMemo(() => {
    const total = posts.length;
    const published = posts.filter((p) => (p as any).published !== false).length;
    const drafts = posts.filter((p) => (p as any).published === false).length;
    const thisMonth = posts.filter((p) => {
      const postDate = new Date(p.date);
      const now = new Date();
      return postDate.getMonth() === now.getMonth() && postDate.getFullYear() === now.getFullYear();
    }).length;

    return { total, published, drafts, thisMonth };
  }, [posts]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total de Posts</CardTitle>
          <FileText className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.total}</div>
          <p className="text-xs text-muted-foreground">Todos os posts</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Publicados</CardTitle>
          <Eye className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-primary">{stats.published}</div>
          <p className="text-xs text-muted-foreground">Visíveis no blog</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Rascunhos</CardTitle>
          <EyeOff className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-yellow-500">{stats.drafts}</div>
          <p className="text-xs text-muted-foreground">Não publicados</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Este Mês</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.thisMonth}</div>
          <p className="text-xs text-muted-foreground">Publicados este mês</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default PostStats;
