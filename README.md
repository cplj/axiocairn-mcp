# axiocairn-mcp (`npx axiocairn-mcp`)

Zero-dependency Node.js 20+ CLI and JSON-RPC 2.0 stdio bridge for **Axiocairn MCP V2** (`https://mcp.axiocairn.com/mcp`) and deterministic US equity tail-risk verification.

It uses only Node 20+ built-ins (`fetch`, `node:crypto`, `node:readline`) and pulls in no npm dependencies. Your tickers and weights stay on your machine: the CLI recomputes each SHA-256 citation digest locally from split- and dividend-adjusted daily closes, so you can check a result without uploading a portfolio.

For research use only. Not investment advice.

## Quickstart

```bash
# 1. Print copy-pasteable MCP client config (Claude Desktop, Cursor, or Windsurf)
npx axiocairn-mcp --print-config claude
npx axiocairn-mcp --print-config cursor
npx axiocairn-mcp --print-config windsurf

# 2. Run a deterministic single-stock check and locally verify its SHA-256 digest
npx axiocairn-mcp --check AAPL

# 3. Start the JSON-RPC 2.0 stdio bridge to https://mcp.axiocairn.com/mcp
npx axiocairn-mcp --stdio
```

## Pricing & Quotas

- Free: 3 MCP tool calls per UTC day without a key, counted per IP address
- Pro: $599/yr, no daily MCP cap
- Desk: $149/mo or $1,149/yr, no daily MCP cap, 5 team seats

When the free calls run out, the server answers HTTP 429 with JSON-RPC error `-32029`. `error.data` holds `used_today`, `daily_limit`, `next_reset_utc` and the plans above. In `--stdio` mode the bridge forwards that error on stdout untouched and prints one line to stderr with the reset time and https://axiocairn.com/pricing?from=mcp_cli, so the JSON-RPC stream stays clean.

Plans & corporate invoices: https://axiocairn.com/pricing?from=mcp_cli  
CISO zero-cloud-upload security pack: https://axiocairn.com/trust
