import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useAuth } from "@/lib/auth";
import { listEvents, listLostFoundItems, listPosts } from "@/lib/api/campus";
import { btnPrimary, btnSm, cardSurface, container } from "@/lib/styles";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Console — CampusFind" },
      {
        name: "description",
        content:
          "Moderation overview for CampusFind admins: report volume, event listings and community posts at a glance.",
      },
      { property: "og:title", content: "Admin Console — CampusFind" },
      {
        property: "og:description",
        content: "Moderation overview: report volume, events and community posts at a glance.",
      },
      { property: "og:type", content: "website" },
      { name: "robots", content: "noindex" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { isAdmin, isAuthenticated, status } = useAuth();
  const [counts, setCounts] = useState({ items: 0, events: 0, posts: 0 });

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    void Promise.all([listLostFoundItems(), listEvents(), listPosts()]).then(
      ([items, events, posts]) =>
        active && setCounts({ items: items.length, events: events.length, posts: posts.length }),
    );
    return () => {
      active = false;
    };
  }, [isAdmin]);

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className={`${container} flex-1 py-10 md:py-14`}>
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Admin
          </p>
          <h1 className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[30px] md:text-[38px]">
            Moderation console.
          </h1>
        </div>

        {status === "loading" ? (
          <p className="mt-8 text-[14px] text-muted-foreground">Checking your access…</p>
        ) : !isAdmin ? (
          <div className={`${cardSurface} mt-8 max-w-xl p-6`}>
            <h2 className="text-[16px] font-semibold tracking-[-0.015em]">Admins only</h2>
            <p className="mt-2 text-[13px] leading-[1.65] text-muted-foreground">
              This console is limited to accounts with the admin role.
            </p>
            {!isAuthenticated && (
              <Link to="/auth" className={`${btnPrimary} ${btnSm} mt-5`}>
                Sign in
              </Link>
            )}
          </div>
        ) : (
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <Stat label="Lost & found reports" value={counts.items} />
            <Stat label="Events listed" value={counts.events} />
            <Stat label="Community posts" value={counts.posts} />
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className={`${cardSurface} p-5`}>
      <p className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{label}</p>
      <p className="mt-2 text-[28px] font-semibold tracking-[-0.03em]">{value}</p>
    </div>
  );
}
