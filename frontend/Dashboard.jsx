import { useEffect, useMemo, useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const MAX_HISTORY_POINTS = 60;
const SIMULATION_ID = "sim-001";
const API_BASE_URL = "https://sentinel-alpha-engine.onrender.com";
const SIMULATION_URL = `${API_BASE_URL}/simulation/${SIMULATION_ID}`;
const AGENT_COLORS = {
  "Apex-Shark": "#ec4899",
  "Bot 1": "#22c55e",
  "Bot 2": "#a855f7",
  "Bot 3": "#f97316",
};

export default function Dashboard() {
  const [history, setHistory] = useState([]);
  const [currentState, setCurrentState] = useState({
    tick: 0,
    price: 100,
    agent_stats: [],
    latest_news: "Market trading normally under stable conditions.",
    bids: [],
    asks: [],
    trade_logs: [],
  });

  useEffect(() => {
    const existingLink = document.querySelector('link[data-sentinel-font="playfair-display"]');
    if (existingLink) {
      return undefined;
    }

    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap";
    fontLink.dataset.sentinelFont = "playfair-display";
    document.head.appendChild(fontLink);

    return () => {
      if (fontLink.parentNode) {
        fontLink.parentNode.removeChild(fontLink);
      }
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function pollSimulation() {
      try {
        const response = await fetch(SIMULATION_URL);
        if (!response.ok) {
          return;
        }

        const data = await response.json();
        if (!isMounted) {
          return;
        }

        setCurrentState({
          tick: data.tick,
          price: data.price,
          agent_stats: data.agent_stats,
          latest_news: data.latest_news,
          bids: data.bids,
          asks: data.asks,
          trade_logs: data.trade_logs,
        });

        setHistory((previousHistory) => {
          const agentCashByName = Object.fromEntries(
            data.agent_stats.map((agent) => [agent.name, agent.cash]),
          );
          const nextHistory = [
            ...previousHistory,
            {
              tick: data.tick,
              price: data.price,
              ...agentCashByName,
            },
          ];

          return nextHistory.slice(-MAX_HISTORY_POINTS);
        });
      } catch (error) {
        console.error("Failed to poll simulation state:", error);
      }
    }

    pollSimulation();
    const intervalId = window.setInterval(pollSimulation, 1000);

    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
    };
  }, []);

  async function injectShock(shockType) {
    try {
      await fetch(`${API_BASE_URL}/simulation/${SIMULATION_ID}/inject`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ shock_type: shockType }),
      });
    } catch (error) {
      console.error("Failed to inject manual shock:", error);
    }
  }

  const latestMetrics = useMemo(
    () => [
      { label: "Tick", value: currentState.tick },
      { label: "Current Price", value: `$${currentState.price.toFixed(2)}` },
    ],
    [currentState],
  );

  const isNormalNews = useMemo(() => {
    const normalizedHeadline = currentState.latest_news.toLowerCase();
    return normalizedHeadline.includes("stable") || normalizedHeadline.includes("normal");
  }, [currentState.latest_news]);

  const leaderboardStats = useMemo(
    () =>
      [...currentState.agent_stats].sort((leftAgent, rightAgent) => rightAgent.cash - leftAgent.cash),
    [currentState.agent_stats],
  );

  return (
    <div
      className="min-h-screen w-full flex flex-col p-4 bg-black text-gray-300 overflow-y-auto"
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      <header className="shrink-0">
        <div className="flex items-end justify-between gap-4 border-b border-cyan-950 pb-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-cyan-400">
              Sentinel Alpha
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Multi-agent adversarial trading terminal
            </p>
          </div>
          <div className="text-right text-xs uppercase tracking-[0.2em] text-cyan-700">
            Live Simulation
          </div>
        </div>

        <section
          className={
            isNormalNews
              ? "mt-4 rounded-xl border border-gray-800 bg-[#050505] px-5 py-4 text-gray-300"
              : "mt-4 rounded-xl border border-rose-700 bg-rose-600 px-5 py-4 text-white"
          }
        >
          <p
            className={
              isNormalNews
                ? "text-xs font-medium uppercase tracking-[0.18em] text-gray-600"
                : "text-xs font-bold uppercase tracking-[0.18em] text-rose-100"
            }
          >
            Breaking News
          </p>
          <p className={isNormalNews ? "mt-2 text-sm" : "mt-2 text-sm font-bold"}>
            {currentState.latest_news}
          </p>
        </section>
      </header>

      <div className="grid grid-cols-12 gap-4 mt-4">
        <section className="col-span-3 flex flex-col gap-4">
          <div className="bg-[#050505] border border-gray-800 rounded-xl p-4">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
              {latestMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-lg border border-cyan-950 bg-black p-4"
                >
                  <p className="text-sm uppercase tracking-[0.15em] text-gray-500">{metric.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-cyan-400">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#050505] border border-gray-800 rounded-xl p-4">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-cyan-400">God Mode Controls</h2>
              <p className="text-sm text-gray-500">
                Trigger one-shot adversarial overrides against the live simulation.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={() => injectShock("crash")}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-rose-700 bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-rose-500"
              >
                Inject Flash Crash
              </button>
              <button
                type="button"
                onClick={() => injectShock("bull")}
                className="inline-flex min-h-11 items-center justify-center rounded-lg border border-emerald-500 bg-emerald-400 px-5 py-3 text-sm font-semibold text-black transition hover:bg-emerald-300"
              >
                Inject Bull Rally
              </button>
            </div>
          </div>

          <div className="bg-[#050505] border border-gray-800 rounded-xl p-4">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-cyan-400">Live Leaderboard</h2>
              <p className="text-sm text-gray-500">
                Real-time portfolio standings across the agent ecology.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {leaderboardStats.map((agent) => (
                <div
                  key={agent.name}
                  className="rounded-lg border border-gray-800 bg-black p-4 flex flex-col justify-between min-h-[140px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-white">{agent.name}</p>
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: AGENT_COLORS[agent.name] ?? "#94a3b8" }}
                    />
                  </div>
                  <p className="mt-3 text-xl font-semibold text-emerald-400">
                    {agent.cash.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })}
                  </p>
                  <p className="mt-2 text-sm text-gray-500">
                    Inventory: <span className="text-gray-200">{agent.inventory}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="col-span-6 flex flex-col gap-4">
          <div className="bg-[#050505] border border-gray-800 rounded-xl p-4">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-cyan-400">
                Market and Trader Equity
              </h2>
              <p className="text-sm text-gray-500">
                Price and agent cash over the latest polling window.
              </p>
            </div>

            <div className="min-h-[500px] w-full">
              <ResponsiveContainer width="100%" height={500}>
                <LineChart data={history} margin={{ top: 12, right: 16, left: 0, bottom: 8 }}>
                  <CartesianGrid stroke="#082f49" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="tick"
                    stroke="#155e75"
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#155e75"
                    tickLine={false}
                    axisLine={false}
                    domain={["auto", "auto"]}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    stroke="#155e75"
                    tickLine={false}
                    axisLine={false}
                    domain={["auto", "auto"]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#050505",
                      border: "1px solid #1f2937",
                      borderRadius: "0.5rem",
                      color: "#d1d5db",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="price"
                    yAxisId="right"
                    name="Price"
                    stroke="#00f0ff"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 5 }}
                  />
                  {currentState.agent_stats.map((agent) => (
                    <Line
                      key={agent.name}
                      type="monotone"
                      dataKey={agent.name}
                      name={`${agent.name} Cash`}
                      stroke={AGENT_COLORS[agent.name] ?? "#94a3b8"}
                      strokeWidth={2}
                      dot={false}
                      activeDot={{ r: 5 }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[#050505] border border-gray-800 rounded-xl p-4 h-64 overflow-hidden">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-cyan-400">Live Execution Feed</h2>
              <p className="text-sm text-gray-500">
                High-speed execution ticker across all active agents.
              </p>
            </div>

            <div className="h-[calc(100%-4rem)] overflow-y-auto rounded-lg border border-gray-800 bg-black px-4 py-3 font-mono text-sm">
              {currentState.trade_logs.map((tradeLog, index) => (
                <p
                  key={`${index}-${tradeLog}`}
                  className={
                    tradeLog.includes("[CIO OVERRIDE]")
                      ? "rounded bg-amber-500/10 px-2 py-1 font-bold text-amber-400"
                      : tradeLog.includes("[LATENCY ARBITRAGE]") || tradeLog.includes("[PREDATOR SCALP]")
                        ? "rounded bg-fuchsia-500/10 px-2 py-1 font-bold text-fuchsia-500"
                      : tradeLog.includes("BOUGHT")
                        ? "text-emerald-400"
                      : tradeLog.includes("SOLD")
                        ? "text-rose-600"
                        : "text-gray-500"
                  }
                >
                  {tradeLog}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="col-span-3">
          <div className="flex flex-col h-full bg-[#050505] border border-gray-800 rounded-xl p-4 overflow-y-auto">
            <div className="mb-4 shrink-0">
              <h3 className="text-lg font-semibold text-cyan-400">Live Order Book</h3>
              <p className="text-sm text-gray-500">Five levels of simulated market depth.</p>
            </div>

            <div className="grid grid-cols-2 gap-2 border-b border-gray-800 pb-2 text-xs font-medium uppercase tracking-[0.15em] text-gray-600 shrink-0">
              <span>Price</span>
              <span className="text-right">Volume</span>
            </div>

            <div className="mt-3 flex flex-col gap-2">
              <div className="flex flex-col gap-2">
                {currentState.asks.map((ask, index) => (
                  <div
                    key={`ask-${index}-${ask.price}`}
                    className="grid grid-cols-2 gap-2 text-sm text-rose-600"
                  >
                    <span>{ask.price.toFixed(2)}</span>
                    <span className="text-right">{ask.volume}</span>
                  </div>
                ))}
              </div>

              <div className="my-4 rounded-md border border-cyan-950 bg-black px-3 py-3 text-center shrink-0">
                <p className="text-xs uppercase tracking-[0.18em] text-cyan-700">Current Price</p>
                <p className="mt-1 text-xl font-semibold text-cyan-400">
                  ${currentState.price.toFixed(2)}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                {currentState.bids.map((bid, index) => (
                  <div
                    key={`bid-${index}-${bid.price}`}
                    className="grid grid-cols-2 gap-2 text-sm text-emerald-400"
                  >
                    <span>{bid.price.toFixed(2)}</span>
                    <span className="text-right">{bid.volume}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

    </div>
  );
}
