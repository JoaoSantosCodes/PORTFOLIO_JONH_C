import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { validateUsername, sanitizeUsername, checkRateLimit, clearRateLimit } from '@/lib/auth-utils';
import { isSupabaseAvailable } from '@/lib/supabase';
import { signIn, signOut, getCurrentUser, getCurrentSession } from '@/lib/supabase/auth';
import { errorLogger } from '@/lib/logger';

/**
 * Admin Context
 * 
 * Manages admin authentication and state.
 */

interface AdminUser {
  username: string;
  email?: string;
  isAuthenticated: boolean;
  isSupabaseAuth?: boolean;
}

interface AdminContextType {
  user: AdminUser | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

/**
 * Admin Provider
 */
export const AdminProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AdminUser | null>(null);

  // Check if user is authenticated on mount
  useEffect(() => {
    const checkAuth = async () => {
      // Try Supabase first if available
      if (isSupabaseAvailable()) {
        try {
          const session = await getCurrentSession();
          if (session?.user) {
          const adminUser: AdminUser = {
            username: session.user.email?.split('@')[0] || 'admin',
            email: session.user.email || undefined,
            isAuthenticated: true,
            isSupabaseAuth: true,
          };
          setUser(adminUser);
          // Set user in Sentry for error tracking
          setSentryUser({
            id: session.user.id,
            email: session.user.email || undefined,
            username: adminUser.username,
          });
          return;
          }
        } catch (error) {
          // Fall through to localStorage check
          errorLogger.warn('Supabase auth check failed, falling back to localStorage:', error);
        }
      }

      // Fallback to localStorage
      const storedUser = localStorage.getItem('admin_user');
      if (storedUser) {
        try {
          const parsed = JSON.parse(storedUser);
          if (parsed.isAuthenticated) {
            setUser(parsed);
          }
        } catch {
          localStorage.removeItem('admin_user');
        }
      }
    };

    checkAuth();
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    // Sanitize and validate username
    const sanitized = sanitizeUsername(username);
    const usernameValidation = validateUsername(sanitized);
    
    if (!usernameValidation.valid) {
      return false;
    }

    // Check rate limiting (client-side, basic protection)
    const rateLimit = checkRateLimit(sanitized);
    if (!rateLimit.allowed) {
      const minutesLeft = rateLimit.resetAt 
        ? Math.ceil((rateLimit.resetAt - Date.now()) / 60000)
        : 15;
      throw new Error(`Muitas tentativas de login. Tente novamente em ${minutesLeft} minutos.`);
    }

    // Try Supabase authentication first if available
    if (isSupabaseAvailable()) {
      try {
        // For Supabase, we need an email. If username doesn't contain @, treat as email
        const email = sanitized.includes('@') ? sanitized : `${sanitized}@admin.local`;
        
        const { user } = await signIn(email, password);
        
        if (user) {
          // Clear rate limit on successful login
          clearRateLimit(sanitized);
          
          const adminUser: AdminUser = {
            username: user.email?.split('@')[0] || sanitized,
            email: user.email || undefined,
            isAuthenticated: true,
            isSupabaseAuth: true,
          };
          setUser(adminUser);
          // Also store in localStorage for consistency
          localStorage.setItem('admin_user', JSON.stringify(adminUser));
          return true;
        }
      } catch (error) {
        // If Supabase auth fails, fall through to local auth
        console.warn('Supabase authentication failed, trying local fallback:', error);
      }
    }

    // Fallback to simple local authentication
    // Default credentials: admin / admin123
    // In production, password should be hashed and compared server-side
    if (sanitized === 'admin' && password === 'admin123') {
      // Clear rate limit on successful login
      clearRateLimit(sanitized);
      
      const adminUser: AdminUser = {
        username: sanitized,
        isAuthenticated: true,
        isSupabaseAuth: false,
      };
      setUser(adminUser);
      localStorage.setItem('admin_user', JSON.stringify(adminUser));
      return true;
    }
    return false;
  };

  const logout = async () => {
    // Sign out from Supabase if using Supabase auth
    if (user?.isSupabaseAuth && isSupabaseAvailable()) {
      try {
        await signOut();
      } catch (error) {
        errorLogger.warn('Supabase sign out failed:', error);
      }
    }
    
    // Clear Sentry user context
    setSentryUser({});
    
    setUser(null);
    localStorage.removeItem('admin_user');
  };

  return (
    <AdminContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: user?.isAuthenticated ?? false,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

/**
 * Use Admin Context Hook
 */
export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};
