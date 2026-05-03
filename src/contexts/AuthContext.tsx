'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AuthContextType {
  activeUserRole: 'admin' | 'manager' | 'vendor' | null;
  userName: string | null;
  isAuthenticated: boolean;
  login: (role: 'admin' | 'manager' | 'vendor', name: string) => void;
  logout: () => void;
  switchAccount: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const getThemeColor = (role: 'admin' | 'manager' | 'vendor' | null) => {
  switch (role) {
    case 'admin': return '#673400'; // Nutmeg
    case 'manager': return '#D4AF37'; // Gold
    case 'vendor': return '#E2725B'; // Terracotta
    default: return '#673400'; // Default Nutmeg
  }
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [activeUserRole, setActiveUserRole] = useState<'admin' | 'manager' | 'vendor' | null>('admin');
  const [userName, setUserName] = useState<string | null>('Joshua');
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  // Check localStorage on mount
  useEffect(() => {
    const savedRole = localStorage.getItem('kariokor-user-role');
    const savedName = localStorage.getItem('kariokor-user-name');
    const savedAuth = localStorage.getItem('kariokor-authenticated');
    
    if (savedRole && savedName && savedAuth === 'true') {
      setActiveUserRole(savedRole as 'admin' | 'manager' | 'vendor');
      setUserName(savedName);
      setIsAuthenticated(true);
    }
  }, []);

  const login = (role: 'admin' | 'manager' | 'vendor', name: string) => {
    setActiveUserRole(role);
    setUserName(name);
    setIsAuthenticated(true);
    
    // Save to localStorage
    localStorage.setItem('kariokor-user-role', role);
    localStorage.setItem('kariokor-user-name', name);
    localStorage.setItem('kariokor-authenticated', 'true');
  };

  const logout = () => {
    setActiveUserRole(null);
    setUserName(null);
    setIsAuthenticated(false);
    
    // Clear localStorage
    localStorage.removeItem('kariokor-user-role');
    localStorage.removeItem('kariokor-user-name');
    localStorage.removeItem('kariokor-authenticated');
  };

  const switchAccount = () => {
    // Clear current auth but keep some state for smooth transition
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ 
      activeUserRole, 
      userName, 
      isAuthenticated, 
      login, 
      logout, 
      switchAccount 
    }}>
      {children}
    </AuthContext.Provider>
  );
};
