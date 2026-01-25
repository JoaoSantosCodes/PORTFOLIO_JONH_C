import { useQuery } from '@tanstack/react-query';
import { getAllSiteConfig, defaultSiteConfig } from '@/lib/supabase/site-config';
import type { HeroConfig, FooterConfig, FeaturedBookConfig, DiscographyConfig, ProjectsConfig, CoursesConfig, SocialSectionConfig } from '@/lib/supabase/site-config';

/**
 * Returns site-wide config from Supabase with defaults as fallback.
 * Shared queryKey so all consumers use the same cache.
 */
export function useSiteConfig() {
  const { data, isLoading } = useQuery({
    queryKey: ['siteConfig'],
    queryFn: getAllSiteConfig,
    staleTime: 5 * 60 * 1000,
  });

  const hero = (data?.hero ?? defaultSiteConfig.hero) as HeroConfig;
  const footer = (data?.footer ?? defaultSiteConfig.footer) as FooterConfig;
  const featuredBook = (data?.featured_book ?? defaultSiteConfig.featured_book) as FeaturedBookConfig;
  const discography = (data?.discography ?? defaultSiteConfig.discography) as DiscographyConfig;
  const projects = (data?.projects ?? defaultSiteConfig.projects) as ProjectsConfig;
  const courses = (data?.courses ?? defaultSiteConfig.courses) as CoursesConfig;
  const socialSection = (data?.social_section ?? defaultSiteConfig.social_section) as SocialSectionConfig;

  return {
    hero,
    footer,
    featuredBook,
    discography,
    projects,
    courses,
    socialSection,
    isLoading,
    raw: data,
  };
}
