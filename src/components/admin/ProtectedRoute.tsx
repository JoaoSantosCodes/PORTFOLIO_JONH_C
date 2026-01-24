import { Navigate } from 'react-router-dom';
import { useAdmin } from '@/contexts/AdminContext';
import LoadingFallback from '@/components/LoadingFallback';

/**
 * Protected Route Component
 * 
 * Protects admin routes, redirecting to login if not authenticated.
 */
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAdmin();

  if (isAuthenticated === undefined) {
    // Still checking authentication
    return <LoadingFallback />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
