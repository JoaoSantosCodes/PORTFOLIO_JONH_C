import { Skeleton } from '@/components/ui/skeleton';

/**
 * BlogPostSkeleton Component
 * 
 * Skeleton loader specifically designed for blog post cards.
 * Provides better UX during loading.
 * 
 * @returns Skeleton loader for blog posts
 */
const BlogPostSkeleton = () => {
  return (
    <div className="premium-card p-6 space-y-4">
      <div className="flex items-start justify-between gap-4">
        <Skeleton className="h-6 w-24 rounded-full" />
        <div className="flex items-center gap-4">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-16" />
        </div>
      </div>
      
      <Skeleton className="h-8 w-3/4" />
      <Skeleton className="h-6 w-full" />
      <Skeleton className="h-6 w-5/6" />
      
      <div className="flex items-center gap-2 pt-2">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-4" />
      </div>
    </div>
  );
};

/**
 * BlogPostListSkeleton Component
 * 
 * Skeleton loader for the blog post list.
 * 
 * @param count - Number of skeleton items to show (default: 3)
 * @returns Multiple blog post skeletons
 */
export const BlogPostListSkeleton = ({ count = 3 }: { count?: number }) => {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-48 mb-8" />
      {Array.from({ length: count }).map((_, i) => (
        <BlogPostSkeleton key={i} />
      ))}
    </div>
  );
};

export default BlogPostSkeleton;
