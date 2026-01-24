import { lazy, Suspense } from 'react';
import HeroSection from '@/components/HeroSection';
import LoadingFallback from '@/components/LoadingFallback';

// Lazy load components below the fold
const LiterarySection = lazy(() => import('@/components/LiterarySection'));
const DiscographySection = lazy(() => import('@/components/DiscographySection'));
const BentoProjects = lazy(() => import('@/components/BentoProjects'));
const EducationSection = lazy(() => import('@/components/EducationSection'));
const Footer = lazy(() => import('@/components/Footer'));
const FloatingDock = lazy(() => import('@/components/FloatingDock'));

const Index = () => {
  return (
    <div className="min-h-screen bg-textured text-foreground">
      {/* Hero - O Manifesto - Loaded immediately */}
      <HeroSection />
      
      {/* Lazy loaded sections */}
      <Suspense fallback={<LoadingFallback />}>
        {/* Obras Literárias */}
        <LiterarySection />
        
        {/* Discografia */}
        <DiscographySection />
        
        {/* Projetos Multidisciplinares */}
        <BentoProjects />
        
        {/* Educação & Mentoria */}
        <EducationSection />
        
        {/* Footer */}
        <Footer />
        
        {/* Floating Dock */}
        <FloatingDock />
      </Suspense>
      
      {/* Bottom padding for dock */}
      <div className="h-24" aria-hidden="true" />
    </div>
  );
};

export default Index;
