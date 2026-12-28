// Navigation only. Never forward a Dashboard session or accept a destination from the URL.
window.createProfitView = function createProfitView(root) {
  "use strict";
  const area = document.createElement("div");
  area.className = "business-gate";
  const add = (parent, tag, text) => {
    const node = document.createElement(tag);
    node.textContent = text;
    parent.append(node);
    return node;
  };
  add(area, "small", "店主專區");
  add(area, "h2", "數據與毛利分析");
  const production = location.origin === "https://dgtwcsbot-admindashboard.pages.dev";
  add(area, "p", production ? "在新分頁使用 Shopify 帳號繼續。客服登入資料不會傳給其他服務。" : "預覽模式只展示功能，不會開啟正式商店。");
  const cards = add(area, "div", "");
  function card(label, heading, description, action, target) {
    const panel = add(cards, "article", "");
    add(panel, "small", label);
    add(panel, "h3", heading);
    add(panel, "p", description);
    if (!production) {
      add(panel, "small", action + "（預覽停用）");
      return;
    }
    const link = add(panel, "a", action + "　↗");
    link.href = target;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.referrerPolicy = "no-referrer";
  }
  card("需驗證店主身分", "營收與毛利", "查看各期間的收入、成本、淨利和行銷成效。設定與匯出請回到 Profit Analytics。", "查看唯讀報表",
    "https://admin.shopify.com/store/definitegenuine/apps/dgtw-profit-analytics/reports");
  card("訂閱資料尚未連線", "Stripe Subscriptions", "請至原有應用程式核對合約、續訂與扣款狀態。這裡不會執行任何訂閱操作。", "開啟訂閱管理",
    "https://admin.shopify.com/store/definitegenuine/apps/stripe-subscriptions-6");
  root.replaceChildren(area);
  const dispose = () => area.remove();
  dispose.refresh = () => {};
  return dispose;
};
