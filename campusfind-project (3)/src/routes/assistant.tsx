import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { Scout } from "@/components/Scout";
import { askAssistant, type AssistantMessage } from "@/lib/api/campus";
import { btnPrimary, btnMd, cardSurface, container, fieldControl } from "@/lib/styles";

export const Route = createFileRoute("/assistant")({
  head: () => ({
    meta: [
      { title: "Ask Scout — CampusFind Assistant" },
      {
        name: "description",
        content:
          "Ask Scout where a building is, what's happening this week, or whether your lost item has turned up.",
      },
      { property: "og:title", content: "Ask Scout — CampusFind Assistant" },
      {
        property: "og:description",
        content: "Ask Scout about places, events and whether your lost item has turned up.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AssistantPage,
});

const SUGGESTIONS = [
  "Where is the ATM on campus?",
  "What's happening this weekend?",
  "Has anyone handed in a black backpack?",
];

function AssistantPage() {
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);

  async function send(question: string) {
    if (!question.trim() || pending) return;
    const next: AssistantMessage[] = [...messages, { role: "user", content: question }];
    setMessages(next);
    setInput("");
    setPending(true);
    try {
      const { answer } = await askAssistant(question, messages);
      setMessages([...next, { role: "assistant", content: answer }]);
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content:
            "I'm not connected to the campus assistant service yet. Once it's live, I'll answer questions about places, events and lost items here.",
        },
      ]);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className={`${container} flex-1 py-10 md:py-14`}>
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Assistant
          </p>
          <h1 className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[30px] md:text-[38px]">
            Ask Scout anything about campus.
          </h1>
          <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">
            Places, events, community threads and open reports — one question at a time.
          </p>
        </div>

        <div className={`${cardSurface} mt-8 max-w-2xl p-5 sm:p-6`}>
          <div className="flex min-h-40 flex-col gap-4">
            {messages.length === 0 && (
              <div className="flex items-center gap-4">
                <Scout size={64} />
                <p className="text-[13px] leading-[1.65] text-muted-foreground">
                  Start with a question — or try one of these.
                </p>
              </div>
            )}
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13px] leading-[1.65] ${
                  m.role === "user"
                    ? "self-end bg-primary/12 text-foreground"
                    : "self-start bg-surface text-muted-foreground"
                }`}
              >
                {m.content}
              </div>
            ))}
            {pending && (
              <p className="self-start text-[12px] text-muted-foreground">Scout is thinking…</p>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => void send(s)}
                className="h-8 rounded-full border border-border px-3.5 text-[12px] text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                {s}
              </button>
            ))}
          </div>

          <form
            className="mt-4 flex flex-col gap-2 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Scout…"
              aria-label="Ask Scout a question"
              className={fieldControl}
            />
            <button type="submit" disabled={pending} className={`${btnPrimary} ${btnMd}`}>
              Send
            </button>
          </form>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
