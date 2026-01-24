import { lazy, Suspense, memo } from 'react';
import Navigation from '@/components/Navigation';
import SkipToContent from '@/components/SkipToContent';
import Breadcrumbs from '@/components/Breadcrumbs';
import { motion } from 'framer-motion';
import { BlogPostListSkeleton } from '@/components/blog/BlogPostSkeleton';
import { SocialFeedSkeleton } from '@/components/blog/SocialFeedSkeleton';
import { useSEO } from '@/hooks/use-seo';

// Lazy load blog components
const BlogPostList = lazy(() => import('@/components/blog/BlogPostList'));
const SocialFeed = lazy(() => import('@/components/blog/SocialFeed'));

/**
 * Blog Page
 * 
 * Main blog page displaying blog posts and social media feeds.
 * 
 * @returns Blog page with posts and social feeds
 */
const Blog = memo(() => {
  // Use SEO hook for cleaner code
  useSEO({
    seo: {
      title: 'Blog & Atualizações | Jonh C.',
      description: 'Artigos, pensamentos e últimas atualizações sobre tecnologia, infraestrutura, automação e criação artística.',
      url: '/blog',
      type: 'website',
      keywords: 'blog, artigos, tecnologia, infraestrutura, automação, n8n, desenvolvimento',
    },
  });

  return (
    <div className="min-h-screen bg-textured text-foreground">
      <Navigation />
      <SkipToContent />
      <div className="max-w-7xl mx-auto px-6 py-24 pt-32">
        {/* Breadcrumbs */}
        <Breadcrumbs />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-serif text-5xl md:text-6xl text-gold-gradient mb-4">
            Blog & Atualizações
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Artigos, pensamentos e últimas atualizações das redes sociais
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Blog Posts - Main Content */}
          <div className="lg:col-span-2">
            <Suspense fallback={<BlogPostListSkeleton />}>
              <BlogPostList />
            </Suspense>
          </div>

          {/* Social Feed - Sidebar */}
          <div className="lg:col-span-1">
            <Suspense fallback={<SocialFeedSkeleton />}>
              <SocialFeed />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
});

Blog.displayName = 'Blog';

export default Blog;
