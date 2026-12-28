(() => {
  const SESSION_KEY = "dgtwcsbot_admin_session";
  const SESSION_API = "dgtwcsbot_session_api";
  const USER_KEY = "dgtwcsbot_admin_user";
  const API_OVERRIDE_KEY = "dgtwcsbot_admin_api_base";
  const UPDATED_BY_KEY = "dgtwcsbot_kb_updated_by";
  const PROD_HOST = "dgtwcsbot-admindashboard.pages.dev";
  const PREVIEW_HOST = "phase2a-preview.dgtwcsbot-admindashboard.pages.dev";
  const PROD_API = "https://dgtwcsbot.definitegenuinetw.workers.dev";
  const STAGING_API = "https://dgtwcsbot-staging.definitegenuinetw.workers.dev";
  const PERMISSIONS = ["chat", "products", "rules", "users", "analytics"];
  const RULE_CATEGORIES = {
    contact: "客服管道",
    policy: "店鋪政策",
    prohibition: "禁忌紅線",
    faq: "常見問答",
    global_rule: "全域規則",
  };
  const RULE_SOURCES = {
    manual: "手動建立",
    promoted: "單客升級",
    promoted_user_instruction: "單客升級",
    seed: "系統預設",
    user_promote: "單客升級",
    correction: "對話糾正",
    chat_correction: "對話糾正",
    conversation_correction: "對話糾正",
    system: "系統預設",
    default: "系統預設",
  };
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
  const PERSONA_MAX_CHARS = 8000;
  const PERSONA_LOCKED_FALLBACK = [
    "工具呼叫與查單格式",
    "轉人工標記規則",
    "防亂猜底線",
    "唯一 LINE 客服管道與保密紅線已鎖定於程式碼，不會被誤改",
  ];

  const state = {
    apiBase: "",
    token: "",
    adminName: "管理員",
    user: null,
    loginMode: "password",
    lineUsage: { push_count: 0, monthly_limit: 200 },
    rules: [],
    ruleCategoryFilter: "all",
    rulesSubView: "rules",
    editingRuleId: "",
    persona: {
      active: null,
      versions: [],
      defaultContent: "",
      lockedCoreSummary: PERSONA_LOCKED_FALLBACK.slice(),
    },
    personaSavedContent: "",
    personaAvailable: true,
    personaUnavailableMessage: "",
    loadingPersona: false,
    savingPersona: false,
    accounts: [],
    editingAccountId: "",
    userInstructions: [],
    instructionId: "",
    correctionMessage: null,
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
    loginUsername: document.getElementById("loginUsername"),
    loginPassword: document.getElementById("loginPassword"),
    loginError: document.getElementById("loginError"),
    loginSubmit: document.getElementById("loginSubmit"),
    loginTabPassword: document.getElementById("loginTabPassword"),
    loginTabToken: document.getElementById("loginTabToken"),
    tokenLoginForm: document.getElementById("tokenLoginForm"),
    loginToken: document.getElementById("loginToken"),
    tokenLoginError: document.getElementById("tokenLoginError"),
    tokenLoginSubmit: document.getElementById("tokenLoginSubmit"),
    lineUsageBadge: document.getElementById("lineUsageBadge"),
    viewTabRules: document.getElementById("viewTabRules"),
    viewTabAccounts: document.getElementById("viewTabAccounts"),
    viewTabProfit: document.getElementById("viewTabProfit"),
    profitView: document.getElementById("profitView"),
    rulesView: document.getElementById("rulesView"),
    accountsView: document.getElementById("accountsView"),
    userInstructionList: document.getElementById("userInstructionList"),
    addRuleBtn: document.getElementById("addRuleBtn"),
    ruleCategoryFilters: document.getElementById("ruleCategoryFilters"),
    ruleCount: document.getElementById("ruleCount"),
    ruleList: document.getElementById("ruleList"),
    rulesSubTabs: document.getElementById("rulesSubTabs"),
    rulesSubTabRules: document.getElementById("rulesSubTabRules"),
    rulesSubTabPersona: document.getElementById("rulesSubTabPersona"),
    rulesKnowledgePane: document.getElementById("rulesKnowledgePane"),
    personaPane: document.getElementById("personaPane"),
    personaActiveBadge: document.getElementById("personaActiveBadge"),
    personaLockedList: document.getElementById("personaLockedList"),
    personaUnavailable: document.getElementById("personaUnavailable"),
    personaForm: document.getElementById("personaForm"),
    personaTitleInput: document.getElementById("personaTitleInput"),
    personaContentInput: document.getElementById("personaContentInput"),
    personaCharCount: document.getElementById("personaCharCount"),
    personaDirtyHint: document.getElementById("personaDirtyHint"),
    personaUnsavedBadge: document.getElementById("personaUnsavedBadge"),
    personaSaveBtn: document.getElementById("personaSaveBtn"),
    personaResetBtn: document.getElementById("personaResetBtn"),
    personaVersionCount: document.getElementById("personaVersionCount"),
    personaVersionList: document.getElementById("personaVersionList"),
    addAccountBtn: document.getElementById("addAccountBtn"),
    accountCount: document.getElementById("accountCount"),
    accountList: document.getElementById("accountList"),
    ruleModal: document.getElementById("ruleModal"),
    ruleModalTitle: document.getElementById("ruleModalTitle"),
    ruleForm: document.getElementById("ruleForm"),
    ruleTitleInput: document.getElementById("ruleTitleInput"),
    ruleCategoryInput: document.getElementById("ruleCategoryInput"),
    ruleContentInput: document.getElementById("ruleContentInput"),
    ruleActiveInput: document.getElementById("ruleActiveInput"),
    ruleFormError: document.getElementById("ruleFormError"),
    ruleCancelBtn: document.getElementById("ruleCancelBtn"),
    ruleSubmitBtn: document.getElementById("ruleSubmitBtn"),
    correctionModal: document.getElementById("correctionModal"),
    correctionExpand: document.getElementById("correctionExpand"),
    correctionGlobalOption: document.getElementById("correctionGlobalOption"),
    correctionScopeHint: document.getElementById("correctionScopeHint"),
    correctionOriginal: document.getElementById("correctionOriginal"),
    correctionForm: document.getElementById("correctionForm"),
    correctionGlobalFields: document.getElementById("correctionGlobalFields"),
    correctionTitleInput: document.getElementById("correctionTitleInput"),
    correctionCategoryInput: document.getElementById("correctionCategoryInput"),
    correctionTextInput: document.getElementById("correctionTextInput"),
    correctionError: document.getElementById("correctionError"),
    correctionCancelBtn: document.getElementById("correctionCancelBtn"),
    correctionSubmitBtn: document.getElementById("correctionSubmitBtn"),
    accountModal: document.getElementById("accountModal"),
    accountModalTitle: document.getElementById("accountModalTitle"),
    accountForm: document.getElementById("accountForm"),
    accountUsernameInput: document.getElementById("accountUsernameInput"),
    accountDisplayNameInput: document.getElementById("accountDisplayNameInput"),
    accountPasswordInput: document.getElementById("accountPasswordInput"),
    accountPasswordLabel: document.getElementById("accountPasswordLabel"),
    accountRoleInput: document.getElementById("accountRoleInput"),
    accountActiveInput: document.getElementById("accountActiveInput"),
    accountFormError: document.getElementById("accountFormError"),
    accountCancelBtn: document.getElementById("accountCancelBtn"),
    accountSubmitBtn: document.getElementById("accountSubmitBtn"),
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
    pushOpen: document.getElementById("pushOpen"),
    pushModal: document.getElementById("pushModal"),
    pushHeading: document.getElementById("pushHeading"),
    pushStep: document.getElementById("pushStep"),
    pushName: document.getElementById("pushName"),
    pushSuffix: document.getElementById("pushSuffix"),
    pushCompose: document.getElementById("pushCompose"),
    pushText: document.getElementById("pushText"),
    pushCount: document.getElementById("pushCount"),
    pushReview: document.getElementById("pushReview"),
    pushPreview: document.getElementById("pushPreview"),
    pushRemaining: document.getElementById("pushRemaining"),
    pushConfirm: document.getElementById("pushConfirm"),
    pushError: document.getElementById("pushError"),
    pushBack: document.getElementById("pushBack"),
    pushNext: document.getElementById("pushNext"),
    takeoverBtn: document.getElementById("takeoverBtn"),
    messageFeed: document.getElementById("messageFeed"),
    caseFollowup: document.getElementById("caseFollowup"),
    activeCaseId: document.getElementById("activeCaseId"),
    copyCaseIdBtn: document.getElementById("copyCaseIdBtn"),
    activeCaseBadges: document.getElementById("activeCaseBadges"),
    activeCaseSummary: document.getElementById("activeCaseSummary"),
    resolutionResult: document.getElementById("resolutionResult"),
    aiHandoff: document.getElementById("aiHandoff"),
    handoffStatus: document.getElementById("handoffStatus"),
    privateCaseNotes: document.getElementById("privateCaseNotes"),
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
      if (url.href !== url.origin + "/" || url.username || url.password) return "";
      if (url.origin === defaultApiBase()) return url.origin;
      const loopback = host => ["localhost", "127.0.0.1", "[::1]"].includes(host);
      if (loopback(location.hostname) && loopback(url.hostname) &&
          ["http:", "https:"].includes(url.protocol)) return url.origin;
      return "";
    } catch {
      return "";
    }
  }

  function defaultApiBase() {
    if (location.origin === "https://" + PROD_HOST) return PROD_API;
    if (location.hostname === PREVIEW_HOST) return STAGING_API;
    return STAGING_API;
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
    sessionStorage.removeItem(API_OVERRIDE_KEY);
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

  function persistSession(token, user) {
    state.token = String(token || "");
    state.user = user || null;
    sessionStorage.setItem(SESSION_KEY, state.token);
    sessionStorage.setItem(SESSION_API, state.apiBase);
    if (user) sessionStorage.setItem(USER_KEY, JSON.stringify(user));
    else sessionStorage.removeItem(USER_KEY);
  }

  function clearSession() {
    closeProfit();
    els.viewTabProfit.hidden = true;
    state.token = "";
    state.user = null;
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_API);
    sessionStorage.removeItem(USER_KEY);
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(USER_KEY);
  }

  function isOwnerUser(user) {
    const src = user || state.user || {};
    return src.role === "owner" || src.is_master === true || src.isMaster === true;
  }

  function permissionList(user) {
    const src = user || state.user;
    if (!src) return PERMISSIONS.slice();
    if (isOwnerUser(src)) return PERMISSIONS.slice();
    const raw = src.permissions;
    if (Array.isArray(raw)) return raw.map((item) => String(item));
    if (raw && typeof raw === "object") return PERMISSIONS.filter((key) => raw[key] === true);
    if (!src.role && !src.permissions) return PERMISSIONS.slice();
    return [];
  }

  function hasPermission(permission) {
    if (!state.user) return true;
    if (isOwnerUser()) return true;
    if (permission === "users") return permissionList().includes("users") || state.user.role === "owner";
    return permissionList().includes(permission);
  }

  function normalizeAdminUser(raw) {
    const src = raw || {};
    const permissions = Array.isArray(src.permissions)
      ? src.permissions.map((item) => String(item))
      : permissionList(src);
    return {
      id: String(src.id || src.user_id || src.userId || src.username || ""),
      username: String(src.username || src.name || ""),
      display_name: String(src.display_name || src.displayName || src.name || src.username || "管理員"),
      role: String(src.role || (src.is_master || src.isMaster ? "owner" : "admin")),
      profitOwner: src.role === "owner" && src.is_master !== true && src.isMaster !== true &&
        src.is_active === true && src.active !== false && /^[1-9]\d*$/.test(String(src.id || "")),
      permissions,
      is_active: src.is_active !== false && src.active !== false,
      is_master: src.is_master === true || src.isMaster === true,
    };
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
      loadLineUsage({ silent: true });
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
        signal: options.signal,
        redirect: "error",
        cache: "no-store",
        referrerPolicy: "no-referrer",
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

    if (response.status === 401 && options.auth !== false && path !== "/admin/login" && path !== "/admin/auth/login") {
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
    caseEditor = null;
    els.caseNotes.value = els.resolutionResult.value = els.aiHandoff.value = "";
    stopTimers();
    closeCreateCaseModal();
    closeAddProductModal();
    closeRuleModal();
    closeCorrectionModal();
    closePush();
    closeAccountModal();
    els.appView.hidden = true;
    els.loginView.hidden = false;
    els.apiBaseInput.value = state.apiBase;
    setLoginError(message || "");
    setTokenLoginError("");
    els.loginPassword.value = "";
    els.loginToken.value = "";
    refreshPasskeys();
    setLoginMode(state.loginMode, Boolean(message) || document.getElementById("passkeyEntry").hidden);
  }

  function showApp() {
    els.toast.hidden = true;
    els.loginPassword.value = "";
    els.loginToken.value = "";
    refreshPasskeys();
    els.loginView.hidden = true;
    els.appView.hidden = false;
    els.adminName.textContent = `${state.adminName}${state.user && state.user.role ? `（${state.user.role}）` : ""}`;
    applyPermissionTabs();
    setLeftMode(state.leftMode);
    setMobilePanel("users");
    setCurrentView(firstAllowedView(state.currentView));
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
      id: String(msg.id || msg.message_id || msg.messageId || ""),
      handoffContext: (msg.messageType || msg.message_type) === "ai_handoff_context",
      resolvedContext: (msg.messageType || msg.message_type) === "ai_resolved_context",
      role: roleRaw === "operator" ? "operator" : isAi ? "assistant" : "user",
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
      id: String(src.id || src.instruction_id || src.instructionId || ""),
      title: String(src.title || ""),
      tags,
      instructionText,
      updatedAt: src.updatedAt || src.lastUpdatedAt || src.savedAt || src.updated_at || "",
      hasInstruction: src.hasInstruction === true || src.applied === true || tags.length > 0 || Boolean(instructionText),
    };
  }

  function collectUserInstructions(data) {
    const list = unwrapList(data, ["instructions", "items"]);
    if (list.length) return list.map(normalizeInstruction).filter((item) => item.id || item.instructionText);
    const single = normalizeInstruction(data);
    return single.hasInstruction || single.id ? [single] : [];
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
      resolution_result: String(item.resolutionResult ?? item.resolution_result ?? ""),
      ai_handoff: String(item.aiHandoff ?? item.ai_handoff ?? ""),
      ai_handoff_at: item.aiHandoffAt ?? item.ai_handoff_at ?? null,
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

  let caseEditor = null;

  function updateHandoffStatus() {
    const item = state.selectedCase;
    if (!item || !caseEditor) return;
    const dirty = caseEditor.dirty;
    const conflict = dirty && caseEditor.version !== item.updated_at;
    els.handoffStatus.classList.toggle("is-dirty", dirty);
    els.handoffStatus.textContent = conflict ? "案件有新版本。請先複製草稿，重新選取案件後核對。"
      : dirty ? "尚未儲存。按下結案也會一起儲存。"
      : !(item.resolution_result || item.ai_handoff) ? "未填寫時，結案後只提供案件狀態。"
      : item.status === "resolved" ? "已儲存 · AI 會參考最近一次結案的交接。"
      : "已儲存 · 結案後生效。";
  }

  function markCaseDirty() {
    if (!caseEditor) return;
    caseEditor.dirty = true;
    updateHandoffStatus();
  }

  function canLeaveCase() {
    if (caseEditor?.saving) return false;
    if (caseEditor?.dirty && !window.confirm("尚有未儲存的案件內容，確定要放棄修改嗎？")) return false;
    caseEditor = null;
    return true;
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
    const changed = caseEditor?.id !== item.case_id;
    if (changed || (!caseEditor.dirty && !caseEditor.saving && caseEditor.version !== item.updated_at)) {
      caseEditor = { id: item.case_id, version: item.updated_at, dirty: false, saving: false };
      els.caseNotes.value = item.internal_notes;
      els.resolutionResult.value = item.resolution_result;
      els.aiHandoff.value = item.ai_handoff;
      if (changed) {
        els.privateCaseNotes.open = false;
        els.releaseAiOnResolve.checked = true;
      }
    }
    updateHandoffStatus();
    for (const el of [els.caseNotes, els.resolutionResult, els.aiHandoff, els.saveCaseNotesBtn, els.releaseAiOnResolve]) {
      el.disabled = caseEditor.saving;
    }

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
      btn.disabled = caseEditor.saving;
      btn.addEventListener("click", handler);
      els.caseStatusActions.appendChild(btn);
    };

    if (item.status === "open") {
      addAction("接手處理", "btn-primary", () => updateCaseStatus("in_progress"));
      addAction("儲存並結案", "btn-success", () => updateCaseStatus("resolved"));
    } else if (item.status === "in_progress") {
      addAction("儲存並結案", "btn-success", () => updateCaseStatus("resolved"));
    } else {
      addAction("重新開啟", "btn-secondary", () => updateCaseStatus("open"));
    }

    els.releaseAiWrap.hidden = item.status === "resolved";
  }

  let pushDraft = null;

  function canPush() {
    return state.user?.role === "owner" && state.selectedUser?.userId === state.selectedUserId
      && /^U[0-9a-f]{32}$/.test(state.selectedUserId);
  }

  function fitPush() {
    const vp = window.visualViewport;
    if (!vp) return;
    els.pushModal.style.top = vp.offsetTop + "px";
    els.pushModal.style.bottom = (window.innerHeight - vp.height - vp.offsetTop) + "px";
    els.pushModal.style.maxHeight = Math.max(160, vp.height - 24) + "px";
  }

  function closePush() {
    pushDraft = null;
    window.visualViewport?.removeEventListener("resize", fitPush);
    window.visualViewport?.removeEventListener("scroll", fitPush);
    els.pushModal.close();
    els.pushText.value = "";
    els.pushPreview.textContent = "";
    els.pushName.textContent = "";
    els.pushSuffix.textContent = "";
  }

  function renderPush() {
    const d = pushDraft;
    const review = Boolean(d.requestId);
    els.pushHeading.textContent = review ? "確認發送" : "發送 LINE 訊息";
    els.pushStep.textContent = review ? "2 / 2" : "1 / 2";
    els.pushCompose.hidden = review;
    els.pushReview.hidden = !review;
    els.pushCount.textContent = els.pushText.value.length + " / 5000";
    els.pushText.disabled = d.busy;
    els.pushConfirm.disabled = d.busy || d.uncertain;
    els.pushBack.textContent = d.uncertain ? "關閉" : review ? "返回修改" : "取消";
    els.pushBack.disabled = d.busy;
    els.pushNext.hidden = d.uncertain;
    els.pushNext.disabled = d.busy || (review ? !els.pushConfirm.checked : !els.pushText.value.trim());
    els.pushNext.textContent = review ? (d.busy ? "發送中…" : "確認發送 1 則") : (d.busy ? "查詢中…" : "預覽並查詢額度");
  }

  function openPush() {
    if (!canPush() || pushDraft) return;
    pushDraft = { userId: state.selectedUserId, busy: false, uncertain: false };
    els.pushName.textContent = displayNameOf(state.selectedUser);
    els.pushSuffix.textContent = "尾碼 " + pushDraft.userId.slice(-6);
    els.pushConfirm.checked = false;
    els.pushError.hidden = true;
    renderPush();
    els.pushModal.showModal();
    fitPush();
    window.visualViewport?.addEventListener("resize", fitPush);
    window.visualViewport?.addEventListener("scroll", fitPush);
  }

  async function advancePush() {
    const d = pushDraft;
    if (!d || d.busy || d.uncertain) return;
    if (!canPush() || d.userId !== state.selectedUserId) {
      closePush();
      showToast("對話或帳號已變更，請重新選擇客人。", "error");
      return;
    }
    const review = Boolean(d.requestId);
    if (review && !els.pushConfirm.checked) return;
    if (!review) d.text = els.pushText.value.trim();
    if (!d.text || d.text.length > 5000) return;
    const body = { userId: d.userId, text: d.text };
    if (review) Object.assign(body, { requestId: d.requestId, confirm: true });
    d.busy = true;
    els.pushError.hidden = true;
    renderPush();
    try {
      const result = await api("/admin/line-push/" + (review ? "send" : "preview"), { method: "POST", body });
      if (d !== pushDraft) return;
      if (!review) {
        if (!result.ok || result.userId !== d.userId || !result.requestId || !(result.remaining > 0)) throw new Error();
        d.requestId = result.requestId;
        els.pushName.textContent = result.displayName || els.pushName.textContent;
        els.pushPreview.textContent = d.text;
        els.pushRemaining.textContent = result.remaining + " / " + result.limit + " 則";
        els.pushConfirm.checked = false;
        els.pushModal.querySelector(".push-scroll").scrollTop = 0;
        return;
      }
      if (!result.accepted) throw new Error();
      closePush();
      showToast(result.historyPending ? "LINE 已受理，紀錄待核對，請勿重送。" : "LINE 已受理訊息。", result.historyPending ? "error" : "success");
      loadLineUsage({ silent: true });
      loadConversation({ silent: true, preserveScroll: false });
      loadUsers({ silent: true });
    } catch (err) {
      if (d !== pushDraft) return;
      d.uncertain = review && (!err.status || err.status >= 500);
      if (!d.uncertain) d.requestId = null;
      els.pushError.hidden = false;
      els.pushError.textContent = d.uncertain ? "結果待確認，請先查看 LINE 官方帳號，勿重複發送。"
        : err.data?.error || "無法完成查詢，請稍後再試。";
    } finally {
      if (d === pushDraft) {
        d.busy = false;
        renderPush();
      }
    }
  }

  function renderChatHeader() {
    els.pushOpen.hidden = !canPush();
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
      wrap.className = msg.role === "operator" ? "msg msg-ai msg-operator" : msg.role === "assistant" ? "msg msg-ai" : "msg msg-user";

      const meta = document.createElement("div");
      meta.className = "msg-meta";
      if (msg.role === "assistant") {
        meta.textContent = msg.instructionApplied
          ? "DeepSeek AI（已依右側新指示即時調整回覆）"
          : "DeepSeek AI（預設風格）";
        if (msg.handoffContext) {
          meta.textContent = "DeepSeek AI · 已帶入人工交接" + (msg.instructionApplied ? "及單客指令" : "");
        } else if (msg.resolvedContext) {
          meta.textContent = "DeepSeek AI · 已帶入結案狀態" + (msg.instructionApplied ? "及單客指令" : "");
        }
      } else {
        meta.textContent = msg.role === "operator" ? "人工發送 · LINE Push" : "客人";
      }

      const bubble = document.createElement("div");
      bubble.className = "bubble";
      bubble.textContent = msg.content;

      wrap.append(meta, bubble);

      if (msg.role === "assistant") {
        const correctBtn = document.createElement("button");
        correctBtn.type = "button";
        correctBtn.className = "msg-correct-btn";
        correctBtn.textContent = "糾正這則回覆";
        correctBtn.addEventListener("click", () => openCorrectionModal(msg));
        wrap.appendChild(correctBtn);
      }

      const time = formatTime(msg.timestamp);
      if (time) {
        const stamp = document.createElement("div");
        stamp.className = "msg-meta";
        stamp.textContent = time;
        wrap.appendChild(stamp);
      }

      if (msg.receivedWhilePaused && msg.role === "user") {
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
    renderUserInstructions();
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
        if (fresh && fresh.updated_at >= state.selectedCase.updated_at) state.selectedCase = fresh;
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
    const targetId = state.selectedUserId;
    state.loadingChat = true;
    try {
      const data = await api(`/admin/users/${encodeURIComponent(targetId)}/messages?limit=200`);
      if (targetId !== state.selectedUserId) return;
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
      if (targetId !== state.selectedUserId && state.selectedUserId) loadConversation({ silent: true });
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
      state.instructionId = instruction.id;
      state.userInstructions = collectUserInstructions(data);
      if (state.selectedUser) state.selectedUser.hasInstruction = instruction.hasInstruction;
      renderTags();
      renderInstructionStatus();
      renderUserInstructions();
      renderUsers();
      renderChatHeader();
      els.instructionText.value = state.instructionText;
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "指示載入失敗", "error");
    }
  }

  async function selectUser(userId) {
    if (!canLeaveCase()) return;
    const user = ensureUser(userId);
    if (!user || !user.userId) return;
    state.selectedUserId = userId;
    state.selectedUser = user;
    state.messages = [];
    state.tags = [];
    state.instructionText = "";
    state.instructionId = "";
    state.userInstructions = [];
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
      if (!canLeaveCase()) return;
      state.selectedCase = item;
      state.selectedCaseId = item.case_id;
      const user = ensureUser(item.user_id, item);
      state.selectedUserId = user.userId;
      state.selectedUser = user;
      state.messages = [];
      state.tags = [];
      state.instructionText = "";
      state.instructionId = "";
      state.userInstructions = [];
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
    if (paused && (caseEditor?.dirty || caseEditor?.saving)) {
      showToast("請先儲存交接或選擇「儲存並結案」，再恢復 AI。", "error");
      setMobilePanel("intervene");
      return;
    }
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
      await Promise.all([loadUsers({ silent: true }), loadLineUsage({ silent: true })]);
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
      const instruction = normalizeInstruction(Object.assign({}, payload, data, data && data.instruction));
      state.tags = instruction.tags.filter((tag) => TONE_TAGS.includes(tag) || payload.tags.includes(tag));
      state.instructionText = instruction.instructionText || payload.instructionText;
      state.instructionUpdatedAt = instruction.updatedAt || Date.now();
      state.hasInstruction = true;
      state.instructionId = instruction.id || state.instructionId;
      state.userInstructions = collectUserInstructions(data).length ? collectUserInstructions(data) : [Object.assign({}, instruction, { instructionText: state.instructionText, hasInstruction: true })];
      if (state.selectedUser) state.selectedUser.hasInstruction = true;
      const listed = state.users.find((user) => user.userId === state.selectedUserId);
      if (listed) listed.hasInstruction = true;
      renderAll();
      renderUserInstructions();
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
      state.instructionId = "";
      state.userInstructions = [];
      if (state.selectedUser) state.selectedUser.hasInstruction = false;
      const listed = state.users.find((user) => user.userId === state.selectedUserId);
      if (listed) listed.hasInstruction = false;
      renderAll();
      renderUserInstructions();
      showToast("已清除自訂，恢復店舖預設 AI 風格", "success");
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "清除指示失敗", "error");
    } finally {
      els.clearInstructionBtn.disabled = false;
    }
  }

  async function updateCaseStatus(status) {
    const editor = caseEditor;
    if (!editor || editor.saving || editor.id !== state.selectedCaseId) return;
    const body = {
      status,
      expected_updated_at: editor.version,
      internal_notes: els.caseNotes.value,
      resolution_result: els.resolutionResult.value.trim(),
      ai_handoff: els.aiHandoff.value.trim(),
      release_ai: status === "resolved" && els.releaseAiOnResolve.checked,
    };
    editor.saving = true;
    renderCaseFollowup();
    try {
      const data = await api(`/admin/cases/${encodeURIComponent(editor.id)}`, { method: "PATCH", body });
      if (editor !== caseEditor) return;
      if (!data.ok || !data.case || data.case.resolutionResult !== body.resolution_result ||
          data.case.aiHandoff !== body.ai_handoff) throw new Error("無法確認交接內容已儲存，請核對案件。");
      state.selectedCase = normalizeCase(data.case);
      editor.dirty = false;
      if (body.release_ai && state.selectedUser?.userId === state.selectedCase.user_id) {
        state.selectedUser.mode = "normal";
        const listed = state.users.find((user) => user.userId === state.selectedUserId);
        if (listed) listed.mode = "normal";
      }
      showToast(status === "resolved" ? "交接已儲存，案件已結案" : status === "in_progress" ? "已接手處理"
        : status === "open" ? "案件已重新開啟" : "已儲存交接與備註", "success");
      loadCases({ silent: true });
      if (status) loadUsers({ silent: true });
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "儲存失敗，請核對後再試。", "error");
    } finally {
      editor.saving = false;
      if (editor === caseEditor) renderChatHeader();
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
    if (state.currentView === "profit" && canSeeProfit()) {
      await disposeProfit?.refresh();
      return;
    }
    await loadLineUsage({ silent: true });
    if (state.currentView === "kb") {
      await loadProducts();
      showToast("已重新整理商品知識庫", "success");
      return;
    }
    if (state.currentView === "rules") {
      if (state.rulesSubView === "persona" && isOwnerUser()) {
        await loadPersona();
        showToast("已重新整理人設與語氣設定", "success");
        return;
      }
      await loadStoreRules();
      showToast("已重新整理店鋪規則", "success");
      return;
    }
    if (state.currentView === "accounts") {
      await loadAccounts();
      showToast("已重新整理帳號列表", "success");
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

  async function loginWithAuth(body) {
    try {
      return await api("/admin/auth/login", {
        method: "POST",
        auth: false,
        body,
      });
    } catch (error) {
      if (error.status !== 404) throw error;
      if (body.token) {
        return api("/admin/login", {
          method: "POST",
          auth: false,
          body: { password: body.token },
        });
      }
      return api("/admin/login", {
        method: "POST",
        auth: false,
        body: { username: body.username, password: body.password },
      });
    }
  }

  async function finishLogin(data) {
    const token = data.token || data.sessionToken || data.accessToken;
    if (!token) throw new Error("登入成功但未取得工作階段憑證。");
    persistSession(token, data.user ? normalizeAdminUser(data.user) : null);
    try {
      await enterDashboard();
    } catch (error) {
      clearSession();
      throw error;
    }
  }

  async function login(username, password) {
    setLoginError("");
    els.loginSubmit.disabled = true;
    try {
      const data = await loginWithAuth({ username, password });
      await finishLogin(data);
    } catch (error) {
      clearSession();
      setLoginError(error.status === 401 ? "帳號或密碼不正確，請再試一次。" : (error.message || "登入失敗"));
    } finally {
      els.loginSubmit.disabled = false;
    }
  }

  async function loginWithToken(tokenValue) {
    setTokenLoginError("");
    els.tokenLoginSubmit.disabled = true;
    try {
      const data = await loginWithAuth({ token: tokenValue });
      await finishLogin(data);
    } catch (error) {
      clearSession();
      setTokenLoginError(error.status === 401 ? "Master Token 不正確，請再試一次。" : (error.message || "登入失敗"));
    } finally {
      els.tokenLoginSubmit.disabled = false;
    }
  }

  async function logout() {
    try {
      if (state.token) {
        try {
          await api("/admin/auth/logout", { method: "POST" });
        } catch (error) {
          if (error.status === 404) await api("/admin/logout", { method: "POST" });
        }
      }
    } catch {
      // Local session is cleared even if the logout request fails.
    }
    finishLogout();
  }

  function finishLogout() {
    stopTimers();
    clearSession();
    state.users = [];
    state.cases = [];
    state.selectedUserId = "";
    state.selectedUser = null;
    state.selectedCaseId = "";
    state.selectedCase = null;
    state.messages = [];
    state.userInstructions = [];
    resetProductState();
    resetPersonaState();
    setCurrentView("inbox");
    state.loginMode = "password";
    showLogin("");
    showToast("已登出", "success");
  }

  async function fetchCurrentUser() {
    try {
      return await api("/admin/auth/me");
    } catch (error) {
      if (error.status === 404) return api("/admin/me");
      throw error;
    }
  }

  async function enterDashboard() {
    const me = await fetchCurrentUser();
    const user = normalizeAdminUser((me && me.user) || me);
    state.user = user;
    persistSession(state.token, user);
    state.adminName = String(user.display_name || me.name || me.adminName || me.displayName || me.username || "管理員");
    showApp();
    const jobs = [loadLineUsage({ silent: true })];
    if (hasPermission("chat")) jobs.push(loadUsers(), loadCases());
    if (hasPermission("products")) jobs.push(loadProducts({ silent: true, countsOnly: true }));
    if (hasPermission("rules")) jobs.push(loadStoreRules({ silent: true }));
    if (isOwnerUser()) jobs.push(loadPersona({ silent: true }));
    await Promise.all(jobs);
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

  function firstAllowedView(preferred) {
    if (preferred === "profit" && canSeeProfit()) return preferred;
    const order = [
      ["inbox", "chat"],
      ["kb", "products"],
      ["rules", "rules"],
      ["accounts", "users"],
    ];
    const wanted = order.find((item) => item[0] === preferred);
    if (wanted && hasPermission(wanted[1])) return preferred;
    const fallback = order.find((item) => hasPermission(item[1]));
    return fallback ? fallback[0] : "inbox";
  }

  function applyPermissionTabs() {
    els.viewTabProfit.hidden = !canSeeProfit();
    const map = [
      [els.viewTabInbox, "chat"],
      [els.viewTabKb, "products"],
      [els.viewTabRules, "rules"],
      [els.viewTabAccounts, "users"],
    ];
    map.forEach(([tab, permission]) => {
      if (!tab) return;
      tab.hidden = !hasPermission(permission);
    });
    applyPersonaGating();
  }

  let disposeProfit;
  function canSeeProfit() {
    return state.user?.role === "owner" && state.user.profitOwner === true;
  }

  function closeProfit() {
    disposeProfit?.();
    disposeProfit = null;
    els.profitView.hidden = true;
    els.profitView.replaceChildren();
  }

  function setCurrentView(view) {
    if (
      state.currentView === "rules"
      && view !== "rules"
      && state.rulesSubView === "persona"
      && !confirmDiscardPersonaDraft()
    ) {
      return;
    }
    const next = firstAllowedView(view);
    state.currentView = next;
    const tabs = [
      [els.viewTabInbox, "inbox"],
      [els.viewTabKb, "kb"],
      [els.viewTabRules, "rules"],
      [els.viewTabAccounts, "accounts"],
      [els.viewTabProfit, "profit"],
    ];
    tabs.forEach(([tab, name]) => {
      if (!tab) return;
      const active = next === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
    els.inboxView.hidden = next !== "inbox";
    els.kbView.hidden = next !== "kb";
    els.rulesView.hidden = next !== "rules";
    els.accountsView.hidden = next !== "accounts";
    if (next === "profit" && canSeeProfit()) {
      els.profitView.hidden = false;
      disposeProfit ??= window.createProfitView(els.profitView);
    } else closeProfit();
    const hints = {
      profit: "店主專區・Shopify 獨立驗證",
      inbox: "管理 LINE 對話與 AI 回覆",
      kb: "填寫授權、期限與發貨映像",
      rules: state.rulesSubView === "persona" && isOwnerUser()
        ? "僅限老闆調整全店人設與語氣"
        : "管理全店規則與全域知識",
      accounts: "管理後台帳號與權限",
    };
    els.topbarHint.textContent = hints[next] || hints.inbox;
    closeCreateCaseModal();
    if (next === "kb") loadProducts();
    if (next === "rules") {
      applyPersonaGating();
      if (state.rulesSubView === "persona" && isOwnerUser()) loadPersona();
      else loadStoreRules();
    }
    if (next === "accounts") loadAccounts();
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
    const updatedBy = els.updatedByInput.value.trim() || rememberedUpdatedBy() || "管理員";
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
          updated_by: rememberedUpdatedBy() || "管理員",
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

  function setLoginErrorTarget(node, message) {
    if (!node) return;
    if (!message) {
      node.hidden = true;
      node.textContent = "";
      return;
    }
    node.hidden = false;
    node.textContent = message;
  }

  function setTokenLoginError(message) {
    setLoginErrorTarget(els.tokenLoginError, message);
  }

  function setLoginMode(mode, focusField = true) {
    state.loginMode = mode === "token" ? "token" : "password";
    const tokenMode = state.loginMode === "token";
    els.loginTabPassword.classList.toggle("is-active", !tokenMode);
    els.loginTabToken.classList.toggle("is-active", tokenMode);
    els.loginTabPassword.setAttribute("aria-selected", tokenMode ? "false" : "true");
    els.loginTabToken.setAttribute("aria-selected", tokenMode ? "true" : "false");
    els.loginForm.hidden = tokenMode;
    els.tokenLoginForm.hidden = !tokenMode;
    if (!focusField) return;
    if (tokenMode) els.loginToken.focus();
    else els.loginUsername.focus();
  }

  function formatTaipeiTime(value) {
    const date = toDate(value);
    if (!date) return "";
    return new Intl.DateTimeFormat("zh-TW", {
      timeZone: "Asia/Taipei",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(date);
  }

  function renderLineUsage() {
    const count = Number(state.lineUsage.push_count || 0);
    const limit = Number(state.lineUsage.monthly_limit || 200) || 200;
    const ratio = limit > 0 ? count / limit : 0;
    els.lineUsageBadge.textContent = `本站 Push ${count} / ${limit}`;
    els.lineUsageBadge.classList.toggle("is-warn", ratio >= 0.75 && ratio < 0.9);
    els.lineUsageBadge.classList.toggle("is-danger", ratio >= 0.9);
    els.lineUsageBadge.classList.toggle("pill-green", ratio < 0.75);
  }

  async function loadLineUsage({ silent } = {}) {
    try {
      const data = await api("/admin/line-usage");
      const src = (data && (data.usage || data.data || data)) || {};
      state.lineUsage = {
        push_count: Number(src.push_count || src.pushCount || src.used || 0),
        monthly_limit: Number(src.monthly_limit || src.monthlyLimit || src.limit || 200),
      };
      renderLineUsage();
    } catch (error) {
      if (error.status !== 401 && !silent) showToast(error.message || "LINE Push 額度載入失敗", "error");
    }
  }

  function renderUserInstructions() {
    if (!els.userInstructionList) return;
    clearNode(els.userInstructionList);
    const items = state.userInstructions.length
      ? state.userInstructions
      : (state.hasInstruction ? [{ id: state.instructionId, instructionText: state.instructionText, tags: state.tags }] : []);
    if (!items.length) {
      const empty = document.createElement("p");
      empty.className = "case-notes-help";
      empty.textContent = "這位客人目前沒有已儲存的長期指示。";
      els.userInstructionList.appendChild(empty);
      return;
    }
    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "instruction-item";
      const top = document.createElement("div");
      top.className = "instruction-item-top";
      const title = document.createElement("strong");
      title.textContent = item.title || "單客長期指示";
      top.appendChild(title);
      const text = document.createElement("p");
      text.className = "instruction-item-text";
      const bits = [];
      if (item.tags && item.tags.length) bits.push(item.tags.join("、"));
      if (item.instructionText) bits.push(item.instructionText);
      text.textContent = bits.join("\n") || "（尚無文字內容）";
      const actions = document.createElement("div");
      actions.className = "instruction-item-actions";
      const promoteBtn = document.createElement("button");
      promoteBtn.type = "button";
      promoteBtn.className = "btn btn-secondary";
      promoteBtn.textContent = "升級為全域規則";
      promoteBtn.disabled = !item.id;
      promoteBtn.addEventListener("click", () => promoteInstruction(item.id));
      actions.appendChild(promoteBtn);
      card.append(top, text, actions);
      els.userInstructionList.appendChild(card);
    });
  }

  async function promoteInstruction(instructionId) {
    if (!instructionId) {
      showToast("這則指示尚未取得編號，請先重新儲存後再升級。", "error");
      return;
    }
    try {
      await api(`/admin/instructions/${encodeURIComponent(instructionId)}/promote`, { method: "POST", body: {} });
      showToast("已升級為全域規則", "success");
      if (hasPermission("rules")) await loadStoreRules({ silent: true });
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "升級全域規則失敗", "error");
    }
  }

  function normalizeRule(raw) {
    const item = raw || {};
    const category = String(item.category || "global_rule");
    return {
      id: String(item.id || item.rule_id || item.ruleId || ""),
      title: String(item.title || "未命名規則"),
      category: RULE_CATEGORIES[category] ? category : "global_rule",
      content: String(item.content || item.body || item.rule_text || item.text || item.instructionText || ""),
      is_active: item.is_active !== false && item.active !== false,
      source: String(item.source_type || item.source || "manual"),
      updated_at: item.updated_at || item.updatedAt || item.created_at || "",
    };
  }

  function sourceLabel(source) {
    return RULE_SOURCES[source] || source || "手動建立";
  }

  function renderStoreRules() {
    if (!els.ruleList) return;
    clearNode(els.ruleList);
    Array.from(els.ruleCategoryFilters.querySelectorAll(".status-filter")).forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.category === state.ruleCategoryFilter);
    });
    const list = state.rules.filter((item) => state.ruleCategoryFilter === "all" || item.category === state.ruleCategoryFilter);
    els.ruleCount.textContent = `${list.length} 則`;
    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state compact";
      empty.textContent = "目前沒有符合的規則。";
      els.ruleList.appendChild(empty);
      return;
    }
    list.forEach((item) => {
      const row = document.createElement("article");
      row.className = "rule-row";
      const top = document.createElement("div");
      top.className = "rule-row-top";
      const title = document.createElement("div");
      title.className = "rule-title";
      title.textContent = item.title;
      const toggle = document.createElement("label");
      toggle.className = "switch-wrap";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = item.is_active;
      checkbox.addEventListener("change", () => toggleRuleActive(item.id, checkbox.checked));
      toggle.append(checkbox, document.createTextNode(item.is_active ? "啟用中" : "已停用"));
      top.append(title, toggle);

      const badges = document.createElement("div");
      badges.className = "user-badges";
      badges.append(
        makeBadge(RULE_CATEGORIES[item.category] || item.category, "badge badge-blue"),
        makeBadge(sourceLabel(item.source), "badge badge-purple"),
        makeBadge(item.is_active ? "啟用" : "停用", item.is_active ? "badge badge-green" : "badge badge-amber")
      );

      const content = document.createElement("p");
      content.className = "rule-content";
      content.textContent = item.content || "尚無內容";

      const time = document.createElement("p");
      time.className = "case-notes-help";
      time.textContent = item.updated_at ? `更新時間：${formatTaipeiTime(item.updated_at)}` : "尚無更新時間";

      const actions = document.createElement("div");
      actions.className = "rule-actions";
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn btn-secondary";
      editBtn.textContent = "編輯";
      editBtn.addEventListener("click", () => openRuleModal(item));
      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn btn-danger";
      deleteBtn.textContent = "刪除";
      deleteBtn.addEventListener("click", () => deleteRule(item.id));
      actions.append(editBtn, deleteBtn);

      row.append(top, badges, content, time, actions);
      els.ruleList.appendChild(row);
    });
  }

  async function loadStoreRules({ silent } = {}) {
    try {
      const data = await api("/admin/store-rules");
      state.rules = unwrapList(data, ["rules", "store_rules", "data", "items"]).map(normalizeRule).filter((item) => item.id);
      renderStoreRules();
    } catch (error) {
      if (error.status !== 401 && !silent) showToast(error.message || "店鋪規則載入失敗", "error");
    }
  }

  function personaCharCount(value) {
    return Array.from(String(value || "")).length;
  }

  function normalizePersonaVersion(raw) {
    const item = raw || {};
    const restored = item.restoredFromVersion ?? item.restored_from_version;
    return {
      id: String(item.id || ""),
      versionNumber: Number(item.versionNumber || item.version_number || 0),
      title: String(item.title || "").trim(),
      content: String(item.content || ""),
      isActive: item.isActive === true || item.is_active === true,
      createdBy: String(item.createdBy || item.created_by || "管理員"),
      restoredFromVersion: restored == null || restored === "" ? null : Number(restored),
      createdAt: item.createdAt || item.created_at || "",
    };
  }

  function resetPersonaState() {
    state.rulesSubView = "rules";
    state.persona = {
      active: null,
      versions: [],
      defaultContent: "",
      lockedCoreSummary: PERSONA_LOCKED_FALLBACK.slice(),
    };
    state.personaSavedContent = "";
    state.personaAvailable = true;
    state.personaUnavailableMessage = "";
    state.loadingPersona = false;
    state.savingPersona = false;
    if (els.personaTitleInput) els.personaTitleInput.value = "";
    if (els.personaContentInput) els.personaContentInput.value = "";
    applyPersonaGating();
  }

  function applyPersonaGating() {
    const owner = isOwnerUser();
    if (els.rulesSubTabs) els.rulesSubTabs.hidden = !owner;
    if (els.rulesSubTabPersona) els.rulesSubTabPersona.hidden = !owner;
    if (!owner && state.rulesSubView === "persona") state.rulesSubView = "rules";
    const showPersona = owner && state.rulesSubView === "persona";
    if (els.rulesKnowledgePane) els.rulesKnowledgePane.hidden = showPersona;
    if (els.personaPane) els.personaPane.hidden = !showPersona;
    if (els.rulesSubTabRules) {
      els.rulesSubTabRules.classList.toggle("is-active", !showPersona);
      els.rulesSubTabRules.setAttribute("aria-selected", showPersona ? "false" : "true");
    }
    if (els.rulesSubTabPersona) {
      els.rulesSubTabPersona.classList.toggle("is-active", showPersona);
      els.rulesSubTabPersona.setAttribute("aria-selected", showPersona ? "true" : "false");
    }
  }

  function personaHasUnsavedChanges() {
    if (!els.personaContentInput) return false;
    const contentDirty = els.personaContentInput.value !== state.personaSavedContent;
    const titleDirty = Boolean(els.personaTitleInput && els.personaTitleInput.value.trim());
    return contentDirty || titleDirty;
  }

  function updatePersonaEditorMeta() {
    if (!els.personaContentInput || !els.personaCharCount) return;
    const count = personaCharCount(els.personaContentInput.value);
    els.personaCharCount.textContent = `${count} / ${PERSONA_MAX_CHARS} 字`;
    els.personaCharCount.classList.toggle("is-over", count > PERSONA_MAX_CHARS);
    const dirty = personaHasUnsavedChanges();
    if (els.personaDirtyHint) els.personaDirtyHint.hidden = !dirty;
    if (els.personaUnsavedBadge) els.personaUnsavedBadge.hidden = !dirty;
    if (els.personaSaveBtn) {
      els.personaSaveBtn.disabled = state.savingPersona || !state.personaAvailable || count === 0 || count > PERSONA_MAX_CHARS;
    }
    if (els.personaResetBtn) {
      els.personaResetBtn.disabled = state.savingPersona || !state.personaAvailable;
    }
  }

  function renderPersonaLockedSummary() {
    if (!els.personaLockedList) return;
    clearNode(els.personaLockedList);
    const items = (state.persona.lockedCoreSummary && state.persona.lockedCoreSummary.length)
      ? state.persona.lockedCoreSummary
      : PERSONA_LOCKED_FALLBACK;
    items.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = String(text || "");
      els.personaLockedList.appendChild(li);
    });
  }

  function fillPersonaEditor({ preserveDraft } = {}) {
    const keepDraft = Boolean(preserveDraft && personaHasUnsavedChanges());
    const active = state.persona.active;
    const content = active && active.content ? active.content : (state.persona.defaultContent || "");
    state.personaSavedContent = content;
    if (!keepDraft) {
      if (els.personaContentInput) els.personaContentInput.value = content;
      if (els.personaTitleInput) els.personaTitleInput.value = "";
    }
    if (els.personaActiveBadge) {
      els.personaActiveBadge.textContent = active && active.versionNumber
        ? `目前生效：v${active.versionNumber}`
        : "目前生效：系統預設";
    }
    updatePersonaEditorMeta();
  }

  function renderPersonaVersions() {
    if (!els.personaVersionList) return;
    clearNode(els.personaVersionList);
    const versions = state.persona.versions.slice().sort((a, b) => b.versionNumber - a.versionNumber);
    if (els.personaVersionCount) els.personaVersionCount.textContent = `${versions.length} 筆`;
    if (!versions.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state compact";
      empty.textContent = state.personaAvailable
        ? "目前還沒有版本紀錄。儲存後會出現在這裡。"
        : "版本紀錄暫時無法載入。";
      els.personaVersionList.appendChild(empty);
      return;
    }
    versions.forEach((item) => {
      const row = document.createElement("article");
      row.className = `persona-version-row${item.isActive ? " is-active" : ""}`;

      const top = document.createElement("div");
      top.className = "persona-version-top";
      const badges = document.createElement("div");
      badges.className = "badge-row";
      badges.appendChild(makeBadge(`v${item.versionNumber}`, "badge badge-blue"));
      if (item.isActive) badges.appendChild(makeBadge("目前生效", "badge badge-green"));
      if (item.restoredFromVersion) {
        badges.appendChild(makeBadge(`還原自 v${item.restoredFromVersion}`, "badge badge-purple"));
      }
      top.appendChild(badges);

      const title = document.createElement("p");
      title.className = "persona-version-title";
      title.textContent = item.title || "未填寫修改備註";

      const meta = document.createElement("p");
      meta.className = "persona-version-meta";
      const when = item.createdAt ? formatTaipeiTime(item.createdAt) : "時間未知";
      meta.textContent = `${item.createdBy || "管理員"} · ${when}`;

      const preview = document.createElement("p");
      preview.className = "persona-version-preview";
      preview.textContent = item.content || "（此版本沒有內容）";

      const details = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = "查看完整內容";
      const full = document.createElement("p");
      full.className = "persona-version-full";
      full.textContent = item.content || "（此版本沒有內容）";
      details.append(summary, full);

      row.append(top, title, meta, preview, details);

      if (!item.isActive) {
        const actions = document.createElement("div");
        actions.className = "persona-version-actions";
        const restoreBtn = document.createElement("button");
        restoreBtn.type = "button";
        restoreBtn.className = "btn btn-secondary";
        restoreBtn.textContent = "一鍵還原此版本";
        restoreBtn.disabled = !state.personaAvailable || state.savingPersona;
        restoreBtn.addEventListener("click", () => restorePersonaVersion(item.versionNumber));
        actions.appendChild(restoreBtn);
        row.appendChild(actions);
      }

      els.personaVersionList.appendChild(row);
    });
  }

  function renderPersonaView() {
    applyPersonaGating();
    renderPersonaLockedSummary();
    if (els.personaUnavailable) {
      els.personaUnavailable.hidden = state.personaAvailable;
      els.personaUnavailable.textContent = state.personaUnavailableMessage;
    }
    const editorDisabled = !state.personaAvailable;
    if (els.personaTitleInput) els.personaTitleInput.disabled = editorDisabled;
    if (els.personaContentInput) els.personaContentInput.disabled = editorDisabled;
    fillPersonaEditor({ preserveDraft: true });
    renderPersonaVersions();
  }

  function applyPersonaPayload(data, { preserveDraft } = {}) {
    const src = data || {};
    const versions = unwrapList(src.versions || src, ["versions", "data", "items"])
      .map(normalizePersonaVersion)
      .filter((item) => item.versionNumber > 0);
    const activeRaw = src.active || versions.find((item) => item.isActive) || null;
    state.persona = {
      active: activeRaw ? normalizePersonaVersion(activeRaw) : null,
      versions,
      defaultContent: String(src.defaultContent || src.default_content || state.persona.defaultContent || ""),
      lockedCoreSummary: Array.isArray(src.lockedCoreSummary || src.locked_core_summary)
        ? (src.lockedCoreSummary || src.locked_core_summary).map((item) => String(item))
        : state.persona.lockedCoreSummary,
    };
    if (state.persona.active) {
      state.persona.active.isActive = true;
      state.persona.versions.forEach((item) => {
        item.isActive = item.versionNumber === state.persona.active.versionNumber;
      });
    }
    state.personaAvailable = true;
    state.personaUnavailableMessage = "";
    renderPersonaLockedSummary();
    fillPersonaEditor({ preserveDraft });
    renderPersonaVersions();
    if (els.personaUnavailable) els.personaUnavailable.hidden = true;
    if (els.personaTitleInput) els.personaTitleInput.disabled = false;
    if (els.personaContentInput) els.personaContentInput.disabled = false;
  }

  function markPersonaUnavailable(error) {
    const status = error && error.status;
    state.personaAvailable = false;
    if (status === 403) {
      state.personaUnavailableMessage = "目前帳號沒有人設與語氣設定權限。店鋪規則仍可正常使用。";
    } else if (status === 404) {
      state.personaUnavailableMessage = "目前 API 尚未提供人設與語氣設定，店鋪規則仍可正常使用。";
    } else {
      state.personaUnavailableMessage = (error && error.message) || "人設與語氣設定暫時無法載入，店鋪規則仍可正常使用。";
    }
    renderPersonaView();
  }

  async function loadPersona({ silent } = {}) {
    if (!isOwnerUser()) {
      applyPersonaGating();
      return;
    }
    if (state.loadingPersona) return;
    state.loadingPersona = true;
    try {
      const data = await api("/admin/persona");
      applyPersonaPayload(data, { preserveDraft: true });
      applyPersonaGating();
    } catch (error) {
      if (error.status === 401) return;
      if (error.status === 403 || error.status === 404) {
        markPersonaUnavailable(error);
        return;
      }
      if (!silent) showToast(error.message || "人設與語氣設定載入失敗", "error");
      markPersonaUnavailable(error);
    } finally {
      state.loadingPersona = false;
    }
  }

  function confirmDiscardPersonaDraft() {
    if (!personaHasUnsavedChanges()) return true;
    return window.confirm("人設與語氣尚有未儲存的變更，確定要離開嗎？");
  }

  function setRulesSubView(view) {
    const next = view === "persona" && isOwnerUser() ? "persona" : "rules";
    if (state.rulesSubView === "persona" && next !== "persona" && !confirmDiscardPersonaDraft()) return;
    state.rulesSubView = next;
    applyPersonaGating();
    if (state.currentView === "rules") {
      els.topbarHint.textContent = next === "persona"
        ? "僅限老闆調整全店人設與語氣"
        : "管理全店規則與全域知識";
    }
    if (next === "persona") loadPersona();
    else loadStoreRules({ silent: true });
  }

  async function savePersona(event) {
    if (event) event.preventDefault();
    if (!isOwnerUser() || !state.personaAvailable || state.savingPersona) return;
    const content = String(els.personaContentInput.value || "");
    const title = String(els.personaTitleInput.value || "").trim();
    const count = personaCharCount(content);
    if (!content.trim()) {
      showToast("請先填寫人設與語氣內容", "error");
      return;
    }
    if (count > PERSONA_MAX_CHARS) {
      showToast(`內容不可超過 ${PERSONA_MAX_CHARS} 字`, "error");
      return;
    }
    state.savingPersona = true;
    updatePersonaEditorMeta();
    try {
      const body = { content };
      if (title) body.title = title;
      const data = await api("/admin/persona", { method: "POST", body });
      applyPersonaPayload(data);
      showToast("已儲存為新版本並立即生效", "success");
    } catch (error) {
      if (error.status === 403 || error.status === 404) markPersonaUnavailable(error);
      else if (error.status !== 401) showToast(error.message || "儲存人設與語氣失敗", "error");
    } finally {
      state.savingPersona = false;
      updatePersonaEditorMeta();
      renderPersonaVersions();
    }
  }

  async function resetPersona() {
    if (!isOwnerUser() || !state.personaAvailable || state.savingPersona) return;
    if (!window.confirm("確定要還原為系統預設的人設與語氣？目前生效內容會被換成系統預設，並留下新的版本紀錄。")) return;
    state.savingPersona = true;
    updatePersonaEditorMeta();
    try {
      const data = await api("/admin/persona/reset", { method: "POST", body: {} });
      applyPersonaPayload(data);
      showToast("已還原為系統預設並立即生效", "success");
    } catch (error) {
      if (error.status === 403 || error.status === 404) markPersonaUnavailable(error);
      else if (error.status !== 401) showToast(error.message || "還原系統預設失敗", "error");
    } finally {
      state.savingPersona = false;
      updatePersonaEditorMeta();
      renderPersonaVersions();
    }
  }

  async function restorePersonaVersion(versionNumber) {
    if (!isOwnerUser() || !state.personaAvailable || state.savingPersona) return;
    const version = Number(versionNumber);
    if (!version) return;
    if (!window.confirm(`確定要一鍵還原 v${version}？系統會以該版本內容建立新的生效版本。`)) return;
    state.savingPersona = true;
    updatePersonaEditorMeta();
    try {
      const data = await api(`/admin/persona/versions/${encodeURIComponent(version)}/restore`, {
        method: "POST",
        body: {},
      });
      applyPersonaPayload(data);
      showToast(`已還原 v${version} 並立即生效`, "success");
    } catch (error) {
      if (error.status === 403 || error.status === 404) markPersonaUnavailable(error);
      else if (error.status !== 401) showToast(error.message || "還原版本失敗", "error");
    } finally {
      state.savingPersona = false;
      updatePersonaEditorMeta();
      renderPersonaVersions();
    }
  }

  function openRuleModal(rule) {
    state.editingRuleId = rule ? rule.id : "";
    els.ruleModalTitle.textContent = rule ? "編輯規則" : "新增規則";
    els.ruleTitleInput.value = rule ? rule.title : "";
    els.ruleCategoryInput.value = rule ? rule.category : "global_rule";
    els.ruleContentInput.value = rule ? rule.content : "";
    els.ruleActiveInput.checked = rule ? rule.is_active : true;
    els.ruleFormError.hidden = true;
    els.ruleModal.hidden = false;
    els.ruleTitleInput.focus();
  }

  function closeRuleModal() {
    if (els.ruleModal) els.ruleModal.hidden = true;
    state.editingRuleId = "";
  }

  async function submitRuleForm(event) {
    event.preventDefault();
    const title = els.ruleTitleInput.value.trim();
    const content = els.ruleContentInput.value.trim();
    if (!title || !content) {
      els.ruleFormError.hidden = false;
      els.ruleFormError.textContent = "請填寫標題與規則內容。";
      return;
    }
    const body = {
      title,
      category: els.ruleCategoryInput.value,
      content,
      is_active: Boolean(els.ruleActiveInput.checked),
    };
    els.ruleSubmitBtn.disabled = true;
    try {
      if (state.editingRuleId) {
        await api(`/admin/store-rules/${encodeURIComponent(state.editingRuleId)}`, { method: "PATCH", body });
        showToast("已更新規則", "success");
      } else {
        await api("/admin/store-rules", { method: "POST", body });
        showToast("已新增規則", "success");
      }
      closeRuleModal();
      await loadStoreRules({ silent: true });
    } catch (error) {
      els.ruleFormError.hidden = false;
      els.ruleFormError.textContent = error.message || "儲存規則失敗";
    } finally {
      els.ruleSubmitBtn.disabled = false;
    }
  }

  async function toggleRuleActive(ruleId, isActive) {
    try {
      await api(`/admin/store-rules/${encodeURIComponent(ruleId)}`, {
        method: "PATCH",
        body: { is_active: Boolean(isActive) },
      });
      const listed = state.rules.find((item) => item.id === ruleId);
      if (listed) listed.is_active = Boolean(isActive);
      renderStoreRules();
      showToast(isActive ? "已啟用規則" : "已停用規則", "success");
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "更新規則狀態失敗", "error");
      renderStoreRules();
    }
  }

  async function deleteRule(ruleId) {
    if (!window.confirm("確定要刪除這則規則？")) return;
    try {
      await api(`/admin/store-rules/${encodeURIComponent(ruleId)}`, { method: "DELETE" });
      showToast("已刪除規則", "success");
      await loadStoreRules({ silent: true });
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "刪除規則失敗", "error");
    }
  }

  function fitCorrectionModal() {
    const viewport = window.visualViewport;
    if (!viewport) return;
    els.correctionModal.style.height = viewport.height + "px";
    els.correctionModal.style.top = viewport.offsetTop + "px";
  }

  function expandCorrectionModal(expanded) {
    els.correctionModal.classList.toggle("is-expanded", expanded);
    els.correctionExpand.setAttribute("aria-pressed", String(expanded));
    els.correctionExpand.textContent = expanded ? "縮小" : "放大";
  }

  function openCorrectionModal(message) {
    state.correctionMessage = { id: message.id, userId: state.selectedUserId };
    els.correctionGlobalOption.hidden = !hasPermission("rules");
    els.correctionOriginal.closest("details").open = false;
    expandCorrectionModal(false);
    els.correctionOriginal.textContent = message && message.content ? message.content : "（無內容）";
    els.correctionTextInput.value = "";
    els.correctionTitleInput.value = "";
    els.correctionCategoryInput.value = "global_rule";
    els.correctionError.hidden = true;
    const userScope = els.correctionForm.querySelector('input[name="correctionScope"][value="user"]');
    if (userScope) userScope.checked = true;
    syncCorrectionScopeFields();
    els.correctionModal.hidden = false;
    els.correctionModal.showModal();
    els.correctionForm.querySelector(".correction-scroll").scrollTop = 0;
    fitCorrectionModal();
    window.visualViewport?.addEventListener("resize", fitCorrectionModal);
    window.visualViewport?.addEventListener("scroll", fitCorrectionModal);
  }

  function closeCorrectionModal() {
    if (!els.correctionModal) return;
    window.visualViewport?.removeEventListener("resize", fitCorrectionModal);
    window.visualViewport?.removeEventListener("scroll", fitCorrectionModal);
    els.correctionModal.close();
    els.correctionModal.hidden = true;
    state.correctionMessage = null;
  }

  function syncCorrectionScopeFields() {
    const selected = els.correctionForm.querySelector('input[name="correctionScope"]:checked');
    const global = selected?.value === "global";
    els.correctionGlobalFields.hidden = !global;
    els.correctionScopeHint.textContent = global
      ? "全店都會套用。請勿填寫客人的個人資料。"
      : "只影響這位客人，會取代原有的單客指令文字。";
    els.correctionSubmitBtn.textContent = global ? "新增全店規則" : "儲存單客指令";
    els.correctionError.hidden = true;
  }

  async function submitCorrection(event) {
    event.preventDefault();
    const target = state.correctionMessage;
    if (!target || els.correctionSubmitBtn.disabled) return;
    els.correctionError.hidden = true;
    const text = els.correctionTextInput.value.trim();
    if (!text) {
      els.correctionError.hidden = false;
      els.correctionError.textContent = "請填寫糾正規則。";
      return;
    }
    const selected = els.correctionForm.querySelector('input[name="correctionScope"]:checked');
    const scope = selected && selected.value === "global" ? "global" : "user";
    if (scope === "global" && !hasPermission("rules")) return;
    if (scope === "user" && (!target.userId || target.userId !== state.selectedUserId)) {
      els.correctionError.textContent = "對話已切換，請重新選擇要糾正的回覆。";
      els.correctionError.hidden = false;
      return;
    }
    if (scope === "user" && state.instructionText &&
        !window.confirm("已經有單客指令。確定以本次糾正取代原有文字嗎？")) return;
    els.correctionSubmitBtn.disabled = true;
    try {
      const result = await api("/admin/corrections", {
        method: "POST",
        body: {
          line_user_id: scope === "user" ? target.userId : undefined,
          message_id: target.id || undefined,
          scope,
          title: scope === "global" ? (els.correctionTitleInput.value.trim() || undefined) : undefined,
          category: scope === "global" ? els.correctionCategoryInput.value : undefined,
          content: text,
        },
      });
      if (!result.ok || result.scope !== scope) throw new Error("無法確認是否已儲存，請先檢查規則再重試。");
      if (target === state.correctionMessage) closeCorrectionModal();
      showToast(scope === "global" ? "已新增全店規則" : "已儲存單客指令", "success");
      if (scope === "user" && target.userId === state.selectedUserId) await loadInstruction();
      if (scope === "global" && hasPermission("rules")) await loadStoreRules({ silent: true });
    } catch (error) {
      if (target !== state.correctionMessage) return;
      els.correctionError.hidden = false;
      els.correctionError.textContent = error.status === 403 ? "沒有此範圍的糾正權限。"
        : error.status === 400 ? "請確認已填寫糾正規則並選好套用範圍。"
        : "未能確認儲存結果，請先檢查規則再重試。";
    } finally {
      els.correctionSubmitBtn.disabled = false;
    }
  }

  function normalizeAccount(raw) {
    const item = normalizeAdminUser(raw);
    item.id = String((raw && (raw.id || raw.account_id || raw.accountId)) || item.id);
    return item;
  }

  function renderAccounts() {
    if (!els.accountList) return;
    clearNode(els.accountList);
    els.accountCount.textContent = `${state.accounts.length} 位`;
    if (!state.accounts.length) {
      const empty = document.createElement("div");
      empty.className = "empty-state compact";
      empty.textContent = "目前沒有後台帳號。";
      els.accountList.appendChild(empty);
      return;
    }
    state.accounts.forEach((item) => {
      const row = document.createElement("article");
      row.className = "account-row";
      const top = document.createElement("div");
      top.className = "account-row-top";
      const name = document.createElement("div");
      name.className = "account-name";
      name.textContent = `${item.display_name}（${item.username}）`;
      const toggle = document.createElement("label");
      toggle.className = "switch-wrap";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = item.is_active;
      checkbox.addEventListener("change", () => toggleAccountActive(item.id, checkbox.checked));
      toggle.append(checkbox, document.createTextNode(item.is_active ? "啟用中" : "已停用"));
      top.append(name, toggle);

      const badges = document.createElement("div");
      badges.className = "user-badges";
      badges.appendChild(makeBadge(item.role, "badge badge-blue"));
      permissionList(item).forEach((perm) => badges.appendChild(makeBadge(perm, "badge badge-purple")));

      const actions = document.createElement("div");
      actions.className = "account-actions";
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn btn-secondary";
      editBtn.textContent = "編輯";
      editBtn.addEventListener("click", () => openAccountModal(item));
      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn btn-danger";
      deleteBtn.textContent = "刪除";
      const isSelf = state.user && (item.id === state.user.id || item.username === state.user.username);
      deleteBtn.disabled = Boolean(isSelf);
      deleteBtn.addEventListener("click", () => deleteAccount(item.id));
      actions.append(editBtn, deleteBtn);

      row.append(top, badges, actions);
      els.accountList.appendChild(row);
    });
  }

  async function loadAccounts({ silent } = {}) {
    try {
      const data = await api("/admin/users/accounts");
      state.accounts = unwrapList(data, ["accounts", "users", "data", "items"]).map(normalizeAccount).filter((item) => item.id || item.username);
      renderAccounts();
    } catch (error) {
      if (error.status !== 401 && !silent) showToast(error.message || "帳號列表載入失敗", "error");
    }
  }

  function selectedAccountPermissions() {
    return Array.from(els.accountForm.querySelectorAll('input[name="accountPermission"]:checked')).map((input) => input.value);
  }

  function setAccountPermissionChecks(permissions) {
    const set = new Set(permissions || []);
    Array.from(els.accountForm.querySelectorAll('input[name="accountPermission"]')).forEach((input) => {
      input.checked = set.has(input.value);
    });
  }

  function openAccountModal(account) {
    state.editingAccountId = account ? account.id : "";
    els.accountModalTitle.textContent = account ? "編輯帳號" : "新增帳號";
    els.accountUsernameInput.value = account ? account.username : "";
    els.accountUsernameInput.disabled = Boolean(account);
    els.accountDisplayNameInput.value = account ? account.display_name : "";
    els.accountPasswordInput.value = "";
    els.accountPasswordInput.required = !account;
    els.accountPasswordLabel.textContent = account ? "重設密碼（選填，至少 8 碼）" : "密碼（至少 8 碼）";
    els.accountRoleInput.value = account ? account.role : "operator";
    els.accountActiveInput.checked = account ? account.is_active : true;
    setAccountPermissionChecks(account ? permissionList(account) : ["chat", "products"]);
    els.accountFormError.hidden = true;
    els.accountModal.hidden = false;
    (account ? els.accountDisplayNameInput : els.accountUsernameInput).focus();
  }

  function closeAccountModal() {
    if (els.accountModal) els.accountModal.hidden = true;
    state.editingAccountId = "";
    if (els.accountUsernameInput) els.accountUsernameInput.disabled = false;
  }

  async function submitAccountForm(event) {
    event.preventDefault();
    const username = els.accountUsernameInput.value.trim();
    const displayName = els.accountDisplayNameInput.value.trim();
    const password = els.accountPasswordInput.value;
    if (!username || !displayName) {
      els.accountFormError.hidden = false;
      els.accountFormError.textContent = "請填寫帳號與顯示名稱。";
      return;
    }
    if ((!state.editingAccountId || password) && password.length < 8) {
      els.accountFormError.hidden = false;
      els.accountFormError.textContent = "密碼至少需要 8 碼。";
      return;
    }
    const body = {
      username,
      display_name: displayName,
      role: els.accountRoleInput.value,
      permissions: selectedAccountPermissions(),
      is_active: Boolean(els.accountActiveInput.checked),
    };
    if (password) body.password = password;
    els.accountSubmitBtn.disabled = true;
    try {
      if (state.editingAccountId) {
        await api(`/admin/users/accounts/${encodeURIComponent(state.editingAccountId)}`, { method: "PATCH", body });
        showToast("已更新帳號", "success");
      } else {
        await api("/admin/users/accounts", { method: "POST", body });
        showToast("已新增帳號", "success");
      }
      closeAccountModal();
      await loadAccounts({ silent: true });
    } catch (error) {
      els.accountFormError.hidden = false;
      els.accountFormError.textContent = error.message || "儲存帳號失敗";
    } finally {
      els.accountSubmitBtn.disabled = false;
    }
  }

  async function toggleAccountActive(accountId, isActive) {
    try {
      await api(`/admin/users/accounts/${encodeURIComponent(accountId)}`, {
        method: "PATCH",
        body: { is_active: Boolean(isActive) },
      });
      const listed = state.accounts.find((item) => item.id === accountId);
      if (listed) listed.is_active = Boolean(isActive);
      renderAccounts();
      showToast(isActive ? "已啟用帳號" : "已停用帳號", "success");
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "更新帳號狀態失敗", "error");
      renderAccounts();
    }
  }

  async function deleteAccount(accountId) {
    if (state.user && accountId === state.user.id) return;
    if (!window.confirm("確定要刪除這個帳號？")) return;
    try {
      await api(`/admin/users/accounts/${encodeURIComponent(accountId)}`, { method: "DELETE" });
      showToast("已刪除帳號", "success");
      await loadAccounts({ silent: true });
    } catch (error) {
      if (error.status !== 401) showToast(error.message || "刪除帳號失敗", "error");
    }
  }

  function bindEvents() {
    els.loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      login(els.loginUsername.value.trim(), els.loginPassword.value);
    });
    els.tokenLoginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      loginWithToken(els.loginToken.value.trim());
    });
    els.loginTabPassword.addEventListener("click", () => setLoginMode("password"));
    els.loginTabToken.addEventListener("click", () => setLoginMode("token"));

    els.apiBaseApply.addEventListener("click", () => {
      const next = sanitizeApiBase(els.apiBaseInput.value);
      if (!next) {
        setLoginError("這個位址不屬於目前環境，請使用此站的客服服務。");
        return;
      }
      if (next !== state.apiBase) clearSession();
      state.apiBase = next;
      refreshPasskeys();
      sessionStorage.setItem(API_OVERRIDE_KEY, next);
      setLoginError("");
      showToast("已更新 API 位址", "success");
    });

    els.logoutBtn.addEventListener("click", logout);
    els.refreshBtn.addEventListener("click", refreshAll);
    els.pushOpen.addEventListener("click", openPush);
    els.pushNext.addEventListener("click", advancePush);
    els.pushText.addEventListener("input", () => {
      els.pushError.hidden = true;
      renderPush();
    });
    els.pushConfirm.addEventListener("change", renderPush);
    els.pushModal.addEventListener("cancel", (event) => {
      event.preventDefault();
      if (!pushDraft?.busy) closePush();
    });
    els.pushBack.addEventListener("click", () => {
      if (pushDraft.busy) return;
      if (!pushDraft.requestId || pushDraft.uncertain) return closePush();
      pushDraft.requestId = null;
      renderPush();
    });
    els.takeoverBtn.addEventListener("click", toggleTakeover);
    els.createCaseBtn.addEventListener("click", openCreateCaseModal);
    els.saveInstructionBtn.addEventListener("click", saveInstruction);
    els.clearInstructionBtn.addEventListener("click", clearInstruction);
    for (const el of [els.caseNotes, els.resolutionResult, els.aiHandoff]) el.addEventListener("input", markCaseDirty);
    els.saveCaseNotesBtn.addEventListener("click", () => updateCaseStatus());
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
      closeRuleModal();
      closeCorrectionModal();
      closeAccountModal();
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
    els.viewTabRules.addEventListener("click", () => setCurrentView("rules"));
    els.viewTabAccounts.addEventListener("click", () => setCurrentView("accounts"));
    els.viewTabProfit.addEventListener("click", () => setCurrentView("profit"));
    els.rulesSubTabRules.addEventListener("click", () => setRulesSubView("rules"));
    els.rulesSubTabPersona.addEventListener("click", () => setRulesSubView("persona"));
    els.personaForm.addEventListener("submit", savePersona);
    els.personaResetBtn.addEventListener("click", resetPersona);
    els.personaContentInput.addEventListener("input", updatePersonaEditorMeta);
    els.personaTitleInput.addEventListener("input", updatePersonaEditorMeta);
    els.addRuleBtn.addEventListener("click", () => openRuleModal());
    els.ruleCancelBtn.addEventListener("click", closeRuleModal);
    els.ruleForm.addEventListener("submit", submitRuleForm);
    els.ruleModal.addEventListener("click", (event) => {
      if (event.target === els.ruleModal) closeRuleModal();
    });
    els.ruleCategoryFilters.addEventListener("click", (event) => {
      const btn = event.target.closest(".status-filter");
      if (!btn) return;
      state.ruleCategoryFilter = btn.dataset.category || "all";
      renderStoreRules();
    });
    els.correctionCancelBtn.addEventListener("click", closeCorrectionModal);
    els.correctionModal.addEventListener("cancel", closeCorrectionModal);
    els.correctionExpand.addEventListener("click", () => {
      expandCorrectionModal(!els.correctionModal.classList.contains("is-expanded"));
    });
    els.correctionForm.addEventListener("submit", submitCorrection);
    els.correctionForm.addEventListener("input", () => {
      els.correctionError.hidden = true;
    });
    els.correctionModal.addEventListener("click", (event) => {
      if (event.target === els.correctionModal) closeCorrectionModal();
    });
    els.correctionForm.addEventListener("change", (event) => {
      if (event.target.name === "correctionScope") syncCorrectionScopeFields();
    });
    els.addAccountBtn.addEventListener("click", () => openAccountModal());
    els.accountCancelBtn.addEventListener("click", closeAccountModal);
    els.accountForm.addEventListener("submit", submitAccountForm);
    els.accountModal.addEventListener("click", (event) => {
      if (event.target === els.accountModal) closeAccountModal();
    });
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

  const refreshPasskeys = window.setupOwnerPasskeys?.({
    state, api, finishLogin, finishLogout, host: PROD_HOST, endpoint: PROD_API
  }) || (() => {});

  async function boot() {
    state.apiBase = resolveApiBase();
    els.apiBaseInput.value = state.apiBase;
    bindEvents();
    renderTags();
    setLeftMode("cases");
    applyPersonaGating();
    renderPersonaLockedSummary();
    updatePersonaEditorMeta();
    setCurrentView("inbox");
    els.updatedByInput.placeholder = "管理員";

    const sessionApi = sessionStorage.getItem(SESSION_API);
    if (sessionApi !== state.apiBase) clearSession();
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) {
      state.token = saved;
      try {
        const savedUser = sessionStorage.getItem(USER_KEY);
        if (savedUser) state.user = normalizeAdminUser(JSON.parse(savedUser));
      } catch {
        state.user = null;
      }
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
