export default function LandingPage({ onEnter }) {
  return (
    <div
      className="relative h-screen overflow-hidden bg-black text-gray-300"
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-black to-black" />
      <div className="absolute inset-0 opacity-35 [background-image:linear-gradient(rgba(0,240,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.06)_1px,transparent_1px)] [background-size:96px_96px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(0,240,255,0.1),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(57,255,20,0.08),_transparent_30%)]" />
      <div className="absolute inset-0 opacity-[0.08] [background:linear-gradient(120deg,rgba(245,158,11,0.35),transparent_18%,transparent_82%,rgba(245,158,11,0.18))]" />
      <div className="absolute left-1/2 top-20 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="absolute right-24 top-1/4 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="absolute left-16 bottom-16 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="pointer-events-none absolute inset-8 border border-cyan-950/60" />
      <div className="pointer-events-none absolute inset-12 border border-gray-900" />
      <div className="pointer-events-none absolute inset-x-24 top-20 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      <div className="pointer-events-none absolute inset-y-24 right-20 w-px bg-gradient-to-b from-transparent via-emerald-400/25 to-transparent" />
      <div className="pointer-events-none absolute left-10 top-10 h-24 w-24 border-l border-t border-cyan-800/60" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-24 w-24 border-b border-r border-emerald-800/60" />

      <div className="relative z-10 flex h-full flex-col px-6 py-8 lg:px-16">
        <main className="mx-auto flex w-full max-w-7xl flex-1 items-start pt-6">
          <div className="grid w-full gap-8 lg:grid-cols-[7fr_5fr] lg:items-start">
            <section className="pt-4">
              <p className="mb-4 text-sm uppercase tracking-[0.35em] text-cyan-700">
                Quantitative Dominion
              </p>
              <h1 className="text-6xl font-bold leading-[0.9] text-white drop-shadow-[0_0_18px_rgba(0,240,255,0.18)] sm:text-7xl lg:text-8xl">
                Sentinel Alpha
              </h1>
              <p className="mt-5 text-xl text-cyan-400 drop-shadow-[0_0_14px_rgba(0,240,255,0.18)] sm:text-2xl">
                The Apex Adversarial Trading Sandbox
              </p>
            </section>

            <div className="relative pt-2">
              <div className="absolute inset-x-6 bottom-0 top-10 rounded-[2rem] bg-gradient-to-b from-amber-500/10 via-transparent to-black blur-2xl" />
              <div className="absolute inset-x-10 bottom-[-1.25rem] h-10 rounded-[999px] bg-black/80 blur-xl" />
              <section className="relative rounded-[2rem] border border-amber-900/40 bg-[#050505]/95 p-10 shadow-[0_0_80px_rgba(0,240,255,0.05)]">
                <div className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-cyan-950/50" />
                <div className="pointer-events-none absolute inset-x-8 inset-y-7 rounded-[1.3rem] border border-emerald-900/25" />
                <div className="relative mb-6 flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff003f]" />
                </div>

                <div className="relative rounded-[1.5rem] border border-gray-800 bg-black/70 px-8 py-8 shadow-[inset_0_0_40px_rgba(245,158,11,0.05)]">
                  <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(57,255,20,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.05)_1px,transparent_1px)] [background-size:32px_32px]" />
                  <h2 className="relative text-3xl font-semibold text-white">
                    Stability Is a Beautiful Lie
                  </h2>
                  <p className="relative mt-5 text-lg leading-relaxed text-gray-400">
                    Traditional backtests flatter fragile systems by assuming orderly liquidity,
                    rational price discovery, and a world without panic. Sentinel Alpha rejects
                    that fantasy. This engine injects AI-generated chaos into the market arena,
                    unleashing flash crashes, regulatory shocks, predatory latency warfare, and
                    institutional capital reallocations to forge trading algorithms that can
                    endure real hostility.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onEnter}
                  className="mt-10 inline-flex min-h-16 items-center justify-center rounded-2xl border border-emerald-300 bg-emerald-500 px-10 py-5 text-xl font-bold tracking-[0.12em] text-black shadow-[0_0_40px_rgba(57,255,20,0.28),inset_0_-8px_14px_rgba(0,0,0,0.28)] transition hover:bg-emerald-400 animate-pulse"
                >
                  ENTER THE TERMINAL
                </button>
              </section>
            </div>
          </div>
        </main>

        <footer className="relative z-10 pt-8 text-center text-sm italic tracking-[0.18em] text-gray-600">
          INVENTED BY APOORV AWASTHI
        </footer>
      </div>
    </div>
  );
}
