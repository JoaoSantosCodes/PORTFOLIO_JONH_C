import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Hook to manage loading progress bar
 * Shows progress during route changes and lazy loading
 * 
 * @returns Object with progress state and control functions
 */
export const useLoadingProgress = () => {
  const location = useLocation();
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Reset progress on route change
    setIsLoading(true);
    setProgress(0);

    // Simulate progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          return 90; // Hold at 90% until loading completes
        }
        return prev + Math.random() * 20;
      });
    }, 100);

    // Complete after a short delay (simulating actual loading)
    const completeTimer = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setIsLoading(false);
        setProgress(0);
      }, 200);
    }, 500);

    return () => {
      clearInterval(interval);
      clearTimeout(completeTimer);
    };
  }, [location.pathname]);

  return { progress, isLoading };
};
