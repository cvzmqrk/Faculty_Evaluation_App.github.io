// ============================================================
//  FPES — Auth Context (global auth state)
// ============================================================
import React, { createContext, useContext, useEffect, useState } from 'react';
import { authAPI, User } from '../api/auth';
import { storage } from '../utils/storage';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user,      setUser]      = useState<User | null>(null);
  const [token,     setToken]     = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // ── Restore session on app launch ──────────────────────────
  useEffect(() => {
    (async () => {
      try {
        const [savedToken, savedUser] = await Promise.all([
          storage.getToken(),
          storage.getUser(),
        ]);
        if (savedToken && savedUser) {
          setToken(savedToken);
          setUser(savedUser);
        }
      } catch (_) {
        await storage.clearSession();
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const login = async (email: string, password: string) => {
    const res = await authAPI.login({ email, password });
    await storage.saveSession(res.token, res.user);
    setToken(res.token);
    setUser(res.user);
  };

  const logout = async () => {
    try { await authAPI.logout(); } catch (_) {}
    await storage.clearSession();
    setToken(null);
    setUser(null);
  };

  const refreshUser = async () => {
    const freshUser = await authAPI.me();
    setUser(freshUser);
    await storage.saveSession(token!, freshUser);
  };

  return (
    <AuthContext.Provider value={{
      user, token, isLoading,
      isAuthenticated: !!user && !!token,
      login, logout, refreshUser,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
