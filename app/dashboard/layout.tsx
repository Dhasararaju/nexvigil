"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV_ITEMS = [
  { label: "Overview", href: "/dashboard" },
  { label: "Threat Monitoring", href: "/dashboard/threats", badge: "08" },
  { label: "Device Management", href: "/dashboard/devices" },
  { label: "Security Reports", href: "/dashboard/reports" },
  { label: "Settings", href: "/dashboard/settings" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleSignOut() {
    await fetch("/api/auth/login", { method: "DELETE" }).catch(() => {});
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen bg-[#040812] text-slate-100">
      <aside className="flex w-64 shrink-0 flex-col justify-between border-r border-slate-800/80 bg-[#060b19] p-5">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/15 font-bold text-cyan-400">
              NV
            </div>
            <div>
              <p className="text-base font-extrabold tracking-tight text-white">
                NexVigil
              </p>
              <p className="font-mono text-[9px] font-semibold tracking-widest text-cyan-400">
                CYBERSECURITY PLATFORM
              </p>
            </div>
          </Link>

          <p className="mt-8 px-3 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-500">
            MAIN MENU
          </p>

          <nav className="mt-3 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold transition " +
                    (active
                      ? "border border-cyan-400/40 bg-cyan-400/15 text-cyan-300"
                      : "text-slate-400 hover:bg-slate-900 hover:text-white")
                  }
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="rounded-full bg-rose-500 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-slate-800/80 pt-4">
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-2.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400/20"
          >
            <span>← Back to Login</span>
          </button>
          <Link
            href="/"
            className="flex w-full items-center justify-center rounded-xl px-3.5 py-2 text-[11px] font-medium text-slate-400 transition hover:bg-slate-900 hover:text-white"
          >
            Landing Page
          </Link>
        </div>
      </aside>

      <main className="flex-1 overflow-x-hidden">{children}</main>
    </div>
  );
}