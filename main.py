"""FastAPI application entrypoint for Sentinel Alpha."""

from __future__ import annotations

from typing import Final

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from core.simulation import SimulationEngine


class StartSimulationResponse(BaseModel):
    """Represent the API response for creating a simulation."""

    simulation_id: str


class AgentStatsResponse(BaseModel):
    """Represent the current portfolio state for an individual bot."""

    name: str
    cash: float
    inventory: int


class OrderBookLevelResponse(BaseModel):
    """Represent a single visible order-book level."""

    price: float
    volume: int


class ShockInjectionRequest(BaseModel):
    """Represent a manual shock injection request."""

    shock_type: str


class ShockInjectionResponse(BaseModel):
    """Represent a successful manual shock injection."""

    message: str
    simulation_id: str


class SimulationStateResponse(BaseModel):
    """Represent the current state of the simulation engine."""

    simulation_id: str
    tick: int
    price: float
    active_bids: int
    active_asks: int
    last_match_price: float
    agent_stats: list[AgentStatsResponse]
    latest_news: str
    bids: list[OrderBookLevelResponse]
    asks: list[OrderBookLevelResponse]
    trade_logs: list[str]


app: Final[FastAPI] = FastAPI(title="Sentinel Alpha API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
engine: Final[SimulationEngine] = SimulationEngine()
SIMULATION_ID: Final[str] = "sim-001"


@app.post("/start-simulation", response_model=StartSimulationResponse)
def start_simulation() -> StartSimulationResponse:
    """Start a simulation session and return its identifier."""
    return StartSimulationResponse(simulation_id=SIMULATION_ID)


@app.get("/simulation/{simulation_id}", response_model=SimulationStateResponse)
def get_simulation(simulation_id: str) -> SimulationStateResponse:
    """Return the current simulation state for the provided identifier."""
    state: dict[str, float | int | str | list[str] | list[dict[str, float | int | str]]] = engine.tick()
    return SimulationStateResponse(simulation_id=simulation_id, **state)


@app.post("/simulation/{simulation_id}/inject", response_model=ShockInjectionResponse)
def inject_shock(
    simulation_id: str,
    request: ShockInjectionRequest,
) -> ShockInjectionResponse:
    """Queue a manual shock override for the next simulation tick."""
    if simulation_id != SIMULATION_ID:
        raise HTTPException(status_code=404, detail="Simulation not found.")

    if request.shock_type not in {"crash", "bull"}:
        raise HTTPException(status_code=400, detail="shock_type must be 'crash' or 'bull'.")

    engine.trigger_manual_shock(request.shock_type)
    return ShockInjectionResponse(
        message=f"Manual {request.shock_type} shock queued successfully.",
        simulation_id=simulation_id,
    )
