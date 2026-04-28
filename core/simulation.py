"""Simulation engine primitives for Sentinel Alpha."""

from __future__ import annotations

import random

from agents.adversary import AdversaryAgent
from agents.trader import (
    MeanReversionTrader,
    MomentumTrader,
    PredatoryFrontRunner,
    SmartRiskTrader,
    TraderAgentProtocol,
    TraderOrder,
)
from core.market import Order, OrderBook


class Market:
    """Placeholder market model."""


class TraderAgent:
    """Placeholder trader agent model."""


class SimulationEngine:
    """Drive the simulation state forward one tick at a time."""

    STARTING_PRICE: float = 100.0

    def __init__(self) -> None:
        """Initialize the simulation engine with default state."""
        self.tick_count: int = 0
        self.current_price: float = self.STARTING_PRICE
        self.order_book: OrderBook = OrderBook(initial_price=self.STARTING_PRICE)
        self.agents: list[TraderAgentProtocol] = [
            PredatoryFrontRunner("Apex-Shark"),
            MeanReversionTrader("Bot 1"),
            MomentumTrader("Bot 2"),
            SmartRiskTrader("Bot 3"),
        ]
        self.adversary: AdversaryAgent = AdversaryAgent()
        self.pending_shock: tuple[float, str] | None = None
        self.trade_logs: list[str] = []

    def trigger_manual_shock(self, shock_type: str) -> None:
        """Queue a one-time manual market shock override."""
        if shock_type == "crash":
            self.pending_shock = (
                0.80,
                "MANUAL OVERRIDE: Massive liquidity crisis detected.",
            )
            return

        if shock_type == "bull":
            self.pending_shock = (
                1.20,
                "MANUAL OVERRIDE: Unexpected regulatory approval sparks rally.",
            )

    def tick(
        self,
        orders: list[Order] | None = None,
    ) -> dict[str, float | int | str | list[str] | list[dict[str, float | int | str]]]:
        """Advance the simulation by one tick and process any incoming orders."""
        self.tick_count += 1
        base_market_price: float = round(
            self.current_price + random.uniform(-2.5, 2.5),
            2,
        )
        if self.pending_shock is not None:
            shock_multiplier, latest_news = self.pending_shock
            self.pending_shock = None
        else:
            shock_multiplier, latest_news = self.adversary.generate_news_and_shock()
        self.current_price = round(base_market_price * shock_multiplier, 2)

        if orders is not None:
            self.order_book.add_orders(orders)

        matched_order: Order | None = self.order_book.match()
        if matched_order is not None:
            self.current_price = matched_order.price
            self.order_book.last_match_price = matched_order.price

        for agent in self.agents:
            trader_order: TraderOrder | None = agent.decide(self.current_price)
            if trader_order is not None:
                self._fill_trader_order(agent, trader_order)

        if self.tick_count % 30 == 0:
            self._run_cio_intervention()

        agent_stats: list[dict[str, float | int | str]] = [
            {
                "name": agent.name,
                "cash": agent.cash_balance,
                "inventory": agent.inventory,
            }
            for agent in self.agents
        ]
        bids: list[dict[str, float | int]] = self._build_depth_levels(side="bid")
        asks: list[dict[str, float | int]] = self._build_depth_levels(side="ask")

        return {
            "tick": self.tick_count,
            "price": self.current_price,
            "active_bids": len(self.order_book.bids),
            "active_asks": len(self.order_book.asks),
            "last_match_price": self.order_book.last_match_price,
            "agent_stats": agent_stats,
            "latest_news": latest_news,
            "bids": bids,
            "asks": asks,
            "trade_logs": self.trade_logs,
        }

    def _fill_trader_order(self, agent: TraderAgentProtocol, trader_order: TraderOrder) -> None:
        """Apply an immediate fill for the trader's generated order."""
        quantity: int = trader_order["quantity"]
        if trader_order["side"] in {"buy", "front_run_buy"}:
            agent.cash_balance -= self.current_price * quantity
            agent.inventory += quantity
            if trader_order["side"] == "front_run_buy":
                self._append_trade_log(
                    f"[LATENCY ARBITRAGE] {agent.name} front-ran the order book at ${self.current_price:.2f}",
                )
            else:
                self._append_trade_log(
                    f"[TICK {self.tick_count}] {agent.name} BOUGHT 1 unit at ${self.current_price:.2f}",
                )
            return

        if trader_order["side"] == "liquidate_scalp" and agent.inventory > 0:
            liquidation_quantity: int = agent.inventory
            agent.cash_balance += self.current_price * liquidation_quantity
            agent.inventory = 0
            self._append_trade_log(
                f"[PREDATOR SCALP] {agent.name} dumped inventory into algorithmic demand.",
            )
            return

        if trader_order["side"] in {"sell", "front_run_sell"} and agent.inventory >= quantity:
            agent.cash_balance += self.current_price * quantity
            agent.inventory -= quantity
            if trader_order["side"] == "front_run_sell":
                self._append_trade_log(
                    f"[LATENCY ARBITRAGE] {agent.name} front-ran the order book at ${self.current_price:.2f}",
                )
            else:
                self._append_trade_log(
                    f"[TICK {self.tick_count}] {agent.name} SOLD 1 unit at ${self.current_price:.2f}",
                )

    def _run_cio_intervention(self) -> None:
        """Reallocate capital from the weakest agent to the strongest every 30 ticks."""
        best_agent: TraderAgentProtocol = max(
            self.agents,
            key=self._calculate_total_equity,
        )
        worst_agent: TraderAgentProtocol = min(
            self.agents,
            key=self._calculate_total_equity,
        )
        worst_equity: float = self._calculate_total_equity(worst_agent)
        if worst_equity >= 10000.0 or worst_agent.cash_balance <= 1000.0:
            return

        worst_agent.cash_balance -= 1000.0
        best_agent.cash_balance += 1000.0
        self._append_trade_log(
            f"[CIO OVERRIDE] Reallocated $1000.00 from {worst_agent.name} to {best_agent.name} to manage risk.",
        )

    def _calculate_total_equity(self, agent: TraderAgentProtocol) -> float:
        """Calculate mark-to-market equity for a single agent."""
        return agent.cash_balance + (agent.inventory * self.current_price)

    def _truncate_trade_logs(self) -> None:
        """Keep only the most recent trade log entries."""
        self.trade_logs = self.trade_logs[-50:]

    def _append_trade_log(self, message: str) -> None:
        """Append a trade log entry and preserve the rolling window."""
        self.trade_logs.append(message)
        self._truncate_trade_logs()

    def _build_depth_levels(self, side: str) -> list[dict[str, float | int]]:
        """Create synthetic order-book depth around the current market price."""
        levels: list[dict[str, float | int]] = []
        for level in range(1, 6):
            price_offset: float = round(level * 0.25, 2)
            price: float = round(
                self.current_price - price_offset if side == "bid" else self.current_price + price_offset,
                2,
            )
            volume: int = random.randint(10, 100)
            levels.append({"price": price, "volume": volume})
        return levels
