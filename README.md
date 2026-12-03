# Axiocairn MCP — US Equity Tail-Risk & Market-Structure Server

Remote Streamable HTTP MCP server (`https://mcp.axiocairn.com/mcp`) providing deterministic US equity risk analytics across Top 500 US equities and ETFs for MCP-compatible clients (Claude Desktop, ChatGPT, Cursor, Windsurf).

Standard dashboards average calm sessions with stress sessions, obscuring how quickly correlations rise during market drawdowns. Axiocairn computes conditional **Crash-Day Downside Beta (`SPY <= -1%`)**, **Ledoit-Wolf crisis covariance**, **Euler Marginal Risk Contribution**, **OLS + Newey-West HAC alpha checks**, **empirical CVaR99 fat-tail ratios**, and **20-day historical volatility regimes** from US daily equity data (split & dividend adjusted; includes public Yahoo Finance market data, 2020-2026) and official SEC EDGAR filings where cited.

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

Optional authenticated access uses `Authorization: Bearer <API_KEY>` (see [axiocairn.com/pricing](https://axiocairn.com/pricing) for access details).

## 6 MCP Tools (Framed Around Real User Questions)

| Tool | User Question Answered |
|---|---|
| `check_portfolio` | *"How much did a 2022-style drawdown affect this US equity portfolio, and which stock drives most of the tail risk?"* |
| `verify_alpha_vs_luck` | *"Did this US stock generate statistically significant alpha, or mostly track high-beta market exposure?"* |
| `match_historical_regimes` | *"Historically, what happened over the next 20 trading days when this stock had a similar volatility regime?"* |
| `get_insider_anomalies` | *"Are there discretionary non-10b5-1 SEC Form 4 filings or tail-beta concentration flags on this stock?"* |
| `get_iv_trap_map` | *"What is this stock's volatility percentile and empirical CVaR99 fat-tail ratio compared with Gaussian VaR99?"* |
| `scan_asymmetric_setups` | *"Which US stocks currently combine low-volatility compression, controlled downside beta, and positive historical 20-day payoff skew?"* |

## 3 Example Prompts

1. *"Use Axiocairn to run a historical 2022 drawdown stress test on $180,000 across NVDA, MSFT, META, TSLA, and PLTR, and show which stock contributes the highest Euler Marginal Risk Contribution."*
2. *"Call Axiocairn `verify_alpha_vs_luck` on NVDA, TSLA, and PLTR and compare their Newey-West HAC t-stats."*
3. *"Call Axiocairn `match_historical_regimes` on NVDA to show the 20-day P75 vs. P25 historical payoff across the 10 closest volatility regimes since 2020."*

## Web Workspace & Machine-Readable Discovery

- **3D Portfolio Risk Bench**: https://axiocairn.com/bench
- **Alpha vs. Luck Verifier**: https://axiocairn.com/verify
- **Formula Reference**: https://axiocairn.com/formulas
- **Connection Guide**: https://axiocairn.com/connect
- **Access & Overview**: https://axiocairn.com/pricing
- **MCP Discovery Manifest**: https://axiocairn.com/.well-known/mcp.json
- **OpenAPI 3.1 Spec**: https://axiocairn.com/openapi.json
- **LLM Context**: https://axiocairn.com/llms.txt | https://axiocairn.com/facts.json
- **Terms & Privacy**: [Terms](https://axiocairn.com/terms) | [Privacy](https://axiocairn.com/privacy)

Axiocairn Team <support@axiocairn.com>
