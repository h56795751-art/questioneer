const http = require("http");
const fs = require("fs");
const fsp = require("fs/promises");
const path = require("path");
const os = require("os");
const crypto = require("crypto");
const schema = require("./public/questions.js");

const ROOT = __dirname;
const PUBLIC_DIR = path.join(ROOT, "public");
const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, "data");
const DATA_FILE = path.join(DATA_DIR, "responses.json");

const PORT = Number(process.env.PORT || 3000);
const ADMIN_USER = process.env.ADMIN_USER || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Ritsumeikan2026!";
const PUBLIC_URL = process.env.PUBLIC_URL || (process.env.RENDER_EXTERNAL_HOSTNAME ? `https://${process.env.RENDER_EXTERNAL_HOSTNAME}` : "");
const COOKIE_NAME = "survey_admin_session";
const sessions = new Map();

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8",
  ".ico": "image/x-icon"
};

let writeQueue = Promise.resolve();

async function ensureDataFile() {
  await fsp.mkdir(DATA_DIR, { recursive: true });
  try {
    await fsp.access(DATA_FILE);
  } catch {
    await fsp.writeFile(DATA_FILE, "[]\n", "utf8");
  }
}

async function readResponses() {
  await ensureDataFile();
  const text = await fsp.readFile(DATA_FILE, "utf8");
  try {
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeResponses(items) {
  await ensureDataFile();
  const tempFile = `${DATA_FILE}.tmp`;
  await fsp.writeFile(tempFile, `${JSON.stringify(items, null, 2)}\n`, "utf8");
  await fsp.rename(tempFile, DATA_FILE);
}

function queueWrite(fn) {
  writeQueue = writeQueue.then(fn, fn);
  return writeQueue;
}

function send(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(body);
}

function sendJson(res, status, data, headers = {}) {
  send(res, status, JSON.stringify(data), {
    "content-type": "application/json; charset=utf-8",
    ...headers
  });
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function parseCookies(req) {
  const header = req.headers.cookie || "";
  return Object.fromEntries(
    header.split(";").map(part => {
      const index = part.indexOf("=");
      if (index < 0) return ["", ""];
      return [
        decodeURIComponent(part.slice(0, index).trim()),
        decodeURIComponent(part.slice(index + 1).trim())
      ];
    }).filter(([key]) => key)
  );
}

function requireAdmin(req, res) {
  const token = parseCookies(req)[COOKIE_NAME];
  if (!token || !sessions.has(token)) {
    sendJson(res, 401, { error: "Unauthorized" });
    return false;
  }
  sessions.set(token, Date.now());
  return true;
}

function readBody(req, limit = 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (Buffer.byteLength(body) > limit) {
        reject(new Error("Request body is too large"));
        req.destroy();
      }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function flattenQuestions() {
  const rows = [];
  for (const section of schema.sections) {
    for (const question of section.questions) {
      rows.push({ section: section.title, ...question });
    }
  }
  return rows;
}

const allQuestions = flattenQuestions();

function answerDisplay(answer) {
  if (!answer) return "";
  if (Array.isArray(answer.display)) return answer.display.join("、");
  if (Array.isArray(answer.values)) return answer.values.join("、");
  return answer.display ?? answer.value ?? "";
}

function summarizeRecord(record) {
  const answers = record.answers || {};
  return {
    id: record.id,
    submittedAt: record.submittedAt,
    identity: answerDisplay(answers.q_identity),
    gender: answerDisplay(answers.q_gender),
    selectedApps: answerDisplay(answers.q_current_apps),
    mostFrequent: answerDisplay(answers.q_most_frequent),
    dailyUsage: answerDisplay(answers.q_daily_usage),
    ip: record.ip || "",
    answers
  };
}

function recordMatches(record, query) {
  const answers = record.answers || {};
  const platform = (query.platform || "").trim();
  const search = (query.search || "").trim().toLowerCase();
  const from = query.from ? new Date(`${query.from}T00:00:00`) : null;
  const to = query.to ? new Date(`${query.to}T23:59:59`) : null;
  const submitted = new Date(record.submittedAt);

  if (from && submitted < from) return false;
  if (to && submitted > to) return false;
  if (platform) {
    const selected = answerDisplay(answers.q_current_apps);
    const frequent = answerDisplay(answers.q_most_frequent);
    if (!selected.includes(platform) && !frequent.includes(platform)) return false;
  }
  if (search) {
    const haystack = [
      record.id,
      record.submittedAt,
      ...Object.values(answers).map(answerDisplay)
    ].join(" ").toLowerCase();
    if (!haystack.includes(search)) return false;
  }
  return true;
}

function localUrls(req) {
  const hostHeader = req.headers.host || `localhost:${PORT}`;
  const port = hostHeader.includes(":") ? hostHeader.split(":").pop() : String(PORT);
  const currentHost = hostHeader.replace(/^0\.0\.0\.0/, "localhost");
  const currentUrl = `http://${currentHost}/`;
  const lanUrls = [];

  for (const entries of Object.values(os.networkInterfaces())) {
    for (const entry of entries || []) {
      if (entry.family === "IPv4" && !entry.internal) {
        lanUrls.push(`http://${entry.address}:${port}/`);
      }
    }
  }
  const publicUrl = PUBLIC_URL.trim().replace(/\/?$/, "/");
  const recommendedUrl = publicUrl || (currentHost.startsWith("localhost") || currentHost.startsWith("127.")
    ? (lanUrls[0] || currentUrl)
    : currentUrl);

  return { currentUrl, recommendedUrl, lanUrls, publicUrl };
}

function safeStaticPath(requestPath) {
  const pathname = decodeURIComponent(requestPath.split("?")[0]);
  const normalized = pathname === "/" ? "/index.html" : pathname;
  const target = path.resolve(PUBLIC_DIR, `.${normalized}`);
  if (!target.toLowerCase().startsWith(PUBLIC_DIR.toLowerCase())) return null;
  return target;
}

async function serveStatic(req, res, pathname) {
  const file = safeStaticPath(pathname === "/admin" ? "/admin.html" : pathname);
  if (!file) return send(res, 403, "Forbidden", { "content-type": "text/plain; charset=utf-8" });
  try {
    const stat = await fsp.stat(file);
    if (!stat.isFile()) throw new Error("not a file");
    const ext = path.extname(file).toLowerCase();
    send(res, 200, await fsp.readFile(file), { "content-type": MIME[ext] || "application/octet-stream" });
  } catch {
    send(res, 404, "Not found", { "content-type": "text/plain; charset=utf-8" });
  }
}

function createSession(res) {
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, Date.now());
  res.setHeader("Set-Cookie", `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800`);
}

function clearSession(req, res) {
  const token = parseCookies(req)[COOKIE_NAME];
  if (token) sessions.delete(token);
  res.setHeader("Set-Cookie", `${COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0`);
}

function answerValues(answer) {
  if (!answer) return [];
  if (Array.isArray(answer.values)) return answer.values.filter(Boolean);
  if (answer.value) return [answer.value];
  if (Array.isArray(answer.display)) return answer.display.filter(Boolean);
  if (answer.display) return [answer.display];
  return [];
}

function countQuestion(records, questionId) {
  const counts = new Map();
  for (const record of records) {
    const answer = (record.answers || {})[questionId];
    for (const value of answerValues(answer)) {
      counts.set(value, (counts.get(value) || 0) + 1);
    }
  }
  return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
}

function dailyCounts(records) {
  const counts = new Map();
  for (const record of records) {
    const day = String(record.submittedAt || "").slice(0, 10);
    if (!day) continue;
    counts.set(day, (counts.get(day) || 0) + 1);
  }
  return Array.from(counts.entries()).sort((a, b) => a[0].localeCompare(b[0]));
}

function percent(count, total) {
  return total ? Math.round((count / total) * 100) : 0;
}

function visualBars(rows) {
  const max = Math.max(1, ...rows.map(([, count]) => count));
  return rows.map(([label, count]) => {
    const height = Math.max(1, Math.round((count / max) * 20));
    return `<tr>
      <td>${escapeHtml(label)}</td>
      <td>${escapeHtml(count)}</td>
      <td style="vertical-align:bottom;height:120px;text-align:center;">
        <div style="display:inline-block;width:28px;height:${height * 6}px;background:#1d4ed8;"></div>
      </td>
    </tr>`;
  }).join("");
}

function buildExportWorkbook(records, chartQuestionId = "q_current_apps") {
  const chartQuestion = allQuestions.find(question => question.id === chartQuestionId) || allQuestions.find(question => question.id === "q_current_apps") || allQuestions[0];
  const barRows = countQuestion(records, chartQuestion?.id);
  const trendRows = dailyCounts(records);
  const distributionRows = countQuestion(records, "q_current_apps");
  const distributionTotal = distributionRows.reduce((sum, [, count]) => sum + count, 0);
  const columns = [
    { label: "提交时间", value: record => record.submittedAt },
    { label: "记录ID", value: record => record.id },
    ...allQuestions.map(question => ({
      label: `${question.section} - ${question.text}`,
      value: record => answerDisplay((record.answers || {})[question.id])
    }))
  ];
  const rows = records.map(record => columns.map(column => column.value(record)));
  const head = columns.map(column => `<th>${escapeHtml(column.label)}</th>`).join("");
  const body = rows.map(row => `<tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("");
  const barTable = barRows.length
    ? visualBars(barRows)
    : `<tr><td colspan="3">暂无图表数据</td></tr>`;
  const trendTable = trendRows.length
    ? trendRows.map(([day, count], index) => {
      const previous = index > 0 ? trendRows[index - 1][1] : count;
      const delta = count - previous;
      return `<tr><td>${escapeHtml(day)}</td><td>${escapeHtml(count)}</td><td>${escapeHtml(delta)}</td></tr>`;
    }).join("")
    : `<tr><td colspan="3">暂无趋势数据</td></tr>`;
  const distributionTable = distributionRows.length
    ? distributionRows.map(([label, count]) => `<tr><td>${escapeHtml(label)}</td><td>${escapeHtml(count)}</td><td>${percent(count, distributionTotal)}%</td><td>${"■".repeat(Math.max(1, Math.round(percent(count, distributionTotal) / 5)))}</td></tr>`).join("")
    : `<tr><td colspan="4">暂无占比分布数据</td></tr>`;
  return `\uFEFF<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body{font-family:Arial,"Microsoft YaHei",sans-serif;}
    h1{font-size:20px;margin:18px 0 8px;}
    h2{font-size:16px;margin:18px 0 8px;}
    table{border-collapse:collapse;margin-bottom:18px;}
    td,th{border:1px solid #999;padding:5px;mso-number-format:"\\@";vertical-align:top;}
    th{background:#e8eef7;font-weight:bold;}
    .note{color:#666;}
  </style>
</head>
<body>
  <h1>AI 聊天工具市场调研问卷 - 数据与图表导出</h1>
  <p class="note">导出时间：${escapeHtml(new Date().toISOString())}；记录数：${records.length}</p>

  <h2>图表 1：垂直柱状图 - ${escapeHtml(chartQuestion ? `${chartQuestion.section} / ${chartQuestion.text}` : "选项分布")}</h2>
  <table>
    <thead><tr><th>选项</th><th>数量</th><th>垂直柱状图</th></tr></thead>
    <tbody>${barTable}</tbody>
  </table>

  <h2>图表 2：折线图趋势数据 - 每日回收数量</h2>
  <table>
    <thead><tr><th>日期</th><th>回收数量</th><th>较前一日变化</th></tr></thead>
    <tbody>${trendTable}</tbody>
  </table>

  <h2>图表 3：饼状图/占比分布数据 - 平台选择占比</h2>
  <table>
    <thead><tr><th>平台</th><th>数量</th><th>占比</th><th>占比条</th></tr></thead>
    <tbody>${distributionTable}</tbody>
  </table>

  <h2>原始作答明细</h2>
  <table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
</body>
</html>`;
}

function buildExportWorkbookWithCharts(records, chartQuestionId = "q_current_apps") {
  const chartQuestion = allQuestions.find(question => question.id === chartQuestionId) || allQuestions.find(question => question.id === "q_current_apps") || allQuestions[0];
  const barRows = countQuestion(records, chartQuestion?.id);
  const trendRows = dailyCounts(records);
  const distributionRows = countQuestion(records, "q_current_apps");
  const distributionTotal = distributionRows.reduce((sum, [, count]) => sum + count, 0);
  const columns = [
    { label: "Submitted At", value: record => record.submittedAt },
    { label: "Record ID", value: record => record.id },
    ...allQuestions.map(question => ({
      label: `${question.section} - ${question.text}`,
      value: record => answerDisplay((record.answers || {})[question.id])
    }))
  ];
  const rows = records.map(record => columns.map(column => column.value(record)));
  const head = columns.map(column => `<th>${escapeHtml(column.label)}</th>`).join("");
  const body = rows.map(row => `<tr>${row.map(cell => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("");
  const barTable = barRows.length
    ? visualBars(barRows)
    : `<tr><td colspan="3">&#26242;&#26080;&#22270;&#34920;&#25968;&#25454;</td></tr>`;
  const trendTable = trendRows.length
    ? trendRows.map(([day, count], index) => {
      const previous = index > 0 ? trendRows[index - 1][1] : count;
      const delta = count - previous;
      return `<tr><td>${escapeHtml(day)}</td><td>${escapeHtml(count)}</td><td>${escapeHtml(delta)}</td></tr>`;
    }).join("")
    : `<tr><td colspan="3">&#26242;&#26080;&#36235;&#21183;&#25968;&#25454;</td></tr>`;
  const distributionTable = distributionRows.length
    ? distributionRows.map(([label, count]) => {
      const share = percent(count, distributionTotal);
      const bars = "&#9608;".repeat(Math.max(1, Math.round(share / 5)));
      return `<tr><td>${escapeHtml(label)}</td><td>${escapeHtml(count)}</td><td>${share}%</td><td>${bars}</td></tr>`;
    }).join("")
    : `<tr><td colspan="4">&#26242;&#26080;&#21344;&#27604;&#20998;&#24067;&#25968;&#25454;</td></tr>`;
  return `\uFEFF<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body{font-family:Arial,"Microsoft YaHei",sans-serif;}
    h1{font-size:20px;margin:18px 0 8px;}
    h2{font-size:16px;margin:18px 0 8px;}
    table{border-collapse:collapse;margin-bottom:18px;}
    td,th{border:1px solid #999;padding:5px;mso-number-format:"\\@";vertical-align:top;}
    th{background:#e8eef7;font-weight:bold;}
    .note{color:#666;}
  </style>
</head>
<body>
  <h1>AI &#32842;&#22825;&#24037;&#20855;&#24066;&#22330;&#35843;&#30740;&#38382;&#21367; - &#25968;&#25454;&#19982;&#22270;&#34920;&#23548;&#20986;</h1>
  <p class="note">&#23548;&#20986;&#26102;&#38388;&#65306;${escapeHtml(new Date().toISOString())}&#65307;&#35760;&#24405;&#25968;&#65306;${records.length}</p>

  <h2>&#22270;&#34920; 1&#65306;&#22402;&#30452;&#26609;&#29366;&#22270; - ${escapeHtml(chartQuestion ? `${chartQuestion.section} / ${chartQuestion.text}` : "Option Distribution")}</h2>
  <table>
    <thead><tr><th>&#36873;&#39033;</th><th>&#25968;&#37327;</th><th>&#22402;&#30452;&#26609;&#29366;&#22270;</th></tr></thead>
    <tbody>${barTable}</tbody>
  </table>

  <h2>&#22270;&#34920; 2&#65306;&#25240;&#32447;&#22270;&#36235;&#21183;&#25968;&#25454; - &#27599;&#26085;&#22238;&#25910;&#25968;&#37327;</h2>
  <table>
    <thead><tr><th>&#26085;&#26399;</th><th>&#22238;&#25910;&#25968;&#37327;</th><th>&#36739;&#21069;&#19968;&#26085;&#21464;&#21270;</th></tr></thead>
    <tbody>${trendTable}</tbody>
  </table>

  <h2>&#22270;&#34920; 3&#65306;&#39292;&#29366;&#22270;/&#21344;&#27604;&#20998;&#24067;&#25968;&#25454; - &#24179;&#21488;&#36873;&#25321;&#21344;&#27604;</h2>
  <table>
    <thead><tr><th>&#24179;&#21488;</th><th>&#25968;&#37327;</th><th>&#21344;&#27604;</th><th>&#21344;&#27604;&#26465;</th></tr></thead>
    <tbody>${distributionTable}</tbody>
  </table>

  <h2>&#21407;&#22987;&#20316;&#31572;&#26126;&#32454;</h2>
  <table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
</body>
</html>`;
}

function gfMultiply(x, y) {
  let result = 0;
  while (y) {
    if (y & 1) result ^= x;
    x <<= 1;
    if (x & 0x100) x ^= 0x11D;
    y >>>= 1;
  }
  return result;
}

function rsGenerator(degree) {
  let poly = [1];
  let root = 1;
  for (let i = 0; i < degree; i++) {
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= gfMultiply(poly[j], root);
      next[j + 1] ^= poly[j];
    }
    poly = next;
    root = gfMultiply(root, 2);
  }
  return poly.slice(0, degree);
}

function rsRemainder(data, generator) {
  const result = new Array(generator.length).fill(0);
  for (const byte of data) {
    const factor = byte ^ result.shift();
    result.push(0);
    for (let i = 0; i < generator.length; i++) {
      result[i] ^= gfMultiply(generator[i], factor);
    }
  }
  return result;
}

function makeBits(value, length, target) {
  for (let i = length - 1; i >= 0; i--) target.push((value >>> i) & 1);
}

function makeQrCodeSvg(text) {
  const dataBytes = Array.from(Buffer.from(text, "utf8"));
  const version = 5;
  const size = 17 + version * 4;
  const dataCodewords = 108;
  const eccCodewords = 26;
  if (dataBytes.length > 106) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="120" viewBox="0 0 360 120"><rect width="100%" height="100%" fill="#fff"/><text x="16" y="48" font-family="Arial" font-size="14" fill="#111">URL is too long for the built-in QR generator.</text><text x="16" y="76" font-family="Arial" font-size="12" fill="#555">${escapeHtml(text.slice(0, 80))}</text></svg>`;
  }

  const bits = [];
  makeBits(0x4, 4, bits);
  makeBits(dataBytes.length, 8, bits);
  for (const byte of dataBytes) makeBits(byte, 8, bits);
  const maxBits = dataCodewords * 8;
  makeBits(0, Math.min(4, maxBits - bits.length), bits);
  while (bits.length % 8) bits.push(0);
  const codewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    codewords.push(bits.slice(i, i + 8).reduce((n, bit) => (n << 1) | bit, 0));
  }
  for (let pad = 0; codewords.length < dataCodewords; pad ^= 1) {
    codewords.push(pad ? 0x11 : 0xEC);
  }
  const allCodewords = [...codewords, ...rsRemainder(codewords, rsGenerator(eccCodewords))];
  const dataBits = [];
  for (const byte of allCodewords) makeBits(byte, 8, dataBits);

  const modules = Array.from({ length: size }, () => Array(size).fill(false));
  const reserved = Array.from({ length: size }, () => Array(size).fill(false));

  const setModule = (x, y, dark, reserve = true) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    modules[y][x] = Boolean(dark);
    if (reserve) reserved[y][x] = true;
  };

  const finder = (x, y) => {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const xx = x + dx;
        const yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= size || yy >= size) continue;
        const dist = Math.max(Math.abs(dx), Math.abs(dy));
        setModule(xx, yy, dist !== 2 && dist !== 4);
      }
    }
  };

  const alignment = (x, y) => {
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        const dist = Math.max(Math.abs(dx), Math.abs(dy));
        setModule(x + dx, y + dy, dist !== 1);
      }
    }
  };

  finder(3, 3);
  finder(size - 4, 3);
  finder(3, size - 4);
  alignment(30, 30);
  for (let i = 0; i < size; i++) {
    if (!reserved[6][i]) setModule(i, 6, i % 2 === 0);
    if (!reserved[i][6]) setModule(6, i, i % 2 === 0);
  }
  setModule(8, 4 * version + 9, true);

  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      reserved[8][i] = true;
      reserved[i][8] = true;
    }
  }
  for (let i = 0; i < 8; i++) {
    reserved[8][size - 1 - i] = true;
    reserved[size - 1 - i][8] = true;
  }

  const maskRule = [
    (x, y) => (x + y) % 2 === 0,
    (x, y) => y % 2 === 0,
    (x, y) => x % 3 === 0,
    (x, y) => (x + y) % 3 === 0,
    (x, y) => (Math.floor(y / 2) + Math.floor(x / 3)) % 2 === 0,
    (x, y) => ((x * y) % 2 + (x * y) % 3) === 0,
    (x, y) => (((x * y) % 2 + (x * y) % 3) % 2) === 0,
    (x, y) => (((x + y) % 2 + (x * y) % 3) % 2) === 0
  ];

  const drawData = (mask) => {
    const copy = modules.map(row => row.slice());
    let bitIndex = 0;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right--;
      for (let vert = 0; vert < size; vert++) {
        const y = upward ? size - 1 - vert : vert;
        for (let offset = 0; offset < 2; offset++) {
          const x = right - offset;
          if (!reserved[y][x]) {
            let dark = dataBits[bitIndex++] === 1;
            if (maskRule[mask](x, y)) dark = !dark;
            copy[y][x] = dark;
          }
        }
      }
      upward = !upward;
    }
    return copy;
  };

  const penalty = (matrix) => {
    let score = 0;
    for (let y = 0; y < size; y++) {
      let runColor = matrix[y][0];
      let run = 1;
      for (let x = 1; x < size; x++) {
        if (matrix[y][x] === runColor) run++;
        else {
          if (run >= 5) score += run - 2;
          runColor = matrix[y][x];
          run = 1;
        }
      }
      if (run >= 5) score += run - 2;
    }
    for (let x = 0; x < size; x++) {
      let runColor = matrix[0][x];
      let run = 1;
      for (let y = 1; y < size; y++) {
        if (matrix[y][x] === runColor) run++;
        else {
          if (run >= 5) score += run - 2;
          runColor = matrix[y][x];
          run = 1;
        }
      }
      if (run >= 5) score += run - 2;
    }
    for (let y = 0; y < size - 1; y++) {
      for (let x = 0; x < size - 1; x++) {
        const c = matrix[y][x];
        if (matrix[y][x + 1] === c && matrix[y + 1][x] === c && matrix[y + 1][x + 1] === c) score += 3;
      }
    }
    const pattern = "10111010000";
    const reverse = "00001011101";
    for (let y = 0; y < size; y++) {
      const row = matrix[y].map(Boolean).map(v => v ? "1" : "0").join("");
      for (let x = 0; x <= size - 11; x++) {
        const slice = row.slice(x, x + 11);
        if (slice === pattern || slice === reverse) score += 40;
      }
    }
    for (let x = 0; x < size; x++) {
      let col = "";
      for (let y = 0; y < size; y++) col += matrix[y][x] ? "1" : "0";
      for (let y = 0; y <= size - 11; y++) {
        const slice = col.slice(y, y + 11);
        if (slice === pattern || slice === reverse) score += 40;
      }
    }
    const dark = matrix.flat().filter(Boolean).length;
    score += Math.floor(Math.abs(dark * 20 - size * size * 10) / (size * size)) * 10;
    return score;
  };

  function formatBits(mask) {
    let data = (1 << 3) | mask;
    let bitsValue = data << 10;
    const generator = 0x537;
    for (let i = 14; i >= 10; i--) {
      if (((bitsValue >>> i) & 1) !== 0) bitsValue ^= generator << (i - 10);
    }
    return (((data << 10) | bitsValue) ^ 0x5412) & 0x7FFF;
  }

  function drawFormat(matrix, mask) {
    const bitsValue = formatBits(mask);
    const get = i => ((bitsValue >>> i) & 1) !== 0;
    const first = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
    const second = [[size-1,8],[size-2,8],[size-3,8],[size-4,8],[size-5,8],[size-6,8],[size-7,8],[8,size-8],[8,size-7],[8,size-6],[8,size-5],[8,size-4],[8,size-3],[8,size-2],[8,size-1]];
    first.forEach(([x, y], i) => { matrix[y][x] = get(i); });
    second.forEach(([x, y], i) => { matrix[y][x] = get(i); });
  }

  let bestMask = 0;
  let bestMatrix = null;
  let bestPenalty = Infinity;
  for (let mask = 0; mask < 8; mask++) {
    const candidate = drawData(mask);
    drawFormat(candidate, mask);
    const score = penalty(candidate);
    if (score < bestPenalty) {
      bestPenalty = score;
      bestMask = mask;
      bestMatrix = candidate;
    }
  }
  drawFormat(bestMatrix, bestMask);

  const quiet = 4;
  const viewSize = size + quiet * 2;
  const darkPath = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (bestMatrix[y][x]) darkPath.push(`M${x + quiet},${y + quiet}h1v1h-1z`);
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewSize} ${viewSize}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path fill="#111" d="${darkPath.join("")}"/></svg>`;
}

async function handleApi(req, res, parsed) {
  const pathname = parsed.pathname;

  if (req.method === "GET" && pathname === "/api/access-info") {
    return sendJson(res, 200, localUrls(req));
  }

  if (req.method === "GET" && pathname === "/api/qrcode.svg") {
    const text = String(parsed.query.text || localUrls(req).recommendedUrl);
    return send(res, 200, makeQrCodeSvg(text), {
      "content-type": "image/svg+xml; charset=utf-8",
      "cache-control": "no-store"
    });
  }

  if (req.method === "POST" && pathname === "/api/submissions") {
    try {
      const payload = JSON.parse(await readBody(req));
      const answers = payload.answers && typeof payload.answers === "object" ? payload.answers : null;
      if (!answers) return sendJson(res, 400, { error: "Missing answers" });
      const record = {
        id: crypto.randomUUID(),
        submittedAt: new Date().toISOString(),
        ip: req.socket.remoteAddress || "",
        userAgent: req.headers["user-agent"] || "",
        meta: payload.meta || {},
        answers
      };
      await queueWrite(async () => {
        const records = await readResponses();
        records.push(record);
        await writeResponses(records);
      });
      return sendJson(res, 201, { ok: true, id: record.id });
    } catch (error) {
      return sendJson(res, 400, { error: error.message || "Invalid request" });
    }
  }

  if (req.method === "POST" && pathname === "/api/admin/login") {
    try {
      const payload = JSON.parse(await readBody(req, 64 * 1024));
      if (payload.username === ADMIN_USER && payload.password === ADMIN_PASSWORD) {
        createSession(res);
        return sendJson(res, 200, { ok: true, user: ADMIN_USER });
      }
      return sendJson(res, 403, { error: "账号或密码错误" });
    } catch {
      return sendJson(res, 400, { error: "Invalid request" });
    }
  }

  if (req.method === "POST" && pathname === "/api/admin/logout") {
    clearSession(req, res);
    return sendJson(res, 200, { ok: true });
  }

  if (pathname.startsWith("/api/admin/")) {
    if (!requireAdmin(req, res)) return;
  }

  if (req.method === "GET" && pathname === "/api/admin/me") {
    return sendJson(res, 200, { ok: true, user: ADMIN_USER });
  }

  if (req.method === "GET" && pathname === "/api/admin/submissions") {
    const records = (await readResponses()).filter(record => recordMatches(record, parsed.query));
    records.sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
    return sendJson(res, 200, { items: records.map(summarizeRecord), total: records.length });
  }

  if (req.method === "GET" && pathname.startsWith("/api/admin/submissions/")) {
    const id = decodeURIComponent(pathname.split("/").pop());
    const record = (await readResponses()).find(item => item.id === id);
    if (!record) return sendJson(res, 404, { error: "Not found" });
    return sendJson(res, 200, record);
  }

  if (req.method === "GET" && pathname === "/api/admin/export.xls") {
    const records = (await readResponses()).filter(record => recordMatches(record, parsed.query));
    const workbook = buildExportWorkbookWithCharts(records, parsed.query.chartQuestion || "q_current_apps");
    const stamp = new Date().toISOString().slice(0, 10);
    if (parsed.query.preview === "1") {
      return send(res, 200, workbook, {
        "content-type": "text/html; charset=utf-8",
        "content-disposition": "inline"
      });
    }
    return send(res, 200, workbook, {
      "content-type": "application/vnd.ms-excel; charset=utf-8",
      "content-disposition": `attachment; filename="survey-responses-${stamp}.xls"`
    });
  }

  sendJson(res, 404, { error: "Not found" });
}

const server = http.createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const parsed = {
      pathname: requestUrl.pathname,
      query: Object.fromEntries(requestUrl.searchParams.entries())
    };
    if (parsed.pathname.startsWith("/api/")) {
      return await handleApi(req, res, parsed);
    }
    if (parsed.pathname === "/admin") {
      return await serveStatic(req, res, "/admin.html");
    }
    await serveStatic(req, res, parsed.pathname);
  } catch (error) {
    console.error(error);
    sendJson(res, 500, { error: "Internal server error" });
  }
});

ensureDataFile().then(() => {
  server.listen(PORT, "0.0.0.0", () => {
    if (process.env.QUIET !== "1") {
      const urls = localUrls({ headers: { host: `localhost:${PORT}` } });
      console.log(`Survey system is running:`);
      console.log(`- Local: http://localhost:${PORT}/`);
      for (const lanUrl of urls.lanUrls) console.log(`- LAN:   ${lanUrl}`);
      console.log(`- Admin: http://localhost:${PORT}/admin`);
      console.log(`Admin login: ${ADMIN_USER} / ${ADMIN_PASSWORD}`);
    }
  });
});
