import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { useEffect, useMemo, memo, useState } from 'react';
import Navigation from '@/components/Navigation';
import SkipToContent from '@/components/SkipToContent';
import Breadcrumbs from '@/components/Breadcrumbs';
import ShareButtons from '@/components/blog/ShareButtons';
import PostComments from '@/components/blog/PostComments';
import BlogContent from '@/components/blog/BlogContent';
import { useSEO } from '@/hooks/use-seo';
import { getBlogPostBySlug as getBlogPostBySlugStorage } from '@/lib/blog-storage';
import { trackBlogPostView } from '@/lib/analytics';
import NotFound from './NotFound';

/**
 * BlogPost Page
 * 
 * Individual blog post page with full content.
 * 
 * @returns Blog post detail page
 */
const BlogPost = memo(() => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<ReturnType<typeof getBlogPostBySlugStorage> extends Promise<infer T> ? T : null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      setLoading(true);
      getBlogPostBySlugStorage(slug).then((p) => {
        setPost(p);
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, [slug]);

  // Memoize SEO data to avoid recalculations
  const seoData = useMemo(() => {
    if (!post) return null;

    // Extract first image from content for OG image (fallback)
    const imageMatch = post.content.match(/<img[^>]+src=["']([^"']+)["']/i);
    
    // Use custom SEO fields if available, otherwise fallback to defaults
    const metaDescription = post.seoMetaDescription || post.excerpt || post.content.replace(/<[^>]*>/g, '').substring(0, 160);
    const keywords = post.seoKeywords || `blog, ${post.category.toLowerCase()}, ${post.title}`;
    const ogImage = post.seoOgImage || (imageMatch ? imageMatch[1] : undefined);

    return {
      seo: {
        title: `${post.title} | Blog Jonh C.`,
        description: metaDescription,
        url: `/blog/${post.slug}`,
        type: 'article' as const,
        keywords,
        image: ogImage,
      },
      articleSchema: {
        headline: post.title,
        description: post.excerpt,
        image: ogImage,
        datePublished: post.date,
        dateModified: post.date,
        author: { name: 'Jonh C.' },
        publisher: { name: 'Jonh C.' },
      },
      twitterCard: post.seoTwitterCard,
    };
  }, [post]);

  // Use SEO hook
  useSEO(seoData || {
    seo: {
      title: 'Post não encontrado | Blog Jonh C.',
      description: 'O post solicitado não foi encontrado.',
      url: `/blog/${slug}`,
    },
  });

  // Track blog post view
  useEffect(() => {
    if (post) {
      trackBlogPostView(post.slug, post.title);
    }
  }, [post]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
  }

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
        >
          <BlogContent content={post.content} />
        </motion.div>

        {/* Share Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8"
        >
          <ShareButtons title={post.title} url={`/blog/${post.slug}`} />
        </motion.div>

        {/* Comments */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <PostComments postSlug={post.slug} />
        </motion.div>
      </article>
    </div>
  );
});

BlogPost.displayName = 'BlogPost';

export default BlogPost;
