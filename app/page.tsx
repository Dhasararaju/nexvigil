export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between px-8 py-6">
        <h1 className="text-3xl font-bold text-cyan-400">
          NexVigil
        </h1>

        <div className="hidden gap-8 md:flex">
          <a href="#" className="hover:text-cyan-400">Home</a>
          <a href="#features" className="hover:text-cyan-400">Features</a>
          <a href="#about" className="hover:text-cyan-400">About</a>
        </div>

        <button className="rounded-lg bg-cyan-400 px-5 py-2 font-bold text-slate-950">
          Get Started
        </button>
      </nav>

      <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <p className="mb-6 rounded-full border border-cyan-400/40 px-5 py-2 text-cyan-300">
          Next Generation Digital Security
        </p>

        <h2 className="max-w-4xl text-5xl font-extrabold md:text-7xl">
          Stay Ahead.
          <span className="block text-cyan-400">
            Stay Protected.
          </span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg text-slate-400">
          Welcome to NexVigil. Discover a smarter way to
          monitor, protect and manage your digital world.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <button className="rounded-lg bg-cyan-400 px-7 py-3 font-bold text-slate-950">
            Explore NexVigil
          </button>

          <button className="rounded-lg border border-slate-600 px-7 py-3">
            Learn More
          </button>
        </div>
      </section>

      <section id="features" className="grid gap-6 px-8 pb-20 md:grid-cols-3">
        {[
          {
            title: "Real-Time Monitoring",
            description: "Stay informed with continuous digital visibility."
          },
          {
            title: "Smart Protection",
            description: "Identify potential risks and security concerns."
          },
          {
            title: "Advanced Insights",
            description: "Make smarter decisions with useful information."
          }
        ].map((feature) => (
          <div key={feature.title} className="rounded-2xl border border-slate-800 bg-slate-900 p-7">
            <h3 className="mb-3 text-xl font-bold text-cyan-400">
              {feature.title}
            </h3>
            <p className="text-slate-400">
              {feature.description}
            </p>
          </div>
        ))}
      </section>

      <footer id="about" className="border-t border-slate-800 py-7 text-center text-slate-500">
        © 2026 NexVigil. All rights reserved.
      </footer>
    </main>
  );
}