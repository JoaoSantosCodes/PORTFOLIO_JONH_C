import { motion } from 'framer-motion';
import { memo, useMemo } from 'react';
import { Youtube, Twitter, Instagram, ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchAllSocialPosts } from '@/lib/social-apis';
import { useSiteConfig } from '@/hooks/use-site-config';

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
  const maxItems = socialSection?.maxItems ?? 3;
  const enabled = socialSection?.enabled ?? true;

  const { data: socialData, isLoading } = useQuery({
    queryKey: ['socialPosts'],
    queryFn: fetchAllSocialPosts,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });

  // Transformar dados da API em formato unificado e pegar apenas os 3 mais recentes
  const posts: SocialPost[] = useMemo(() => {
    const allPosts: SocialPost[] = [];
    
    if (socialData) {
      // YouTube videos
      socialData.youtube?.slice(0, 1).forEach((video) => {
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

      // Twitter posts
      socialData.twitter?.slice(0, 1).forEach((post) => {
        allPosts.push({
          id: `tw-${post.id}`,
          platform: 'twitter',
          title: post.text,
          url: post.url,
          date: post.createdAt,
          likes: post.likeCount.toString(),
        });
      });

      // Instagram posts
      socialData.instagram?.slice(0, 1).forEach((post) => {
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

    // Ordenar por data (mais recente primeiro) e pegar os 3 mais recentes
    return allPosts
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 3);
  }, [socialData]);
  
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
        ) : (
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {posts.map((post, index) => (
              <motion.a
                key={post.id}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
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
          </div>
        )}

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
