import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { listNotifications } from "@/lib/api/campus";
import type { AppNotification } from "@/lib/api/types";
import { cardSurface, container } from "@/lib/styles";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications — CampusFind" },
      {
        name: "description",
        content:
          "Match alerts, replies and campus announcements in one timeline, newest first.",
      },
      { property: "og:title", content: "Notifications — CampusFind" },
      {
        property: "og:description",
        content: "Match alerts, replies and campus announcements in one timeline.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NotificationsPage,
});

function NotificationsPage() {
  const [items, setItems] = useState<AppNotification[]>([]);

  useEffect(() => {
    let active = true;
    listNotifications().then((data) => active && setItems(data));
    return () => {
      active = false;
    };
  }, []);

  const markAllRead = () => setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  const unread = items.filter((n) => !n.read).length;

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className={`${container} flex-1 py-10 md:py-14`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Notifications
            </p>
            <h1 className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[30px] md:text-[38px]">
              What needs your attention.
            </h1>
          </div>
          {unread > 0 && (
            <button
              type="button"
              onClick={markAllRead}
              className="h-9 rounded-full border border-border px-4 text-[13px] text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              Mark all as read
            </button>
          )}
        </div>

        <ul className="mt-7 grid gap-2.5">
          {items.map((n) => (
            <li key={n.id} className={`${cardSurface} flex gap-3 p-4`}>
              <span
                aria-hidden
                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${n.read ? "bg-border-strong" : "bg-primary"}`}
              />
              <div className="min-w-0">
                <p className="text-[14px] font-medium leading-snug">{n.title}</p>
                <p className="mt-1 text-[13px] leading-[1.6] text-muted-foreground">{n.body}</p>
              </div>
            </li>
          ))}
        </ul>

        {items.length === 0 && (
          <p className="mt-10 text-[14px] text-muted-foreground">You're all caught up.</p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
