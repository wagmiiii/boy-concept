// Check the default film count on desktop and mobile after a slow scroll.
// Usage: node work/check_films.mjs http://localhost:3123/
import { spawn } from "node:child_process";
const url = process.argv[2] || "http://localhost:3123/";
const port = 9337;
const chrome = spawn("google-chrome", ["--headless=new", "--no-sandbox", "--disable-gpu", `--remote-debugging-port=${port}`, "--user-data-dir=/tmp/bc-chrome-films", "about:blank"], { stdio: "ignore" });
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
  if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") logs.push("ERROR: " + m.params.args.map((a) => a.description || a.value).join(" "));
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); }
};
await new Promise((r) => (ws.onopen = r));
const send = (method, params = {}) => new Promise((res) => { pending.set(++id, res); ws.send(JSON.stringify({ id, method, params })); });
const evalJs = async (expression) => { const { result } = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true }); return result?.value; };
await send("Runtime.enable");
await send("Page.enable");
await send("Page.navigate", { url });
await sleep(3200);

async function run(label, w, h, mobile) {
  await send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile });
  await send("Page.navigate", { url });
  await sleep(3000);
  // Slow scroll from the top to the end of the films section.
  const end = await evalJs(`(() => { document.documentElement.style.scrollBehavior = "auto"; const el = document.querySelector("#films"); return el.getBoundingClientRect().top + window.scrollY + el.getBoundingClientRect().height; })()`);
  const mid = await evalJs(`(() => { const el = document.querySelector("#films"); return el.getBoundingClientRect().top + window.scrollY + el.getBoundingClientRect().height * 0.28; })()`);
  const stop = Math.min(end, mid);
  for (let y = 0; y < stop; y += 250) {
    await evalJs(`window.scrollTo(0, ${y})`);
    await sleep(90);
  }
  await evalJs(`window.scrollTo(0, ${stop})`);
  await sleep(1200);
  const shot2 = await send("Page.captureScreenshot", { format: "jpeg", quality: 70 });
  (await import("node:fs")).writeFileSync(`work/shots/films-${label}-grid.jpg`, Buffer.from(shot2.data, "base64"));
  for (let y = stop; y < end; y += 250) {
    await evalJs(`window.scrollTo(0, ${y})`);
    await sleep(90);
  }
  await sleep(1400);
  const out = await evalJs(`JSON.stringify({
    cards: document.querySelectorAll("[data-film-card]").length,
    cols: getComputedStyle(document.querySelector("#films .columns-1, #films [class*='columns-']")).columnCount,
    invisible: [...document.querySelectorAll("[data-film-card]")].filter(c => getComputedStyle(c).opacity === "0" && c.getBoundingClientRect().bottom > 0).length,
    btn: [...document.querySelectorAll("#films button")].map(b => b.textContent.trim()).filter(t => t.startsWith("Show")),
    scrollW: document.documentElement.scrollWidth, innerW: window.innerWidth
  })`);
  console.log(label, out);
  const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 70 });
  const { writeFileSync } = await import("node:fs");
  writeFileSync(`work/shots/films-${label}.jpg`, Buffer.from(shot.data, "base64"));
}

await run("desktop", 1440, 900, false);
await run("mobile", 390, 844, true);
console.log(logs.length ? "LOGS\n" + logs.join("\n") : "NO_ERRORS");
ws.close(); chrome.kill();
