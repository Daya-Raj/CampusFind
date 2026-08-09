import { createFileRoute, Link } from "@tanstack/react-router";
import heroImg from "@/assets/hero-belongings.jpg";
import walletImg from "@/assets/item-wallet.jpg";
import backpackImg from "@/assets/item-backpack.jpg";
import bottleImg from "@/assets/item-bottle.jpg";
import { Scout, ScoutNote } from "@/components/Scout";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import {
  btnGhost,
  btnLg,
  btnMd,
  btnPrimary,
  container,
  sectionPad,
} from "@/lib/styles";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusFind — Lost & Found, Solved for Campus" },
      {
        name: "description",
        content:
          "CampusFind brings every lost and found report on campus into one place. Post a report in under a minute and let Scout surface likely matches.",
      },
      { property: "og:title", content: "CampusFind — Lost & Found, Solved for Campus" },
      {
        property: "og:description",
        content:
          "One place for every lost and found report on campus. Scout compares reports so students get their things back faster.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
      {children}
    </p>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[460px] w-[900px] -translate-x-1/2 animate-ambient"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--color-amber-scout) 12%, transparent), transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div className={`${container} pb-14 pt-10 md:pb-16 md:pt-14`}>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted-foreground">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary" />
              Private beta · Select universities
            </p>
            <h1
              id="hero-title"
              className="mt-5 text-[34px] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[40px] md:text-[56px]"
            >
              Losing something shouldn&rsquo;t
              <br className="hidden sm:block" /> mean{" "}
              <span className="font-hand font-normal text-primary">losing hope.</span>
            </h1>
            <p className="mt-5 max-w-md text-[16px] leading-[1.6] text-muted-foreground">
              Every lost and found report on campus, in one place. Scout compares them so items
              get back to their owners faster.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/report-lost" className={`${btnPrimary} ${btnMd} shadow-lift`}>
                Report a lost item
              </Link>
              <Link to="/report-found" className={`${btnGhost} ${btnMd}`}>
                I found something
              </Link>
            </div>
            <div className="mt-7">
              <ScoutNote
                notes={[
                  "Reviewing today's reports.",
                  "Comparing 42 new items.",
                  "Two likely matches found.",
                  "Owner notified.",
                ]}
              />
            </div>
          </div>

          <div className="relative">
            <div
              className="relative overflow-hidden rounded-2xl border border-border-strong bg-surface"
              style={{ boxShadow: "var(--shadow-lift)" }}
            >
              <img
                src={heroImg}
                alt="A student's everyday belongings — backpack, wallet, laptop, water bottle, ID card, keys, earbuds and notebook — arranged on a dark linen surface under warm evening light."
                width={1600}
                height={1200}
                className="aspect-[4/3] w-full object-cover"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 55%, color-mix(in oklab, black 40%, transparent))",
                }}
              />
              <div className="absolute inset-x-4 bottom-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-md">
                <div className="flex min-w-0 items-center gap-3">
                  <Scout size={34} />
                  <div className="min-w-0 leading-tight">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      Scout
                    </p>
                    <p className="truncate font-hand text-[15px] text-foreground/90">
                      3 likely matches near the library.
                    </p>
                  </div>
                </div>
                <span aria-hidden className="hidden h-2 w-2 rounded-full bg-primary sm:block" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", t: "Report the item", d: "A photo or short description is enough." },
    { n: "02", t: "Finders post too", d: "Anything picked up on campus lands here." },
    { n: "03", t: "Scout compares", d: "Photos and details are matched automatically." },
    { n: "04", t: "Confirm ownership", d: "A private question verifies the owner." },
    { n: "05", t: "Collect on campus", d: "Hand over at an approved campus point." },
  ];
  return (
    <section id="how" className={sectionPad} aria-labelledby="how-title">
      <div className={container}>
        <div className="mb-8 flex flex-col items-start justify-between gap-3 md:flex-row md:items-end">
          <div>
            <SectionLabel>How it works</SectionLabel>
            <h2
              id="how-title"
              className="mt-3 max-w-xl text-[26px] font-semibold leading-[1.12] tracking-[-0.025em] sm:text-[28px] md:text-[34px]"
            >
              From lost to returned in five steps.
            </h2>
          </div>
          <p className="max-w-xs text-[14px] leading-[1.6] text-muted-foreground">
            A short, safe process built for how campuses actually work.
          </p>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 md:grid-cols-5">
          {steps.map((s) => (
            <li key={s.n} className="bg-surface p-5 sm:p-6">
              <p className="text-[11px] font-medium tracking-[0.18em] text-primary">{s.n}</p>
              <h3 className="mt-4 text-[15px] font-medium text-foreground">{s.t}</h3>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TrustSection() {
  const items = [
    { t: "Verified students", d: "Only enrolled students can post or respond." },
    { t: "Private conversations", d: "Messages stay one-to-one. Nothing is public." },
    { t: "Ownership checks", d: "Claim questions confirm the rightful owner." },
    { t: "Active moderation", d: "Reports are reviewed and misuse is removed." },
    { t: "Assisted matching", d: "Scout compares across thousands of reports." },
    { t: "Approved handovers", d: "Pickups happen at recognised campus locations." },
  ];
  return (
    <section id="trust" className={sectionPad} aria-labelledby="trust-title">
      <div className={container}>
        <div className="max-w-2xl">
          <SectionLabel>Trust &amp; safety</SectionLabel>
          <h2
            id="trust-title"
            className="mt-3 text-[26px] font-semibold leading-[1.12] tracking-[-0.025em] sm:text-[28px] md:text-[34px]"
          >
            Built around trust from day one.
          </h2>
          <p className="mt-3 max-w-lg text-[15px] leading-[1.65] text-muted-foreground">
            Reports, matches and messages are designed to protect privacy while getting items back
            to their owners.
          </p>
        </div>

        <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {items.map((f) => (
            <li key={f.t} className="bg-surface p-5 sm:p-6">
              <span
                aria-hidden
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border-strong text-primary"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <h3 className="mt-4 text-[15px] font-medium">{f.t}</h3>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-muted-foreground">{f.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function RecentReports() {
  const cards = [
    { img: walletImg, tag: "Found", where: "Central Library · 2nd floor", when: "20 min ago", title: "Brown leather wallet" },
    { img: backpackImg, tag: "Lost", where: "Humanities Block · bench", when: "1h ago", title: "Brown canvas backpack" },
    { img: bottleImg, tag: "Found", where: "Engineering · Lab 3", when: "3h ago", title: "Black insulated bottle" },
  ];
  return (
    <section className={sectionPad} aria-labelledby="recent-title">
      <div className={container}>
        <div className="mb-7 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
          <div className="min-w-0">
            <SectionLabel>Live on campus</SectionLabel>
            <h2
              id="recent-title"
              className="mt-3 text-[22px] font-semibold leading-[1.15] tracking-[-0.025em] sm:text-[24px] md:text-[30px]"
            >
              Recently reported across campus.
            </h2>
          </div>
          <a
            href="#"
            className="hidden shrink-0 rounded text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:inline"
          >
            Browse all →
          </a>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <li key={c.title}>
              <article
                className="group h-full overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-border-strong"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.title}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex h-5 items-center rounded-full px-2 text-[10px] font-medium uppercase tracking-wider ${
                        c.tag === "Found"
                          ? "bg-primary/15 text-primary"
                          : "bg-amber-scout/15 text-amber-scout"
                      }`}
                    >
                      {c.tag}
                    </span>
                    <span className="text-[11px] text-muted-foreground">{c.when}</span>
                  </div>
                  <h3 className="mt-3 text-[15px] font-medium leading-snug">{c.title}</h3>
                  <p className="mt-1 text-[13px] text-muted-foreground">{c.where}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ScoutSection() {
  return (
    <section id="scout" className={sectionPad} aria-labelledby="scout-title">
      <div className={container}>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div
            className="rounded-2xl border border-border-strong bg-surface p-6 md:p-8"
            style={{ boxShadow: "var(--shadow-lift)" }}
          >
            <div className="flex items-center gap-4">
              <Scout size={56} mood="happy" />
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  Scout
                </p>
                <p className="text-[15px] font-medium">Matching in progress</p>
              </div>
            </div>
            <ul className="mt-6 space-y-2.5">
              {[
                "Reviewing 18 new library reports.",
                "Comparing backpack colour and brand.",
                "Wallet matches a report from Tuesday.",
                "Match confidence: high.",
              ].map((n, i) => (
                <li
                  key={n}
                  className="animate-rise rounded-xl border border-border bg-background/40 px-4 py-3 font-hand text-[15px] text-foreground/90"
                  style={{ animationDelay: `${i * 120}ms` }}
                >
                  {n}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionLabel>Meet Scout</SectionLabel>
            <h2
              id="scout-title"
              className="mt-3 text-[26px] font-semibold leading-[1.12] tracking-[-0.025em] sm:text-[28px] md:text-[34px]"
            >
              Finding matches behind the scenes.
            </h2>
            <p className="mt-3 max-w-lg text-[15px] leading-[1.65] text-muted-foreground">
              Scout compares photos and descriptions to surface likely matches. People still make
              every decision.
            </p>
            <ul className="mt-6 space-y-4">
              {[
                ["Ranked by confidence", "Matches are scored, never guessed."],
                ["Students stay in control", "Scout suggests. People confirm every claim."],
                ["Quiet by default", "You hear from us only when a match is real."],
              ].map(([t, d]) => (
                <li key={t} className="flex items-start gap-4">
                  <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <div>
                    <h3 className="text-[14px] font-medium">{t}</h3>
                    <p className="mt-1 text-[13px] leading-[1.6] text-muted-foreground">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ClosingCTA() {
  return (
    <section className={sectionPad} aria-labelledby="cta-title">
      <div className="mx-auto w-full max-w-3xl px-5 text-center sm:px-6">
        <div className="flex justify-center">
          <Scout size={56} mood="happy" />
        </div>
        <h2
          id="cta-title"
          className="mt-5 text-[22px] font-semibold leading-[1.15] tracking-[-0.025em] sm:text-[24px] md:text-[32px]"
        >
          Bring CampusFind to your university.
        </h2>
        <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
          We&rsquo;re onboarding a small group of campuses ahead of the public launch.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link to="/report-lost" className={`${btnPrimary} ${btnLg} shadow-lift`}>
            Get started
          </Link>
          <button type="button" className={`${btnGhost} ${btnLg}`}>
            Talk to our team
          </button>
        </div>
      </div>
    </section>
  );
}

function Landing() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <TrustSection />
        <RecentReports />
        <ScoutSection />
        <ClosingCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
