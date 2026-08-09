/** Auth service — POST /api/auth/register, POST /api/auth/login. */
import { apiFetch } from "./client";
import type { User } from "./types";

export const VIT_EMAIL_DOMAIN = "@vitapstudent.ac.in";

export function isVitStudentEmail(email: string) {
  return email.trim().toLowerCase().endsWith(VIT_EMAIL_DOMAIN);
}

export type AuthResponse = {
  token: string;
  user?: User;
};

export type RegisterPayload = {
  fullName: string;
  email: string;
  password: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export function register(payload: RegisterPayload) {
  return apiFetch<AuthResponse>("/auth/register", { method: "POST", body: payload, auth: false });
}

export function login(payload: LoginPayload) {
  return apiFetch<AuthResponse>("/auth/login", { method: "POST", body: payload, auth: false });
}
