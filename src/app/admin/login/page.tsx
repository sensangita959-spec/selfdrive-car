"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertTriangle, ArrowLeft, Loader2, Lock, ShieldCheck } from "lucide-react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";

function AdminLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabaseReady = isSupabaseConfigured();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(() => {
    if (searchParams.get("error") === "unauthorized") {
      return "Access denied. This account is not registered as an active showroom administrator.";
    }
    return null;
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setError("Supabase is not configured. Add credentials to .env.local first.");
      return;
    }

    if (!email.trim() || !password) {
      setError("Please enter both your administrator email and password.");
      return;
    }

    setLoading(true);
    try {
      const { data: authData, error: authError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (authError || !authData.user) {
        setError(authError?.message || "Invalid email or password.");
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("admin_profiles")
        .select("id, is_active, role")
        .eq("id", authData.user.id)
        .maybeSingle();

      if (
        profileError ||
        !profile ||
        !profile.is_active ||
        !["admin", "super_admin"].includes(profile.role)
      ) {
        await supabase.auth.signOut();
        setError(
          "Unauthorized account. Only active showroom administrators listed in admin_profiles may access this dashboard."
        );
        return;
      }

      const redirectTarget = searchParams.get("redirectedFrom") || "/admin";
      router.push(redirectTarget);
      router.refresh();
    } catch {
      setError("Authentication request failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-obsidian-950 bg-obsidian-radial px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ivory-300/75 transition hover:text-gold-300"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Showroom</span>
        </Link>

        <div className="rounded-2xl border border-gold-500/25 bg-obsidian-900/95 p-8 shadow-card">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold-500/40 bg-gold-500/10 text-gold-300">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                Restricted Access
              </p>
              <h1 className="font-display text-2xl font-semibold text-ivory-50">
                Showroom Admin Portal
              </h1>
            </div>
          </div>

          {!supabaseReady ? (
            <div className="mt-6 space-y-4 rounded-xl border border-amber-500/35 bg-amber-950/35 p-5 text-sm text-amber-100">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <h2 className="font-semibold text-amber-200">
                    Supabase Configuration Required
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-amber-100/80">
                    Admin authentication and database management require live Supabase credentials. Add{" "}
                    <code className="rounded bg-black/40 px-1 py-0.5">
                      NEXT_PUBLIC_SUPABASE_URL
                    </code>{" "}
                    and{" "}
                    <code className="rounded bg-black/40 px-1 py-0.5">
                      NEXT_PUBLIC_SUPABASE_ANON_KEY
                    </code>{" "}
                    to your <code className="rounded bg-black/40 px-1 py-0.5">.env.local</code> file, run{" "}
                    <code className="rounded bg-black/40 px-1 py-0.5">supabase/schema.sql</code>, and register an admin user in{" "}
                    <code className="rounded bg-black/40 px-1 py-0.5">admin_profiles</code>.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80"
                >
                  Administrator Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@yourshowroom.com"
                  className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-300/35 focus:border-gold-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-300/35 focus:border-gold-500 focus:outline-none"
                />
              </div>

              {error && (
                <div className="rounded-xl border border-rose-500/35 bg-rose-950/50 px-4 py-3 text-xs leading-relaxed text-rose-200">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold-gradient px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-obsidian-950 shadow-gold transition hover:opacity-95 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Verifying Credentials...
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" />
                    Sign In to Dashboard
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-obsidian-950 text-ivory-300">
          Loading portal...
        </div>
      }
    >
      <AdminLoginContent />
    </Suspense>
  );
}
