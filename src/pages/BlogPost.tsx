import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import SkipToContent from '@/components/SkipToContent';
import Breadcrumbs from '@/components/Breadcrumbs';
import ShareButtons from '@/components/blog/ShareButtons';
import { setPageSEO } from '@/lib/seo';
import NotFound from './NotFound';

/**
 * Blog post data interface
 */
interface BlogPost {
  id: string;
  title: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  slug: string;
}

// Mock data - substituir por API real
const blogPosts: Record<string, BlogPost> = {
  'arquitetando-solucoes-escalaveis': {
    id: '1',
    title: 'Arquitetando Soluções Escaláveis: Lições de Infraestrutura',
    content: `
      <p>Construir sistemas que crescem com as necessidades do negócio é um dos maiores desafios na arquitetura de software.</p>
      
      <h2>Princípios Fundamentais</h2>
      <p>Neste artigo, exploramos os princípios fundamentais de escalabilidade, desde o design inicial até a implementação em produção.</p>
      
      <h2>Casos Práticos</h2>
      <p>Através de exemplos reais de infraestrutura corporativa, demonstramos como aplicar esses conceitos na prática.</p>
    `,
    date: '2026-01-20',
    readTime: '5 min',
    category: 'Tecnologia',
    slug: 'arquitetando-solucoes-escalaveis',
  },
  'processo-criativo-ideia-codigo': {
    id: '2',
    title: 'O Processo Criativo: Da Ideia ao Código',
    content: `
      <p>Como transformo ideias abstratas em soluções concretas de software.</p>
      
      <h2>Inspiração</h2>
      <p>Todo projeto começa com uma ideia. Mas como transformar essa ideia em código funcional?</p>
    `,
    date: '2026-01-15',
    readTime: '7 min',
    category: 'Criatividade',
    slug: 'processo-criativo-ideia-codigo',
  },
  'automacao-inteligente-n8n': {
    id: '3',
    title: 'Automação Inteligente com n8n: Casos de Uso Reais',
    content: `
      <p>Exemplos práticos de como a automação pode transformar processos empresariais.</p>
      
      <h2>Introdução ao n8n</h2>
      <p>n8n é uma ferramenta poderosa para automação de workflows.</p>
    `,
    date: '2026-01-10',
    readTime: '6 min',
    category: 'Automação',
    slug: 'automacao-inteligente-n8n',
  },
};

/**
 * BlogPost Page
 * 
 * Individual blog post page with full content.
 * 
 * @returns Blog post detail page
 */
const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogPosts[slug] : null;

  useEffect(() => {
    if (post) {
      setPageSEO({
        title: `${post.title} | Blog Jonh C.`,
        description: post.excerpt || post.content.substring(0, 160),
        url: `/blog/${post.slug}`,
        type: 'article',
        keywords: `blog, ${post.category.toLowerCase()}, ${post.title}`,
      });
    }
  }, [post]);

  if (!post) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-textured text-foreground">
      <Navigation />
      <SkipToContent />
      <article className="max-w-4xl mx-auto px-6 py-24 pt-32">
        {/* Breadcrumbs */}
        <Breadcrumbs />
        
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Voltar para o blog"
          >
            <ArrowLeft size={18} />
            <span>Voltar para o blog</span>
          </Link>
        </motion.div>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="mb-6">
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-primary/10 text-primary border border-primary/20">
              {post.category}
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl text-gold-gradient mb-6">
            {post.title}
          </h1>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>{new Date(post.date).toLocaleDateString('pt-BR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span>{post.readTime} de leitura</span>
            </div>
          </div>
        </motion.header>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="prose prose-invert prose-lg max-w-none
            prose-headings:text-gold-gradient
            prose-p:text-foreground/90
            prose-a:text-primary
            prose-strong:text-foreground
            prose-code:text-primary
            prose-pre:bg-secondary
            prose-blockquote:border-primary/30
            prose-blockquote:text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Share Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8"
        >
          <ShareButtons title={post.title} url={`/blog/${post.slug}`} />
        </motion.div>
      </article>
    </div>
  );
};

export default BlogPost;
