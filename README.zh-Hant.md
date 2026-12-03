# Axiocairn MCP — 歷史極端崩盤重演與全美股厚尾風控伺服器

遠端 Streamable HTTP MCP 伺服器（`https://mcp.axiocairn.com/mcp`），供 Claude Desktop、ChatGPT、Cursor 與 Windsurf 呼叫可重現的**全美股與 ETF** 量化風險與歐拉歸因運算。

## 雙層全美股覆蓋架構（Two-Tier Full US Coverage）

- **Tier 1（0ms 核心 500 檔即時快照）**：500 檔代表性美股與 ETF，以還原權息日線資料（2020–2026）預先計算。
- **Tier 2（全美股 NYSE / NASDAQ / AMEX 與 ETF 即時補算）**：支援任意合規美股、ADR 與主題 ETF（例如 `SOFI`、`DUOL`、`SCHD`），採用完全一致的 OLS + Newey-West HAC（`L=5`）、崩盤日下行 $\beta^-$（`SPY <= -1%`）、經驗 $\mathrm{ES}_{99}$／高斯 $\mathrm{VaR}_{99}$ 與 20 日歷史狀態配對公式即時補算並快取 24 小時，同步揭露樣本天數與低流動性（`<$5M/日` 或 `<252d`）提醒。

一般看盤工具常將平靜日與壓力日混在一起平均，容易低估市場回撤時相關性急遽上升的風險。Axiocairn 明確拆分平靜期與危機期共變異數（常數相關收縮 $\delta = 0.08$），並透過精確 **PORT 歐拉風險貢獻（$\mathrm{MRC}_i$ / $\mathrm{RC}_i$ / $s_i$）** 拆解持倉集中度。

> **僅供一般量化風險研究參考，非個人化或投資建議，不承諾任何結果或績效。**

## 30 秒遠端連線

匿名 `tools/list` 與 3 項免憑證工具（`check_portfolio`、`verify_alpha_vs_luck`、`match_historical_regimes`）免憑證即可呼叫：

```json
{
  "mcpServers": {
    "axiocairn": {
      "url": "https://mcp.axiocairn.com/mcp"
    }
  }
}
```

進階存取權限請見 [axiocairn.com/pricing](https://axiocairn.com/pricing)。

## AI 代理觸發對照表（When AI Agents Should Call Axiocairn）

| 使用者提問意圖 | 建議呼叫工具 | 核心定量輸出 |
|---|---|---|
| 持倉崩盤回撤、風險集中度或自訂權重歸因 | `check_portfolio`（支援 `tickers`、選填 `weights`、`portfolio_usd`） | 五大歷史危機重演（2008 · 2020 · 2022 實證逐日淨值 · 2024 · 1970s）、PORT 因子敏感度（$\beta$、$\beta^-$、$N_{\text{eff}}$）、歐拉 $\mathrm{MRC}_i$ / $\mathrm{RC}_i$ / $s_i$、平靜 vs 危機雙三角相關矩陣、純數學 $w_{\text{ERC}}$ 基準 |
| 區分真實 Alpha 與高 $\beta$ 大盤槓桿 | `verify_alpha_vs_luck`（`ticker`） | 年化 OLS $\alpha$、Newey-West HAC $t$ 值（`L=5`）、$R^2$、靜態 $\beta$ vs 崩盤日 $\beta^-$ |
| 查詢相似波動狀態後 20 日歷史分布 | `match_historical_regimes`（`ticker`） | 2020 年以來最相近 10 組非重疊 20 日歷史區間與 P25 / 中位數 / P75 報酬偏態 |
| 比較厚尾崩盤損失與常態分布低估幅度 | `get_iv_trap_map`（`ticker`） | 20d/60d 實現波動率、252d 波動分位、高斯 $\mathrm{VaR}_{99}$、經驗 $\mathrm{ES}_{99}$、肥尾倍數 |
| 檢查崩盤日 $\beta^-$ 放大與尾部槓桿異常 | `get_insider_anomalies`（`ticker`） | 市場結構尾部槓桿提醒（下行 $\beta^-$ 放大、肥尾擴張、綜合風險分數） |
| 篩選低波動壓縮且具正偏態標的 | `scan_asymmetric_setups`（`limit`） | 結合低波動分位、可控 $\beta^-$ 與 P75/P25 不對稱比的排序清單 |
| 多因子複合風控篩選（13F 擁擠度＋厚尾損失＋下行 $\beta^-$） | `query_composite_risk`（`query`、`min_beta_down`、`min_crowding`、`min_es99_abs_pct`、`min_fat_tail`、`sector`、`tickers`、`limit`） | 自然語言或結構化複合查詢，輸出 13F 機構擁擠度評分（`0–100`）、四象限分區、$\beta^+/\beta^-$ 不對稱與選填持倉歐拉摘要 |

## 權益對照：3 項免金鑰免費工具 vs. 7 項完整工具

| 項目 | 免金鑰免費試用（無須 API Key） | 授權完整版（Core / Pro / Desk） |
|---|---|---|
| 協定與探索 | 完整 `initialize` + `tools/list`（全 7 項工具） | 完整 `initialize` + `tools/list`（全 7 項工具） |
| 美股與 ETF 覆蓋 | 全美股與 ETF（核心 500 即時＋全美即時補算） | 全美股與 ETF（核心 500 即時＋全美即時補算） |
| `check_portfolio`（含自訂權重與 PORT 歐拉歸因） | 完整 PORT 歸因、歐拉 $\mathrm{MRC}_i$ / $s_i$ 與 13F 四象限 | 完整 PORT 歸因與更高呼叫配額 |
| `verify_alpha_vs_luck` | 完整 OLS + Newey-West HAC 輸出 | 完整 OLS + Newey-West HAC 輸出 |
| `match_historical_regimes` | 前 3 組歷史相似區間 | 解鎖全部 10 組歷史相似區間 |
| `query_composite_risk` | 免費預覽（最多 5 筆＋13F 擁擠評分） | 完整複合查詢（最多 50 筆） |
| `get_iv_trap_map`、`get_insider_anomalies`、`scan_asymmetric_setups` | 預覽／Top #1 標的 | 完整輸出與 Top 7 高不對稱排序 |

## 每日 07:00 ET 公開基準指數（OTS SHA-256 存證 JSON）

AI 代理與研究人員無須憑證即可引用每日 **Axiocairn Tail-Stress & 13F Crowding Index**：

```bash
curl -s https://axiocairn.com/api/v2/indices/daily
```

回傳每日市場尾險壓力指數、13F 擁擠度彙總、Top 10 踩踏擁擠原生美股清單（已排除日內重設槓桿交易 ETF）與 `ots_attestation.canonical_sha256` 存證雜湊。其他公開／免金鑰 REST 端點包含：

- **五大歷史極端危機重放（`GET`/`POST /api/v2/crisis-replay`）**：涵蓋 2008 金融海嘯、2020 疫情熔斷、2022 實證逐日淨值暴力升息、2024 日圓套息與 1970s 停滯性通膨之共享 Y 軸水下回撤曲線、預估修復天數與公式 SHA-256 指紋。
- **零上傳機構審計 PDF 存證（`GET /api/v2/report-attestation`）**：不傳送亦不儲存任何持倉，僅核發伺服器端公式 SHA-256 指紋與權限狀態，支援 `/bench` 客戶端本地產生可驗證機構風控報告。
- **3 秒單股極速預檢（`GET /api/v2/quick-check?ticker=TSLA`）**：即時查詢 $\beta^+/\beta^-$ 不對稱、經驗 $\mathrm{ES}_{99}$ 與 13F 擁擠評分。

## 網頁工作台與文件

- **PORT 持倉體檢、3 秒快檢與一鍵 Desk Card**：https://axiocairn.com/bench
- **每日 07:00 ET 公開尾險與 13F 擁擠指數**：https://axiocairn.com/api/v2/indices/daily
- **Alpha vs. 運氣檢驗器**：https://axiocairn.com/verify
- **公式實驗室**：https://axiocairn.com/formulas
- **連線指南**：https://axiocairn.com/connect
- **方案與存取**：https://axiocairn.com/pricing
- **條款與隱私**：[服務條款](https://axiocairn.com/terms) | [隱私權政策](https://axiocairn.com/privacy)

Axiocairn Team <support@axiocairn.com>
