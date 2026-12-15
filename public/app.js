const $ = (id) => document.getElementById(id);
function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${icons[
    name
  ]
    .map(
      ([tag, attrs]) =>
        `<${tag} ${Object.entries(attrs)
          .map(([k, v]) => `${k}="${v}"`)
          .join(" ")}/>`,
    )
    .join("")}</svg>`;
}
document
  .querySelectorAll("[data-i]")
  .forEach((el) => (el.outerHTML = icon(el.dataset.i)));
const escapeHTML = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
function day(ago = 0, month = false) {
  const d = new Date();
  if (month) d.setMonth(d.getMonth() - ago, 1);
  else d.setDate(d.getDate() - ago);
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()]
    .map((n) => String(n).padStart(2, "0"))
    .join("-")
    .slice(0, month ? 7 : 10);
}
const steps = [
  "了解报考条件",
  "学习航空法规",
  "复习气象与空域",
  "完成理论模拟题",
  "通过理论考试",
  "完成实操培训",
  "通过实操考试",
  "领取证照",
];
const cities = {
  深圳: [22.54, 114.06],
  北京: [39.9, 116.41],
  上海: [31.23, 121.47],
  广州: [23.13, 113.26],
  杭州: [30.27, 120.15],
  成都: [30.57, 104.07],
  南京: [32.06, 118.8],
  武汉: [30.59, 114.3],
  重庆: [29.56, 106.55],
  西安: [34.26, 108.94],
};
const key = "skylog-v1";
let state = {
  city: "深圳",
  done: [0, 1, 2, 3, 4],
  sample: true,
  logs: [
    36, 52, 25, 64, 0, 45, 28, 33, 46, 29, 52, 38, 45, 29, 48, 36, 22, 40,
  ].flatMap((minutes, i) =>
    minutes
      ? [
          {
            id: i,
            date: day(i < 7 ? i : i * 3),
            place: ["深圳湾公园", "大沙河生态长廊", "人才公园", "莲花山公园"][
              i % 4
            ],
            model: i % 3 ? "DJI Mini 4 Pro" : "DJI Air 3S",
            minutes,
            note: "",
            demo: true,
          },
        ]
      : [],
  ),
};
let timer;
function notify(text) {
  $("toast").textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => ($("toast").textContent = ""), 3000);
}
try {
  state = JSON.parse(localStorage.getItem(key)) || state;
  localStorage.setItem(key, JSON.stringify(state));
} catch {
  notify("本地存储不可用，数据仅在本页有效");
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
    notify("已保存到本机");
  } catch {
    notify("未能保存到本机，请检查浏览器存储空间");
  }
  render();
}
function chart() {
  const count = Number($("range").value),
    monthly = count === 180;
  const points = Array.from({ length: monthly ? 6 : count }, (_, i) => {
    const date = day((monthly ? 6 : count) - 1 - i, monthly);
    return {
      date,
      total: state.logs.reduce(
        (sum, l) => sum + (l.date.startsWith(date) ? l.minutes : 0),
        0,
      ),
    };
  });
  const step = Math.max(
    5,
    Math.ceil(Math.max(...points.map((p) => p.total)) / 20) * 5,
  );
  $("chart").innerHTML =
    Array.from(
      { length: 5 },
      (_, i) =>
        `<div class="line" style="bottom:${i * 25}%"><span>${step * i}</span></div>`,
    ).join("") +
    points
      .map(
        ({ date, total }, i) =>
          `<div class="bar" tabindex="0" aria-label="${date} ${total}分钟"><b style="height:${(total / (4 * step)) * 100}%"></b><em>${count === 30 && i % 5 ? "" : monthly ? Number(date.slice(5)) + "月" : date.slice(5).replace("-", "/")}</em><span>${date}<br>${total} 分钟</span></div>`,
      )
      .join("");
}
let page;
function render() {
  page = ["logs", "study"].includes(location.hash.slice(1))
    ? location.hash.slice(1)
    : "home";
  document.body.className = page;
  document
    .querySelectorAll("nav a")
    .forEach((a) => a.classList.toggle("active", a.hash === "#" + page));
  const total = state.logs.reduce((sum, l) => sum + l.minutes, 0);
  $("stats").innerHTML = [
    [
      "timer",
      "累计时长",
      `${Math.floor(total / 60)} <small>时</small> ${total % 60} <small>分</small>`,
    ],
    ["drone", "飞行架次", state.logs.length + " <small>次</small>"],
    [
      "map-pin",
      "飞行地点",
      new Set(state.logs.map((l) => l.place)).size + " <small>处</small>",
    ],
  ]
    .map(
      ([symbol, label, value]) =>
        `<div>${icon(symbol)} ${label}<strong>${value}</strong></div>`,
    )
    .join("");
  const percent = Math.round((state.done.length / steps.length) * 100);
  $("progress").innerHTML =
    `<div class="ring" style="--p:${percent}%"><strong>${percent}%</strong></div><div><b>CAAC 无人机操控员</b><p>已完成 ${state.done.length} / ${steps.length} 项${state.sample ? " · 示例" : ""}</p><small>${steps.find((_, i) => !state.done.includes(i)) ? "下一步 · " + steps.find((_, i) => !state.done.includes(i)) : "全部完成"}</small></div>`;
  $("tasks").innerHTML = steps
    .map(
      (label, i) =>
        `<label><input type="checkbox" value="${i}" ${state.done.includes(i) ? "checked" : ""}>${label}</label>`,
    )
    .join("");
  $("logTitle").textContent = page === "logs" ? "飞行日志" : "最近飞行";
  $("clear").hidden = !state.sample && !state.logs.some((l) => l.demo);
  chart();
  list();
}
function list() {
  const q = page === "logs" ? $("search").value.trim().toLowerCase() : "";
  const logs = state.logs
    .filter((l) =>
      [l.place, l.model, l.date, l.note].join(" ").toLowerCase().includes(q),
    )
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, page === "logs" ? Infinity : 4);
  $("list").innerHTML =
    logs
      .map(
        (l) =>
          `<div class="entry"><i>${icon("drone")}</i><div><b>${escapeHTML(l.place)}</b>${l.demo ? " <small>示例</small>" : ""}<p>${l.date} · ${escapeHTML(l.model)}</p>${page === "logs" ? escapeHTML(l.note) : ""}</div><strong>${l.minutes} 分钟</strong><button data-edit="${l.id}" aria-label="编辑">${icon("pencil")}</button><button data-delete="${l.id}" aria-label="删除">${icon("x")}</button></div>`,
      )
      .join("") || "<p>没有匹配的记录</p>";
}
$("tasks").onchange = (e) => {
  const n = Number(e.target.value);
  state.done = e.target.checked
    ? [...state.done, n]
    : state.done.filter((x) => x !== n);
  state.sample = false;
  save();
};
$("range").onchange = chart;
$("search").oninput = list;
window.onhashchange = () => {
  render();
  window.scrollTo(0, 0);
};
function edit(log) {
  $("title").textContent = log ? "编辑飞行" : "记录飞行";
  $("fields").innerHTML =
    [
      ["date", "飞行日期", `type="date" max="${day()}"`],
      ["place", "飞行地点", 'maxlength="60"'],
      ["model", "无人机型号", 'maxlength="50"'],
      ["minutes", "飞行时长（分钟）", 'type="number" min="1" max="1440"'],
    ]
      .map(
        ([name, label, attrs]) =>
          `<label>${label}<input required name="${name}" ${attrs} value="${escapeHTML(log?.[name] ?? (name === "date" ? day() : ""))}"></label>`,
      )
      .join("") +
    `<label>备注（选填）<textarea name="note" maxlength="500">${escapeHTML(log?.note || "")}</textarea></label>`;
  $("editor").onsubmit = (e) => {
    e.preventDefault();
    const entry = Object.fromEntries(new FormData(e.target));
    entry.place = entry.place.trim();
    entry.model = entry.model.trim();
    if (!entry.place || !entry.model) return alert("请填写地点和型号");
    entry.minutes = Number(entry.minutes);
    if (log) Object.assign(log, entry, { demo: false });
    else state.logs.unshift({ ...entry, id: Date.now() });
    $("modal").close();
    $("search").value = "";
    save();
  };
  $("modal").showModal();
}
$("add").onclick = () => edit();
$("close").onclick = $("cancel").onclick = () => $("modal").close();
$("list").onclick = (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const log = state.logs.find(
    (l) => l.id === Number(btn.dataset.edit ?? btn.dataset.delete),
  );
  if (btn.hasAttribute("data-edit")) edit(log);
  else if (confirm(`删除 ${log.date} 的「${log.place}」记录？`)) {
    state.logs = state.logs.filter((l) => l !== log);
    save();
  }
};
$("clear").onclick = () => {
  if (confirm("清除示例飞行及未修改的示例考证进度？")) {
    state.logs = state.logs.filter((l) => !l.demo);
    if (state.sample) state.done = [];
    state.sample = false;
    save();
  }
};
let request;
async function weather() {
  const [lat, lon] = cities[state.city];
  request?.abort();
  const controller = (request = new AbortController());
  const timeout = setTimeout(() => controller.abort(), 9000);
  $("forecast").textContent = "正在获取天气…";
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,wind_speed_10m,wind_gusts_10m,precipitation,weather_code&wind_speed_unit=ms&timezone=Asia%2FShanghai`,
      { signal: controller.signal },
    );
    if (!response.ok) throw Error();
    const { current: c } = await response.json();
    if (request !== controller) return;
    const {
      temperature_2m: t,
      wind_speed_10m: w,
      wind_gusts_10m: g,
      precipitation: r,
      weather_code: code,
    } = c;
    if (![t, w, g, r, code].every(Number.isFinite)) throw Error();
    const condition =
      code === 0
        ? "晴"
        : code <= 3
          ? "多云或阴"
          : code <= 48
            ? "雾"
            : code >= 95
              ? "雷暴"
              : (code >= 71 && code <= 77) || (code >= 85 && code <= 86)
                ? "降雪"
                : "降雨";
    const tip =
      code > 3 || r > 0
        ? "注意降水、雷暴或低能见度，建议暂缓飞行。"
        : Math.max(w, g) >= 8
          ? "风力较强，建议暂缓飞行。"
          : "起飞前请核对现场风况、机型限制和空域要求。";
    $("forecast").innerHTML =
      `<div class="temp">${icon("cloud-sun")} ${Math.round(t)}° <small>${condition} · ${escapeHTML(c.time.slice(11))}</small></div><div class="row">${icon("wind")} 风速 ${w} m/s · 阵风 ${g} m/s</div><p>${tip}</p>`;
  } catch {
    if (request === controller)
      $("forecast").innerHTML =
        "<p>天气暂不可用，请检查网络后刷新。</p>飞行前请确认当地风速、降水和能见度。";
  } finally {
    clearTimeout(timeout);
  }
}
$("city").innerHTML = Object.keys(cities)
  .map((c) => `<option>${c}</option>`)
  .join("");
$("city").value = state.city;
$("city").onchange = () => {
  state.city = $("city").value;
  save();
  weather();
};
$("refresh").onclick = weather;
render();
weather();
