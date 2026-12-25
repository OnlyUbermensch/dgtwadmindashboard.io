# HANDOFF.md — DGTW Admin Dashboard

給下一位 Grok Bot / Codex / Cursor agent 的交接說明。先讀 `AGENTS.md`，再改程式。

## 目前狀態

- 進行中 PR：[#2](https://github.com/OnlyUbermensch/dgtwadmindashboard.io/pull/2)
- 分支：`cursor/phase2a-product-kb-ui-9614`
- Base：`main`
- 本 PR 同時包含 Phase 2A 商品知識庫 UI 與 Phase 2B 控制台擴充。
- 尚未合併，也尚未由本任務部署 Cloudflare Pages。

## 已完成階段

### Phase 1 — 登入保護與客服介入控制台
- 以密碼登入取得 session token，不再把管理 Token 寫死在前端。
- 三欄畫面：案件／客人、對話監看、單客 AI 指示。
- 無人工回覆框。真人回覆仍走手機 LINE 官方帳號 App。
- 案件交接：待處理佇列、內部備註、狀態流轉、手動建案。

### Phase 2A — 商品規格知識庫 UI
- 主畫面可切到「商品知識庫」。
- 同步 Shopify 規格、手動新增、依待填寫／已確認篩選與搜尋。
- 規格編輯可填授權類型、啟動期限、發貨映像版本、注意事項。
- 對應 API：`GET/POST /admin/products`、`POST /admin/products/sync`、`PATCH /admin/products/:variantId`。

### Phase 2B — 帳號、規則、糾正與額度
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

- Phase 2A Worker PR 在 `OnlyUbermensch/DGTW-LINECSBOT-WORKERS`，與本前端 PR 分開審查。
- Phase 2B 前端已依約定 API 實作。若 staging 尚未部署對應後端，畫面會顯示 API 錯誤，需等 Worker 端點上線後再做正式串接。
- 新 auth 路徑 404 時，前端會退回舊 `/admin/login`、`/admin/me`、`/admin/logout`，避免舊環境完全無法登入。

## 未來 Dashboard 模組（尚未實作）

以下只是後續路線，不要在未批准的情況下開工：

1. **Profitario**：營運／利潤相關看板。不可在本階段加入供應商或批發成本欄位。
2. **Subi / Stripe**：訂閱與金流模組。不可把金鑰或付款資料寫進前端。
3. **Avada**：既有商店工具整合評估。
4. **EDP replacement roadmap**：發貨映像／授權交付流程的後續替換計畫。商品知識庫目前只記錄實際發貨映像版本，不改 EDP 本身。

## 接手時建議先做

1. 確認 PR #2 最新 head、審查意見與 CI。
2. `node --check app.js`，並用 mock API 重跑登入、權限分頁、規則、糾正、帳號、商品知識庫。
3. 確認工作樹不再出現已禁用的員工姓名。
4. 不要部署 Pages，不要合併，除非店主明確批准。
