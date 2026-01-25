import { motion } from 'framer-motion';
import { memo, useMemo } from 'react';
import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { highlightText } from '@/lib/search-utils';
import { Badge } from '@/components/ui/badge';
import type { BlogPost } from '@/data/blog-posts';

interface BlogPostCardProps {
  post: Omit<BlogPost, 'content'>;
  searchQuery: string;
  index: number;
}

/**
 * BlogPostCard Component
 * 
 * Individual blog post card with optimized rendering.
 * Memoized to prevent unnecessary re-renders.
 * 
 * @param post - Blog post data
 * @param searchQuery - Current search query for highlighting
 * @param index - Index for staggered animation
 * @returns Blog post card component
 */
const BlogPostCard = memo(({ post, searchQuery, index }: BlogPostCardProps) => {
  // Memoize highlighted content to avoid re-computation
  const highlightedTitle = useMemo(
    () => searchQuery ? highlightText(post.title, searchQuery) : post.title,
    [post.title, searchQuery]
  );

  const highlightedExcerpt = useMemo(
    () => searchQuery ? highlightText(post.excerpt, searchQuery) : post.excerpt,
    [post.excerpt, searchQuery]
  );

  // Memoize formatted date
  const formattedDate = useMemo(
    () => new Date(post.date).toLocaleDateString('pt-BR'),
    [post.date]
  );

  // Memoize animation variants
  const itemVariants = useMemo(() => ({
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
  }), []);

  return (
    <motion.article
      initial={itemVariants.initial}
      animate={itemVariants.animate}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="premium-card p-6 group hover:border-primary/30 transition-all duration-300"
      aria-labelledby={`post-title-${post.id}`}
      aria-describedby={`post-excerpt-${post.id}`}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <span 
          className="px-3 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary border border-primary/20"
          aria-label={`Categoria: ${post.category}`}
        >
          {post.category}
        </span>
        <div 
          className="flex items-center gap-4 text-xs text-muted-foreground"
          role="group"
          aria-label="Informações do post"
        >
          <div className="flex items-center gap-1.5" aria-label={`Data de publicação: ${formattedDate}`}>
            <Calendar size={14} aria-hidden="true" />
            <time dateTime={post.date}>{formattedDate}</time>
          </div>
          <div className="flex items-center gap-1.5" aria-label={`Tempo de leitura: ${post.readTime} minutos`}>
            <Clock size={14} aria-hidden="true" />
            <span>{post.readTime} min</span>
          </div>
        </div>
      </div>

      <h2 
        id={`post-title-${post.id}`}
        className="font-serif text-2xl text-gold-gradient mb-3 group-hover:text-gold-light transition-colors"
      >
        {highlightedTitle}
      </h2>

      <p 
        id={`post-excerpt-${post.id}`}
        className="text-muted-foreground mb-6 leading-relaxed"
      >
        {highlightedExcerpt}
      </p>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4" aria-label="Tags do post">
          {post.tags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="text-xs"
            >
              <Tag className="w-3 h-3 mr-1" aria-hidden="true" />
              {tag}
            </Badge>
          ))}
        </div>
      )}

      <Link
        to={`/blog/${post.slug}`}
        className="inline-flex items-center gap-2 text-primary hover:text-gold-light transition-colors group/link"
        aria-label={`Ler artigo completo: ${post.title}`}
        aria-describedby={`post-excerpt-${post.id}`}
      >
        <span className="font-medium">Ler mais</span>
        <ArrowRight 
          size={16} 
          className="group-hover/link:translate-x-1 transition-transform" 
          aria-hidden="true" 
        />
      </Link>
    </motion.article>
  );
});

BlogPostCard.displayName = 'BlogPostCard';

export default BlogPostCard;
