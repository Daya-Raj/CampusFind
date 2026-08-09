/**
 * Shared style tokens for CampusFind.
 *
 * One source of truth for button, field and surface classes so every page
 * uses identical heights, radii, focus rings and hover behaviour.
 */

const btnBase =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-55";

/** Solid emerald action. */
export const btnPrimary = `${btnBase} bg-primary text-primary-foreground hover:brightness-110 hover:-translate-y-px active:translate-y-0 focus-visible:ring-primary/60`;

/** Outlined secondary action. */
export const btnGhost = `${btnBase} border border-border-strong text-foreground hover:bg-surface hover:border-primary/40 hover:-translate-y-px active:translate-y-0 focus-visible:ring-primary/40`;

/** Quiet tertiary action (nav-level). */
export const btnQuiet = `${btnBase} border border-border text-muted-foreground hover:text-foreground hover:border-border-strong focus-visible:ring-primary/40`;

/** Button sizes — the only three used across the app. */
export const btnSm = "h-9 px-4 text-[13px]";
export const btnMd = "h-11 px-5 text-sm";
export const btnLg = "h-11 px-6 text-sm";

/** Form control: identical height and focus treatment for every input type. */
export const fieldBase =
  "w-full rounded-xl border border-border bg-background/60 px-3.5 text-[14px] text-foreground placeholder:text-muted-foreground/70 transition-colors duration-200 hover:border-border-strong focus:border-primary/60 focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-primary/25";

export const fieldControl = `${fieldBase} h-11`;
export const fieldArea = `${fieldBase} py-2.5 resize-y`;

/** Card / panel surfaces. */
export const cardSurface = "rounded-2xl border border-border bg-card";
export const panelSurface = "rounded-2xl border border-border bg-surface";

/** Section rhythm. */
export const sectionPad = "border-t border-border/60 py-12 md:py-16";
export const container = "mx-auto w-full max-w-6xl px-5 sm:px-6";
