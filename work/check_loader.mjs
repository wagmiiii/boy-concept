// Loader check via CDP. Usage: node work/check_loader.mjs <url> <prefix> [w h]
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
const [url, prefix = "work/shots/loader", w = "1440", h = "900"] = process.argv.slice(2);
const port = 9337;
const chrome = spawn("google-chrome", ["--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${port}`, "--user-data-dir=/tmp/bc-chrome-ldr", `--window-size=${w},${h}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tab;
for (let i = 0; i < 40; i++) {
  try { const r = await fetch(`http://127.0.0.1:${port}/json`); const j = await r.json(); tab = j.find((t) => t.type === "page"); if (tab) break; } catch {}
  await sleep(250);
}
const ws = new WebSocket(tab.webSocketDebuggerUrl);
let id = 0; const pending = new Map(); const logs = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.method === "Runtime.exceptionThrown") logs.push("EXC: " + (m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text));
  if (m.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(m.params.type)) logs.push(m.params.type.toUpperCase() + ": " + m.params.args.map((a) => a.description || a.value).join(" "));
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); }
};
await new Promise((r) => (ws.onopen = r));
const send = (method, params = {}) => new Promise((res) => { pending.set(++id, res); ws.send(JSON.stringify({ id, method, params })); });
const evalJs = async (expression) => { const { result } = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }); return result?.value; };
const shot = async (out) => { const s = await send("Page.captureScreenshot", { format: "jpeg", quality: 75 }); writeFileSync(out, Buffer.from(s.data, "base64")); console.log("saved", out); };
await send("Runtime.enable");
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: +w, height: +h, deviceScaleFactor: 1, mobile: +w < 500 });
const t0 = Date.now();
await send("Page.navigate", { url });
// wait for the navigation to commit so the loader element exists
for (let i = 0; i < 150; i++) {
  const ready = await evalJs(`Boolean(document.getElementById("page-loader")) || document.readyState === "complete"`).catch(() => false);
  if (ready) break;
  await sleep(100);
}
let sawLoader = false;
let seenLoaderEl = false;
let morphShot = false;
let gone = false;
for (let i = 0; i < 140; i++) {
  const info = await evalJs(`JSON.stringify({ exists: Boolean(document.getElementById("page-loader")), loaded: Boolean(window.__bcLoaded), bar: (() => { const f = document.querySelector("#page-loader [style*='width']"); return f ? f.style.width : null; })(), scrollLock: document.documentElement.style.overflow })`);
  const parsed = info ? JSON.parse(info) : { exists: false, loaded: false, bar: null, scrollLock: "" };
  if (parsed.exists) seenLoaderEl = true;
  if (parsed.exists && !sawLoader && parsed.bar && parsed.bar !== "0%") {
    sawLoader = true;
    console.log("LOADER_UP", JSON.stringify({ ms: Date.now() - t0, bar: parsed.bar, scrollLock: parsed.scrollLock }));
    await shot(`${prefix}-loading.jpg`);
  }
  if (parsed.exists && parsed.loaded && !morphShot) {
    morphShot = true;
    await sleep(430);
    await shot(`${prefix}-morph.jpg`);
  }
  if (!parsed.exists && (seenLoaderEl || Date.now() - t0 > 5000)) { gone = true; break; }
  await sleep(70);
}
const post = await evalJs(`JSON.stringify({
  gone: ${gone},
  images: document.querySelectorAll("main img").length,
  imagesLoaded: [...document.querySelectorAll("main img")].filter(i => i.complete && i.naturalWidth > 0).length,
  scrollLock: document.documentElement.style.overflow,
  navLogoOpacity: getComputedStyle(document.querySelector("[data-nav-logo]")).opacity,
  heroLineTransform: getComputedStyle(document.querySelector("[data-hero-line]")).transform,
  words: document.querySelectorAll(".word-inner").length,
  scrollY: window.scrollY
})`);
console.log("POST", post);
await sleep(1600);
const post2 = await evalJs(`JSON.stringify({ heroLineTransform: getComputedStyle(document.querySelector("[data-hero-line]")).transform, heroLineTop: document.querySelector("[data-hero-line]").getBoundingClientRect().top, videoReady: (() => { const v = document.querySelector("#top video"); return v ? v.readyState : null; })() })`);
console.log("POST_AFTER_HERO", post2);
await shot(`${prefix}-after.jpg`);
console.log(logs.length ? "LOGS\n" + logs.join("\n") : "NO_ERRORS");
ws.close(); chrome.kill();
