"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

type Timeframe = "24H" | "7D" | "30D";

interface ScanResult {
  hostname: string;
  registrableDomain: string;
  finalUrl: string;
  statusCode: number;
  statusText: string;
  isHttps: boolean;
  latencyMs: number;
  resolvedIps: string[];
  domainAgeDays: number | null;
  domainCreatedDate: string | null;
  serverHeader: string;
  score: number;
  grade: string;
  phishingRiskScore: number;
  verdict: string;
  indicators: {
    rule: string;
    severity: "CRITICAL" | "HIGH" | "MEDIUM" | "PASS";
    detail: string;
  }[];
  headers: {
    name: string;
    present: boolean;
    value: string;
    impact: string;
  }[];
  scannedAt: string;
}

interface BlockedSite {
  domain: string;
  reason: string;
  riskScore: number;
  blockedAt: string;
  status: string;
}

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
      label: "Lookalike Phishing & Brand Spoofing",
      mitre: "T1566",
      count: 319,
      percent: 52,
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
      label: "Lookalike Phishing & Brand Spoofing",
      mitre: "T1566",
      count: 2140,
      percent: 58,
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
      label: "Lookalike Phishing & Brand Spoofing",
      mitre: "T1566",
      count: 8490,
      percent: 64,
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

  // Live Phishing & Security Scanner State
  const [targetUrl, setTargetUrl] = useState("github.com");
  const [scanning, setScanning] = useState(false);
  const [scanError, setScanError] = useState("");
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [interceptBanner, setInterceptBanner] = useState("");

  // Deactivated / Quarantined Websites State
  const [blockedSites, setBlockedSites] = useState<BlockedSite[]>([]);
  const [takedownCopied, setTakedownCopied] = useState(false);

  const executeScan = useCallback(async (urlToScan: string) => {
    const cleaned = urlToScan.trim();
    if (!cleaned) return;

    setScanning(true);
    setScanError("");

    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target: cleaned }),
      });
      const data = await res.json();

      if (!res.ok) {
        setScanError(data.error || "Failed to inspect target website.");
        setScanResult(null);
      } else {
        setScanResult(data);
        const now = new Date().toISOString().slice(11, 19) + " UTC";
        const sev =
          data.phishingRiskScore >= 55
            ? "CRITICAL"
            : data.phishingRiskScore >= 25
            ? "HIGH"
            : "INFO";

        setEvents((prev) => [
          {
            id: "SCAN-" + Math.floor(100 + Math.random() * 899),
            time: now,
            severity: sev,
            host: data.hostname,
            detail:
              data.verdict +
              " • Risk " +
              data.phishingRiskScore +
              "/100 • HTTP " +
              data.statusCode +
              " (" +
              data.latencyMs +
              "ms)",
          },
          ...prev.slice(0, 4),
        ]);
      }
    } catch {
      setScanError("Network error while contacting NexVigil scanner API.");
    } finally {
      setScanning(false);
    }
  }, []);

  useEffect(() => {
    fetch("/api/blocklist")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.items)) setBlockedSites(data.items);
      })
      .catch(() => {});

    // Automatically inspect if redirected here by NexVigil Guard Extension
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const intercepted = params.get("inspecting");
      if (intercepted) {
        setTargetUrl(intercepted);
        setInterceptBanner(
          "Zero-Leakage Guard intercepted navigation to '" +
            intercepted +
            "' before any browser data was sent."
        );
        executeScan(intercepted);
      }
    }
  }, [executeScan]);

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

  const handleRunLiveScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (scanning) return;
    setInterceptBanner("");
    await executeScan(targetUrl);
  };

  const handleDeactivateWebsite = async (
    domain: string,
    reason: string,
    riskScore: number
  ) => {
    try {
      const res = await fetch("/api/blocklist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "block",
          domain,
          reason,
          riskScore,
        }),
      });
      const data = await res.json();
      if (data.items) {
        setBlockedSites(data.items);
        const now = new Date().toISOString().slice(11, 19) + " UTC";
        setEvents((prev) => [
          {
            id: "KILL-" + Math.floor(100 + Math.random() * 899),
            time: now,
            severity: "CRITICAL",
            host: domain,
            detail:
              "DEACTIVATED & QUARANTINED: Blocked across NexVigil endpoint guard",
          },
          ...prev.slice(0, 4),
        ]);
      }
    } catch {}
  };

  const handleReactivateWebsite = async (domain: string) => {
    try {
      const res = await fetch("/api/blocklist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "unblock", domain }),
      });
      const data = await res.json();
      if (data.items) setBlockedSites(data.items);
    } catch {}
  };

  const handleCopyTakedownNotice = (result: ScanResult) => {
    const notice =
      "URGENT PHISHING / ABUSE TAKEDOWN REQUEST\n" +
      "Reported by: NexVigil Security Operations Centre\n" +
      "Malicious Domain: " +
      result.hostname +
      "\n" +
      "Resolved Host IP(s): " +
      result.resolvedIps.join(", ") +
      "\n" +
      "Phishing Risk Score: " +
      result.phishingRiskScore +
      "/100 (" +
      result.verdict +
      ")\n" +
      "Detected Indicators:\n" +
      result.indicators
        .filter((i) => i.severity !== "PASS")
        .map((i) => "- [" + i.severity + "] " + i.rule + ": " + i.detail)
        .join("\n") +
      "\n\nPlease suspend DNS resolution and hosting services for this deceptive domain immediately.";

    navigator.clipboard.writeText(notice);
    setTakedownCopied(true);
    setTimeout(() => setTakedownCopied(false), 3000);
  };

  const handleExportBrief = () => {
    setExported(true);
    setTimeout(() => setExported(false), 2500);
  };

  const isCurrentSiteDeactivated =
    scanResult &&
    blockedSites.some((s) => s.domain === scanResult.hostname);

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
            Zero-leakage link verification, fake-website detection, and
            active endpoint quarantine.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setStreamPaused((p) => !p)}
            className={
              "inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition " +
              (streamPaused
                ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                : "border-emerald-500/40 bg-emerald-500/10 text-emerald-300")
            }
          >
            <span
              className={
                "h-2 w-2 rounded-full " +
                (streamPaused ? "bg-amber-400" : "animate-pulse bg-emerald-400")
              }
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

      {/* Zero-Leakage Link Interception Alert Banner */}
      {interceptBanner && (
        <div className="mt-6 rounded-xl border border-cyan-400/50 bg-cyan-950/50 px-4 py-3 text-xs font-medium text-cyan-200">
          🛡️ {interceptBanner}
        </div>
      )}

      {/* LIVE FAKE-WEBSITE DETECTOR & ACTIVE QUARANTINE ENGINE */}
      <div className="mt-6 rounded-2xl border border-cyan-500/30 bg-slate-900/70 p-6 shadow-[0_0_40px_rgba(34,211,238,0.08)] backdrop-blur-md">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-cyan-500/20 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-cyan-300">
                ZERO-DATA SANDBOX &amp; KILL-SWITCH
              </span>
              <h2 className="text-lg font-bold text-white">
                Fake Website Detector &amp; Domain Deactivation Console
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Probes URLs remotely from NexVigil servers without exposing your
              browser IP or cookies, and lets you deactivate malicious sites
              across your protected endpoints.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-[11px]">
            {[
              "github.com",
              "paypal.com",
              "nexvigil-sigma.vercel.app",
              "http://neverssl.com",
            ].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setTargetUrl(preset)}
                className="rounded-lg border border-slate-700/80 bg-slate-950/80 px-2.5 py-1 font-mono text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleRunLiveScan}
          className="mt-4 flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={targetUrl}
            onChange={(e) => setTargetUrl(e.target.value)}
            placeholder="Paste suspicious link or domain (e.g., paypa1-secure.com or github.com)"
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 font-mono text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
          />
          <button
            type="submit"
            disabled={scanning}
            className="rounded-xl bg-gradient-to-r from-cyan-400 to-teal-300 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.3)] transition hover:brightness-110 disabled:opacity-60"
          >
            {scanning
              ? "Isolating & Inspecting URL..."
              : "Verify Real / Fake →"}
          </button>
        </form>

        {scanError && (
          <div className="mt-4 rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-xs text-rose-300">
            {scanError}
          </div>
        )}

        {scanResult && (
          <div className="mt-6 border-t border-slate-800 pt-5">
            {/* Phishing Verdict & Deactivation Action Bar */}
            <div
              className={
                "mb-4 flex flex-col justify-between gap-4 rounded-xl border p-4 lg:flex-row lg:items-center " +
                (scanResult.phishingRiskScore >= 55
                  ? "border-rose-500/50 bg-rose-950/40 text-rose-200"
                  : scanResult.phishingRiskScore >= 25
                  ? "border-amber-500/50 bg-amber-950/40 text-amber-200"
                  : "border-emerald-500/40 bg-emerald-950/30 text-emerald-200")
              }
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider opacity-80">
                  ZERO-LEAKAGE SANDBOX VERDICT • {scanResult.hostname}
                </p>
                <p className="mt-0.5 text-xl font-extrabold">
                  {scanResult.verdict} (Risk: {scanResult.phishingRiskScore}/100)
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {isCurrentSiteDeactivated ? (
                  <span className="rounded-xl border border-rose-400/50 bg-rose-500/20 px-4 py-2.5 font-mono text-xs font-bold text-rose-200">
                    ⛔ WEBSITE DEACTIVATED IN NEXVIGIL
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      handleDeactivateWebsite(
                        scanResult.hostname,
                        scanResult.verdict,
                        scanResult.phishingRiskScore
                      )
                    }
                    className="rounded-xl bg-rose-500 px-4 py-2.5 text-xs font-bold text-white shadow-[0_0_20px_rgba(244,63,94,0.4)] transition hover:bg-rose-600"
                  >
                    ⛔ Deactivate Website Now
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleCopyTakedownNotice(scanResult)}
                  className="rounded-xl border border-slate-600 bg-slate-950/90 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
                >
                  {takedownCopied
                    ? "✓ Abuse Takedown Notice Copied"
                    : "Copy Global Takedown Notice"}
                </button>
              </div>
            </div>

            {/* Technical Metrics Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-3.5">
                <p className="text-[11px] text-slate-400">Security Grade</p>
                <p className="mt-1 text-2xl font-extrabold text-cyan-400">
                  {scanResult.grade}{" "}
                  <span className="text-xs font-normal text-slate-400">
                    ({scanResult.score}/100)
                  </span>
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-3.5">
                <p className="text-[11px] text-slate-400">Domain Age</p>
                <p className="mt-1 font-mono text-sm font-bold text-white">
                  {scanResult.domainAgeDays !== null
                    ? scanResult.domainAgeDays + " days"
                    : "Private / Unknown"}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-3.5">
                <p className="text-[11px] text-slate-400">Response Latency</p>
                <p className="mt-1 font-mono text-lg font-bold text-white">
                  {scanResult.latencyMs} ms
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-3.5">
                <p className="text-[11px] text-slate-400">Resolved DNS IP</p>
                <p className="mt-1 truncate font-mono text-xs font-semibold text-cyan-300">
                  {scanResult.resolvedIps[0] || "N/A"}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-3.5">
                <p className="text-[11px] text-slate-400">Edge / Server</p>
                <p className="mt-1 truncate font-mono text-xs font-semibold text-slate-200">
                  {scanResult.serverHeader}
                </p>
              </div>
            </div>

            {/* Phishing & Spoofing Forensics Breakdown */}
            <div className="mt-5">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
                Phishing &amp; Domain Forensics Signals
              </h3>
              <div className="mt-2.5 grid grid-cols-1 gap-3 md:grid-cols-2">
                {scanResult.indicators.map((ind, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-800/90 bg-slate-950/80 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white">
                        {ind.rule}
                      </span>
                      <span
                        className={
                          "rounded px-2 py-0.5 font-mono text-[10px] font-bold " +
                          (ind.severity === "CRITICAL"
                            ? "bg-rose-500/20 text-rose-300"
                            : ind.severity === "HIGH"
                            ? "bg-amber-500/20 text-amber-300"
                            : ind.severity === "MEDIUM"
                            ? "bg-yellow-500/20 text-yellow-300"
                            : "bg-emerald-500/20 text-emerald-300")
                        }
                      >
                        {ind.severity}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {ind.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* HTTP Security Headers Grid */}
            <div className="mt-5">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-300">
                HTTP Transport &amp; Browser Hardening Headers
              </h3>
              <div className="mt-2.5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {scanResult.headers.map((hdr) => (
                  <div
                    key={hdr.name}
                    className="rounded-xl border border-slate-800/90 bg-slate-950/80 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-slate-200">
                        {hdr.name}
                      </span>
                      <span
                        className={
                          "rounded px-2 py-0.5 font-mono text-[10px] font-bold " +
                          (hdr.present
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-rose-500/20 text-rose-300")
                        }
                      >
                        {hdr.present ? "ACTIVE" : "MISSING"}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] text-slate-400">
                      {hdr.impact}
                    </p>
                    <p className="mt-1.5 truncate font-mono text-[10px] text-slate-500">
                      {hdr.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Active Deactivated / Quarantined Websites Registry */}
        {blockedSites.length > 0 && (
          <div className="mt-6 border-t border-slate-800 pt-5">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-rose-400">
                Active Deactivated Websites ({blockedSites.length} Quarantined)
              </h3>
              <span className="font-mono text-[11px] text-slate-400">
                Synced with /api/blocklist
              </span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {blockedSites.map((site) => (
                <div
                  key={site.domain}
                  className="flex items-center justify-between rounded-xl border border-rose-500/30 bg-rose-950/20 px-4 py-3"
                >
                  <div>
                    <p className="font-mono text-xs font-bold text-rose-300">
                      ⛔ {site.domain}
                    </p>
                    <p className="text-[11px] text-slate-400">{site.reason}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleReactivateWebsite(site.domain)}
                    className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-slate-300 hover:border-cyan-400 hover:text-cyan-300"
                  >
                    Restore
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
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

            <div className="inline-flex rounded-xl border border-slate-800 bg-slate-950 p-1">
              {(["24H", "7D", "30D"] as Timeframe[]).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={
                    "rounded-lg px-3 py-1 font-mono text-xs font-semibold transition " +
                    (timeframe === tf
                      ? "bg-cyan-400 text-slate-950"
                      : "text-slate-400 hover:text-white")
                  }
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
                    className={
                      "h-full rounded-full bg-gradient-to-r " +
                      item.color +
                      " transition-all duration-500"
                    }
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6 xl:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">
                Real-Time Sensor Feed
              </h2>
              <p className="text-xs text-slate-400">
                Streaming EDR, edge firewall &amp; live scan telemetry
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
                      className={
                        "rounded px-2 py-0.5 font-mono text-[10px] font-bold " +
                        (evt.severity === "CRITICAL"
                          ? "bg-rose-500/20 text-rose-300"
                          : evt.severity === "HIGH"
                          ? "bg-amber-500/20 text-amber-300"
                          : "bg-cyan-500/15 text-cyan-300")
                      }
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