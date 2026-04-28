const FAQ_CARDS = [
  {
    question: "What is Sentinel Alpha?",
    answer:
      "Sentinel Alpha is an adversarial quantitative trading sandbox. Traditional algorithmic backtests fail because they assume stable markets. This platform injects AI-generated macro-economic shocks (flash crashes, regulatory crackdowns) into a live order book to test how trading algorithms survive under extreme stress.",
  },
  {
    question: "Who are the Trading Bots?",
    answer:
      "The ecosystem contains four distinct agents: Mean Reversion believes prices will return to average and buys the dip. Momentum follows the trend and panic-sells during crashes. Smart Risk uses a hardcoded circuit breaker to stop trading if losses exceed 10%. Apex-Shark is a predatory algorithm that uses latency arbitrage to front-run the other bots and steal micro-profits.",
  },
  {
    question: "What is the Market Arena (The Chart)?",
    answer:
      "The central chart visualizes the war. The primary blue line represents the underlying asset's market price. The secondary lines track the total equity of the trading bots in real-time. If a bot's line crashes to zero, it has been liquidated by the market.",
  },
  {
    question: "What do the God Mode controls do?",
    answer:
      "Real markets are unpredictable. The God Mode panel allows the user to manually override the simulation and instantly inject a Flash Crash or a Bull Rally to stress-test the bots' risk management systems on command.",
  },
  {
    question: "What is the HFT Execution Feed?",
    answer:
      "High-Frequency Trading operates faster than human comprehension. The execution feed provides a millisecond-level audit log of the bots' behavior. Green indicates buying pressure, red indicates selling, magenta exposes the Apex-Shark, and gold marks CIO interventions.",
  },
  {
    question: "Who is the CIO Meta-Agent?",
    answer:
      "Institutional funds do not simply watch bots lose money. Every 30 ticks, the CIO Meta-Agent evaluates the entire portfolio. If one bot is hemorrhaging capital, the CIO intervenes by reallocating cash toward the strongest performer to preserve the fund's survival.",
  },
];

export default function LearningPage({ onBack, viewName = "AXIOMATA" }) {
  return (
    <div
      className="min-h-screen bg-black px-6 py-8 text-gray-300 lg:px-12"
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      <div className="mx-auto max-w-7xl">
        <nav className="mb-8 flex items-center justify-between gap-4 border-b border-gray-800 pb-4">
          <div className="text-sm uppercase tracking-[0.2em] text-cyan-700">
            Sentinel Knowledge Base
          </div>
          <button
            type="button"
            onClick={onBack}
            className="rounded-lg border border-cyan-900 bg-[#050505] px-4 py-2 text-sm font-semibold text-cyan-400 transition hover:border-cyan-700 hover:text-cyan-300"
          >
            Back to Terminal
          </button>
        </nav>

        <header className="mb-10">
          <h1 className="text-4xl font-bold text-cyan-400 sm:text-5xl">
            The Sentinel {viewName}: Architecture & Logic
          </h1>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-gray-500">
            A guided reading of the simulation architecture, the combatants inside it,
            and the mechanisms that make the arena hostile enough to matter.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FAQ_CARDS.map((card) => (
            <article
              key={card.question}
              className="rounded-xl border border-gray-800 bg-[#050505] p-6"
            >
              <h2 className="text-xl font-semibold text-emerald-400">
                {card.question}
              </h2>
              <p className="mt-4 leading-relaxed text-gray-400">
                {card.answer}
              </p>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
