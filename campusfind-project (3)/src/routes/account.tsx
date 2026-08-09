import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useAuth } from "@/lib/auth";
import { updateCurrentUser } from "@/lib/api/users";
import {
  btnGhost,
  btnMd,
  btnPrimary,
  btnSm,
  cardSurface,
  container,
  fieldControl,
} from "@/lib/styles";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Your Profile — CampusFind" },
      {
        name: "description",
        content:
          "Manage your CampusFind display name and profile photo. Your VIT email, student ID and role stay verified and read-only.",
      },
      { property: "og:title", content: "Your Profile — CampusFind" },
      {
        property: "og:description",
        content: "Manage your display name and photo. VIT email, ID and role stay read-only.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  const { user, isAuthenticated, status, refresh } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [imageUrl, setImageUrl] = useState(user?.profileImageUrl ?? "");
  const [saving, setSaving] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await updateCurrentUser({ fullName, profileImageUrl: imageUrl || undefined });
      await refresh();
      toast.success("Profile updated");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not update your profile");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className={`${container} flex-1 py-10 md:py-14`}>
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Profile
          </p>
          <h1 className="mt-3 text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] sm:text-[30px] md:text-[38px]">
            Your CampusFind account.
          </h1>
        </div>

        {status === "loading" ? (
          <p className="mt-8 text-[14px] text-muted-foreground">Loading your profile…</p>
        ) : !isAuthenticated || !user ? (
          <div className={`${cardSurface} mt-8 max-w-xl p-6`}>
            <h2 className="text-[16px] font-semibold tracking-[-0.015em]">Sign in to continue</h2>
            <p className="mt-2 text-[13px] leading-[1.65] text-muted-foreground">
              Profiles are tied to your verified VIT-AP student email. Sign in to view and update
              your details.
            </p>
            <Link to="/auth" className={`${btnPrimary} ${btnSm} mt-5`}>
              Sign in
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className={`${cardSurface} mt-8 max-w-xl p-6`}>
            <div className="grid gap-5">
              <div>
                <label htmlFor="fullName" className="text-[13px] font-medium">
                  Full name
                </label>
                <input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`${fieldControl} mt-2`}
                  required
                />
              </div>
              <div>
                <label htmlFor="imageUrl" className="text-[13px] font-medium">
                  Profile image URL
                </label>
                <input
                  id="imageUrl"
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://…"
                  className={`${fieldControl} mt-2`}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <ReadOnly label="VIT email" value={user.email} />
                <ReadOnly label="Student ID" value={user.studentId ?? "—"} />
                <ReadOnly label="Role" value={user.role} />
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <button type="submit" disabled={saving} className={`${btnPrimary} ${btnMd}`}>
                {saving ? "Saving…" : "Save changes"}
              </button>
              <button
                type="button"
                className={`${btnGhost} ${btnMd}`}
                onClick={() => {
                  setFullName(user.fullName);
                  setImageUrl(user.profileImageUrl ?? "");
                }}
              >
                Reset
              </button>
            </div>
          </form>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

function ReadOnly({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{label}</p>
      <p className="mt-1.5 truncate text-[13px]" title={value}>
        {value}
      </p>
    </div>
  );
}
