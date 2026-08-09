import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { listLostFoundItems } from "@/lib/api/campus";
import type { ItemStatus, LostFoundItem } from "@/lib/api/types";
import { btnGhost, btnPrimary, btnSm, cardSurface, container, fieldControl } from "@/lib/styles";

export const Route = createFileRoute("/lost-found")({
  head: () => ({
    meta: [
      { title: "Lost & Found Board — CampusFind" },
      {
        name: "description",
        content:
          "Browse everything reported lost, found, claimed and resolved across campus, filtered by status in one board.",
      },
      { property: "og:title", content: "Lost & Found Board — CampusFind" },
      {
        property: "og:description",
        content: "Every lost, found, claimed and resolved report across campus in one board.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LostFoundPage,
});

const STATUS_STYLES: Record<ItemStatus, string> = {
  LOST: "border-destructive/40 bg-destructive/12 text-foreground",
  FOUND: "border-primary/45 bg-primary/12 text-foreground",
  CLAIMED: "border-info/45 bg-info/12 text-foreground",
  RESOLVED: "border-border-strong bg-surface text-muted-foreground",
};

const STATUSES: (ItemStatus | "ALL")[] = ["ALL", "LOST", "FOUND", "CLAIMED", "RESOLVED"];

function LostFoundPage() {
  const [items, setItems] = useState<LostFoundItem[]>([]);
  const [status, setStatus] = useState<ItemStatus | "ALL">("ALL");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let active = true;
    listLostFoundItems().then((data) => active && setItems(data));
    return () => {
      active = false;
    };
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (status !== "ALL" && item.status !== status) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [items, status, query]);

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className={`${container} flex-1 py-10 md:py-14`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Lost &amp; found
            </p>
            <h1 className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[30px] md:text-[38px]">
              Everything reported across campus.
            </h1>
            <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
              Track an item from the moment it goes missing to the moment it's back with its owner.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link to="/report-lost" className={`${btnPrimary} ${btnSm}`}>
              Report lost
            </Link>
            <Link to="/report-found" className={`${btnGhost} ${btnSm}`}>
              Report found
            </Link>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search item, category or place…"
            aria-label="Search reports"
            className={`${fieldControl} sm:max-w-xs`}
          />
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
            {STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatus(s)}
                aria-pressed={status === s}
                className={`h-8 rounded-full border px-3.5 text-[12px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                  status === s
                    ? "border-primary/50 bg-primary/12 text-foreground"
                    : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
                }`}
              >
                {s === "ALL" ? "All" : s.charAt(0) + s.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((item) => (
            <li
              key={item.id}
              className={`${cardSurface} flex flex-col p-4 transition-colors duration-200 hover:border-border-strong`}
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-[15px] font-semibold leading-snug tracking-[-0.01em]">
                  {item.title}
                </h2>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] ${STATUS_STYLES[item.status]}`}
                >
                  {item.status.toLowerCase()}
                </span>
              </div>
              <p className="mt-2 text-[13px] leading-[1.6] text-muted-foreground">
                {item.description}
              </p>
              <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-muted-foreground">
                <div className="flex gap-1.5">
                  <dt className="sr-only">Location</dt>
                  <dd>{item.location}</dd>
                </div>
                <div className="flex gap-1.5">
                  <dt className="sr-only">Date</dt>
                  <dd>{item.date}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        {results.length === 0 && (
          <p className="mt-10 text-[14px] text-muted-foreground">No reports match this filter.</p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
