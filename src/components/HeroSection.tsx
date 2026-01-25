import { motion } from 'framer-motion';
import { memo } from 'react';
import ParticlesBackground from './ParticlesBackground';
import { useSiteConfig } from '@/hooks/use-site-config';

/**
 * HeroSection Component
 *
 * Main hero section of the portfolio displaying the name and manifesto.
 * Content comes from site config (admin) with built-in defaults.
 */
const HeroSection = memo(() => {
  const { hero } = useSiteConfig();
  const badge = hero.badge ?? 'Portfolio';
  const name = hero.name ?? 'Jonh C.';
  const line1 = hero.line1 ?? 'Arquitetando fundações digitais robustas';
  const line2 = hero.line2 ?? 'narrando mundos imaginários e compondo a trilha sonora da inovação.';
  const tagline = hero.tagline ?? 'Onde a precisão da infraestrutura de TI encontra a alma da criação artística.';
  const ctaText = hero.ctaText ?? 'Explorar';

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-textured pt-20" aria-label="Seção principal do portfolio">
      <ParticlesBackground />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-3"
        >
          <span className="w-8 h-px bg-gradient-to-r from-transparent to-primary" />
          <span className="text-xs font-mono uppercase tracking-[0.4em] text-muted-foreground">
            {badge}
          </span>
          <span className="w-8 h-px bg-gradient-to-l from-transparent to-primary" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-6xl md:text-8xl lg:text-9xl font-semibold mb-8 tracking-tight"
        >
          <span className="text-gold-gradient">{name}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl lg:text-2xl leading-relaxed text-foreground/80 max-w-3xl mx-auto font-light"
        >
          <span className="text-gold-gradient font-medium">{line1}</span>, {line2}
          <span className="block mt-4 text-muted-foreground">{tagline}</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          aria-label="Indicador de scroll"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
              {ctaText}
            </span>
            <div className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent" aria-hidden="true" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
});

HeroSection.displayName = 'HeroSection';

export default HeroSection;
