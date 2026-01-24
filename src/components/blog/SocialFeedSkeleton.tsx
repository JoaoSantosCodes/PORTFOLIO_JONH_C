import { Skeleton } from '@/components/ui/skeleton';

/**
 * SocialFeedSkeleton Component
 * 
 * Skeleton loader for social media feed sidebar.
 * 
 * @returns Skeleton loader for social feed
 */
export const SocialFeedSkeleton = () => {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-40 mb-8" />
      
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="premium-card p-4 space-y-3">
            <div className="flex items-start gap-3">
              <Skeleton className="h-5 w-5 rounded" />
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-16" />
                </div>
              </div>
            </div>
            
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/6" />
            
            <Skeleton className="h-32 w-full rounded-lg" />
            
            <Skeleton className="h-3 w-24" />
          </div>
        ))}
      </div>
      
      <div className="premium-card p-6 space-y-3">
        <Skeleton className="h-6 w-32" />
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full rounded-lg" />
        ))}
      </div>
    </div>
  );
};
