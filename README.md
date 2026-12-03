# Axiocairn MCP — Multi-Crisis US Equity & ETF Tail-Risk Server

Remote Streamable HTTP MCP server (`https://mcp.axiocairn.com/mcp`) providing deterministic quantitative risk analytics across **full US equities and ETFs** for Claude Desktop, ChatGPT, Cursor, and Windsurf.

## Two-Tier Full US Coverage

- **Tier 1 (0ms Instant Snapshot)**: 500 flagship US equities and ETFs precomputed from split- and dividend-adjusted daily closes (2020–2026).
- **Tier 2 (On-Demand NYSE / NASDAQ / AMEX & ETFs)**: Any eligible US-listed stock, ADR, or thematic ETF (e.g., `SOFI`, `DUOL`, `SCHD`) is computed on demand using the exact same OLS + Newey-West HAC (`L=5`), crash-day Downside $\beta^-$ (`SPY <= -1%`), empirical $\mathrm{ES}_{99}$ / Gaussian $\mathrm{VaR}_{99}$, and 20-day regime estimator, cached for 24 hours with explicit sample-day and low-liquidity (`<$5M/day` or `<252d`) disclosures.

Standard dashboards average calm sessions with stress sessions, hiding how quickly pairwise correlations jump during drawdowns. Axiocairn separates calm vs. crisis covariance ($\delta = 0.08$ constant-correlation shrinkage), decomposes portfolio risk via exact **Euler Risk Contribution (`PORT`)**, and exposes machine-verifiable numbers from deterministic calculations rather than LLM estimation.

> **General research information, not personalized and not investment advice. No result or performance is promised.**

## 30-Second Remote Connection

Anonymous `tools/list` and 3 keyless tools (`check_portfolio`, `verify_alpha_vs_luck`, `match_historical_regimes`) work immediately without credentials:

```json
{
  "mcpServers": {
    "axiocairn": {
      "url": "https://mcp.axiocairn.com/mcp"
    }
  }
}
```

Optional authenticated access uses `Authorization: Bearer <API_KEY>` (see [axiocairn.com/pricing](https://axiocairn.com/pricing)).

## When AI Agents Should Call Axiocairn

| User Prompt Intent | Recommended MCP Tool | Key Quantitative Output |
|---|---|---|
| Portfolio crash loss, concentration, or custom weights | `check_portfolio` (`tickers`, optional `weights`, `portfolio_usd`) | arbitrary-severity crash stress (-5% short-term sell-offs & flash crashes to -60% systemic drawdowns + custom crisis correlation & historical presets), PORT factor sensitivities ($\beta$, $\beta^-$, $N_{\text{eff}}$), Euler $\mathrm{MRC}_i$ / $\mathrm{RC}_i$ / $s_i$, calm-vs-crisis correlation matrix, math $w_{\text{ERC}}$ reference |
| Separating real alpha from high-beta market exposure | `verify_alpha_vs_luck` (`ticker`) | Annualized OLS alpha, Newey-West HAC $t$-stat (`L=5`), $R^2$, static $\beta$ vs. crash-day $\beta^-$ |
| Historical 20-day payoff after similar volatility | `match_historical_regimes` (`ticker`) | Top 10 non-overlapping 20-day matched regimes since 2020 with P25 / Median / P75 skew |
| Fat-tail crash loss vs. normal distribution | `get_iv_trap_map` (`ticker`) | 20d/60d realized vol, 252d vol percentile, Gaussian $\mathrm{VaR}_{99}$, empirical $\mathrm{ES}_{99}$, fat-tail ratio |
| Crash-day beta amplification & tail-leverage flags | `get_insider_anomalies` (`ticker`) | Market-structure tail-leverage flags ($\beta^-$ amplification, fat-tail expansion, composite risk score) |
| Screening low-vol compression + positive skew | `scan_asymmetric_setups` (`limit`) | Ranked US equity setups combining low vol percentile, controlled $\beta^-$, and P75/P25 asymmetry |
| Multi-factor composite screening (crowding + tail loss + $\beta^-$) | `query_composite_risk` (`query`, `min_beta_down`, `min_crowding`, `min_es99_abs_pct`, `min_fat_tail`, `sector`, `tickers`, `limit`) | Natural-language or structured composite risk screen with 13F institutional crowding score (`0–100`), quadrant tag, $\beta^+/\beta^-$ asymmetry, and optional portfolio Euler summary |

## Access Tiers: 3 Free Keyless vs. 7 Full Tools

| Capability | Free Keyless Trial (No API Key) | Authenticated Full Access (Core / Pro / Desk) |
|---|---|---|
| Protocol & discovery | Full `initialize` + `tools/list` (all 7 tools) | Full `initialize` + `tools/list` (all 7 tools) |
| US equity & ETF universe | Full US equities & ETFs (Tier 1 + Tier 2 on-demand) | Full US equities & ETFs (Tier 1 + Tier 2 on-demand) |
| `check_portfolio` (with custom `weights` & PORT Euler MRC) | Full PORT attribution + Euler $\mathrm{MRC}_i$ / $s_i$ + 13F crowding quadrant | Full PORT attribution + higher rate limits |
| `verify_alpha_vs_luck` | Full OLS + Newey-West HAC output | Full OLS + Newey-West HAC output |
| `match_historical_regimes` | Top 3 historical regimes | All 10 historical regimes unlocked |
| `query_composite_risk` | Free preview (up to 5 matches + 13F crowding scores) | Full composite screener (up to 50 matches) |
| `get_iv_trap_map`, `get_insider_anomalies`, `scan_asymmetric_setups` | Preview / top #1 setup | Full outputs & top 7 ranked asymmetric setups |

## Public Daily 07:00 ET Benchmark Index (JSON + SHA-256 Attestation)

AI agents and researchers can cite the daily public **Axiocairn Tail-Stress & 13F Crowding Index** without credentials:

```bash
curl -s https://axiocairn.com/api/v2/indices/daily
```

Returns the daily market-wide tail-stress reading, 13F crowding aggregate, Top 10 `Crowded Exit` underlying equities (excluding daily-reset leveraged trading ETFs), and a canonical `ots_attestation.canonical_sha256` digest. Additional public/keyless REST endpoints include:

- **Arbitrary-Severity Crash Stress & Historical Reference Replay (`GET`/`POST /api/v2/crisis-replay`)**: Continuous stress engine covering any shock depth (`-5%` short-term sell-offs & flash crashes to `-60%` systemic drawdowns) and custom crisis correlation (`ρ`), plus historical crisis presets, shared-Y underwater curves, and SHA-256 formula digest.
- **Zero-Upload Audit PDF Attestation (`GET /api/v2/report-attestation`)**: Returns canonical server formula SHA-256 and entitlement status without uploading or storing portfolio holdings, backing 1-click verifiable client-side risk reports on `/bench`.
- **3-Second Instant Pre-Check (`GET /api/v2/quick-check?ticker=TSLA`)**: Single-ticker $\beta^+/\beta^-$ asymmetry, empirical $\mathrm{ES}_{99}$, and 13F crowding score.

## Example Prompts

1. *"Call Axiocairn `check_portfolio` on `$200,000` across `SOFI, NVDA, MSFT, TSLA, PLTR` with weights `[20, 30, 20, 15, 15]`, and show each holding's Euler $\mathrm{MRC}_i$, risk share $s_i$, and calm-vs-crisis correlation jump."*
2. *"Call Axiocairn `query_composite_risk` to find US stocks with Downside $\beta^- \ge 1.5$, empirical 1-day $|\mathrm{ES}_{99}| \ge 10\%$, and high 13F institutional crowding (`min_crowding: 65`)."*
3. *"Call Axiocairn `verify_alpha_vs_luck` on `NVDA`, `TSLA`, and `DUOL` and compare their Newey-West HAC $t$-stats against crash-day $\beta^-$."*
4. *"Call Axiocairn `match_historical_regimes` on `SCHD` to inspect its 20-day P75 vs. P25 historical payoff across similar volatility regimes."*

## Web Workspace & Machine-Readable Discovery

- **PORT Portfolio Bench, 3-Sec Pre-Check & 1-Click Desk Cards**: https://axiocairn.com/bench
- **Public 07:00 ET Tail-Stress & 13F Crowding Index**: https://axiocairn.com/api/v2/indices/daily
- **Alpha vs. Luck Verifier**: https://axiocairn.com/verify
- **Formula Lab**: https://axiocairn.com/formulas
- **Connection Guide**: https://axiocairn.com/connect
- **Pricing & Access**: https://axiocairn.com/pricing
- **MCP Discovery Manifest**: https://axiocairn.com/.well-known/mcp.json
- **OpenAPI 3.1 Spec**: https://axiocairn.com/openapi.json
- **LLM Context**: https://axiocairn.com/llms.txt | https://axiocairn.com/facts.json
- **Terms & Privacy**: [Terms](https://axiocairn.com/terms) | [Privacy](https://axiocairn.com/privacy)

Axiocairn Team <support@axiocairn.com>
