import { lazy, Suspense, memo } from 'react';
import HeroSection from '@/components/HeroSection';
import LoadingFallback from '@/components/LoadingFallback';
import ScrollToTop from '@/components/ScrollToTop';
import SkipToContent from '@/components/SkipToContent';
import Navigation from '@/components/Navigation';
import { useSEO } from '@/hooks/use-seo';

// Lazy load components below the fold
const LiterarySection = lazy(() => import('@/components/LiterarySection'));
const DiscographySection = lazy(() => import('@/components/DiscographySection'));
const BentoProjects = lazy(() => import('@/components/BentoProjects'));
const EducationSection = lazy(() => import('@/components/EducationSection'));
const SocialMediaSection = lazy(() => import('@/components/SocialMediaSection'));
const Footer = lazy(() => import('@/components/Footer'));
const FloatingDock = lazy(() => import('@/components/FloatingDock'));

const Index = memo(() => {
  // Use SEO hook for cleaner code
  useSEO({
    seo: {
      title: 'Jonh C. - Portfolio | Arquitetura Digital & Criação Artística',
      description: 'Portfolio de Jonh C. - Arquitetando fundações digitais robustas, narrando mundos imaginários e compondo a trilha sonora da inovação.',
      url: '/',
      type: 'website',
      keywords: 'portfolio, desenvolvedor, escritor, músico, infraestrutura TI, automação, n8n',
    },
  });

  return (
    <div className="min-h-screen bg-textured text-foreground">
      <Navigation />
      <SkipToContent />
      <main id="main-content">
      {/* Hero - O Manifesto - Loaded immediately */}
      <HeroSection />
      
      {/* Lazy loaded sections */}
      <Suspense fallback={<LoadingFallback variant="card" count={3} />}>
        {/* Obras Literárias */}
        <LiterarySection />
        
        {/* Discografia */}
        <DiscographySection />
        
        {/* Projetos Multidisciplinares */}
        <BentoProjects />
        
        {/* Educação & Mentoria */}
        <EducationSection />
        
        {/* Últimas Atualizações - Redes Sociais */}
        <SocialMediaSection />
        
        {/* Footer */}
        <Footer />
        
        {/* Floating Dock */}
        <FloatingDock />
      </Suspense>
      
      {/* Bottom padding for dock */}
      <div className="h-24" aria-hidden="true" />
      
      {/* Scroll to top button */}
      <ScrollToTop />
      </main>
    </div>
  );
});

Index.displayName = 'Index';

export default Index;
