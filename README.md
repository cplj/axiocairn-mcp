# Axiocairn MCP

Remote Streamable HTTP MCP server (`https://mcp.axiocairn.com/mcp`, protocol `2025-03-26`, server version `2.6.0`) for US equity and ETF tail-risk statistics.

Send a ticker or a weighted basket. Get back exact drawdown math, crash-day beta, Euler crisis-volatility shares, Newey-West alpha tests, and an as-of date with a deterministic `result_sha256` digest across all 7 tools (Free, Pro, and Desk) that anyone on your desk can independently verify.

[![Glama MCP connector](https://glama.ai/mcp/connectors/com.axiocairn/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.axiocairn/mcp)

> Informational research only; not investment advice. No result or performance is promised.

## Quick connect

No API key is required for `initialize`, `tools/list`, or 3 `tools/call` requests per UTC day per IP across all 7 tools.

Claude Code:

```bash
claude mcp add --transport http axiocairn https://mcp.axiocairn.com/mcp
```

Cursor (`~/.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "axiocairn": {
      "url": "https://mcp.axiocairn.com/mcp"
    }
  }
}
```

Claude Desktop (Settings -> Connectors -> Add custom connector with `https://mcp.axiocairn.com/mcp`, or via `mcp-remote` in `claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "axiocairn": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.axiocairn.com/mcp"]
    }
  }
}
```

Windsurf (`~/.codeium/windsurf/mcp_config.json`):

```json
{
  "mcpServers": {
    "axiocairn": {
      "serverUrl": "https://mcp.axiocairn.com/mcp"
    }
  }
}
```

OpenAI Responses API tool entry:

```json
{
  "type": "mcp",
  "server_label": "axiocairn",
  "server_url": "https://mcp.axiocairn.com/mcp",
  "require_approval": "never"
}
```

Optional authenticated calls accept `Authorization: Bearer <API_KEY>` or `X-API-Key: <API_KEY>`. Create a key at [axiocairn.com/connect](https://axiocairn.com/connect).

## For AI agents

- Endpoint: `https://mcp.axiocairn.com/mcp` (Streamable HTTP, JSON-RPC 2.0, protocol `2025-03-26`).
- Discovery: `https://axiocairn.com/.well-known/mcp.json`, `https://axiocairn.com/.well-known/mcp/server-card.json`, `https://axiocairn.com/mcp/server-card`, `https://axiocairn.com/openapi.json`, `https://axiocairn.com/llms.txt`.
- Coverage: ~500 core US stocks and ETFs precomputed from split- and dividend-adjusted daily closes starting 2020-01-02. Any other NYSE, NASDAQ, or AMEX ticker is computed on demand with the same formulas and cached for 24 hours.
- Limits: equity history is an as-of dated snapshot of adjusted daily closes, not a point-in-time historical database. All 7 tools are read-only.

Check live schemas without spending quota:

```bash
curl -sS -X POST https://mcp.axiocairn.com/mcp \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

Run one keyless call:

```bash
curl -sS -X POST https://mcp.axiocairn.com/mcp \
  -H 'content-type: application/json' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"verify_alpha_vs_luck","arguments":{"ticker":"NVDA"}}}'
```

Verify a ticker's canonical SHA-256 citation string via `GET https://axiocairn.com/api/v2/citation/NVDA`.

## Seven live tools

All 7 tools answer without an API key up to the free daily IP quota (3 calls per UTC day). Three tools return reduced previews on Free and full rows on paid tiers.

| Tool | What it returns | Required input | Free-tier output |
|---|---|---|---|
| `check_portfolio` | Basket stress losses across market drops (-5% to -60%), observed 2022 daily-NAV drawdown where all holdings have 2022 prices, static and down-day beta, calm vs. crisis covariance (constant-correlation shrinkage, fixed 8% intensity), and each holding's Euler share of crisis volatility. Accepts up to 20 tickers and optional `weights` and `portfolio_usd`. | `tickers` | Full |
| `verify_alpha_vs_luck` | Annualized OLS alpha against SPY, Newey-West HAC (`L=5`) t-statistic, R², static beta, crash-day down-day beta (`SPY <= -1%`), and verdict label. | `ticker` | Full |
| `match_historical_regimes` | Ten closest non-overlapping 20-day volatility and return regimes since 2020-01-02, plus realized 20-day forward payoff distribution (P25, median, P75). | `ticker` | 3 of 10 matches (summary stats in full) |
| `get_insider_anomalies` | Quantitative market-structure tail-risk score with down-day beta and the gap between down-day and static beta. Attaches no SEC filings (`sec_edgar_filings_attached: false`). | `ticker` | Full |
| `get_iv_trap_map` | 20-day and 60-day realized volatility, 252-day volatility percentile, Gaussian VaR99, empirical ES99, and fat-tail ratio. Uses daily realized returns, not implied volatility. | `ticker` | Full |
| `scan_asymmetric_setups` | Names in the 500-ticker snapshot ranked by P75/P25 historical 20-day payoff skew, with volatility percentile and down-day beta. Accepts optional `limit`. | none | Top 1 of 7 |
| `query_composite_risk` | Multi-factor screening by natural-language `query` or structured filters (`tickers`, `weights`, `sector`, `zone`, `min_downside_beta`, `min_crowding_score`, `min_es99_abs_pct`, `min_fat_tail`, `sort_by`, `limit`). Uses a price-and-volume crowding proxy (`crowding_basis`; `sec_13f_pit_attached: false`). | none | Up to 5 rows (25 on paid tiers) |

## Methodology and data handling

Standard dashboards average calm sessions and stress sessions into one covariance matrix, which masks correlation jumps during selloffs. Axiocairn computes separate calm and crisis covariance matrices using constant-correlation shrinkage with a fixed 8% intensity (`delta = 0.08`), then allocates crisis volatility across holdings with exact Euler marginal risk contributions.

Portfolio and ticker calculations run statelessly on Cloudflare edge workers (`0 STORED · STATELESS`). Tickers and optional weights travel over HTTPS to `mcp.axiocairn.com/mcp`, execute in memory, and are never written to disk. Axiocairn does not hold or claim SOC 2 Type II or ISO 27001 certification. Full details are on [axiocairn.com/trust](https://axiocairn.com/trust) and [axiocairn.com/formulas](https://axiocairn.com/formulas).

## Example prompts

1. `Use Axiocairn to check NVDA: is its excess return over SPY statistically significant, and what are its static and down-day betas?`
2. `Use Axiocairn to compare SPY's Gaussian 99% VaR with its empirical 99% expected shortfall.`
3. `Use Axiocairn to stress a $180,000 equal-weight basket of NVDA, MSFT, META, TSLA, and PLTR. Which holding carries the largest share of crisis volatility?`

## Access and pricing

| Tier | Daily MCP quota | Price (USD) |
|---|---|---|
| Free | 3 tool calls per UTC day per IP (no key) | $0 |
| Pro | No daily cap, 1 API key | $59/mo or $599/yr |
| Desk | No daily cap, 5 concurrent API keys, 10-portfolio batch pack | $149/mo or $1,149/yr |

Billed by DOINGNOTHING, LLC. Full rate card: [axiocairn.com/pricing](https://axiocairn.com/pricing).

## Links

- Web bench and citation check: https://axiocairn.com/bench
- Alpha vs. luck verifier: https://axiocairn.com/verify
- Formulas: https://axiocairn.com/formulas
- Connection guide: https://axiocairn.com/connect
- Trust and stateless posture: https://axiocairn.com/trust
- Glama connector listing and MCP Inspector: https://glama.ai/mcp/connectors/com.axiocairn/mcp
- Daily public tail-stress index (JSON): https://axiocairn.com/api/v2/indices/daily
- Terms and Privacy: [Terms](https://axiocairn.com/terms) | [Privacy](https://axiocairn.com/privacy)

Axiocairn Team <support@axiocairn.com>
