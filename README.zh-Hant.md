# Axiocairn MCP

Axiocairn 核對組合風險；每項可用的曝險數值連同資料日期、方法說明與覆蓋缺口一起呈現。資料不足的曝險維持不可用。

## 三個用例

1. 匯入 Robinhood 持倉（貼上或上傳），核對組合集中度與歷史 SPY beta（市場敏感度）。Axiocairn 不存取券商帳戶、不下單，與 Robinhood 無關聯。
2. 查看曝險拆解與固定起始權重的歷史情境，按明示的假設檢查壓力衝擊。
3. 查看歐式期權 Greeks（局部價格敏感度）與期權隱含變動的資料覆蓋，再讀有日期的個股研究作背景。

## For AI agents

在支援遠端 MCP 的客戶端加入 `https://axiocairn.com/mcp`，完成 OAuth 授權後先檢查回傳工具。登入時間取決於客戶端與帳戶。先讀 `get_usage_guide`；輸入格式以授權後的 `tools/list` 為準。

[連接說明](https://axiocairn.com/zh-hant/connect)

## 工具參考

可用範圍依帳戶權限。

| 工具 | 用途 |
|---|---|
| `analyze_holdings` | 確認解析輸入後核對持倉與曝險。 |
| `calculate_options` | 計算假設歐式期權價格與局部敏感度。 |
| `check_backtest_discipline` | 描述申報的試驗次數、測試日期與多重檢定限制。 |
| `check_idea` | 把既有想法轉成可被推翻的研究問題。 |
| `check_portfolio` | 核對集中度、歷史波動、相關性與 SPY 市場敏感度。 |
| `estimate_cost_capacity` | 按明示假設估計交易成本與容量。 |
| `get_alert_conditions` | 讀取已儲存的每日收盤條件與版本。 |
| `get_alerts` | 讀取觀察值與使用者自訂界限的比較紀錄。 |
| `get_bench_result` | 取回排隊計算結果與證據。 |
| `get_data_quality` | 核對資料日期、缺漏觀察與重複列。 |
| `get_guide` | 讀取 list_guides 所列的一篇說明。 |
| `get_house_view` | 讀取本週觀點或預計發布日期。 |
| `get_latest_report_by_type` | 讀取某類別最新可讀報告。 |
| `get_model_records` | 讀取有日期的模型模擬紀錄；模擬與實際結果分開。 |
| `get_options_iv` | 描述期權隱含不確定性與報價覆蓋限制。 |
| `get_plans` | 讀取帳戶可用範圍與功能。 |
| `get_pod_portfolio` | 讀取已登記的模擬規則與有日期的組合承諾。 |
| `get_report_schedule` | 讀取報告預計與已記錄發布日期。 |
| `get_screen` | 比較單一代號在不同日期模擬部位清單中的紀錄。 |
| `get_symbol_reports` | 查找個股報告，經同意後請求支援的研究。 |
| `get_todays_reports` | 列出指定日期已發布的報告。 |
| `get_usage_guide` | 讀取支援的報告類別與請求方式。 |
| `list_guides` | 查找說明項目與識別碼。 |
| `research_plan` | 經網站另行同意後記錄或核對研究論點。 |
| `run_scenario` | 用固定起始權重重播指定歷史期間。 |
| `saved_scenarios` | 經網站另行同意後管理已存歷史情境輸入。 |
| `search_report_archive` | 在可用歷史範圍內查找有日期的報告。 |
| `search_reports` | 依代號、類別與日期查找既有報告。 |
| `set_alert_condition` | 儲存或停用使用者自訂的每日收盤條件。 |
| `what_if` | 核對假設 SPY 衝擊或既有組合權重變動。 |


## 研究總覽

[閱讀研究總覽](https://axiocairn.com/zh-hant/research)。

## 限制

歷史情境重播指定期間。期權 Greeks 是模型假設下的局部價格敏感度。資料缺口會限制覆蓋範圍。Axiocairn 不下單，也不替你選擇投資。

本報告僅供研究參考，不構成投資建議。
