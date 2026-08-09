import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { ReportForm } from "@/components/ReportForm";
import { container } from "@/lib/styles";

export const Route = createFileRoute("/report-found")({
  head: () => ({
    meta: [
      { title: "Report a Found Item — CampusFind" },
      {
        name: "description",
        content:
          "Found something on campus? Post it with photos and details so Scout can match it to an open lost report.",
      },
      { property: "og:title", content: "Report a Found Item — CampusFind" },
      {
        property: "og:description",
        content:
          "Post what you found on campus. Scout compares it against open lost reports and helps confirm the owner.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReportFoundPage,
});

function ReportFoundPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className={`${container} flex-1 py-10 md:py-14`}>
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Found item
          </p>
          <h1 className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[30px] md:text-[38px]">
            Post what you found.
          </h1>
          <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
            Two minutes now saves someone their week. Add a photo and where you found it — Scout
            handles the rest.
          </p>
        </div>
        <div className="mt-8">
          <ReportForm mode="found" />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
