import { motion } from 'framer-motion';
import { memo } from 'react';

/**
 * Footer Component
 * 
 * Site footer displaying copyright information and tagline.
 * Features fade-in animation on scroll.
 * 
 * @returns Footer with copyright and branding
 */
const Footer = memo(() => {
  return (
    <footer className="py-12 px-6 border-t border-border" role="contentinfo">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center"
      >
        <div className="mb-6">
          <span className="font-serif text-2xl text-gold-gradient">Jonh C.</span>
        </div>
        
        <p className="text-sm text-muted-foreground mb-4">
          Arquitetando o futuro, uma linha de código e uma nota musical por vez.
        </p>
        
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground font-mono">
          <span>©</span>
          <span>{new Date().getFullYear()}</span>
          <span className="w-1 h-1 rounded-full bg-primary/50" aria-hidden="true" />
          <span>Todos os direitos reservados</span>
        </div>
      </motion.div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
