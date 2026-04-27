import { useState, useCallback } from "react";
import { authApi, type LoginRequest, type RegisterRequest } from "../api/auth";

export interface AuthUser {
  username: string;
  role: "USER" | "ADMIN";
  roleId: number; // 0 = USER, 1 = ADMIN
  token: string;
}

const TOKEN_KEY = "app_token";
const USERNAME_KEY = "app_username";
const ROLE_KEY = "app_role";

/** Decodifica el payload del JWT sin librerías externas */
function decodeJwtPayload(token: string): Record<string, unknown> {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(base64));
  } catch {
    return {};
  }
}

/** Determina el rol a partir de múltiples fuentes posibles */
function resolveRole(responseRole?: string, token?: string): "USER" | "ADMIN" {
  // 1. Campo `role` de la respuesta HTTP (backend actualizado)
  if (responseRole) {
    return responseRole.toUpperCase().includes("ADMIN") ? "ADMIN" : "USER";
  }
  // 2. Payload del JWT como fallback
  if (token) {
    const payload = decodeJwtPayload(token);
    const candidates = [
      payload["role"],
      payload["roles"],
      payload["authority"],
      Array.isArray(payload["authorities"]) ? payload["authorities"][0] : null,
    ].filter(Boolean) as string[];
    for (const c of candidates) {
      if (typeof c === "string" && c.toUpperCase().includes("ADMIN")) return "ADMIN";
    }
  }
  return "USER";
}

function buildUser(token: string, username: string, responseRole?: string): AuthUser {
  const role = resolveRole(responseRole, token);
  return { username, role, roleId: role === "ADMIN" ? 1 : 0, token };
}

function loadStoredUser(): AuthUser | null {
  const token = localStorage.getItem(TOKEN_KEY);
  const username = localStorage.getItem(USERNAME_KEY);
  const storedRole = localStorage.getItem(ROLE_KEY) ?? undefined;
  if (!token || !username) return null;
  try {
    return buildUser(token, username, storedRole);
  } catch {
    return null;
  }
}

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(loadStoredUser);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const persist = (token: string, username: string, role: string) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USERNAME_KEY, username);
    localStorage.setItem(ROLE_KEY, role);
  };

  const login = useCallback(async (dto: LoginRequest) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.login(dto);
      const authUser = buildUser(res.token, res.username, res.role);
      persist(res.token, res.username, authUser.role);
      setUser(authUser);
      return authUser;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al iniciar sesión");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (dto: RegisterRequest) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authApi.register(dto);
      const authUser = buildUser(res.token, res.username, res.role);
      persist(res.token, res.username, authUser.role);
      setUser(authUser);
      return authUser;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error al registrar usuario");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USERNAME_KEY);
    localStorage.removeItem(ROLE_KEY);
    setUser(null);
    setError(null);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return { user, loading, error, login, register, logout, clearError };
}
