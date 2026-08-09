import { useEffect, useState } from "react";
import scoutImg from "@/assets/scout.png";

/**
 * Scout — CampusFind's matching assistant.
 * Rendered from a single character asset so it stays consistent everywhere.
 */
export function Scout({
  size = 44,
  mood = "idle",
}: {
  size?: number;
  mood?: "idle" | "thinking" | "happy";
}) {
  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center animate-breathe"
      style={{ width: size, height: size }}
      aria-hidden
    >
      <div
        className="absolute inset-0 rounded-full animate-ambient"
        style={{
          background:
            "radial-gradient(closest-side, color-mix(in oklab, var(--color-primary) 26%, transparent), transparent 70%)",
          filter: "blur(10px)",
        }}
      />
      <img
        src={scoutImg}
        alt=""
        width={size}
        height={size}
        className="relative h-full w-full object-contain"
        style={{
          filter:
            mood === "happy"
              ? "drop-shadow(0 6px 14px color-mix(in oklab, var(--color-primary) 30%, transparent))"
              : "drop-shadow(0 4px 10px color-mix(in oklab, black 35%, transparent))",
        }}
      />
    </div>
  );
}

/** Scout's Desk — a short status line that quietly cycles. */
export function ScoutNote({
  notes,
  intervalMs = 2600,
  className = "",
}: {
  notes: string[];
  intervalMs?: number;
  className?: string;
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % notes.length), intervalMs);
    return () => clearInterval(t);
  }, [notes.length, intervalMs]);

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <Scout size={30} />
      <span
        key={i}
        className="font-hand text-[15px] text-muted-foreground animate-rise"
        style={{ animationDuration: "0.5s" }}
      >
        {notes[i]}
      </span>
    </div>
  );
}
