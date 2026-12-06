"use client";

import { useState } from "react";

type DeviceItem = {
  id: string;
  hostname: string;
  ipAddress: string;
  os: string;
  department: string;
  agentVersion: string;
  status: "Online" | "Patch Pending" | "Isolated" | "Offline";
  firewall: "Enforced" | "Warning";
  lastHeartbeat: string;
};

const initialDevices: DeviceItem[] = [
  {
    id: "END-101",
    hostname: "prod-auth-node-01",
    ipAddress: "10.24.10.12",
    os: "Ubuntu 24.04 LTS",
    department: "Core Infrastructure",
    agentVersion: "v4.2.0",
    status: "Online",
    firewall: "Enforced",
    lastHeartbeat: "Just now",
  },
  {
    id: "END-102",
    hostname: "fin-workstation-14",
    ipAddress: "10.24.18.92",
    os: "Windows 11 Pro 24H2",
    department: "Finance & Treasury",
    agentVersion: "v4.1.8",
    status: "Patch Pending",
    firewall: "Warning",
    lastHeartbeat: "1 min ago",
  },
  {
    id: "END-103",
    hostname: "db-replica-eu-02",
    ipAddress: "10.24.44.11",
    os: "RHEL 9.4",
    department: "Data Engineering",
    agentVersion: "v4.2.0",
    status: "Online",
    firewall: "Enforced",
    lastHeartbeat: "Just now",
  },
  {
    id: "END-104",
    hostname: "api-gateway-eu-west",
    ipAddress: "10.24.12.40",
    os: "Debian 12",
    department: "Platform API",
    agentVersion: "v4.2.0",
    status: "Online",
    firewall: "Enforced",
    lastHeartbeat: "12 secs ago",
  },
  {
    id: "END-105",
    hostname: "exec-macbook-03",
    ipAddress: "10.24.30.19",
    os: "macOS Sequoia 15.1",
    department: "Executive",
    agentVersion: "v4.1.9",
    status: "Patch Pending",
    firewall: "Enforced",
    lastHeartbeat: "3 mins ago",
  },
  {
    id: "END-106",
    hostname: "ci-runner-prod-03",
    ipAddress: "10.24.12.7",
    os: "Ubuntu 24.04 LTS",
    department: "DevSecOps",
    agentVersion: "v4.2.0",
    status: "Online",
    firewall: "Enforced",
    lastHeartbeat: "Just now",
  },
  {
    id: "END-107",
    hostname: "legacy-print-srv-01",
    ipAddress: "10.24.55.80",
    os: "Windows Server 2019",
    department: "Facilities",
    agentVersion: "v4.0.2",
    status: "Offline",
    firewall: "Warning",
    lastHeartbeat: "4 hrs ago",
  },
];

function getDeviceStatusBadge(status: DeviceItem["status"]) {
  if (status === "Online") {
    return "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30";
  }
  if (status === "Patch Pending") {
    return "bg-amber-500/15 text-amber-400 border border-amber-500/30";
  }
  if (status === "Isolated") {
    return "bg-purple-500/15 text-purple-400 border border-purple-500/30";
  }
  return "bg-slate-700/40 text-slate-400 border border-slate-600/30";
}

export default function DeviceManagementPage() {
  const [devices, setDevices] = useState<DeviceItem[]>(initialDevices);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filterTabs = ["All", "Online", "Patch Pending", "Isolated", "Offline"];

  const filteredDevices = devices.filter((device) => {
    const matchesStatus =
      statusFilter === "All" || device.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      device.hostname.toLowerCase().includes(q) ||
      device.ipAddress.toLowerCase().includes(q) ||
      device.os.toLowerCase().includes(q) ||
      device.department.toLowerCase().includes(q) ||
      device.id.toLowerCase().includes(q);

    return matchesStatus && matchesSearch;
  });

  const onlineCount = devices.filter((d) => d.status === "Online").length;
  const patchCount = devices.filter((d) => d.status === "Patch Pending").length;
  const isolatedCount = devices.filter((d) => d.status === "Isolated").length;

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }

  function handleDeployPatch(id: string, hostname: string) {
    setDevices((prev) =>
      prev.map((d) =>
        d.id === id
          ? {
              ...d,
              status: "Online",
              agentVersion: "v4.2.0",
              firewall: "Enforced",
              lastHeartbeat: "Just now",
            }
          : d
      )
    );
    showToast("EDR agent v4.2.0 and security patches applied to " + hostname + ".");
  }

  function handleToggleIsolation(id: string, hostname: string, currentStatus: DeviceItem["status"]) {
    const nextStatus = currentStatus === "Isolated" ? "Online" : "Isolated";
    setDevices((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: nextStatus } : d))
    );
    if (nextStatus === "Isolated") {
      showToast(hostname + " quarantined from corporate network.");
    } else {
      showToast(hostname + " restored to active network VLAN.");
    }
  }

  function handlePatchAll() {
    setDevices((prev) =>
      prev.map((d) =>
        d.status === "Patch Pending"
          ? {
              ...d,
              status: "Online",
              agentVersion: "v4.2.0",
              firewall: "Enforced",
              lastHeartbeat: "Just now",
            }
          : d
      )
    );
    showToast("Fleet-wide EDR agent & firewall policy sync completed.");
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
            <span>Device Management</span>
          </div>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-white">
            Endpoint Fleet Inventory
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Monitor EDR sensor health, enforce host firewalls, and deploy zero-day patches.
          </p>
        </div>

        <button
          onClick={handlePatchAll}
          className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400"
        >
          Sync &amp; Patch All Pending ({patchCount})
        </button>
      </div>

      {/* Fleet Health Summary */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Healthy &amp; Online
          </p>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-emerald-400">
              {onlineCount < 10 ? "0" + onlineCount : onlineCount}
            </span>
            <span className="text-xs text-slate-500">EDR sensor v4.2.0 active</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Updates Pending
          </p>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-amber-400">
              {patchCount < 10 ? "0" + patchCount : patchCount}
            </span>
            <span className="text-xs text-slate-500">Awaiting security baseline</span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-slate-900/60 p-5">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Quarantined Hosts
          </p>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-bold text-purple-400">
              {isolatedCount < 10 ? "0" + isolatedCount : isolatedCount}
            </span>
            <span className="text-xs text-slate-500">Network isolated</span>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between rounded-2xl border border-slate-800/90 bg-slate-900/60 p-4">
        <div className="flex flex-wrap items-center gap-2">
          {filterTabs.map((tab) => {
            const isActive = statusFilter === tab;
            const count =
              tab === "All"
                ? devices.length
                : devices.filter((d) => d.status === tab).length;

            return (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                className={
                  "inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition " +
                  (isActive
                    ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20"
                    : "bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white")
                }
              >
                <span>{tab}</span>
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

        <div className="w-full lg:w-80">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search hostname, IP, OS, or team..."
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/80 px-4 py-2 text-xs text-slate-100 placeholder-slate-500 focus:border-cyan-500/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Devices Table */}
      <div className="mt-6 rounded-2xl border border-slate-800/90 bg-slate-900/60 p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 text-[11px] uppercase tracking-wider text-slate-400">
              <tr>
                <th className="pb-3.5 font-semibold">Endpoint &amp; OS</th>
                <th className="pb-3.5 font-semibold">IP &amp; Department</th>
                <th className="pb-3.5 font-semibold">Firewall &amp; Agent</th>
                <th className="pb-3.5 font-semibold">Status</th>
                <th className="pb-3.5 text-right font-semibold">Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredDevices.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-sm text-slate-400">
                    No endpoints match the current filter.
                  </td>
                </tr>
              ) : (
                filteredDevices.map((device) => (
                  <tr key={device.id} className="transition hover:bg-slate-800/40">
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-cyan-400">
                          {device.id}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          • Seen {device.lastHeartbeat}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-sm font-semibold text-slate-100">
                        {device.hostname}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">{device.os}</p>
                    </td>

                    <td className="py-4 pr-4">
                      <p className="font-mono text-xs text-slate-200">{device.ipAddress}</p>
                      <p className="mt-1 text-xs text-slate-400">{device.department}</p>
                    </td>

                    <td className="py-4 pr-4">
                      <span
                        className={
                          "text-xs font-medium " +
                          (device.firewall === "Enforced"
                            ? "text-emerald-400"
                            : "text-amber-400")
                        }
                      >
                        Firewall: {device.firewall}
                      </span>
                      <p className="mt-1 font-mono text-xs text-slate-400">
                        Agent {device.agentVersion}
                      </p>
                    </td>

                    <td className="py-4 pr-4">
                      <span
                        className={
                          "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium " +
                          getDeviceStatusBadge(device.status)
                        }
                      >
                        {device.status}
                      </span>
                    </td>

                    <td className="py-4 text-right">
                      <div className="inline-flex flex-wrap justify-end gap-2">
                        {device.status === "Patch Pending" && (
                          <button
                            onClick={() => handleDeployPatch(device.id, device.hostname)}
                            className="rounded-lg border border-cyan-500/30 bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/25"
                          >
                            Deploy Patch
                          </button>
                        )}

                        <button
                          onClick={() =>
                            handleToggleIsolation(device.id, device.hostname, device.status)
                          }
                          disabled={device.status === "Offline"}
                          className={
                            "rounded-lg border px-3 py-1.5 text-xs font-semibold transition disabled:opacity-40 " +
                            (device.status === "Isolated"
                              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                              : "border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20")
                          }
                        >
                          {device.status === "Isolated" ? "Release Host" : "Quarantine"}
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