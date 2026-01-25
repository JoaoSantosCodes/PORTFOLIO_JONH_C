import { motion, AnimatePresence } from 'framer-motion';
import { memo, useState, useEffect, useMemo, useCallback } from 'react';
import { Search as SearchIcon } from 'lucide-react';
import BlogSearch from './BlogSearch';
import BlogPostCard from './BlogPostCard';
import { BlogPostListSkeleton } from './BlogPostSkeleton';
import { getAllBlogPosts as getAllBlogPostsStorage } from '@/lib/blog-storage';
import type { BlogPost } from '@/data/blog-posts';

/**
 * BlogPostList Component
 * 
 * Displays a list of blog posts with preview cards.
 * Includes search and filter functionality.
 * 
 * @returns List of blog post cards
 */
const BlogPostList = memo(() => {
  const [blogPosts, setBlogPosts] = useState<Omit<BlogPost, 'content'>[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Omit<BlogPost, 'content'>[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllBlogPostsStorage().then((posts) => {
      setBlogPosts(posts);
      setFilteredPosts(posts);
      setLoading(false);
    });
  }, []);

  // Memoize callbacks to prevent unnecessary re-renders
  const handleFilterChange = useCallback((filtered: Omit<BlogPost, 'content'>[]) => {
    setFilteredPosts(filtered);
  }, []);

  const handleSearchQueryChange = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  // Memoize animation variants
  const emptyStateVariants = useMemo(() => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  }), []);

  const resultsVariants = useMemo(() => ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  }), []);

  if (loading) {
    return <BlogPostListSkeleton />;
  }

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
      <BlogSearch 
        posts={blogPosts.map(post => ({
          ...post,
          date: post.date || new Date().toISOString(),
          readTime: post.readTime || '5 min',
        }))} 
        onFilterChange={handleFilterChange}
        onSearchQueryChange={handleSearchQueryChange}
      />

      <AnimatePresence mode="wait">
        {filteredPosts.length === 0 ? (
          <motion.div
            key="empty"
            initial={emptyStateVariants.initial}
            animate={emptyStateVariants.animate}
            exit={emptyStateVariants.exit}
            transition={{ duration: 0.3 }}
            className="text-center py-16"
          >
            <SearchIcon className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" aria-hidden="true" />
            <p className="text-lg font-medium text-foreground mb-2">Nenhum artigo encontrado</p>
            <p className="text-sm text-muted-foreground">
              Tente ajustar os filtros de busca ou categoria
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={resultsVariants.initial}
            animate={resultsVariants.animate}
            exit={resultsVariants.exit}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {filteredPosts.map((post, index) => (
              <BlogPostCard
                key={post.id}
                post={post}
                searchQuery={searchQuery}
                index={index}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

BlogPostList.displayName = 'BlogPostList';

export default BlogPostList;
