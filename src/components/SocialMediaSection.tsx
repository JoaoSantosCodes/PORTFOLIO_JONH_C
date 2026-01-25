import { motion } from 'framer-motion';
import { memo, useMemo, useState } from 'react';
import { Youtube, Twitter, Instagram, ExternalLink, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchAllSocialPosts } from '@/lib/social-apis';
import { useSiteConfig } from '@/hooks/use-site-config';

const PAGE_SIZE = 3;

/**
 * Social media post interface
 */
interface SocialPost {
  id: string;
  platform: 'youtube' | 'twitter' | 'instagram' | 'tiktok';
  title: string;
  url: string;
  thumbnail?: string;
  date: string;
  views?: string;
  likes?: string;
}

/**
 * SocialMediaSection Component
 * 
 * Displays latest posts from social media platforms on the main page.
 * 
 * @returns Social media section with latest posts
 */
const SocialMediaSection = memo(() => {
  const { socialSection } = useSiteConfig();
  const sectionTitle = socialSection?.sectionTitle ?? 'Últimas Atualizações';
  const maxItems = Math.min(12, Math.max(1, socialSection?.maxItems ?? 9));
  const enabled = socialSection?.enabled ?? true;

  const { data: socialData, isLoading } = useQuery({
    queryKey: ['socialPosts'],
    queryFn: fetchAllSocialPosts,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });

  // Até 3 por rede para misturar redes diferentes, depois ordenar por data e limitar a maxItems
  const posts: SocialPost[] = useMemo(() => {
    const allPosts: SocialPost[] = [];
    const perPlatform = Math.max(1, Math.ceil(maxItems / 3));

    if (socialData) {
      socialData.youtube?.slice(0, perPlatform).forEach((video) => {
        allPosts.push({
          id: `yt-${video.id}`,
          platform: 'youtube',
          title: video.title,
          url: video.url,
          thumbnail: video.thumbnail,
          date: video.publishedAt,
          views: video.viewCount,
        });
      });
      socialData.twitter?.slice(0, perPlatform).forEach((post) => {
        allPosts.push({
          id: `tw-${post.id}`,
          platform: 'twitter',
          title: post.text,
          url: post.url,
          date: post.createdAt,
          likes: post.likeCount.toString(),
        });
      });
      socialData.instagram?.slice(0, perPlatform).forEach((post) => {
        allPosts.push({
          id: `ig-${post.id}`,
          platform: 'instagram',
          title: post.caption,
          url: post.url,
          thumbnail: post.mediaUrl,
          date: post.timestamp,
          likes: post.likeCount.toString(),
        });
      });
    }

    return allPosts
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, maxItems);
  }, [socialData, maxItems]);

  const totalPages = Math.max(1, Math.ceil(posts.length / PAGE_SIZE));
  const [page, setPage] = useState(0);
  const safePage = Math.min(page, totalPages - 1);
  const visiblePosts = posts.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);
  const canPrev = totalPages > 1 && safePage > 0;
  const canNext = totalPages > 1 && safePage < totalPages - 1;

  const loading = isLoading;

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'youtube':
        return <Youtube size={20} className="text-red-500" />;
      case 'twitter':
        return <Twitter size={20} className="text-blue-400" />;
      case 'instagram':
        return <Instagram size={20} className="text-pink-500" />;
      default:
        return <ExternalLink size={20} />;
    }
  };

  const getPlatformName = (platform: string) => {
    switch (platform) {
      case 'youtube':
        return 'YouTube';
      case 'twitter':
        return 'Twitter';
      case 'instagram':
        return 'Instagram';
      case 'tiktok':
        return 'TikTok';
      default:
        return platform;
    }
  };

  if (!enabled) return null;

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="section-divider mb-16"
        >
          <span>{sectionTitle}</span>
        </motion.div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="premium-card p-6 animate-pulse">
                <div className="h-4 bg-secondary rounded w-3/4 mb-4" />
                <div className="h-32 bg-secondary rounded mb-4" />
                <div className="h-3 bg-secondary rounded w-full mb-2" />
                <div className="h-3 bg-secondary rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : posts.length > 0 ? (
          <div className="mb-8">
            <div className="relative flex items-center gap-2 md:gap-4">
              {posts.length > PAGE_SIZE && (
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={!canPrev}
                  className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border border-border bg-background hover:bg-muted hover:border-primary/40 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-foreground transition-colors"
                  aria-label="Publicações anteriores"
                >
                  <ChevronLeft size={24} aria-hidden />
                </button>
              )}

              <div className="flex-1 min-w-0 overflow-hidden">
                <motion.div
                  key={safePage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                  {visiblePosts.map((post, index) => (
                    <motion.a
                      key={post.id}
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.08 }}
                      className="premium-card p-6 group hover:border-primary/30 transition-all duration-300 block"
                      aria-label={`Ver ${getPlatformName(post.platform)}: ${post.title}`}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        {getPlatformIcon(post.platform)}
                        <span className="text-sm font-mono text-primary">
                          {getPlatformName(post.platform)}
                        </span>
                        <span className="ml-auto text-xs text-muted-foreground">
                          {new Date(post.date).toLocaleDateString('pt-BR', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </span>
                      </div>

                      {post.thumbnail && (
                        <div className="mb-4 rounded-lg overflow-hidden bg-secondary">
                          <img
                            src={post.thumbnail}
                            alt=""
                            className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                        </div>
                      )}

                      <h3 className="font-medium text-lg mb-2 group-hover:text-gold-light transition-colors line-clamp-2">
                        {post.title}
                      </h3>

                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-4">
                          {post.views && <span>{post.views} views</span>}
                          {post.likes && <span>{post.likes} likes</span>}
                        </div>
                        <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </motion.a>
                  ))}
                </motion.div>
              </div>

              {posts.length > PAGE_SIZE && (
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                  disabled={!canNext}
                  className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border border-border bg-background hover:bg-muted hover:border-primary/40 disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center text-foreground transition-colors"
                  aria-label="Próximas publicações"
                >
                  <ChevronRight size={24} aria-hidden />
                </button>
              )}
            </div>

            {totalPages > 1 && (
              <p className="mt-6 text-center text-sm text-muted-foreground">
                {safePage + 1} de {totalPages}
              </p>
            )}
          </div>
        ) : null}

        {/* Link para blog completo */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors group"
            aria-label="Ver blog completo"
          >
            <span>Ver Blog Completo</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
});

SocialMediaSection.displayName = 'SocialMediaSection';

export default SocialMediaSection;
