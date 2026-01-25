/**
 * Blog Posts Data
 * 
 * Centralized blog posts data.
 * In production, this would come from a CMS or API.
 */

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  slug: string;
  tags?: string[];
  published?: boolean;
  scheduledDate?: string;
  // SEO fields
  seoMetaDescription?: string;
  seoKeywords?: string;
  seoOgImage?: string;
  seoTwitterCard?: 'summary' | 'summary_large_image';
}

/**
 * Blog posts list (for blog page)
 */
export const blogPostsList: Omit<BlogPost, 'content'>[] = [
  {
    id: '1',
    title: 'Arquitetando Soluções Escaláveis: Lições de Infraestrutura',
    excerpt: 'Reflexões sobre como construir sistemas que crescem com as necessidades do negócio, mantendo performance e confiabilidade.',
    date: '2026-01-20',
    readTime: '5 min',
    category: 'Tecnologia',
    slug: 'arquitetando-solucoes-escalaveis',
    tags: [],
  },
  {
    id: '2',
    title: 'O Processo Criativo: Da Ideia ao Código',
    excerpt: 'Como transformo ideias abstratas em soluções concretas, explorando o processo criativo no desenvolvimento de software.',
    date: '2026-01-15',
    readTime: '7 min',
    category: 'Criatividade',
    slug: 'processo-criativo-ideia-codigo',
    tags: [],
  },
  {
    id: '3',
    title: 'Automação Inteligente com n8n: Casos de Uso Reais',
    excerpt: 'Exemplos práticos de como a automação pode transformar processos empresariais, economizando tempo e recursos.',
    date: '2026-01-10',
    readTime: '6 min',
    category: 'Automação',
    slug: 'automacao-inteligente-n8n',
    tags: [],
  },
];

/**
 * Blog posts with full content (for individual post pages)
 */
export const blogPosts: Record<string, BlogPost> = {
  'arquitetando-solucoes-escalaveis': {
    id: '1',
    title: 'Arquitetando Soluções Escaláveis: Lições de Infraestrutura',
    excerpt: 'Reflexões sobre como construir sistemas que crescem com as necessidades do negócio, mantendo performance e confiabilidade.',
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
    tags: [],
  },
  'processo-criativo-ideia-codigo': {
    id: '2',
    title: 'O Processo Criativo: Da Ideia ao Código',
    excerpt: 'Como transformo ideias abstratas em soluções concretas, explorando o processo criativo no desenvolvimento de software.',
    content: `
      <p>Como transformo ideias abstratas em soluções concretas de software.</p>
      
      <h2>Inspiração</h2>
      <p>Todo projeto começa com uma ideia. Mas como transformar essa ideia em código funcional?</p>
    `,
    date: '2026-01-15',
    readTime: '7 min',
    category: 'Criatividade',
    slug: 'processo-criativo-ideia-codigo',
    tags: [],
  },
  'automacao-inteligente-n8n': {
    id: '3',
    title: 'Automação Inteligente com n8n: Casos de Uso Reais',
    excerpt: 'Exemplos práticos de como a automação pode transformar processos empresariais, economizando tempo e recursos.',
    content: `
      <p>Exemplos práticos de como a automação pode transformar processos empresariais.</p>
      
      <h2>Introdução ao n8n</h2>
      <p>n8n é uma ferramenta poderosa para automação de workflows.</p>
    `,
    date: '2026-01-10',
    readTime: '6 min',
    category: 'Automação',
    slug: 'automacao-inteligente-n8n',
    tags: [],
  },
};

/**
 * Get blog post by slug
 */
export const getBlogPostBySlug = (slug: string): BlogPost | null => {
  return blogPosts[slug] || null;
};

/**
 * Get all blog posts
 */
export const getAllBlogPosts = (): Omit<BlogPost, 'content'>[] => {
  return blogPostsList;
};
