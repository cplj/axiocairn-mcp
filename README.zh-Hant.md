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

工具探索需要帳戶授權。請以授權後伺服器回傳的 `tools/list` 為準；未授權的探索會收到授權錯誤。部分工具依方案限制。

| 工具 | 做什麼 |
| --- | --- |
| `analyze_holdings` | 檢視貼上的持倉：曝險、產業集中度與連動的 SPY 壓力估計。 |
| `check_portfolio` | 一籃部位的集中度、日波動、相關性與 SPY beta。 |
| `what_if` | 對既有持倉結果套用壓力情境、SPY 變動或權重調整。 |
| `estimate_cost_capacity` | 估算假設下單的成本，以及股票或 ETF 能承接的金額。 |
| `calculate_options` | 以有日期的歷史輸入計算描述性的 Black-Scholes-Merton 價格與 Greeks。 |
| `check_backtest_discipline` | 列出使用者提供的試驗次數、多重檢定折減與訓練／測試設定缺口。 |
| `check_idea` | 把代號、方向與期間改寫成可被推翻的陳述，並列出證據缺口。 |
| `get_screen` | 並列同一代號在有日期的模擬持倉清單中的讀數：列入、未列入、缺漏。 |
| `get_bench_result` | 以 job_id 讀取排隊中的計算結果、圖表資料與解讀說明。 |
| `get_data_quality` | 資料集日期、缺漏觀測、重複列與來源版本變動。 |
| `get_alerts` | 讀取依你設定的上限所記錄的比較結果。 |
| `get_alert_conditions` | 讀取你儲存的收盤條件與其版本。 |
| `set_alert_condition` | 儲存或停用一個收盤條件；不發送通知。 |
| `get_todays_reports` | 查今天或指定日期的報告，包括每週觀點。 |
| `get_latest_report_by_type` | 取得指定報告類別中最新的一份。 |
| `search_report_archive` | 依類別、日期、代號或語言找已發布報告；範例會標示。 |
| `search_reports` | 依代號、日期範圍與類別搜尋已有報告。 |
| `get_symbol_reports` | 列出某代號已有的報告，再取得你選的那份。 |
| `get_house_view` | 本週每週觀點，或下一個預計發布日期。 |
| `get_report_schedule` | 預計報告時間、時區與已記錄的生成時間。 |
| `get_usage_guide` | 報告類別、各自用途與新生成所需額度。 |
| `list_guides` | 列出說明中心主題。 |
| `get_guide` | 回傳單一說明項目的完整內容。 |
| `get_plans` | 方案、額度與升級方式，與網站方案設定同源。 |
| `get_exposure` | 描述經確認持倉的歷史曝險；資料缺漏或過期時不給估計。 |
| `analyze_hedge` | 比較假設避險的成本與風險假設；不下單。 |
| `run_scenario` | 對一籃已涵蓋代號，套用指定歷史事件或自訂日期區間。 |
| `saved_scenarios` | 讀取、儲存或刪除你的情境；網站目前未提供。 |
| `research_plan` | 讀取或儲存附失效條件的研究計畫；網站目前未提供。 |
| `get_options_iv` | 選擇權隱含波動率；取得授權報價前未提供。 |
| `generate_event_report` | 申請財報、跳空、FOMC 或 CPI 事件報告；生成可能用掉額度。 |
| `get_research_request_options` | 列出涵蓋代號、研究問題、既有報告與核定事件日；不用額度。 |
| `submit_research_request` | 在你確認資料日與額度後，送出一項選定的研究申請。 |
| `record_research_step` | 記錄研究申請的一個選擇步驟，僅作彙總計數；不存持倉。 |
| `get_model_records` | 依模型、代號、狀態與日期讀取有日期的模擬模型紀錄；不是實際交易。 |
| `get_pod_portfolio` | 讀取模型投組與其有日期的假設。 |
| `query_public_records` | 讀取已核准的公開指紋、時間戳狀態，以及揭露日後的模擬紀錄連結。 |
| `open_dashboard` | 開啟 My Axiocairn 讀取既有帳戶資料；不用額度、不建工作。 |
| `get_dashboard_snapshot` | 更新既有帳戶資料；不產生報告、不改已讀狀態。 |
| `get_dashboard_manifest` | 讀取 My Axiocairn 的區塊、版本、快速指令與已發布變更。 |
| `save_dashboard_settings` | 在你明確同意後，儲存 My Axiocairn 的範本、順序與顯示設定。 |

## 研究總覽

[閱讀研究總覽](https://axiocairn.com/zh-hant/research)。

## 限制

歷史情境重播指定期間。期權 Greeks 是模型假設下的局部價格敏感度。資料缺口會限制覆蓋範圍。Axiocairn 不下單，也不替你選擇投資。

本報告僅供研究參考，不構成投資建議。
