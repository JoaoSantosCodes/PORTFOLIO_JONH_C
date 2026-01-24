import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import Navigation from '@/components/Navigation';
import SkipToContent from '@/components/SkipToContent';
import Breadcrumbs from '@/components/Breadcrumbs';
import ShareButtons from '@/components/blog/ShareButtons';
import { setPageSEO } from '@/lib/seo';
import { getBlogPostBySlug as getBlogPostBySlugStorage } from '@/lib/blog-storage';
import NotFound from './NotFound';

/**
 * BlogPost Page
 * 
 * Individual blog post page with full content.
 * 
 * @returns Blog post detail page
 */
const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlugStorage(slug) : null;

  useEffect(() => {
    if (post) {
      // Extract first image from content for OG image
      const imageMatch = post.content.match(/<img[^>]+src=["']([^"']+)["']/i);
      const ogImage = imageMatch ? imageMatch[1] : undefined;

      // Use custom SEO fields if available, otherwise fallback to defaults
      const metaDescription = post.seoMetaDescription || post.excerpt || post.content.replace(/<[^>]*>/g, '').substring(0, 160);
      const keywords = post.seoKeywords || `blog, ${post.category.toLowerCase()}, ${post.title}`;
      const ogImage = post.seoOgImage || (imageMatch ? imageMatch[1] : undefined);

      setPageSEO({
        title: `${post.title} | Blog Jonh C.`,
        description: metaDescription,
        url: `/blog/${post.slug}`,
        type: 'article',
        keywords,
        image: ogImage,
      });

      // Update Twitter Card type if custom
      if (post.seoTwitterCard) {
        const updateTwitterCard = (card: string) => {
          let element = document.querySelector('meta[name="twitter:card"]');
          if (!element) {
            element = document.createElement('meta');
            element.setAttribute('name', 'twitter:card');
            document.head.appendChild(element);
          }
          element.setAttribute('content', card);
        };
        updateTwitterCard(post.seoTwitterCard);
      }

      // Add article structured data
      const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.excerpt,
        image: ogImage,
        datePublished: post.date,
        dateModified: post.date,
        author: {
          '@type': 'Person',
          name: 'Jonh C.',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Jonh C.',
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${window.location.origin}/blog/${post.slug}`,
        },
      };

      // Remove existing article schema if any
      const existingSchema = document.querySelector('script[type="application/ld+json"][data-article]');
      if (existingSchema) {
        existingSchema.remove();
      }

      // Add new article schema
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-article', 'true');
      script.textContent = JSON.stringify(articleSchema);
      document.head.appendChild(script);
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
