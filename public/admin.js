const adminSchema = window.SURVEY_SCHEMA;
const surveyI18n = window.SurveyI18n;

const adminLangs = [
  { code: "zh", label: "中文", short: "中", locale: "zh-CN" },
  { code: "en", label: "English", short: "EN", locale: "en-US" },
  { code: "ja", label: "日本語", short: "日", locale: "ja-JP" }
];

const adminText = {
  zh: {
    loginTitle: "管理员登录",
    username: "账号",
    password: "密码",
    login: "登录",
    loginFailed: "登录失败",
    dashboardTitle: "问卷数据后台",
    openSurvey: "打开问卷",
    logout: "退出",
    totalSubmissions: "总提交",
    todaySubmissions: "今日提交",
    selectedAppsMetric: "平台选择数",
    averageAnswers: "平均完成题数",
    searchPlaceholder: "搜索记录、选项或开放题内容",
    allPlatforms: "全部平台",
    refresh: "刷新",
    exportExcel: "导出 Excel",
    barChartTitle: "垂直柱状图统计",
    barChartDesc: "选择题目查看选项分布",
    pieChartTitle: "饼状图统计",
    pieChartDesc: "展示平台选择占比分布",
    recordsTitle: "作答记录",
    submittedAt: "提交时间",
    identity: "身份",
    currentApps: "正在使用",
    mostFrequent: "最常用",
    dailyUsage: "每日时长",
    actions: "操作",
    detailTitle: "完整作答详情",
    recordCount: "{count} 条记录",
    noData: "暂无数据",
    noChartData: "暂无可视化数据",
    viewDetail: "查看详情",
    submittedMeta: "提交时间：{time} | 记录ID：{id} | 语言：{language}",
    emptyAnswer: "未填写",
    distributionTitle: "平台占比分布",
    distributionFuture: "后续可在此扩展饼图和占比分布图。"
  },
  en: {
    loginTitle: "Admin Login",
    username: "Username",
    password: "Password",
    login: "Login",
    loginFailed: "Login failed",
    dashboardTitle: "Survey Admin Dashboard",
    openSurvey: "Open Survey",
    logout: "Logout",
    totalSubmissions: "Total Responses",
    todaySubmissions: "Today",
    selectedAppsMetric: "Platform Selections",
    averageAnswers: "Avg. Answers",
    searchPlaceholder: "Search records, options, or open-ended answers",
    allPlatforms: "All Platforms",
    refresh: "Refresh",
    exportExcel: "Export Excel",
    barChartTitle: "Vertical Bar Chart",
    barChartDesc: "Select a question to view option distribution",
    pieChartTitle: "Pie Chart",
    pieChartDesc: "Platform selection share distribution",
    recordsTitle: "Response Records",
    submittedAt: "Submitted At",
    identity: "Status",
    currentApps: "Current Apps",
    mostFrequent: "Most Used",
    dailyUsage: "Daily Usage",
    actions: "Actions",
    detailTitle: "Full Response Detail",
    recordCount: "{count} records",
    noData: "No data",
    noChartData: "No visualization data",
    viewDetail: "View Detail",
    submittedMeta: "Submitted: {time} | Record ID: {id} | Language: {language}",
    emptyAnswer: "Not answered",
    distributionTitle: "Platform Share Distribution",
    distributionFuture: "Pie charts and share distribution modules can be added here."
  },
  ja: {
    loginTitle: "管理者ログイン",
    username: "アカウント",
    password: "パスワード",
    login: "ログイン",
    loginFailed: "ログインに失敗しました",
    dashboardTitle: "アンケート管理画面",
    openSurvey: "アンケートを開く",
    logout: "ログアウト",
    totalSubmissions: "総回答数",
    todaySubmissions: "本日",
    selectedAppsMetric: "平台選択数",
    averageAnswers: "平均回答数",
    searchPlaceholder: "記録、選択肢、自由回答を検索",
    allPlatforms: "すべての平台",
    refresh: "更新",
    exportExcel: "Excel出力",
    barChartTitle: "縦棒グラフ",
    barChartDesc: "質問を選択して選択肢分布を表示",
    pieChartTitle: "円グラフ",
    pieChartDesc: "平台選択の割合分布を表示",
    recordsTitle: "回答記録",
    submittedAt: "送信日時",
    identity: "身分",
    currentApps: "利用中",
    mostFrequent: "最も利用",
    dailyUsage: "1日利用時間",
    actions: "操作",
    detailTitle: "回答詳細",
    recordCount: "{count} 件",
    noData: "データがありません",
    noChartData: "可視化データがありません",
    viewDetail: "詳細",
    submittedMeta: "送信日時：{time} | 記録ID：{id} | 言語：{language}",
    emptyAnswer: "未回答",
    distributionTitle: "平台割合分布",
    distributionFuture: "回答が増えると割合分布がより見やすくなります。"
  }
};

let adminLanguage = localStorage.getItem("adminLanguage") || "zh";
let records = [];

const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");
const logoutBtn = document.getElementById("logoutBtn");
const searchInput = document.getElementById("searchInput");
const platformFilter = document.getElementById("platformFilter");
const fromDate = document.getElementById("fromDate");
const toDate = document.getElementById("toDate");
const refreshBtn = document.getElementById("refreshBtn");
const exportBtn = document.getElementById("exportBtn");
const exportMessage = document.getElementById("exportMessage");
const recordsTable = document.getElementById("recordsTable");
const tableCount = document.getElementById("tableCount");
const chartQuestion = document.getElementById("chartQuestion");
const barChart = document.getElementById("barChart");
const distributionChart = document.getElementById("distributionChart");
const detailPanel = document.getElementById("detailPanel");
const closeDetail = document.getElementById("closeDetail");
const detailMeta = document.getElementById("detailMeta");
const detailBody = document.getElementById("detailBody");

function t(key, vars = {}) {
  let value = adminText[adminLanguage]?.[key] || adminText.zh[key] || key;
  for (const [name, replacement] of Object.entries(vars)) {
    value = value.replaceAll(`{${name}}`, replacement);
  }
  return value;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function flattenQuestions() {
  const questions = [];
  for (const section of adminSchema.sections) {
    for (const question of section.questions) questions.push({ section, question });
  }
  return questions;
}

const allQuestions = flattenQuestions();
const chartableQuestions = allQuestions.filter(({ question }) => question.type === "radio" || question.type === "checkbox");

function answerText(answer) {
  if (!answer) return "";
  if (Array.isArray(answer.values)) return answer.values.join("、");
  if (answer.value) return answer.value;
  if (Array.isArray(answer.display)) return answer.display.join("、");
  return answer.display || "";
}

function localizedAnswerLabel(value) {
  const raw = String(value ?? "");
  if (!raw) return "";
  const [base, ...rest] = raw.split(":");
  const translated = surveyI18n.text(base.trim(), adminLanguage);
  return rest.length ? `${translated}: ${rest.join(":").trim()}` : translated;
}

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const locale = adminLangs.find(item => item.code === adminLanguage)?.locale || "zh-CN";
  return date.toLocaleString(locale, { hour12: false });
}

function queryString() {
  const params = new URLSearchParams();
  if (searchInput.value.trim()) params.set("search", searchInput.value.trim());
  if (platformFilter.value) params.set("platform", platformFilter.value);
  if (fromDate.value) params.set("from", fromDate.value);
  if (toDate.value) params.set("to", toDate.value);
  return params.toString();
}

function exportStatusText(type) {
  const text = {
    preparing: {
      zh: "\u6b63\u5728\u751f\u6210 Excel...",
      en: "Generating Excel...",
      ja: "Excel\u3092\u751f\u6210\u4e2d..."
    },
    done: {
      zh: "\u5df2\u751f\u6210 Excel\u3002\u5982\u679c\u6ca1\u6709\u81ea\u52a8\u4e0b\u8f7d\uff0c",
      en: "Excel file generated. If the download did not start, ",
      ja: "Excel\u3092\u751f\u6210\u3057\u307e\u3057\u305f\u3002\u81ea\u52d5\u30c0\u30a6\u30f3\u30ed\u30fc\u30c9\u3055\u308c\u306a\u3044\u5834\u5408\u306f"
    },
    fallback: {
      zh: "\u70b9\u51fb\u6253\u5f00\u9884\u89c8",
      en: "open the preview",
      ja: "\u30d7\u30ec\u30d3\u30e5\u30fc\u3092\u958b\u3044\u3066\u304f\u3060\u3055\u3044"
    },
    failed: {
      zh: "\u5bfc\u51fa\u5931\u8d25\uff0c\u8bf7\u91cd\u65b0\u767b\u5f55\u540e\u518d\u8bd5\u3002",
      en: "Export failed. Please log in again and retry.",
      ja: "\u51fa\u529b\u306b\u5931\u6557\u3057\u307e\u3057\u305f\u3002\u518d\u30ed\u30b0\u30a4\u30f3\u3057\u3066\u304f\u3060\u3055\u3044\u3002"
    }
  };
  return text[type]?.[adminLanguage] || text[type]?.zh || "";
}

function chartAxisText(axis) {
  const text = {
    y: { zh: "\u4eba\u6570/\u6570\u91cf", en: "People / Count", ja: "\u4eba\u6570/\u6570\u91cf" },
    x: { zh: "\u9009\u9879", en: "Options", ja: "\u9078\u629e\u80a2" }
  };
  return text[axis]?.[adminLanguage] || text[axis]?.zh || "";
}

function setExportMessage(type, previewUrl = "") {
  exportMessage.textContent = "";
  exportMessage.dataset.type = type === "failed" ? "warn" : "success";
  if (type !== "done") {
    exportMessage.textContent = exportStatusText(type);
    return;
  }
  exportMessage.append(document.createTextNode(exportStatusText("done")));
  const link = document.createElement("a");
  link.href = previewUrl;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = exportStatusText("fallback");
  exportMessage.append(link);
}

function renderLanguageSwitches() {
  for (const target of [document.getElementById("adminLoginLanguage"), document.getElementById("adminDashboardLanguage")]) {
    if (!target) continue;
    target.innerHTML = "";
    for (const language of adminLangs) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `language-button${language.code === adminLanguage ? " active" : ""}`;
      button.innerHTML = `<strong>${language.short}</strong><span>${language.label}</span>`;
      button.addEventListener("click", () => {
        adminLanguage = language.code;
        localStorage.setItem("adminLanguage", adminLanguage);
        applyAdminLanguage();
      });
      target.appendChild(button);
    }
  }
}

function applyAdminLanguage() {
  document.documentElement.lang = adminLangs.find(item => item.code === adminLanguage)?.locale || "zh-CN";
  document.querySelectorAll("[data-admin-i18n]").forEach(element => {
    element.textContent = t(element.dataset.adminI18n);
  });
  document.querySelectorAll("[data-admin-placeholder]").forEach(element => {
    element.placeholder = t(element.dataset.adminPlaceholder);
  });
  renderLanguageSwitches();
  setupChartQuestions();
  renderMetrics();
  renderTable();
  renderCharts();
}

function showDashboard() {
  loginView.classList.add("hidden");
  dashboardView.classList.remove("hidden");
}

function showLogin() {
  dashboardView.classList.add("hidden");
  loginView.classList.remove("hidden");
}

async function checkSession() {
  const response = await fetch("/api/admin/me");
  if (response.ok) {
    showDashboard();
    await loadRecords();
  } else {
    showLogin();
  }
}

loginForm.addEventListener("submit", async event => {
  event.preventDefault();
  loginMessage.textContent = "";
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const response = await fetch("/api/admin/login", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  if (response.ok) {
    showDashboard();
    await loadRecords();
  } else {
    const data = await response.json().catch(() => ({}));
    loginMessage.textContent = data.error || t("loginFailed");
  }
});

logoutBtn.addEventListener("click", async () => {
  await fetch("/api/admin/logout", { method: "POST" });
  showLogin();
});

async function loadRecords() {
  const qs = queryString();
  const response = await fetch(`/api/admin/submissions${qs ? `?${qs}` : ""}`);
  if (response.status === 401) {
    showLogin();
    return;
  }
  const data = await response.json();
  records = data.items || [];
  renderMetrics();
  renderTable();
  renderCharts();
}

function renderMetrics() {
  const today = new Date().toISOString().slice(0, 10);
  const total = records.length;
  const todayCount = records.filter(record => String(record.submittedAt).startsWith(today)).length;
  const platformSelections = records.reduce((sum, record) => {
    const values = record.answers?.q_current_apps?.values;
    return sum + (Array.isArray(values) ? values.length : 0);
  }, 0);
  const average = total
    ? Math.round(records.reduce((sum, record) => sum + Object.keys(record.answers || {}).length, 0) / total)
    : 0;
  document.getElementById("metricTotal").textContent = total;
  document.getElementById("metricToday").textContent = todayCount;
  document.getElementById("metricPlatforms").textContent = platformSelections;
  document.getElementById("metricAverage").textContent = average;
}

function renderTable() {
  tableCount.textContent = t("recordCount", { count: records.length });
  recordsTable.innerHTML = "";
  if (!records.length) {
    recordsTable.innerHTML = `<tr><td colspan="6" class="empty-cell">${escapeHtml(t("noData"))}</td></tr>`;
    return;
  }
  for (const record of records) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${escapeHtml(formatDate(record.submittedAt))}</td>
      <td>${escapeHtml(answerText(record.answers?.q_identity))}</td>
      <td>${escapeHtml(answerText(record.answers?.q_current_apps))}</td>
      <td>${escapeHtml(answerText(record.answers?.q_most_frequent))}</td>
      <td>${escapeHtml(answerText(record.answers?.q_daily_usage))}</td>
      <td><button class="mini-button" data-id="${escapeHtml(record.id)}" type="button">${escapeHtml(t("viewDetail"))}</button></td>
    `;
    recordsTable.appendChild(row);
  }
}

function setupChartQuestions() {
  const current = chartQuestion.value;
  chartQuestion.innerHTML = "";
  for (const { section, question } of chartableQuestions) {
    const option = document.createElement("option");
    option.value = question.id;
    option.textContent = `${surveyI18n.text(section.title, adminLanguage)} / ${surveyI18n.text(question.text, adminLanguage)}`;
    chartQuestion.appendChild(option);
  }
  if (current && chartableQuestions.some(item => item.question.id === current)) chartQuestion.value = current;
}

function questionRows(questionId) {
  const counts = new Map();
  for (const record of records) {
    const answer = record.answers?.[questionId];
    if (!answer) continue;
    const values = Array.isArray(answer.values) ? answer.values : [answer.value].filter(Boolean);
    for (const value of values) counts.set(value, (counts.get(value) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([label, count]) => ({ rawLabel: label, label: localizedAnswerLabel(label), count }))
    .sort((a, b) => b.count - a.count);
}

function chartQuestionMeta(questionId) {
  return chartableQuestions.find(({ question }) => question.id === questionId)?.question || chartableQuestions[0]?.question;
}

function renderCharts() {
  renderBarChart();
  renderDistributionChart();
}

function renderBarChart() {
  const questionId = chartQuestion.value || chartableQuestions[0]?.question.id;
  const question = chartQuestionMeta(questionId);
  const rows = questionRows(questionId);
  const max = Math.max(1, ...rows.map(row => row.count));
  barChart.innerHTML = "";
  if (!rows.length) {
    barChart.innerHTML = `<p class="empty-chart">${escapeHtml(t("noChartData"))}</p>`;
    return;
  }
  if (question?.type === "radio") {
    renderPieChart(barChart, rows);
    return;
  }
  const limitedRows = rows.slice(0, 10);
  const chart = document.createElement("div");
  chart.className = "vertical-chart";
  chart.innerHTML = `<span class="chart-y-axis">${escapeHtml(chartAxisText("y"))}</span>`;
  const bars = document.createElement("div");
  bars.className = "vertical-bars";
  for (const { label, count } of limitedRows) {
    const item = document.createElement("div");
    item.className = "vertical-bar-item";
    item.innerHTML = `
      <strong>${escapeHtml(count)}</strong>
      <div class="vertical-bar-track"><span style="height:${Math.max(8, (count / max) * 100)}%"></span></div>
      <span title="${escapeHtml(label)}">${escapeHtml(label)}</span>
    `;
    bars.appendChild(item);
  }
  chart.appendChild(bars);
  chart.insertAdjacentHTML("beforeend", `<span class="chart-x-axis">${escapeHtml(chartAxisText("x"))}</span>`);
  barChart.appendChild(chart);
}

function renderPieChart(container, rows) {
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  const colors = ["#1d4ed8", "#0f766e", "#b45309", "#7c3aed", "#be123c", "#334155", "#0891b2", "#4d7c0f"];
  let cursor = 0;
  const gradient = rows.map(({ count }, index) => {
    const start = cursor;
    const end = cursor + (count / total) * 100;
    cursor = end;
    return `${colors[index % colors.length]} ${start}% ${end}%`;
  }).join(", ");
  const pie = document.createElement("div");
  pie.className = "pie-chart";
  pie.style.background = `conic-gradient(${gradient})`;
  container.appendChild(pie);
  rows.forEach(({ label, count }, index) => {
    const share = total ? Math.round((count / total) * 100) : 0;
    const item = document.createElement("div");
    item.className = "distribution-row";
    item.innerHTML = `
      <span><i style="background:${colors[index % colors.length]}"></i>${escapeHtml(label)}</span>
      <strong>${share}% / ${escapeHtml(count)}</strong>
      <div><span style="width:${share}%"></span></div>
    `;
    container.appendChild(item);
  });
}

function renderDistributionChart() {
  const rows = questionRows("q_most_frequent").slice(0, 8);
  distributionChart.innerHTML = `<h3>${escapeHtml(t("distributionTitle"))}</h3>`;
  if (!rows.length) {
    distributionChart.innerHTML += `<p class="empty-chart">${escapeHtml(t("noChartData"))}</p>`;
    return;
  }
  renderPieChart(distributionChart, rows);
  const note = document.createElement("p");
  note.className = "chart-note";
  note.textContent = t("distributionFuture");
  distributionChart.appendChild(note);
}

recordsTable.addEventListener("click", event => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  openDetail(button.dataset.id);
});

async function openDetail(id) {
  const response = await fetch(`/api/admin/submissions/${encodeURIComponent(id)}`);
  if (!response.ok) return;
  const record = await response.json();
  detailMeta.textContent = t("submittedMeta", {
    time: formatDate(record.submittedAt),
    id: record.id,
    language: record.meta?.language || "-"
  });
  detailBody.innerHTML = "";

  for (const { section, question } of allQuestions) {
    const answer = record.answers?.[question.id];
    if (!answer) continue;
    const item = document.createElement("article");
    item.className = "detail-item";
    item.innerHTML = `
      <p>${escapeHtml(surveyI18n.text(section.title, adminLanguage))}</p>
      <h3>${escapeHtml(surveyI18n.text(question.text, adminLanguage))}</h3>
      <div>${escapeHtml(answerText(answer) || t("emptyAnswer"))}</div>
    `;
    detailBody.appendChild(item);
  }
  detailPanel.classList.remove("hidden");
}

closeDetail.addEventListener("click", () => detailPanel.classList.add("hidden"));
detailPanel.addEventListener("click", event => {
  if (event.target === detailPanel) detailPanel.classList.add("hidden");
});

refreshBtn.addEventListener("click", loadRecords);
chartQuestion.addEventListener("change", renderBarChart);

let searchTimer = null;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(loadRecords, 250);
});
platformFilter.addEventListener("change", loadRecords);
fromDate.addEventListener("change", loadRecords);
toDate.addEventListener("change", loadRecords);
exportBtn.addEventListener("click", () => {
  const params = new URLSearchParams(queryString());
  if (chartQuestion.value) params.set("chartQuestion", chartQuestion.value);
  const qs = params.toString();
  const exportUrl = `/api/admin/export.xls${qs ? `?${qs}` : ""}`;
  const previewParams = new URLSearchParams(params);
  previewParams.set("preview", "1");
  const previewUrl = `/api/admin/export.xls?${previewParams.toString()}`;

  exportBtn.disabled = true;
  setExportMessage("preparing");

  fetch(exportUrl)
    .then(response => {
      if (!response.ok) throw new Error(`Export failed: ${response.status}`);
      return response.blob();
    })
    .then(blob => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `survey-responses-${new Date().toISOString().slice(0, 10)}.xls`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      setExportMessage("done", previewUrl);
    })
    .catch(() => {
      setExportMessage("failed");
    })
    .finally(() => {
      exportBtn.disabled = false;
    });
});

applyAdminLanguage();
checkSession();
