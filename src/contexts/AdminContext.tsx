import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { validateUsername, sanitizeUsername, checkRateLimit, clearRateLimit } from '@/lib/auth-utils';

/**
 * Admin Context
 * 
 * Manages admin authentication and state.
 */

interface AdminUser {
  username: string;
  isAuthenticated: boolean;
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

    // Simple authentication (in production, this would call an API)
    // Default credentials: admin / admin123
    // In production, password should be hashed and compared server-side
    if (sanitized === 'admin' && password === 'admin123') {
      // Clear rate limit on successful login
      clearRateLimit(sanitized);
      
      const adminUser: AdminUser = {
        username: sanitized,
        isAuthenticated: true,
      };
      setUser(adminUser);
      localStorage.setItem('admin_user', JSON.stringify(adminUser));
      return true;
    }
    return false;
  };

  const logout = () => {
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
