import { motion } from 'framer-motion';
import { memo, useState } from 'react';
import { Bell, Loader2 } from 'lucide-react';
import { useSiteConfig } from '@/hooks/use-site-config';
import { usePushNotifications } from '@/hooks/use-push-notifications';
import NewsletterSignup from '@/components/NewsletterSignup';
import { Button } from '@/components/ui/button';

/**
 * Footer Component
 *
 * Site footer. Content comes from site config (admin) with built-in defaults.
 * Includes optional newsletter signup.
 */
const Footer = memo(() => {
  const { footer } = useSiteConfig();
  const { permission, supported, askAndNotify } = usePushNotifications();
  const [notifyLoading, setNotifyLoading] = useState(false);
  const brand = footer.brandName ?? 'Jonh C.';
  const tagline = footer.tagline ?? 'Arquitetando o futuro, uma linha de código e uma nota musical por vez.';
  const copyrightText = footer.copyrightText ?? 'Todos os direitos reservados';
  const showYear = footer.showYear ?? true;

  const handleNotify = async () => {
    setNotifyLoading(true);
    await askAndNotify();
    setNotifyLoading(false);
  };

  return (
    <footer className="py-12 px-6 border-t border-border" role="contentinfo">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center"
      >
        <div className="mb-6">
          <span className="font-serif text-2xl text-gold-gradient">{brand}</span>
        </div>

        <p className="text-sm text-muted-foreground mb-4">{tagline}</p>

        <div className="mb-6">
          <p className="text-sm text-muted-foreground mb-2">Receba novidades por e-mail</p>
          <NewsletterSignup />
        </div>
        {supported && (
          <div className="mb-6">
            {permission === 'granted' ? (
              <p className="text-xs text-muted-foreground flex items-center justify-center gap-1.5">
                <Bell className="h-3.5 w-3.5 text-primary" aria-hidden />
                Notificações ativadas
              </p>
            ) : permission === 'default' ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-xs text-muted-foreground h-auto py-1"
                onClick={handleNotify}
                disabled={notifyLoading}
                aria-label="Ativar notificações no navegador"
              >
                {notifyLoading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
                ) : (
                  <>
                    <Bell className="h-3.5 w-3.5 mr-1" aria-hidden />
                    Receber avisos no navegador
                  </>
                )}
              </Button>
            ) : null}
          </div>
        )}

        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground font-mono">
          <span>©</span>
          {showYear && <span>{new Date().getFullYear()}</span>}
          {showYear && <span className="w-1 h-1 rounded-full bg-primary/50" aria-hidden="true" />}
          <span>{copyrightText}</span>
        </div>
      </motion.div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
