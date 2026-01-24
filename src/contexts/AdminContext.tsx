import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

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
    // Simple authentication (in production, this would call an API)
    // Default credentials: admin / admin123
    if (username === 'admin' && password === 'admin123') {
      const adminUser: AdminUser = {
        username,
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
