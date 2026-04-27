import { http } from "./http";

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  username: string;
  role?: string; // "USER" | "ADMIN" — incluido tras la actualización del backend
}

export const authApi = {
  login: (dto: LoginRequest) =>
    http<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(dto),
    }),

  register: (dto: RegisterRequest) =>
    http<AuthResponse>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(dto),
    }),
};
