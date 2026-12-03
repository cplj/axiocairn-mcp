# Changelog

One line per update, newest first.

- 2026-12-03: Version 2.5.1. Unified all MCP metadata, titles, tool summaries, `llms.txt`, and docs page under multi-crisis historical crash replay (2008 · 2020 · 2022 · 2024 · 1970s) rather than single-year 2022 framing.
- 2026-12-03: Version 2.5.0. Added deterministic 5-crisis historical stress replay (`GET`/`POST /api/v2/crisis-replay` covering 2008 GFC, 2020 COVID, observed 2022 daily-NAV Rate Shock, 2024 Yen Carry, and 1970s Stagflation with shared-Y underwater curves and recovery days) and zero-upload client-side verifiable institutional PDF report attestation (`GET /api/v2/report-attestation` with canonical SHA-256 formula digest).
- 2026-12-03: Version 2.4.0. Added the 7th MCP tool (`query_composite_risk`) for natural-language and structured multi-factor screening across Downside $\beta^-$, empirical $\mathrm{ES}_{99}$, fat-tail ratio, and 13F institutional crowding; added `/api/v2/quick-check` 3-second pre-check and the daily 07:00 ET public `Axiocairn Tail-Stress & 13F Crowding Index` (`/api/v2/indices/daily`) with canonical SHA-256 OTS attestation.
- 2026-12-03: Version 2.3.0. Expanded coverage to full US equities and ETFs (500 instant snapshot + NYSE/NASDAQ/AMEX on-demand with 24h cache), added custom portfolio `weights` and PORT-style Euler Risk Contribution (`MRC_i` / `RC_i` / `s_i` + calm-vs-crisis correlation matrix) to `check_portfolio`, and added an AI agent trigger matrix and Free vs. Full tool tier table.
- 2026-12-03: Version 2.2.0. Updated to the Streamable HTTP endpoint (`https://mcp.axiocairn.com/mcp`), anonymous `tools/list` with keyless tools, and the 6 user-question US equity tail-risk tools (`check_portfolio`, `verify_alpha_vs_luck`, `match_historical_regimes`, `get_insider_anomalies`, `get_iv_trap_map`, `scan_asymmetric_setups`).
- 2026-10-31: Version 0.2.0. Tool reference now lists the tools an authorized connection can see, and the description and scope notes lead with what the server does.
- 2026-10-27: Added a 30-second demo, a 60-second trial and updated connection status in both READMEs, the docs page and llms.txt.
- 2026-10-27: Added minimal packages and a release workflow to reserve the PyPI names.
- 2026-10-25: First release: English and Traditional Chinese connection documentation, hosted MCP entry points, configuration templates, tool reference, remote server metadata (2025-12-11 schema), static documentation page, security reporting instructions and the MIT license.
