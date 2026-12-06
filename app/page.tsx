import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#060b14] text-white flex flex-col justify-between">
      {/* Top Navbar */}
      <header className="flex items-center justify-between px-8 py-6 border-b border-slate-800/80">
        <div className="text-2xl font-bold tracking-tight text-cyan-400">
          NexVigil
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-300">
          <a href="#features" className="hover:text-cyan-400 transition">
            Features
          </a>
          <Link href="/dashboard" className="hover:text-cyan-400 transition">
            SOC Dashboard
          </Link>
        </nav>
        <Link
          href="/login"
          className="px-5 py-2.5 rounded-lg bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300 transition"
        >
          Get Started
        </Link>
      </header>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-medium tracking-wider uppercase rounded-full border border-cyan-400/40 text-cyan-300 bg-cyan-950/30">
          Next Generation Digital Security
        </span>
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
          Stay Ahead. <br />
          <span className="text-cyan-400">Stay Protected.</span>
        </h1>
        <p className="mt-6 text-lg text-slate-300 max-w-2xl mx-auto">
          Welcome to NexVigil. Discover a smarter way to monitor, protect, and
          manage your digital infrastructure in real time.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/login"
            className="px-7 py-3.5 rounded-lg bg-cyan-400 text-slate-950 font-semibold hover:bg-cyan-300 transition"
          >
            Explore NexVigil
          </Link>
          <Link
            href="/dashboard"
            className="px-7 py-3.5 rounded-lg border border-slate-700 text-slate-200 font-semibold hover:border-cyan-400 hover:text-cyan-300 transition"
          >
            Open SOC Console
          </Link>
        </div>
      </section>

      {/* Feature Cards */}
      <section
        id="features"
        className="max-w-6xl mx-auto px-6 pb-20 grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="p-6 rounded-xl bg-slate-900/70 border border-slate-800">
          <h3 className="text-lg font-semibold text-cyan-400">
            Real-Time Monitoring
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            Stay informed with continuous endpoint telemetry and live threat
            visibility.
          </p>
        </div>
        <div className="p-6 rounded-xl bg-slate-900/70 border border-slate-800">
          <h3 className="text-lg font-semibold text-cyan-400">
            Smart Protection
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            Identify potential risks, triage active intrusions, and isolate
            compromised hosts.
          </p>
        </div>
        <div className="p-6 rounded-xl bg-slate-900/70 border border-slate-800">
          <h3 className="text-lg font-semibold text-cyan-400">
            Advanced Insights
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            Generate executive compliance reports and enforce endpoint security
            policies.
          </p>
        </div>
      </section>
    </main>
  );
}