/**
 * Thin HTTP layer for the CampusFind Spring Boot backend.
 *
 * - Base URL comes from VITE_API_BASE_URL (falls back to same-origin "/api").
 * - The JWT is attached automatically to every request when present.
 * - 401/403 clear the session so expired tokens are handled gracefully.
 *
 * UI never calls fetch directly; feature services in this folder wrap it.
 */
import { clearToken, getToken } from "./token";

const RAW_BASE = (import.meta.env["VITE_API_BASE_URL"] as string | undefined) ?? "";

export const API_BASE_URL = RAW_BASE.replace(/\/$/, "") || "/api";

/** True once a real backend origin is configured. Drives mock fallbacks. */
export const API_CONFIGURED = Boolean(RAW_BASE);

export class ApiError extends Error {
  status: number;
  body: unknown;

  constructor(message: string, status: number, body?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }

  /** No backend reachable / endpoint not built yet. */
  get isUnavailable() {
    return this.status === 0 || this.status === 404 || this.status === 501 || this.status === 502;
  }
}

type Options = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  signal?: AbortSignal;
  /** Set false for public endpoints that must not send credentials. */
  auth?: boolean;
};

const authListeners = new Set<() => void>();

/** Notified when the backend rejects the stored token. */
export function onUnauthorized(listener: () => void) {
  authListeners.add(listener);
  return () => {
    authListeners.delete(listener);
  };
}

export async function apiFetch<T>(path: string, options: Options = {}): Promise<T> {
  const { method = "GET", body, signal, auth = true } = options;
  const headers: Record<string, string> = { Accept: "application/json" };

  if (body !== undefined) headers["Content-Type"] = "application/json";

  const token = auth ? getToken() : null;
  if (token) headers["Authorization"] = `Bearer ${token}`;

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers,
      signal,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch (error) {
    throw new ApiError(error instanceof Error ? error.message : "Network error", 0);
  }

  if (response.status === 401 || response.status === 403) {
    clearToken();
    authListeners.forEach((listener) => listener());
    throw new ApiError("Your session has expired. Please sign in again.", response.status);
  }

  const isJson = response.headers.get("content-type")?.includes("application/json");
  const payload = isJson ? await response.json().catch(() => null) : await response.text();

  if (!response.ok) {
    const message =
      (payload && typeof payload === "object" && "message" in payload
        ? String((payload as { message: unknown }).message)
        : null) ?? `Request failed (${response.status})`;
    throw new ApiError(message, response.status, payload);
  }

  return payload as T;
}

/**
 * Calls the backend when it exists, otherwise resolves with local placeholder
 * data. Delete the fallback argument once the endpoint ships.
 */
export async function withFallback<T>(request: () => Promise<T>, fallback: () => T): Promise<T> {
  if (!API_CONFIGURED) return fallback();
  try {
    return await request();
  } catch (error) {
    if (error instanceof ApiError && error.isUnavailable) return fallback();
    throw error;
  }
}
