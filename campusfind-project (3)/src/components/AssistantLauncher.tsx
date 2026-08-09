import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

/**
 * Floating entry point to the campus assistant. The chat surface itself lives
 * at /assistant and will be wired to the Python/LangGraph service.
 */
export function AssistantLauncher() {
  return (
    <Link
      to="/assistant"
      aria-label="Open the CampusFind assistant"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2 rounded-full border border-border-strong bg-card px-4 text-[13px] font-medium text-foreground shadow-lift transition-all duration-200 hover:-translate-y-px hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:bottom-6 sm:right-6"
    >
      <Sparkles size={16} className="text-primary" aria-hidden />
      <span className="hidden sm:inline">Ask Scout</span>
    </Link>
  );
}
