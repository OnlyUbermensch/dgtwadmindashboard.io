# MASTER_PLAN.md — DGTW Admin Dashboard 總路線圖

本文件是 Grok Bot、Codex、Cursor 及其他接手 AI 的總計畫，與後端 `OnlyUbermensch/DGTW-LINECSBOT-WORKERS` 的 `MASTER_PLAN.md` 對齊。執行前先讀 `AGENTS.md` 與 `HANDOFF.md`。本文件不是合併、部署或取消付費 App 的授權。店主 Nicholas 是唯一上線批准人。

## Section 0 — 不可違反的硬性規則

1. **嚴格隔離**：本 Repository / Pages 專案 `dgtwcsbot-admindashboard` 不得讀寫、綁定、部署或引用 `dgtw-bank-transfer-queue`、`dgtw-bq`、`BANK_TRANSFER_QUEUE`、`CUSTOMER_KB`，也不得連到任何銀行轉帳 Worker 或佇列。禁止跨系統共用 Secrets、KV、D1 或佇列。
2. **$0 固定月費**：正式客服與後台只使用 Cloudflare Pages / Workers + D1 免費額度與 LINE 免費額度。本 repo 是純靜態前端。取代付費 Shopify App 時，新方案不得新增固定月費。
3. **供應商保密**：不得在程式、Log、Prompt、種子、UI、PR 或回報中儲存、記錄或暴露供應商名稱、供應商商品 ID、批發美元成本或供應商用語。
4. **唯一客服管道**：本 LINE 官方帳號對話框是唯一客服聯絡管道。Dashboard 沒有人工回覆框；真人回覆走手機 LINE 官方帳號 App。
5. **SYSTEM_PROMPT 簽核**：任何 `SYSTEM_PROMPT` 文案變更，上線前必須取得 Nicholas 對該段文字的明確批准。前端不得自行改寫或繞過這段簽核。
6. **不寫員工姓名**：UI、程式、註解、種子、測試、文件與回覆中不得出現特定員工姓名。使用「管理員」、「規格編輯」等通用稱呼。
7. **EDP 而非 SendOwl**：數位序號與下載連結目前由 EDP（Easy Digital Products）寄送。在 Phase 6 完成並經 Nicholas 批准前，不得提前取消 EDP。
8. **僅手動暫停 AI**：AI 靜音只能由後台人工 takeover / 明確人工流程觸發，不得由系統擅自長時間關閉客服。

## Section 1 — 完整階段表

| Phase | 狀態 | 內容 |
| --- | --- | --- |
| Phase 0+1 | **DONE**，已上線正式環境 | 登入保護與客服介入控制台。正式 Dashboard：`https://dgtwcsbot-admindashboard.pages.dev`，連正式 Worker `dgtwcsbot`。含案件／客人、對話監看、單客 AI 指示、手動暫停／恢復 AI、案件交接。 |
| Phase 2A+2B | **DONE on preview**，等待 Nicholas 合併簽核 | Preview：`https://phase2a-preview.dgtwcsbot-admindashboard.pages.dev`，Pages deployment `312fa8b2-75ba-41b6-95f5-d40e1a49bd89`，連 `dgtwcsbot-staging` version `827bfcc6-516c-4435-878f-97df90e7b252`。8/8 smoke tests 通過，並交付 5 張 desktop 截圖。正式環境未切換。前端 PR：[#2](https://github.com/OnlyUbermensch/dgtwadmindashboard.io/pull/2)。後端 PR：[#5](https://github.com/OnlyUbermensch/DGTW-LINECSBOT-WORKERS/pull/5)。 |
| Phase 3 | 規劃中 | 取代 **Profitario ($30.00/mo)**。僅 `role === 'owner'` 可見「營收與毛利」分頁：日／週／月營收、COGS（不得含任何供應商資訊）、金流手續費、廣告費、淨利。後端使用 `variant_costs` 與 Migration `0005_profit_analytics.sql`。取消 Profitario 前，先做 7 日對帳，差異必須 `< 1%`。 |
| Phase 4 | 規劃中 | 取代 **Subi Subscriptions ($23.06/mo)**。「訂閱管理」分頁顯示即時 Stripe 訂閱，並以遷移追蹤剩餘 13 筆舊 Subi 合約。後端 Migration `0006_subscriptions.sql` 與 `legacy_subi_contracts`。Stripe Secret 只存在 Worker，不把值寫入 Git 或前端。遷移或到期完成後再取消 Subi。 |
| Phase 5 | 規劃中 | 取代 **Avada Email Marketing & SMS ($20.67/mo)**。開工前先向 Nicholas 確認目前實際啟用的 Avada 功能。「信件與自動化」分頁：模板、自動化開關、寄送紀錄。後端 Migration `0007_email_automation.sql`（`email_templates`、`email_logs`、`email_automations`）。 |
| Phase 6 | 規劃中，最高謹慎 | 取代 **EDP Digital Products ($15.44/mo)**。這是核心履約。「序號庫存與自動發貨」分頁：序號池上傳、低庫存警示、冪等自動發貨紀錄、一鍵重送。後端 Migration `0008_digital_delivery.sql`：`license_key_pool`、`digital_deliveries`，且 `UNIQUE(shopify_line_item_id)`。取消 EDP 前必須先做 staged canary 平行測試。 |
| Phase 7 | 可選 | 多風格 AI 草稿佇列，以及專職營運 bot（客服 QA 稽核 bot、遷移／低庫存監控 bot），服務一人公司 + AI Agent 的作業方式。 |

目標：將目前約 **$89.17/mo** 的付費 App 月費降到 **$0** 固定月費。每一階段都必須另開 PR，並再次取得 Nicholas 批准。

### Phase 2A+2B 已交付範圍

- Phase 2A：商品知識庫分頁、Shopify 規格同步、手動新增、待填寫／已確認篩選、規格編輯。
- Phase 2B：帳號密碼與 Master Token 雙登入、`GET /admin/auth/me` 權限分頁、LINE Push 本月額度、店鋪規則與全域知識、單客指示升級全域規則、AI 回覆糾正、帳號與權限。
- 預覽路由必須維持：`phase2a-preview.dgtwcsbot-admindashboard.pages.dev` → `dgtwcsbot-staging`。
- 正式路由必須維持：`dgtwcsbot-admindashboard.pages.dev` → `dgtwcsbot`。

## Section 2 — Phase 2A+2B 正式切換檢查清單

在 Nicholas 對特定 head commit 明確批准合併與部署前，不得執行下列正式步驟。

1. 記錄目前正式 Worker `dgtwcsbot` 版本 ID、流量與可回滾版本；同時記錄 Dashboard Pages 正式部署。目前正式 Pages 仍是 Phase 0+1 的 `main` 部署，尚未切到 Phase 2A+2B。
2. 確認前端 PR #2 與後端 PR #5 的目標 head、CI / Workers Builds 為綠燈。
3. 若預覽同步曾寫入商品知識庫，先清掉預覽列：
   ```sql
   DELETE FROM product_variants_kb WHERE variant_id LIKE 'preview-%';
   ```
4. 確認遠端 D1 已有 `0003_product_kb.sql` 與 `0004_phase2b_ops_and_rules.sql`。若正式庫尚未套用，先套 migration 再切流量。
5. 確認 `store_rules` 種子存在：`seed_sole_line_channel`、`seed_edp_delivery`。
6. 合併後端 PR #5 與前端 PR #2。合併 `main` 會觸發正式部署。
7. 驗證正式 Worker `dgtwcsbot` 與 Pages Dashboard 都已指向新版本，且正式流量正常。正式站必須連 `https://dgtwcsbot.definitegenuinetw.workers.dev`，預覽站必須連 `https://dgtwcsbot-staging.definitegenuinetw.workers.dev`。
8. 執行 `POST /admin/products/sync`，同步正式 Shopify 商品與規格。確認 Shopify Token 具備 `read_products`；不足時同步應回 403。
9. 將已消毒、且不含任何供應商資訊的草稿欄位覆寫回 `license_type`、`activation_deadline`、`delivery_image_version`、`special_notes`。同步本身不得覆寫這些人工欄位。
10. 以主權杖與後台帳號驗證登入、`GET /admin/auth/me`、權限分頁隱藏；由獲授權測試者做非敏感 LINE 對話：問候不開新案、已解決案件不重開、店規修改下一則訊息生效。
11. 確認 LINE Reply 不增加 `line_push_usage`，成功 Push 才增加；Dashboard 的 LINE Push 額度徽章與 `GET /admin/line-usage` 一致。
12. 記錄 PASS / FAIL / UNVERIFIED。異常時停止，並只在 Nicholas 批准後從 Cloudflare Dashboard 回滾 Worker 或 Pages。回滾 Worker 不會還原 D1。
