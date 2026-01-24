# Guia de Integração - Blog e Redes Sociais

Este guia explica como integrar APIs reais para o blog e feeds de redes sociais.

## 📝 Blog

### Estrutura Atual

O blog está configurado com dados mock. Para usar dados reais:

1. **CMS Headless** (Recomendado):
   - Contentful
   - Sanity
   - Strapi
   - Ghost

2. **Markdown Files**:
   - Usar arquivos `.md` na pasta `src/content/blog/`
   - Parser como `remark` ou `markdown-to-jsx`

3. **API Backend**:
   - Criar API própria
   - Usar Firebase/Supabase

### Exemplo com Markdown

```typescript
// src/lib/blog.ts
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export const getBlogPosts = () => {
  const postsDirectory = path.join(process.cwd(), 'src/content/blog');
  const filenames = fs.readdirSync(postsDirectory);
  
  return filenames.map((filename) => {
    const filePath = path.join(postsDirectory, filename);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);
    
    return {
      slug: filename.replace('.md', ''),
      ...data,
      content,
    };
  });
};
```

---

## 🎥 YouTube

### API Integration

1. **Obter API Key**:
   - Acesse [Google Cloud Console](https://console.cloud.google.com/)
   - Crie projeto
   - Ative YouTube Data API v3
   - Crie credencial (API Key)

2. **Configurar Variável de Ambiente**:
   ```env
   VITE_YOUTUBE_API_KEY=your_api_key_here
   VITE_YOUTUBE_CHANNEL_ID=your_channel_id
   ```

3. **Implementar em `social-apis.ts`**:
   ```typescript
   export const fetchYouTubeVideos = async (channelId?: string, maxResults = 5) => {
     const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
     const CHANNEL_ID = channelId || import.meta.env.VITE_YOUTUBE_CHANNEL_ID;
     
     const response = await fetch(
       `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${CHANNEL_ID}&part=snippet&order=date&maxResults=${maxResults}&type=video`
     );
     
     const data = await response.json();
     
     return data.items.map((item: any) => ({
       id: item.id.videoId,
       title: item.snippet.title,
       description: item.snippet.description,
       thumbnail: item.snippet.thumbnails.medium.url,
       publishedAt: item.snippet.publishedAt,
       viewCount: '0', // Precisa de chamada adicional para views
       url: `https://youtube.com/watch?v=${item.id.videoId}`,
     }));
   };
   ```

### Limitações da API

- **Quota Gratuita:** 10,000 unidades/dia
- **Views:** Requer chamada adicional à API
- **Rate Limit:** 100 requisições/100 segundos

---

## 🐦 Twitter/X

### API Integration

1. **Obter Bearer Token**:
   - Acesse [Twitter Developer Portal](https://developer.twitter.com/)
   - Crie app
   - Obtenha Bearer Token

2. **Configurar Variável de Ambiente**:
   ```env
   VITE_TWITTER_BEARER_TOKEN=your_bearer_token
   VITE_TWITTER_USERNAME=your_username
   ```

3. **Implementar em `social-apis.ts`**:
   ```typescript
   export const fetchTwitterPosts = async (username?: string, count = 5) => {
     const BEARER_TOKEN = import.meta.env.VITE_TWITTER_BEARER_TOKEN;
     const USERNAME = username || import.meta.env.VITE_TWITTER_USERNAME;
     
     // Primeiro, obter user ID
     const userResponse = await fetch(
       `https://api.twitter.com/2/users/by/username/${USERNAME}`,
       { headers: { Authorization: `Bearer ${BEARER_TOKEN}` } }
     );
     const userData = await userResponse.json();
     const userId = userData.data.id;
     
     // Depois, obter tweets
     const tweetsResponse = await fetch(
       `https://api.twitter.com/2/users/${userId}/tweets?max_results=${count}&tweet.fields=created_at,public_metrics`,
       { headers: { Authorization: `Bearer ${BEARER_TOKEN}` } }
     );
     
     const tweetsData = await tweetsResponse.json();
     
     return tweetsData.data.map((tweet: any) => ({
       id: tweet.id,
       text: tweet.text,
       createdAt: tweet.created_at,
       likeCount: tweet.public_metrics?.like_count || 0,
       retweetCount: tweet.public_metrics?.retweet_count || 0,
       url: `https://twitter.com/${USERNAME}/status/${tweet.id}`,
     }));
   };
   ```

### Alternativa: RSS Feed

Se a API for muito complexa, use RSS:

```typescript
// Usar biblioteca como 'rss-parser'
import Parser from 'rss-parser';

const parser = new Parser();

export const fetchTwitterRSS = async (username: string) => {
  const feed = await parser.parseURL(`https://nitter.net/${username}/rss`);
  return feed.items.map((item) => ({
    title: item.title,
    content: item.contentSnippet,
    date: item.pubDate,
    url: item.link,
  }));
};
```

---

## 📸 Instagram

### API Integration

1. **Instagram Basic Display API**:
   - Acesse [Facebook Developers](https://developers.facebook.com/)
   - Crie app
   - Configure Instagram Basic Display
   - Obtenha Access Token

2. **Configurar Variável de Ambiente**:
   ```env
   VITE_INSTAGRAM_ACCESS_TOKEN=your_access_token
   ```

3. **Implementar em `social-apis.ts`**:
   ```typescript
   export const fetchInstagramPosts = async (count = 5) => {
     const ACCESS_TOKEN = import.meta.env.VITE_INSTAGRAM_ACCESS_TOKEN;
     
     const response = await fetch(
       `https://graph.instagram.com/me/media?fields=id,caption,media_url,timestamp,like_count&access_token=${ACCESS_TOKEN}&limit=${count}`
     );
     
     const data = await response.json();
     
     return data.data.map((post: any) => ({
       id: post.id,
       caption: post.caption || '',
       mediaUrl: post.media_url,
       timestamp: post.timestamp,
       likeCount: post.like_count || 0,
       url: `https://instagram.com/p/${post.id}`,
     }));
   };
   ```

### Alternativa: Scraping (Não Recomendado)

⚠️ **Aviso:** Scraping pode violar termos de serviço. Use APIs oficiais.

---

## 🎵 TikTok

### API Integration

TikTok não tem API pública oficial fácil. Opções:

1. **TikTok for Developers** (Beta):
   - Acesso limitado
   - Requer aprovação

2. **Alternativa: Embed Widget**:
   ```typescript
   // Usar TikTok oEmbed API
   export const fetchTikTokPost = async (videoUrl: string) => {
     const response = await fetch(
       `https://www.tiktok.com/oembed?url=${encodeURIComponent(videoUrl)}`
     );
     const data = await response.json();
     return data;
   };
   ```

---

## 🔧 Configuração Completa

### 1. Criar arquivo `.env.local`

```env
# YouTube
VITE_YOUTUBE_API_KEY=your_youtube_api_key
VITE_YOUTUBE_CHANNEL_ID=your_channel_id

# Twitter
VITE_TWITTER_BEARER_TOKEN=your_bearer_token
VITE_TWITTER_USERNAME=your_username

# Instagram
VITE_INSTAGRAM_ACCESS_TOKEN=your_access_token
```

### 2. Atualizar `vite.config.ts`

```typescript
export default defineConfig({
  // ...
  define: {
    'import.meta.env.VITE_YOUTUBE_API_KEY': JSON.stringify(process.env.VITE_YOUTUBE_API_KEY),
  },
});
```

### 3. Implementar Error Handling

```typescript
export const fetchYouTubeVideos = async () => {
  try {
    const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;
    if (!API_KEY) {
      console.warn('YouTube API key not configured');
      return []; // Retornar mock data ou vazio
    }
    // ... implementação
  } catch (error) {
    console.error('Error fetching YouTube videos:', error);
    return []; // Fallback para mock data
  }
};
```

---

## 📊 Cache Strategy

O projeto já usa React Query com cache de 5 minutos. Para atualizar:

```typescript
// Em social-apis.ts, os dados são cacheados por 5 minutos
// Para forçar refresh:
queryClient.invalidateQueries({ queryKey: ['socialPosts'] });
```

---

## 🚀 Deploy

### Variáveis de Ambiente

Configure as variáveis de ambiente na plataforma de deploy:

**Vercel:**
- Settings → Environment Variables

**Netlify:**
- Site settings → Environment variables

**GitHub Pages:**
- Usar GitHub Secrets (para Actions)

---

## ✅ Checklist de Integração

- [ ] Obter API keys/tokens
- [ ] Configurar variáveis de ambiente
- [ ] Implementar funções de fetch reais
- [ ] Testar em desenvolvimento
- [ ] Configurar variáveis no deploy
- [ ] Testar em produção
- [ ] Monitorar quotas/rate limits

---

**Última Atualização:** 24/01/2026
