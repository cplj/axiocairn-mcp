# axiocairn-mcp (`npx axiocairn-mcp`)

Zero-dependency Node.js 20+ CLI and JSON-RPC 2.0 stdio bridge for **Axiocairn MCP V2** (`https://mcp.axiocairn.com/mcp`) and deterministic US equity tail-risk audits across 498 core US stocks and ETFs (plus on-demand NYSE/NASDAQ/AMEX lookups).

It uses only Node 20+ built-ins (`fetch`, `node:crypto`, `node:readline`) with zero npm dependencies. Your tickers and weights stay local when verifying SHA-256 citation digests from split- and dividend-adjusted daily closes.

For research use only. Not investment advice.

## Prefer a Browser? 50 Free Portfolio Risk Tools (No Account Required)

If you do not want to wire an MCP client, run the same engine in your browser at **[axiocairn.com/portfolio-risk-tools](https://axiocairn.com/portfolio-risk-tools?utm_source=github)**:

- **Interactive 3D Crash Stress Test & CSV Import:** [axiocairn.com/bench](https://axiocairn.com/bench?utm_source=github) (supports 11 US brokerages: Schwab, Fidelity, IBKR, Vanguard, E*TRADE, Merrill Edge, Firstrade, Webull, moomoo, Robinhood, SoFi Invest; CSV files are parsed locally in your browser).
- **Concentration & Hedge Studies:** [Magnificent 7 Concentration Risk](https://axiocairn.com/magnificent-7-concentration-risk?utm_source=github), [Family Office Multi-Custodian Audit](https://axiocairn.com/family-office-portfolio-risk-audit?utm_source=github), and [Gold vs Treasuries Crash Hedge](https://axiocairn.com/gold-vs-treasuries-crash-hedge?utm_source=github).
- **Open Formula Codex:** [axiocairn.com/formulas](https://axiocairn.com/formulas?utm_source=github) (Downside Beta, shrunk crisis covariance, Euler risk shares, Newey-West HAC alpha, empirical ES99).

## MCP Quickstart (7 Deterministic Tools)

```bash
# 1. Print copy-pasteable MCP client config (Claude Desktop, Cursor, or Windsurf)
npx -y axiocairn-mcp --print-config claude
npx -y axiocairn-mcp --print-config cursor
npx -y axiocairn-mcp --print-config windsurf

# 2. Run a deterministic single-stock check and locally verify its SHA-256 digest
npx -y axiocairn-mcp --check AAPL

# 3. Start the JSON-RPC 2.0 stdio bridge to https://mcp.axiocairn.com/mcp
npx -y axiocairn-mcp --stdio
```

Direct Streamable HTTP endpoint (no local install needed): `https://mcp.axiocairn.com/mcp`

Live tools: `check_portfolio`, `verify_alpha_vs_luck`, `match_historical_regimes`, `get_insider_anomalies`, `get_iv_trap_map`, `scan_asymmetric_setups`, `query_composite_risk`.

## Pricing & Quotas

- **Free ($0):** All 50 browser tools, single-stock checks, `/bench` CSV imports, and 3 keyless MCP tool calls per UTC day (per IP address).
- **Pro ($59/mo or $599/yr):** Uncapped MCP tool calls, full 7-ticker Radar, 35-ticker daily pre-market alerts, and business PDF invoices.
- **Desk ($149/mo or $1,149/yr):** 5 team seats, 150 monitored tickers, webhooks, and REST/MCP API access.

When the free MCP calls run out, the server returns HTTP 429 with JSON-RPC error `-32029` containing `used_today`, `daily_limit`, `next_reset_utc`, and plan details. In `--stdio` mode the bridge forwards that error on stdout untouched and writes a single line to stderr with the reset time and `https://axiocairn.com/pricing?from=mcp_cli`.

- Plans & corporate invoices: https://axiocairn.com/pricing?from=mcp_cli
- Client setup & API keys: https://axiocairn.com/connect?utm_source=github
- Zero-cloud-upload security brief: https://axiocairn.com/trust?utm_source=github
