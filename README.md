# Sentinel Alpha

Sentinel Alpha is an adversarial quantitative trading sandbox. It simulates a live market where multiple trading agents compete while shocks, liquidity events, latency arbitrage, and capital reallocations test how resilient their strategies are.

## What Is Included

- FastAPI simulation backend with a lightweight order book
- Four trading agents:
  - Mean Reversion trader
  - Momentum trader
  - Smart Risk trader with a stop-loss circuit breaker
  - Apex-Shark latency arbitrage predator
- Mock adversary agent with catastrophic financial headlines and market shocks
- CIO Meta-Agent that reallocates capital every 30 ticks when risk conditions are met
- God Mode controls for manual flash crashes and bull rallies
- Live order-book depth, agent leaderboard, execution feed, and Recharts performance visualization
- Three frontend views: Imperial landing page, Arena Terminal, and Sentinel AXIOMATA knowledge base

## Project Structure

```text
.
|-- agents/
|   |-- adversary.py
|   `-- trader.py
|-- api/
|-- core/
|   |-- market.py
|   `-- simulation.py
|-- frontend/
|   |-- App.jsx
|   |-- Dashboard.jsx
|   |-- LandingPage.jsx
|   |-- LearningPage.jsx
|   |-- main.jsx
|   |-- package.json
|   `-- ...
|-- main.py
|-- requirements.txt
`-- .env
```

## Backend Setup

Create and activate a virtual environment, then install the Python dependencies:

```bash
python -m venv .venv
```

Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Start the API from the project root:

```bash
uvicorn main:app --reload
```

The local API is available at `http://127.0.0.1:8000`.

## Frontend Setup

Install the Vite, React, Tailwind, and Recharts dependencies:

```bash
cd frontend
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

The frontend is configured to call the deployed API at:

```text
https://sentinel-alpha-engine.onrender.com
```

## API Endpoints

### Start a simulation

```http
POST /start-simulation
```

Returns the demo simulation identifier:

```json
{
  "simulation_id": "sim-001"
}
```

### Read simulation state

```http
GET /simulation/{simulation_id}
```

The response includes the current tick, market price, latest adversarial news, agent statistics, order-book depth, and the rolling execution log.

### Inject a manual shock

```http
POST /simulation/{simulation_id}/inject
Content-Type: application/json
```

Flash crash:

```json
{
  "shock_type": "crash"
}
```

Bull rally:

```json
{
  "shock_type": "bull"
}
```

Manual shocks are applied on the next simulation tick and then cleared.

## Simulation Behavior

The market advances once per state request. The adversary normally keeps conditions stable, but can inject a mock crash or rally headline. Each trader receives the resulting price and may execute an immediate simulated fill.

The API exposes four agent records in `agent_stats`, each with its name, cash balance, and inventory. `trade_logs` keeps the most recent 50 execution and intervention messages for the frontend terminal.

## Environment and Security

Keep secrets and local runtime artifacts out of version control. The repository `.gitignore` excludes:

```text
.env
__pycache__/
node_modules/
```

Never commit API keys or other credentials to the repository.

## License

This project is currently an experimental simulation platform and does not yet declare a formal license.
