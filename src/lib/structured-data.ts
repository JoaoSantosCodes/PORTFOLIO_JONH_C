/**
 * Structured Data (JSON-LD) for SEO
 * 
 * Provides structured data markup for better search engine understanding.
 */

/**
 * Generate Person schema for portfolio
 */
export const getPersonSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Jonh C.',
  jobTitle: 'Desenvolvedor, Escritor e Músico',
  description: 'Arquitetando fundações digitais robustas, narrando mundos imaginários e compondo a trilha sonora da inovação.',
  url: window.location.origin,
  sameAs: [
    'https://linkedin.com',
    'https://github.com',
    'https://youtube.com',
  ],
  knowsAbout: [
    'Desenvolvimento de Software',
    'Infraestrutura de TI',
    'Automação',
    'Escrita Criativa',
    'Composição Musical',
  ],
});

/**
 * Generate WebSite schema
 */
export const getWebSiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Portfolio Jonh C.',
  description: 'Portfolio profissional de Jonh C. - Arquitetura Digital & Criação Artística',
  url: window.location.origin,
  author: {
    '@type': 'Person',
    name: 'Jonh C.',
  },
});

/**
 * Generate CreativeWork schema for book
 */
export const getBookSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Book',
  name: 'O Relojoeiro e o Menino de Papel',
  author: {
    '@type': 'Person',
    name: 'Jonh C.',
  },
  genre: 'Romance',
  description: 'Uma narrativa envolvente que entrelaça o tempo, a memória e os mecanismos invisíveis que movem nossas vidas.',
});

/**
 * Inject structured data into page
 */
export const injectStructuredData = () => {
  if (typeof window === 'undefined') return;

  const schemas = [
    getPersonSchema(),
    getWebSiteSchema(),
    getBookSchema(),
  ];

  schemas.forEach((schema) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
  });
};
