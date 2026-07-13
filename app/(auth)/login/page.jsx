"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiUser, FiLock, FiLoader } from "react-icons/fi";
import Logo from "@/components/ui/Logo";
import { brand, demoCredentials } from "@/lib/brand";

export default function LoginPage() {
  const router = useRouter();
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, password }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Login failed");
        setLoading(false);
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Try again.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="w-full max-w-md">
        <div className="mb-6 flex flex-col items-center text-center">
          <Logo size="lg" />
          <p className="mt-2 text-sm text-muted">{brand.tagline}</p>
        </div>

        <div className="rounded-2xl border border-bd bg-white p-8 shadow-sm">
          <h1 className="text-lg font-semibold text-ink">Partner sign in</h1>
          <p className="mt-1 text-sm text-muted">
            Enter your partner ID and password to continue.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Partner ID</label>
              <div className="flex items-center gap-2 rounded-lg border border-bd px-3 focus-within:border-brand">
                <FiUser className="text-muted" />
                <input
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  placeholder="IP134942"
                  className="w-full bg-transparent py-2.5 text-sm outline-none"
                  autoComplete="username"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-ink">Password</label>
              <div className="flex items-center gap-2 rounded-lg border border-bd px-3 focus-within:border-brand">
                <FiLock className="text-muted" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full bg-transparent py-2.5 text-sm outline-none"
                  autoComplete="current-password"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-lg bg-[var(--red-light)] px-3 py-2 text-sm text-[var(--red)]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brandd disabled:opacity-70"
            >
              {loading && <FiLoader className="animate-[spin_0.7s_linear_infinite]" />}
              {loading ? "Signing in" : "Sign in"}
            </button>
          </form>

          <div className="mt-5 rounded-lg bg-brandl px-3 py-2.5 text-xs text-ink">
            <p className="font-medium">Demo credentials</p>
            <p className="mt-0.5 text-muted">ID: {demoCredentials.id} &nbsp; Password: {demoCredentials.password}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
