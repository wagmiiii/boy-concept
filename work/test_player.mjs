// Check the hero reel and the film player in headless Chrome (CDP).
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
const port = 9334;
const url = process.argv[2] || "http://localhost:3123/";
const chrome = spawn("google-chrome", ["--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--autoplay-policy=no-user-gesture-required", `--remote-debugging-port=${port}`, "--user-data-dir=/tmp/bc-chrome2", "--window-size=1440,1000", "about:blank"], { stdio: "ignore" });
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
const ev = async (expr) => (await send("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result?.value;
await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
await send("Page.navigate", { url });
await sleep(4000);
console.log("hero:", JSON.stringify(await ev(`(() => { const v = document.querySelector('#top video'); return v ? { src: v.currentSrc.split('/').pop(), ready: v.readyState, t: +v.currentTime.toFixed(2), paused: v.paused, muted: v.muted, w: v.videoWidth, h: v.videoHeight, dur: +(v.duration||0).toFixed(2), err: v.error && v.error.message } : null; })()`)));
// sound toggle
await ev(`document.querySelector('#top button')?.click()`);
await sleep(600);
console.log("hero after toggle:", JSON.stringify(await ev(`(() => { const v = document.querySelector('#top video'); return { muted: v.muted, t: +v.currentTime.toFixed(2), paused: v.paused }; })()`)));
// open film 01
await ev(`(() => { const b = [...document.querySelectorAll('#films button')].find(x => x.textContent.includes('ARFF Day 2 Reel')); b?.scrollIntoView(); b?.click(); })()`);
await sleep(3500);
console.log("film:", JSON.stringify(await ev(`(() => { const v = document.querySelector('[role=dialog] video'); return v ? { src: v.currentSrc.split('/').pop(), ready: v.readyState, t: +v.currentTime.toFixed(2), paused: v.paused, muted: v.muted, w: v.videoWidth, h: v.videoHeight, dur: +(v.duration||0).toFixed(2), err: v.error && v.error.message } : null; })()`)));
const shot = await send("Page.captureScreenshot", { format: "png" });
writeFileSync(process.argv[3] || "work/shots/player.png", Buffer.from(shot.data, "base64"));
// close with Escape
await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
await sleep(400);
console.log("dialog open after ESC:", await ev(`!!document.querySelector('[role=dialog]')`));
ws.close(); chrome.kill();
