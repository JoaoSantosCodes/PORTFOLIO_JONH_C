import { useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/use-reduced-motion';

/**
 * ParticlesBackground Component
 * 
 * Animated background with particles and ambient glow effects.
 * Optimized for performance with reduced motion support.
 * 
 * @returns Animated background component
 */
const ParticlesBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Reduce particles on mobile and when reduced motion is preferred
  const particleCount = useMemo(() => {
    if (prefersReducedMotion) return 0;
    const isMobile = window.innerWidth < 768;
    return isMobile ? 15 : 30;
  }, [prefersReducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || particleCount === 0) return;

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 4}s`;
      particle.style.animationDuration = `${4 + Math.random() * 4}s`;
      particle.style.willChange = 'transform, opacity';
      container.appendChild(particle);
    }

    return () => {
      while (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, [particleCount]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div ref={containerRef} className="absolute inset-0" />
      
      {/* Ambient glow - disabled if reduced motion */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
            style={{
              background: 'radial-gradient(circle, hsl(38 60% 55% / 0.08) 0%, transparent 70%)',
              willChange: 'transform, opacity',
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
            style={{
              background: 'radial-gradient(circle, hsl(30 50% 45% / 0.06) 0%, transparent 70%)',
              willChange: 'transform, opacity',
            }}
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </>
      )}

      {/* Sound wave lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="hsl(38 60% 55%)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        {[0.3, 0.4, 0.5, 0.6, 0.7].map((y, i) => {
          const yPos = y * 100;
          const yControl = (y - 0.05) * 100;
          return (
            <motion.path
              key={i}
              d={`M 0 ${yPos} Q 25 ${yControl}, 50 ${yPos} T 100 ${yPos}`}
              stroke="url(#waveGradient)"
              strokeWidth="0.5"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.3 }}
              transition={{
                duration: 3,
                delay: i * 0.3,
                ease: 'easeOut',
              }}
            />
          );
        })}
      </svg>
    </div>
  );
};

export default ParticlesBackground;
