import { useState, useEffect, useRef, ImgHTMLAttributes } from 'react';
import { motion } from 'framer-motion';

interface ImageOptimizedProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  src: string;
  alt: string;
  webpSrc?: string;
  srcSet?: string;
  sizes?: string;
  placeholder?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  onLoad?: () => void;
  onError?: () => void;
}

/**
 * Optimized Image Component
 * 
 * Features:
 * - Lazy loading
 * - WebP support with fallback
 * - Responsive images (srcset)
 * - Loading placeholder
 * - Smooth fade-in animation
 */
const ImageOptimized = ({
  src,
  alt,
  webpSrc,
  srcSet,
  sizes,
  placeholder,
  className = '',
  loading = 'lazy',
  onLoad,
  onError,
  ...props
}: ImageOptimizedProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(loading === 'eager');
  const imgRef = useRef<HTMLImageElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (loading === 'eager' || isInView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            if (observerRef.current && imgRef.current) {
              observerRef.current.unobserve(imgRef.current);
            }
          }
        });
      },
      {
        rootMargin: '50px', // Start loading 50px before image enters viewport
        threshold: 0.01,
      }
    );

    if (imgRef.current) {
      observerRef.current = observer;
      observer.observe(imgRef.current);
    }

    return () => {
      if (observerRef.current && imgRef.current) {
        observerRef.current.unobserve(imgRef.current);
      }
    };
  }, [loading, isInView]);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  // Generate srcset for responsive images if not provided
  const generateSrcSet = (baseSrc: string): string => {
    if (srcSet) return srcSet;
    
    // Generate common responsive breakpoints
    const widths = [320, 640, 768, 1024, 1280, 1920];
    return widths
      .map((width) => `${baseSrc}?w=${width} ${width}w`)
      .join(', ');
  };

  const defaultSizes = sizes || '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw';

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ aspectRatio: 'auto' }}>
      {/* Placeholder/Blur */}
      {!isLoaded && !hasError && placeholder && (
        <img
          src={placeholder}
          alt=""
          className="absolute inset-0 w-full h-full object-cover blur-sm scale-110"
          aria-hidden="true"
        />
      )}

      {/* Loading skeleton */}
      {!isLoaded && !hasError && !placeholder && (
        <div className="absolute inset-0 bg-muted animate-pulse" aria-hidden="true" />
      )}

      {/* WebP source (if supported) */}
      {isInView && webpSrc && (
        <picture>
          <source srcSet={generateSrcSet(webpSrc)} sizes={defaultSizes} type="image/webp" />
          <motion.img
            ref={imgRef}
            src={src}
            srcSet={srcSet || generateSrcSet(src)}
            sizes={defaultSizes}
            alt={alt}
            loading={loading}
            onLoad={handleLoad}
            onError={handleError}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            {...props}
          />
        </picture>
      )}

      {/* Fallback image (no WebP) */}
      {isInView && !webpSrc && (
        <motion.img
          ref={imgRef}
          src={src}
          srcSet={srcSet || generateSrcSet(src)}
          sizes={defaultSizes}
          alt={alt}
          loading={loading}
          onLoad={handleLoad}
          onError={handleError}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          {...props}
        />
      )}

      {/* Error state */}
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground">
          <span className="text-sm">Erro ao carregar imagem</span>
        </div>
      )}
    </div>
  );
};

export default ImageOptimized;
