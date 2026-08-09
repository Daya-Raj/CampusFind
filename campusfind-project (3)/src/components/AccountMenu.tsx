import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { LogOut, Shield, User as UserIcon } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { btnPrimary, btnSm } from "@/lib/styles";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

/** Session-aware header affordance: sign in link, or an account menu. */
export function AccountMenu() {
  const { user, isAuthenticated, isAdmin, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!isAuthenticated || !user) {
    return (
      <Link to="/auth" className={`${btnPrimary} ${btnSm}`}>
        Sign in
      </Link>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Account menu"
        aria-expanded={open}
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-surface text-[12px] font-medium text-foreground transition-colors hover:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        {user.profileImageUrl ? (
          <img src={user.profileImageUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          initials(user.fullName) || <UserIcon size={16} aria-hidden />
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-lift">
          <div className="border-b border-border px-4 py-3">
            <p className="truncate text-[13px] font-medium">{user.fullName}</p>
            <p className="truncate text-[12px] text-muted-foreground">{user.email}</p>
          </div>
          <Link
            to="/account"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
          >
            <UserIcon size={15} aria-hidden /> Profile
          </Link>
          {isAdmin && (
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
            >
              <Shield size={15} aria-hidden /> Admin
            </Link>
          )}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              signOut();
            }}
            className="flex w-full items-center gap-2.5 border-t border-border px-4 py-2.5 text-left text-[13px] text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
          >
            <LogOut size={15} aria-hidden /> Sign out
          </button>
        </div>
      )}
    </div>
  );
}
