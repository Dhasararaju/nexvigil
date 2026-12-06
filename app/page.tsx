"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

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
  const router = useRouter();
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
        body: JSON.stringify({ email, passphrase, mfaCode }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Authentication rejected.");
        setLoading(false);
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Network error contacting Zero-Trust Gateway.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#040812] px-4 text-slate-100">
      <div className="mb-4 flex w-full max-w-md items-center justify-between text-xs">
        <Link
          href="/"
          className="font-semibold text-slate-400 transition hover:text-cyan-300"
        >
          ← Back to NexVigil
        </Link>
        <span className="font-mono text-[11px] font-bold text-emerald-400">
          ● ZERO-TRUST GATEWAY
        </span>
      </div>

      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#070d1f] p-7 shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[10px] font-bold text-cyan-300">
            SOC ANALYST AUTH
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            TLS 1.3 / AES-256
          </span>
        </div>

        <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-white">
          Sign in to Command Centre
        </h1>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
          Verify your operator credentials and hardware MFA token to establish
          an encrypted telemetry session.
        </p>

        <div className="mt-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
            Select Operator / Company Profile to Test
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
                    : "border-slate-800 bg-[#0b1228] text-slate-400 hover:border-slate-700 hover:text-white")
                }
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleLogin} className="mt-5 space-y-4">
          <div>
            <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
              OPERATOR EMAIL
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#0b1228] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
              ACCESS PASSPHRASE
            </label>
            <input
              type="password"
              value={passphrase}
              onChange={(e) => setPassphrase(e.target.value)}
              required
              className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#0b1228] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                6-DIGIT HARDWARE MFA TOKEN
              </label>
              <span className="font-mono text-[10px] text-cyan-400">
                YubiKey / TOTP
              </span>
            </div>
            <input
              type="text"
              maxLength={6}
              value={mfaCode}
              onChange={(e) => setMfaCode(e.target.value)}
              required
              className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#0b1228] px-3.5 py-2.5 font-mono text-sm tracking-widest text-white outline-none transition focus:border-cyan-400"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-cyan-400 py-3 text-xs font-extrabold text-slate-950 shadow-lg shadow-cyan-400/20 transition hover:bg-cyan-300 disabled:opacity-60"
          >
            {loading ? "Verifying Zero-Trust Session..." : "Authenticate & Enter SOC →"}
          </button>
        </form>
      </div>
    </div>
  );
}