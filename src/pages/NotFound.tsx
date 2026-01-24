import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { track404 } from "@/lib/analytics";
import { setPageSEO } from "@/lib/seo";

/**
 * NotFound Component
 * 
 * 404 error page displayed when a route is not found.
 * Tracks 404 errors for analytics.
 * 
 * @returns 404 error page with navigation back to home
 */
const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    // Log apenas em desenvolvimento
    if (import.meta.env.DEV) {
      console.warn("404 Error: User attempted to access non-existent route:", location.pathname);
    }
    // Track 404 error
    track404(location.pathname);
    
    // Update SEO
    setPageSEO({
      title: '404 - Página não encontrada | Jonh C.',
      description: 'A página que você está procurando não existe.',
      url: location.pathname,
      type: 'website',
    });
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center px-6">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Página não encontrada</p>
        <p className="mb-6 text-sm text-muted-foreground">
          A página que você está procurando não existe.
        </p>
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          aria-label="Voltar para a página inicial"
        >
          Voltar para o Início
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
