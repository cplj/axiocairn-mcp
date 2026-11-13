# Axiocairn MCP

Axiocairn is a portfolio risk MCP that shows available exposure values with their data date, method notes and coverage gaps. Missing exposures remain unavailable.

## Three uses

1. Robinhood holdings import accepts pasted text or uploaded files. Check portfolio concentration and historical SPY beta. Axiocairn does not access brokerage accounts or place orders and is not affiliated with Robinhood.
2. Inspect exposure breakdown and historical portfolio scenarios; use a hypothetical stress test to examine a stated shock.
3. Inspect European options Greeks and option-implied move coverage, then read dated stock research for context.

## For AI agents

Add `https://axiocairn.com/mcp` as a remote MCP connection in a compatible client. Complete OAuth authorization and inspect the returned tools before calling them. Sign-in time depends on your client and account.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_usage_guide","arguments":{"language":"en"}}}
```

Input schemas: use the authorized server response to `tools/list`. [Connection guide](https://axiocairn.com/en/connect).

## Tool reference

Tool discovery requires account authorization. Use the authorized server's `tools/list` response as the authority for the tools available to your connection; unauthenticated discovery returns an authorization error. Some tools are limited by plan.

| Tool | What it does |
| --- | --- |
| `analyze_holdings` | Review pasted holdings: exposures, sector concentration and a linked SPY stress estimate. |
| `check_portfolio` | Concentration, daily volatility, correlation and SPY beta of a basket. |
| `what_if` | Apply a stress scenario, an SPY move or a weight change to a prior holdings result. |
| `estimate_cost_capacity` | Estimate the cost of a hypothetical order and the size a stock or ETF can absorb. |
| `calculate_options` | Descriptive Black-Scholes-Merton prices and Greeks from dated historical inputs. |
| `check_backtest_discipline` | List supplied trial counts, multiple-testing adjustment and train/test gaps. |
| `check_idea` | Turn a symbol, direction and horizon into a falsifiable statement with its evidence gaps. |
| `get_screen` | Compare one symbol across dated simulated-position lists: listed, not listed, missing. |
| `get_bench_result` | Read a queued calculation by job_id: result, chart data and interpretation guide. |
| `get_data_quality` | Dataset dates, missing observations, duplicate rows and source-version changes. |
| `get_alerts` | Read recorded comparisons against limits you defined. |
| `get_alert_conditions` | Read your saved daily-close conditions and their versions. |
| `set_alert_condition` | Save or disable one daily-close condition; sends no notification. |
| `get_todays_reports` | Find reports for today or a given date, including the weekly House View. |
| `get_latest_report_by_type` | Retrieve the newest available report in a selected report family. |
| `search_report_archive` | Find published reports by type, date, ticker or language; samples are labelled. |
| `search_reports` | Search existing reports by ticker, date range and category. |
| `get_symbol_reports` | List the existing reports for a ticker, then retrieve the one you pick. |
| `get_house_view` | This week’s House View, or the next expected publication date. |
| `get_report_schedule` | Expected report times, time zone and recorded generation times. |
| `get_usage_guide` | Which report categories exist, what each is for and what generation costs in allowance. |
| `list_guides` | List help-center topics. |
| `get_guide` | Return one full help-center entry. |
| `get_plans` | Plans, allowances and how to upgrade, from the website plan settings. |
| `get_exposure` | Describe historical exposure of confirmed holdings; missing or stale data withholds the estimate. |
| `analyze_hedge` | Compare hypothetical hedges with their cost and risk assumptions; nothing is traded. |
| `run_scenario` | Run a named historical event or a custom date range on a weighted basket of covered tickers. |
| `saved_scenarios` | Read, save or delete your scenarios; currently not offered on the website. |
| `research_plan` | Read or save your research plan with its invalidation condition; currently not offered on the website. |
| `get_options_iv` | Option-implied volatility; not offered until licensed option quotes are in place. |
| `generate_event_report` | Request an event report for earnings, gap, FOMC or CPI dates; generation can use allowance. |
| `get_research_request_options` | List covered symbols, research questions, existing reports and approved event dates; uses no allowance. |
| `submit_research_request` | Submit one selected research request after you confirm the data date and allowance. |
| `record_research_step` | Record one selection step of a research request as an aggregate count; stores no holdings. |
| `get_model_records` | Read dated simulated model records by model, ticker, status and date; not actual trades. |
| `get_pod_portfolio` | Read the model portfolio and its dated assumptions. |
| `query_public_records` | Read approved public fingerprints, timestamp status and links to simulated records after their disclosure date. |
| `open_dashboard` | Open My Axiocairn to read existing account data; no allowance, no job. |
| `get_dashboard_snapshot` | Refresh existing account data without creating reports or changing read state. |
| `get_dashboard_manifest` | Read My Axiocairn sections, version, quick commands and published changes. |
| `save_dashboard_settings` | Save My Axiocairn template, order and visibility after your explicit consent. |

## Research overview

[Read the research overview](https://axiocairn.com/en/research).

## Limits

Historical scenarios replay a selected period. Options Greeks are local price sensitivities under model assumptions. Missing observations limit coverage. Axiocairn does not place orders or choose investments for you.

For research reference only. Not investment advice.
