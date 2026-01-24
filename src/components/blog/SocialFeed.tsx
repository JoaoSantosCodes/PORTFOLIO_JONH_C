import { motion } from 'framer-motion';
import { memo, useMemo } from 'react';
import { Youtube, Twitter, Instagram, ExternalLink } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { fetchAllSocialPosts } from '@/lib/social-apis';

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
 * SocialFeed Component
 * 
 * Displays latest posts from various social media platforms.
 * 
 * @returns Social media feed sidebar
 */
const SocialFeed = memo(() => {
  const { data: socialData, isLoading } = useQuery({
    queryKey: ['socialPosts'],
    queryFn: fetchAllSocialPosts,
    staleTime: 5 * 60 * 1000, // 5 minutos
  });

  // Transformar dados da API em formato unificado e memoizar
  const posts: SocialPost[] = useMemo(() => {
    const allPosts: SocialPost[] = [];
    
    if (socialData) {
      // YouTube videos
      socialData.youtube?.forEach((video) => {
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
      socialData.twitter?.forEach((post) => {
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
      socialData.instagram?.forEach((post) => {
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

    // Ordenar por data (mais recente primeiro)
    return allPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [socialData]);
  
  const loading = isLoading;

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'youtube':
        return <Youtube size={18} className="text-red-500" />;
      case 'twitter':
        return <Twitter size={18} className="text-blue-400" />;
      case 'instagram':
        return <Instagram size={18} className="text-pink-500" />;
      default:
        return <ExternalLink size={18} />;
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

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="section-divider mb-8"
      >
        <span>Redes Sociais</span>
      </motion.div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="premium-card p-4 animate-pulse">
              <div className="h-4 bg-secondary rounded w-3/4 mb-2" />
              <div className="h-3 bg-secondary rounded w-full mb-2" />
              <div className="h-3 bg-secondary rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post, index) => (
            <motion.a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="premium-card p-4 group hover:border-primary/30 transition-all duration-300 block"
              aria-label={`Ver post no ${getPlatformName(post.platform)}`}
            >
              <div className="flex items-start gap-3 mb-3">
                {getPlatformIcon(post.platform)}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono text-primary">
                      {getPlatformName(post.platform)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(post.date).toLocaleDateString('pt-BR', {
                        day: 'numeric',
                        month: 'short',
                      })}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-foreground/90 mb-3 line-clamp-3 group-hover:text-foreground transition-colors">
                {post.title}
              </p>

              {post.thumbnail && (
                <div className="mb-3 rounded-lg overflow-hidden bg-secondary">
                  <img
                    src={post.thumbnail}
                    alt=""
                    className="w-full h-32 object-cover"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                {post.views && (
                  <span>{post.views} visualizações</span>
                )}
                {post.likes && (
                  <span>{post.likes} curtidas</span>
                )}
              </div>
            </motion.a>
          ))}
        </div>
      )}

      {/* Links para redes sociais */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="premium-card p-6"
      >
        <h3 className="font-serif text-lg text-gold-gradient mb-4">
          Siga nas Redes
        </h3>
        <div className="space-y-3">
          {[
            { platform: 'youtube', url: 'https://youtube.com', icon: Youtube, color: 'text-red-500' },
            { platform: 'twitter', url: 'https://twitter.com', icon: Twitter, color: 'text-blue-400' },
            { platform: 'instagram', url: 'https://instagram.com', icon: Instagram, color: 'text-pink-500' },
          ].map(({ platform, url, icon: Icon, color }) => (
            <a
              key={platform}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/30 hover:bg-primary/5 transition-all group"
              aria-label={`Seguir no ${platform}`}
            >
              <Icon size={20} className={color} />
              <span className="text-sm font-medium group-hover:text-primary transition-colors">
                {platform.charAt(0).toUpperCase() + platform.slice(1)}
              </span>
              <ExternalLink size={14} className="ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          ))}
        </div>
      </motion.div>
    </div>
  );
});

SocialFeed.displayName = 'SocialFeed';

export default SocialFeed;
