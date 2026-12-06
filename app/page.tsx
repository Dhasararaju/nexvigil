import Link from "next/link";

const CAPABILITIES = [
  {
    step: "01",
    title: "Real-Time Monitoring",
    description:
      "Continuous endpoint telemetry, sub-second anomaly detection, and live network visibility across distributed cloud workloads.",
    href: "/dashboard/threats",
    cta: "Enter Live Telemetry Track →",
  },
  {
    step: "02",
    title: "Automated Containment",
    description:
      "Triage active intrusion alerts, quarantine compromised hosts in one click, and enforce zero-trust firewall policies instantly.",
    href: "/dashboard/devices",
    cta: "Open Containment Console →",
  },
  {
    step: "03",
    title: "Compliance & Audit Intelligence",
    description:
      "Generate executive ISO 27001 and SOC 2 posture briefs with automated incident timelines and patch verification logs.",
    href: "/dashboard/reports",
    cta: "View Compliance & Audit Logs →",
  },
];

export default function HomePage() {
  return (
    <div
      className="min-h-screen bg-[#040812] text-slate-100"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.06) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      {/* Top Navbar */}
      <header className="border-b border-slate-800/80 bg-[#060b19]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/15 font-bold text-cyan-400">
              NV
            </div>
            <span className="text-lg font-extrabold tracking-tight text-white">
              NexVigil
            </span>
            <span className="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
              SOC v4.2
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-xs font-semibold text-slate-300 md:flex">
            <a href="#capabilities" className="transition hover:text-cyan-300">
              Capabilities
            </a>
            <Link
              href="/dashboard/threats"
              className="transition hover:text-cyan-300"
            >
              Live Telemetry
            </Link>
            <Link href="/dashboard" className="transition hover:text-cyan-300">
              Command Centre
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-3 py-2 text-xs font-semibold text-slate-300 transition hover:text-white"
            >
              Analyst Login
            </Link>
            <Link
              href="/login"
              className="rounded-xl bg-cyan-400 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-lg shadow-cyan-400/20 transition hover:bg-cyan-300"
            >
              Launch Platform
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-20 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-cyan-300">
          <span className="h-2 w-2 rounded-full bg-cyan-400" />
          AUTONOMOUS THREAT DETECTION &amp; EDR TELEMETRY
        </div>

        <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-6xl">
          Stay Ahead. Stay Protected.
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Unified Security Operations Centre for real-time intrusion triage,
          endpoint containment, and automated compliance intelligence across
          your entire attack surface.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/login"
            className="rounded-xl bg-cyan-400 px-6 py-3 text-xs font-extrabold text-slate-950 shadow-lg shadow-cyan-400/25 transition hover:bg-cyan-300"
          >
            Enter SOC Portal
          </Link>
          <Link
            href="/dashboard"
            className="rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3 text-xs font-bold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
          >
            Explore Live Console
          </Link>
        </div>

        {/* Live Telemetry Snapshot Preview */}
        <div className="mt-14 rounded-2xl border border-slate-800 bg-[#070d1f]/95 p-5 text-left shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>
            <span className="font-mono text-[11px] text-slate-400">
              nexvigil-sigma.vercel.app/dashboard
            </span>
            <span className="font-mono text-[10px] font-bold text-emerald-400">
              ● STREAM ACTIVE
            </span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-800/80 bg-[#0b1228] p-4">
              <p className="text-[11px] text-slate-400">Active Threats</p>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-2xl font-black text-rose-400">08</span>
                <span className="rounded bg-rose-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-300">
                  2 CRITICAL
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-[#0b1228] p-4">
              <p className="text-[11px] text-slate-400">Protected Endpoints</p>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-2xl font-black text-white">124</span>
                <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                  98.4% Healthy
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-[#0b1228] p-4">
              <p className="text-[11px] text-slate-400">Blocked Intrusions</p>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-2xl font-black text-cyan-300">1,284</span>
                <span className="rounded bg-cyan-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                  +14.2% 24h
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-[#0b1228] p-4">
              <p className="text-[11px] text-slate-400">Security Posture</p>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-2xl font-black text-emerald-400">96%</span>
                <span className="rounded bg-indigo-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-indigo-300">
                  ISO 27001
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clickable Enterprise Defense Architecture Cards */}
      <section id="capabilities" className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-center">
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-cyan-400">
            ENTERPRISE DEFENSE ARCHITECTURE
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white">
            Built for Modern Security Operations
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CAPABILITIES.map((card) => (
            <Link
              key={card.step}
              href={card.href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#070d1f]/95 p-6 transition hover:-translate-y-1 hover:border-cyan-400/60 hover:bg-[#0b132b] hover:shadow-xl hover:shadow-cyan-400/10"
            >
              <div>
                <span className="inline-flex h-8 w-10 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/10 font-mono text-xs font-bold text-cyan-300">
                  {card.step}
                </span>
                <h3 className="mt-5 text-lg font-extrabold text-white transition group-hover:text-cyan-300">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                  {card.description}
                </p>
              </div>

              <div className="mt-6 pt-3 font-mono text-xs font-bold text-cyan-400 transition group-hover:translate-x-1">
                {card.cta}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 text-xs text-slate-500">
          <p>2026 NexVigil Security Operations Platform.</p>
          <div className="flex items-center gap-6">
            <Link href="/login" className="transition hover:text-slate-300">
              Analyst Portal
            </Link>
            <Link href="/dashboard" className="transition hover:text-slate-300">
              Command Overview
            </Link>
            <Link
              href="/dashboard/reports"
              className="transition hover:text-slate-300"
            >
              Audit Reports
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}