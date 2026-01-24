import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * LoadingProgressBar Component
 * 
 * Progress bar that appears at the top of the page during navigation/loading.
 * Provides visual feedback during lazy loading and route changes.
 * 
 * @returns Progress bar component
 */
const LoadingProgressBar = () => {
  const location = useLocation();
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show progress bar on route change
    setIsVisible(true);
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

    // Complete after a short delay
    const completeTimer = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setIsVisible(false);
        setProgress(0);
      }, 200);
    }, 500);

    return () => {
      clearInterval(interval);
      clearTimeout(completeTimer);
    };
  }, [location.pathname]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            className="h-full bg-gradient-to-r from-primary via-gold-light to-primary"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            style={{
              boxShadow: '0 0 10px hsl(38 60% 55% / 0.5)',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingProgressBar;
