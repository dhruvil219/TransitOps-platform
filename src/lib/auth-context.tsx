import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { login as apiLogin, logout as apiLogout, register as apiRegister } from './api/auth';
import { getStoredUser, clearTokens, getAccessToken } from './api/client';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  initials: string;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    // Restore user from localStorage on mount if token exists
    if (getAccessToken()) return getStoredUser();
    return null;
  });

  const handleLogin = useCallback(async (email: string, password: string) => {
    const data = await apiLogin(email, password);
    setUser(data.user);
  }, []);

  const handleRegister = useCallback(async (name: string, email: string, password: string) => {
    const data = await apiRegister(name, email, password);
    setUser(data.user);
  }, []);

  const handleLogout = useCallback(async () => {
    const refreshToken =
      typeof window !== 'undefined'
        ? localStorage.getItem('transitops_refresh_token') || ''
        : '';
    await apiLogout(refreshToken);
    setUser(null);
    clearTokens();
  }, []);

  const initials = user
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'OP';

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login: handleLogin,
        register: handleRegister,
        logout: handleLogout,
        initials,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
