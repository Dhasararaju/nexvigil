"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Timeframe = "24H" | "7D" | "30D";

const VECTOR_DATA: Record<
  Timeframe,
  { label: string; mitre: string; count: number; percent: number; color: string }[]
> = {
  "24H": [
    {
      label: "Brute Force & Credential Stuffing",
      mitre: "T1110",
      count: 642,
      percent: 78,
      color: "from-cyan-400 to-blue-500",
    },
    {
      label: "Malicious Payload & Ransomware Dropper",
      mitre: "T1204",
      count: 288,
      percent: 46,
      color: "from-rose-500 to-amber-500",
    },
    {
      label: "Anomalous Lateral SMB/RDP Movement",
      mitre: "T1021",
      count: 214,
      percent: 34,
      color: "from-purple-400 to-indigo-500",
    },
    {
      label: "DNS Tunneling & C2 Beaconing",
      mitre: "T1071",
      count: 140,
      percent: 22,
      color: "from-emerald-400 to-teal-500",
    },
  ],
  "7D": [
    {
      label: "Brute Force & Credential Stuffing",
      mitre: "T1110",
      count: 4190,
      percent: 84,
      color: "from-cyan-400 to-blue-500",
    },
    {
      label: "Malicious Payload & Ransomware Dropper",
      mitre: "T1204",
      count: 1820,
      percent: 54,
      color: "from-rose-500 to-amber-500",
    },
    {
      label: "Anomalous Lateral SMB/RDP Movement",
      mitre: "T1021",
      count: 1105,
      percent: 38,
      color: "from-purple-400 to-indigo-500",
    },
    {
      label: "DNS Tunneling & C2 Beaconing",
      mitre: "T1071",
      count: 790,
      percent: 27,
      color: "from-emerald-400 to-teal-500",
    },
  ],
  "30D": [
    {
      label: "Brute Force & Credential Stuffing",
      mitre: "T1110",
      count: 16840,
      percent: 89,
      color: "from-cyan-400 to-blue-500",
    },
    {
      label: "Malicious Payload & Ransomware Dropper",
      mitre: "T1204",
      count: 7420,
      percent: 61,
      color: "from-rose-500 to-amber-500",
    },
    {
      label: "Anomalous Lateral SMB/RDP Movement",
      mitre: "T1021",
      count: 4310,
      percent: 42,
      color: "from-purple-400 to-indigo-500",
    },
    {
      label: "DNS Tunneling & C2 Beaconing",
      mitre: "T1071",
      count: 2980,
      percent: 31,
      color: "from-emerald-400 to-teal-500",
    },
  ],
};

const INITIAL_EVENTS = [
  {
    id: "EVT-9041",
    time: "08:42:19 UTC",
    severity: "CRITICAL",
    host: "prod-db-replica-03",
    detail: "Blocked outbound C2 beacon to 185.220.101.44:443",
  },
  {
    id: "EVT-9040",
    time: "08:41:54 UTC",
    severity: "HIGH",
    host: "eu-west-gw-02",
    detail: "Auto-mitigated 140/sec SSH brute-force burst via firewall rule #412",
  },
  {
    id: "EVT-9039",
    time: "08:41:12 UTC",
    severity: "INFO",
    host: "eng-macbook-087",
    detail: "EDR kernel sensor v4.2.0 heartbeat verified (latency 11ms)",
  },
];

const INCOMING_POOL = [
  {
    severity: "HIGH",
    host: "auth-proxy-01",
    detail: "Token replay anomaly blocked for suspended service principal",
  },
  {
    severity: "INFO",
    host: "k8s-worker-node-14",
    detail: "Container image signature verified against SHA-256 policy",
  },
  {
    severity: "CRITICAL",
    host: "fin-workstation-19",
    detail: "Suspicious PowerShell encoded command quarantined by EDR",
  },
  {
    severity: "INFO",
    host: "uk-edge-waf-01",
    detail: "SQL injection payload dropped at Layer-7 ingress",
  },
];

export default function DashboardOverviewPage() {
  const [timeframe, setTimeframe] = useState<Timeframe>("24H");
  const [streamPaused, setStreamPaused] = useState(false);
  const [blockedCount, setBlockedCount] = useState(1284);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [exported, setExported] = useState(false);

  // Live Simulated Telemetry Stream
  useEffect(() => {
    if (streamPaused) return;
    const interval = setInterval(() => {
      const sample =
        INCOMING_POOL[Math.floor(Math.random() * INCOMING_POOL.length)];
      const now = new Date().toISOString().slice(11, 19) + " UTC";
      const nextId = "EVT-" + Math.floor(9042 + Math.random() * 900);

      setBlockedCount((prev) => prev + Math.floor(Math.random() * 3) + 1);
      setEvents((prev) => [
        { id: nextId, time: now, ...sample },
        ...prev.slice(0, 4),
      ]);
    }, 3500);

    return () => clearInterval(interval);
  }, [streamPaused]);

  const handleExportBrief = () => {
    setExported(true);
    setTimeout(() => setExported(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#040812] p-6 text-slate-100 lg:p-8">
      {/* Top Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 md:flex-row md:items-center">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            NEXVIGIL / SECURITY OPERATIONS CENTRE
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white">
            Command Overview
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Continuous threat detection, endpoint telemetry, and automated
            incident response.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setStreamPaused((p) => !p)}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
              streamPaused
                ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                : "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                streamPaused ? "bg-amber-400" : "animate-pulse bg-emerald-400"
              }`}
            />
            {streamPaused ? "Stream Paused (Resume)" : "Live Telemetry Stream"}
          </button>

          <button
            onClick={handleExportBrief}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
          >
            {exported ? "✓ Executive Brief Exported" : "Export Audit Brief"}
          </button>
        </div>
      </div>

      {/* Top 4 KPI Metric Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              Active Threats
            </span>
            <span className="h-2 w-2 rounded-full bg-rose-500" />
          </div>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-rose-400">08</span>
            <span className="rounded-full bg-rose-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-rose-300">
              +2 last 24h
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            2 Critical, 6 Medium severity
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              Protected Endpoints
            </span>
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-cyan-400">124</span>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
              98.4% Healthy
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            122 Online • 2 Awaiting patch
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              Blocked Intrusions
            </span>
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-emerald-400">
              {blockedCount.toLocaleString()}
            </span>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
              +18.4% vs last wk
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Automated firewall &amp; EDR mitigation
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-400">
              Security Posture
            </span>
            <span className="h-2 w-2 rounded-full bg-indigo-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="text-3xl font-extrabold text-indigo-400">96%</span>
            <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300">
              Optimal
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            ISO 27001 &amp; SOC 2 aligned
          </p>
        </div>
      </div>

      {/* Middle Row: Interactive Mitigated Attack Vectors + Live Telemetry Feed */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Interactive Attack Vector Chart (7 columns) */}
        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6 xl:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-white">
                Mitigated Attack Vectors
              </h2>
              <p className="text-xs text-slate-400">
                Distribution of blocked threats mapped to MITRE ATT&amp;CK
              </p>
            </div>

            {/* Interactive Timeframe Selector */}
            <div className="inline-flex rounded-xl border border-slate-800 bg-slate-950 p-1">
              {(["24H", "7D", "30D"] as Timeframe[]).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`rounded-lg px-3 py-1 font-mono text-xs font-semibold transition ${
                    timeframe === tf
                      ? "bg-cyan-400 text-slate-950"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-5">
            {VECTOR_DATA[timeframe].map((item) => (
              <div key={item.mitre}>
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="rounded border border-slate-700 bg-slate-950 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                      {item.mitre}
                    </span>
                    <span className="font-medium text-slate-200">
                      {item.label}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-slate-300">
                    {item.count.toLocaleString()}
                  </span>
                </div>

                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-950">
                  <div
                    style={{ width: item.percent + "%" }}
                    className={"h-full rounded-full bg-gradient-to-r" + item.color + "transition-all duration-500"}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Telemetry Event Feed (5 columns) */}
        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6 xl:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">
                Real-Time Sensor Feed
              </h2>
              <p className="text-xs text-slate-400">
                Streaming EDR &amp; edge firewall telemetry
              </p>
            </div>
            <Link
              href="/dashboard/threats"
              className="text-xs font-semibold text-cyan-400 hover:text-cyan-300"
            >
              View All →
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {events.map((evt) => (
              <div
                key={evt.id}
                className="rounded-xl border border-slate-800/90 bg-slate-950/80 p-3.5 transition hover:border-slate-700"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold ${
                        evt.severity === "CRITICAL"
                          ? "bg-rose-500/20 text-rose-300"
                          : evt.severity === "HIGH"
                          ? "bg-amber-500/20 text-amber-300"
                          : "bg-cyan-500/15 text-cyan-300"
                      }`}
                    >
                      {evt.severity}
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-300">
                      {evt.host}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">
                    {evt.time}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {evt.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Module Quick-Access Cards */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <Link
          href="/dashboard/threats"
          className="group rounded-2xl border border-slate-800/90 bg-slate-900/50 p-5 transition hover:border-rose-400/50 hover:bg-slate-900"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white group-hover:text-rose-300">
              Threat Monitoring
            </h3>
            <span className="rounded bg-rose-500/20 px-2 py-0.5 text-[10px] font-bold text-rose-300">
              Action Required
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Triage active intrusion alerts, inspect behavioral anomalies, and
            isolate compromised hosts.
          </p>
        </Link>

        <Link
          href="/dashboard/devices"
          className="group rounded-2xl border border-slate-800/90 bg-slate-900/50 p-5 transition hover:border-cyan-400/50 hover:bg-slate-900"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white group-hover:text-cyan-300">
              Device Management
            </h3>
            <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
              98.4% Coverage
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Enforce endpoint firewall policies, verify EDR agent heartbeats, and
            deploy security patches.
          </p>
        </Link>

        <Link
          href="/dashboard/reports"
          className="group rounded-2xl border border-slate-800/90 bg-slate-900/50 p-5 transition hover:border-indigo-400/50 hover:bg-slate-900"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white group-hover:text-indigo-300">
              Security Reports
            </h3>
            <span className="rounded bg-indigo-500/20 px-2 py-0.5 text-[10px] font-bold text-indigo-300">
              Audit Ready
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Download ISO 27001 / SOC 2 compliance briefs and automated executive
            incident timelines.
          </p>
        </Link>
      </div>
    </div>
  );
}