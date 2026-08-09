import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useAuth } from "@/lib/auth";
import { VIT_EMAIL_DOMAIN, isVitStudentEmail } from "@/lib/api/auth";
import { btnMd, btnPrimary, cardSurface, container, fieldControl } from "@/lib/styles";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — CampusFind" },
      {
        name: "description",
        content:
          "Sign in or create your CampusFind account with your VIT-AP student email to report items, post and get match alerts.",
      },
      { property: "og:title", content: "Sign in — CampusFind" },
      {
        property: "og:description",
        content: "Sign in with your VIT-AP student email to report, post and get match alerts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const { signIn, signUp, backendReady } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isVitStudentEmail(email)) {
      toast.error(`Use your student email ending in ${VIT_EMAIL_DOMAIN}`);
      return;
    }
    setPending(true);
    try {
      if (mode === "login") await signIn(email, password);
      else await signUp(fullName, email, password);
      toast.success(mode === "login" ? "Welcome back" : "Account created");
      void navigate({ to: "/" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <SiteHeader />
      <main className={`${container} flex flex-1 items-start justify-center py-12 md:py-16`}>
        <div className="w-full max-w-md">
          <h1 className="text-[26px] font-semibold leading-[1.15] tracking-[-0.03em] md:text-[30px]">
            {mode === "login" ? "Welcome back." : "Create your account."}
          </h1>
          <p className="mt-2.5 text-[14px] leading-[1.65] text-muted-foreground">
            CampusFind is for verified students. Use your{" "}
            <span className="text-foreground">{VIT_EMAIL_DOMAIN}</span> address.
          </p>

          <div
            className="mt-6 inline-flex rounded-full border border-border p-1"
            role="tablist"
            aria-label="Authentication mode"
          >
            {(["login", "register"] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => setMode(m)}
                className={`h-8 rounded-full px-4 text-[13px] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                  mode === m ? "bg-primary/12 text-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {m === "login" ? "Sign in" : "Register"}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className={`${cardSurface} mt-4 grid gap-4 p-6`}>
            {mode === "register" && (
              <div>
                <label htmlFor="name" className="text-[13px] font-medium">
                  Full name
                </label>
                <input
                  id="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  autoComplete="name"
                  className={`${fieldControl} mt-2`}
                />
              </div>
            )}
            <div>
              <label htmlFor="email" className="text-[13px] font-medium">
                Student email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder={`you${VIT_EMAIL_DOMAIN}`}
                className={`${fieldControl} mt-2`}
              />
            </div>
            <div>
              <label htmlFor="password" className="text-[13px] font-medium">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                className={`${fieldControl} mt-2`}
              />
            </div>
            <button type="submit" disabled={pending} className={`${btnPrimary} ${btnMd} mt-1`}>
              {pending ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}
            </button>
            {!backendReady && (
              <p className="text-[12px] leading-[1.6] text-muted-foreground">
                Accounts activate once the CampusFind service is connected.
              </p>
            )}
          </form>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
