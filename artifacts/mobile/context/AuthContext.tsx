import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

import { AuthUser, authApi, clearStoredAuth, getApiErrorMessage, getStoredAuth, setUnauthorizedHandler, storeAuth } from "@/services/api";

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (payload: { name: string; email: string; password: string; role?: AuthUser["role"]; phone?: string }) => Promise<boolean>;
  logout: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const logout = useCallback(async () => {
    await clearStoredAuth();
    setUser(null);
    setToken(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null);
      setToken(null);
      setError("Your session expired. Please sign in again.");
    });

    getStoredAuth()
      .then((stored) => {
        if (stored) {
          setUser(stored.user);
          setToken(stored.token);
        }
      })
      .finally(() => setLoading(false));

    return () => setUnauthorizedHandler(null);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const payload = await authApi.login(email.trim(), password);
      await storeAuth(payload);
      setUser(payload.user);
      setToken(payload.token);
      return true;
    } catch (err) {
      setError(getApiErrorMessage(err));
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (payload: { name: string; email: string; password: string; role?: AuthUser["role"]; phone?: string }) => {
    setLoading(true);
    setError(null);
    try {
      const authPayload = await authApi.register(payload);
      await storeAuth(authPayload);
      setUser(authPayload.user);
      setToken(authPayload.token);
      return true;
    } catch (err) {
      setError(getApiErrorMessage(err));
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, error, login, register, logout, clearError: () => setError(null) }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
