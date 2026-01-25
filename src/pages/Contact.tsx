import { memo, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';
import Navigation from '@/components/Navigation';
import SkipToContent from '@/components/SkipToContent';
import ScrollToTop from '@/components/ScrollToTop';
import ContactForm from '@/components/ContactForm';
import { useSEO } from '@/hooks/use-seo';
import { Card, CardContent } from '@/components/ui/card';
import LoadingFallback from '@/components/LoadingFallback';

const Footer = lazy(() => import('@/components/Footer'));

/**
 * Contact Page
 * 
 * Page with contact form and contact information.
 */
const Contact = memo(() => {
  useSEO({
    seo: {
      title: 'Contato - Jonh C.',
      description: 'Entre em contato com Jonh C. através do formulário ou pelas redes sociais.',
      url: '/contact',
      type: 'website',
      keywords: 'contato, contato jonh c, portfolio contato',
    },
  });

  return (
    <div className="min-h-screen bg-textured text-foreground">
      <Navigation />
      <SkipToContent />
      <main id="main-content">
        {/* Hero Section */}
        <section className="pt-24 pb-12 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-12"
          >
            <h1 className="font-serif text-4xl md:text-5xl mb-4 text-gold-gradient">
              Entre em Contato
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Estou sempre aberto a conversas sobre projetos, colaborações ou apenas para trocar ideias.
              Preencha o formulário abaixo ou entre em contato pelas redes sociais.
            </p>
          </motion.div>

          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a
                      href="mailto:contato@exemplo.com"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      contato@exemplo.com
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Localização</h3>
                    <p className="text-muted-foreground">
                      Brasil
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <ContactForm />
          </motion.div>
        </section>

        {/* Footer */}
        <Suspense fallback={<LoadingFallback variant="card" />}>
          <Footer />
        </Suspense>

        {/* Scroll to top button */}
        <ScrollToTop />
      </main>
    </div>
  );
});

Contact.displayName = 'Contact';

export default Contact;
