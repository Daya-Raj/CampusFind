import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { listEvents } from "@/lib/api/campus";
import type { CampusEvent } from "@/lib/api/types";
import { cardSurface, container } from "@/lib/styles";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Campus Events — CampusFind" },
      {
        name: "description",
        content:
          "Hackathons, workshops, sports finals and cultural nights — every campus event with time, place and organiser.",
      },
      { property: "og:title", content: "Campus Events — CampusFind" },
      {
        property: "og:description",
        content: "Hackathons, workshops, sports and cultural events happening across campus.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventsPage,
});

function EventsPage() {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [category, setCategory] = useState("All");

  useEffect(() => {
    let active = true;
    listEvents().then((data) => active && setEvents(data));
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(events.map((e) => e.category)))],
    [events],
  );
  const results = events.filter((e) => category === "All" || e.category === category);

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className={`${container} flex-1 py-10 md:py-14`}>
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Events
          </p>
          <h1 className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[30px] md:text-[38px]">
            What's happening on campus.
          </h1>
          <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
            Hackathons, workshops, finals and cultural nights — all in one place.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter by event type">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`h-8 rounded-full border px-3.5 text-[12px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                category === c
                  ? "border-primary/50 bg-primary/12 text-foreground"
                  : "border-border text-muted-foreground hover:border-border-strong hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {results.map((event) => (
            <li
              key={event.id}
              className={`${cardSurface} p-5 transition-colors duration-200 hover:border-border-strong`}
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-[16px] font-semibold leading-snug tracking-[-0.015em]">
                  {event.title}
                </h2>
                <span className="shrink-0 rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  {event.category}
                </span>
              </div>
              <p className="mt-2 text-[13px] leading-[1.6] text-muted-foreground">
                {event.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays size={14} aria-hidden /> {event.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} aria-hidden /> {event.time}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} aria-hidden /> {event.location}
                </span>
              </div>
              <p className="mt-3 text-[12px] text-muted-foreground">By {event.organizer}</p>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </div>
  );
}
