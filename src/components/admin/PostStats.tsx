import { useMemo } from 'react';
import { FileText, Eye, EyeOff, Calendar } from 'lucide-react';
import { StatCard } from './StatCard';
import type { BlogPost } from '@/data/blog-posts';

interface PostStatsProps {
  posts: Omit<BlogPost, 'content'>[];
}

/**
 * Post Stats Component
 * 
 * Displays statistics about blog posts.
 * Uses StatCard component for better accessibility and reusability.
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
    <div 
      className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
      role="group"
      aria-label="Estatísticas de posts do blog"
    >
      <StatCard
        title="Total de Posts"
        value={stats.total}
        description="Todos os posts"
        icon={FileText}
        iconAriaLabel="Ícone de documento"
        valueAriaLabel={`Total de ${stats.total} posts`}
      />

      <StatCard
        title="Publicados"
        value={stats.published}
        description="Visíveis no blog"
        icon={Eye}
        iconAriaLabel="Ícone de olho"
        valueAriaLabel={`${stats.published} posts publicados`}
        className="[&>div>div]:text-primary"
      />

      <StatCard
        title="Rascunhos"
        value={stats.drafts}
        description="Não publicados"
        icon={EyeOff}
        iconAriaLabel="Ícone de olho fechado"
        valueAriaLabel={`${stats.drafts} rascunhos`}
        className="[&>div>div]:text-yellow-500"
      />

      <StatCard
        title="Este Mês"
        value={stats.thisMonth}
        description="Publicados este mês"
        icon={Calendar}
        iconAriaLabel="Ícone de calendário"
        valueAriaLabel={`${stats.thisMonth} posts publicados este mês`}
      />
    </div>
  );
};

export default PostStats;
