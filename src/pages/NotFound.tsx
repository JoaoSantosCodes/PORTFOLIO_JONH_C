import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="flex min-h-screen items-center justify-center bg-textured px-6 py-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="text-center max-w-md w-full"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
          className="mb-6"
        >
          <h1 className="text-8xl md:text-9xl font-serif font-bold text-gold-gradient mb-4">
            404
          </h1>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="h-1 bg-gradient-to-r from-primary via-gold-light to-primary mx-auto max-w-xs rounded-full"
          />
        </motion.div>
        
        <h2 className="mb-4 text-2xl md:text-3xl font-serif font-semibold text-foreground">
          Página não encontrada
        </h2>
        <p className="mb-8 text-muted-foreground leading-relaxed">
          A página que você está procurando não existe ou foi movida.
        </p>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button asChild className="inline-flex items-center gap-2">
            <Link to="/" aria-label="Voltar para a página inicial">
              <Home className="w-4 h-4" aria-hidden="true" />
              Voltar ao Início
            </Link>
          </Button>
          <Button
            variant="outline"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2"
            aria-label="Voltar para a página anterior"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Voltar
          </Button>
          <Button
            variant="ghost"
            asChild
            className="inline-flex items-center gap-2"
          >
            <Link to="/blog" aria-label="Ir para o blog">
              <Search className="w-4 h-4" aria-hidden="true" />
              Ver Blog
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default NotFound;
