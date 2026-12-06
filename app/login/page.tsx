"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string>("soc@nexvigil.io");
  const [password, setPassword] = useState<string>("••••••••••••");
  const [mfaCode, setMfaCode] = useState<string>("482910");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);

  function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim() || !password.trim()) {
      setErrorMessage("Enter valid SOC operator credentials.");
      return;
    }

    if (mfaCode.trim().length !== 6) {
      setErrorMessage("Enter a valid 6-digit hardware MFA token.");
      return;
    }

    setIsAuthenticating(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 600);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-6">
      {/* Top Bar */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/20">
            <svg
              className="h-5 w-5 text-slate-950"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-white">NexVigil</span>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-cyan-400">
              Zero-Trust Gateway
            </p>
          </div>
        </Link>

        <Link
          href="/"
          className="text-xs font-medium text-slate-400 hover:text-cyan-300 transition"
        >
          ← Back to Portal
        </Link>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-md mx-auto my-12">
        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/70 p-8 backdrop-blur-xl shadow-2xl">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-[11px] font-medium text-cyan-300">
              SOC Analyst Authentication
            </span>
            <span className="text-[11px] font-mono text-slate-500">TLS 1.3</span>
          </div>

          <h1 className="mt-5 text-2xl font-bold tracking-tight text-white">
            Sign in to Command Centre
          </h1>
          <p className="mt-1.5 text-xs text-slate-400">
            Verify your operator identity and hardware MFA token to access live telemetry.
          </p>

          {errorMessage && (
            <div className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-300">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSignIn} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300">
                Operator Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950 px-4 py-2.5 text-xs text-slate-100 focus:border-cyan-500/60 focus:outline-none"
                placeholder="soc@nexvigil.io"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Access Passphrase
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950 px-4 py-2.5 text-xs text-slate-100 focus:border-cyan-500/60 focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="block text-xs font-medium text-slate-300">
                  6-Digit Hardware MFA Token
                </label>
                <span className="text-[11px] text-cyan-400">YubiKey / TOTP</span>
              </div>
              <input
                type="text"
                maxLength={6}
                value={mfaCode}
                onChange={(e) => setMfaCode(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950 px-4 py-2.5 font-mono text-sm tracking-widest text-cyan-300 focus:border-cyan-500/60 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isAuthenticating}
              className="mt-2 w-full rounded-xl bg-cyan-500 px-4 py-3 text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400 disabled:opacity-60"
            >
              {isAuthenticating ? "Verifying Zero-Trust Session..." : "Authenticate & Enter SOC →"}
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <p className="text-center text-xs text-slate-500">
        Authorized NexVigil Security Personnel Only • All sessions audited
      </p>
    </div>
  );
}