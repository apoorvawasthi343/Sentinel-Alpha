"""Market domain models for Sentinel Alpha."""

from __future__ import annotations

from collections.abc import Iterable
from typing import Literal

from pydantic import BaseModel, Field

OrderSide = Literal["buy", "sell"]
OrderStatus = Literal["open", "filled"]


class Order(BaseModel):
    """Represent a single limit order resting in the order book."""

    order_id: str
    side: OrderSide
    price: float = Field(gt=0.0)
    quantity: int = Field(gt=0)
    status: OrderStatus = "open"


class OrderBook:
    """Maintain active bids and asks and perform basic price crossing checks."""

    def __init__(self, initial_price: float = 100.0) -> None:
        """Initialize empty bid and ask books."""
        self.bids: list[Order] = []
        self.asks: list[Order] = []
        self.last_matched_order: Order | None = None
        self.last_match_price: float = initial_price

    def add_order(self, order: Order) -> None:
        """Add an order to the appropriate side of the book."""
        if order.side == "buy":
            self.bids.append(order)
            self.bids.sort(key=lambda existing_order: existing_order.price, reverse=True)
            return

        self.asks.append(order)
        self.asks.sort(key=lambda existing_order: existing_order.price)

    def add_orders(self, orders: Iterable[Order]) -> None:
        """Add multiple orders to the book."""
        for order in orders:
            self.add_order(order)

    def match(self) -> Order | None:
        """Match the highest bid against the lowest ask when prices cross."""
        if not self.bids or not self.asks:
            return None

        highest_bid: Order = self.bids[0]
        lowest_ask: Order = self.asks[0]

        if highest_bid.price < lowest_ask.price:
            return None

        matched_quantity: int = min(highest_bid.quantity, lowest_ask.quantity)
        execution_price: float = lowest_ask.price

        highest_bid.quantity -= matched_quantity
        lowest_ask.quantity -= matched_quantity

        if highest_bid.quantity == 0:
            highest_bid.status = "filled"
            self.bids.pop(0)

        if lowest_ask.quantity == 0:
            lowest_ask.status = "filled"
            self.asks.pop(0)

        self.last_matched_order = Order(
            order_id=f"match-{highest_bid.order_id}-{lowest_ask.order_id}",
            side="buy",
            price=execution_price,
            quantity=matched_quantity,
            status="filled",
        )
        self.last_match_price = execution_price
        return self.last_matched_order
