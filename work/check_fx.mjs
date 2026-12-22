// Check film filter re-render and reduced-motion fallback. Usage: node work/check_fx.mjs http://localhost:3123/
import { spawn } from "node:child_process";
const url = process.argv[2] || "http://localhost:3123/";
const port = 9336;
const chrome = spawn("google-chrome", ["--headless=new", "--no-sandbox", "--disable-gpu", `--remote-debugging-port=${port}`, "--user-data-dir=/tmp/bc-chrome-chk", "--window-size=1440,900", "about:blank"], { stdio: "ignore" });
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
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url });
await sleep(3000);
const before = await evalJs(`document.querySelectorAll("[data-film-card]").length`);
await evalJs(`(() => { const b = [...document.querySelectorAll("#films button")].find(x => x.textContent.trim().startsWith("Wedding")); b && b.click(); })()`);
await sleep(1500);
const after = await evalJs(`JSON.stringify({ cards: document.querySelectorAll("[data-film-card]").length, hidden: [...document.querySelectorAll("[data-film-card]")].filter(c => { const r = c.getBoundingClientRect(); return r.top < innerHeight && getComputedStyle(c).opacity === "0"; }).length })`);
console.log("FILTER", before, "->", after);

// Reduced motion run
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await send("Page.navigate", { url });
await sleep(3000);
const rm = await evalJs(`JSON.stringify({ words: document.querySelectorAll(".word-inner").length, heroLine: getComputedStyle(document.querySelector("[data-hero-line]")).transform, aboutHeading: getComputedStyle(document.querySelector("#about h2")).transform, heroOpacity: getComputedStyle(document.querySelector("[data-hero-line]")).opacity })`);
console.log("REDUCED", rm);
console.log(logs.length ? "LOGS\n" + logs.join("\n") : "NO_ERRORS");
ws.close(); chrome.kill();
