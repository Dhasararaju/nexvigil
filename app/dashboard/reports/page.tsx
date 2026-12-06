"use client";

import { useState } from "react";

type AuditReport = {
  id: string;
  title: string;
  framework: string;
  generatedDate: string;
  author: string;
  findings: string;
  status: "Ready" | "Under Review";
  fileSize: string;
};

const initialReports: AuditReport[] = [
  {
    id: "RPT-2026-12",
    title: "Monthly Executive Threat & Posture Summary",
    framework: "ISO/IEC 27001:2022",
    generatedDate: "Dec 06, 2026",
    author: "NexVigil Automated Engine",
    findings: "0 Critical • 2 Minor Observations",
    status: "Ready",
    fileSize: "2.4 MB",
  },
  {
    id: "RPT-2026-11",
    title: "SOC 2 Type II Continuous Control Attestation",
    framework: "AICPA SOC 2",
    generatedDate: "Dec 01, 2026",
    author: "SecOps Compliance Bot",
    findings: "98.4% Controls Passing",
    status: "Ready",
    fileSize: "4.1 MB",
  },
  {
    id: "RPT-2026-10",
    title: "Q4 Penetration Test & Vulnerability Remediation",
    framework: "OWASP Top 10 / NIST",
    generatedDate: "Nov 24, 2026",
    author: "Red Team Operations",
    findings: "14 Patched • 1 Pending Reboot",
    status: "Ready",
    fileSize: "5.8 MB",
  },
  {
    id: "RPT-2026-09",
    title: "Endpoint Zero-Trust & Encryption Audit",
    framework: "CIS Benchmarks v8",
    generatedDate: "Nov 15, 2026",
    author: "NexVigil Automated Engine",
    findings: "124/124 Disks Encrypted",
    status: "Under Review",
    fileSize: "1.9 MB",
  },
];

const complianceFrameworks = [
  {
    name: "ISO/IEC 27001:2022",
    score: 96,
    controlsPassed: "110 / 114 Controls",
    status: "Compliant",
    barColor: "bg-emerald-400",
    badgeStyle: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  },
  {
    name: "SOC 2 Type II",
    score: 98,
    controlsPassed: "63 / 64 Criteria",
    status: "Audit Ready",
    barColor: "bg-cyan-400",
    badgeStyle: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
  },
  {
    name: "NIST CSF 2.0",
    score: 91,
    controlsPassed: "98 / 108 Subcategories",
    status: "In Progress",
    barColor: "bg-purple-400",
    badgeStyle: "bg-purple-500/15 text-purple-400 border-purple-500/30",
  },
  {
    name: "GDPR Data Protection",
    score: 94,
    controlsPassed: "47 / 50 Safeguards",
    status: "Compliant",
    barColor: "bg-blue-400",
    badgeStyle: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  },
];

export default function SecurityReportsPage() {
  const [reports, setReports] = useState<AuditReport[]>(initialReports);
  const [selectedFramework, setSelectedFramework] = useState<string>("ISO/IEC 27001:2022");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3400);
  }

  function handleGenerateReport() {
    const newId = "RPT-2026-" + (reports.length + 9);
    const newReport: AuditReport = {
      id: newId,
      title: selectedFramework + " On-Demand Posture Brief",
      framework: selectedFramework,
      generatedDate: "Dec 06, 2026",
      author: "SecOps Admin",
      findings: "0 Critical • Snapshot Verified",
      status: "Ready",
      fileSize: "2.1 MB",
    };

    setReports((prev) => [newReport, ...prev]);
    showToast("Generated " + newId + " (" + selectedFramework + ") audit package.");
  }

  function handleDownloadReport(report: AuditReport) {
    const summaryText =
      "NEXVIGIL SECURITY AUDIT BRIEF\n" +
      "Report ID: " + report.id + "\n" +
      "Title: " + report.title + "\n" +
      "Framework: " + report.framework + "\n" +
      "Generated: " + report.generatedDate + "\n" +
      "Findings: " + report.findings + "\n" +
      "Status: " + report.status + "\n";

    const blob = new Blob([summaryText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = report.id + "-audit-brief.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast("Downloaded " + report.id + "-audit-brief.txt");
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-cyan-500/40 bg-slate-900 px-4 py-3 text-xs font-medium text-cyan-300 shadow-2xl shadow-cyan-500/10">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-slate-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-400">
            <span>NexVigil</span>
            <span className="text-slate-600">{"/"}</span>
            <span>Security Reports</span>
          </div>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-white">
            Compliance &amp; Audit Centre
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Regulatory readiness scorecards, automated evidence collection, and executive briefs.
          </p>
        </div>

        {/* On-Demand Report Generator */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedFramework}
            onChange={(e) => setSelectedFramework(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-slate-200 focus:border-cyan-500/60 focus:outline-none"
          >
            <option value="ISO/IEC 27001:2022">ISO/IEC 27001:2022</option>
            <option value="AICPA SOC 2">AICPA SOC 2 Type II</option>
            <option value="NIST CSF 2.0">NIST CSF 2.0</option>
            <option value="GDPR Data Protection">GDPR Data Protection</option>
          </select>

          <button
            onClick={handleGenerateReport}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400"
          >
            Generate Audit Brief
          </button>
        </div>
      </div>

      {/* Compliance Scorecards */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {complianceFrameworks.map((item) => (
          <div
            key={item.name}
            className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6 transition hover:border-slate-700"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-white">{item.name}</p>
              <span
                className={
                  "rounded-full border px-2.5 py-0.5 text-[10px] font-semibold " +
                  item.badgeStyle
                }
              >
                {item.status}
              </span>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="text-3xl font-bold text-white">{item.score}%</span>
              <span className="text-xs text-slate-400">{item.controlsPassed}</span>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className={"h-full rounded-full " + item.barColor}
                style={{ width: item.score + "%" }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Generated Reports Table */}
      <div className="mt-8 rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-white">Published Security Briefs</h2>
            <p className="text-xs text-slate-400">
              Click Download to export a timestamped compliance summary file
            </p>
          </div>
          <span className="text-xs text-slate-400">{reports.length} Archives Available</span>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="pb-3.5 font-semibold">Report ID &amp; Title</th>
                <th className="pb-3.5 font-semibold">Framework</th>
                <th className="pb-3.5 font-semibold">Audit Findings</th>
                <th className="pb-3.5 font-semibold">Generated</th>
                <th className="pb-3.5 text-right font-semibold">Export</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {reports.map((report) => (
                <tr key={report.id} className="transition hover:bg-slate-800/40">
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-cyan-400">
                        {report.id}
                      </span>
                      <span className="text-[11px] text-slate-500">• {report.fileSize}</span>
                    </div>
                    <p className="mt-1 font-medium text-slate-100">{report.title}</p>
                    <p className="mt-0.5 text-xs text-slate-500">By {report.author}</p>
                  </td>

                  <td className="py-4 pr-4">
                    <span className="rounded-lg border border-slate-700 bg-slate-800/80 px-2.5 py-1 font-mono text-xs text-slate-200">
                      {report.framework}
                    </span>
                  </td>

                  <td className="py-4 pr-4 text-xs text-slate-300">{report.findings}</td>

                  <td className="py-4 pr-4 text-xs text-slate-400">{report.generatedDate}</td>

                  <td className="py-4 text-right">
                    <button
                      onClick={() => handleDownloadReport(report)}
                      className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
                    >
                      Download Brief ↓
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}