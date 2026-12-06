"use client";

import { useState } from "react";

type PolicyToggle = {
  id: string;
  title: string;
  description: string;
  category: string;
  enabled: boolean;
};

const initialPolicies: PolicyToggle[] = [
  {
    id: "auto-block-ip",
    title: "Automated Edge IP Containment",
    description:
      "Immediately drop inbound traffic from source IPs exceeding 15 failed authentication attempts within 60 seconds.",
    category: "Zero-Trust Network",
    enabled: true,
  },
  {
    id: "edr-auto-isolate",
    title: "Autonomous Ransomware Host Quarantine",
    description:
      "Isolate any endpoint from internal VLANs when anomalous file-encryption entropy or unauthorized PowerShell execution is detected.",
    category: "Endpoint Defense",
    enabled: true,
  },
  {
    id: "tls-strict",
    title: "Enforce Strict TLS 1.3 Cipher Suites",
    description:
      "Reject legacy TLS 1.1 and 1.2 downgrade handshakes across all public-facing API gateways and proxies.",
    category: "Protocol Hardening",
    enabled: true,
  },
  {
    id: "geo-fencing",
    title: "High-Risk ASN & Geo-IP Blocking",
    description:
      "Block administrative console logins originating from unrecognized anonymizer nodes and TOR exit relays.",
    category: "Access Control",
    enabled: false,
  },
];

export default function SettingsPage() {
  const [policies, setPolicies] = useState<PolicyToggle[]>(initialPolicies);
  const [alertEmail, setAlertEmail] = useState<string>("soc-alerts@nexvigil.io");
  const [slackWebhook, setSlackWebhook] = useState<string>(
    "https://hooks.slack.com/services/T04NEX/B09VIGIL/x9K2mP"
  );
  const [severityThreshold, setSeverityThreshold] = useState<string>("High & Critical");
  const [retentionDays, setRetentionDays] = useState<string>("90 Days");
  const [apiKeyVisible, setApiKeyVisible] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const apiKey = "nxv_live_98f4a2c1e7b04d83a619c4f20b88d12e";

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }

  function handleTogglePolicy(id: string) {
    setPolicies((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const nextState = !item.enabled;
          showToast(
            item.title + (nextState ? " enabled." : " disabled.")
          );
          return { ...item, enabled: nextState };
        }
        return item;
      })
    );
  }

  function handleSaveConfiguration(e: React.FormEvent) {
    e.preventDefault();
    showToast("NexVigil platform configuration and alert thresholds saved.");
  }

  function handleCopyApiKey() {
    navigator.clipboard.writeText(apiKey);
    showToast("Telemetry ingestion API key copied to clipboard.");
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
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-b border-slate-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-400">
            <span>NexVigil</span>
            <span className="text-slate-600">{"/"}</span>
            <span>Settings</span>
          </div>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-white">
            Platform &amp; Policy Configuration
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage autonomous Zero-Trust defense rules, SOC alert routing, and telemetry keys.
          </p>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
          Policy Engine v4.2.0 Synced
        </span>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left 2 Columns: Autonomous Defense Policies */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Autonomous Defense &amp; Zero-Trust Rules
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">
                  Toggle automated containment actions executed by NexVigil EDR sensors
                </p>
              </div>
              <span className="text-xs font-medium text-emerald-400">
                {policies.filter((p) => p.enabled).length} of {policies.length} Active
              </span>
            </div>

            <div className="mt-5 divide-y divide-slate-800/70">
              {policies.map((policy) => (
                <div
                  key={policy.id}
                  className="flex items-start justify-between gap-4 py-4 first:pt-1 last:pb-1"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-sm font-semibold text-slate-100">
                        {policy.title}
                      </h3>
                      <span className="rounded-md border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-[10px] font-medium text-cyan-300">
                        {policy.category}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {policy.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleTogglePolicy(policy.id)}
                    aria-pressed={policy.enabled}
                    className={
                      "relative mt-1 inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none " +
                      (policy.enabled ? "bg-cyan-500" : "bg-slate-700")
                    }
                  >
                    <span
                      className={
                        "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 " +
                        (policy.enabled ? "translate-x-5" : "translate-x-0")
                      }
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Telemetry Ingestion API Key */}
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6">
            <h2 className="text-lg font-semibold text-white">
              Sensor Telemetry Ingestion Key
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Used by Linux/Windows EDR agents to authenticate encrypted log streams
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex-1 rounded-xl border border-slate-700/80 bg-slate-950 px-4 py-2.5 font-mono text-xs text-cyan-300">
                {apiKeyVisible
                  ? apiKey
                  : "nxv_live_••••••••••••••••••••••••••••••••"}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setApiKeyVisible(!apiKeyVisible)}
                  className="rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
                >
                  {apiKeyVisible ? "Hide Key" : "Reveal"}
                </button>

                <button
                  type="button"
                  onClick={handleCopyApiKey}
                  className="rounded-xl border border-cyan-500/30 bg-cyan-500/15 px-3.5 py-2.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/25"
                >
                  Copy Key
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: SOC Alert Routing & Retention */}
        <form
          onSubmit={handleSaveConfiguration}
          className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6"
        >
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-semibold text-white">
                SOC Alert Routing
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                Configure incident escalation channels
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Primary SOC Distribution Email
              </label>
              <input
                type="email"
                value={alertEmail}
                onChange={(e) => setAlertEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2 text-xs text-slate-100 focus:border-cyan-500/60 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Slack / SIEM Webhook URL
              </label>
              <input
                type="text"
                value={slackWebhook}
                onChange={(e) => setSlackWebhook(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2 font-mono text-xs text-slate-300 focus:border-cyan-500/60 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Escalation Severity Threshold
              </label>
              <select
                value={severityThreshold}
                onChange={(e) => setSeverityThreshold(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2 text-xs text-slate-100 focus:border-cyan-500/60 focus:outline-none"
              >
                <option value="Critical Only">Critical Only</option>
                <option value="High & Critical">High &amp; Critical</option>
                <option value="All Detections">All Detections (Medium+)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Audit Log Retention Window
              </label>
              <select
                value={retentionDays}
                onChange={(e) => setRetentionDays(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950 px-3.5 py-2 text-xs text-slate-100 focus:border-cyan-500/60 focus:outline-none"
              >
                <option value="30 Days">30 Days (Standard)</option>
                <option value="90 Days">90 Days (SOC 2 Recommended)</option>
                <option value="365 Days">365 Days (ISO 27001 Archive)</option>
              </select>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800">
            <button
              type="submit"
              className="w-full rounded-xl bg-cyan-500 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400"
            >
              Save Platform Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}