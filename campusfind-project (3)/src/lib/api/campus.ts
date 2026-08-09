/**
 * Feature services. Each hits the Spring Boot endpoint when configured and
 * falls back to placeholder data while the endpoint is still being built.
 */
import { apiFetch, withFallback } from "./client";
import {
  MOCK_EVENTS,
  MOCK_ITEMS,
  MOCK_LOCATIONS,
  MOCK_NOTIFICATIONS,
  MOCK_POSTS,
} from "@/lib/mock/campus";
import type {
  AppNotification,
  CampusEvent,
  CampusLocation,
  CommunityPost,
  LostFoundItem,
} from "./types";

/* Locations — GET /api/locations, GET /api/locations/{id} */
export function listLocations() {
  return withFallback(
    () => apiFetch<CampusLocation[]>("/locations", { auth: false }),
    () => MOCK_LOCATIONS,
  );
}

export function getLocation(id: string) {
  return withFallback(
    () => apiFetch<CampusLocation>(`/locations/${id}`, { auth: false }),
    () => MOCK_LOCATIONS.find((l) => l.id === id) ?? MOCK_LOCATIONS[0],
  );
}

/* Lost & found — /api/lost-found (planned) */
export function listLostFoundItems() {
  return withFallback(
    () => apiFetch<LostFoundItem[]>("/lost-found", { auth: false }),
    () => MOCK_ITEMS,
  );
}

export type ReportItemPayload = Omit<LostFoundItem, "id" | "reporter">;

export function createLostFoundItem(payload: ReportItemPayload) {
  return apiFetch<LostFoundItem>("/lost-found", { method: "POST", body: payload });
}

/* Events — /api/events (planned) */
export function listEvents() {
  return withFallback(() => apiFetch<CampusEvent[]>("/events", { auth: false }), () => MOCK_EVENTS);
}

/* Community — /api/posts (planned) */
export function listPosts() {
  return withFallback(() => apiFetch<CommunityPost[]>("/posts", { auth: false }), () => MOCK_POSTS);
}

export type NewPostPayload = Pick<CommunityPost, "title" | "content" | "category">;

export function createPost(payload: NewPostPayload) {
  return apiFetch<CommunityPost>("/posts", { method: "POST", body: payload });
}

/* Notifications — /api/notifications (planned) */
export function listNotifications() {
  return withFallback(
    () => apiFetch<AppNotification[]>("/notifications"),
    () => MOCK_NOTIFICATIONS,
  );
}

export function markNotificationRead(id: string) {
  return apiFetch<void>(`/notifications/${id}/read`, { method: "PUT" });
}

/* AI assistant — /api/ai (planned; served by the Python LangGraph agent) */
export type AssistantMessage = { role: "user" | "assistant"; content: string };

export function askAssistant(question: string, history: AssistantMessage[] = []) {
  return apiFetch<{ answer: string }>("/ai/ask", {
    method: "POST",
    body: { question, history },
  });
}
