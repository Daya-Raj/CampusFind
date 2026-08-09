import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { API_CONFIGURED, onUnauthorized } from "@/lib/api/client";
import { login as loginRequest, register as registerRequest } from "@/lib/api/auth";
import { getCurrentUser } from "@/lib/api/users";
import { clearToken, getToken, setToken } from "@/lib/api/token";
import type { User } from "@/lib/api/types";

type AuthState = {
  user: User | null;
  status: "loading" | "authenticated" | "anonymous";
  isAuthenticated: boolean;
  isAdmin: boolean;
  /** False until VITE_API_BASE_URL points at the Spring Boot backend. */
  backendReady: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (fullName: string, email: string, password: string) => Promise<void>;
  signOut: () => void;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthState["status"]>("loading");

  const loadSession = useCallback(async (signal?: AbortSignal) => {
    if (!API_CONFIGURED || !getToken()) {
      setUser(null);
      setStatus("anonymous");
      return;
    }
    try {
      const me = await getCurrentUser(signal);
      setUser(me);
      setStatus("authenticated");
    } catch {
      // Expired or invalid token — drop it silently and stay anonymous.
      clearToken();
      setUser(null);
      setStatus("anonymous");
    }
  }, []);

  // Restore the session on mount so auth survives a refresh.
  useEffect(() => {
    const controller = new AbortController();
    void loadSession(controller.signal);
    return () => controller.abort();
  }, [loadSession]);

  // The API layer tells us when the backend rejected the token.
  useEffect(
    () =>
      onUnauthorized(() => {
        setUser(null);
        setStatus("anonymous");
      }),
    [],
  );

  const finishAuth = useCallback(
    async (token: string, maybeUser?: User) => {
      setToken(token);
      if (maybeUser) {
        setUser(maybeUser);
        setStatus("authenticated");
        return;
      }
      await loadSession();
    },
    [loadSession],
  );

  const signIn = useCallback(
    async (email: string, password: string) => {
      const res = await loginRequest({ email: email.trim(), password });
      await finishAuth(res.token, res.user);
    },
    [finishAuth],
  );

  const signUp = useCallback(
    async (fullName: string, email: string, password: string) => {
      const res = await registerRequest({ fullName: fullName.trim(), email: email.trim(), password });
      if (res?.token) await finishAuth(res.token, res.user);
    },
    [finishAuth],
  );

  const signOut = useCallback(() => {
    clearToken();
    setUser(null);
    setStatus("anonymous");
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      user,
      status,
      isAuthenticated: status === "authenticated",
      isAdmin: user?.role === "ADMIN",
      backendReady: API_CONFIGURED,
      signIn,
      signUp,
      signOut,
      refresh: () => loadSession(),
    }),
    [user, status, signIn, signUp, signOut, loadSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}
