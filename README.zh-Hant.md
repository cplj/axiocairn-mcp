# Axiocairn MCP — 美股尾部風險與市場結構伺服器

遠端 Streamable HTTP MCP 伺服器（`https://mcp.axiocairn.com/mcp`），供 Claude Desktop、ChatGPT、Cursor 與 Windsurf 呼叫可重現的美股前 500 大標的與 ETF 量化風險運算。

一般看盤介面常把平靜日與壓力日混在一起平均，容易低估大盤重挫時個股相關性急遽上升的影響。Axiocairn 以美股日線歷史資料（已做分割與股息調整，含公開 Yahoo Finance 市場資料，2020-2026）及官方 SEC EDGAR 申報為基礎，提供**崩盤日條件下行 β⁻（`SPY <= -1%`）**、**Ledoit-Wolf 危機共變異數**、**歐拉邊際風險貢獻（Euler MRC）**、**OLS + Newey-West HAC 真假 Alpha 剝離**、**經驗 CVaR99 肥尾倍數**與**歷史 20 日波動狀態對照**。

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

進階存取方式請見 [axiocairn.com/pricing](https://axiocairn.com/pricing)。

## 6 個 MCP 工具（對應真實提問）

| 工具 | 回答的真實問題 |
|---|---|
| `check_portfolio` | 「在 2022 歷史情境下，這組美股組合的歷史回撤與各檔歐拉尾部風險占比為何？」 |
| `verify_alpha_vs_luck` | 「這檔美股過去的報酬是統計顯著 Alpha，還是主要來自高 Beta 市場曝險？」 |
| `match_historical_regimes` | 「歷史上這檔股票出現類似波動狀態時，接下來 20 個交易日實際如何分布？」 |
| `get_insider_anomalies` | 「這檔股票近期有沒有非 10b5-1 的 SEC Form 4 申報或下行 Beta 集中提醒？」 |
| `get_iv_trap_map` | 「這檔股票目前的波動率分位與經驗 CVaR99 肥尾倍數（相對高斯 VaR99）為何？」 |
| `scan_asymmetric_setups` | 「目前美股中哪些標的同時具備低波動壓縮、可控下行 β⁻ 與正歷史 20 日報酬偏態？」 |

## 網頁工作台與文件

- **3D 持倉風險體檢台**：https://axiocairn.com/bench
- **Alpha vs. 運氣檢驗器**：https://axiocairn.com/verify
- **公式參考**：https://axiocairn.com/formulas
- **連線指南**：https://axiocairn.com/connect
- **存取說明**：https://axiocairn.com/pricing
- **條款與隱私**：[服務條款](https://axiocairn.com/terms) | [隱私權政策](https://axiocairn.com/privacy)

Axiocairn Team <support@axiocairn.com>
