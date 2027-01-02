# HANDOFF.md — DGTW Admin Dashboard

開工前請讀兩個 repo 根目錄的 AGENTS.md、MASTER_PLAN.md、HANDOFF.md、近期 commit 及 PR。GitHub main 為正式程式碼來源。合併 main 可能觸發正式部署，本文不構成授權。

## 目前進度

### 2027-01-02 10:42 (UTC+7) [Codex] 行銷移轉資料核對交接
- 文件 Draft #13 僅更新 HANDOFF.md，前端 main de0612c7dbd1ffe15c9a6e27d9c85664bd736396 不變。私有工具提交、合成測試及下一步由授權維護者查閱同時間後端交接。不將資料或實際統計寫入公開前端。
- 本機核對不授權寄送。等待確認資料範圍、同意及禁寄狀態。既有正式服務維持不變，無 D1 migration、正式設定、名單寫入、寄送、退訂或新 Worker／Pages 部署 ID。

### 2027-01-01 04:19 (UTC+7) [Codex] 店主指定 Judge.me 為唯一購後邀評系統
- Shopify 原生行銷只移轉歡迎信、瀏覽放棄及購物車提醒，共三條五封。原生 P1 草稿保留停用，不列入移轉或啟用清單。這是分工決策，尚未正式切換。
- 文件 Draft #13 MASTER_PLAN.md f0111f67a367076ed97f1decbb4c03cdc53abe9b 及本次 HANDOFF.md。前端 main de0612c7dbd1ffe15c9a6e27d9c85664bd736396 不變，未變更商店、寄送、退訂、執行 D1 migration 或部署，無新部署 ID。相關工具與測試見同時間私有交接。下一步核實單一寄送方、待寄及重複排除，待店主確認後另案切換。

### 2027-01-01 00:44 (UTC+7) [Codex] 原生行銷遷移準備與開發撤權
- 文件 Draft #13 的 MASTER_PLAN.md 提交 4b639831c7c83f4813f64a8de4691274b4489cfa，本次同步 HANDOFF.md。第 8.1 節補充店主本機資料界線及撤權驗收，優先處理 Avada。後端工具與驗收細節見同時間私有交接。前端 main de0612c7dbd1ffe15c9a6e27d9c85664bd736396 未變。
- Dashboard 維持唯讀。未遷移實際名單，未寫入商店、寄送、退訂或變更正式設定，無 D1 migration 或新 Worker／Pages 部署 ID。下一步待店主預覽，核清名單、觸發條件與排除後再另案申請切換。

### 2027-01-01 00:19 (UTC+7) [Codex] MASTER PLAN v2.1 · 功能逆向工程與 MVP
- 店主指定依已授權的功能與輸出獨立實作最小可用流程，親自預覽及批准後分階段上線。先確保隔離、資料正確、防止重複執行及可回退，後續依使用回報補測、修復及優化。P0 含 Profitario、Subi、Avada，P1 為 EDP 替代，P2 為看板整合及客服改善。Avada 已列入架構圖與四條原生行銷流程驗收。
- 2026-12-31 23:00 (UTC+7) [Codex] 前端文件草稿 #13 的 MASTER_PLAN.md 提交 1a4572476b923faac3aa40322a4e496a6f4ffd38，同步 HANDOFF.md。前端 main de0612c7dbd1ffe15c9a6e27d9c85664bd736396 不變。無程式、商店設定、D1 migration、Pages 或 Worker 部署變更，無新部署 ID。後端紀錄由授權維護者依同時間查閱私有交接。
- 下一步先驗證財務報表的資料涵蓋及唯讀權限，再核對訂閱與行銷活動績效入口。沿用停用草稿，未確認同意及禁寄狀態不寄送。上線、切換與退訂分開批准。

### 2026-12-31 21:21 (UTC+7) [Codex] Dashboard 相容性與預覽交接
- 文件草稿 #13。前端 main de0612c7dbd1ffe15c9a6e27d9c85664bd736396 不變，維持唯讀。未執行資料庫變更或 Pages 部署，無新部署 ID。相關預覽待店主確認。授權維護者請依同一時間查閱私有後端交接，核對後續整合版本。

### 2026-12-31 16:40 (UTC+7) [Codex] 前端相容性紀錄
- 本次只有交接文件更新，前端 main de0612c7dbd1ffe15c9a6e27d9c85664bd736396 無變更，未部署 Pages，無新增前端部署 ID。文件草稿 #13。後續由店主確認 LINE 對話體驗。授權維護者請依相同時間戳查閱私有後端交接紀錄。

### 2026-12-27 21:20 (UTC+7) [Codex] Phase 2D、2E · 後端 Draft #21（基於 #20）與前端 Draft #14

- 後端 #20 `02acbead95f7b87beebec8afb900a75d6bbcb3b0`；#21 `719dfc7fa00bc7645306d53b3bfaf625b81c882c` → `49bbe753f3c6ea7f701b7bf7fde1c722720a9c73`。worker.js、support-privacy.js、profit/{worker,api,shopify,shopify-ui,report-ui,sync}.js、profit/SHOPIFY_APP.md、profit/schema/0001_identity.sql（僅獨立空庫設計）、subscriptions/worker.js、security/preflight.mjs 及 tests/ 內的 cases、dashboard、helpers、isolation、product-kb、profit-app、profit、support-privacy 測試。分離三個服務，訂閱僅未連線狀態。調整空趨勢顯示。#20 為中間版本，請勿單獨上線。
- 前端 #14 `40c54745844ffbaf12285335b3918c036585dae2`，app.js、profit.js、styles.css。個人店主從 Dashboard 另開 Shopify 唯讀報表和既有訂閱 App。採獨立財務驗證，客服登入只用於客服。
- 本機合成測試 #20 102/102，#21 111/111，語法與三個入口無綁定打包通過。離線 Chrome 寬度 320、390、768、1440，模擬分頁、拒絕、撤權及空報表通過。核心提示未改。正式資料、登入及權限未試跑。
- 下一步為店主親自預覽，核准隔離切換及財務權限規範例外後再做實際資源與授權盤點、分庫及逐筆對帳、獨立測試環境驗收、舊版撤權、額度與回復演練。新版本不相容舊共用設定，禁止原地直接部署。#19 與資料匯入仍暫緩。

僅草稿。未執行正式 migration、改參數、擴權、傳送訊息或部署。正式版本沿用 Worker #181 ffc353d7-bc06-4818-9ddf-df785be21949（部署 dba6bf27-cc6c-461a-970f-0371294bced9）、Pages de4d8e7a-0fe5-4dfa-afeb-cef76e5f4bd3。先由店主預覽並明確核准指定版本，禁止自動合併。

### 2026-12-27 21:08 (UTC+7) [Codex] Phase 2C · 後端 Draft #20 `02acbead95f7b87beebec8afb900a75d6bbcb3b0`

店主已確認 MASTER PLAN v2 及 2C、2D、2E 開發，未批准上線。worker.js、support-privacy.js 及 tests/{helpers,dashboard.test,product-kb.test,support-privacy.test}.js 將個人訂單交由會員中心核實，停止未驗證綁定及自動通知。保留人工 Push，圖片引導改用文字或 LINE 人工。原核心提示逐字未改。合成測試 102/102，無綁定 dry-run 通過。下一步拆分服務、前端入口和 2E 驗收。後端 #19 仍暫緩。

僅草稿。未執行正式 migration、改參數、擴權、傳送訊息或部署。正式版本沿用 Worker #181 ffc353d7-bc06-4818-9ddf-df785be21949（部署 dba6bf27-cc6c-461a-970f-0371294bced9）、Pages de4d8e7a-0fe5-4dfa-afeb-cef76e5f4bd3。先由店主預覽並明確核准指定版本，禁止自動合併。

### 2026-12-27 20:51 (UTC+7) [Codex] 電商架構 v2 文件審閱，等待店主確認
- 既有文件 Draft 後端 #18（MASTER_PLAN.md 79f9fcefa1b17decfdd23c0439a0ca1e181cff7e）、前端 #13（MASTER_PLAN.md bb58a90d14ea51d8996b21c1a98fb641fd918b0f），同步更新兩邊 HANDOFF.md。Shopify 外掛唯讀核對訂閱 App、銷售方案、交易及訂閱關聯欄位。實際樣本與查核限制只記於私有後端。
- 沿用 Stripe Subscriptions，Dashboard 規劃店主唯讀訂閱入口，行銷採 Shopify 原生。客服本人驗證、財務及訂閱權限隔離優先。舊合約與計費、續扣建單、實際交付、帳戶授權仍待核對。
- 本次只更新文件，未開發、未合併、未調整權限或部署。D1 無新 migration，0012、0013 未執行。正式 Worker #181 ffc353d7-bc06-4818-9ddf-df785be21949，部署 dba6bf27-cc6c-461a-970f-0371294bced9。Pages de4d8e7a-0fe5-4dfa-afeb-cef76e5f4bd3。
- 下一步先等店主確認架構後再分案開發。#19（9261e251）保留草稿，暫緩原版部署、歷史擴權、正式 Stripe 連線與 Muse 匯入。每次上線前須由店主親自預覽並另准指定版本。

### 2026-12-27 20:14 (UTC+7) [Codex] 店主 App 匯入核對與歷史權限檢查
- 後端 Draft #19 程式 806a5b0e5b528fea48688422a2de8e82f6669e68，更新 migrations/0013_profit_import.sql、profit/{api,import,queries,report,shopify-ui,sync}.js、tests/profit{,-app}.test.js。識別讀單 App 與已授權範圍。加入核對碼預檢、預覽、匯入後本機逐欄比對、日分攤及費用試算。金流規則缺生效日，不回填。保留原設定供核對，不變更時區或稅務。前端唯讀不變。交接同步後端 #18、#19 及前端 #13。
- 105 項隔離測試、GraphQL 2026-04、Wrangler dry-run、三種寬度及本機試匯通過。0012、0013 尚未正式執行，未寫入或部署。正式 Worker #181 ffc353d7-bc06-4818-9ddf-df785be21949 部署 dba6bf27-cc6c-461a-970f-0371294bced9，Pages de4d8e7a-0fe5-4dfa-afeb-cef76e5f4bd3。
- 下一步等店主本人預覽與明確核准。核對讀單 App 的 read_orders 及 read_all_orders、正式 Stripe 唯讀驗收和兩邊日期口徑。經獨立核准後才可登記本機檔案核對碼及交接 DGTW Muse 執行一次性匯入。不得重做取數、改動原檔、公開原始明細或憑證。

### 2026-12-27 20:04 (UTC+7) [Codex] 歷史訂單與本機試匯預覽
- 後端 Draft #19 程式 207ce6a12b84adb45b6005546f1b882db9785d1d，前版 636a254dd587d3d350c748db95f1853c062e76bb。profit/{api,common,import,shopify-ui,sync}.js、tests/profit{,-app}.test.js 與 migrations/0013_profit_import.sql 增加店主限定一次性檔案核對、原始支出與金流保留及自始成本補缺。歷史補抓與增量游標分離。前端 Dashboard 維持唯讀，後端 #18 與前端 #13 同步 HANDOFF.md。
- 本機測試 102 項通過，隔離試匯及手機、桌面驗證完成。0012、0013 未套用，未匯入正式資料，未連接正式 Stripe。無新正式部署。Worker #181 ffc353d7-bc06-4818-9ddf-df785be21949 部署 dba6bf27-cc6c-461a-970f-0371294bced9，Pages de4d8e7a-0fe5-4dfa-afeb-cef76e5f4bd3。
- 下一步等店主親自預覽並明確核准才合併或部署。確認訂單串接歷史讀取權限、Stripe 唯讀連線與實際對帳。資料遷移等店主另行指示交給 DGTW Muse，支出週期與通道費率尚未自動計入損益，其他設定另待核對。禁止將原始檔或憑證加入 Git。

### 2026-12-27 17:33 (UTC+7) [Codex] 只限預覽，所有新版均須店主本人預覽及核准才可部署
- 後端 Draft #19 636a254dd587d3d350c748db95f1853c062e76bb，以 #17 e917c628 為基線。修改 worker.js 排程一個參數、profit/{api,queries,shopify-ui,shopify,stripe,sync}.js、tests/profit*.test.js，新增 migrations/0012_profit_history_stripe.sql 草稿。SYSTEM_PROMPT 未變。前端維持 #12 de0612c7 唯讀。兩邊交接記於 #18、#13 與後端 #19。
- 首次只取 60 天，之後僅追蹤異動。草稿新增店主指定起訖日、分頁續傳、獨立進度、跨年與重試、Stripe 唯讀核對。測試 101 項、2026-04 GraphQL schema、dry-run、三個畫面尺寸通過。正式訂單權限、Stripe 及財務數據未改。未執行 0012 或正式部署。仍為 Worker #181 ffc353d7-bc06-4818-9ddf-df785be21949，部署 dba6bf27-cc6c-461a-970f-0371294bced9，Pages de4d8e7a-0fe5-4dfa-afeb-cef76e5f4bd3。
- 下一步以 DGTW Muse 逐筆核對 Profitario，缺少期間、對應或條件不臆填。勿將真實資料寫入 Git。核實歷史授權與限制金鑰前不得宣稱實際串接，未經預覽核准不部署。

### 2026-12-27 07:15 (UTC+7) [Codex] 發布後交接草稿
- 本次只改兩個 HANDOFF.md，後端 #18 f73a6f83f5595100c2437a427b074c17ba82e0a4、前端 #13 9ae63106a43ea38ba0e4e1d0e8b43d13acfbf92a。未另部署、無 migration。正式版本仍是後端 #17 e917c628，Worker #181 部署 dba6bf27-cc6c-461a-970f-0371294bced9，以及前端 #12 de0612c7，Pages 部署 de4d8e7a-0fe5-4dfa-afeb-cef76e5f4bd3。
- 正式 https://dgtwcsbot-admindashboard.pages.dev 可開啟登入頁。此瀏覽器未登入該站，正式登入後報表畫面未實測。既有 GitHub Pages 分頁未變更。下一步使用正式 Pages 網址核對登入後圖表及下一輪同步，再依專案規則合併兩份交接紀錄。

### 2026-12-27 07:12 (UTC+7) [Codex] Phase 3.5 正式切換完成
- 07:11 (UTC+7) [Codex] 後端 #17 核准 head 3bbe9ff2603c795c77726db8d6187751f70adf26，合併 e917c628a4f3570167288a9c440f1ae2cc1effb6。profit/api.js、profit/shopify.js、tests/profit-app.test.js、tests/profit.test.js、HANDOFF.md。dgtwcsbot #181 版本 ffc353d7-bc06-4818-9ddf-df785be21949，部署 dba6bf27-cc6c-461a-970f-0371294bced9，100%，四項加密設定保留。移除配對提示，Dashboard 老闆僅能讀取 overview、sync-status。
- 07:12 (UTC+7) [Codex] 前端 #12 核准 head 6ead3321ab768b34fef4abf53e1e57dbfefe07a0，合併 de0612c7dbd1ffe15c9a6e27d9c85664bd736396。app.js、profit.js、styles.css、HANDOFF.md。正式 dgtwcsbot-admindashboard 部署 de4d8e7a-0fe5-4dfa-afeb-cef76e5f4bd3，成功。報表與篩選保留，成本、費率、廣告支出、手動同步與 CSV 由 Shopify 店主操作。無 D1 migration、排程或 SYSTEM_PROMPT 變更。
- PASS：98 項隔離測試、dry-run、模擬 Chrome 320/390/1440 px。正式五個公開檔案比對通過，根路徑及 App 200，匿名 Dashboard 報表 401、App 成本 403。正式 #181 已確認 Shopify 店主可讀規格成本與同步狀態。CSV 下載於 #177 驗收。正式未寫入測試財務資料、未手動觸發同步、未發送 LINE 測試。
- 下一步核對後續排程與實際對帳結果。必要時配對回退 Worker #177 b07d19ba-71a2-483d-8832-913591388abe 與 Pages c5722a17-c7dc-46a7-aecb-772ba3b09484。未變更外部訂閱。

### 2026-12-27 07:09 (UTC+7) [Codex] Shopify 已驗收，唯讀切換待核准
- 07:02 (UTC+7) [Codex] 店主核准後端 #16 ce544802，合併 10aebed317bb556ddca16d9b73e3dc9bcdacd217（profit/shopify.js、tests/profit-app.test.js、HANDOFF.md）。正式 Worker #176 e23277a2-e8ea-4e61-b756-c330476c61aa，部署 d0549329-1450-4791-aacd-3124c618cd59，100%。修正轉址相容性後 Shopify 線上店主驗證通過。
- 07:04 (UTC+7) [Codex] 新增正式加密店主對應，四項已齊。dgtwcsbot #177 b07d19ba-71a2-483d-8832-913591388abe，部署 b89dc14c-651c-43aa-a393-c93cefa44255，100%。Pages c5722a17-c7dc-46a7-aecb-772ba3b09484 未變，無 migration。
- 07:07 (UTC+7) [Codex] 正式 Shopify 內嵌頁驗收 PASS。規格成本、金流費率、廣告與支出、同步狀態皆可載入。Chrome 下載趨勢 CSV（2029-12-01 至 2029-12-27，2.6 KB）。未在正式環境測試財務寫入或手動同步，未發送 LINE 訊息。隔離測試 98 項、Wrangler dry-run、320/390/1440 px 模擬介面 PASS。
- 後端 Draft #17 f5b97b9a6076588ec87b8de5e621acb66200231a（profit/api.js、profit/shopify.js、tests/profit-app.test.js、tests/profit.test.js）移除配對提示並限制 Dashboard 只讀。前端 Draft #12 c1a63c9b66ffe1462e65ec2f926009056932f794（app.js、profit.js、styles.css）移除操作，保留報表。兩邊已同步 HANDOFF.md。下一步核對兩個 head，待店主批准後先發布 #17，再部署 #12 並驗證，必要時回到上列 #177 和 Pages。

### 2026-12-27 06:58 (UTC+7) [Codex] Shopify 店主驗證進度與後端 #16
- 06:52 (UTC+7) [Codex] #15 main 63da64fd，同一提交的 #172 程式、執行環境、綁定皆與 #171 一致。為完成加密設定對齊版本 848ec12c-27dc-41b5-b677-48fb39113831，部署 5c522973-82df-40c5-aa01-edfbeb1a9580。
- 06:55 (UTC+7) [Codex] 正式環境新增兩項 App 加密設定。#173 版本 9cc99691-248b-480d-8d83-2540299e4140，部署 85de3f03-90b0-4ec1-b6ab-13efa7623ba9，100%。店主對應尚待確認。Pages c5722a17-c7dc-46a7-aecb-772ba3b09484，前端 #12 bfde4830 保留草稿，無 D1 異動。
- 內嵌頁驗證失敗，本機 workerd 重現 redirect 模式不相容。後端 #16 17079e703ca96587328419f612deaacf67cf7026（profit/shopify.js、tests/profit-app.test.js）改手動拒絕轉址，98 項測試及 dry-run 通過。下一步部署修正、完成店主綁定及 CSV 驗收，通過前保留 Dashboard 設定。

### 2026-12-27 06:42 (UTC+7) [Codex] Phase 3.5 入口已發布，待店主本人驗證
- 06:37 (UTC+7) [Codex] 後端 #15（50a23367）合併 63da64fd75d564b5a7a32e41013d7c2bde149c43，worker.js 僅新增 6 行、profit/ 與測試隨版。正式 dgtwcsbot #170 版本 af7e7f35-4d3d-4b1e-9ff1-43ff7d76994a，部署 7590905d-9b0d-4cee-8e86-c0a19620663c。未變更 SYSTEM_PROMPT。
- 06:37 (UTC+7) [Codex] 僅將唯一啟用中的個人 owner 對應設為正式加密設定，版本 e9e267f2-bb49-4c8c-913d-d747047e842b，部署 5b6f9c7b-19c5-4e33-9e79-cde18f80e2ae，100%。未修改帳號，無遷移。前端 #12（8d22bea68d3255604de6b651a0100a1ba679d702）仍為草稿，Pages c5722a17-c7dc-46a7-aecb-772ba3b09484 保留原操作。
- Shopify 已安裝，複製驗證資料時觸發 Shopify Passkey。其餘三項設定尚未提交，入口暫不提供資料。下一步由店主完成本人驗證後，在指定 Worker 正式加密欄位完成 App 設定及已驗證店主對應，驗收內嵌頁與 CSV。通過後才在 feat/profit-dashboard-readonly 完成後端切換並發布前端 #12。

### 2026-12-27 06:35 (UTC+7) [Codex] Phase 3.5 分段啟用 Shopify App
- 已依授權在指定商店安裝 DGTW Profit Analytics。後端 #15 改為先啟用入口，提交 39a68fccebcbfa224fbf2c8d7b7e365c5b62906a，修改 worker.js、profit/api.js、profit/shopify.js、tests/profit*.test.js。對照 main，worker.js 僅新增 import 與路由，SYSTEM_PROMPT 未變。隔離測試通過 97 項。
- 前端 #12 2a6bd08846f48c5f113d5b6607307d5e631fb9e2 保持草稿。正式 Worker 版本 b2eb3835-8938-47e0-b490-6e2711d9252d，部署 2f8de734-f301-4a3b-a09b-ae237b914d89。Pages c5722a17-c7dc-46a7-aecb-772ba3b09484，無 D1 migration。先前設定寫入因版本不符被拒，未生效。
- 下一步先合併 #15、完成正式加密設定與店主身分驗收，保留 Dashboard 原操作。驗收後另開後端唯讀 PR，移除初始綁定提示，最後發布 #12。

### 2026-12-27 00:07 (UTC+7) [Codex] 店主授權分段發布，正式版保留原功能

- 已核對啟用中的老闆個人帳號。正式 Worker 仍為 #161，部署 2f8de734-f301-4a3b-a09b-ae237b914d89。Pages 仍為 c5722a17-c7dc-46a7-aecb-772ba3b09484。未執行 D1 遷移。Cloudflare 回報 10215，帳號對應尚未套用。
- 後端 #15 `0846a00b6dc58c081fb0239f40e427d313d42979` 與前端 #12 `84273403f31f894c3a513a8d4d7b15260b8d3568` 的原有功能分支尚未上線。隔離分段版保留原 Dashboard 操作，新增 App 入口與店主核對，worker.js 僅新增匯入及路由，profit/api.js、profit/shopify.js、tests/profit*.test.js 已於本機驗證。97/97 及無綁定 dry-run 通過。
- 自動審核暫擋上傳完整 worker.js，分段版尚未提交，SYSTEM_PROMPT 零差異。下一步取得確認並完成分段發布，設定加密欄位，驗收後才關閉舊設定。勿直接部署此版草稿。

### 2026-12-26 23:52 (UTC+7) [Codex] Shopify 安裝完成，尚未切換

- 店主要求安裝並在驗收後才正式切換。已在目標商店建立及安裝 DGTW Profit Analytics，版本 dgtw-profit-analytics-1 (1312879837185) Active。App 路徑 /shopify/profit，Shopify 管理安裝，無額外商品或訂單寫入授權。安裝後商店導覽已顯示 App，內嵌頁暫為舊版 Worker 的 OK，未通過驗收。
- 後端 #15 `e5e03e18175b44551762bddde9974d93436c7f1c`、前端 #12 `7f66dce48fc074cfa16090d4e91762218a608b41` 仍為草稿，本步只同步兩邊 HANDOFF.md。正式後端 `d6dfcf3bd4507975832604c55cf299f2157ae375` 部署 2f8de734-f301-4a3b-a09b-ae237b914d89，Pages `7d1d26f5083eab1a6c76bad03e0c313e5b65eced` 部署 c5722a17-c7dc-46a7-aecb-772ba3b09484。無新 D1 遷移。
- 下一步完成老闆個人帳號及 App 環境設定，驗證店主登入和操作後再切換。不得提前移除原有 Dashboard 設定入口。

### 2026-12-26 23:32 (UTC+7) [Codex] Phase 3.5｜Profit Analytics 草稿，請勿自動部署

- [後端 Draft PR #15](https://github.com/OnlyUbermensch/DGTW-LINECSBOT-WORKERS/pull/15) `f602d2cf2626c580837ebb36ea771aa455e2be6a` 更新 worker.js、profit/api.js、profit/shopify.js、profit/shopify-ui.js、profit/SHOPIFY_APP.md、tests/profit.test.js、tests/profit-app.test.js。
- [前端 Draft PR #12](https://github.com/OnlyUbermensch/dgtwadmindashboard.io/pull/12) `07abe1347009af47d2ff70044713eb32e520c56e` 更新 app.js、profit.js、styles.css。
- 兩邊 HANDOFF.md 已同步，Passkey 上線交接提交 `7111ffce111b83bc86bd245d89818733a46f0712` 及 `2b36c3f987ea5400a62043414ca905255e18918f`。正式 Worker #161 部署 2f8de734-f301-4a3b-a09b-ae237b914d89，Pages c5722a17-c7dc-46a7-aecb-772ba3b09484，最新套用 0009，已保留 0010、0011。
- 後端以 Shopify App Bridge 及線上交換確認當前商店老闆，再核對已連結的 D1 個人帳號仍啟用且角色為 owner。成本、費率、廣告與支出、手動同步及 CSV 僅限 App。Dashboard 只讀總覽及同步狀態，含主權杖在內均無法使用設定或寫入路徑。保留每小時排程及成本快照。
- 前端保留日期、日週月、商品、訂單、金流及行銷歸因查詢，加入排行圖。客服功能不受影響。SYSTEM_PROMPT 沒有異動。
- 隔離測試 97/97、無綁定 dry-run、320 / 390 / 1440 像素模擬 Dashboard 與 Shopify 嵌入頁操作通過。未測實際安裝、真人帳號交換、實機下載與真實同步。
- 尚未切換正式環境，無新遷移、商店操作或設定變更。下一步先核准及完成獨立環境安裝、店主對應及驗收，確認設定能接手再核准發布。不可單獨合併，否則原本設定入口會中斷。正式版本與回滾基準見下方 Passkey 發布紀錄。

### 2026-12-26 23:25 (UTC+7) [Codex] 老闆個人帳號 Passkey 正式發布

- 2026-12-26 23:24 (UTC+7) [Codex] 後端 #11 `070b6618a78f5d742870d75485d167240dfa663f` 合併為 `d6dfcf3bd4507975832604c55cf299f2157ae375`，main 建置 ac3f40b7-79f9-40f7-9fce-283ad81b328c 成功，Worker dgtwcsbot 部署 2f8de734-f301-4a3b-a09b-ae237b914d89，版本 #161 b2eb3835-8938-47e0-b490-6e2711d9252d，100% 流量。首頁 200，匿名讀取密鑰清單、案件和 Push 預覽皆 401。
- 2026-12-26 23:25 (UTC+7) [Codex] 前端 #7 `0f60d725308878fdd335d335cfe3da3e6372b1b4` 合併為 `7d1d26f5083eab1a6c76bad03e0c313e5b65eced`，dgtwcsbot-admindashboard 正式 Pages c5722a17-c7dc-46a7-aecb-772ba3b09484 成功。核對正式 HTML、JS、CSS 與安全標頭。D1 0009 已完成，勿重跑。
- 下一步由本人使用啟用中的老闆個人帳號，於「個人安全」綁定裝置，確認實機登入。保留密碼與主權杖，不代設帳號。上線前版本及回復順序參閱下方紀錄。此後的 Profit Analytics 草稿不在正式版。

### 2026-12-26 23:22 (UTC+7) [Codex] 老闆個人帳號 Passkey 發布準備與正式 0009

- 店主指示上線。後端 #11 `0b4139240068c7332fde76cdbfcbe9e81ee15a65` 整合 worker.js、passkeys.js、package.json、package-lock.json、tests/passkeys.test.js 及 migrations/0009_admin_passkeys.sql。前端 #7 `dd296bcca1d593c8332c3679d33fcc93bf38c85b` 整合 app.js、index.html、passkeys.js、styles.css。保留後端 #13、前端 #10 的 LINE Push 與結案交接，兩邊 HANDOFF.md 補齊前次紀錄。
- 正式 dgtwcsbot-db 僅套用 0009，驗證兩表、四索引、兩個清理觸發器與登入關聯欄位。未改帳號與既有登入方式。個人老闆帳號啟用後才能在「個人安全」註冊，主權杖不能綁定。未驗證真實裝置。
- Node 92/92、無綁定 dry-run、隔離 workerd 與 Chrome 虛擬驗證器 320 / 390 / 1440 通過。分支建置 29bcecb3-b355-4c0c-b6b2-af6f87c39e64 成功。下一步核對最新建置再依序發布 Worker、Pages。回滾基準 Pages 434ac58b-cf3a-402c-8ad1-75bd2ce6f88f，Worker 部署 b3a8348c-f724-40cc-a4c2-729e69601e18、版本 2714525b-583c-42ca-ae78-1679f58a0565，保留 D1 結構。Profit Analytics 僅核准開草稿，未包含於此次發布。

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
