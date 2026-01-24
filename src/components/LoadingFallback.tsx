import { Loader2 } from 'lucide-react';
import { memo } from 'react';
import SectionSkeleton from './SectionSkeleton';

interface LoadingFallbackProps {
  variant?: 'default' | 'blog' | 'card' | 'list';
  count?: number;
  message?: string;
}

/**
 * LoadingFallback Component
 * 
 * Displays a loading spinner and message while content is being loaded.
 * Used as a fallback for React Suspense boundaries.
 * Supports different variants for context-aware loading states.
 * 
 * @param variant - Type of skeleton to display
 * @param count - Number of skeleton items (for blog, card, list variants)
 * @param message - Custom loading message
 * @returns Loading UI with spinner or skeleton
 * 
 * @example
 * ```tsx
 * <Suspense fallback={<LoadingFallback variant="blog" count={3} />}>
 *   <BlogPosts />
 * </Suspense>
 * ```
 */
const LoadingFallback = memo(({ 
  variant = 'default', 
  count = 1,
  message = 'Carregando...' 
}: LoadingFallbackProps) => {
  // Use skeleton for specific variants
  if (variant !== 'default') {
    return (
      <div className="py-8">
        <SectionSkeleton variant={variant} count={count} />
      </div>
    );
  }

  // Default spinner
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
    </div>
  );
});

LoadingFallback.displayName = 'LoadingFallback';

export default LoadingFallback;
