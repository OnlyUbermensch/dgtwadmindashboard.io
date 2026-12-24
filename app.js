(() => {
  const SESSION_KEY = "dgtwcsbot_admin_session";
  const API_OVERRIDE_KEY = "dgtwcsbot_admin_api_base";
  const UPDATED_BY_KEY = "dgtwcsbot_kb_updated_by";
  const PROD_HOST = "dgtwcsbot-admindashboard.pages.dev";
  const PROD_API = "https://dgtwcsbot.definitegenuinetw.workers.dev";
  const STAGING_API = "https://dgtwcsbot-staging.definitegenuinetw.workers.dev";
  const TONE_TAGS = [
    "更正式禮貌",
    "更簡短直接",
    "安撫客訴語氣",
    "主動推促銷方案",
    "技術步驟詳細",
    "強調老客優惠",
  ];
  const LICENSE_PRESETS = ["單機版", "移機版", "綁定帳號版", "Office 365 訂閱", "其他"];
  const DEADLINE_PRESETS = ["發貨後 24 小時內綁定", "發貨後 7 天內啟用", "無啟動期限"];
  const LIST_REFRESH_MS = 15000;
  const CHAT_REFRESH_MS = 10000;
  const SEARCH_DEBOUNCE_MS = 300;

  const state = {
    apiBase: "",
    token: "",
    adminName: "管理員",
    users: [],
    cases: [],
    lookupCases: [],
    caseCounts: { open: 0, in_progress: 0, resolved: 0 },
    leftMode: "cases",
    caseStatusFilter: "all",
    caseSearchQuery: "",
    selectedCaseId: "",
    selectedCase: null,
    selectedUserId: "",
    selectedUser: null,
    messages: [],
    tags: [],
    instructionText: "",
    instructionUpdatedAt: "",
    hasInstruction: false,
    searchQuery: "",
    listTimer: 0,
    chatTimer: 0,
    searchTimer: 0,
    caseSearchTimer: 0,
    toastTimer: 0,
    loadingUsers: false,
    loadingCases: false,
    casesReloadQueued: false,
    loadingChat: false,
    currentView: "inbox",
    products: [],
    lookupProducts: [],
    productCounts: { total: 0, verified: 0, pending: 0 },
    productStatusFilter: "all",
    productSearchQuery: "",
    selectedVariantId: "",
    selectedProduct: null,
    productSearchTimer: 0,
    loadingProducts: false,
    productsReloadQueued: false,
    syncingProducts: false,
    savingProduct: false,
    kbMobileEditing: false,
    editorVariantId: "",
  };

  const els = {
    loginView: document.getElementById("loginView"),
    appView: document.getElementById("appView"),
    loginForm: document.getElementById("loginForm"),
    loginPassword: document.getElementById("loginPassword"),
    loginError: document.getElementById("loginError"),
    loginSubmit: document.getElementById("loginSubmit"),
    apiBaseInput: document.getElementById("apiBaseInput"),
    apiBaseApply: document.getElementById("apiBaseApply"),
    adminName: document.getElementById("adminName"),
    refreshBtn: document.getElementById("refreshBtn"),
    logoutBtn: document.getElementById("logoutBtn"),
    leftTabCases: document.getElementById("leftTabCases"),
    leftTabUsers: document.getElementById("leftTabUsers"),
    caseOpenBadge: document.getElementById("caseOpenBadge"),
    casesPane: document.getElementById("casesPane"),
    usersPane: document.getElementById("usersPane"),
    caseStatusFilters: document.getElementById("caseStatusFilters"),
    caseSearch: document.getElementById("caseSearch"),
    caseCount: document.getElementById("caseCount"),
    caseList: document.getElementById("caseList"),
    userSearch: document.getElementById("userSearch"),
    userCount: document.getElementById("userCount"),
    userList: document.getElementById("userList"),
    chatEmpty: document.getElementById("chatEmpty"),
    chatActive: document.getElementById("chatActive"),
    chatDisplayName: document.getElementById("chatDisplayName"),
    chatEmail: document.getElementById("chatEmail"),
    chatBadges: document.getElementById("chatBadges"),
    createCaseBtn: document.getElementById("createCaseBtn"),
    takeoverBtn: document.getElementById("takeoverBtn"),
    messageFeed: document.getElementById("messageFeed"),
    caseFollowup: document.getElementById("caseFollowup"),
    activeCaseId: document.getElementById("activeCaseId"),
    copyCaseIdBtn: document.getElementById("copyCaseIdBtn"),
    activeCaseBadges: document.getElementById("activeCaseBadges"),
    activeCaseSummary: document.getElementById("activeCaseSummary"),
    caseNotes: document.getElementById("caseNotes"),
    saveCaseNotesBtn: document.getElementById("saveCaseNotesBtn"),
    caseStatusActions: document.getElementById("caseStatusActions"),
    releaseAiWrap: document.getElementById("releaseAiWrap"),
    releaseAiOnResolve: document.getElementById("releaseAiOnResolve"),
    interveneEmpty: document.getElementById("interveneEmpty"),
    interveneActive: document.getElementById("interveneActive"),
    interveneLead: document.querySelector(".intervene-lead"),
    tagChips: document.getElementById("tagChips"),
    instructionText: document.getElementById("instructionText"),
    instructionStatus: document.getElementById("instructionStatus"),
    saveInstructionBtn: document.getElementById("saveInstructionBtn"),
    clearInstructionBtn: document.getElementById("clearInstructionBtn"),
    createCaseModal: document.getElementById("createCaseModal"),
    createCaseForm: document.getElementById("createCaseForm"),
    createCaseCustomer: document.getElementById("createCaseCustomer"),
    createCaseOrder: document.getElementById("createCaseOrder"),
    createCaseProduct: document.getElementById("createCaseProduct"),
    createCaseSummary: document.getElementById("createCaseSummary"),
    createCaseError: document.getElementById("createCaseError"),
    createCaseCancel: document.getElementById("createCaseCancel"),
    createCaseSubmit: document.getElementById("createCaseSubmit"),
    toast: document.getElementById("toast"),
    mobileTabs: Array.from(document.querySelectorAll(".mobile-tab")),
    panels: Array.from(document.querySelectorAll(".panel")),
    topbarHint: document.getElementById("topbarHint"),
    viewTabInbox: document.getElementById("viewTabInbox"),
    viewTabKb: document.getElementById("viewTabKb"),
    kbPendingBadge: document.getElementById("kbPendingBadge"),
    inboxView: document.getElementById("inboxView"),
    kbView: document.getElementById("kbView"),
    syncProductsBtn: document.getElementById("syncProductsBtn"),
    addProductBtn: document.getElementById("addProductBtn"),
    kbProgressText: document.getElementById("kbProgressText"),
    kbProgressBar: document.getElementById("kbProgressBar"),
    productStatusFilters: document.getElementById("productStatusFilters"),
    productSearch: document.getElementById("productSearch"),
    productCount: document.getElementById("productCount"),
    productList: document.getElementById("productList"),
    kbEditorEmpty: document.getElementById("kbEditorEmpty"),
    kbEditorActive: document.getElementById("kbEditorActive"),
    kbBackToListBtn: document.getElementById("kbBackToListBtn"),
    kbEditorTitle: document.getElementById("kbEditorTitle"),
    kbEditorMeta: document.getElementById("kbEditorMeta"),
    kbEditorBadges: document.getElementById("kbEditorBadges"),
    kbProductLink: document.getElementById("kbProductLink"),
    kbEditorForm: document.getElementById("kbEditorForm"),
    licenseTypePresets: document.getElementById("licenseTypePresets"),
    licenseTypeInput: document.getElementById("licenseTypeInput"),
    deadlinePresets: document.getElementById("deadlinePresets"),
    deadlineInput: document.getElementById("deadlineInput"),
    imageVersionInput: document.getElementById("imageVersionInput"),
    specialNotesInput: document.getElementById("specialNotesInput"),
    updatedByInput: document.getElementById("updatedByInput"),
    verifyProductBtn: document.getElementById("verifyProductBtn"),
    draftProductBtn: document.getElementById("draftProductBtn"),
    nextPendingBtn: document.getElementById("nextPendingBtn"),
    addProductModal: document.getElementById("addProductModal"),
    addProductForm: document.getElementById("addProductForm"),
    addProductTitleInput: document.getElementById("addProductTitleInput"),
    addProductVariantInput: document.getElementById("addProductVariantInput"),
    addProductSkuInput: document.getElementById("addProductSkuInput"),
    addProductPriceInput: document.getElementById("addProductPriceInput"),
    addProductStockInput: document.getElementById("addProductStockInput"),
    addProductError: document.getElementById("addProductError"),
    addProductCancel: document.getElementById("addProductCancel"),
    addProductSubmit: document.getElementById("addProductSubmit"),
  };

  function sanitizeApiBase(raw) {
    if (!raw) return "";
    try {
      const url = new URL(String(raw).trim());
      if (url.protocol !== "http:" && url.protocol !== "https:") return "";
      const path = url.pathname === "/" ? "" : url.pathname.replace(/\/$/, "");
      return `${url.origin}${path}`;
    } catch {
      return "";
    }
  }

  function defaultApiBase() {
    return location.hostname === PROD_HOST ? PROD_API : STAGING_API;
  }

  function resolveApiBase() {
    const params = new URLSearchParams(location.search);
    const fromQuery = sanitizeApiBase(params.get("api") || "");
    if (fromQuery) {
      sessionStorage.setItem(API_OVERRIDE_KEY, fromQuery);
      return fromQuery;
    }
    const fromSession = sanitizeApiBase(sessionStorage.getItem(API_OVERRIDE_KEY) || "");
    if (fromSession) return fromSession;
    return defaultApiBase();
  }

  function showToast(message, kind) {
    els.toast.hidden = false;
    els.toast.textContent = message;
    els.toast.className = `toast${kind ? ` is-${kind}` : ""}`;
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      els.toast.hidden = true;
    }, 3200);
  }

  function setLoginError(message) {
    if (!message) {
      els.loginError.hidden = true;
      els.loginError.textContent = "";
      return;
    }
    els.loginError.hidden = false;
    els.loginError.textContent = message;
  }

  function clearSession() {
    state.token = "";
    sessionStorage.removeItem(SESSION_KEY);
  }

  function stopTimers() {
    window.clearInterval(state.listTimer);
    window.clearInterval(state.chatTimer);
    state.listTimer = 0;
    state.chatTimer = 0;
  }

  function startTimers() {
    stopTimers();
    state.listTimer = window.setInterval(() => {
      loadUsers({ silent: true });
      loadCases({ silent: true });
      loadProducts({ silent: true, countsOnly: state.currentView !== "kb" });
    }, LIST_REFRESH_MS);
    state.chatTimer = window.setInterval(() => {
      if (state.selectedUserId) loadConversation({ silent: true, preserveScroll: true });
    }, CHAT_REFRESH_MS);
  }

  async function api(path, options = {}) {
    const headers = Object.assign({}, options.headers || {});
    if (options.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";
    if (state.token && options.auth !== false) headers.Authorization = `Bearer ${state.token}`;

    let response;
    try {
      response = await fetch(`${state.apiBase}${path}`, {
        method: options.method || "GET",
        headers,
        body: options.body ? JSON.stringify(options.body) : undefined,
      });
    } catch {
      const error = new Error("無法連線到 API，請確認網路或 API 位址。");
      error.status = 0;
      throw error;
    }

    const text = await response.text();
    let data = {};
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = { message: text };
      }
    }

    if (response.status === 401 && options.auth !== false && path !== "/admin/login") {
      handleUnauthorized();
      const error = new Error("登入已失效，請重新登入。");
      error.status = 401;
      throw error;
    }

    if (!response.ok) {
      const error = new Error(data.error || data.message || `請求失敗（${response.status}）`);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  }

  function handleUnauthorized() {
    stopTimers();
    clearSession();
    showLogin("登入已失效，請重新登入。");
  }

  function showLogin(message) {
    stopTimers();
    closeCreateCaseModal();
    closeAddProductModal();
    els.appView.hidden = true;
    els.loginView.hidden = false;
    els.apiBaseInput.value = state.apiBase;
    setLoginError(message || "");
    els.loginPassword.value = "";
    els.loginPassword.focus();
  }

  function showApp() {
    els.loginView.hidden = true;
    els.appView.hidden = false;
    els.adminName.textContent = `管理員：${state.adminName}`;
    setLeftMode(state.leftMode);
    setMobilePanel("users");
    setCurrentView(state.currentView);
    startTimers();
  }

  function displayNameOf(user) {
    if (!user) return "未命名客人";
    const name = String(user.displayName || user.display_name || user.name || "").trim();
    if (name) return name;
    const id = String(user.userId || user.user_id || user.id || "");
    return id ? `${id.slice(0, 8)}…` : "未命名客人";
  }

  function userIdOf(user) {
    return String((user && (user.userId || user.user_id || user.id)) || "");
  }

  function emailOf(user) {
    return String((user && (user.email || user.boundEmail || (Array.isArray(user.emails) && user.emails[0]))) || "").trim();
  }

  function lastActiveOf(user) {
    return user && (user.lastActive || user.lastActiveAt || user.updatedAt || user.lastMessageAt);
  }

  function previewOf(user) {
    return String((user && (user.lastMessagePreview || user.lastMessage || user.preview || user.lastText)) || "").trim();
  }

  function modeOf(user) {
    const raw = String((user && (user.mode || user.status || user.aiMode)) || "").toLowerCase();
    if (user && (user.aiPaused === true || user.paused === true)) return "human_active";
    if (["human_active", "paused", "takeover", "ai_paused", "human"].includes(raw)) return "human_active";
    if (["pending", "waiting", "needs_human", "awaiting"].includes(raw)) return "pending";
    return "normal";
  }

  function hasInstructionOf(user) {
    if (!user) return false;
    if (user.hasInstruction === true || user.instructionApplied === true) return true;
    if (Array.isArray(user.tags) && user.tags.length) return true;
    return Boolean(String(user.instructionText || user.instruction || "").trim());
  }

  function toDate(value) {
    if (!value && value !== 0) return null;
    const date = new Date(typeof value === "number" && value < 1e12 ? value * 1000 : value);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function formatTime(value) {
    const date = toDate(value);
    if (!date) return "";
    const now = new Date();
    const sameDay = date.toDateString() === now.toDateString();
    return new Intl.DateTimeFormat("zh-TW", sameDay
      ? { hour: "2-digit", minute: "2-digit", hour12: false }
      : { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }
    ).format(date);
  }

  function formatRelativeTime(value) {
    const date = toDate(value);
    if (!date) return "";
    const diffMs = Date.now() - date.getTime();
    const minutes = Math.round(diffMs / 60000);
    if (minutes < 1) return "剛剛";
    if (minutes < 60) return `${minutes} 分鐘前`;
    const hours = Math.round(minutes / 60);
    if (hours < 24) return `${hours} 小時前`;
    const days = Math.round(hours / 24);
    if (days < 7) return `${days} 天前`;
    return formatTime(value);
  }

  function unwrapList(data, keys) {
    if (Array.isArray(data)) return data;
    for (const key of keys) {
      if (data && Array.isArray(data[key])) return data[key];
    }
    return [];
  }

  function normalizeUser(raw) {
    const user = raw || {};
    return {
      userId: userIdOf(user),
      displayName: user.displayName || user.display_name || user.name || "",
      email: emailOf(user),
      lastActive: lastActiveOf(user),
      lastMessagePreview: previewOf(user),
      mode: modeOf(user),
      hasInstruction: hasInstructionOf(user),
      raw: user,
    };
  }

  function normalizeMessage(raw) {
    const msg = raw || {};
    const roleRaw = String(msg.role || msg.sender || msg.from || msg.author || "").toLowerCase();
    const isAi = ["assistant", "ai", "bot", "deepseek", "system"].includes(roleRaw) || msg.isAi === true;
    return {
      role: isAi ? "assistant" : "user",
      content: String(msg.content || msg.text || msg.message || msg.body || ""),
      timestamp: msg.timestamp || msg.createdAt || msg.time || msg.at,
      instructionApplied: msg.instructionApplied === true || msg.customInstructionApplied === true,
      receivedWhilePaused: msg.receivedWhilePaused === true || msg.duringPause === true || msg.aiPaused === true || msg.paused === true,
    };
  }

  function normalizeInstruction(data) {
    const src = (data && (data.instruction || data.data || data)) || {};
    const tags = Array.isArray(src.tags) ? src.tags.map((tag) => String(tag)) : [];
    const instructionText = String(src.instructionText || src.text || src.instruction || "").trim();
    return {
      tags,
      instructionText,
      updatedAt: src.updatedAt || src.lastUpdatedAt || src.savedAt || "",
      hasInstruction: src.hasInstruction === true || src.applied === true || tags.length > 0 || Boolean(instructionText),
    };
  }

  function normalizeCase(raw) {
    const item = raw || {};
    const status = String(item.status || "open");
    return {
      case_id: String(item.case_id || item.caseId || item.id || ""),
      user_id: String(item.user_id || item.userId || ""),
      display_name: String(item.display_name || item.displayName || ""),
      order_number: String(item.order_number || item.orderNumber || ""),
      product_name: String(item.product_name || item.productName || ""),
      category: String(item.category || ""),
      summary: String(item.summary || ""),
      status: ["open", "in_progress", "resolved"].includes(status) ? status : "open",
      internal_notes: String(item.internal_notes || item.internalNotes || ""),
      created_at: item.created_at || item.createdAt || "",
      updated_at: item.updated_at || item.updatedAt || "",
      resolved_at: item.resolved_at || item.resolvedAt || "",
    };
  }

  function caseStatusMeta(status) {
    if (status === "in_progress") return { label: "處理中", className: "badge badge-blue" };
    if (status === "resolved") return { label: "已結案", className: "badge badge-green" };
    return { label: "待接手", className: "badge badge-amber" };
  }

  function modeBadge(mode) {
    if (mode === "human_active") return { label: "AI 已暫停", className: "badge badge-red" };
    if (mode === "pending") return { label: "待接管", className: "badge badge-amber" };
    return { label: "AI 回覆中", className: "badge badge-green" };
  }

  function clearNode(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function makeBadge(label, className) {
    const span = document.createElement("span");
    span.className = className;
    span.textContent = label;
    return span;
  }

  function pendingCaseCount() {
    return Number(state.caseCounts.open || 0) + Number(state.caseCounts.in_progress || 0);
  }

  function findActiveCaseForUser(userId) {
    const pool = state.lookupCases.length ? state.lookupCases : state.cases;
    return pool.find((item) => item.user_id === userId && (item.status === "open" || item.status === "in_progress")) || null;
  }

  function setLeftMode(mode) {
    state.leftMode = mode === "users" ? "users" : "cases";
    const casesActive = state.leftMode === "cases";
    els.leftTabCases.classList.toggle("is-active", casesActive);
    els.leftTabUsers.classList.toggle("is-active", !casesActive);
    els.leftTabCases.setAttribute("aria-selected", casesActive ? "true" : "false");
    els.leftTabUsers.setAttribute("aria-selected", casesActive ? "false" : "true");
    els.casesPane.hidden = !casesActive;
    els.usersPane.hidden = casesActive;
  }

  function renderCaseBadge() {
    const count = pendingCaseCount();
    els.caseOpenBadge.hidden = count <= 0;
    els.caseOpenBadge.textContent = String(count);
  }

  function renderUsers() {
    clearNode(els.userList);
    els.userCount.textContent = `${state.users.length} 位`;

    if (!state.users.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state compact";
      empty.textContent = state.searchQuery ? "找不到符合的客人。" : "目前沒有客人資料。";
      els.userList.appendChild(empty);
      return;
    }

    state.users.forEach((user) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = `user-row${user.userId === state.selectedUserId ? " is-selected" : ""}`;
      row.setAttribute("role", "option");
      row.setAttribute("aria-selected", user.userId === state.selectedUserId ? "true" : "false");

      const top = document.createElement("div");
      top.className = "user-row-top";
      const name = document.createElement("span");
      name.className = "user-name";
      name.textContent = displayNameOf(user);
      const time = document.createElement("span");
      time.className = "user-time";
      time.textContent = formatTime(user.lastActive);
      top.append(name, time);

      const preview = document.createElement("div");
      preview.className = "user-preview";
      preview.textContent = user.lastMessagePreview || "尚無訊息預覽";

      const badges = document.createElement("div");
      badges.className = "user-badges";
      const mode = modeBadge(user.mode);
      badges.appendChild(makeBadge(mode.label, mode.className));
      if (user.hasInstruction) badges.appendChild(makeBadge("已介入 AI", "badge badge-purple"));

      row.append(top, preview, badges);
      row.addEventListener("click", () => selectUser(user.userId));
      els.userList.appendChild(row);
    });
  }

  function renderCases() {
    clearNode(els.caseList);
    els.caseCount.textContent = `${state.cases.length} 件`;
    renderCaseBadge();

    Array.from(els.caseStatusFilters.querySelectorAll(".status-filter")).forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.status === state.caseStatusFilter);
    });

    if (!state.cases.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state compact";
      empty.textContent = state.caseSearchQuery ? "找不到符合的案件。" : "目前沒有案件。";
      els.caseList.appendChild(empty);
      return;
    }

    state.cases.forEach((item) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = `case-row${item.case_id === state.selectedCaseId ? " is-selected" : ""}`;
      row.setAttribute("role", "option");
      row.setAttribute("aria-selected", item.case_id === state.selectedCaseId ? "true" : "false");

      const top = document.createElement("div");
      top.className = "case-row-top";
      const id = document.createElement("code");
      id.className = "case-id";
      id.textContent = item.case_id;
      const time = document.createElement("span");
      time.className = "user-time";
      time.textContent = formatRelativeTime(item.updated_at || item.created_at);
      top.append(id, time);

      const meta = document.createElement("div");
      meta.className = "user-badges";
      const status = caseStatusMeta(item.status);
      meta.appendChild(makeBadge(status.label, status.className));
      const name = document.createElement("span");
      name.className = "user-name";
      name.textContent = item.display_name || item.user_id.slice(0, 8) || "未命名客人";
      meta.appendChild(name);
      if (item.order_number) meta.appendChild(makeBadge(item.order_number, "badge badge-purple"));

      const summary = document.createElement("p");
      summary.className = "case-summary";
      summary.textContent = item.summary || "尚無摘要";

      row.append(top, meta, summary);
      row.addEventListener("click", () => selectCase(item.case_id));
      els.caseList.appendChild(row);
    });
  }

  function renderCaseFollowup() {
    const item = state.selectedCase;
    if (!item) {
      els.caseFollowup.hidden = true;
      return;
    }

    els.caseFollowup.hidden = false;
    els.activeCaseId.textContent = item.case_id;
    els.activeCaseSummary.textContent = item.summary || "尚無交接摘要";
    if (document.activeElement !== els.caseNotes) els.caseNotes.value = item.internal_notes || "";

    clearNode(els.activeCaseBadges);
    const status = caseStatusMeta(item.status);
    els.activeCaseBadges.appendChild(makeBadge(status.label, status.className));
    if (item.order_number) els.activeCaseBadges.appendChild(makeBadge(item.order_number, "badge badge-purple"));
    if (item.product_name) els.activeCaseBadges.appendChild(makeBadge(item.product_name, "badge badge-blue"));

    clearNode(els.caseStatusActions);
    const addAction = (label, className, handler) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `btn ${className} btn-block`;
      btn.textContent = label;
      btn.addEventListener("click", handler);
      els.caseStatusActions.appendChild(btn);
    };

    if (item.status === "open") {
      addAction("接手處理", "btn-primary", () => updateCaseStatus("in_progress"));
      addAction("標記結案", "btn-success", () => updateCaseStatus("resolved"));
    } else if (item.status === "in_progress") {
      addAction("標記結案", "btn-success", () => updateCaseStatus("resolved"));
    } else {
      addAction("重新開啟", "btn-secondary", () => updateCaseStatus("open"));
    }

    els.releaseAiWrap.hidden = item.status === "resolved";
  }

  function renderChatHeader() {
    const user = state.selectedUser;
    if (!user) {
      els.chatEmpty.hidden = false;
      els.chatActive.hidden = true;
      els.interveneEmpty.hidden = false;
      els.interveneActive.hidden = true;
      els.caseFollowup.hidden = true;
      els.interveneLead.textContent = "針對目前客人與當下情境隨時微調 AI 腦中的指示，改完下一則回覆馬上照辦，不影響其他客人。";
      return;
    }

    els.chatEmpty.hidden = true;
    els.chatActive.hidden = false;
    els.interveneEmpty.hidden = true;
    els.interveneActive.hidden = false;

    const name = displayNameOf(user);
    els.chatDisplayName.textContent = name;
    els.chatEmail.textContent = user.email
      ? `Email：${user.email}・完整對話永久保存（不限 12 則）`
      : "尚未綁定 Email";

    clearNode(els.chatBadges);
    const mode = modeBadge(user.mode);
    els.chatBadges.appendChild(makeBadge(mode.label, mode.className));
    if (user.hasInstruction) els.chatBadges.appendChild(makeBadge("已介入 AI", "badge badge-purple"));
    if (user.mode !== "human_active") els.chatBadges.appendChild(makeBadge("AI 運作中", "badge badge-green"));

    if (user.mode === "human_active") {
      els.takeoverBtn.textContent = "恢復 AI 自動回覆";
      els.takeoverBtn.className = "btn btn-success";
    } else {
      els.takeoverBtn.textContent = "暫停 AI（改用手機 LINE 回）";
      els.takeoverBtn.className = "btn btn-danger";
    }

    els.interveneLead.textContent = `針對「${name}」與當下情境隨時微調 AI 腦中的指示，改完下一則回覆馬上照辦，不影響其他客人。`;
    renderCaseFollowup();
  }

  function nearBottom(node) {
    return node.scrollHeight - node.scrollTop - node.clientHeight < 80;
  }

  function renderMessages(preserveScroll) {
    const feed = els.messageFeed;
    const shouldStick = !preserveScroll || nearBottom(feed);
    const previousTop = feed.scrollTop;
    clearNode(feed);

    if (!state.messages.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state compact";
      empty.textContent = "這位客人目前沒有可顯示的對話。";
      feed.appendChild(empty);
      return;
    }

    state.messages.forEach((msg) => {
      const wrap = document.createElement("article");
      wrap.className = `msg ${msg.role === "assistant" ? "msg-ai" : "msg-user"}`;

      const meta = document.createElement("div");
      meta.className = "msg-meta";
      if (msg.role === "assistant") {
        meta.textContent = msg.instructionApplied
          ? "DeepSeek AI（已依右側新指示即時調整回覆）"
          : "DeepSeek AI（預設風格）";
      } else {
        meta.textContent = "客人";
      }

      const bubble = document.createElement("div");
      bubble.className = "bubble";
      bubble.textContent = msg.content;

      wrap.append(meta, bubble);

      const time = formatTime(msg.timestamp);
      if (time) {
        const stamp = document.createElement("div");
        stamp.className = "msg-meta";
        stamp.textContent = time;
        wrap.appendChild(stamp);
      }

      if (msg.receivedWhilePaused) {
        const note = document.createElement("div");
        note.className = "msg-note";
        note.textContent = "此訊息是在 AI 暫停期間收到，系統當時未自動回覆。";
        wrap.appendChild(note);
      }

      feed.appendChild(wrap);
    });

    if (shouldStick) feed.scrollTop = feed.scrollHeight;
    else feed.scrollTop = previousTop;
  }

  function renderTags() {
    clearNode(els.tagChips);
    TONE_TAGS.forEach((tag) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `tag-chip${state.tags.includes(tag) ? " is-on" : ""}`;
      chip.textContent = tag;
      chip.setAttribute("aria-pressed", state.tags.includes(tag) ? "true" : "false");
      chip.addEventListener("click", () => {
        if (state.tags.includes(tag)) state.tags = state.tags.filter((item) => item !== tag);
        else state.tags = state.tags.concat(tag);
        renderTags();
      });
      els.tagChips.appendChild(chip);
    });
  }

  function renderInstructionStatus() {
    const banner = els.instructionStatus;
    clearNode(banner);
    const title = document.createElement("strong");
    const detail = document.createElement("p");
    const name = displayNameOf(state.selectedUser);

    if (state.hasInstruction) {
      banner.className = "status-banner";
      title.textContent = `已即時套用於「${name}」`;
      const when = formatTime(state.instructionUpdatedAt);
      detail.textContent = `下一則自動回覆立刻生效，其他客人維持預設行為。${when ? ` 上次更新：${when}` : ""}`;
    } else {
      banner.className = "status-banner is-idle";
      title.textContent = `「${name}」目前使用店舖預設 AI 風格`;
      detail.textContent = "尚未套用自訂指示。儲存後只會影響這位客人的下一則自動回覆。";
    }
    banner.append(title, detail);
  }

  function renderAll() {
    renderUsers();
    renderCases();
    renderChatHeader();
    renderMessages(false);
    renderTags();
    renderInstructionStatus();
    els.instructionText.value = state.instructionText;
  }

  function ensureUser(userId, fallback) {
    let user = state.users.find((item) => item.userId === userId);
    if (user) return user;
    user = normalizeUser(Object.assign({ userId, displayName: fallback && (fallback.display_name || fallback.displayName) }, fallback || {}));
    if (user.userId) state.users = [user].concat(state.users);
    return user;
  }

  async function loadUsers({ silent } = {}) {
    if (state.loadingUsers) return;
    state.loadingUsers = true;
    try {
      const query = state.searchQuery ? `?q=${encodeURIComponent(state.searchQuery)}` : "";
      const data = await api(`/admin/users${query}`);
      const users = unwrapList(data, ["users", "data", "items"]).map(normalizeUser).filter((user) => user.userId);
      state.users = users;
      if (state.selectedUserId) {
        const fresh = users.find((user) => user.userId === state.selectedUserId);
        if (fresh) state.selectedUser = Object.assign({}, state.selectedUser, fresh);
        else if (state.selectedUser) state.users = [state.selectedUser].concat(users);
      }
      renderUsers();
      renderChatHeader();
    } catch (error) {
      if (error.status !== 401 && !silent) showToast(error.message || "客人列表載入失敗", "error");
    } finally {
      state.loadingUsers = false;
    }
  }

  async function loadCases({ silent } = {}) {
    if (state.loadingCases) {
      state.casesReloadQueued = true;
      return;
    }
    state.loadingCases = true;
    try {
      const params = new URLSearchParams();
      params.set("status", state.caseStatusFilter || "all");
      if (state.caseSearchQuery) params.set("q", state.caseSearchQuery);
      const [data, allData] = await Promise.all([
        api(`/admin/cases?${params.toString()}`),
        api("/admin/cases?status=all"),
      ]);
      state.cases = unwrapList(data, ["cases", "data", "items"]).map(normalizeCase).filter((item) => item.case_id);
      state.lookupCases = unwrapList(allData, ["cases", "data", "items"]).map(normalizeCase).filter((item) => item.case_id);
      const counts = (allData && allData.counts) || (data && data.counts) || {};
      state.caseCounts = {
        open: Number(counts.open || 0),
        in_progress: Number(counts.in_progress || 0),
        resolved: Number(counts.resolved || 0),
      };
      if (state.selectedCaseId) {
        const fresh = state.lookupCases.find((item) => item.case_id === state.selectedCaseId)
          || state.cases.find((item) => item.case_id === state.selectedCaseId);
        if (fresh) state.selectedCase = Object.assign({}, state.selectedCase, fresh);
      } else if (state.selectedUserId && !state.selectedCase) {
        const active = findActiveCaseForUser(state.selectedUserId);
        if (active) {
          state.selectedCase = active;
          state.selectedCaseId = active.case_id;
        }
      }
      renderCases();
      renderCaseFollowup();
    } catch (error) {
      if (error.status !== 401 && !silent) showToast(error.message || "案件列表載入失敗", "error");
    } finally {
      state.loadingCases = false;
      if (state.casesReloadQueued) {
        state.casesReloadQueued = false;
        loadCases({ silent: true });
      }
    }
  }

  async function loadConversation({ silent, preserveScroll } = {}) {
    if (!state.selectedUserId || state.loadingChat) return;
    state.loadingChat = true;
    try {
      const data = await api(`/admin/users/${encodeURIComponent(state.selectedUserId)}/messages?limit=200`);
      state.messages = unwrapList(data, ["messages", "data", "items", "history"]).map(normalizeMessage);
      if (data && data.user) {
        state.selectedUser = Object.assign({}, state.selectedUser, normalizeUser(Object.assign({}, state.selectedUser, data.user)));
      }
      renderChatHeader();
      renderMessages(Boolean(preserveScroll));
    } catch (error) {
      if (error.status !== 401 && !silent) showToast(error.message || "對話載入失敗", "error");
    } finally {
      state.loadingChat = false;
    }
  }

  async function loadInstruction() {
    if (!state.selectedUserId) return;
    try {
      const data = await api(`/admin/users/${encodeURIComponent(state.selectedUserId)}/instruction`);
      const instruction = normalizeInstruction(data);
      state.tags = instruction.tags.filter((tag) => TONE_TAGS.includes(tag));
      state.instructionText = instruction.instructionText;
      state.instructionUpdatedAt = instruction.updatedAt;
      state.hasInstruction = instruction.hasInstruction;
      if (state.selectedUser) state.selectedUser.hasInstruction = instruction.hasInstruction;
      renderTags();
      renderInstructionStatus();
      renderUsers();
      renderChatHeader();
      els.instructionText.value = state.instructionText;
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "指示載入失敗", "error");
    }
  }

  async function selectUser(userId) {
    const user = ensureUser(userId);
    if (!user || !user.userId) return;
    state.selectedUserId = userId;
    state.selectedUser = user;
    state.messages = [];
    state.tags = [];
    state.instructionText = "";
    state.hasInstruction = user.hasInstruction;
    const active = findActiveCaseForUser(userId);
    state.selectedCase = active;
    state.selectedCaseId = active ? active.case_id : "";
    renderAll();
    setMobilePanel("chat");
    await Promise.all([loadConversation({ preserveScroll: false }), loadInstruction(), loadCases({ silent: true })]);
  }

  async function selectCase(caseId) {
    try {
      const data = await api(`/admin/cases/${encodeURIComponent(caseId)}`);
      const item = normalizeCase((data && data.case) || data);
      if (!item.case_id) throw new Error("找不到這個案件。");
      state.selectedCase = item;
      state.selectedCaseId = item.case_id;
      const user = ensureUser(item.user_id, item);
      state.selectedUserId = user.userId;
      state.selectedUser = user;
      state.messages = [];
      state.tags = [];
      state.instructionText = "";
      state.hasInstruction = user.hasInstruction;
      setLeftMode("cases");
      renderAll();
      setMobilePanel("chat");
      await Promise.all([loadConversation({ preserveScroll: false }), loadInstruction()]);
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "案件載入失敗", "error");
    }
  }

  async function toggleTakeover() {
    if (!state.selectedUser) return;
    const paused = state.selectedUser.mode === "human_active";
    const path = paused ? "/admin/release" : "/admin/takeover";
    els.takeoverBtn.disabled = true;
    try {
      await api(path, {
        method: "POST",
        body: { userId: state.selectedUserId, targetUserId: state.selectedUserId },
      });
      state.selectedUser.mode = paused ? "normal" : "human_active";
      const listed = state.users.find((user) => user.userId === state.selectedUserId);
      if (listed) listed.mode = state.selectedUser.mode;
      renderUsers();
      renderChatHeader();
      showToast(paused ? "已恢復 AI 自動回覆" : "已暫停 AI，請改用手機 LINE 回覆", "success");
      await loadUsers({ silent: true });
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "切換 AI 狀態失敗", "error");
    } finally {
      els.takeoverBtn.disabled = false;
    }
  }

  async function saveInstruction() {
    if (!state.selectedUserId) return;
    els.saveInstructionBtn.disabled = true;
    try {
      const payload = {
        tags: state.tags.slice(),
        instructionText: els.instructionText.value.trim(),
      };
      const data = await api(`/admin/users/${encodeURIComponent(state.selectedUserId)}/instruction`, {
        method: "PUT",
        body: payload,
      });
      const instruction = normalizeInstruction(Object.assign({}, payload, data));
      state.tags = instruction.tags.filter((tag) => TONE_TAGS.includes(tag) || payload.tags.includes(tag));
      state.instructionText = instruction.instructionText || payload.instructionText;
      state.instructionUpdatedAt = instruction.updatedAt || Date.now();
      state.hasInstruction = true;
      if (state.selectedUser) state.selectedUser.hasInstruction = true;
      const listed = state.users.find((user) => user.userId === state.selectedUserId);
      if (listed) listed.hasInstruction = true;
      renderAll();
      showToast("已儲存並立即套用給此客人", "success");
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "儲存指示失敗", "error");
    } finally {
      els.saveInstructionBtn.disabled = false;
    }
  }

  async function clearInstruction() {
    if (!state.selectedUserId) return;
    els.clearInstructionBtn.disabled = true;
    try {
      await api(`/admin/users/${encodeURIComponent(state.selectedUserId)}/instruction`, { method: "DELETE" });
      state.tags = [];
      state.instructionText = "";
      state.instructionUpdatedAt = "";
      state.hasInstruction = false;
      if (state.selectedUser) state.selectedUser.hasInstruction = false;
      const listed = state.users.find((user) => user.userId === state.selectedUserId);
      if (listed) listed.hasInstruction = false;
      renderAll();
      showToast("已清除自訂，恢復店舖預設 AI 風格", "success");
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "清除指示失敗", "error");
    } finally {
      els.clearInstructionBtn.disabled = false;
    }
  }

  async function saveCaseNotes() {
    if (!state.selectedCaseId) return;
    els.saveCaseNotesBtn.disabled = true;
    try {
      const data = await api(`/admin/cases/${encodeURIComponent(state.selectedCaseId)}`, {
        method: "PATCH",
        body: { internal_notes: els.caseNotes.value },
      });
      state.selectedCase = normalizeCase((data && data.case) || Object.assign({}, state.selectedCase, { internal_notes: els.caseNotes.value }));
      await loadCases({ silent: true });
      renderCaseFollowup();
      showToast("已儲存內部交接備註", "success");
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "儲存備註失敗", "error");
    } finally {
      els.saveCaseNotesBtn.disabled = false;
    }
  }

  async function updateCaseStatus(status) {
    if (!state.selectedCaseId) return;
    const body = { status };
    if (status === "resolved") body.release_ai = Boolean(els.releaseAiOnResolve.checked);
    try {
      const data = await api(`/admin/cases/${encodeURIComponent(state.selectedCaseId)}`, {
        method: "PATCH",
        body,
      });
      state.selectedCase = normalizeCase((data && data.case) || Object.assign({}, state.selectedCase, { status }));
      if (status === "resolved" && body.release_ai && state.selectedUser) {
        state.selectedUser.mode = "normal";
        const listed = state.users.find((user) => user.userId === state.selectedUserId);
        if (listed) listed.mode = "normal";
      }
      await Promise.all([loadCases({ silent: true }), loadUsers({ silent: true })]);
      renderChatHeader();
      showToast(status === "resolved" ? "案件已結案" : status === "in_progress" ? "已接手處理" : "案件已重新開啟", "success");
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "更新案件狀態失敗", "error");
    }
  }

  async function copyCaseId() {
    if (!state.selectedCaseId) return;
    try {
      await navigator.clipboard.writeText(state.selectedCaseId);
      showToast("已複製案件編號", "success");
    } catch {
      showToast("無法複製案件編號", "error");
    }
  }

  function openCreateCaseModal() {
    if (!state.selectedUser) return;
    els.createCaseCustomer.textContent = `目前客人：${displayNameOf(state.selectedUser)}`;
    els.createCaseOrder.value = "";
    els.createCaseProduct.value = "";
    els.createCaseSummary.value = "";
    els.createCaseError.hidden = true;
    els.createCaseModal.hidden = false;
    els.createCaseSummary.focus();
  }

  function closeCreateCaseModal() {
    els.createCaseModal.hidden = true;
  }

  async function submitCreateCase(event) {
    event.preventDefault();
    if (!state.selectedUserId) return;
    const summary = els.createCaseSummary.value.trim();
    if (!summary) {
      els.createCaseError.hidden = false;
      els.createCaseError.textContent = "請填寫案件摘要。";
      return;
    }
    els.createCaseSubmit.disabled = true;
    try {
      const data = await api("/admin/cases", {
        method: "POST",
        body: {
          user_id: state.selectedUserId,
          display_name: displayNameOf(state.selectedUser),
          order_number: els.createCaseOrder.value.trim() || undefined,
          product_name: els.createCaseProduct.value.trim() || undefined,
          summary,
        },
      });
      const created = normalizeCase((data && data.case) || data);
      closeCreateCaseModal();
      setLeftMode("cases");
      await loadCases({ silent: true });
      if (created.case_id) await selectCase(created.case_id);
      showToast("已建立案件", "success");
    } catch (error) {
      els.createCaseError.hidden = false;
      els.createCaseError.textContent = error.message || "建立案件失敗";
    } finally {
      els.createCaseSubmit.disabled = false;
    }
  }

  async function refreshAll() {
    if (state.currentView === "kb") {
      await loadProducts();
      showToast("已重新整理商品知識庫", "success");
      return;
    }
    await Promise.all([loadUsers(), loadCases(), loadProducts({ silent: true, countsOnly: true })]);
    if (state.selectedUserId) {
      await Promise.all([
        loadConversation({ preserveScroll: true }),
        loadInstruction(),
      ]);
    }
    showToast("已重新整理", "success");
  }

  async function login(password) {
    setLoginError("");
    els.loginSubmit.disabled = true;
    try {
      const data = await api("/admin/login", {
        method: "POST",
        auth: false,
        body: { password },
      });
      const token = data.token || data.sessionToken || data.accessToken;
      if (!token) throw new Error("登入成功但未取得工作階段憑證。");
      state.token = String(token);
      sessionStorage.setItem(SESSION_KEY, state.token);
      await enterDashboard();
    } catch (error) {
      clearSession();
      setLoginError(error.status === 401 ? "密碼不正確，請再試一次。" : (error.message || "登入失敗"));
    } finally {
      els.loginSubmit.disabled = false;
    }
  }

  async function logout() {
    try {
      if (state.token) await api("/admin/logout", { method: "POST" });
    } catch {
      // Local session is cleared even if the logout request fails.
    }
    stopTimers();
    clearSession();
    state.users = [];
    state.cases = [];
    state.selectedUserId = "";
    state.selectedUser = null;
    state.selectedCaseId = "";
    state.selectedCase = null;
    state.messages = [];
    resetProductState();
    setCurrentView("inbox");
    showLogin("");
    showToast("已登出", "success");
  }

  async function enterDashboard() {
    const me = await api("/admin/me");
    state.adminName = String(me.name || me.adminName || me.displayName || me.username || "Nicholas");
    showApp();
    await Promise.all([loadUsers(), loadCases(), loadProducts({ silent: true, countsOnly: true })]);
  }

  function setMobilePanel(panel) {
    els.mobileTabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.panel === panel));
    els.panels.forEach((node) => node.classList.toggle("is-mobile-active", node.dataset.panel === panel));
  }

  function resetProductState() {
    state.products = [];
    state.lookupProducts = [];
    state.productCounts = { total: 0, verified: 0, pending: 0 };
    state.productStatusFilter = "all";
    state.productSearchQuery = "";
    state.selectedVariantId = "";
    state.selectedProduct = null;
    state.editorVariantId = "";
    state.kbMobileEditing = false;
    if (els.productSearch) els.productSearch.value = "";
    renderKbBadge();
  }

  function rememberedUpdatedBy() {
    try {
      return String(localStorage.getItem(UPDATED_BY_KEY) || "").trim();
    } catch {
      return "";
    }
  }

  function rememberUpdatedBy(name) {
    const value = String(name || "").trim();
    if (!value) return;
    try {
      localStorage.setItem(UPDATED_BY_KEY, value);
    } catch {
      // Ignore private-mode storage failures.
    }
  }

  function normalizeProduct(raw) {
    const item = raw || {};
    const status = String(item.status || "pending");
    return {
      variant_id: String(item.variant_id || item.variantId || item.id || ""),
      product_id: String(item.product_id || item.productId || ""),
      product_title: String(item.product_title || item.productTitle || item.title || ""),
      variant_title: String(item.variant_title || item.variantTitle || ""),
      sku: String(item.sku || ""),
      price: item.price == null ? "" : item.price,
      inventory_status: item.inventory_status || item.inventoryStatus || "",
      product_url: String(item.product_url || item.productUrl || ""),
      license_type: String(item.license_type || item.licenseType || ""),
      activation_deadline: String(item.activation_deadline || item.activationDeadline || ""),
      delivery_image_version: String(item.delivery_image_version || item.deliveryImageVersion || ""),
      special_notes: String(item.special_notes || item.specialNotes || ""),
      status: status === "verified" ? "verified" : "pending",
      updated_by: String(item.updated_by || item.updatedBy || ""),
      synced_at: item.synced_at || item.syncedAt || "",
      updated_at: item.updated_at || item.updatedAt || "",
    };
  }

  function productCountsOf(data, products) {
    const counts = (data && data.counts) || {};
    const list = Array.isArray(products) ? products : [];
    const verified = Number.isFinite(Number(counts.verified))
      ? Number(counts.verified)
      : list.filter((item) => item.status === "verified").length;
    const pending = Number.isFinite(Number(counts.pending))
      ? Number(counts.pending)
      : list.filter((item) => item.status !== "verified").length;
    const total = Number.isFinite(Number(counts.total)) ? Number(counts.total) : verified + pending;
    return { total, verified, pending };
  }

  function formatPrice(value) {
    if (value === "" || value == null) return "";
    const numeric = Number(String(value).replace(/[^\d.]/g, ""));
    if (!Number.isFinite(numeric)) return String(value);
    return `NT$ ${numeric.toLocaleString("zh-TW")}`;
  }

  function stockMeta(value) {
    const raw = String(value == null ? "" : value).trim().toLowerCase();
    if (!raw) return { label: "庫存未知", className: "badge badge-blue" };
    if (["in_stock", "instock", "available", "in stock", "有庫存", "true"].includes(raw)) {
      return { label: "有庫存", className: "badge badge-green" };
    }
    if (["out_of_stock", "outofstock", "unavailable", "sold_out", "缺貨", "false", "0"].includes(raw)) {
      return { label: "缺貨", className: "badge badge-red" };
    }
    const numeric = Number(raw);
    if (Number.isFinite(numeric)) {
      return numeric > 0
        ? { label: "有庫存", className: "badge badge-green" }
        : { label: "缺貨", className: "badge badge-red" };
    }
    return { label: String(value), className: "badge badge-blue" };
  }

  function productStatusMeta(status) {
    if (status === "verified") return { label: "已確認", className: "badge badge-green" };
    return { label: "待填寫", className: "badge badge-amber" };
  }

  function variantLabel(item) {
    const variant = String((item && item.variant_title) || "").trim();
    if (!variant || variant === "Default Title") return "";
    return variant;
  }

  function productDisplayTitle(item) {
    if (!item) return "未命名規格";
    return item.product_title || item.sku || item.variant_id || "未命名規格";
  }

  function renderKbBadge() {
    const count = Number(state.productCounts.pending || 0);
    if (!els.kbPendingBadge) return;
    els.kbPendingBadge.hidden = count <= 0;
    els.kbPendingBadge.textContent = String(count);
  }

  function renderKbProgress() {
    const total = Number(state.productCounts.total || 0);
    const verified = Number(state.productCounts.verified || 0);
    els.kbProgressText.textContent = `已確認 ${verified} / ${total} 個規格`;
    const pct = total > 0 ? Math.round((verified / total) * 100) : 0;
    els.kbProgressBar.style.width = `${pct}%`;
    renderKbBadge();
  }

  function setCurrentView(view) {
    state.currentView = view === "kb" ? "kb" : "inbox";
    const kbActive = state.currentView === "kb";
    els.viewTabInbox.classList.toggle("is-active", !kbActive);
    els.viewTabKb.classList.toggle("is-active", kbActive);
    els.viewTabInbox.setAttribute("aria-selected", kbActive ? "false" : "true");
    els.viewTabKb.setAttribute("aria-selected", kbActive ? "true" : "false");
    els.inboxView.hidden = kbActive;
    els.kbView.hidden = !kbActive;
    els.topbarHint.textContent = kbActive
      ? "填寫授權、期限與發貨映像"
      : "專注控制 AI 回覆方式・無人工回覆框";
    if (kbActive) {
      closeCreateCaseModal();
      loadProducts();
    }
  }

  function setKbMobileEditing(editing) {
    state.kbMobileEditing = Boolean(editing);
    els.kbView.classList.toggle("is-editing", state.kbMobileEditing);
  }

  function renderPresetChips(container, presets, currentValue, onPick) {
    clearNode(container);
    presets.forEach((preset) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `preset-chip${currentValue === preset ? " is-on" : ""}`;
      chip.textContent = preset;
      chip.setAttribute("aria-pressed", currentValue === preset ? "true" : "false");
      chip.addEventListener("click", () => onPick(preset));
      container.appendChild(chip);
    });
  }

  function renderProductList() {
    clearNode(els.productList);
    els.productCount.textContent = `${state.products.length} 筆`;
    Array.from(els.productStatusFilters.querySelectorAll(".status-filter")).forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.status === state.productStatusFilter);
    });
    renderKbProgress();

    if (!state.products.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state compact";
      empty.textContent = state.productSearchQuery
        ? "找不到符合的規格。"
        : "目前沒有規格資料。請先從 Shopify 同步商品，或手動新增規格。";
      els.productList.appendChild(empty);
      return;
    }

    state.products.forEach((item) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = `product-row${item.variant_id === state.selectedVariantId ? " is-selected" : ""}`;
      row.setAttribute("role", "option");
      row.setAttribute("aria-selected", item.variant_id === state.selectedVariantId ? "true" : "false");

      const top = document.createElement("div");
      top.className = "product-row-top";
      const title = document.createElement("div");
      title.className = "product-title";
      title.textContent = productDisplayTitle(item);
      const price = document.createElement("span");
      price.className = "user-time";
      price.textContent = formatPrice(item.price);
      top.append(title, price);

      const variant = variantLabel(item);
      const variantLine = document.createElement("div");
      variantLine.className = "product-variant";
      variantLine.textContent = variant || "單一規格";

      const sku = document.createElement("div");
      sku.className = "product-sku";
      sku.textContent = item.sku ? `SKU：${item.sku}` : "尚未設定 SKU";

      const badges = document.createElement("div");
      badges.className = "user-badges";
      const stock = stockMeta(item.inventory_status);
      const status = productStatusMeta(item.status);
      badges.append(makeBadge(stock.label, stock.className), makeBadge(status.label, status.className));

      row.append(top, variantLine, sku, badges);

      const previewBits = [item.license_type, item.activation_deadline].filter(Boolean);
      if (previewBits.length) {
        const preview = document.createElement("p");
        preview.className = "product-preview";
        preview.textContent = previewBits.join(" ・ ");
        row.appendChild(preview);
      }

      row.addEventListener("click", () => selectProduct(item.variant_id));
      els.productList.appendChild(row);
    });
  }

  function refreshLicensePresets() {
    renderPresetChips(els.licenseTypePresets, LICENSE_PRESETS, els.licenseTypeInput.value, (preset) => {
      els.licenseTypeInput.value = preset;
      refreshLicensePresets();
    });
  }

  function refreshDeadlinePresets() {
    renderPresetChips(els.deadlinePresets, DEADLINE_PRESETS, els.deadlineInput.value, (preset) => {
      els.deadlineInput.value = preset;
      refreshDeadlinePresets();
    });
  }

  function fillEditorForm(item) {
    els.licenseTypeInput.value = item.license_type || "";
    els.deadlineInput.value = item.activation_deadline || "";
    els.imageVersionInput.value = item.delivery_image_version || "";
    els.specialNotesInput.value = item.special_notes || "";
    els.updatedByInput.value = item.updated_by || rememberedUpdatedBy();
    refreshLicensePresets();
    refreshDeadlinePresets();
  }

  function renderProductEditor() {
    const item = state.selectedProduct;
    if (!item) {
      els.kbEditorEmpty.hidden = false;
      els.kbEditorActive.hidden = true;
      els.nextPendingBtn.hidden = true;
      state.editorVariantId = "";
      return;
    }

    els.kbEditorEmpty.hidden = true;
    els.kbEditorActive.hidden = false;
    els.kbEditorTitle.textContent = productDisplayTitle(item);
    const variant = variantLabel(item);
    const metaBits = [
      variant ? `規格：${variant}` : "單一規格",
      item.sku ? `SKU：${item.sku}` : "",
      formatPrice(item.price),
    ].filter(Boolean);
    els.kbEditorMeta.textContent = metaBits.join(" ・ ");

    clearNode(els.kbEditorBadges);
    const stock = stockMeta(item.inventory_status);
    const status = productStatusMeta(item.status);
    els.kbEditorBadges.append(makeBadge(stock.label, stock.className), makeBadge(status.label, status.className));
    if (item.updated_by) els.kbEditorBadges.appendChild(makeBadge(`填寫人：${item.updated_by}`, "badge badge-purple"));

    if (item.product_url) {
      els.kbProductLink.hidden = false;
      els.kbProductLink.href = item.product_url;
    } else {
      els.kbProductLink.hidden = true;
      els.kbProductLink.removeAttribute("href");
    }

    const editingSameItem = state.editorVariantId === item.variant_id
      && els.kbEditorForm.contains(document.activeElement)
      && !els.kbEditorActive.hidden;
    if (!editingSameItem) {
      fillEditorForm(item);
      state.editorVariantId = item.variant_id;
      els.kbEditorForm.querySelector(".kb-editor-scroll").scrollTop = 0;
    }
  }

  function nextPendingProduct(currentId) {
    const pool = state.lookupProducts.length ? state.lookupProducts : state.products;
    const pending = pool.filter((item) => item.status !== "verified" && item.variant_id !== currentId);
    if (!pending.length) return null;
    const currentIndex = pool.findIndex((item) => item.variant_id === currentId);
    if (currentIndex >= 0) {
      const after = pool.slice(currentIndex + 1).find((item) => item.status !== "verified");
      if (after) return after;
    }
    return pending[0];
  }

  function selectProduct(variantId) {
    const item = state.products.find((product) => product.variant_id === variantId)
      || state.lookupProducts.find((product) => product.variant_id === variantId);
    if (!item) return;
    state.selectedVariantId = item.variant_id;
    state.selectedProduct = item;
    renderProductList();
    renderProductEditor();
    els.nextPendingBtn.hidden = true;
    setKbMobileEditing(true);
  }

  function collectEditorPayload(status) {
    const updatedBy = els.updatedByInput.value.trim() || rememberedUpdatedBy() || "Elva";
    rememberUpdatedBy(updatedBy);
    els.updatedByInput.value = updatedBy;
    return {
      license_type: els.licenseTypeInput.value.trim(),
      activation_deadline: els.deadlineInput.value.trim(),
      delivery_image_version: els.imageVersionInput.value.trim(),
      special_notes: els.specialNotesInput.value.trim(),
      updated_by: updatedBy,
      status,
    };
  }

  function syncErrorMessage(error) {
    const raw = String((error && (error.message || (error.data && (error.data.error || error.data.message)))) || "");
    if (/read_products/i.test(raw) || /access.?scope/i.test(raw) || error.status === 403) {
      return "Shopify 同步失敗：目前的 Shopify Token 缺少 read_products 權限，請先補上後再同步。";
    }
    return raw || "從 Shopify 同步商品失敗";
  }

  async function loadProducts({ silent, countsOnly } = {}) {
    if (state.loadingProducts) {
      state.productsReloadQueued = true;
      return;
    }
    state.loadingProducts = true;
    try {
      const params = new URLSearchParams();
      params.set("status", countsOnly ? "all" : (state.productStatusFilter || "all"));
      if (!countsOnly && state.productSearchQuery) params.set("q", state.productSearchQuery);
      const requests = [api(`/admin/products?${params.toString()}`)];
      if (!countsOnly && (state.productStatusFilter !== "all" || state.productSearchQuery)) {
        requests.push(api("/admin/products?status=all"));
      }
      const [data, allData] = await Promise.all(requests);
      const products = unwrapList(data, ["products", "data", "items"]).map(normalizeProduct).filter((item) => item.variant_id);
      const lookup = allData
        ? unwrapList(allData, ["products", "data", "items"]).map(normalizeProduct).filter((item) => item.variant_id)
        : products;
      if (!countsOnly) state.products = products;
      state.lookupProducts = lookup;
      state.productCounts = productCountsOf(allData || data, lookup);
      if (state.selectedVariantId) {
        const fresh = lookup.find((item) => item.variant_id === state.selectedVariantId)
          || products.find((item) => item.variant_id === state.selectedVariantId);
        if (fresh) state.selectedProduct = fresh;
      }
      if (!countsOnly) {
        renderProductList();
        renderProductEditor();
      } else {
        renderKbBadge();
      }
    } catch (error) {
      if (error.status !== 401 && !silent) showToast(error.message || "商品知識庫載入失敗", "error");
      if (!silent && !countsOnly) {
        state.products = [];
        renderProductList();
      }
    } finally {
      state.loadingProducts = false;
      if (state.productsReloadQueued) {
        state.productsReloadQueued = false;
        loadProducts({ silent: true, countsOnly: state.currentView !== "kb" });
      }
    }
  }

  async function syncProducts() {
    if (state.syncingProducts) return;
    state.syncingProducts = true;
    els.syncProductsBtn.disabled = true;
    els.syncProductsBtn.classList.add("is-loading");
    els.syncProductsBtn.querySelector(".btn-label").textContent = "同步中…";
    els.syncProductsBtn.querySelector(".spinner").hidden = false;
    try {
      const data = await api("/admin/products/sync", { method: "POST", body: {} });
      const synced = Number(data.synced || 0);
      const created = Number(data.created || 0);
      const updated = Number(data.updated || 0);
      if (data.counts) state.productCounts = productCountsOf(data, state.lookupProducts);
      await loadProducts({ silent: true });
      showToast(`已同步 ${synced} 筆（新增 ${created}、更新 ${updated}）`, "success");
    } catch (error) {
      if (error.status !== 401) showToast(syncErrorMessage(error), "error");
    } finally {
      state.syncingProducts = false;
      els.syncProductsBtn.disabled = false;
      els.syncProductsBtn.classList.remove("is-loading");
      els.syncProductsBtn.querySelector(".btn-label").textContent = "從 Shopify 同步商品";
      els.syncProductsBtn.querySelector(".spinner").hidden = true;
    }
  }

  async function saveProduct(status) {
    if (!state.selectedVariantId || state.savingProduct) return;
    const payload = collectEditorPayload(status);
    state.savingProduct = true;
    els.verifyProductBtn.disabled = true;
    els.draftProductBtn.disabled = true;
    try {
      const data = await api(`/admin/products/${encodeURIComponent(state.selectedVariantId)}`, {
        method: "PATCH",
        body: payload,
      });
      const saved = normalizeProduct((data && data.product) || Object.assign({}, state.selectedProduct, payload));
      state.selectedProduct = saved;
      state.selectedVariantId = saved.variant_id || state.selectedVariantId;
      await loadProducts({ silent: true });
      if (status === "verified") {
        const next = nextPendingProduct(state.selectedVariantId);
        if (next) {
          showToast("已儲存並標記已確認，可繼續填寫下一個待填寫規格", "success");
          els.nextPendingBtn.hidden = false;
        } else {
          showToast("已儲存並標記已確認", "success");
        }
      } else {
        showToast("已暫存草稿", "success");
      }
      renderProductEditor();
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "儲存規格失敗", "error");
    } finally {
      state.savingProduct = false;
      els.verifyProductBtn.disabled = false;
      els.draftProductBtn.disabled = false;
    }
  }

  function jumpToNextPending() {
    const next = nextPendingProduct(state.selectedVariantId);
    if (!next) {
      showToast("目前沒有其他待填寫規格", "success");
      return;
    }
    if (state.productStatusFilter === "verified") {
      state.productStatusFilter = "pending";
    }
    const visible = state.products.find((item) => item.variant_id === next.variant_id);
    if (!visible && state.productStatusFilter !== "all") {
      state.productStatusFilter = "pending";
      loadProducts({ silent: true }).then(() => selectProduct(next.variant_id));
      return;
    }
    selectProduct(next.variant_id);
  }

  function openAddProductModal() {
    els.addProductTitleInput.value = "";
    els.addProductVariantInput.value = "";
    els.addProductSkuInput.value = "";
    els.addProductPriceInput.value = "";
    els.addProductStockInput.value = "in_stock";
    els.addProductError.hidden = true;
    els.addProductModal.hidden = false;
    els.addProductTitleInput.focus();
  }

  function closeAddProductModal() {
    if (els.addProductModal) els.addProductModal.hidden = true;
  }

  async function submitAddProduct(event) {
    event.preventDefault();
    const productTitle = els.addProductTitleInput.value.trim();
    if (!productTitle) {
      els.addProductError.hidden = false;
      els.addProductError.textContent = "請填寫商品名稱。";
      return;
    }
    els.addProductSubmit.disabled = true;
    try {
      const data = await api("/admin/products", {
        method: "POST",
        body: {
          product_title: productTitle,
          variant_title: els.addProductVariantInput.value.trim() || undefined,
          sku: els.addProductSkuInput.value.trim() || undefined,
          price: els.addProductPriceInput.value.trim() || undefined,
          inventory_status: els.addProductStockInput.value,
          status: "pending",
          updated_by: rememberedUpdatedBy() || "Elva",
        },
      });
      const created = normalizeProduct((data && data.product) || data);
      closeAddProductModal();
      state.productStatusFilter = "all";
      state.productSearchQuery = "";
      els.productSearch.value = "";
      await loadProducts({ silent: true });
      if (created.variant_id) selectProduct(created.variant_id);
      showToast("已手動新增規格", "success");
    } catch (error) {
      els.addProductError.hidden = false;
      els.addProductError.textContent = error.message || "新增規格失敗";
    } finally {
      els.addProductSubmit.disabled = false;
    }
  }

  function bindEvents() {
    els.loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      login(els.loginPassword.value);
    });

    els.apiBaseApply.addEventListener("click", () => {
      const next = sanitizeApiBase(els.apiBaseInput.value);
      if (!next) {
        setLoginError("請輸入有效的 http(s) API 位址。");
        return;
      }
      state.apiBase = next;
      sessionStorage.setItem(API_OVERRIDE_KEY, next);
      setLoginError("");
      showToast("已更新 API 位址", "success");
    });

    els.logoutBtn.addEventListener("click", logout);
    els.refreshBtn.addEventListener("click", refreshAll);
    els.takeoverBtn.addEventListener("click", toggleTakeover);
    els.createCaseBtn.addEventListener("click", openCreateCaseModal);
    els.saveInstructionBtn.addEventListener("click", saveInstruction);
    els.clearInstructionBtn.addEventListener("click", clearInstruction);
    els.saveCaseNotesBtn.addEventListener("click", saveCaseNotes);
    els.copyCaseIdBtn.addEventListener("click", copyCaseId);
    els.leftTabCases.addEventListener("click", () => setLeftMode("cases"));
    els.leftTabUsers.addEventListener("click", () => setLeftMode("users"));
    els.createCaseCancel.addEventListener("click", closeCreateCaseModal);
    els.createCaseForm.addEventListener("submit", submitCreateCase);
    els.createCaseModal.addEventListener("click", (event) => {
      if (event.target === els.createCaseModal) closeCreateCaseModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      closeCreateCaseModal();
      closeAddProductModal();
    });

    els.caseStatusFilters.addEventListener("click", (event) => {
      const btn = event.target.closest(".status-filter");
      if (!btn) return;
      state.caseStatusFilter = btn.dataset.status || "all";
      loadCases();
    });

    els.userSearch.addEventListener("input", () => {
      window.clearTimeout(state.searchTimer);
      state.searchTimer = window.setTimeout(() => {
        state.searchQuery = els.userSearch.value.trim();
        loadUsers();
      }, SEARCH_DEBOUNCE_MS);
    });

    els.caseSearch.addEventListener("input", () => {
      window.clearTimeout(state.caseSearchTimer);
      state.caseSearchTimer = window.setTimeout(() => {
        state.caseSearchQuery = els.caseSearch.value.trim();
        loadCases();
      }, SEARCH_DEBOUNCE_MS);
    });

    els.mobileTabs.forEach((tab) => {
      tab.addEventListener("click", () => setMobilePanel(tab.dataset.panel));
    });

    els.viewTabInbox.addEventListener("click", () => setCurrentView("inbox"));
    els.viewTabKb.addEventListener("click", () => setCurrentView("kb"));
    els.syncProductsBtn.addEventListener("click", syncProducts);
    els.addProductBtn.addEventListener("click", openAddProductModal);
    els.addProductCancel.addEventListener("click", closeAddProductModal);
    els.addProductForm.addEventListener("submit", submitAddProduct);
    els.addProductModal.addEventListener("click", (event) => {
      if (event.target === els.addProductModal) closeAddProductModal();
    });
    els.kbBackToListBtn.addEventListener("click", () => setKbMobileEditing(false));
    els.kbEditorForm.addEventListener("submit", (event) => {
      event.preventDefault();
      saveProduct("verified");
    });
    els.draftProductBtn.addEventListener("click", () => saveProduct("pending"));
    els.nextPendingBtn.addEventListener("click", jumpToNextPending);
    els.licenseTypeInput.addEventListener("input", refreshLicensePresets);
    els.deadlineInput.addEventListener("input", refreshDeadlinePresets);
    els.updatedByInput.addEventListener("change", () => rememberUpdatedBy(els.updatedByInput.value));

    els.productStatusFilters.addEventListener("click", (event) => {
      const btn = event.target.closest(".status-filter");
      if (!btn) return;
      state.productStatusFilter = btn.dataset.status || "all";
      loadProducts();
    });

    els.productSearch.addEventListener("input", () => {
      window.clearTimeout(state.productSearchTimer);
      state.productSearchTimer = window.setTimeout(() => {
        state.productSearchQuery = els.productSearch.value.trim();
        loadProducts();
      }, SEARCH_DEBOUNCE_MS);
    });
  }

  async function boot() {
    state.apiBase = resolveApiBase();
    els.apiBaseInput.value = state.apiBase;
    bindEvents();
    renderTags();
    setLeftMode("cases");
    setCurrentView("inbox");
    els.updatedByInput.placeholder = "Elva";

    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) {
      state.token = saved;
      try {
        await enterDashboard();
        return;
      } catch (error) {
        if (error.status !== 401) {
          showLogin(error.message || "無法驗證登入狀態。");
          return;
        }
      }
    }
    showLogin("");
  }

  boot();
})();
