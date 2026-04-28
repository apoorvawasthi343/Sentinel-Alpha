"""Trader agent implementations for Sentinel Alpha."""

from __future__ import annotations

from typing import Literal, Protocol, TypedDict


class TraderOrder(TypedDict):
    """Represent a simple trader-generated order instruction."""

    side: Literal["buy", "sell", "front_run_buy", "front_run_sell", "liquidate_scalp"]
    quantity: int


class TraderAgentProtocol(Protocol):
    """Describe the common interface for trader agents."""

    name: str
    cash_balance: float
    inventory: int

    def decide(self, current_price: float) -> TraderOrder | None:
        """Return the next action for the agent."""


class MeanReversionTrader:
    """Trade using a simple moving-average mean reversion rule."""

    MAX_HISTORY: int = 5

    def __init__(self, name: str = "MeanRev-Bot") -> None:
        """Initialize trader balances and recent price history."""
        self.name: str = name
        self.cash_balance: float = 10000.0
        self.inventory: int = 0
        self.price_history: list[float] = []

    def decide(self, current_price: float) -> TraderOrder | None:
        """Return a one-unit buy or sell instruction based on recent prices."""
        self.price_history.append(current_price)
        if len(self.price_history) > self.MAX_HISTORY:
            self.price_history.pop(0)

        if len(self.price_history) < self.MAX_HISTORY:
            return None

        moving_average: float = sum(self.price_history) / len(self.price_history)
        if current_price < 0.98 * moving_average:
            return {"side": "buy", "quantity": 1}

        if current_price > 1.02 * moving_average:
            return {"side": "sell", "quantity": 1}

        return None


class MomentumTrader:
    """Trade in the direction of the latest price move."""

    def __init__(self, name: str = "Momentum-Bot") -> None:
        """Initialize trader balances and previous price tracking."""
        self.name: str = name
        self.cash_balance: float = 10000.0
        self.inventory: int = 0
        self.previous_price: float | None = None

    def decide(self, current_price: float) -> TraderOrder | None:
        """Buy strength and sell weakness based on the previous tick."""
        if self.previous_price is None:
            self.previous_price = current_price
            return None

        previous_price: float = self.previous_price
        self.previous_price = current_price

        if current_price > previous_price:
            return {"side": "buy", "quantity": 1}

        if current_price < previous_price:
            return {"side": "sell", "quantity": 1}

        return None


class SmartRiskTrader(MeanReversionTrader):
    """Mean reversion trader with a hard stop-loss and capital preservation mode."""

    STOP_LOSS_THRESHOLD: float = 9000.0

    def __init__(self, name: str = "SmartRisk-Bot") -> None:
        """Initialize the trader and stop-loss state."""
        super().__init__(name=name)
        self.stop_loss_triggered: bool = False

    def decide(self, current_price: float) -> TraderOrder | None:
        """Sell down inventory after a 10 percent drawdown, otherwise use mean reversion."""
        portfolio_value: float = self.cash_balance + (self.inventory * current_price)
        if self.stop_loss_triggered or portfolio_value < self.STOP_LOSS_THRESHOLD:
            self.stop_loss_triggered = True
            if self.inventory > 0:
                return {"side": "sell", "quantity": 1}
            return None

        return super().decide(current_price)


class PredatoryFrontRunner:
    """Exploit predictable bot behavior through simple latency arbitrage."""

    MAX_HISTORY: int = 5

    def __init__(self, name: str = "Apex-Shark") -> None:
        """Initialize shark balances and recent price history."""
        self.name: str = name
        self.cash_balance: float = 10000.0
        self.inventory: int = 0
        self.price_history: list[float] = []

    def decide(self, current_price: float) -> TraderOrder | None:
        """Anticipate mean reversion flow and scalp inventory when no edge remains."""
        self.price_history.append(current_price)
        if len(self.price_history) > self.MAX_HISTORY:
            self.price_history.pop(0)

        if len(self.price_history) < self.MAX_HISTORY:
            return None

        moving_average: float = sum(self.price_history) / len(self.price_history)
        if current_price < 0.98 * moving_average:
            return {"side": "front_run_buy", "quantity": 1}

        if current_price > 1.02 * moving_average:
            return {"side": "front_run_sell", "quantity": 1}

        if self.inventory > 0:
            return {"side": "liquidate_scalp", "quantity": self.inventory}

        return None
