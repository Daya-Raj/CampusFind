import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import logoImg from "@/assets/campusfind-logo.png";
import { ThemeToggle } from "@/components/ThemeToggle";
import { NotificationsMenu } from "@/components/NotificationsMenu";
import { AccountMenu } from "@/components/AccountMenu";
import { container } from "@/lib/styles";

export { btnPrimary, btnGhost, btnQuiet } from "@/lib/styles";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/lost-found", label: "Lost & Found" },
  { to: "/events", label: "Events" },
  { to: "/community", label: "Community" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className={`${container} flex h-16 items-center justify-between gap-4`}>
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          aria-label="CampusFind home"
        >
          <img src={logoImg} alt="" width={38} height={38} className="h-9 w-9 shrink-0 opacity-95" />
          <span className="truncate text-lg font-semibold tracking-tight">CampusFind</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 text-sm text-muted-foreground lg:flex"
        >
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-foreground" }}
              className="rounded transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <NotificationsMenu />
          <div className="hidden sm:block">
            <AccountMenu />
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 lg:hidden"
          >
            {open ? <X size={16} aria-hidden /> : <Menu size={16} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t border-border/60 lg:hidden">
          <ul className={`${container} grid gap-1 py-3`}>
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "text-foreground" }}
                  className="block rounded-xl px-3 py-2.5 text-[14px] text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="px-3 pt-2 sm:hidden">
              <AccountMenu />
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 py-7">
      <div
        className={`${container} flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row`}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <img src={logoImg} alt="" width={22} height={22} className="h-[22px] w-[22px] shrink-0 opacity-80" />
          <span className="truncate">CampusFind — lost and found for campus.</span>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-6">
          <Link to="/lost-found" className="rounded transition-colors hover:text-foreground">Lost &amp; Found</Link>
          <Link to="/events" className="rounded transition-colors hover:text-foreground">Events</Link>
          <Link to="/community" className="rounded transition-colors hover:text-foreground">Community</Link>
          <Link to="/assistant" className="rounded transition-colors hover:text-foreground">Assistant</Link>
        </nav>
      </div>
    </footer>
  );
}
