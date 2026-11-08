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

Tool availability depends on account permissions.

| Tool | Purpose |
|---|---|
| `analyze_holdings` | Review supplied holdings and exposure after confirming parsed inputs. |
| `calculate_options` | Calculate hypothetical European option prices and local sensitivities. |
| `check_backtest_discipline` | Describe declared trial counts and test dates, with multiple-testing limits. |
| `check_idea` | Turn a stated idea into a falsifiable research question. |
| `check_portfolio` | Inspect concentration, historical volatility, correlation and SPY beta. |
| `estimate_cost_capacity` | Estimate transaction cost and capacity under stated assumptions. |
| `get_alert_conditions` | Read saved daily-close conditions and their versions. |
| `get_alerts` | Read recorded comparisons against user-defined limits. |
| `get_bench_result` | Retrieve a queued calculation and its evidence. |
| `get_data_quality` | Inspect dataset dates, missing observations and duplicate rows. |
| `get_guide` | Read one help entry identified by list_guides. |
| `get_house_view` | Read the current weekly research view or its expected publication date. |
| `get_latest_report_by_type` | Read the newest available report in a category. |
| `get_model_records` | Read dated simulated model records; simulation is distinct from live results. |
| `get_options_iv` | Describe option-implied uncertainty with quote-coverage limits. |
| `get_plans` | Read account access and available features. |
| `get_pod_portfolio` | Read registered simulation rules and dated portfolio commitments. |
| `get_report_schedule` | Read expected and recorded report publication dates. |
| `get_screen` | Compare a symbol across dated simulated-position lists. |
| `get_symbol_reports` | Find symbol reports and request supported research after consent. |
| `get_todays_reports` | List reports published on the chosen date. |
| `get_usage_guide` | Read supported report categories and how requests work. |
| `list_guides` | Find help entries and their identifiers. |
| `research_plan` | Record or review a thesis after separate website consent. |
| `run_scenario` | Replay a selected historical period with fixed initial weights. |
| `saved_scenarios` | Manage saved historical-scenario inputs after separate website consent. |
| `search_report_archive` | Find dated reports in the available archive. |
| `search_reports` | Find existing reports by symbol, category and date. |
| `set_alert_condition` | Save or disable a daily-close condition defined by the user. |
| `what_if` | Inspect a hypothetical SPY shock or changes to prior basket weights. |

## Research overview

[Read the research overview](https://axiocairn.com/en/research).

## Limits

Historical scenarios replay a selected period. Options Greeks are local price sensitivities under model assumptions. Missing observations limit coverage. Axiocairn does not place orders or choose investments for you.

For research reference only. Not investment advice.
