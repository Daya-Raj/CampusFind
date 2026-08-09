/**
 * Auth token storage.
 *
 * The JWT lives in localStorage under a single key and is never rendered in
 * the UI. All reads/writes go through this module so the storage strategy can
 * change in one place.
 */

const TOKEN_KEY = "campusfind-token";

let memoryToken: string | null = null;

export function getToken(): string | null {
  if (typeof window === "undefined") return memoryToken;
  try {
    return window.localStorage.getItem(TOKEN_KEY);
  } catch {
    return memoryToken;
  }
}

export function setToken(token: string) {
  memoryToken = token;
  try {
    window.localStorage.setItem(TOKEN_KEY, token);
  } catch {
    /* storage unavailable — token stays in memory for this session */
  }
}

export function clearToken() {
  memoryToken = null;
  try {
    window.localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* noop */
  }
}
