# Axiocairn MCP

遠端 Streamable HTTP MCP 伺服器（`https://mcp.axiocairn.com/mcp`，協定 `2025-03-26`，伺服器版本 `2.2.2`），提供美股與 ETF 的厚尾風險統計計算。

輸入代號或持倉權重，回傳精確的壓力回撤、崩盤日下行 Beta、歐拉危機波動佔比、Newey-West Alpha 檢定，以及附資料日期與可獨立驗算的 SHA-256 存證雜湊。

[![Glama MCP connector](https://glama.ai/mcp/connectors/com.axiocairn/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/com.axiocairn/mcp)

> 僅供一般量化風險研究參考，非個人化或投資建議，不承諾任何結果或績效。

## 快速連線

`initialize`、`tools/list` 與全部 7 項工具的每日免費呼叫（每 IP 每 UTC 日 3 次）皆無須 API Key。

Claude Code：

```bash
claude mcp add --transport http axiocairn https://mcp.axiocairn.com/mcp
```

Cursor（`~/.cursor/mcp.json`）：

```json
{
  "mcpServers": {
    "axiocairn": {
      "url": "https://mcp.axiocairn.com/mcp"
    }
  }
}
```

Claude Desktop（於 Settings -> Connectors -> Add custom connector 貼上 `https://mcp.axiocairn.com/mcp`，或在 `claude_desktop_config.json` 透過 `mcp-remote` 橋接）：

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

選填授權標頭支援 `Authorization: Bearer <API_KEY>` 或 `X-API-Key: <API_KEY>`，可於 [axiocairn.com/connect](https://axiocairn.com/connect) 建立。

## 七項即時工具

全部 7 項工具皆支援免金鑰呼叫（計入每日 3 次免費額度），其中 3 項在免費層回傳精簡預覽、付費層回傳完整筆數。所有工具皆為唯讀。

| 工具 | 回傳內容 | 必填輸入 | 免費層結果 |
|---|---|---|---|
| `check_portfolio` | 任意市場跌幅（-5% 至 -60%）持倉壓力損失、2022 每日淨值實測最大回撤（若全體成分皆具 2022 資料）、靜態與崩盤日下行 Beta、平靜期與危機期共變異數（常數相關收縮，固定 8% 收縮強度），以及各成分的歐拉危機波動佔比。最多 20 檔，支援選填 `weights` 與 `portfolio_usd`。 | `tickers` | 完整 |
| `verify_alpha_vs_luck` | 相對 SPY 的年化 OLS Alpha、Newey-West HAC（`L=5`）t 統計量、R²、靜態 Beta、崩盤日下行 Beta（`SPY <= -1%`）與判讀標籤。 | `ticker` | 完整 |
| `match_historical_regimes` | 自 2020-01-02 起最接近的 10 組非重疊 20 日波動與報酬區間，以及後續 20 日實測報酬分布（P25、中位數、P75）。 | `ticker` | 前 3 組（統計摘要完整） |
| `get_insider_anomalies` | 由日線資料計算的市場結構尾險分數、崩盤日下行 Beta 與下行／靜態 Beta 落差。未附掛 SEC 申報檔（`sec_edgar_filings_attached: false`）。 | `ticker` | 完整 |
| `get_iv_trap_map` | 20 日與 60 日實現波動率、252 日波動分位、高斯 VaR99、經驗 ES99 與肥尾倍數。以日線實現報酬計算，非隱含波動率。 | `ticker` | 完整 |
| `scan_asymmetric_setups` | 依 20 日歷史報酬 P75/P25 不對稱比排序 500 檔快照標的，附波動分位與下行 Beta。支援選填 `limit`。 | 無 | 前 1 筆（共 7 筆） |
| `query_composite_risk` | 以自然語言 `query` 或結構化條件（`tickers`、`weights`、`sector`、`zone`、`min_downside_beta`、`min_crowding_score`、`min_es99_abs_pct`、`min_fat_tail`、`sort_by`、`limit`）做多因子篩選。使用價量擁擠代理指標（`crowding_basis`；`sec_13f_pit_attached: false`）。 | 無 | 最多 5 筆（付費層最多 25 筆） |

## 方法與資料處理

一般工具將平靜日與危機日混在一起計算共變異數，掩蓋下跌時相關性急升的效應。Axiocairn 分開估計平靜期與危機期共變異數（採用固定 8% 強度的常數相關收縮 `delta = 0.08`），並以歐拉邊際風險貢獻拆解每檔持股佔整體危機波動的比例。

資料來源為自 2020-01-02 起的還原權息美股日線（含公開市場資料與 Yahoo Finance），500 檔即時預算，其餘 NYSE、NASDAQ、AMEX 標的於查詢時即時補算並快取 24 小時。資料為註明資料日期的還原快照，非時間點歷史資料庫。

組合與單股運算在 Cloudflare 邊緣節點無狀態執行（`0 STORED · STATELESS`）：代號與選填權重透過 HTTPS 傳送至 `mcp.axiocairn.com/mcp`，於記憶體內完成計算且不寫入磁碟。Axiocairn 未持有亦未主張 SOC 2 Type II 或 ISO 27001 認證。詳見 [axiocairn.com/trust](https://axiocairn.com/trust) 與 [axiocairn.com/formulas](https://axiocairn.com/formulas)。

## 存取額度與定價

| 方案 | 每日 MCP 呼叫額度 | 價格（USD） |
|---|---|---|
| Free | 每 IP 每 UTC 日 3 次（免金鑰） | $0 |
| Core | 每 UTC 日 50 次 | $29/月 或 $229/年 |
| Pro | 無每日上限 | $79/月 或 $599/年 |
| Desk | 無每日上限，含 5 席位 | $149/月 或 $1,149/年 |

完整價格頁：[axiocairn.com/pricing](https://axiocairn.com/pricing)。

## 連結

- 網頁壓力測試與存證驗證：https://axiocairn.com/bench
- Alpha 與運氣檢定：https://axiocairn.com/verify
- 公式說明：https://axiocairn.com/formulas
- 連線指南：https://axiocairn.com/connect
- 信任與無狀態說明：https://axiocairn.com/trust
- Glama 連接器頁面：https://glama.ai/mcp/connectors/com.axiocairn/mcp
- 服務條款與隱私權政策：[服務條款](https://axiocairn.com/terms) | [隱私權政策](https://axiocairn.com/privacy)

Axiocairn Team <support@axiocairn.com>
