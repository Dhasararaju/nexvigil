"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("soc@nexvigil.io");
  const [passphrase, setPassphrase] = useState("••••••••••••");
  const [mfaToken, setMfaToken] = useState("482910");
  const [status, setStatus] = useState<"idle" | "verifying" | "granted">("idle");

  const handleAuthenticate = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== "idle") return;

    setStatus("verifying");
    setTimeout(() => {
      setStatus("granted");
      setTimeout(() => {
        router.push("/dashboard");
      }, 650);
    }, 900);
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#040812] px-4 text-slate-100 selection:bg-cyan-400/30">
      {/* Cyber Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_70%_65%_at_50%_50%,#000_60%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/15 blur-[130px]"
      />

      {/* Top Back Navigation */}
      <div className="relative z-10 mb-6 flex w-full max-w-md items-center justify-between text-xs text-slate-400">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 transition hover:text-cyan-400"
        >
          ← Back to NexVigil
        </Link>
        <span className="inline-flex items-center gap-1.5 font-mono text-emerald-400">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          ZERO-TRUST GATEWAY
        </span>
      </div>

      {/* Authentication Card */}
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-slate-800/90 bg-slate-950/85 p-8 shadow-[0_25px_80px_rgba(0,0,0,0.85)] backdrop-blur-xl">
        {/* Card Header */}
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-cyan-400/30 bg-cyan-950/50 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
            SOC ANALYST AUTH
          </span>
          <span className="font-mono text-xs text-slate-500">TLS 1.3 / AES-256</span>
        </div>

        <h1 className="mt-5 text-2xl font-bold tracking-tight text-white">
          Sign in to Command Centre
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">
          Verify your operator credentials and hardware MFA token to establish an
          encrypted telemetry session.
        </p>

        <form onSubmit={handleAuthenticate} className="mt-7 space-y-5">
          {/* Operator Email */}
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-slate-400">
              Operator Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
            />
          </div>

          {/* Access Passphrase */}
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-slate-400">
              Access Passphrase
            </label>
            <input
              type="password"
              required
              value={passphrase}
              onChange={(e) => setPassphrase(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
            />
          </div>

          {/* Hardware MFA Token */}
          <div>
            <div className="flex items-center justify-between">
              <label className="block text-xs font-medium uppercase tracking-wider text-slate-400">
                6-Digit Hardware MFA Token
              </label>
              <span className="font-mono text-[11px] text-cyan-400">
                YubiKey / TOTP
              </span>
            </div>
            <input
              type="text"
              required
              maxLength={6}
              value={mfaToken}
              onChange={(e) => setMfaToken(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-800 bg-slate-900/90 px-4 py-3 font-mono text-base tracking-[0.35em] text-cyan-300 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
            />
          </div>

          {/* Submit Button with Live Verification States */}
          <button
            type="submit"
            disabled={status !== "idle"}
            className={`mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold transition ${
              status === "granted"
                ? "bg-emerald-400 text-slate-950 shadow-[0_0_30px_rgba(52,211,153,0.45)]"
                : "bg-gradient-to-r from-cyan-400 to-teal-300 text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.35)] hover:brightness-110"
            }`}
          >
            {status === "idle" && "Authenticate & Enter SOC →"}
            {status === "verifying" && (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                Verifying Hardware Token...
              </>
            )}
            {status === "granted" && "✓ Identity Verified — Launching Console..."}
          </button>
        </form>
      </div>

      {/* Security Audit Footer */}
      <p className="relative z-10 mt-6 text-center font-mono text-[11px] text-slate-500">
        Authorized NexVigil Security Personnel Only • All sessions audited
      </p>
    </main>
  );
}