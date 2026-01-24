import { Loader2 } from 'lucide-react';
import { memo } from 'react';

/**
 * LoadingFallback Component
 * 
 * Displays a loading spinner and message while content is being loaded.
 * Used as a fallback for React Suspense boundaries.
 * 
 * @returns Loading UI with spinner and text
 * 
 * @example
 * ```tsx
 * <Suspense fallback={<LoadingFallback />}>
 *   <MyComponent />
 * </Suspense>
 * ```
 */
const LoadingFallback = memo(() => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
        <p className="text-sm text-muted-foreground">Carregando...</p>
      </div>
    </div>
  );
});

LoadingFallback.displayName = 'LoadingFallback';

export default LoadingFallback;
