"""Adversary agent implementations for Sentinel Alpha."""

from __future__ import annotations

import random


class AdversaryAgent:
    """Inject occasional mock news-driven shocks into the simulation."""

    NORMAL_HEADLINE: str = "Market trading normally under stable conditions."

    def __init__(self) -> None:
        """Initialize a catalog of mock catastrophic market headlines."""
        self.shock_headlines: list[str] = [
            "SEC opens emergency investigation into major market maker trade disclosures.",
            "Federal Reserve surprises markets with unscheduled 150 basis point rate hike.",
            "Cross-strait military clash disrupts global semiconductor shipping lanes.",
            "Fortune 100 lender reveals multibillion-dollar fraud tied to off-book derivatives.",
            "Top crypto exchange halts withdrawals after reporting a critical liquidity shortfall.",
            "Mega-cap cloud provider announces 40,000 layoffs after revenue guidance collapse.",
            "Treasury market convulses as primary dealer faces sudden solvency concerns.",
            "Global shipping insurers suspend coverage in key oil transit corridor after missile strike.",
            "Prominent hedge fund gates redemptions following severe emerging-market losses.",
            "Major payments network suffers outage during peak settlement window, freezing transactions.",
            "Auditors resign from multinational retailer citing evidence of fabricated cash balances.",
            "Large regional bank shares plunge after deposit flight accelerates overnight.",
            "Commodity giant warns of force majeure after cyberattack cripples export terminals.",
            "Sovereign wealth fund dumps technology holdings amid escalating sanctions shock.",
            "European regulators raid leading high-frequency trading firms over market manipulation claims.",
            "Short sellers rush to cover after biotech firm wins surprise regulatory approval.",
            "Meme-stock frenzy reignites as retail traders trigger another coordinated gamma squeeze.",
            "AI chip supplier surges after reports of emergency procurement from hyperscale data centers.",
            "Heavily shorted solar manufacturer spikes on takeover rumors from private equity consortium.",
            "Electric vehicle battery startup rallies violently after securing unexpected sovereign financing.",
            "Prime broker slashes margin lines across leveraged funds after collateral markdowns.",
            "Government bond auction fails, sending global risk assets into abrupt selloff.",
            "Major insurer suspends guidance after catastrophic wildfire losses exceed reserves.",
            "State-backed hackers breach commodities exchange, forcing temporary halt in futures trading.",
            "Private credit giant marks portfolio down sharply as covenant defaults spread.",
            "Defense contractor jumps after emergency wartime procurement bill clears parliament.",
            "Central bank launches surprise liquidity rescue package for squeezed overnight funding markets.",
            "Nuclear facility incident sparks global scramble for alternative energy suppliers.",
            "Social media titan cuts 25,000 jobs as ad demand deteriorates across regions.",
            "National pension fund unwinds equity index exposure after extreme volatility trigger breach.",
        ]

    def generate_news_and_shock(self) -> tuple[float, str]:
        """Return a normal market state most of the time, with rare shock events."""
        if random.random() < 0.90:
            return 1.0, self.NORMAL_HEADLINE

        headline: str = random.choice(self.shock_headlines)
        if self._is_squeeze_headline(headline):
            return round(random.uniform(1.15, 1.25), 2), headline

        return round(random.uniform(0.75, 0.85), 2), headline

    def _is_squeeze_headline(self, headline: str) -> bool:
        """Identify headlines that imply a sharp upside squeeze or spike."""
        squeeze_markers: tuple[str, ...] = (
            "rush to cover",
            "gamma squeeze",
            "surges",
            "spikes",
            "rallies violently",
            "jumps",
            "liquidity rescue package",
            "unexpected sovereign financing",
            "takeover rumors",
            "emergency procurement",
            "wins surprise regulatory approval",
        )
        normalized_headline: str = headline.lower()
        return any(marker in normalized_headline for marker in squeeze_markers)
