# axiocairn-mcp

Connection details for the Axiocairn MCP server (7 read-only tools, version `2.2.2`), a hosted remote Streamable HTTP service for US equity and ETF tail-risk statistics across 500 precomputed tickers plus on-demand NYSE, NASDAQ, and AMEX symbols (24h cache): basket crash stress (-5% to -60%), observed 2022 daily-NAV drawdowns, down-day beta, constant-correlation crisis covariance (fixed 8% intensity, `delta = 0.08`), Euler crisis-volatility shares, OLS + Newey-West HAC (`L=5`) alpha t-tests, Gaussian VaR99 vs. empirical ES99, 20-day volatility regime matching, and price-and-volume crowding-proxy screens.

This package contains no server code and no research content. Run `axiocairn-mcp` to print the endpoint and connection guide.

- Endpoint: https://mcp.axiocairn.com/mcp (Streamable HTTP; no key required for `initialize`, `tools/list`, or 3 tool calls per UTC day per IP)
- Connection guide: https://axiocairn.com/connect
- Pricing: https://axiocairn.com/pricing
- Documentation and releases: https://github.com/cplj/axiocairn-mcp

Informational research only; not investment advice.
