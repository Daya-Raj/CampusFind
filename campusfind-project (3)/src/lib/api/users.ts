/** User service — GET /api/users/me, PUT /api/users/me. */
import { apiFetch } from "./client";
import type { User } from "./types";

export function getCurrentUser(signal?: AbortSignal) {
  return apiFetch<User>("/users/me", { signal });
}

/** Only fields a user is allowed to change; email, studentId and role are server-owned. */
export type ProfileUpdate = {
  fullName?: string;
  profileImageUrl?: string;
};

export function updateCurrentUser(update: ProfileUpdate) {
  return apiFetch<User>("/users/me", { method: "PUT", body: update });
}
