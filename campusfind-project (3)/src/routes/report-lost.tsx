import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { ReportForm } from "@/components/ReportForm";
import { container } from "@/lib/styles";

export const Route = createFileRoute("/report-lost")({
  head: () => ({
    meta: [
      { title: "Report a Lost Item — CampusFind" },
      {
        name: "description",
        content:
          "Lost something on campus? File a report in under a minute and let Scout compare it against everything handed in.",
      },
      { property: "og:title", content: "Report a Lost Item — CampusFind" },
      {
        property: "og:description",
        content:
          "File a lost item report in under a minute. Scout compares it against everything handed in across campus.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReportLostPage,
});

function ReportLostPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className={`${container} flex-1 py-10 md:py-14`}>
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Lost item
          </p>
          <h1 className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[30px] md:text-[38px]">
            Tell us what you lost.
          </h1>
          <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
            The more detail you add, the better Scout can match your report against items handed in
            across campus.
          </p>
        </div>
        <div className="mt-8">
          <ReportForm mode="lost" />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
