// Bind WebAuthn to the production site and its matching API.
window.setupOwnerPasskeys = function ({ state, api, finishLogin, finishLogout, host, endpoint }) {
  const get = id => document.getElementById(id);
  const dialog = get("passkeyDialog");
  const form = get("pkForm");
  const password = get("pkPassword");
  const login = get("passkeyLogin");
  const feedback = get("pkFeedback");
  const list = get("pkKeys");
  const add = get("pkAdd");
  let selected = null;
  let operation = null;
  const eligible = () => location.origin === "https://" + host && state.apiBase === endpoint &&
    window.isSecureContext && window.PublicKeyCredential && navigator.credentials;
  const personal = () => state.user?.role === "owner" && !state.user.is_master && Number(state.user.id) > 0;

  function reset() {
    operation?.abort();
    operation = null;
    password.value = "";
    form.hidden = true;
    selected = null;
    list.replaceChildren();
    feedback.textContent = "";
    add.disabled = true;
  }
  function refresh() {
    if (dialog.open) dialog.close();
    reset();
    get("passkeyEntry").hidden = !eligible();
    get("passkeySettings").hidden = !eligible() || !personal();
    get("passkeyError").hidden = true;
    login.disabled = false;
  }
  function message(error) {
    if (error.name === "NotAllowedError" || error.name === "AbortError")
      return "已取消或逾時。請再試一次，或使用帳號密碼登入。";
    if (error.name === "InvalidStateError") return "這個裝置已儲存過通行密鑰。";
    return error.status ? error.message : "無法使用通行密鑰，請確認裝置支援或改用密碼登入。";
  }

  function call(route, body, signal) {
    const anonymous = route.startsWith("login/");
    if (signal.aborted || !eligible() || (!anonymous && !personal())) throw new Error();
    return api("/admin/auth/passkeys/" + route, {
      auth: !anonymous, method: body ? "POST" : "GET", body, signal, redirect: "error"
    });
  }

  // Convert WebAuthn binary fields explicitly for browsers without the JSON helpers.
  function decode(value) {
    return Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
  }
  function encode(buffer) {
    return btoa(String.fromCharCode(...new Uint8Array(buffer)))
      .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  async function ceremony(register, signal) {
    const route = register ? "register" : "login";
    const payload = register ? { password: password.value } : {};
    password.value = "";
    const publicKey = await call(route + "/options", payload, signal);
    publicKey.challenge = decode(publicKey.challenge);
    if (register) {
      publicKey.user.id = decode(publicKey.user.id);
      for (const item of publicKey.excludeCredentials || []) item.id = decode(item.id);
    }
    const options = { publicKey, signal };
    const result = register ? await navigator.credentials.create(options) : await navigator.credentials.get(options);
    const response = {};
    for (const name of ["clientDataJSON", "attestationObject", "authenticatorData", "signature", "userHandle"]) {
      if (result.response[name]) response[name] = encode(result.response[name]);
    }
    const credential = {
      id: result.id, rawId: encode(result.rawId), type: result.type,
      clientExtensionResults: result.getClientExtensionResults(), response
    };
    return call(route + "/verify", { credential }, signal);
  }

  login.onclick = async () => {
    if (operation || state.token) return;
    operation = new AbortController();
    const { signal } = operation;
    login.disabled = true;
    const errorBox = get("passkeyError");
    errorBox.hidden = true;
    try {
      const data = await ceremony(false, signal);
      if (!signal.aborted && !state.token && eligible()) await finishLogin(data);
    } catch (error) {
      if (!signal.aborted) {
        errorBox.textContent = message(error);
        errorBox.hidden = false;
      }
    } finally {
      if (!signal.aborted) {
        operation = null;
        login.disabled = false;
      }
    }
  };

  function choose(key) {
    selected = key;
    feedback.textContent = "";
    form.hidden = false;
    list.hidden = add.hidden = true;
    get("pkAction").textContent = key
      ? "移除密鑰 #" + key.id + " 會登出使用這把密鑰的工作階段。" +
        (key.current_key ? "包括目前的工作階段。" : "")
      : "新增通行密鑰";
    get("pkConfirm").textContent = key ? "確認移除" : "繼續設定";
    password.focus();
  }
  function showList() {
    selected = null;
    password.value = "";
    form.hidden = true;
    list.hidden = add.hidden = false;
  }
  function date(value) {
    return new Date(value.replace(" ", "T") + "Z").toLocaleString("zh-TW", {
      timeZone: "Asia/Taipei", dateStyle: "short", timeStyle: "short", hour12: false
    });
  }
  async function load(signal) {
    const { keys, maxKeys } = await call("list", null, signal);
    if (signal.aborted) return;
    list.replaceChildren();
    for (const key of keys) {
      const row = document.createElement("div");
      row.className = "pk-row";
      const details = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = "密鑰 #" + key.id + (key.current_key ? " · 本次登入" : "");
      const when = document.createElement("small");
      when.textContent = key.last_used_at ? "上次使用 " + date(key.last_used_at) : "建立於 " + date(key.created_at);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "btn btn-secondary";
      remove.textContent = "移除";
      remove.setAttribute("aria-label", "移除密鑰 #" + key.id);
      remove.onclick = () => choose(key);
      details.append(title, when);
      row.append(details, remove);
      list.append(row);
    }
    if (!keys.length) list.textContent = "尚未設定通行密鑰";
    add.disabled = keys.length >= maxKeys;
    add.textContent = add.disabled ? "已達密鑰數量上限" : "新增通行密鑰";
    showList();
  }

  get("passkeySettings").onclick = async () => {
    reset();
    operation = new AbortController();
    const { signal } = operation;
    showList();
    dialog.showModal();
    try {
      await load(signal);
    } catch (error) {
      if (!signal.aborted) feedback.textContent = message(error);
    }
  };
  get("pkClose").onclick = () => dialog.close();
  dialog.onclose = reset;
  add.onclick = () => choose(null);
  get("pkCancel").onclick = () => { feedback.textContent = ""; showList(); };
  form.onsubmit = async event => {
    event.preventDefault();
    if (!operation || form.inert) return;
    const { signal } = operation;
    form.inert = true;
    feedback.textContent = "正在驗證身分…";
    try {
      const key = selected;
      if (key) {
        const body = { id: key.id, password: password.value };
        password.value = "";
        await call("revoke", body, signal);
        if (key.current_key && !signal.aborted) return finishLogout();
      } else {
        await ceremony(true, signal);
      }
      if (signal.aborted) return;
      feedback.textContent = key ? "已移除。裝置中儲存的密鑰可在密碼管理器刪除。" : "已新增通行密鑰。";
      await load(signal);
    } catch (error) {
      if (!signal.aborted) feedback.textContent = message(error);
    } finally {
      form.inert = false;
    }
  };
  return refresh;
};
