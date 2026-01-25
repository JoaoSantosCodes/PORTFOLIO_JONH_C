/**
 * Supabase Site Config
 *
 * Site-wide content: hero, footer, featured book, discography, projects, courses, social section.
 * Table: site_config (key TEXT UNIQUE, value JSONB)
 */

import { getSupabaseClient, isSupabaseAvailable } from './client';
import { logError } from '@/lib/logger';

export type SiteConfigKey =
  | 'hero'
  | 'footer'
  | 'featured_book'
  | 'discography'
  | 'projects'
  | 'courses'
  | 'social_section';

export interface HeroConfig {
  badge?: string;
  name?: string;
  line1?: string;
  line2?: string;
  tagline?: string;
  ctaText?: string;
}

export interface FooterConfig {
  brandName?: string;
  tagline?: string;
  showYear?: boolean;
  copyrightText?: string;
}

export interface FeaturedBookConfig {
  /** Título da seção na home (ex.: "Obras Literárias"). */
  sectionTitle?: string;
  title?: string;
  description?: string;
  /** Texto complementar (segundo parágrafo) na seção Obras Literárias. Se vazio, usa o texto padrão. */
  description2?: string;
  amazonUrl?: string;
  availableFormats?: string[];
  coverImage?: string;
}

export interface TrackConfig {
  title: string;
  duration: string;
  spotifyUrl?: string;
  soundcloudUrl?: string;
}

export interface AlbumConfig {
  title: string;
  year: string;
  tracks: TrackConfig[];
  coverImage?: string;
}

export interface DiscographyConfig {
  albums: AlbumConfig[];
}

export interface ProjectItemConfig {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  link?: string;
  linkLabel?: string;
  icon?: string;
  tags?: string[];
  accentColor?: string;
}

export interface ProjectsConfig {
  items: ProjectItemConfig[];
}

export interface CourseItemConfig {
  title: string;
  rating: number;
  students: string;
  link: string;
}

export interface CoursesConfig {
  items: CourseItemConfig[];
}

export interface SocialSectionConfig {
  enabled?: boolean;
  maxItems?: number;
  sectionTitle?: string;
}

export type SiteConfigValue =
  | HeroConfig
  | FooterConfig
  | FeaturedBookConfig
  | DiscographyConfig
  | ProjectsConfig
  | CoursesConfig
  | SocialSectionConfig;

const DEFAULT_HERO: HeroConfig = {
  badge: 'Portfolio',
  name: 'Jonh C.',
  line1: 'Arquitetando fundações digitais robustas',
  line2: 'narrando mundos imaginários e compondo a trilha sonora da inovação.',
  tagline: 'Onde a precisão da infraestrutura de TI encontra a alma da criação artística.',
  ctaText: 'Explorar',
};

const DEFAULT_FOOTER: FooterConfig = {
  brandName: 'Jonh C.',
  tagline: 'Arquitetando o futuro, uma linha de código e uma nota musical por vez.',
  showYear: true,
  copyrightText: 'Todos os direitos reservados',
};

/** Default values for each key (used when DB has no row or as fallback) */
export const defaultSiteConfig: Record<SiteConfigKey, SiteConfigValue> = {
  hero: DEFAULT_HERO,
  footer: DEFAULT_FOOTER,
  featured_book: {},
  discography: { albums: [] },
  projects: { items: [] },
  courses: { items: [] },
  social_section: { enabled: true, maxItems: 3, sectionTitle: 'Últimas Atualizações' },
};

/**
 * Fetch one config by key
 */
export async function getSiteConfig<K extends SiteConfigKey>(
  key: K
): Promise<(typeof defaultSiteConfig)[K]> {
  const supabase = getSupabaseClient();
  if (!isSupabaseAvailable() || !supabase) {
    return defaultSiteConfig[key] as (typeof defaultSiteConfig)[K];
  }

  try {
    const { data, error } = await supabase
      .from('site_config')
      .select('value')
      .eq('key', key)
      .maybeSingle();

    if (error) {
      logError(error, { context: 'getSiteConfig', key });
      return defaultSiteConfig[key] as (typeof defaultSiteConfig)[K];
    }

    if (!data?.value || typeof data.value !== 'object') {
      return defaultSiteConfig[key] as (typeof defaultSiteConfig)[K];
    }

    return { ...defaultSiteConfig[key], ...data.value } as (typeof defaultSiteConfig)[K];
  } catch (e) {
    logError(e as Error, { context: 'getSiteConfig', key });
    return defaultSiteConfig[key] as (typeof defaultSiteConfig)[K];
  }
}

/**
 * Save one config by key (requires Supabase Auth session for RLS)
 */
export async function setSiteConfig<K extends SiteConfigKey>(
  key: K,
  value: (typeof defaultSiteConfig)[K]
): Promise<{ success: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!isSupabaseAvailable() || !supabase) {
    return { success: false, error: 'Supabase não configurado' };
  }

  try {
    const { error } = await supabase
      .from('site_config')
      .upsert({ key, value: value as object, updated_at: new Date().toISOString() }, { onConflict: 'key' });

    if (error) {
      logError(error, { context: 'setSiteConfig', key });
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (e) {
    logError(e as Error, { context: 'setSiteConfig', key });
    return { success: false, error: (e as Error).message };
  }
}

/**
 * Fetch all config keys at once (for admin page)
 */
export async function getAllSiteConfig(): Promise<Partial<Record<SiteConfigKey, SiteConfigValue>>> {
  const supabase = getSupabaseClient();
  if (!isSupabaseAvailable() || !supabase) {
    return defaultSiteConfig as Partial<Record<SiteConfigKey, SiteConfigValue>>;
  }

  try {
    const { data, error } = await supabase.from('site_config').select('key, value');

    if (error) {
      logError(error, { context: 'getAllSiteConfig' });
      return defaultSiteConfig as Partial<Record<SiteConfigKey, SiteConfigValue>>;
    }

    const out: Partial<Record<SiteConfigKey, SiteConfigValue>> = { ...defaultSiteConfig };
    for (const row of data || []) {
      const k = row.key as SiteConfigKey;
      if (defaultSiteConfig[k] !== undefined && row.value && typeof row.value === 'object') {
        (out as Record<SiteConfigKey, SiteConfigValue>)[k] = {
          ...defaultSiteConfig[k],
          ...row.value,
        } as (typeof defaultSiteConfig)[SiteConfigKey];
      }
    }
    return out;
  } catch (e) {
    logError(e as Error, { context: 'getAllSiteConfig' });
    return defaultSiteConfig as Partial<Record<SiteConfigKey, SiteConfigValue>>;
  }
}
