import { motion } from 'framer-motion';
import { memo, useState } from 'react';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BlogSearch from './BlogSearch';
import { BlogPostListSkeleton } from './BlogPostSkeleton';

/**
 * Blog post interface
 */
interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  slug: string;
}

// Mock data - substituir por API real
const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Arquitetando Soluções Escaláveis: Lições de Infraestrutura',
    excerpt: 'Reflexões sobre como construir sistemas que crescem com as necessidades do negócio, mantendo performance e confiabilidade.',
    date: '2026-01-20',
    readTime: '5 min',
    category: 'Tecnologia',
    slug: 'arquitetando-solucoes-escalaveis',
  },
  {
    id: '2',
    title: 'O Processo Criativo: Da Ideia ao Código',
    excerpt: 'Como transformo ideias abstratas em soluções concretas, explorando o processo criativo no desenvolvimento de software.',
    date: '2026-01-15',
    readTime: '7 min',
    category: 'Criatividade',
    slug: 'processo-criativo-ideia-codigo',
  },
  {
    id: '3',
    title: 'Automação Inteligente com n8n: Casos de Uso Reais',
    excerpt: 'Exemplos práticos de como a automação pode transformar processos empresariais, economizando tempo e recursos.',
    date: '2026-01-10',
    readTime: '6 min',
    category: 'Automação',
    slug: 'automacao-inteligente-n8n',
  },
];

/**
 * BlogPostList Component
 * 
 * Displays a list of blog posts with preview cards.
 * Includes search and filter functionality.
 * 
 * @returns List of blog post cards
 */
const BlogPostList = memo(() => {
  const [filteredPosts, setFilteredPosts] = useState(blogPosts);

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="section-divider mb-8"
      >
        <span>Artigos Recentes</span>
      </motion.div>

      {/* Search and Filter */}
      <BlogSearch posts={blogPosts} onFilterChange={setFilteredPosts} />

      <div className="space-y-6">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Nenhum artigo encontrado.</p>
          </div>
        ) : (
          filteredPosts.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="premium-card p-6 group hover:border-primary/30 transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary border border-primary/20">
                {post.category}
              </span>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  <span>{new Date(post.date).toLocaleDateString('pt-BR')}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={14} />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>

            <h2 className="font-serif text-2xl text-gold-gradient mb-3 group-hover:text-gold-light transition-colors">
              {post.title}
            </h2>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              {post.excerpt}
            </p>

            <Link
              to={`/blog/${post.slug}`}
              className="inline-flex items-center gap-2 text-primary hover:text-gold-light transition-colors group/link"
              aria-label={`Ler artigo: ${post.title}`}
            >
              <span className="font-medium">Ler mais</span>
              <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
            </Link>
          </motion.article>
          ))
        )}
      </div>
    </div>
  );
});

BlogPostList.displayName = 'BlogPostList';

export default BlogPostList;
