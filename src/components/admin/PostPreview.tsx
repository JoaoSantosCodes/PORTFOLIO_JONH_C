import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { BlogPost } from '@/data/blog-posts';

interface PostPreviewProps {
  post: {
    title: string;
    excerpt: string;
    content: string;
    date: string;
    category: string;
    readTime?: string;
  };
}

/**
 * Post Preview Component
 * 
 * Live preview of how the blog post will look.
 */
const PostPreview = ({ post }: PostPreviewProps) => {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg mb-4">Preview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Category Badge */}
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary border border-primary/20">
            {post.category || 'Categoria'}
          </span>
        </div>

        {/* Title */}
        <h1 className="font-serif text-3xl md:text-4xl text-gold-gradient">
          {post.title || 'Título do Post'}
        </h1>

        {/* Meta Info */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar size={16} />
            <span>
              {post.date
                ? new Date(post.date).toLocaleDateString('pt-BR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })
                : 'Data'}
            </span>
          </div>
          {post.readTime && (
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span>{post.readTime}</span>
            </div>
          )}
        </div>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-lg text-muted-foreground leading-relaxed">
            {post.excerpt}
          </p>
        )}

        {/* Content Preview */}
        <div
          className="prose prose-invert prose-lg max-w-none
            prose-headings:text-gold-gradient
            prose-p:text-foreground/90
            prose-a:text-primary
            prose-strong:text-foreground
            prose-code:text-primary
            prose-pre:bg-secondary
            prose-blockquote:border-primary/30
            prose-blockquote:text-muted-foreground
            border-t border-border pt-4"
          dangerouslySetInnerHTML={{
            __html: post.content || '<p class="text-muted-foreground italic">Conteúdo aparecerá aqui...</p>',
          }}
        />
      </CardContent>
    </Card>
  );
};

export default PostPreview;
