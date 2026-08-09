import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { MessageSquare, ThumbsUp } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { listPosts } from "@/lib/api/campus";
import type { CommunityPost, PostCategory } from "@/lib/api/types";
import { cardSurface, container } from "@/lib/styles";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community Board — CampusFind" },
      {
        name: "description",
        content:
          "Ask, answer and announce. A single campus board for general chatter, lost and found, events and help requests.",
      },
      { property: "og:title", content: "Community Board — CampusFind" },
      {
        property: "og:description",
        content: "One campus board for chatter, lost and found, events and help requests.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CommunityPage,
});

const CATEGORIES: (PostCategory | "ALL")[] = [
  "ALL",
  "GENERAL",
  "LOST_FOUND",
  "EVENT",
  "HELP",
  "ANNOUNCEMENT",
];

const label = (c: PostCategory | "ALL") =>
  c === "ALL" ? "All" : c.replace("_", " ").toLowerCase().replace(/^./, (m) => m.toUpperCase());

function CommunityPage() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [category, setCategory] = useState<PostCategory | "ALL">("ALL");

  useEffect(() => {
    let active = true;
    listPosts().then((data) => active && setPosts(data));
    return () => {
      active = false;
    };
  }, []);

  const results = posts.filter((p) => category === "ALL" || p.category === category);

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className={`${container} flex-1 py-10 md:py-14`}>
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Community
          </p>
          <h1 className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[30px] md:text-[38px]">
            Ask, answer, announce.
          </h1>
          <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
            One board for the questions and updates that keep campus moving.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter posts by category">
          {CATEGORIES.map((c) => (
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
              {label(c)}
            </button>
          ))}
        </div>

        <ul className="mt-6 grid gap-3">
          {results.map((post) => (
            <li
              key={post.id}
              className={`${cardSurface} p-5 transition-colors duration-200 hover:border-border-strong`}
            >
              <div className="flex flex-wrap items-center gap-2 text-[12px] text-muted-foreground">
                <span className="rounded-full border border-border px-2 py-0.5 text-[10px] uppercase tracking-[0.12em]">
                  {label(post.category)}
                </span>
                <span>{post.author}</span>
              </div>
              <h2 className="mt-2.5 text-[16px] font-semibold leading-snug tracking-[-0.015em]">
                {post.title}
              </h2>
              <p className="mt-1.5 text-[13px] leading-[1.65] text-muted-foreground">
                {post.content}
              </p>
              <div className="mt-3.5 flex gap-4 text-[12px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <ThumbsUp size={14} aria-hidden /> {post.likes}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MessageSquare size={14} aria-hidden /> {post.comments}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </div>
  );
}
