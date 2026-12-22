// Full-page screenshot via Chrome DevTools Protocol (Node 22 WebSocket).
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
const [url, out, w = "1440", h = "1000", full = "1", sel = ""] = process.argv.slice(2);
const port = 9333;
const chrome = spawn("google-chrome", ["--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${port}`, "--user-data-dir=/tmp/bc-chrome", `--window-size=${w},${h}`, "about:blank"], { stdio: "ignore" });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let tab;
for (let i = 0; i < 40; i++) {
  try { const r = await fetch(`http://127.0.0.1:${port}/json`); const j = await r.json(); tab = j.find((t) => t.type === "page"); if (tab) break; } catch {}
  await sleep(250);
}
const ws = new WebSocket(tab.webSocketDebuggerUrl);
let id = 0; const pending = new Map();
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); } };
await new Promise((r) => (ws.onopen = r));
const send = (method, params = {}) => new Promise((res) => { pending.set(++id, res); ws.send(JSON.stringify({ id, method, params })); });
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: +w, height: +h, deviceScaleFactor: 1, mobile: +w < 500 });
await send("Page.navigate", { url });
await sleep(3500);
// scroll through the page so lazy images load
if (full === "1") {
  const { result } = await send("Runtime.evaluate", { expression: "document.documentElement.scrollHeight", returnByValue: true });
  const total = result.value;
  for (let y = 0; y < total; y += +h) { await send("Runtime.evaluate", { expression: `window.scrollTo(0,${y})` }); await sleep(350); }
  await send("Runtime.evaluate", { expression: "window.scrollTo(0,0)" });
  await sleep(900);
}
if (sel) {
  await send("Runtime.evaluate", { expression: `(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 64); })()` });
  await sleep(1200);
}
const shot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: full === "1" });
writeFileSync(out, Buffer.from(shot.data, "base64"));
ws.close(); chrome.kill();
console.log("saved", out);
