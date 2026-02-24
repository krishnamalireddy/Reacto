import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

interface User {
  id: string;
  email: string;
  isGuest?: boolean;
}

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  continueAsGuest: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email: string, _password: string) => {
    setIsLoading(true);
    try {
      // TODO: Firebase auth in Step 7
      setUser({ id: 'dev-1', email });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (email: string, _password: string) => {
    setIsLoading(true);
    try {
      // TODO: Firebase auth in Step 7
      setUser({ id: 'dev-1', email });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const continueAsGuest = useCallback(() => {
    setUser({ id: 'guest', email: 'guest@reacto.app', isGuest: true });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      login,
      register,
      continueAsGuest,
      logout,
    }),
    [user, isLoading, login, register, continueAsGuest, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
