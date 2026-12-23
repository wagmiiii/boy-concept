// Mobile audit via CDP: burger menu, show-more counts, overflow, screenshots.
// Usage: node work/check_mobile.mjs <url> <w> <h> <prefix>
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";

const [url, w = "390", h = "844", prefix = "work/shots/mob"] = process.argv.slice(2);
const port = 9341;
const chrome = spawn(
  "google-chrome",
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--hide-scrollbars",
    `--remote-debugging-port=${port}`,
    "--user-data-dir=/tmp/bc-chrome-mob",
    `--window-size=${w},${h}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tab;
for (let i = 0; i < 40; i++) {
  try {
    const r = await fetch(`http://127.0.0.1:${port}/json`);
    const j = await r.json();
    tab = j.find((t) => t.type === "page");
    if (tab) break;
  } catch {}
  await sleep(250);
}
const ws = new WebSocket(tab.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
const logs = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.method === "Runtime.exceptionThrown")
    logs.push("EXC: " + (m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text));
  if (m.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(m.params.type))
    logs.push(m.params.type.toUpperCase() + ": " + m.params.args.map((a) => a.description || a.value).join(" "));
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m.result);
    pending.delete(m.id);
  }
};
await new Promise((r) => (ws.onopen = r));
const send = (method, params = {}) =>
  new Promise((res) => {
    pending.set(++id, res);
    ws.send(JSON.stringify({ id, method, params }));
  });
const evalJs = async (expression) => {
  const { result } = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  return result?.value;
};
const shot = async (name) => {
  const s = await send("Page.captureScreenshot", { format: "jpeg", quality: 70 });
  const out = `${prefix}-${name}.jpg`;
  writeFileSync(out, Buffer.from(s.data, "base64"));
  console.log("saved", out);
};

await send("Runtime.enable");
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: +w, height: +h, deviceScaleFactor: 2, mobile: +w < 500 });
await send("Page.navigate", { url });
await sleep(4200);

const before = await evalJs(`JSON.stringify({
  scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth,
  wall: document.querySelectorAll("[data-wall-tile]").length,
  films: document.querySelectorAll("[data-film-card]").length,
  overflowers: [...document.querySelectorAll("main *")].filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && (r.right > window.innerWidth + 1) && !el.closest(".no-scrollbar"); }).slice(0, 8).map(el => el.tagName + "." + String(el.className).slice(0, 60)),
  burger: !!document.querySelector('[aria-controls="mobile-menu"]'),
  desktopNavVisible: getComputedStyle(document.querySelector("header ul")).display
})`);
console.log("BEFORE", before);
await shot("top");

// Open the burger menu.
await evalJs(`document.querySelector('[aria-controls="mobile-menu"]').click()`);
await sleep(800);
const menu = await evalJs(`JSON.stringify({
  expanded: document.querySelector('[aria-controls="mobile-menu"]').getAttribute("aria-expanded"),
  menuVisible: getComputedStyle(document.getElementById("mobile-menu")).visibility,
  menuLinks: document.querySelectorAll("#mobile-menu a").length,
  rootOverflow: document.documentElement.style.overflow
})`);
console.log("MENU", menu);
await shot("menu");
await evalJs(`document.querySelector('#mobile-menu a[href="#work"]').click()`);
await sleep(1400);
const afterClose = await evalJs(`JSON.stringify({
  expanded: document.querySelector('[aria-controls="mobile-menu"]').getAttribute("aria-expanded"),
  menuVisible: getComputedStyle(document.getElementById("mobile-menu")).visibility,
  rootOverflow: document.documentElement.style.overflow,
  y: Math.round(window.scrollY),
  workTop: Math.round(document.getElementById("work").getBoundingClientRect().top)
})`);
console.log("AFTER_CLOSE", afterClose);
await shot("wall-3");

// Show more on the wall.
await evalJs(`(() => { const b = [...document.querySelectorAll("#work button")].find(x => /Show more/i.test(x.textContent)); b.click(); })()`);
await sleep(900);
const wallMore = await evalJs(`JSON.stringify({
  wall: document.querySelectorAll("[data-wall-tile]").length,
  btn: [...document.querySelectorAll("#work button")].map(b => b.textContent.trim()).join("|"),
  scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth
})`);
console.log("WALL_MORE", wallMore);
await shot("wall-all");

// Films: count before and after.
await evalJs(`(() => { document.documentElement.style.scrollBehavior = "auto"; const el = document.getElementById("films"); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY); })()`);
await sleep(1300);
const filmsBefore = await evalJs(`document.querySelectorAll("[data-film-card]").length`);
await shot("films-3");
await evalJs(`(() => { const b = [...document.querySelectorAll("#films button")].find(x => /Show more/i.test(x.textContent)); b.click(); })()`);
await sleep(1300);
const filmsAfter = await evalJs(`JSON.stringify({
  films: document.querySelectorAll("[data-film-card]").length,
  btn: [...document.querySelectorAll("#films button")].filter(b => /show/i.test(b.textContent)).map(b => b.textContent.trim()).join("|"),
  scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth
})`);
console.log("FILMS", filmsBefore, filmsAfter);
await shot("films-all");

// Contact + footer overflow check.
await evalJs(`(() => { const el = document.getElementById("contact"); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY); })()`);
await sleep(1200);
await shot("contact");
const end = await evalJs(`JSON.stringify({ scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth })`);
console.log("END", end);
if (logs.length) console.log("LOGS\n" + logs.join("\n"));
ws.close();
chrome.kill();
