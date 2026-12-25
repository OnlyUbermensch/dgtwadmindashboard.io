window.createProfitView = function createProfitView(root, api) {
  "use strict";
  let live = true,
    busy = false,
    view = "trends",
    response,
    selected,
    config;
  const el = (tag, text, cls) => {
    const item = document.createElement(tag);
    if (text != null) item.textContent = text;
    if (cls) item.className = cls;
    return item;
  };
  const box = (...children) => {
    const node = el("div");
    node.append(...children);
    return node;
  };
  const button = (title, action, cls = "") => {
    const b = el("button", title, cls);
    b.type = "button";
    b.onclick = action;
    return b;
  };
  const input = (type, value) => {
    const field = el("input");
    field.type = type;
    field.value = value ?? "";
    field.required = true;
    return field;
  };
  const select = (entries, value) => {
    const field = el("select");
    for (const [v, label] of Object.entries(entries)) field.add(new Option(label, v));
    if (value != null) field.value = String(value);
    return field;
  };
  function label(text, field) {
    const l = el("label", text);
    l.append(field);
    return l;
  }
  const fmt = new Intl.NumberFormat("zh-TW", { maximumFractionDigits: 2 });
  const cash = (n) => (n == null ? "—" : "$" + fmt.format(n / 100));
  const pct = (n) => (n == null ? "—" : fmt.format(n * 100) + "%");
  const asDay = (t) => new Date(t).toISOString().slice(0, 10);
  const today = asDay(Date.now() + 28800000);
  const from = input("date", today.slice(0, 8) + "01"),
    to = input("date", today);
  const group = select({ day: "日", week: "週", month: "月" });
  const heading = el("div", null, "pf-row");
  const stamp = el("small", "讀取報表中…");
  const sync = button(
    "立即同步",
    () =>
      run(async () => {
        for (let i = 0; i < 100 && live; i++) {
          const r = await api("sync", { method: "POST" });
          status.textContent = "本輪已處理 " + r.processed + " 筆訂單";
          if (!r.more) break;
          await new Promise((resolve) => setTimeout(resolve, 600));
        }
        if (live) await load();
      }),
    "pf-primary",
  );
  const download = button("匯出 CSV", () =>
    run(async () => {
      const { message } = await api("export.csv?" + params() + "&kind=" + view);
      if (!live || !message) return;
      const link = el("a");
      link.href = URL.createObjectURL(new Blob(["\uFEFF", message], { type: "text/csv;charset=utf-8" }));
      link.download = `profit-${view}-${from.value}-${to.value}.csv`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }),
  );
  heading.append(box(el("h2", "數據與毛利分析"), stamp), box(download, sync));
  const controls = el("div", null, "pf-row pf-filters");
  const presets = box();
  for (const [name, span] of [
    ["今日", 1],
    ["昨日", 0],
    ["近 7 天", 7],
    ["本月", -1],
    ["上月", -2],
  ]) {
    presets.append(
      button(name, () => {
        const start = today.slice(0, 8) + "01";
        to.value =
          span === 0
            ? asDay(Date.parse(today) - 86400000)
            : span === -2
              ? asDay(Date.parse(start) - 86400000)
              : today;
        from.value =
          span < 0
            ? to.value.slice(0, 8) + "01"
            : asDay(Date.parse(to.value) - Math.max(0, span - 1) * 86400000);
        selected = null;
        run(load);
      }),
    );
  }
  const dates = box(
    label("從", from),
    label("至", to),
    label("彙整", group),
    button("套用", () => run(load)),
  );
  controls.append(presets, dates);
  const tabs = el("nav", null, "pf-tabs");
  const sections = {
    trends: "獲利總覽",
    products: "商品排行",
    campaigns: "行銷歸因",
    channels: "行銷管道",
    orders: "訂單明細",
    costs: "成本設定",
    fees: "金流費率",
    expenses: "廣告與支出",
  };
  for (const [key, title] of Object.entries(sections))
    tabs.append(
      button(title, () => {
        if (busy) return;
        view = key;
        selected = null;
        run(load);
      }),
    );
  const status = el("div", null, "pf-status");
  status.setAttribute("role", "status");
  const content = el("div", null, "pf-content");
  const wrap = box(heading, controls, tabs, status, content);
  wrap.className = "pf-wrap";
  root.append(wrap);

  function params() {
    return new URLSearchParams({ from: from.value, to: to.value, group: group.value, ...selected });
  }
  async function run(task) {
    if (!live || busy) return;
    busy = true;
    status.textContent = "";
    wrap.inert = true;
    try {
      await task();
    } catch (error) {
      status.textContent = error.message || "暫時無法讀取，請稍後再試";
    } finally {
      busy = false;
      wrap.inert = false;
    }
  }
  async function load() {
    if (!live) return;
    const settings = ["costs", "fees", "expenses"].includes(view);
    [...tabs.children].forEach((b, i) =>
      b.setAttribute("aria-pressed", String(Object.keys(sections)[i] === view)),
    );
    controls.hidden = download.hidden = settings;
    content.replaceChildren(el("p", "讀取中…"));
    if (settings) {
      config = await api(view);
      if (live) renderSettings();
      return;
    }
    response = await api("overview?" + params());
    if (!live) return;
    const { summary: s, state, filtered } = response;
    stamp.textContent =
      "TWD · 台北時間 · " +
      (state.last_success
        ? "上次完整同步 " +
          new Date(state.last_success).toLocaleString("zh-TW", { timeZone: "Asia/Taipei", hour12: false })
        : "尚未完成首次同步");
    sync.textContent = state.more ? "繼續同步" : "立即同步";
    const warnings = [];
    if (state.more || state.error_code || !state.last_success) warnings.push("同步尚未完成");
    if (!filtered && response.unrecordedAds.length)
      warnings.push(response.unrecordedAds.join("、") + " 尚未登錄廣告費");
    if (s.missingCost) warnings.push(s.missingCost + " 筆商品明細缺成本");
    if (s.missingFee) warnings.push(s.missingFee + " 筆交易缺費率");
    if (response.coverage.pending) warnings.push(response.coverage.pending + " 筆歸因待補");
    content.replaceChildren();
    if (warnings.length) content.append(el("p", "暫估 · " + warnings.join("，"), "pf-warning"));
    if (filtered)
      content.append(
        button("← 顯示全部訂單", () => {
          selected = null;
          run(load);
        }),
        el("p", "篩選結果以完整訂單計算，不含全店費用分攤。"),
      );
    if (view === "trends") {
      content.append(
        metrics([
          ["收款", cash(s.sales)],
          ["退款", cash(s.refund)],
          ["淨營收", cash(s.revenue)],
          ["商品成本", cash(s.cost)],
          ["毛利", cash(s.gross)],
          ["毛利率", pct(s.margin)],
          ["金流費", cash(s.fees)],
          ["廣告費", cash(s.ads)],
          ["固定與雜支", cash(s.fixed + s.other)],
          ["營運淨利", cash(s.profit)],
          ["淨利率", pct(s.netMargin)],
          ["轉換訂單", s.orders],
        ]),
      );
      content.append(
        el(
          "small",
          `購物金淨額 ${cash(s.credit)} 已含在淨營收中 · ${s.estimated} 筆手續費依設定估算 · 月支出按日分攤`,
        ),
      );
      content.append(chart(response.trends));
    }
    if (["trends", "campaigns", "channels"].includes(view)) {
      const { ready, missing, pending } = response.coverage;
      const info = el("div", null, "pf-row");
      const link = el("a", "Shopify 開信與點擊報表 ↗");
      link.href = "https://admin.shopify.com/store/definitegenuine/apps/shopify-email";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      info.append(el("h3", "行銷活動與 UTM 歸因"), link);
      const assigned = response.campaigns.filter((c) => c.key !== "none" && !c.key.startsWith("expense:"));
      const sum = (k) => assigned.reduce((n, r) => n + r[k], 0);
      content.append(
        info,
        metrics([
          ["已歸因訂單", ready],
          ["歸因淨營收", cash(sum("revenue"))],
          ["活動淨利", cash(sum("profit"))],
          ["未歸因 / 待補", missing + " / " + pending],
        ]),
        el("small", "依訂單最後造訪歸因。開啟 Shopify 後選擇郵件活動，可查看開信率與點擊率。"),
      );
    }
    const mode = view === "trends" ? "campaigns" : view;
    const list = response[mode];
    const first =
      mode === "products" ? "商品規格" : mode === "orders" ? "訂單" : mode === "channels" ? "管道" : "活動";
    const headers = [
      first,
      mode === "products" ? "數量" : "訂單數",
      "淨營收",
      "退款",
      "成本",
      "金流費",
      "毛利",
      "毛利率",
    ];
    const isMarketing = ["campaigns", "channels"].includes(mode);
    if (isMarketing) headers.push("廣告費", "直接利潤", "淨利", "ROAS", "CPA");
    else headers.push("扣費後毛利");
    if (view === "orders") {
      const choices = { "": "全部金流" };
      for (const o of list) for (const key of o.gateways.split(", ")) choices[key] = key;
      if (!selected || selected.gateway) {
        const filter = select(choices, selected?.gateway);
        filter.onchange = () => {
          selected = filter.value ? { gateway: filter.value } : null;
          run(load);
        };
        content.append(label("付款方式", filter));
      }
    }
    content.append(
      table(
        headers,
        list.map((r) => {
          const title = r.label === "none" ? "未歸因" : r.label;
          let main = el("strong", title);
          if (
            (mode === "products" && /^\d+$/.test(r.key)) ||
            (mode === "campaigns" && !r.key.startsWith("expense:"))
          ) {
            main = button(
              title,
              () => {
                view = "orders";
                selected = { [mode === "products" ? "variant" : "campaign"]: r.key };
                run(load);
              },
              "pf-link",
            );
          }
          const sub = [r.source, r.medium, r.gateways, r.missingCost || r.missingFee ? "暫估" : ""]
            .filter(Boolean)
            .join(" · ");
          const row = [
            box(main, el("small", sub)),
            r.quantity ?? r.orders,
            cash(r.revenue),
            cash(r.refund),
            cash(r.cost),
            cash(r.fees),
            cash(r.gross),
            pct(r.margin),
          ];
          if (isMarketing)
            row.push(
              cash(r.ads),
              cash(r.direct),
              cash(r.profit),
              r.roas == null ? "—" : fmt.format(r.roas) + "×",
              cash(r.cpa),
            );
          else row.push(cash(r.profit));
          return row;
        }),
      ),
    );
  }

  function metrics(values) {
    const grid = el("div", null, "pf-grid");
    for (const [name, value] of values) {
      const cell = box(el("small", name), el("strong", value));
      if (name === "營運淨利" || name === "活動淨利") cell.className = "pf-highlight";
      grid.append(cell);
    }
    return grid;
  }
  function chart(series) {
    const panel = el("div", null, "pf-chart");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 800 160");
    svg.setAttribute("preserveAspectRatio", "none");
    const keys = ["revenue", "gross", "profit"];
    const nums = series.flatMap((r) => keys.map((k) => r[k]));
    const lo = Math.min(0, ...nums),
      hi = Math.max(1, ...nums);
    const y = (v) => 150 - (140 * (v - lo)) / (hi - lo);
    function line(points, color) {
      const l = document.createElementNS(svg.namespaceURI, "polyline");
      for (const [k, v] of Object.entries({
        points,
        fill: "none",
        stroke: color,
        "stroke-width": "2.5",
        "vector-effect": "non-scaling-stroke",
      }))
        l.setAttribute(k, v);
      svg.append(l);
    }
    line("0," + y(0) + " 800," + y(0), "#cbd5e1");
    const legend = el("div", null, "pf-row");
    legend.append(el("h3", "獲利趨勢"));
    keys.forEach((key, i) => {
      const color = ["#2563eb", "#8b5cf6", "#008568"][i];
      const tag = el("strong", ["淨營收", "毛利", "淨利"][i]);
      tag.style.color = color;
      legend.append(tag);
      const values = series.length === 1 ? [...series, ...series] : series;
      line(values.map((r, x) => (x * 800) / (values.length - 1) + "," + y(r[key])).join(" "), color);
    });
    const axis = el("div", null, "pf-row");
    axis.append(
      el("small", series[0].label),
      el("small", cash(lo) + " ～ " + cash(hi)),
      el("small", series.at(-1).label),
    );
    const detail = el("details");
    detail.append(
      el("summary", "查看分期數字"),
      table(
        ["日期", "淨營收", "毛利", "淨利"],
        series.map((r) => [r.label, cash(r.revenue), cash(r.gross), cash(r.profit)]),
      ),
    );
    panel.append(legend, svg, axis, detail);
    return panel;
  }
  function table(headers, records) {
    if (!records.length) return el("p", "目前沒有符合條件的紀錄。", "pf-empty");
    const frame = el("div", null, "pf-table");
    const grid = el("table"),
      tr = el("tr");
    for (const name of headers) tr.append(el("th", name));
    grid.createTHead().append(tr);
    const body = grid.createTBody();
    for (const record of records) {
      const row = body.insertRow();
      record.forEach((v, i) => {
        const td = row.insertCell();
        td.dataset.label = headers[i];
        td.append(v ?? "—");
      });
    }
    frame.append(grid);
    return frame;
  }

  function renderSettings(edit = {}) {
    const form = el("form", null, "pf-form");
    const fields = {},
      numbers = [];
    function add(key, name, element, scaled = false) {
      fields[key] = element;
      if (scaled) {
        element.min = 0;
        element.step = "0.01";
        numbers.push(key);
        if (edit[key] != null) element.value = edit[key] / 100;
      } else if (edit[key] != null) element.value = String(edit[key]);
      form.append(label(name, element));
      return element;
    }
    const amount = (key, name) => add(key, name, input("number", ""), true);
    const effective = () => add("effective_from", "生效日期", input("date", today));
    const choices = {};
    let headers, values;
    if (view === "costs") {
      for (const v of config.variants)
        choices[v.variant_id] = [
          v.product_title,
          v.variant_title,
          "#" + v.variant_id,
          v.missing ? "待補 " + v.missing : "",
        ]
          .filter(Boolean)
          .join(" · ");
      if (edit.variant_id) choices[edit.variant_id] ??= edit.variant_id;
      const variant = add("variant_id", "已售商品規格", select(choices));
      variant.required = true;
      const start = effective();
      variant.onchange = () => {
        start.value = config.variants.find((v) => v.variant_id === variant.value)?.first_day || today;
      };
      if (!edit.id) variant.onchange();
      amount("unit_cost_cents", "單位成本（TWD）");
      headers = ["規格", "生效日期", "單位成本"];
      values = (r) => [choices[r.variant_id] || r.variant_id, r.effective_from, cash(r.unit_cost_cents)];
    } else if (view === "fees") {
      const { unknown, ...methods } = config.gateways;
      add("gateway_key", "付款方式", select(methods));
      effective();
      amount("rate_bps", "費率（%）").max = 100;
      amount("fixed_fee_cents", "每筆固定費（TWD）");
      add("refund_fee_policy", "退款時", select({ keep: "保留費用", return_rate: "退還比例費" }));
      add("is_active", "狀態", select({ 1: "啟用", 0: "停用" }, 1));
      headers = ["金流", "生效日期", "費率", "固定費", "退款", "狀態"];
      values = (r) => [
        methods[r.gateway_key],
        r.effective_from,
        pct(r.rate_bps / 10000),
        cash(r.fixed_fee_cents),
        r.refund_fee_policy === "keep" ? "保留費用" : "退還比例費",
        r.is_active ? "啟用" : "停用",
      ];
    } else {
      const cats = { ads: "廣告", fixed: "固定", other: "雜支" };
      const modes = { shared: "按淨營收分攤", channel: "管道", campaign: "活動" };
      const channels = {};
      for (const c of config.campaigns) {
        choices[c.campaign_key] = [
          c.utm_campaign,
          c.utm_source,
          c.utm_medium,
          c.campaign_key.startsWith("event:") ? c.campaign_key : "",
        ]
          .filter(Boolean)
          .join(" · ");
        if (c.utm_source) channels[c.utm_source] = c.utm_source;
      }
      add("expense_month", "月份", input("month", today.slice(0, 7)));
      add("category", "支出分類", select(cats));
      add("expense_type", "類型", select(config.types));
      amount("amount_cents", "金額（TWD）");
      const mode = add("allocation_method", "歸屬", select(modes));
      const campaign = add("campaign_key", "活動", select(choices));
      const channel = add("channel_key", "管道", select(channels));
      mode.onchange = () => {
        for (const [k, field] of [
          ["campaign", campaign],
          ["channel", channel],
        ]) {
          field.parentNode.hidden = field.disabled = mode.value !== k;
          field.required = !field.disabled;
        }
      };
      mode.onchange();
      headers = ["月份", "分類", "類型", "金額", "歸屬"];
      values = (r) => [
        r.expense_month,
        cats[r.category],
        config.types[r.expense_type],
        cash(r.amount_cents),
        choices[r.campaign_key] || r.channel_key || modes[r.allocation_method],
      ];
    }
    const save = el("button", edit.id ? "儲存修改" : "新增", "pf-primary");
    save.type = "submit";
    form.append(save);
    if (edit.id) form.append(button("取消", () => renderSettings()));
    form.onsubmit = (e) => {
      e.preventDefault();
      const body = {};
      for (const [k, field] of Object.entries(fields)) {
        if (field.disabled) continue;
        body[k] = numbers.includes(k)
          ? Math.round(Number(field.value) * 100)
          : k === "is_active"
            ? Number(field.value)
            : field.value;
      }
      run(async () => {
        await api(view + (edit.id ? "/" + edit.id : ""), { method: edit.id ? "PATCH" : "POST", body });
        await load();
      });
    };
    const help =
      view === "expenses"
        ? "月費用依當月天數分攤。已指定活動的支出不會重複扣除。"
        : "既有成本與費用快照會保留。新增設定只會補齊生效日起尚未填寫的數字。";
    content.replaceChildren(
      el("h3", sections[view]),
      el("small", help),
      form,
      table(
        [...headers, "操作"],
        config.list.map((r) => [
          ...values(r),
          box(
            button("編輯", () => {
              renderSettings(r);
              content.scrollIntoView({ block: "nearest" });
            }),
            button(
              "刪除",
              () => {
                if (confirm("確定刪除這筆設定或支出？"))
                  run(async () => {
                    await api(view + "/" + r.id, { method: "DELETE" });
                    await load();
                  });
              },
              "pf-delete",
            ),
          ),
        ]),
      ),
    );
  }
  run(load);
  const dispose = () => {
    live = false;
  };
  dispose.refresh = () => run(load);
  return dispose;
};
