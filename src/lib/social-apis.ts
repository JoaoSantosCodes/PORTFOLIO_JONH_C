/**
 * Social Media APIs Integration
 * 
 * Utility functions to fetch data from social media platforms.
 * Currently uses mock data, but prepared for real API integration.
 */

import { logger } from '@/lib/logger';

/**
 * YouTube video interface
 */
export interface YouTubeVideo {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  viewCount: string;
  url: string;
}

/**
 * Twitter post interface
 */
export interface TwitterPost {
  id: string;
  text: string;
  createdAt: string;
  likeCount: number;
  retweetCount: number;
  url: string;
}

/**
 * Instagram post interface
 */
export interface InstagramPost {
  id: string;
  caption: string;
  mediaUrl: string;
  timestamp: string;
  likeCount: number;
  url: string;
}

/**
 * Fetch latest YouTube videos
 * 
 * @param channelId - YouTube channel ID
 * @param maxResults - Maximum number of videos to fetch (default: 5)
 * @returns Promise with array of YouTube videos
 * 
 * @example
 * ```typescript
 * // Real API integration example:
 * const videos = await fetchYouTubeVideos('UC_CHANNEL_ID', 5);
 * ```
 */
export const fetchYouTubeVideos = async (
  channelId?: string,
  maxResults = 5
): Promise<YouTubeVideo[]> => {
  // TODO: Implement real YouTube Data API v3 integration
  // Example:
  // const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
  // const response = await fetch(
  //   `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${channelId}&part=snippet&order=date&maxResults=${maxResults}`
  // );
  // const data = await response.json();
  // return data.items.map(...);

  // Mock data for now (at least 3 por rede para carrossel “9 em redes diferentes”)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: '1', title: 'Automação com n8n - Tutorial Completo', description: 'Aprenda a criar automações poderosas com n8n', thumbnail: '/placeholder.svg', publishedAt: '2026-01-22', viewCount: '1.2k', url: 'https://youtube.com/watch?v=example1' },
        { id: '2', title: 'Infraestrutura de TI - Fundamentos', description: 'Conceitos essenciais de infraestrutura', thumbnail: '/placeholder.svg', publishedAt: '2026-01-15', viewCount: '890', url: 'https://youtube.com/watch?v=example2' },
        { id: '3', title: 'Gestão de Sistemas - DevOps na prática', description: 'CI/CD e ambientes', thumbnail: '/placeholder.svg', publishedAt: '2026-01-10', viewCount: '560', url: 'https://youtube.com/watch?v=example3' },
      ]);
    }, 300);
  });
};

/**
 * Fetch latest Twitter posts
 * 
 * @param username - Twitter username
 * @param count - Number of posts to fetch (default: 5)
 * @returns Promise with array of Twitter posts
 * 
 * @example
 * ```typescript
 * // Real API integration example (Twitter API v2):
 * const posts = await fetchTwitterPosts('username', 5);
 * ```
 */
export const fetchTwitterPosts = async (
  username?: string,
  count = 5
): Promise<TwitterPost[]> => {
  // TODO: Implement real Twitter API v2 integration
  // Example:
  // const BEARER_TOKEN = import.meta.env.VITE_TWITTER_BEARER_TOKEN;
  // const response = await fetch(
  //   `https://api.twitter.com/2/tweets/search/recent?query=from:${username}&max_results=${count}`,
  //   { headers: { Authorization: `Bearer ${BEARER_TOKEN}` } }
  // );
  // const data = await response.json();
  // return data.data.map(...);

  // Mock data for now (pelo menos 3 por rede)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: '1', text: 'Acabei de publicar um novo artigo sobre arquitetura de sistemas escaláveis. Confira no blog!', createdAt: '2026-01-20', likeCount: 45, retweetCount: 12, url: 'https://twitter.com/status/example1' },
        { id: '2', text: 'Novo projeto em desenvolvimento - preview em breve! 🚀', createdAt: '2026-01-18', likeCount: 32, retweetCount: 8, url: 'https://twitter.com/status/example2' },
        { id: '3', text: 'Dica: use n8n para orquestrar seus pipelines sem código.', createdAt: '2026-01-14', likeCount: 28, retweetCount: 5, url: 'https://twitter.com/status/example3' },
      ]);
    }, 300);
  });
};

/**
 * Fetch latest Instagram posts
 * 
 * @param username - Instagram username
 * @param count - Number of posts to fetch (default: 5)
 * @returns Promise with array of Instagram posts
 * 
 * @example
 * ```typescript
 * // Real API integration example (Instagram Basic Display API):
 * const posts = await fetchInstagramPosts('username', 5);
 * ```
 */
export const fetchInstagramPosts = async (
  username?: string,
  count = 5
): Promise<InstagramPost[]> => {
  // TODO: Implement real Instagram Basic Display API integration
  // Example:
  // const ACCESS_TOKEN = import.meta.env.VITE_INSTAGRAM_ACCESS_TOKEN;
  // const response = await fetch(
  //   `https://graph.instagram.com/me/media?fields=id,caption,media_url,timestamp,like_count&access_token=${ACCESS_TOKEN}&limit=${count}`
  // );
  // const data = await response.json();
  // return data.data.map(...);

  // Mock data for now (pelo menos 3 por rede)
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: '1', caption: 'Preview do novo projeto em desenvolvimento', mediaUrl: '/placeholder.svg', timestamp: '2026-01-18', likeCount: 120, url: 'https://instagram.com/p/example1' },
        { id: '2', caption: 'Workspace setup para desenvolvimento', mediaUrl: '/placeholder.svg', timestamp: '2026-01-15', likeCount: 89, url: 'https://instagram.com/p/example2' },
        { id: '3', caption: 'Lançamento do curso de automação com n8n', mediaUrl: '/placeholder.svg', timestamp: '2026-01-12', likeCount: 210, url: 'https://instagram.com/p/example3' },
      ]);
    }, 300);
  });
};

/**
 * Fetch all social media posts
 * 
 * @returns Promise with all social media posts combined
 */
export const fetchAllSocialPosts = async () => {
  try {
    const [youtubeVideos, twitterPosts, instagramPosts] = await Promise.all([
      fetchYouTubeVideos(),
      fetchTwitterPosts(),
      fetchInstagramPosts(),
    ]);

    return {
      youtube: youtubeVideos,
      twitter: twitterPosts,
      instagram: instagramPosts,
    };
  } catch (error) {
    logger.error('Error fetching social posts:', error);
    // Retornar dados vazios em caso de erro
    return {
      youtube: [],
      twitter: [],
      instagram: [],
    };
  }
};
