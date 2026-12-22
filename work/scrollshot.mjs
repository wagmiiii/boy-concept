// Scroll-position screenshots via CDP. Usage: node work/scrollshot.mjs <url> <w> <h> <prefix> '<json [[name, selector, frac], ...]>'
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
const [url, w = "1440", h = "900", prefix = "work/shots/fx", planJson = "[]"] = process.argv.slice(2);
const plan = JSON.parse(planJson);
const port = 9335;
const chrome = spawn("google-chrome", ["--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${port}`, "--user-data-dir=/tmp/bc-chrome-fx", `--window-size=${w},${h}`, "about:blank"], { stdio: "ignore" });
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
await send("Runtime.enable");
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: +w, height: +h, deviceScaleFactor: 1, mobile: +w < 500 });
await send("Page.navigate", { url });
await sleep(3200);
for (const [name, sel, frac] of plan) {
  await evalJs(`(() => { document.documentElement.style.scrollBehavior = "auto"; const el = document.querySelector(${JSON.stringify(sel)}); const top = el.getBoundingClientRect().top + window.scrollY; const hgt = el.getBoundingClientRect().height; window.scrollTo(0, Math.max(0, top + hgt * ${frac} - (window.innerHeight * 0.15))); })()`);
  await sleep(1300);
  const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 70 });
  const out = `${prefix}-${name}.jpg`;
  writeFileSync(out, Buffer.from(shot.data, "base64"));
  console.log("saved", out);
}
const info = await evalJs(`JSON.stringify({ triggers: window.ScrollTrigger ? "global" : "bundled", words: document.querySelectorAll(".word-inner").length, sticky: getComputedStyle(document.querySelector("#process [data-stack-item]")).position, scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth })`);
console.log("INFO", info);
if (logs.length) console.log("LOGS", logs.join("\n"));
ws.close(); chrome.kill();
