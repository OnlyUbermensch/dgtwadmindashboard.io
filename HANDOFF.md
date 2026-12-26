# HANDOFF.md — DGTW Admin Dashboard

開工前請讀兩個 repo 根目錄的 AGENTS.md、MASTER_PLAN.md、HANDOFF.md、近期 commit 及 PR。GitHub main 為正式程式碼來源。合併 main 可能觸發正式部署，本文不構成授權。

## 目前進度

### 2026-12-26 16:01 (UTC+7) [Codex] 老闆個人帳號 Passkey 預覽待驗收

- [後端 Draft PR #11](https://github.com/OnlyUbermensch/DGTW-LINECSBOT-WORKERS/pull/11) 實作 63e467a8cc9490e7e8187054de7a08dec1b52db7、[前端 Draft PR #7](https://github.com/OnlyUbermensch/dgtwadmindashboard.io/pull/7) 實作 75b30889226b6935dfdf606eaaa6feb8556c53ae。開 PR 後同步兩份 HANDOFF.md。最終 SHA 以 PR head 為準。
- 正式 D1 為 0006，0009 僅驗證於隔離環境。上次正式 Worker 部署 e67bf5f6-0c21-4122-b042-b4b0772a39b7，Pages ce815f38-badf-4ed8-8685-9fa4c79484e9。本次無正式帳號或部署異動。
- 待店主確認預覽、兩個 head 與正式異動。上線前重驗 Cloudflare 建置、可用的老闆復原途徑和回滾點。核准後依序安排 0009、Worker、Pages、個人帳號綁定及真機驗收。

### 2026-12-26 15:58 (UTC+7) [Codex] 老闆個人帳號 Passkey 隔離開發

- 店主核准開發與兩個 Draft PR。基準後端 7c8e2c610bb9aa8e59ba2725874a1ff19f17be9c、前端 c4ad15fb3063ac17b19304935d684558ba649a2d。分支 feat/owner-passkeys。本 repo 修改 app.js、index.html、styles.css、passkeys.js、HANDOFF.md。0009_admin_passkeys.sql 僅於本機隔離 D1 套用。
- 僅啟用中的個人 owner 可綁定或使用。註冊及撤銷須確認本人密碼。降權、停用或變更密碼會清除密鑰，移除密鑰會登出使用該密鑰的工作階段。保留帳密及主權杖復原路徑。
- 本機 77/77 測試、Wrangler dry-run、npm audit、Chrome 虛擬驗證器 320/390/1440 通過。workerd 直接載入時拒絕既有測試匯出，本機用僅轉出 default 的測試入口，已跑完整 Chrome 與隔離 D1 流程。真機、遠端建置與正式登入待驗。
- 本次無正式部署。上次正式 Worker 部署 e67bf5f6-0c21-4122-b042-b4b0772a39b7、Pages ce815f38-badf-4ed8-8685-9fa4c79484e9。下一步店主驗收兩端預覽與核准最終 SHA，之後再處理正式 0009 和部署。需先有個人 owner 帳號。

### 2026-12-26 01:53 (UTC+7) [Codex] 兩邊正式部署交接 Draft PR 已開

- 後端 #10 274339fc7f98d24d592da28ed290dae7393cf0c8、前端 #6 d4328b13104c73fb82cb8cf8c3b99c358709ea6f 只改 HANDOFF.md。#8、#7、#4 已合併，D1 0006 完成。正式 Worker e67bf5f6-0c21-4122-b042-b4b0772a39b7，Pages ce815f38-badf-4ed8-8685-9fa4c79484e9。後續請以這兩份交接分支最新紀錄為準，老闆首次手動同步後驗證排程與七日對帳。

### 2026-12-26 01:52 (UTC+7) [Codex] Phase 3 正式 Pages 部署成功

- 前端 #4 c4ad15fb3063ac17b19304935d684558ba649a2d，Pages ce815f38-badf-4ed8-8685-9fa4c79484e9 正式成功，回滾基準 f01cf373-3cd2-4f2d-a542-1bf5e9d5b05b。app.js、profit.js、styles.css 線上逐位元相符，index.html 扣除 Pages 自動加入的分析標記後相符。前後端程式以各自 main 為準。
- 後端 #7 7c8e2c610bb9aa8e59ba2725874a1ff19f17be9c，部署 e67bf5f6-0c21-4122-b042-b4b0772a39b7，#138 流量 100%，0006 已套用。正式 profit_sync_state 為 enabled=0、processed=0。下一步老闆登入「數據與毛利分析」按「立即同步」，若顯示「繼續同步」則續傳至完整同步。補成本、費率及支出，與 Profitario 對帳七日，差異 <1% 後再請示。正式 Shopify 首輪與真人客服驗證待辦。

### 2026-12-26 01:48 (UTC+7) [Codex] 後端 #7 正式部署及前端 #4 合併

- 後端 #7 7c8e2c610bb9aa8e59ba2725874a1ff19f17be9c 的 worker.js、profit/*、wrangler.jsonc 與 0006 已上線。Worker #138 02943c60-b149-4dcc-aff6-dc7866e07c01，部署 e67bf5f6-0c21-4122-b042-b4b0772a39b7，100%，先前 #134。每小時整點排程已存在，首次由老闆手動同步。匿名報表請求 401。整合 69/69，遠端 GitHub 無列出檢查。
- 前端 #4 c4ad15fb3063ac17b19304935d684558ba649a2d 合併，index.html、app.js、profit.js、styles.css 與 _headers 已比對。Pages 基準 f01cf373-3cd2-4f2d-a542-1bf5e9d5b05b，下一步檢查與部署正式 Pages，確認老闆登入後啟動同步。

### 2026-12-26 01:46 (UTC+7) [Codex] 正式 D1 0006 完成

- 後端 #7 3bf3430b899d7bfcc55d5d22c541d70367978b6b 的 migrations/0006_profit_analytics.sql 已透過連接器套用至 dgtwcsbot-db，19 條成功，複查 9 表 9 索引與初始狀態 enabled=0。正式 Worker 部署 64982eba-54b4-4183-b306-86bca17c28bc，Pages f01cf373-3cd2-4f2d-a542-1bf5e9d5b05b。下一步合併 #7、驗證正式版本與排程，再處理前端 #4。

### 2026-12-26 00:54 (UTC+7) [Codex] 後端 #8 正式部署完成，0006 寫入遭拒

- 後端 #8 ee87d02d4ada4d7cc4afb47e2571ec30c09bb106 於 00:53:26 (UTC+7) 部署 dgtwcsbot #134 bad4c79e-f4a6-47f9-8297-6ba65d884e9b，部署 ID 64982eba-54b4-4183-b306-86bca17c28bc，100% 流量。先前版本 #124。Pages 仍 f01cf373-3cd2-4f2d-a542-1bf5e9d5b05b。
- #7 3bf3430b 的 migrations/0006_profit_analytics.sql 透過 Cloudflare 連接器執行遭拒（7500），複查正式 D1 無新增目標物件。尚未合併 #7 與前端 #4。下一步確認授權的執行方式，重新檢查 schema 後再執行，未完成前勿上線分析功能。

### 2026-12-26 00:53 (UTC+7) [Codex] 正式上線核准與帳號權限修正 #8 合併

- 店主已核准 #8 141b56bde60038b66322d77e3d1f29687bfe6386、#7 3bf3430b899d7bfcc55d5d22c541d70367978b6b、前端 #4 d420756541c73e9cef04d649cd241d4e32d55cd7，含 0006、每小時同步、合併與正式部署。三案轉 Ready。#8 worker.js 與測試已合併 ee87d02d4ada4d7cc4afb47e2571ec30c09bb106。
- 上線前 Worker #124 3c228cfc-5501-4fcc-969c-d47ee1947443，部署 51fe2e7f-5a30-455f-861c-d8bbb297bd64，100%。Pages f01cf373-3cd2-4f2d-a542-1bf5e9d5b05b 成功。D1 未見 0006 物件。GitHub 未列 CI 狀態，Cloudflare 分支版本 #129、#130 已上傳。下一步核對正式 Worker、套用 0006，之後 #7、#4。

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
