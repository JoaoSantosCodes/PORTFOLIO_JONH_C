import { motion, useInView } from 'framer-motion';
import { memo, useRef, useState, useEffect } from 'react';
import ParticlesBackground from './ParticlesBackground';
import { useSiteConfig } from '@/hooks/use-site-config';

/**
 * HeroSection Component
 *
 * Main hero section of the portfolio displaying the name and manifesto.
 * Content comes from site config (admin) with built-in defaults.
 * Enquanto visível na tela, o bloco tem uma flutuação suave contínua.
 * Funciona em qualquer resolução: useInView + fallback por scroll no topo.
 */
const easeSuave = [0.22, 1, 0.36, 1]; // easeOutExpo-like, suave
const FLUTUAR_DURACAO = 5;
const FLUTUAR_PIXELS = 6;

const HeroSection = memo(() => {
  const { hero } = useSiteConfig();
  const containerRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.05 });
  const [estouNoTopo, setEstouNoTopo] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const y = typeof window !== 'undefined' ? window.scrollY ?? window.pageYOffset : 0;
      const limite = typeof window !== 'undefined' ? window.innerHeight * 0.6 : 600;
      setEstouNoTopo(y < limite);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const deveFlutuar = isInView || estouNoTopo;

  const badge = hero.badge ?? 'Portfolio';
  const name = hero.name ?? 'Jonh C.';
  const heroImage = (hero.heroImage ?? '').trim();
  const line1 = hero.line1 ?? 'Arquitetando fundações digitais robustas';
  const line2 = hero.line2 ?? 'narrando mundos imaginários e compondo a trilha sonora da inovação.';
  const tagline = hero.tagline ?? 'Onde a precisão da infraestrutura de TI encontra a alma da criação artística.';
  const ctaText = hero.ctaText ?? 'Explorar';

  const comFoto = heroImage.length > 0;

  const conteudoTexto = (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: easeSuave }}
        className={comFoto ? 'mb-6 md:mb-7 w-full inline-flex items-center justify-center gap-3' : 'mb-8 inline-flex items-center gap-3'}
      >
        <span className="w-8 h-px bg-gradient-to-r from-transparent to-primary" />
        <span className="text-xs font-mono uppercase tracking-[0.4em] text-muted-foreground">
          {badge}
        </span>
        <span className="w-8 h-px bg-gradient-to-l from-transparent to-primary" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.12, ease: easeSuave }}
        className={`font-serif font-semibold tracking-tight ${comFoto ? 'text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-5 md:mb-6 text-center' : 'text-6xl md:text-8xl lg:text-9xl mb-8'}`}
      >
        <span className="text-gold-gradient">{name}</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.2, ease: easeSuave }}
        className={`leading-relaxed text-foreground/80 font-light ${comFoto ? 'text-base md:text-lg max-w-xl mx-auto' : 'text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto'}`}
      >
        <span className="text-gold-gradient font-medium">{line1}</span>, {line2}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.38, ease: easeSuave }}
        className={`mt-4 text-muted-foreground ${comFoto ? 'text-sm md:text-base max-w-xl mx-auto' : 'text-base md:text-lg max-w-3xl mx-auto'}`}
      >
        {tagline}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55, ease: easeSuave }}
        className={comFoto ? 'mt-8' : 'mt-10'}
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
    </>
  );

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-textured pt-20" aria-label="Seção principal do portfolio">
      <ParticlesBackground />

      <motion.div
        className={`relative z-10 px-6 sm:px-8 w-full max-w-6xl mx-auto flex flex-col text-center ${comFoto ? 'md:flex-row md:items-start md:gap-10 lg:gap-14' : ''}`}
        animate={{ y: deveFlutuar ? [0, FLUTUAR_PIXELS, 0] : 0 }}
        transition={{
          y: deveFlutuar
            ? { duration: FLUTUAR_DURACAO, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.25 },
        }}
      >
        {comFoto && (
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: easeSuave }}
            className="flex-shrink-0 flex justify-center md:justify-start mb-8 md:mb-0 order-first md:order-none"
          >
            <div className="hero-photo-3d">
              <div className="hero-photo-3d-inner">
                <div className="hero-photo-img-wrap relative w-44 sm:w-52 md:w-56 lg:w-60 aspect-[3/4] rounded-lg overflow-hidden border-2 border-primary/80 shadow-lg shadow-primary/10">
                  <img
                    src={heroImage}
                    alt=""
                    className="w-full h-full object-cover"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        <div className={comFoto ? 'flex-1 min-w-0 flex flex-col md:pt-1 items-center text-center' : 'w-full flex flex-col items-center text-center'}>
          {conteudoTexto}
        </div>
      </motion.div>
    </section>
  );
});

HeroSection.displayName = 'HeroSection';

export default HeroSection;
