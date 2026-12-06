"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const TEST_ACCOUNTS = [
  {
    label: "Lead Admin (NexVigil)",
    email: "admin@nexvigil.io",
    passphrase: "NexVigil#2026!Lead",
    mfaCode: "739204",
  },
  {
    label: "Company A (Acme Corp)",
    email: "analyst@acme-corp.com",
    passphrase: "AcmeShield#2026",
    mfaCode: "518492",
  },
  {
    label: "Company B (FinTech UK)",
    email: "audit@fintech-uk.co.uk",
    passphrase: "FinTechGuard#2026",
    mfaCode: "604183",
  },
];

export default function LoginPage() {
  const [email, setEmail] = useState("admin@nexvigil.io");
  const [passphrase, setPassphrase] = useState("NexVigil#2026!Lead");
  const [mfaCode, setMfaCode] = useState("739204");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/auth/login", { method: "DELETE" }).catch(() => {});
  }, []);

  function applyAccount(acc: (typeof TEST_ACCOUNTS)[number]) {
    setEmail(acc.email);
    setPassphrase(acc.passphrase);
    setMfaCode(acc.mfaCode);
    setError(null);
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, passphrase, mfaCode }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Authentication rejected.");
        setLoading(false);
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const nextPath = params.get("next");
      const target =
        nextPath && nextPath.startsWith("/dashboard") ? nextPath : "/dashboard";

      window.location.assign(target);
    } catch {
      setError("Network error contacting Zero-Trust Gateway.");
      setLoading(false);
    }
  }

  return (
    <div
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#040812] px-4 text-slate-100"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.06) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      <div className="relative z-10 mb-5 flex w-full max-w-md items-center justify-between text-xs">
        <Link
          href="/"
          className="font-semibold text-slate-300 transition hover:text-cyan-300"
        >
          ← Back to NexVigil
        </Link>
        <span className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-emerald-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          ZERO-TRUST GATEWAY
        </span>
      </div>

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-cyan-400/25 bg-[#070f24]/95 p-8 shadow-[0_0_50px_rgba(6,182,212,0.12)] backdrop-blur-md">
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-cyan-400/40 bg-cyan-400/15 px-3.5 py-1 font-mono text-[10px] font-extrabold tracking-wider text-cyan-300">
            SOC ANALYST AUTH
          </span>
          <span className="font-mono text-[11px] font-semibold text-slate-400">
            TLS 1.3 <span className="text-slate-600">/</span>{" "}
            <span className="text-cyan-400">AES-256</span>
          </span>
        </div>

        <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-white">
          Sign in to Command Centre
        </h1>
        <p className="mt-2 text-xs leading-relaxed text-slate-400">
          Verify your operator credentials and hardware MFA token to establish
          an encrypted telemetry session.
        </p>

        <div className="mt-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Select Operator / Company Profile
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {TEST_ACCOUNTS.map((acc) => (
              <button
                key={acc.email}
                type="button"
                onClick={() => applyAccount(acc)}
                className={
                  "rounded-lg border px-2.5 py-1 font-mono text-[10px] font-semibold transition " +
                  (email === acc.email
                    ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                    : "border-slate-800 bg-[#0b1736] text-slate-400 hover:border-slate-700 hover:text-white")
                }
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleLogin} className="mt-5 space-y-4">
          <div>
            <label className="block font-mono text-[10px] font-bold uppercase tracking-widest text-slate-300">
              OPERATOR EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-[#0b1736] px-4 py-2.5 text-sm text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] font-bold uppercase tracking-widest text-slate-300">
              ACCESS PASSPHRASE
            </label>
            <input
              type="password"
              value={passphrase}
              onChange={(e) => setPassphrase(e.target.value)}
              required
              className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-[#0b1736] px-4 py-2.5 text-sm text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="block font-mono text-[10px] font-bold uppercase tracking-widest text-slate-300">
                6-DIGIT HARDWARE MFA TOKEN
              </label>
              <span className="font-mono text-[10px] font-semibold text-cyan-400">
                YubiKey / TOTP
              </span>
            </div>
            <input
              type="text"
              maxLength={6}
              value={mfaCode}
              onChange={(e) => setMfaCode(e.target.value)}
              required
              className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-[#0b1736] px-4 py-2.5 font-mono text-sm tracking-[0.25em] text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-xl bg-gradient-to-r from-cyan-400 to-teal-300 py-3.5 text-xs font-extrabold tracking-wide text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.35)] transition hover:brightness-110 disabled:opacity-60"
          >
            {loading
              ? "Verifying Zero-Trust Session..."
              : "Authenticate & Enter SOC →"}
          </button>
        </form>
      </div>
    </div>
  );
}