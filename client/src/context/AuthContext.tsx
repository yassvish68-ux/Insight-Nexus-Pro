import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  styleProfile: string;
  budgetPreference: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, pass: string, remember?: boolean) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('inp_auth_user');
    if (saved) {
      try { return JSON.parse(saved); } catch { return null; }
    }
    return null;
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('inp_auth_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('inp_auth_user');
    }
  }, [user]);

  const login = async (email: string, pass: string, _remember = true) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 700));

    if (!email || !pass) {
      setIsLoading(false);
      return { success: false, error: 'Please enter both email and password' };
    }

    if (pass.length < 6) {
      setIsLoading(false);
      return { success: false, error: 'Password must be at least 6 characters' };
    }

    const initials = email.slice(0, 2).toUpperCase();
    const loggedUser: User = {
      id: `usr-${Date.now()}`,
      name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email,
      avatar: initials,
      styleProfile: 'Modern',
      budgetPreference: '₹50,000 – ₹1,00,000',
      createdAt: new Date().toISOString(),
    };

    setUser(loggedUser);
    setIsLoading(false);
    return { success: true };
  };

  const signup = async (name: string, email: string, pass: string) => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));

    if (!name || !email || !pass) {
      setIsLoading(false);
      return { success: false, error: 'Please complete all required fields' };
    }

    if (pass.length < 6) {
      setIsLoading(false);
      return { success: false, error: 'Password must be at least 6 characters' };
    }

    const words = name.trim().split(' ');
    const initials = (words[0]?.[0] || 'U') + (words[1]?.[0] || words[0]?.[1] || '');

    const newUser: User = {
      id: `usr-${Date.now()}`,
      name,
      email,
      avatar: initials.toUpperCase(),
      styleProfile: 'Modern',
      budgetPreference: '₹50,000 – ₹1,00,000',
      createdAt: new Date().toISOString(),
    };

    setUser(newUser);
    setIsLoading(false);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...updates } : null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      signup,
      logout,
      updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
