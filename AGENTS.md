# AGENTS.md — DGTW Admin Dashboard 維護規範

本規範適用於 Grok Bot、Codex、Cursor 及其他 AI agent，以及協助維護本 Repository 的人員。

## 1. 正式環境與程式碼來源

- Repository: `OnlyUbermensch/dgtwadmindashboard.io`（公開前端）。
- GitHub `main` 是正式前端來源。Cloudflare Pages 專案：`dgtwcsbot-admindashboard`。
- 正式網址：`https://dgtwcsbot-admindashboard.pages.dev`
- 預覽網址：`https://phase2a-preview.dgtwcsbot-admindashboard.pages.dev`
- 後端 Worker 不在本 repo。正式 API：`https://dgtwcsbot.definitegenuinetw.workers.dev`；staging API：`https://dgtwcsbot-staging.definitegenuinetw.workers.dev`。
- 店主是正式上線的最終批准人。Agent 不得把本文件視為自行合併或部署的授權。

## 2. 硬性限制（不可違反）

1. **禁止員工姓名**：UI、placeholder、註解、文件都不可出現特定員工姓名。使用「管理員」、「規格編輯」等通用稱呼。
2. **供應商保密**：不可新增任何供應商欄位、供應商名稱、供應商 ID 或批發美元成本。
3. **嚴格隔離與 $0 成本**：本 repo 是 Cloudflare Pages 純靜態前端。不可引入付費服務、付費 API、分析 SDK 或需要信用卡的第三方。
4. **銀行轉帳隔離**：不可把銀行帳號、匯款資料、對帳明細或金流密鑰寫進前端、文件或測試資料。
5. **預覽／正式路由不可改壞**：
   - `dgtwcsbot-admindashboard.pages.dev` → 正式 Worker `dgtwcsbot`
   - `phase2a-preview.dgtwcsbot-admindashboard.pages.dev` 與本機／其他預覽 host → staging Worker `dgtwcsbot-staging`
   - 可用 `?api=` 覆寫，但預設路由必須維持上述規則。
6. **不可自行部署** Cloudflare Pages 或 Workers，除非店主明確批准。

## 3. 前端結構

- `index.html`：登入、四個主分頁、對話監看、規格知識庫、店鋪規則、帳號權限。
- `app.js`：Bearer session、API 呼叫、權限分頁、各模組互動。
- `styles.css`：既有控制台設計系統。
- `_headers`：Pages 安全標頭。
- 無 bundler、無 `package.json`。驗證方式：`node --check app.js`，以及本機靜態伺服器加 mock API。

## 4. 後端 API 契約（Dashboard 使用）

### Auth
- `POST /admin/auth/login` `{ username, password }` 或 `{ token }` → `{ token, user }`
- `GET /admin/auth/me` → `{ user }`（display name、role、permissions）
- `POST /admin/auth/logout`
- 若新 auth 路徑尚未部署，前端可在 404 時退回舊路徑 `/admin/login`、`/admin/me`、`/admin/logout`。

### 既有客服
- `GET /admin/users`、`GET /admin/users/:userId/messages`、`GET/PUT/DELETE /admin/users/:userId/instruction`
- `GET/POST /admin/cases`、`GET/PATCH /admin/cases/:caseId`
- `POST /admin/takeover`、`POST /admin/release`

### Phase 2A 商品知識庫
- `GET /admin/products?status=&q=`
- `POST /admin/products/sync`
- `POST /admin/products`
- `PATCH /admin/products/:variantId`

### Phase 2B
- `GET /admin/line-usage` → `push_count / monthly_limit`
- `GET/POST /admin/store-rules`、`PATCH/DELETE /admin/store-rules/:id`
- `POST /admin/instructions/:id/promote`
- `POST /admin/corrections`（`scope: user|global`）
- `GET/POST /admin/users/accounts`、`PATCH/DELETE /admin/users/accounts/:id`

權限鍵：`chat`、`products`、`rules`、`users`、`analytics`。`role === owner` 或 `is_master` 可見全部。

## 5. 變更流程

1. 從最新目標分支建立工作分支，不要直接改 `main`。
2. 保持既有登入、對話監看、案件交接、商品知識庫行為。
3. 用合成資料與 mock API 驗證；不要對正式 KV、D1、Shopify 或真實 LINE 對話做未授權寫入。
4. 開 PR 後等待店主審查。不要自行合併或部署。
5. 回報變更檔案、測試證據、未驗證項目與風險。

## 6. 安全

- 不可把 Secret、Token、API Key、完整產品金鑰或客戶個資寫進 Git、PR、截圖或回報。
- Token 只存在瀏覽器 session，不可寫死在前端。
- 所有動態文字以 `textContent` 渲染，避免 XSS。
