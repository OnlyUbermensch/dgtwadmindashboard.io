# MASTER_PLAN.md — DGTW Admin Dashboard 總路線圖

本文件是 Grok Bot、Codex、Cursor 及其他接手 AI 的總計畫，與後端 `OnlyUbermensch/DGTW-LINECSBOT-WORKERS` 的 `MASTER_PLAN.md` 對齊。執行前先讀 `AGENTS.md` 與 `HANDOFF.md`。本文件不是合併、部署或取消付費 App 的授權。店主 Nicholas 是唯一上線批准人。

## Section 0 — 不可違反的硬性規則

1. **嚴格隔離**：本 Repository / Pages 專案 `dgtwcsbot-admindashboard` 不得讀寫、綁定、部署或引用 `dgtw-bank-transfer-queue`、`dgtw-bq`、`BANK_TRANSFER_QUEUE`、`CUSTOMER_KB`，也不得連到任何銀行轉帳 Worker 或佇列。禁止跨系統共用 Secrets、KV、D1 或佇列。
2. **$0 固定月費**：正式客服與後台只使用 Cloudflare Pages / Workers + D1 免費額度與 LINE 免費額度。本 repo 是純靜態前端。取代付費 Shopify App 時，新方案不得新增固定月費。
3. **供應商保密**：不得在程式、Log、Prompt、種子、UI、PR 或回報中儲存、記錄或暴露供應商名稱、供應商商品 ID、批發美元成本或供應商用語。
4. **唯一客服管道**：本 LINE 官方帳號對話框是唯一客服聯絡管道。真人接手仍使用手機 LINE 官方帳號 App。店主另核准開發僅限老闆的單客 LINE Push，須先核對收件人、文字與額度，不改變 AI 模式。由後端提供案件狀態給 AI，已結案僅帶入狀態，不帶入舊案內容。道謝也由 AI 依結案後的對話、語氣與已儲存的糾正規則生成回覆。新問題照常處理。正式發布另行確認。
5. **SYSTEM_PROMPT 簽核**：任何 `SYSTEM_PROMPT` 文案變更，上線前必須取得 Nicholas 對該段文字的明確批准。前端不得自行改寫或繞過這段簽核。
6. **不寫員工姓名**：UI、程式、註解、種子、測試、文件與回覆中不得出現特定員工姓名。使用「管理員」、「規格編輯」等通用稱呼。
7. **EDP 而非 SendOwl**：數位序號與下載連結目前由 EDP（Easy Digital Products）寄送。在 Phase 6 完成並經 Nicholas 批准前，不得提前取消 EDP。
8. **僅手動暫停 AI**：AI 靜音只能由後台人工 takeover / 明確人工流程觸發，不得由系統擅自長時間關閉客服。

## Section 1 — 完整階段表

| Phase | 狀態 | 內容 |
| --- | --- | --- |
| Phase 0+1 | **DONE**，已上線正式環境 | 登入保護與客服介入控制台。正式 Dashboard：`https://dgtwcsbot-admindashboard.pages.dev`，連正式 Worker `dgtwcsbot`。含案件／客人、對話監看、單客 AI 指示、手動暫停／恢復 AI、案件交接。 |
| Phase 2A+2B | 已正式上線 | 2026-12-25，後端 #5、前端 #2。含商品知識庫、即時店規、帳號權限及用量。後端 #6、前端 #3 加入老闆專用人設與語氣版本管理，使用 0005。 |
| Phase 3 | 開發分支，待審查 | 取代 Profitario（US$30/月）。僅 `role === 'owner'` 可存取「數據與毛利分析」。`0006_profit_analytics.sql` 包含訂單、交易、明細、退款明細、規格成本、金流費率、月支出、歸因、同步進度。首次手動同步後啟用每小時增量。取消前須平行對帳 7 日，差異 < 1%，另經店主批准。 |
| Phase 4 | 規劃中 | 取代 Subi（US$23.06/月），以 Stripe API 呈現訂閱總覽。預留 `0007_subscriptions.sql`，用 `legacy_subi_contracts` 追蹤原有 13 筆合約，待遷移或到期後再決定取消。 |
| Phase 5 | 方案已確認，尚未切換 | 取代 Avada（US$20.67/月）。採用 Shopify Email（Messaging）、Marketing Automations、Shopify Forms。直接在原生報表看開信率、點擊率。先清點既有自動化、名單同意、寄送量與超額費用，驗證後再決定取消。無自建發信系統或發信 migration。 |
| Phase 6 | 規劃中，最高謹慎 | 取代 **EDP Digital Products ($15.44/mo)**。這是核心履約。「序號庫存與自動發貨」分頁：序號池上傳、低庫存警示、冪等自動發貨紀錄、一鍵重送。後端 Migration `0008_digital_delivery.sql`：`license_key_pool`、`digital_deliveries`，且 `UNIQUE(shopify_line_item_id)`。取消 EDP 前必須先做 staged canary 平行測試。 |
| Phase 7 | 可選 | 多風格 AI 草稿佇列，以及專職營運 bot（客服 QA 稽核 bot、遷移／低庫存監控 bot），服務一人公司 + AI Agent 的作業方式。 |
目標：將目前約 **$89.17/mo** 的付費 App 月費降到 **$0** 固定月費。每一階段都必須另開 PR，並再次取得 Nicholas 批准。

## Section 2 — Phase 3 報表與驗收

- 商店日期使用 Asia/Taipei。金額以新台幣百分之一元儲存。查詢最多 93 天，資料過多須縮小區間。按成功收款日及退款日計入，購物金另列，授權、作廢、失敗與測試交易不計。
- 成本限規格 ID、生效日及單位成本。依首次成功收款日入帳一次，退款預設不沖回數位商品成本。費率按每筆金流生效日估算。補設定只填缺值。缺成本、費率或廣告費標為暫估。
- 歸因依 Shopify 最後造訪，行銷事件優先，其次 UTM，缺失或待處理另列。每張訂單僅歸屬一次。與原生非直接點擊報表可能有差異。從 Messaging 入口選活動查看原生數字。
- 每月支出按日分攤。可指定活動或管道，其餘依各月正淨營收分配，無法分攤時另列。商品與訂單顯示扣費後毛利，活動與全店顯示扣除支出的淨利。
- 上線前另案檢查帳號管理的 owner 權限邊界。核對訂單、商品及歸因讀取權限、免費額度、部署及回滾版本。先隔離驗證，再取得店主對確切 head、正式 0006、排程、合併及部署的明確批准。失敗時先停同步，依核准流程回滾 Pages 和 Worker，保留 D1 資料。
- 每次開工先讀兩邊的 AGENTS、MASTER_PLAN、HANDOFF、近期 commits 及 PR。每次修改、開 PR、變更設定、migration 或部署須同步雙方 HANDOFF，含 UTC+7 時間、執行者、檔案、PR、SHA、執行狀態、部署 ID 及下一步。公開文件不得含敏感資料。
