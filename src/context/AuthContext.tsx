import { createContext, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

export interface User {
  id: number;
  name: string;
}

export interface AuthContextValue {
  user: User | null;
  login: (name: string) => void;
  logout: () => void;
}

export const STORAGE_KEY = 'auth-user';

// undefined по умолчанию: так useAuth отличит «вне Provider» от «пользователь не вошёл»
export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as User).id === 'number' &&
    typeof (value as User).name === 'string'
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Восстановление пользователя при загрузке приложения
  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed: unknown = JSON.parse(raw);
      if (isUser(parsed)) setUser(parsed);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const login = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const next: User = { id: Date.now(), name: trimmed };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setUser(next);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(() => ({ user, login, logout }), [user, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
