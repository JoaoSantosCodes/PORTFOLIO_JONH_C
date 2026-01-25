import { useLocation } from 'react-router-dom';
import { ReactNode } from 'react';

interface PageTransitionProps {
  children: ReactNode;
}

/**
 * PageTransition Component
 * 
 * Simple wrapper that ensures pages re-render on navigation.
 * Animations removed temporarily to ensure navigation works.
 * 
 * @param children - Content to render
 * @returns Page wrapper
 */
const PageTransition = ({ children }: PageTransitionProps) => {
  const location = useLocation();

  // Use full location as key to force re-render on any change
  const locationKey = `${location.pathname}${location.search}${location.hash}${location.key || ''}`;

  return (
    <div key={locationKey} className="min-h-screen">
      {children}
    </div>
  );
};

export default PageTransition;
