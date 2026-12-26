# HANDOFF.md — DGTW Admin Dashboard

開工前請讀兩個 repo 根目錄的 AGENTS.md、MASTER_PLAN.md、HANDOFF.md、近期 commit 及 PR。GitHub main 為正式程式碼來源。合併 main 可能觸發正式部署，本文不構成授權。

## 目前進度

### 2026-12-26 21:46 (UTC+7) [Codex] 雙庫發布紀錄同步

- 後端 Draft PR #14 `3f58fc22ca174d78b1af9117cc7de171f6f75347`，前端 Draft PR #11 `12210d0db95e32ca3d177036ebd7c654e965df01`，僅更新兩邊 HANDOFF.md。D1 0010、0011 與下方正式部署維持不變，未重新部署。下一步核對非敏感測試對話，文件可於下次核准發布時合併，避免再次觸發正式建置。

### 2026-12-26 21:45 (UTC+7) [Codex] 正式上線，兩個 main 已核對

- 2026-12-26 21:44 (UTC+7) [Codex] 後端 #13 以 `016c6d36c6d58057bfa31d103944fc246f8e85cd` 合併為 `34c0800c1a0789edf579a15cf3a30413d0f0e9a4`。main 建置 456b4436-51a4-4441-8977-7f4ec6613ebc 通過，dgtwcsbot 部署 b3a8348c-f724-40cc-a4c2-729e69601e18，版本 #155 2714525b-583c-42ca-ae78-1679f58a0565，100% 流量。健康檢查 200，匿名案件與 Push 預覽請求均為 401。
- 2026-12-26 21:45 (UTC+7) [Codex] 前端 #10 以 `8c410f41a112468066d11906f7b6e4b24b825497` 合併為 `3261ac80c9ad2a4728bd2eae6d8edc58b24788db`。dgtwcsbot-admindashboard 正式 Pages 434ac58b-cf3a-402c-8ad1-75bd2ce6f88f 成功。已核對 app.js、index.html、styles.css、profit.js、_headers 的 Git 版本，以及正式網址靜態內容及安全標頭（首頁僅多 Cloudflare 自動加入的統計標籤）。
- D1 0010、0011 已驗證，無其他遷移或設定變更。Worker 與 Dashboard 功能已發布。客服填「處理結果」及「交接備註（給 AI）」後勾選「結案同時恢復 AI」，按「儲存並結案」。AI 動態生成，客服內部備註分開保存。模型可能轉述交接事實，勿填敏感內容。
- 未驗證真實 LINE Webhook 對話、Push 送達與模型實際措辭。未向客人發測試訊息。下一步由獲授權的測試帳號用非敏感案例確認結案、補寫及新問題，觀察「已帶入人工交接」標示。回復順序與版本見下方 21:42 紀錄。

### 2026-12-26 21:42 (UTC+7) [Codex] 結案交接與單客 LINE Push，店主已要求直接發布

- 後端 PR #13 `0e09663b77d4bc7b4f0f5aad738a829733a32386` 更新 worker.js、tests/cases.test.js、tests/helpers.js、新增 migrations/0011_case_ai_handoff.sql。前端 PR #10 `aa230141b96d40b9a9d7d1595b574748f914ec2a` 更新 app.js、index.html、styles.css。這次交接規格取代舊版僅提供案件狀態的說明。SYSTEM_PROMPT 及預設語氣未變。
- 客服先儲存處理結果及交接，再恢復 AI。最近結案的指定欄位提供給既有模型，排除舊對話與客服內部備註。有進行中案件優先。勿填敏感資料。無法自動取得 LINE App 人工回覆。另含老闆單客 Push 預覽與確認。
- 隔離測試 84/84、五種視窗寬度及無綁定 dry-run 通過。原入口在本機 Miniflare 有既有測試匯出相容問題，透過僅轉出預設處理器測試通過。分支建置 795cbb31-f886-482e-bb86-a39b8eb68edc 成功。未發送真實訊息。
- 2026-12-26 21:42 (UTC+7) [Codex] 正式 dgtwcsbot-db 已執行 migrations/0010_owner_line_push.sql，驗證確認紀錄表及三索引。
- 2026-12-26 21:42 (UTC+7) [Codex] 同庫已執行 migrations/0011_case_ai_handoff.sql，確認 cases 三個新增欄位。勿重跑。未回填舊案。
- 下一步依序發布後端與前端，核對正式版本。回滾基準 Pages 0c4d5cd8-1f15-4b41-a18c-1c99eaab0889、Worker 部署 e67bf5f6-0c21-4122-b042-b4b0772a39b7 版本 02943c60-b149-4dcc-aff6-dc7866e07c01。回滾保留新增欄位及紀錄。

### 2026-12-26 21:03 (UTC+7) [Codex] 結案後改由 AI 依案件狀態生成回覆，取代前版固定簡答

- [後端 Draft PR #13](https://github.com/OnlyUbermensch/DGTW-LINECSBOT-WORKERS/pull/13) `d8309d54251a24c477042fdf85c7289fa0fe0c86` 更新 `worker.js`、`tests/cases.test.js`、`MASTER_PLAN.md`。[前端 Draft PR #10](https://github.com/OnlyUbermensch/dgtwadmindashboard.io/pull/10) `5624576bec31d6986fc32e52341a6fe51795bcc9` 更新 `app.js`、`MASTER_PLAN.md`。兩邊另同步 `HANDOFF.md`。簽核以最新 PR head 為準。
- 進入 AI 流程時查 D1，進行中案件優先，已結案只傳狀態和判斷原則，不傳舊案筆記、編號及結案前對話。問候和道謝也使用模型，保留防誤開案。對話頁依該次回覆記錄標示已帶入結案狀態，可糾正。已儲存的單客及全店規則隨下次請求載入，不自動訓練。靜態 SYSTEM_PROMPT、預設語氣與 Push 發送邏輯未改。模型用量隨實際請求增加。
- PASS 隔離 Node 80/80，包含重開、結案、無案件、同一句道謝在糾正前後的模型輸入與回傳。Chrome 320/375/390/844/1440px 合成資料、Wrangler 無綁定 dry-run 通過。未呼叫真實 LINE 或模型，實際措辭、正式建置、手機實機未驗證。前版 Miniflare 直接載入限制仍待核對。
- 本次無新 migration、合併或部署，0010 仍只在隔離環境。上次交接正式 D1 0006、Worker 部署 `e67bf5f6-0c21-4122-b042-b4b0772a39b7`、Pages `0c4d5cd8-1f15-4b41-a18c-1c99eaab0889`，本次未連正式環境。下一步等店主確認動態案件資訊與兩個最新 head，核對 CI、回滾目標與遷移序號，另經核准後才發布 0010、Worker、Pages。

### 2026-12-26 19:51 (UTC+7) [Codex] 老闆單客 LINE Push 與結案後簡答，待店主預覽

- 分支 `feat/owner-line-push-and-case-closure`。後端 [Draft PR #13](https://github.com/OnlyUbermensch/DGTW-LINECSBOT-WORKERS/pull/13) 實作 `6ed5857d6235330ce4258422d87cded7ef4194ee`，變更 `worker.js`、`owner-line-push.js`、`migrations/0010_owner_line_push.sql`、`tests/cases.test.js`、`tests/owner-line-push.test.js`、`MASTER_PLAN.md`。前端 [Draft PR #10](https://github.com/OnlyUbermensch/dgtwadmindashboard.io/pull/10) 實作 `b7e2084bcad2985a7957431f2a25a0ef521f8f1d`，變更 `app.js`、`index.html`、`styles.css`、`MASTER_PLAN.md`。開 PR 後同步兩邊 `HANDOFF.md`，簽核以最新 head 為準。
- 僅老闆可對已有對話的單一客人預覽及確認傳訊。核對收件人、內容、LINE 與本站預估額度，D1 預留並防重送。結果不明先查證，不自動重送。人工發送不改 AI 模式。結案後不帶入舊對話或舊案筆記，簡單道謝直接簡答，遇新問題正常處理。靜態 SYSTEM_PROMPT 和預設語氣未改。
- PASS 隔離 Node 78/78、Chrome 320/390/844/1440px、375px 非老闆、可用高度 300px、Wrangler 無綁定 dry-run。Miniflare 直接載入 main 與本分支皆因既有 DEFAULT_PERSONA_TONE 具名匯出失敗，測試入口僅轉出預設處理器後 D1 測試通過。UNVERIFIED 正式建置、實機鍵盤及真實 LINE。額度可能受 LINE 更新延遲影響，受理不等於送達。
- 未合併、未發真實訊息。正式 D1 沿用 0006，0010 僅在隔離測試使用。無新部署 ID。上次正式紀錄見後端 #12、前端 #9，後端 main `7c8e2c610bb9aa8e59ba2725874a1ff19f17be9c`，Worker `02943c60-b149-4dcc-aff6-dc7866e07c01`，部署 `e67bf5f6-0c21-4122-b042-b4b0772a39b7`，前端 main `f7bd01b14b08b0ba8df765e4d76e81acd1fa6365`，Pages `0c4d5cd8-1f15-4b41-a18c-1c99eaab0889`。本次未連正式環境。
- 下一步等店主驗收並核准最新 head、正式 0010 與發布影響。核對必要檢查、建置、回滾版本及遷移序號，再按 0010、Worker、Pages 順序處理。勿順帶套用未批准的 0007–0009。回滾先 Pages 再 Worker，保留紀錄。先前 Passkey PR 後端 #11、前端 #7 仍獨立。

### 2026-12-26 16:15 (UTC+7) [Codex] Dashboard 對話糾正修正，待店主確認

- 前端 [Draft PR #8](https://github.com/OnlyUbermensch/dgtwadmindashboard.io/pull/8)，分支 `fix/dashboard-corrections`，基準 `c4ad15fb3063ac17b19304935d684558ba649a2d`，程式 `7da1cd8efd1b5a2b41dc6d3531455456679df499`。修改 `app.js`、`index.html`、`styles.css`。全店和單客傳送 `content`，單客帶 `line_user_id`，移除原始回覆。提醒單客文字覆蓋、收合原文、視窗縮放、表單內捲動與固定送出列。
- 後端以 `7c8e2c610bb9aa8e59ba2725874a1ff19f17be9c` 為基準，分支 `docs/dashboard-corrections` 僅同步 `HANDOFF.md`。後端 [Draft PR #12](https://github.com/OnlyUbermensch/DGTW-LINECSBOT-WORKERS/pull/12)，首次交接 `84b57c56094367a67fe4b895192e9c5370eab903`。兩邊 PR 各以最新 head 為準。
- PASS 隔離 Chrome 搭配本機 Worker 與記憶體資料庫。原版重現 400 Missing content，修正後全店與單客 200，兩位模擬客人下一次讀取範圍正確。320、390、844、1366px、可用高度 302px、403 保留草稿、取消覆蓋及 375px 僅對話權限介面均通過。未驗證實機鍵盤與線上服務。
- 未合併、無 D1 migration 或新部署 ID。沿用上次交接 Worker 版本 `02943c60-b149-4dcc-aff6-dc7866e07c01`、部署 `e67bf5f6-0c21-4122-b042-b4b0772a39b7`，Pages `ce815f38-badf-4ed8-8685-9fa4c79484e9`，本次未重新查核正式環境。
- 下一步請店主確認預覽與最新 head，再決定是否合併與發佈。分支可直接撤回。Push 需求、結案後對話行為及後端權限檢查另案，不包含在本次修正。

### 2026-12-26 00:33 (UTC+7) [Codex] 帳號管理權限獨立修正，待店主驗收預覽

- 後端 [Draft PR #8](https://github.com/OnlyUbermensch/DGTW-LINECSBOT-WORKERS/pull/8)，分支 `fix/owner-account-boundary`，從 `85c56183` 建立。實作 `dc48734efd7d854529ac7dc05c48189678c8e55c` 修改 `worker.js`、`tests/helpers.js`、`tests/owner-accounts.test.js`，限制老闆帳號操作並使受影響的舊登入失效。無新 migration。
- Phase 3 後端 #7 及前端 #4 交接前 head 分別為 `65c879f182531153ac7e13564734bcf2dc0582b8`、`1dd5157ec5f93aeb227bce63205b29768e22ac85`。本次只同步三個 Draft PR 的 `HANDOFF.md`。#8 未包含 #7 的功能或排程。以各 PR 最新 head 為簽核依據。
- PASS：#8 單獨 61/61，與 #7 在本機合併測試 69/69，兩次 Wrangler dry-run 和 7 條財務路由的角色轉換檢查均通過。另以 100 筆合成訂單重跑兩輪，未重複計入收款及成本。遠端 CI、真實商店授權與正式用量未驗證。
- 無遠端 0006、正式帳號變更或新正式部署 ID，最新正式版本仍見下方交接基準。預覽只用合成資料。下一步由店主直接驗收，不需其他 AI 審查。待店主明確同意三個 head、0006、排程和正式部署後才可上線。先檢查 CI、回滾目標與額度，再處理 #8、#7 與前端 #4。上線後保留 Profitario 進行七日對帳。

### 2026-12-25 23:44 (UTC+7) [Codex] GitHub 前端授權已恢復，兩個 Draft PR 已開放審查

- 先前 403 已解除。前端 [PR #4](https://github.com/OnlyUbermensch/dgtwadmindashboard.io/pull/4) 的 GitHub 實作 commit `cde7275cdbe0cdc9cf2b015699b6c6792c91d2b2`，基於 `a4d54990`。變更 `index.html`、`app.js`、`profit.js`、`styles.css`、`MASTER_PLAN.md`、`HANDOFF.md`。Git tree 與本機 `7f594c10` 完全相同，無需另套補丁。
- 後端 [PR #7](https://github.com/OnlyUbermensch/DGTW-LINECSBOT-WORKERS/pull/7) 實作 `abbdb674f5ce311e6ce59896feadcb1e4cdc77ce`，本次交接前 head `72fef74821bec3aba8eafbc9206a896e933c6366`。兩個 repo 的 `feat/phase3-profit-attribution` 都已包含 Phase 5 原生 Marketing 決策與正式基準補登。本次開 PR 後只追加兩份 `HANDOFF.md`，審查請以各 PR 最新 head SHA 為準。
- 已重驗前端語法、差異與後端 60/60 測試。遠端 D1 仍以已交接的 0005 為基準，未執行 0006 或手動部署，無新增正式 Worker 或 Pages 部署 ID。未啟動正式同步，未取消 Profitario。
- 下一步：核對雙方最新 head 及必要 CI，另案確認非老闆無法取得或修改老闆身分，驗證 Shopify 權限、免費額度與隔離預覽。正式 0006、排程、合併、部署須另經店主明確批准。

### 2026-12-25 23:39 (UTC+7) [Codex] 前端本機交付與後端 #7 文件同步

- 前端本機實作 `da7f5a2b537cf5653733427e3bc1a0a30fbc36bb`，六個檔案見下方。已在 `a4d54990` 乾淨索引驗證補丁，套用後 Git tree 完全一致。前端 PR 尚未建立。本筆僅更新雙方 HANDOFF.md，後端 PR #7 實作 `abbdb674`。
- 無遠端 migration 或新正式部署 ID。下一步為補齊前端 GitHub App 選取範圍，建立前端 Draft PR，回填兩邊交接並等待核准。

### 2026-12-25 23:38 (UTC+7) [Codex] 後端 Draft PR #7 已開，前端待授權

- 後端 `OnlyUbermensch/DGTW-LINECSBOT-WORKERS` PR #7，實作 commit `abbdb674f5ce311e6ce59896feadcb1e4cdc77ce`，變更清單見下方。此筆追加兩邊 HANDOFF.md。最新審查 SHA 以 PR head 為準。
- 前端 `OnlyUbermensch/dgtwadmindashboard.io` 基準 `a4d54990`，本機分支 `feat/phase3-profit-attribution`。GitHub App 只授權後端，前端寫入遭 403，尚無前端 PR。前端 MASTER_PLAN.md 與 HANDOFF.md 僅在本機更新。
- D1 0006 未遠端套用，無新正式 Worker 或 Pages 部署 ID。正式版本見下方。下一步由店主在 GitHub App 加入前端 repo，核對最新 main 後開前端 Draft PR，將兩邊的 PR 號與 SHA 寫回兩份 HANDOFF.md。不得合併或部署。

### 2026-12-25 23:36 (UTC+7) [Codex] Phase 3 實作與隔離驗證

- 基準為後端 `85c56183`、前端 `a4d54990`。兩邊分支 `feat/phase3-profit-attribution`，準備 Draft PR。下列正式基準維持不變。
- 本 repo 修改 index.html、app.js、styles.css、profit.js、MASTER_PLAN.md、HANDOFF.md。兩邊同步更新 Phase 5 原生 Marketing 決策，記錄下方正式上線歷史。
- 老闆限定訂單、規格成本、費率、費用、日週月報表、活動歸因及 CSV。最後造訪只歸屬一次，保留未歸因與待補。手續費無實際金額時依設定估算。商品訂單篩選以完整訂單為單位。
- `0006_profit_analytics.sql` 只在記憶體 SQLite 驗證，遠端未套用。無手動部署，沒有新正式部署 ID。未變更系統提示或現有客服資料。每小時排程在分支設定，首次由老闆手動啟動後才同步。初始抓近 60 日，每頁 10 筆，手動每輪最多 100 頁，未完可續傳。排程每次處理一頁。
- PASS：後端 60 項 node 測試，Wrangler dry-run，前端語法，本機 Chrome 合成資料測試（桌面 1440、手機 390、非老闆 360）。UNVERIFIED：正式資源、實際授權、線上流量、正式報表與原生個別活動連結。
- 下一步：審查兩邊最終 head 及 CI。另案驗證帳號管理的老闆權限，確認隔離、額度、費率與成本。待店主另行批准 0006、排程、合併及部署後，驗證同步與回滾，連續七日與 Profitario 對帳，差異 < 1% 再請示是否取消。Phase 5 尚未執行切換。

## 正式環境基準

下列部署、資料庫及清理狀態依店主交接補登。四筆合併 SHA 已經 GitHub 核對，部署時間與合併時間分開記錄。回滾前須重新確認可用版本。

### 2026-12-25 22:50–22:51 (UTC+7) [Grok Bot] 老闆專用「人設與語氣編輯區」正式上線

- D1 `dgtwcsbot-db`（`6e4e0205-b7af-4e34-a395-5adc7b91df98`）已套用 0001–0005，最新 `migrations/0005_persona_tone_versions.sql`，`persona_versions` 已有 v1 系統預設。
- 後端 PR #6 merge `85c56183`。Worker `dgtwcsbot` #124，版本 `3c228cfc-5501-4fcc-969c-d47ee1947443`，當時回滾目標 `eaaf1b37`。
- 前端 PR #3 merge `a4d54990`。Pages `dgtwcsbot-admindashboard` 部署 `f01cf373-3cd2-4f2d-a542-1bf5e9d5b05b`，當時回滾目標 `13ae6703`。
- 下一步為 Phase 3，編號改用 0006。

### 2026-12-25 18:11 (UTC+7) [Grok Bot] Phase 2A+2B 正式上線

- 後端 PR #5 merge `382095fc`，前端 PR #2 merge `cdc4aa43`，已清除 12 筆 `preview-%` 假商品。本次部署 ID 未提供，後續版本見上方。
- 下一步人設與語氣編輯區已於同日晚間完成。

## 維護提醒

保留 Phase 0–2 既有登入、單客指令、案件與人工介入、商品知識庫、店規、帳號、用量及老闆專用人設版本。客服僅 LINE，數位發貨仍由 EDP 處理。維持正式與預覽 API 路由隔離，預覽資源未確認隔離前不可做寫入測試。過往預覽驗收與歷史操作見本檔基準 commit，勿再次執行資料清理。
