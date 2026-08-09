import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { listLocations } from "@/lib/api/campus";
import type { CampusLocation, LocationCategory } from "@/lib/api/types";
import { cardSurface, container, fieldControl } from "@/lib/styles";

export const Route = createFileRoute("/explore")({
  head: () => ({
    meta: [
      { title: "Find on Campus — CampusFind" },
      {
        name: "description",
        content:
          "Search campus blocks, hostels and landmarks by name and see exactly which facilities sit inside each one.",
      },
      { property: "og:title", content: "Find on Campus — CampusFind" },
      {
        property: "og:description",
        content: "Search blocks, hostels and landmarks by name and see the facilities inside each.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExplorePage,
});

const FILTERS: { label: string; value: LocationCategory | "ALL" }[] = [
  { label: "All", value: "ALL" },
  { label: "Academic", value: "ACADEMIC" },
  { label: "Hostels", value: "HOSTEL" },
  { label: "Student life", value: "STUDENT" },
  { label: "Sports", value: "SPORTS" },
  { label: "Food", value: "FOOD" },
  { label: "Landmarks", value: "LANDMARK" },
];

function ExplorePage() {
  const [locations, setLocations] = useState<CampusLocation[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<LocationCategory | "ALL">("ALL");

  useEffect(() => {
    let active = true;
    listLocations().then((data) => active && setLocations(data));
    return () => {
      active = false;
    };
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return locations.filter((loc) => {
      if (filter !== "ALL" && loc.category !== filter) return false;
      if (!q) return true;
      return (
        loc.name.toLowerCase().includes(q) ||
        loc.description.toLowerCase().includes(q) ||
        loc.facilities.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [locations, query, filter]);

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className={`${container} flex-1 py-10 md:py-14`}>
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Find on campus
          </p>
          <h1 className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[30px] md:text-[38px]">
            Search by name. Know what's inside.
          </h1>
          <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
            Type a block, hostel or landmark — AB2, MH-3, SAC — and see the facilities it houses.
          </p>
        </div>

        <div className="mt-7 flex flex-col gap-3">
          <div className="relative max-w-md">
            <Search
              size={16}
              aria-hidden
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search AB2, MH-3, ATM, gym…"
              aria-label="Search campus locations"
              className={`${fieldControl} pl-10`}
            />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                onClick={() => setFilter(f.value)}
                aria-pressed={filter === f.value}
                className={`h-8 rounded-full border px-3.5 text-[12px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                  filter === f.value
                    ? "border-primary/50 bg-primary/12 text-foreground"
                    : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-[12px] text-muted-foreground">
          {results.length} {results.length === 1 ? "place" : "places"}
        </p>

        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((loc) => (
            <li
              key={loc.id}
              className={`${cardSurface} p-4 transition-colors duration-200 hover:border-border-strong`}
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-[15px] font-semibold tracking-[-0.01em]">{loc.name}</h2>
                <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  {loc.category.toLowerCase()}
                </span>
              </div>
              <p className="mt-2 text-[13px] leading-[1.6] text-muted-foreground">{loc.description}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {loc.facilities.map((f) => (
                  <li
                    key={f}
                    className="rounded-full bg-surface px-2.5 py-1 text-[11px] text-muted-foreground"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        {results.length === 0 && (
          <p className="mt-10 text-[14px] text-muted-foreground">
            No places match that search yet.
          </p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
