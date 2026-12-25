# HANDOFF.md — DGTW Admin Dashboard

先讀 [`MASTER_PLAN.md`](./MASTER_PLAN.md)，再讀 `AGENTS.md`，然後依本文件確認目前進度。本文件不是合併或部署授權。

給下一位 Grok Bot / Codex / Cursor agent 的交接說明。

## 目前狀態

- 進行中 PR：[#2](https://github.com/OnlyUbermensch/dgtwadmindashboard.io/pull/2)
- 分支：`cursor/phase2a-product-kb-ui-9614`
- Base：`main`
- 本 PR 同時包含 Phase 2A 商品知識庫 UI 與 Phase 2B 控制台擴充。
- 後端對應 Draft PR：[#5](https://github.com/OnlyUbermensch/DGTW-LINECSBOT-WORKERS/pull/5)
- Phase 2A+2B 已在 preview 驗證完成，等待 Nicholas 合併簽核。
- 正式環境未切換。未經 Nicholas 對特定 head commit 的明確批准，不得合併或部署正式站。

## 已驗證的 Phase 2B Preview 部署

記錄時間：2026-12-25 14:24 UTC+7。正式環境未切換。

- Pages preview：`https://phase2a-preview.dgtwcsbot-admindashboard.pages.dev`
- Pages deployment：`312fa8b2-75ba-41b6-95f5-d40e1a49bd89`（short id `312fa8b2`）
- Worker preview：`dgtwcsbot-staging` version `827bfcc6-516c-4435-878f-97df90e7b252`
- Smoke tests：8/8 passed
- Desktop screenshots：5 張已交付
- Production：untouched

Preview 不視為天然隔離。正式站仍是 Phase 0+1：`https://dgtwcsbot-admindashboard.pages.dev`。

## 已完成階段

### Phase 1 — 登入保護與客服介入控制台
- 狀態：DONE，已上線正式 `dgtwcsbot-admindashboard.pages.dev`
- 以密碼登入取得 session token，不再把管理 Token 寫死在前端。
- 三欄畫面：案件／客人、對話監看、單客 AI 指示。
- 無人工回覆框。真人回覆仍走手機 LINE 官方帳號 App。
- AI 暫停只能由後台人工 takeover 觸發。
- 案件交接：待處理佇列、內部備註、狀態流轉、手動建案。

### Phase 2A — 商品規格知識庫 UI
- 狀態：DONE on preview，程式在 PR #2
- 主畫面可切到「商品知識庫」。
- 同步 Shopify 規格、手動新增、依待填寫／已確認篩選與搜尋。
- 規格編輯可填授權類型、啟動期限、發貨映像版本、注意事項。
- 對應 API：`GET/POST /admin/products`、`POST /admin/products/sync`、`PATCH /admin/products/:variantId`。

### Phase 2B — 帳號、規則、糾正與額度
- 狀態：DONE on preview，等待 Nicholas 合併簽核
- 登入分為「帳號密碼登入」與「Master Token 登入」。
- Boot 時呼叫 `GET /admin/auth/me`，依權限隱藏分頁。
- 主分頁擴成：客服對話與案件、商品知識庫、店鋪規則與全域知識、帳號與權限。
- Header 顯示 LINE Push 本月額度。
- 店鋪規則可新增、編輯、啟停、刪除。
- 單客指示可升級為全域規則。
- AI 訊息可「糾正這則回覆」，套用到單一客或全店。
- 帳號與權限可建立、編輯、停用、刪除後台帳號。

## 預覽與正式路由

- 正式：`https://dgtwcsbot-admindashboard.pages.dev` → `https://dgtwcsbot.definitegenuinetw.workers.dev`
- 預覽：`https://phase2a-preview.dgtwcsbot-admindashboard.pages.dev` → `https://dgtwcsbot-staging.definitegenuinetw.workers.dev`
- 本機預設也走 staging。可用 `?api=` 覆寫。

## 後端依賴

- Phase 2A / 2B Worker 在 `OnlyUbermensch/DGTW-LINECSBOT-WORKERS` PR #5，與本前端 PR 分開審查。
- Preview 已連上 `dgtwcsbot-staging` `827bfcc6-516c-4435-878f-97df90e7b252`。
- 新 auth 路徑 404 時，前端會退回舊 `/admin/login`、`/admin/me`、`/admin/logout`，避免舊環境完全無法登入。
- 正式切換步驟見 `MASTER_PLAN.md` Section 2。

## 未來 Dashboard 模組（尚未實作）

詳見 `MASTER_PLAN.md` Section 1 Phase 3–7。目標是把 Profitario、Subi/Stripe、Avada、EDP 的固定月費從約 $89.17 降到 $0。任何取代都必須另開 PR，並再次取得 Nicholas 批准。不得把供應商名稱、供應商商品 ID 或批發成本寫進本 Repository。

1. **Phase 3 Profitario**：Owner-only「營收與毛利」分頁。
2. **Phase 4 Subi / Stripe**：「訂閱管理」分頁，含剩餘 13 筆舊 Subi 合約遷移追蹤。
3. **Phase 5 Avada**：「信件與自動化」分頁。開工前先向 Nicholas 確認實際啟用功能。
4. **Phase 6 EDP**：「序號庫存與自動發貨」分頁。取消 EDP 前必須先做 canary 平行測試。
5. **Phase 7（可選）**：多風格 AI 草稿佇列與專職營運 bot。

## 接手時建議先做

1. 閱讀 `MASTER_PLAN.md`。
2. 確認 PR #2 最新 head、審查意見與 CI。
3. `node --check app.js`，並用 mock API 重跑登入、權限分頁、規則、糾正、帳號、商品知識庫。
4. 確認工作樹不再出現已禁用的員工姓名。
5. 不要部署正式 Pages，不要合併，除非 Nicholas 明確批准。
