import Link from "next/link";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#040812] text-slate-100 selection:bg-cyan-400/30 selection:text-cyan-200">
      {/* Subtle Cyber Grid + Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_15%,#000_65%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[55%] right-[-10%] h-[360px] w-[360px] rounded-full bg-blue-600/15 blur-[120px]"
      />

      {/* Sticky Glassmorphism Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/70 bg-[#040812]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-500/10 shadow-[0_0_20px_rgba(34,211,238,0.25)]">
              <span className="h-3 w-3 rounded-sm bg-cyan-400" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white">
                Nex<span className="text-cyan-400">Vigil</span>
              </span>
              <span className="ml-2 hidden rounded border border-slate-700/80 bg-slate-900/90 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-cyan-300 sm:inline-block">
                SOC v4.2
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <a href="#capabilities" className="transition hover:text-cyan-400">
              Capabilities
            </a>
            <a href="#telemetry" className="transition hover:text-cyan-400">
              Live Telemetry
            </a>
            <Link href="/dashboard" className="transition hover:text-cyan-400">
              Command Centre
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition hover:text-white sm:inline-block"
            >
              Analyst Login
            </Link>
            <Link
              href="/login"
              className="rounded-lg bg-gradient-to-r from-cyan-400 to-teal-300 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.35)] transition hover:brightness-110"
            >
              Launch Platform
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pt-20 pb-16 text-center">
        <div className="mx-auto mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-cyan-950/40 px-4 py-1.5 text-xs font-medium tracking-wide text-cyan-300 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          AUTONOMOUS THREAT DETECTION &amp; EDR TELEMETRY
        </div>

        <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
          Stay Ahead.{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Stay Protected.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Unified Security Operations Centre for real-time intrusion triage,
          endpoint containment, and automated compliance intelligence across
          your entire attack surface.
        </p>

        {/* Primary Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/login"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-teal-300 px-8 py-4 text-sm font-bold text-slate-950 shadow-[0_0_35px_rgba(34,211,238,0.4)] transition hover:scale-[1.02] hover:brightness-110"
          >
            Enter SOC Portal
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/60 px-8 py-4 text-sm font-semibold text-slate-200 backdrop-blur-sm transition hover:border-cyan-400/60 hover:bg-slate-900 hover:text-cyan-300"
          >
            Explore Live Console
          </Link>
        </div>

        {/* Interactive SOC Preview Mockup Card */}
        <div
          id="telemetry"
          className="mx-auto mt-16 max-w-5xl rounded-2xl border border-slate-800/90 bg-slate-950/80 p-3 shadow-[0_25px_90px_rgba(0,0,0,0.75)] backdrop-blur-xl"
        >
          {/* Browser Window Top Bar */}
          <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            </div>
            <div className="rounded-md border border-slate-800 bg-slate-900/90 px-4 py-1 font-mono text-[11px] text-slate-400">
              nexvigil-sigma.vercel.app/dashboard
            </div>
            <span className="font-mono text-[11px] text-emerald-400">
              ● STREAM ACTIVE
            </span>
          </div>

          {/* Live Metrics Preview Strip */}
          <div className="grid grid-cols-2 gap-3 p-4 text-left sm:grid-cols-4">
            <div className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-4">
              <p className="text-xs font-medium text-slate-400">Active Threats</p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-bold text-rose-400">08</span>
                <span className="rounded bg-rose-500/15 px-2 py-0.5 text-[10px] font-semibold text-rose-300">
                  2 Critical
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-4">
              <p className="text-xs font-medium text-slate-400">
                Protected Endpoints
              </p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-bold text-cyan-400">124</span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  98.4% Healthy
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-4">
              <p className="text-xs font-medium text-slate-400">
                Blocked Intrusions
              </p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-bold text-emerald-400">
                  1,284
                </span>
                <span className="rounded bg-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
                  +18.4% 24h
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-4">
              <p className="text-xs font-medium text-slate-400">
                Security Posture
              </p>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-bold text-indigo-400">96%</span>
                <span className="rounded bg-indigo-500/15 px-2 py-0.5 text-[10px] font-semibold text-indigo-300">
                  ISO 27001
                </span>
              </div>
            </div>
          </div>

          {/* Simulated Live Alert Feed Row */}
          <div className="mx-4 mb-3 flex flex-col items-start justify-between gap-2 rounded-xl border border-cyan-500/20 bg-cyan-950/20 px-4 py-3 text-left sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-300">
                MITRE T1110
              </span>
              <span className="text-xs text-slate-300">
                Credential stuffing burst neutralized on edge gateway{" "}
                <span className="font-mono text-cyan-300">eu-west-gw-02</span>
              </span>
            </div>
            <Link
              href="/dashboard/threats"
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300"
            >
              Inspect Triage →
            </Link>
          </div>
        </div>
      </section>

      {/* Core Capabilities Grid */}
      <section
        id="capabilities"
        className="relative z-10 mx-auto max-w-6xl px-6 py-16"
      >
        <div className="mb-12 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            Enterprise Defense Architecture
          </p>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Built for Modern Security Operations
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="group rounded-2xl border border-slate-800/90 bg-slate-900/50 p-7 backdrop-blur-sm transition hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-900/80">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 font-mono text-sm font-bold text-cyan-400">
              01
            </div>
            <h3 className="text-xl font-semibold text-white group-hover:text-cyan-300">
              Real-Time Monitoring
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Continuous endpoint telemetry, sub-second anomaly detection, and
              live network visibility across distributed cloud workloads.
            </p>
          </div>

          <div className="group rounded-2xl border border-slate-800/90 bg-slate-900/50 p-7 backdrop-blur-sm transition hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-900/80">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 font-mono text-sm font-bold text-cyan-400">
              02
            </div>
            <h3 className="text-xl font-semibold text-white group-hover:text-cyan-300">
              Automated Containment
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Triage active intrusion alerts, quarantine compromised hosts in one
              click, and enforce zero-trust firewall policies instantly.
            </p>
          </div>

          <div className="group rounded-2xl border border-slate-800/90 bg-slate-900/50 p-7 backdrop-blur-sm transition hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-slate-900/80">
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 font-mono text-sm font-bold text-cyan-400">
              03
            </div>
            <h3 className="text-xl font-semibold text-white group-hover:text-cyan-300">
              Compliance &amp; Audit Intelligence
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Generate executive ISO 27001 and SOC 2 posture briefs with
              automated incident timelines and patch verification logs.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-slate-950/60 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} NexVigil Security Operations Platform.</p>
          <div className="flex items-center gap-6">
            <Link href="/login" className="hover:text-cyan-400">
              Analyst Portal
            </Link>
            <Link href="/dashboard" className="hover:text-cyan-400">
              Command Overview
            </Link>
            <Link href="/dashboard/reports" className="hover:text-cyan-400">
              Audit Reports
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}