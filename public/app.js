const I18N = {
  ru: {
    brand_subtitle: "Консоль исполнения Polymarket",
    btn_start_dry: "Старт Dry",
    btn_start_live: "Старт Live",
    btn_stop: "Стоп",
    btn_settings: "Настройки",
    btn_cancel: "Отмена",
    btn_execute_live: "Выполнить Live",
    btn_close: "Закрыть",
    btn_save_settings: "Сохранить настройки",
    stat_status: "Статус",
    stat_markets_fetched: "Загружено рынков",
    stat_budget_used: "Использовано бюджета",
    stat_executed_orders: "Исполнено ордеров",
    panel_scan_status: "Статус сканирования",
    panel_risk_metrics: "Риск-метрики",
    panel_found_opps: "Найденные возможности",
    panel_execution_plan: "План исполнения",
    panel_realtime_logs: "Логи в реальном времени",
    panel_last_entries: "Последние 200 записей",
    scan_market_scan: "Скан рынков",
    metric_started: "Запущено:",
    metric_loop: "Цикл:",
    metric_plan_size: "Размер плана:",
    metric_last_error: "Последняя ошибка:",
    metric_max_orders_run: "Макс ордеров/запуск:",
    metric_per_event: "На событие:",
    metric_min_liquidity: "Мин ликвидность:",
    metric_price_range: "Диапазон цены:",
    risk_budget_usage: "Использование бюджета",
    table_market: "Рынок",
    table_outcome: "Исход",
    table_price: "Цена",
    table_liquidity: "Ликвидность",
    table_risk: "Риск",
    table_size: "Размер",
    table_notional: "Номинал",
    table_status: "Статус",
    settings_title: "Настройки",
    settings_min_price: "Мин цена",
    settings_max_price: "Макс цена",
    settings_order_notional: "Номинал ордера",
    settings_max_total: "Макс общий номинал",
    settings_max_orders_run: "Макс ордеров/запуск",
    settings_max_orders_event: "Макс ордеров/событие",
    settings_min_liquidity: "Мин ликвидность",
    settings_page_size: "Размер страницы",
    settings_pages: "Страниц",
    settings_poll_seconds: "Интервал (сек)",
    settings_seed: "Seed",
    settings_chain_id: "Chain ID",
    settings_signature_type: "Тип подписи",
    settings_clob_host: "CLOB Host",
    settings_gamma_host: "Gamma Host",
    settings_private_key: "Private Key (для LIVE)",
    settings_funder: "Funder кошелёк (для LIVE)",
    settings_example_title: "Пример настройки",
    settings_example_html:
      "<p><strong>Что указать (безопасный dry-run):</strong> <code>minPrice=0.002</code>, <code>maxPrice=0.02</code>, <code>orderNotional=10</code>, <code>maxTotalNotional=100</code>, <code>pollSeconds=0</code>.</p><p><strong>Что получите:</strong> один проход сканирования, план ордеров и симуляцию покупок без реальных сделок.</p><p><strong>Для LIVE:</strong> добавьте <code>privateKey</code> и <code>funder</code>, затем нажмите <em>Start Live</em> и подтвердите вводом <code>LIVE</code>.</p>",
    tip_min_price: "Минимальная цена исхода для отбора (USDC за share).",
    tip_max_price: "Максимальная цена исхода для отбора.",
    tip_order_notional: "Сколько USDC отправлять в один ордер.",
    tip_max_total: "Максимальный суммарный расход USDC за один запуск.",
    tip_max_orders_run: "Верхний лимит ордеров в одном запуске.",
    tip_max_orders_event: "Лимит числа ордеров на одно событие.",
    tip_min_liquidity: "Рынки с ликвидностью ниже этого порога игнорируются.",
    tip_page_size: "Сколько рынков запрашивать за одну страницу Gamma API.",
    tip_pages: "Сколько страниц подряд сканировать.",
    tip_poll_seconds: "0 = один запуск, >0 = запускать цикл каждые N секунд.",
    tip_seed: "Seed для детерминированного tie-break при сортировке.",
    tip_chain_id: "ID сети для CLOB (Polygon mainnet = 137).",
    tip_signature_type: "Тип подписи кошелька (обычно 1 для Magic/email login).",
    tip_clob_host: "Базовый URL Polymarket CLOB API.",
    tip_gamma_host: "Базовый URL Polymarket Gamma API.",
    tip_private_key: "Приватный ключ для подписи ордеров в LIVE режиме.",
    tip_funder: "Адрес профиля/кошелька funding на Polymarket.",
    settings_note_html:
      "Все параметры бота и ключи настраиваются здесь. Поля с <span class=\"req\">*</span> обязательны.",
    settings_not_saved: "Не сохранено",
    settings_saving: "Сохраняю...",
    settings_saved: "Сохранено",
    settings_save_failed: "Ошибка сохранения",
    live_confirm_title: "ПОДТВЕРЖДЕНИЕ LIVE РЕЖИМА",
    live_confirm_text_html:
      "Будут отправлены реальные ордера. Введите <code>LIVE</code> для подтверждения запуска.",
    live_confirm_placeholder: "введите LIVE",
    mode_dry: "РЕЖИМ DRY",
    mode_live: "РЕЖИМ LIVE",
    status_runner_active: "Раннер активен",
    status_no_active_run: "Нет активного запуска",
    runs_label: "Запуски: {n}",
    candidates_label: "Кандидаты: {n}",
    items_count: "{n} шт.",
    execution_summary: "{n} ордеров • {spent} потрачено",
    scan_running: "В работе",
    scan_idle: "Ожидание",
    loop_on: "вкл",
    loop_off: "выкл",
    none: "нет",
    risk_low: "Низкий",
    risk_medium: "Средний",
    risk_high: "Высокий",
    risk_low_risk: "Низкий риск",
    risk_medium_risk: "Средний риск",
    risk_high_risk: "Высокий риск",
    no_opportunities: "Пока нет подходящих возможностей",
    no_orders: "Пока нет ордеров",
    exec_status_failed: "Ошибка",
    exec_status_executed: "Исполнен",
    exec_status_posted: "В стакане",
    exec_status_dry: "Dry",
    warn_type_live: "Введите LIVE для подтверждения",
    log_settings_saved: "Настройки сохранены",
    log_save_failed: "Сохранение не удалось: {msg}",
    log_start_failed: "Запуск не удался: {msg}",
    log_stop_failed: "Остановка не удалась: {msg}",
    log_boot_failed: "Ошибка инициализации: {msg}"
  },
  en: {
    brand_subtitle: "Polymarket execution console",
    btn_start_dry: "Start Dry",
    btn_start_live: "Start Live",
    btn_stop: "Stop",
    btn_settings: "Settings",
    btn_cancel: "Cancel",
    btn_execute_live: "Execute Live",
    btn_close: "Close",
    btn_save_settings: "Save Settings",
    stat_status: "Status",
    stat_markets_fetched: "Markets Fetched",
    stat_budget_used: "Budget Used",
    stat_executed_orders: "Executed Orders",
    panel_scan_status: "Scan Status",
    panel_risk_metrics: "Risk Metrics",
    panel_found_opps: "Found Opportunities",
    panel_execution_plan: "Execution Plan",
    panel_realtime_logs: "Real-time Logs",
    panel_last_entries: "Last 200 entries",
    scan_market_scan: "Market Scan",
    metric_started: "Started:",
    metric_loop: "Loop:",
    metric_plan_size: "Plan size:",
    metric_last_error: "Last error:",
    metric_max_orders_run: "Max Orders/Run:",
    metric_per_event: "Per Event:",
    metric_min_liquidity: "Min Liquidity:",
    metric_price_range: "Price Range:",
    risk_budget_usage: "Budget Usage",
    table_market: "Market",
    table_outcome: "Outcome",
    table_price: "Price",
    table_liquidity: "Liquidity",
    table_risk: "Risk",
    table_size: "Size",
    table_notional: "Notional",
    table_status: "Status",
    settings_title: "Settings",
    settings_min_price: "Min Price",
    settings_max_price: "Max Price",
    settings_order_notional: "Order Notional",
    settings_max_total: "Max Total Notional",
    settings_max_orders_run: "Max Orders/Run",
    settings_max_orders_event: "Max Orders/Event",
    settings_min_liquidity: "Min Liquidity",
    settings_page_size: "Page Size",
    settings_pages: "Pages",
    settings_poll_seconds: "Poll Seconds",
    settings_seed: "Seed",
    settings_chain_id: "Chain ID",
    settings_signature_type: "Signature Type",
    settings_clob_host: "CLOB Host",
    settings_gamma_host: "Gamma Host",
    settings_private_key: "Private Key (for LIVE)",
    settings_funder: "Funder Wallet (for LIVE)",
    settings_example_title: "Example Setup",
    settings_example_html:
      "<p><strong>What to set (safe dry-run):</strong> <code>minPrice=0.002</code>, <code>maxPrice=0.02</code>, <code>orderNotional=10</code>, <code>maxTotalNotional=100</code>, <code>pollSeconds=0</code>.</p><p><strong>What you get:</strong> one market scan pass, an order plan, and simulated buys without real execution.</p><p><strong>For LIVE:</strong> add <code>privateKey</code> and <code>funder</code>, click <em>Start Live</em>, then confirm by typing <code>LIVE</code>.</p>",
    tip_min_price: "Minimum outcome price to include (USDC per share).",
    tip_max_price: "Maximum outcome price to include.",
    tip_order_notional: "USDC amount allocated to each order.",
    tip_max_total: "Maximum total USDC spend per run.",
    tip_max_orders_run: "Hard cap on number of orders in a single run.",
    tip_max_orders_event: "Max number of orders allowed per event.",
    tip_min_liquidity: "Ignore markets with liquidity below this threshold.",
    tip_page_size: "How many markets to fetch per Gamma API page.",
    tip_pages: "How many pages to scan in one run.",
    tip_poll_seconds: "0 = single run, >0 = repeat run every N seconds.",
    tip_seed: "Deterministic tie-break seed for candidate sorting.",
    tip_chain_id: "Network chain ID for CLOB (Polygon mainnet = 137).",
    tip_signature_type: "Wallet signature mode (usually 1 for Magic/email login).",
    tip_clob_host: "Base URL of Polymarket CLOB API.",
    tip_gamma_host: "Base URL of Polymarket Gamma API.",
    tip_private_key: "Private key used to sign LIVE orders.",
    tip_funder: "Polymarket profile/funder wallet address.",
    settings_note_html:
      "Configure all bot parameters and keys here. Fields with <span class=\"req\">*</span> are required.",
    settings_not_saved: "Not saved",
    settings_saving: "Saving...",
    settings_saved: "Saved",
    settings_save_failed: "Save failed",
    live_confirm_title: "LIVE MODE CONFIRMATION",
    live_confirm_text_html:
      "Real orders will be sent. Type <code>LIVE</code> to confirm execution.",
    live_confirm_placeholder: "type LIVE",
    mode_dry: "DRY MODE",
    mode_live: "LIVE MODE",
    status_runner_active: "Runner is active",
    status_no_active_run: "No active run",
    runs_label: "Runs: {n}",
    candidates_label: "Candidates: {n}",
    items_count: "{n} items",
    execution_summary: "{n} orders • {spent} spent",
    scan_running: "Running",
    scan_idle: "Idle",
    loop_on: "on",
    loop_off: "off",
    none: "none",
    risk_low: "Low",
    risk_medium: "Medium",
    risk_high: "High",
    risk_low_risk: "Low Risk",
    risk_medium_risk: "Medium Risk",
    risk_high_risk: "High Risk",
    no_opportunities: "No opportunities yet",
    no_orders: "No orders yet",
    exec_status_failed: "Failed",
    exec_status_executed: "Executed",
    exec_status_posted: "Posted",
    exec_status_dry: "Dry",
    warn_type_live: "Type LIVE to confirm",
    log_settings_saved: "Settings saved",
    log_save_failed: "Save failed: {msg}",
    log_start_failed: "Start failed: {msg}",
    log_stop_failed: "Stop failed: {msg}",
    log_boot_failed: "Boot failed: {msg}"
  }
};

const modeIndicator = document.getElementById("modeIndicator");
const modeIndicatorText = document.getElementById("modeIndicatorText");
const statusValue = document.getElementById("statusValue");
const statusSub = document.getElementById("statusSub");
const marketsValue = document.getElementById("marketsValue");
const candidatesSub = document.getElementById("candidatesSub");
const budgetValue = document.getElementById("budgetValue");
const budgetSub = document.getElementById("budgetSub");
const ordersValue = document.getElementById("ordersValue");
const runsSub = document.getElementById("runsSub");
const scanBadge = document.getElementById("scanBadge");
const scanProgressText = document.getElementById("scanProgressText");
const scanProgressFill = document.getElementById("scanProgressFill");
const startedAt = document.getElementById("startedAt");
const loopState = document.getElementById("loopState");
const plannedValue = document.getElementById("plannedValue");
const errorState = document.getElementById("errorState");
const riskBadge = document.getElementById("riskBadge");
const budgetProgressText = document.getElementById("budgetProgressText");
const budgetProgressFill = document.getElementById("budgetProgressFill");
const maxOrdersRunValue = document.getElementById("maxOrdersRunValue");
const maxOrdersEventValue = document.getElementById("maxOrdersEventValue");
const minLiqValue = document.getElementById("minLiqValue");
const priceRangeValue = document.getElementById("priceRangeValue");
const opportunitiesCount = document.getElementById("opportunitiesCount");
const opportunitiesBody = document.getElementById("opportunitiesBody");
const executionSummary = document.getElementById("executionSummary");
const executionBody = document.getElementById("executionBody");
const logs = document.getElementById("logs");
const clock = document.getElementById("clock");

const dryBtn = document.getElementById("dryBtn");
const liveBtn = document.getElementById("liveBtn");
const stopBtn = document.getElementById("stopBtn");
const openSettingsBtn = document.getElementById("openSettingsBtn");
const langRuBtn = document.getElementById("langRuBtn");
const langEnBtn = document.getElementById("langEnBtn");

const settingsModal = document.getElementById("settingsModal");
const settingsBackdrop = document.getElementById("settingsBackdrop");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const saveSettingsBtn = document.getElementById("saveSettingsBtn");
const settingsStatus = document.getElementById("settingsStatus");
const settingsNote = document.getElementById("settingsNote");
const settingsExampleBody = document.getElementById("settingsExampleBody");
const settingsForm = document.getElementById("settingsForm");

const liveConfirmBox = document.getElementById("liveConfirmBox");
const liveConfirmTitle = document.getElementById("liveConfirmTitle");
const liveConfirmText = document.getElementById("liveConfirmText");
const liveConfirmInput = document.getElementById("liveConfirmInput");
const liveConfirmCancelBtn = document.getElementById("liveConfirmCancelBtn");
const liveConfirmExecuteBtn = document.getElementById("liveConfirmExecuteBtn");

const stateModel = {
  lang: localStorage.getItem("nexus_ui_lang") === "en" ? "en" : "ru",
  settingsStatusKey: "settings_not_saved",
  runner: null,
  config: null,
  summary: {
    markets: 0,
    candidates: 0,
    planned: 0,
    spent: 0,
    placed: 0
  },
  opportunities: [],
  executionRows: [],
  logRows: []
};

function t(key, vars = {}) {
  const base = I18N[stateModel.lang] || I18N.ru;
  let text = base[key] ?? key;
  for (const [name, value] of Object.entries(vars)) {
    text = text.replaceAll(`{${name}}`, String(value));
  }
  return text;
}

function fmtTime(iso) {
  if (!iso) return "-";
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

function fmtNum(value, digits = 2) {
  const num = Number(value || 0);
  if (!Number.isFinite(num)) return "0";
  return num.toLocaleString(undefined, { maximumFractionDigits: digits });
}

function shortText(value, max = 68) {
  const text = String(value || "");
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1)}…`;
}

function riskByPrice(price) {
  if (price <= 0.01) return { label: t("risk_low"), cls: "success" };
  if (price <= 0.03) return { label: t("risk_medium"), cls: "warning" };
  return { label: t("risk_high"), cls: "danger" };
}

function riskByBudget(percent) {
  if (percent < 45) return { label: t("risk_low_risk"), cls: "success" };
  if (percent < 80) return { label: t("risk_medium_risk"), cls: "warning" };
  return { label: t("risk_high_risk"), cls: "danger" };
}

function applyLanguage() {
  document.documentElement.lang = stateModel.lang;
  langRuBtn.classList.toggle("active", stateModel.lang === "ru");
  langEnBtn.classList.toggle("active", stateModel.lang === "en");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (!key) return;
    element.textContent = t(key);
  });

  settingsNote.innerHTML = t("settings_note_html");
  settingsExampleBody.innerHTML = t("settings_example_html");
  liveConfirmTitle.textContent = t("live_confirm_title");
  liveConfirmText.innerHTML = t("live_confirm_text_html");
  liveConfirmInput.placeholder = t("live_confirm_placeholder");
  document.querySelectorAll("[data-tip-key]").forEach((element) => {
    const key = element.getAttribute("data-tip-key");
    if (!key) return;
    const tipText = t(key);
    element.setAttribute("data-tip", tipText);
    element.setAttribute("aria-label", tipText);
    element.setAttribute("title", tipText);
  });
  settingsStatus.textContent = t(stateModel.settingsStatusKey);

  renderAll();
}

function setLanguage(lang) {
  stateModel.lang = lang === "en" ? "en" : "ru";
  localStorage.setItem("nexus_ui_lang", stateModel.lang);
  applyLanguage();
}

function setButtons() {
  const running = stateModel.runner?.status === "running";
  dryBtn.disabled = running;
  liveBtn.disabled = running;
  stopBtn.disabled = !running;
  openSettingsBtn.disabled = running;
  saveSettingsBtn.disabled = running;
  liveConfirmExecuteBtn.disabled = running;
}

function updateClock() {
  const d = new Date();
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  const ss = String(d.getUTCSeconds()).padStart(2, "0");
  clock.textContent = `${hh}:${mm}:${ss} UTC`;
}

function setModeIndicator(mode) {
  const normalized = mode === "LIVE" ? "LIVE" : "DRY";
  modeIndicator.className = `mode-indicator ${normalized === "LIVE" ? "live" : "dry"}`;
  modeIndicatorText.textContent = normalized === "LIVE" ? t("mode_live") : t("mode_dry");
}

function renderOpportunities() {
  opportunitiesBody.innerHTML = "";
  const rows = stateModel.opportunities.slice(0, 25);
  opportunitiesCount.textContent = t("items_count", { n: rows.length });
  if (rows.length === 0) {
    opportunitiesBody.innerHTML = `<tr><td colspan='5' class='mono'>${t("no_opportunities")}</td></tr>`;
    return;
  }

  for (const item of rows) {
    const risk = riskByPrice(item.price);
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td title="${item.question}">${shortText(item.question, 70)}</td>
      <td>${item.outcome}</td>
      <td class="right">${fmtNum(item.price, 4)}</td>
      <td class="right">${fmtNum(item.liquidity, 0)}</td>
      <td><span class="badge ${risk.cls}">${risk.label}</span></td>
    `;
    opportunitiesBody.appendChild(tr);
  }
}

function executionStatusLabel(kind) {
  if (kind === "failed") return t("exec_status_failed");
  if (kind === "executed") return t("exec_status_executed");
  if (kind === "posted") return t("exec_status_posted");
  return t("exec_status_dry");
}

function renderExecution() {
  executionBody.innerHTML = "";
  const rows = stateModel.executionRows.slice(-40).reverse();
  executionSummary.textContent = t("execution_summary", {
    n: rows.length,
    spent: fmtNum(stateModel.summary.spent, 2)
  });
  if (rows.length === 0) {
    executionBody.innerHTML = `<tr><td colspan='7' class='mono'>${t("no_orders")}</td></tr>`;
    return;
  }

  rows.forEach((item, idx) => {
    const badgeCls = item.statusKind === "executed" ? "success" : item.statusKind === "failed" ? "danger" : "warning";
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${idx + 1}</td>
      <td title="${item.question}">${shortText(item.question, 52)}</td>
      <td>${item.outcome || "-"}</td>
      <td class="right">${fmtNum(item.price, 4)}</td>
      <td class="right">${fmtNum(item.size, 4)}</td>
      <td class="right">${fmtNum(item.notional, 2)}</td>
      <td><span class="badge ${badgeCls}">${executionStatusLabel(item.statusKind)}</span></td>
    `;
    executionBody.appendChild(tr);
  });
}

function renderLogs() {
  logs.innerHTML = "";
  const items = stateModel.logRows.slice(-200);
  for (const item of items) {
    const row = document.createElement("div");
    row.className = "log-row";
    const level = String(item.level || "info").toLowerCase();
    const message = item.data ? `${item.message} ${JSON.stringify(item.data)}` : item.message;
    row.innerHTML = `
      <span class="log-time">${new Date(item.at).toLocaleTimeString()}</span>
      <span class="log-level ${level}">${level.toUpperCase()}</span>
      <span class="log-message">${message}</span>
    `;
    logs.appendChild(row);
  }
  logs.scrollTop = logs.scrollHeight;
}

function renderStats() {
  const runner = stateModel.runner;
  const cfg = stateModel.config || {};
  const summary = stateModel.summary;

  statusValue.textContent = (runner?.status || "idle").toUpperCase();
  statusSub.textContent =
    runner?.status === "running" ? t("status_runner_active") : t("status_no_active_run");
  runsSub.textContent = t("runs_label", { n: runner?.runCount || 0 });

  const mode = runner?.mode || "DRY";
  setModeIndicator(mode);

  const markets = Number(summary.markets || 0);
  const candidates = Number(summary.candidates || 0);
  const planned = Number(summary.planned || 0);
  const spent = Number(summary.spent || 0);
  const placed = Number(summary.placed || 0);
  const maxTotal = Number(cfg.maxTotalNotional || 0);

  marketsValue.textContent = fmtNum(markets, 0);
  candidatesSub.textContent = t("candidates_label", { n: fmtNum(candidates, 0) });
  ordersValue.textContent = fmtNum(placed, 0);

  const budgetPercent = maxTotal > 0 ? Math.min(100, (spent / maxTotal) * 100) : 0;
  budgetValue.textContent = `${fmtNum(budgetPercent, 1)}%`;
  budgetSub.textContent = `${fmtNum(spent, 2)} / ${fmtNum(maxTotal, 2)}`;
  budgetProgressText.textContent = `${fmtNum(spent, 2)} / ${fmtNum(maxTotal, 2)}`;
  budgetProgressFill.style.width = `${budgetPercent}%`;

  const r = riskByBudget(budgetPercent);
  riskBadge.className = `badge ${r.cls}`;
  riskBadge.textContent = r.label;

  const target = Number(cfg.pageSize || 0) * Number(cfg.pages || 0);
  const scanPercent = target > 0 ? Math.min(100, (markets / target) * 100) : 0;
  scanProgressText.textContent = `${fmtNum(markets, 0)}/${fmtNum(target, 0)}`;
  scanProgressFill.style.width = `${scanPercent}%`;

  if (runner?.status === "running") {
    scanBadge.className = "badge success";
    scanBadge.textContent = t("scan_running");
  } else {
    scanBadge.className = "badge warning";
    scanBadge.textContent = t("scan_idle");
  }

  startedAt.textContent = fmtTime(runner?.startedAt);
  loopState.textContent = runner?.loop ? t("loop_on") : t("loop_off");
  plannedValue.textContent = fmtNum(planned, 0);
  errorState.textContent = runner?.lastError || t("none");

  maxOrdersRunValue.textContent = fmtNum(cfg.maxOrdersPerRun || 0, 0);
  maxOrdersEventValue.textContent = fmtNum(cfg.maxOrdersPerEvent || 0, 0);
  minLiqValue.textContent = fmtNum(cfg.minLiquidity || 0, 0);
  priceRangeValue.textContent = `${fmtNum(cfg.minPrice || 0, 4)} - ${fmtNum(cfg.maxPrice || 0, 4)}`;
}

function renderAll() {
  setButtons();
  renderStats();
  renderOpportunities();
  renderExecution();
  renderLogs();
}

function extractErrorText(body, status) {
  if (!body) return `HTTP ${status}`;
  if (typeof body.error === "string") return body.error;
  if (typeof body.error === "object") return JSON.stringify(body.error);
  return `HTTP ${status}`;
}

async function callJson(url, options = {}) {
  const response = await fetch(url, options);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(extractErrorText(body, response.status));
  }
  return body;
}

function settingsPayload() {
  const data = new FormData(settingsForm);
  const numericFields = [
    "minPrice",
    "maxPrice",
    "orderNotional",
    "maxTotalNotional",
    "maxOrdersPerRun",
    "maxOrdersPerEvent",
    "minLiquidity",
    "pageSize",
    "pages",
    "pollSeconds",
    "seed",
    "chainId",
    "signatureType"
  ];

  const payload = {
    host: String(data.get("host") || "").trim(),
    gammaHost: String(data.get("gammaHost") || "").trim(),
    privateKey: String(data.get("privateKey") || "").trim(),
    funder: String(data.get("funder") || "").trim()
  };

  for (const field of numericFields) {
    const value = Number(data.get(field));
    payload[field] = Number.isFinite(value) ? value : 0;
  }

  return payload;
}

function fillSettings(config) {
  Object.entries(config || {}).forEach(([key, value]) => {
    const input = settingsForm.elements.namedItem(key);
    if (!input) return;
    input.value = String(value ?? "");
  });
}

function openSettings() {
  settingsModal.classList.remove("hidden");
}

function closeSettings() {
  settingsModal.classList.add("hidden");
}

function hideLiveConfirm() {
  liveConfirmBox.classList.add("hidden");
  liveConfirmInput.value = "";
}

function showLiveConfirm() {
  liveConfirmBox.classList.remove("hidden");
  liveConfirmInput.focus();
}

function addLocalLog(level, message, data) {
  stateModel.logRows.push({
    at: new Date().toISOString(),
    level,
    message,
    data
  });
  renderLogs();
}

function handleLog(log, render = true) {
  stateModel.logRows.push(log);
  if (stateModel.logRows.length > 300) {
    stateModel.logRows = stateModel.logRows.slice(-300);
  }

  if (log.message === "Run started") {
    stateModel.summary = { markets: 0, candidates: 0, planned: 0, spent: 0, placed: 0 };
    stateModel.executionRows = [];
    stateModel.opportunities = [];
  }

  if (log.message === "Runner accepted by API" && log.data?.config) {
    stateModel.config = { ...stateModel.config, ...log.data.config };
  }

  if (log.message === "Markets fetched" && log.data?.count !== undefined) {
    stateModel.summary.markets = Number(log.data.count || 0);
  }

  if (log.message === "Plan prepared") {
    stateModel.summary.candidates = Number(log.data?.candidates || 0);
    stateModel.summary.planned = Number(log.data?.planned || 0);
    const sample = Array.isArray(log.data?.sample) ? log.data.sample : [];
    stateModel.opportunities = sample.map((item) => ({
      question: item.question || "",
      outcome: item.outcome || "",
      price: Number(item.price || 0),
      liquidity: Number(item.liquidity || 0),
      tokenId: item.tokenId || ""
    }));
  }

  if (
    log.message === "DRY BUY" ||
    log.message === "LIVE BUY filled" ||
    log.message === "LIVE BUY posted (not filled yet)" ||
    log.message === "LIVE BUY failed"
  ) {
    const row = {
      question: log.data?.question || log.data?.tokenId || "Order",
      outcome: log.data?.outcome || "",
      price: Number(log.data?.price || 0),
      size: Number(log.data?.size || 0),
      notional: Number(log.data?.notional || 0),
      statusKind: log.message.includes("failed")
        ? "failed"
        : log.message.includes("filled")
          ? "executed"
          : log.message.includes("posted")
            ? "posted"
            : "dry"
    };
    stateModel.executionRows.push(row);
  }

  if (log.message === "Run finished") {
    stateModel.summary.markets = Number(log.data?.markets || stateModel.summary.markets);
    stateModel.summary.candidates = Number(log.data?.candidates || stateModel.summary.candidates);
    stateModel.summary.planned = Number(log.data?.planned || stateModel.summary.planned);
    stateModel.summary.spent = Number(log.data?.spent || 0);
    stateModel.summary.placed = Number(log.data?.placed || 0);
  }

  if (render) {
    renderAll();
  }
}

async function saveSettings() {
  try {
    stateModel.settingsStatusKey = "settings_saving";
    settingsStatus.textContent = t(stateModel.settingsStatusKey);
    const resp = await callJson("/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settingsPayload())
    });
    stateModel.config = resp.config || stateModel.config;
    stateModel.settingsStatusKey = "settings_saved";
    settingsStatus.textContent = t(stateModel.settingsStatusKey);
    addLocalLog("info", t("log_settings_saved"));
    renderAll();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    stateModel.settingsStatusKey = "settings_save_failed";
    settingsStatus.textContent = t(stateModel.settingsStatusKey);
    addLocalLog("error", t("log_save_failed", { msg: message }));
  }
}

async function startRun(live) {
  try {
    hideLiveConfirm();
    const payload = settingsPayload();
    payload.live = live;
    await callJson("/api/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    addLocalLog("error", t("log_start_failed", { msg: message }));
  }
}

async function stopRun() {
  try {
    await callJson("/api/stop", { method: "POST" });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    addLocalLog("error", t("log_stop_failed", { msg: message }));
  }
}

function bindEvents() {
  dryBtn.addEventListener("click", () => startRun(false));
  liveBtn.addEventListener("click", () => showLiveConfirm());
  stopBtn.addEventListener("click", () => stopRun());

  openSettingsBtn.addEventListener("click", openSettings);
  closeSettingsBtn.addEventListener("click", closeSettings);
  settingsBackdrop.addEventListener("click", closeSettings);
  saveSettingsBtn.addEventListener("click", () => saveSettings());

  langRuBtn.addEventListener("click", () => setLanguage("ru"));
  langEnBtn.addEventListener("click", () => setLanguage("en"));

  liveConfirmCancelBtn.addEventListener("click", hideLiveConfirm);
  liveConfirmExecuteBtn.addEventListener("click", () => {
    if (liveConfirmInput.value.trim() !== "LIVE") {
      addLocalLog("warn", t("warn_type_live"));
      return;
    }
    startRun(true);
  });
}

async function boot() {
  bindEvents();
  updateClock();
  setInterval(updateClock, 1000);

  const defaults = await callJson("/api/defaults");
  stateModel.config = defaults.config || {};
  fillSettings(stateModel.config);
  applyLanguage();

  const stateResp = await callJson("/api/state");
  stateModel.runner = stateResp.state;
  stateModel.logRows = [];
  for (const item of stateResp.recentLogs || []) {
    handleLog(item, false);
  }
  renderAll();

  const stream = new EventSource("/api/events");
  stream.addEventListener("state", (event) => {
    stateModel.runner = JSON.parse(event.data);
    renderAll();
  });
  stream.addEventListener("log", (event) => {
    handleLog(JSON.parse(event.data), true);
  });
}

boot().catch((error) => {
  const message = error instanceof Error ? error.message : String(error);
  addLocalLog("error", t("log_boot_failed", { msg: message }));
});
