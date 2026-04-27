import { createContext, useContext, type ReactNode } from "react";
import { useAuth, type AuthUser } from "../hooks/useAuth";
import type { LoginRequest, RegisterRequest } from "../api/auth";

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
  login: (dto: LoginRequest) => Promise<AuthUser | null>;
  register: (dto: RegisterRequest) => Promise<AuthUser | null>;
  logout: () => void;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export function useAuthContext(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuthContext must be used inside <AuthProvider>");
  return ctx;
}
