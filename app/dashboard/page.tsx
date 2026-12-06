import Link from "next/link";

function getSeverityBadge(severity: string) {
  if (severity === "Critical") {
    return "bg-red-500/15 text-red-400 border border-red-500/20";
  }
  if (severity === "High") {
    return "bg-amber-500/15 text-amber-400 border border-amber-500/20";
  }
  if (severity === "Medium") {
    return "bg-cyan-500/15 text-cyan-400 border border-cyan-500/20";
  }
  return "bg-slate-700/40 text-slate-300 border border-slate-600/30";
}

export default function DashboardPage() {
  const kpiCards = [
    {
      title: "Active Threats",
      value: "08",
      subtitle: "2 Critical, 6 Medium severity",
      badge: "+2 last 24h",
      badgeStyle: "bg-red-500/10 text-red-400 border-red-500/20",
      valueColor: "text-red-400",
      borderHover: "hover:border-red-500/40",
      dotColor: "bg-red-400",
    },
    {
      title: "Protected Endpoints",
      value: "124",
      subtitle: "122 Online • 2 Awaiting patch",
      badge: "98.4% Healthy",
      badgeStyle: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
      valueColor: "text-cyan-400",
      borderHover: "hover:border-cyan-500/40",
      dotColor: "bg-cyan-400",
    },
    {
      title: "Blocked Intrusions",
      value: "1,284",
      subtitle: "Automated firewall & EDR mitigation",
      badge: "+18.4% vs last wk",
      badgeStyle: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      valueColor: "text-emerald-400",
      borderHover: "hover:border-emerald-500/40",
      dotColor: "bg-emerald-400",
    },
    {
      title: "Security Posture",
      value: "96%",
      subtitle: "ISO 27001 & SOC2 aligned",
      badge: "Optimal",
      badgeStyle: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      valueColor: "text-purple-400",
      borderHover: "hover:border-purple-500/40",
      dotColor: "bg-purple-400",
    },
  ];

  const attackVectors = [
    { name: "Brute Force & Credential Stuffing", count: 542, percent: 78, color: "bg-cyan-400" },
    { name: "Malicious Payload & Ransomware", count: 318, percent: 54, color: "bg-purple-400" },
    { name: "SQLi & Web Application Exploits", count: 264, percent: 42, color: "bg-emerald-400" },
    { name: "Anomalous Outbound Exfiltration", count: 160, percent: 26, color: "bg-amber-400" },
  ];

  const liveEvents = [
    {
      id: "INC-2094",
      threat: "SSH Brute-Force Surge Mitigated",
      vector: "T1110 • Credential Access",
      target: "prod-auth-node-01",
      severity: "Critical",
      time: "2 mins ago",
    },
    {
      id: "INC-2093",
      threat: "Unverified PowerShell Execution Blocked",
      vector: "T1059 • Execution",
      target: "fin-workstation-14",
      severity: "High",
      time: "14 mins ago",
    },
    {
      id: "INC-2092",
      threat: "Expired TLS 1.2 Cipher Handshake Rejected",
      vector: "Protocol Hardening",
      target: "api-gateway-eu-west",
      severity: "Medium",
      time: "41 mins ago",
    },
    {
      id: "INC-2091",
      threat: "Suspicious Port Scan from External ASN",
      vector: "T1046 • Network Discovery",
      target: "edge-firewall-02",
      severity: "Low",
      time: "1 hr ago",
    },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-slate-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-400">
            <span>NexVigil</span>
            <span className="text-slate-600">{"/"}</span>
            <span>Security Operations Centre</span>
          </div>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-white">
            Command Overview
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Continuous threat detection, endpoint telemetry, and automated incident response.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
            Live Telemetry Stream
          </span>
          <Link
            href="/dashboard/reports"
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-500/50 hover:text-white"
          >
            Export Audit Brief
          </Link>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map((card) => (
          <div
            key={card.title}
            className={"group rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-900 " + card.borderHover}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-400">{card.title}</p>
              <span className={"h-2 w-2 rounded-full " + card.dotColor} />
            </div>

            <div className="mt-4 flex items-baseline justify-between gap-2">
              <p className={"text-4xl font-bold tracking-tight " + card.valueColor}>
                {card.value}
              </p>
              <span className={"rounded-full border px-2.5 py-0.5 text-[11px] font-medium " + card.badgeStyle}>
                {card.badge}
              </span>
            </div>

            <p className="mt-3 text-xs text-slate-500">{card.subtitle}</p>

            {card.title === "Security Posture" && (
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-[96%] rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <section className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-gradient-to-br from-slate-900 via-slate-900 to-red-950/25 p-6">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">Threat Monitoring</h2>
                  <span className="rounded-md border border-red-500/20 bg-red-500/10 px-2.5 py-1 text-[11px] font-semibold text-red-400">
                    Action Required
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Triage active intrusion alerts, inspect behavioral anomalies, and isolate compromised hosts.
                </p>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-red-400">08 Active Threats</span>
                  <span className="text-xs text-slate-500">• 2 high priority</span>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/dashboard/threats"
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400"
                >
                  Launch Threat Console →
                </Link>
              </div>
            </section>

            <section className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/25 p-6">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">Device Management</h2>
                  <span className="rounded-md border border-cyan-500/20 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-400">
                    98.4% Coverage
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Enforce endpoint firewall policies, verify EDR agent heartbeats, and deploy security patches.
                </p>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-cyan-400">124 Endpoints</span>
                  <span className="text-xs text-slate-500">• 2 pending reboot</span>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  href="/dashboard/devices"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-cyan-500/50 hover:bg-slate-800"
                >
                  Manage Fleet →
                </Link>
              </div>
            </section>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Mitigated Attack Vectors</h2>
            <span className="text-xs text-slate-400">Last 7 days</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Distribution of blocked threats by technique
          </p>

          <div className="mt-6 space-y-5">
            {attackVectors.map((item) => (
              <div key={item.name}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-300">{item.name}</span>
                  <span className="font-mono font-semibold text-slate-200">{item.count}</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={"h-full rounded-full " + item.color}
                    style={{ width: item.percent + "%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">Live Security Incident Feed</h2>
            <p className="text-xs text-slate-400">
              Real-time detections mapped to MITRE ATT&amp;CK framework
            </p>
          </div>
          <Link
            href="/dashboard/threats"
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300"
          >
            View All Incidents →
          </Link>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="pb-3 font-semibold">Incident ID</th>
                <th className="pb-3 font-semibold">Detection Event</th>
                <th className="pb-3 font-semibold">MITRE Vector</th>
                <th className="pb-3 font-semibold">Target Asset</th>
                <th className="pb-3 font-semibold">Severity</th>
                <th className="pb-3 text-right font-semibold">Detected</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {liveEvents.map((ev) => (
                <tr key={ev.id} className="transition hover:bg-slate-800/40">
                  <td className="py-3.5 font-mono text-xs font-medium text-cyan-400">{ev.id}</td>
                  <td className="py-3.5 font-medium text-slate-200">{ev.threat}</td>
                  <td className="py-3.5 font-mono text-xs text-slate-400">{ev.vector}</td>
                  <td className="py-3.5 font-mono text-xs text-slate-300">{ev.target}</td>
                  <td className="py-3.5">
                    <span className={"inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium " + getSeverityBadge(ev.severity)}>
                      {ev.severity}
                    </span>
                  </td>
                  <td className="py-3.5 text-right text-xs text-slate-400">{ev.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}