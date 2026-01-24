import { useState, useEffect, useCallback } from 'react';

/**
 * Hook to handle scroll to top functionality
 * @param threshold - Pixels to scroll before showing button (default: 400)
 * @returns Object with isVisible state and scrollToTop function
 */
export const useScrollToTop = (threshold = 400) => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = useCallback(() => {
    if (window.pageYOffset > threshold) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [threshold]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', toggleVisibility);
    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, [toggleVisibility]);

  return { isVisible, scrollToTop };
};
