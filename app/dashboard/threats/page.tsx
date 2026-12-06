"use client";

import { useState } from "react";

type ThreatItem = {
  id: string;
  title: string;
  vector: string;
  sourceIp: string;
  targetAsset: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  status: "Active" | "Investigating" | "Quarantined" | "Blocked";
  detectedAt: string;
  confidence: string;
};

const initialThreats: ThreatItem[] = [
  {
    id: "INC-2094",
    title: "Distributed SSH Brute-Force Surge",
    vector: "T1110 • Credential Access",
    sourceIp: "185.220.101.42",
    targetAsset: "prod-auth-node-01",
    severity: "Critical",
    status: "Active",
    detectedAt: "2 mins ago",
    confidence: "99%",
  },
  {
    id: "INC-2093",
    title: "Obfuscated PowerShell Reverse Shell Attempt",
    vector: "T1059.001 • Execution",
    sourceIp: "10.24.18.92",
    targetAsset: "fin-workstation-14",
    severity: "Critical",
    status: "Investigating",
    detectedAt: "14 mins ago",
    confidence: "97%",
  },
  {
    id: "INC-2092",
    title: "Anomalous Outbound DNS Tunneling Spike",
    vector: "T1071.004 • Exfiltration",
    sourceIp: "10.24.44.11",
    targetAsset: "db-replica-eu-02",
    severity: "High",
    status: "Active",
    detectedAt: "29 mins ago",
    confidence: "92%",
  },
  {
    id: "INC-2091",
    title: "SQL Injection Payload in Login Endpoint",
    vector: "T1190 • Initial Access",
    sourceIp: "91.214.124.88",
    targetAsset: "api-gateway-eu-west",
    severity: "High",
    status: "Active",
    detectedAt: "43 mins ago",
    confidence: "95%",
  },
  {
    id: "INC-2090",
    title: "Unauthorized Service Account Token Reuse",
    vector: "T1550 • Lateral Movement",
    sourceIp: "10.24.12.7",
    targetAsset: "ci-runner-prod-03",
    severity: "Medium",
    status: "Investigating",
    detectedAt: "1 hr ago",
    confidence: "88%",
  },
  {
    id: "INC-2089",
    title: "Deprecated TLS 1.1 Handshake Downgrade Probe",
    vector: "T1557 • Adversary-in-the-Middle",
    sourceIp: "45.155.205.19",
    targetAsset: "edge-proxy-01",
    severity: "Medium",
    status: "Active",
    detectedAt: "2 hrs ago",
    confidence: "84%",
  },
  {
    id: "INC-2088",
    title: "Automated SYN Port Sweep Across Public Subnet",
    vector: "T1046 • Network Discovery",
    sourceIp: "194.26.135.104",
    targetAsset: "edge-firewall-02",
    severity: "Low",
    status: "Active",
    detectedAt: "3 hrs ago",
    confidence: "91%",
  },
  {
    id: "INC-2087",
    title: "Repeated Failed Admin Portal Logins",
    vector: "T1078 • Valid Accounts",
    sourceIp: "103.145.13.210",
    targetAsset: "iam-portal-01",
    severity: "Low",
    status: "Active",
    detectedAt: "4 hrs ago",
    confidence: "81%",
  },
];

function getSeverityBadge(severity: string) {
  if (severity === "Critical") {
    return "bg-red-500/15 text-red-400 border border-red-500/30";
  }
  if (severity === "High") {
    return "bg-amber-500/15 text-amber-400 border border-amber-500/30";
  }
  if (severity === "Medium") {
    return "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30";
  }
  return "bg-slate-700/40 text-slate-300 border border-slate-600/30";
}

function getStatusBadge(status: string) {
  if (status === "Active") {
    return "bg-red-500/10 text-red-300 border border-red-500/20";
  }
  if (status === "Investigating") {
    return "bg-amber-500/10 text-amber-300 border border-amber-500/20";
  }
  if (status === "Quarantined") {
    return "bg-purple-500/10 text-purple-300 border border-purple-500/20";
  }
  return "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20";
}

export default function ThreatMonitoringPage() {
  const [threats, setThreats] = useState<ThreatItem[]>(initialThreats);
  const [selectedSeverity, setSelectedSeverity] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const severities = ["All", "Critical", "High", "Medium", "Low"];

  const filteredThreats = threats.filter((item) => {
    const matchesSeverity =
      selectedSeverity === "All" || item.severity === selectedSeverity;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      item.id.toLowerCase().includes(query) ||
      item.title.toLowerCase().includes(query) ||
      item.sourceIp.toLowerCase().includes(query) ||
      item.targetAsset.toLowerCase().includes(query) ||
      item.vector.toLowerCase().includes(query);

    return matchesSeverity && matchesSearch;
  });

  const activeCount = threats.filter((t) => t.status === "Active" || t.status === "Investigating").length;
  const criticalCount = threats.filter((t) => t.severity === "Critical").length;
  const mitigatedCount = threats.filter((t) => t.status === "Blocked" || t.status === "Quarantined").length;

  function triggerNotification(message: string) {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }

  function handleIncidentAction(id: string, newStatus: ThreatItem["status"], actionLabel: string) {
    setThreats((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
    triggerNotification(id + ": " + actionLabel);
  }

  function handleBlockAllCritical() {
    setThreats((prev) =>
      prev.map((item) =>
        item.severity === "Critical" ? { ...item, status: "Blocked" } : item
      )
    );
    triggerNotification("Automated firewall rules deployed for all Critical threats.");
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Action Feedback Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-cyan-500/40 bg-slate-900 px-4 py-3 text-xs font-medium text-cyan-300 shadow-2xl shadow-cyan-500/10">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-slate-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-400">
            <span>NexVigil</span>
            <span className="text-slate-600">{"/"}</span>
            <span>Threat Monitoring</span>
          </div>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-white">
            Active Threat Console
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Real-time intrusion triage, source IP containment, and endpoint isolation controls.
          </p>
        </div>

        <button
          onClick={handleBlockAllCritical}
          className="inline-flex items-center gap-2 rounded-xl bg-red-500/90 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-red-500/20 transition hover:bg-red-500"
        >
          Contain All Critical Threats
        </button>
      </div>

      {/* Summary Strip */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Unresolved Incidents
          </p>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-red-400">
              {activeCount < 10 ? "0" + activeCount : activeCount}
            </span>
            <span className="text-xs text-slate-500">Requires SOC review</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Critical Severity
          </p>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-amber-400">
              {criticalCount < 10 ? "0" + criticalCount : criticalCount}
            </span>
            <span className="text-xs text-slate-500">Immediate containment</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Contained This Session
          </p>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-emerald-400">
              {mitigatedCount < 10 ? "0" + mitigatedCount : mitigatedCount}
            </span>
            <span className="text-xs text-slate-500">Blocked or quarantined</span>
          </div>
        </div>
      </div>

      {/* Interactive Filter & Search Bar */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between rounded-2xl border border-slate-800/90 bg-slate-900/60 p-4">
        <div className="flex flex-wrap items-center gap-2">
          {severities.map((level) => {
            const isActive = selectedSeverity === level;
            const count =
              level === "All"
                ? threats.length
                : threats.filter((t) => t.severity === level).length;

            return (
              <button
                key={level}
                onClick={() => setSelectedSeverity(level)}
                className={
                  "inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition " +
                  (isActive
                    ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20"
                    : "bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white")
                }
              >
                <span>{level}</span>
                <span
                  className={
                    "rounded-full px-1.5 py-0.5 text-[10px] " +
                    (isActive
                      ? "bg-slate-950/20 text-slate-950"
                      : "bg-slate-700 text-slate-300")
                  }
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search ID, IP, asset, or MITRE tag..."
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-cyan-500/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Threats Table */}
      <div className="mt-6 rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="pb-3.5 font-semibold">Incident</th>
                <th className="pb-3.5 font-semibold">Source IP &amp; Target</th>
                <th className="pb-3.5 font-semibold">Severity</th>
                <th className="pb-3.5 font-semibold">Status</th>
                <th className="pb-3.5 text-right font-semibold">Response Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredThreats.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-sm text-slate-400">
                    No threats match the current filter criteria.
                  </td>
                </tr>
              ) : (
                filteredThreats.map((item) => (
                  <tr key={item.id} className="transition hover:bg-slate-800/40">
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-cyan-400">
                          {item.id}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          • {item.detectedAt} • {item.confidence} conf.
                        </span>
                      </div>
                      <p className="mt-1 font-medium text-slate-100">{item.title}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                        {item.vector}
                      </p>
                    </td>

                    <td className="py-4 pr-4 font-mono text-xs">
                      <p className="text-red-300">{item.sourceIp}</p>
                      <p className="mt-1 text-slate-400">→ {item.targetAsset}</p>
                    </td>

                    <td className="py-4 pr-4">
                      <span
                        className={
                          "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium " +
                          getSeverityBadge(item.severity)
                        }
                      >
                        {item.severity}
                      </span>
                    </td>

                    <td className="py-4 pr-4">
                      <span
                        className={
                          "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium " +
                          getStatusBadge(item.status)
                        }
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="py-4 text-right">
                      <div className="inline-flex flex-wrap justify-end gap-2">
                        <button
                          onClick={() =>
                            handleIncidentAction(
                              item.id,
                              "Blocked",
                              "Source IP " + item.sourceIp + " blocked at edge firewall."
                            )
                          }
                          disabled={item.status === "Blocked"}
                          className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20 disabled:opacity-40"
                        >
                          Block IP
                        </button>

                        <button
                          onClick={() =>
                            handleIncidentAction(
                              item.id,
                              "Quarantined",
                              "Host " + item.targetAsset + " isolated from internal VLAN."
                            )
                          }
                          disabled={item.status === "Quarantined"}
                          className="rounded-lg border border-purple-500/30 bg-purple-500/10 px-2.5 py-1.5 text-xs font-semibold text-purple-300 transition hover:bg-purple-500/20 disabled:opacity-40"
                        >
                          Isolate Host
                        </button>

                        <button
                          onClick={() =>
                            handleIncidentAction(
                              item.id,
                              "Investigating",
                              "Assigned to SOC Tier-2 analyst queue."
                            )
                          }
                          disabled={item.status === "Investigating"}
                          className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-500/40 hover:text-white disabled:opacity-40"
                        >
                          Investigate
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}