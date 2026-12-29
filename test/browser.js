// The whole engine in a real browser: sound in, pictures out, and nothing else. node test/browser.js [looks|safety] [folder for screenshots]
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import assert from "node:assert/strict";
import { song } from "./music.js";

let playwright;
try { playwright = createRequire(import.meta.url)("playwright"); } catch { playwright = createRequire(execSync("npm root -g").toString().trim() + "/x.js")("playwright"); }
const read = (f) => readFileSync(new URL(f, import.meta.url)), [group, shots] = process.argv.slice(2);
const s = song({ bpm: 128, plan: [["full", 8], ["break", 3], ["rise", 3], ["full", 8]] }), sound = new Float32Array(s.left.length * 2);
sound.set(s.left); sound.set(s.right, s.left.length);
let leaks = 0;
const server = createServer((q, r) => {
  const files = { "/engine.js": ["text/javascript", () => read("../dist/visualiser-engine.js")], "/sound": ["application/octet-stream", () => Buffer.from(sound.buffer)], "/": ["text/html", () => "<!doctype html><body style='margin:0;background:#fff'><div id=box style='width:640px;height:360px'></div>"] };
  if (q.url === "/leak") leaks++;
  const f = files[q.url];
  r.writeHead(f ? 200 : 404, { "content-type": f?.[0] || "text/plain", "access-control-allow-origin": "*" }).end(f?.[1]());
}).listen(0);
await new Promise((r) => server.once("listening", r));
const origin = `http://localhost:${server.address().port}`;
const browser = await playwright.chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
page.on("pageerror", (e) => { console.log("page error:", e.message); process.exitCode = 1; });
await page.goto(origin);
await page.evaluate(async () => {
  const { Engine } = await import("/engine.js");
  const engine = (window.engine = new Engine(document.querySelector("#box"), { patience: 1500, theme: { accent: "#ff2050", ink: "#111113" } }));
  window.problems = []; window.took = []; window.skipped = 0;
  engine.addEventListener("problem", (e) => problems.push(e.detail));
  engine.addEventListener("frame", (e) => { took.push(e.detail.took); skipped += e.detail.skipped; });
  const all = new Float32Array(await (await fetch("/sound")).arrayBuffer()), n = all.length / 2;
  const context = (window.context = new AudioContext({ sampleRate: 44100 })), buffer = context.createBuffer(2, n, 44100);
  buffer.copyToChannel(all.subarray(0, n), 0); buffer.copyToChannel(all.subarray(n), 1);
  const out = new GainNode(context, { gain: 0.5 });
  out.connect(context.destination);
  let node = null;
  window.restart = () => { node?.stop(); node = new AudioBufferSourceNode(context, { buffer, loop: true }); node.connect(out); node.start(); };
  await engine.listen(out);
  engine.setTrack({ title: "Test", artist: "Nobody", genre: "House", duration: n / 44100 });
  engine.setPlaying(true);
  restart();
  // Runs code for a while and gives back what went wrong.
  window.run = async (code, ms, values, early) => { problems.length = took.length = 0; const r = engine.load(code, values); if (!r.ok) return r.problems; const end = performance.now() + ms; while (performance.now() < end && !(early && problems.length)) await new Promise((r) => setTimeout(r, 50)); return [...problems]; };
});
const run = (code, ms = 700, values, early = false) => page.evaluate((a) => window.run(...a), [code, ms, values, early]);
const say = (code, ms) => run(code, ms, undefined, true); // for code that answers with an error
// Without a graphics card the first frame can take seconds, so a picture waits for the third.
const drawn = () => page.waitForFunction(() => took.length >= 3, null, { timeout: 10000 });
const shot = async (name) => { const b = await page.locator("#box").screenshot(shots ? { path: `${shots}/${name}.png` } : {}); return page.evaluate(async (url) => { const i = await createImageBitmap(await (await fetch(url)).blob()), g = new OffscreenCanvas(i.width, i.height).getContext("2d"); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, i.width, i.height).data; const seen = new Set(); for (let k = 0; k < d.length; k += 4) seen.add((d[k] << 16) | (d[k + 1] << 8) | d[k + 2]); return seen.size; }, "data:image/png;base64," + b.toString("base64")); };
let now = "";
const check = async (name, f) => {
  if (group && group !== now) return;
  try { await f(); console.log("ok    ", name); } catch (e) { process.exitCode = 1; console.log("not ok", name, "\n   ", e.message); } };

now = "looks";
// The usual limit for a frame: without a graphics card the first few are slow.
await page.evaluate(() => { engine.patience = 4000; });
const examples = JSON.parse(read("fixture-examples.json"));
const catwalk = readFileSync(new URL("../dist/catwalk.js", import.meta.url), "utf8");
for (const beams of ["lasers", "soft"]) await check(`catwalk with beams: ${beams}`, async () => {
  assert.deepEqual(await run(catwalk.replace('BEAMS = "auto"', `BEAMS = "${beams}"`), 1500), []);
  await drawn();
  assert.ok((await shot(`catwalk-${beams}`)) > 200);
});
for (const camera of ["outleft", "above", "below"]) await check(`catwalk from outside: ${camera}`, async () => {
  assert.deepEqual(await run(catwalk.replace('CAMERA = "auto"', `CAMERA = "${camera}"`), 1500), []);
  await drawn();
  assert.ok((await shot(`catwalk-${camera}`)) > 200);
});
for (const scene of ["square", "chevron", "bracket", "star", "triangle", "ring", "iris", "arc", "bar"]) await check(`catwalk: ${scene}`, async () => {
  for (const debug of ["false", "true"]) {
    assert.deepEqual(await run(catwalk.replace('SCENE = "auto"', `SCENE = "${scene}"`).replace("DEBUG = false", "DEBUG = " + debug), 1500), []);
    await drawn();
    assert.ok((await shot(`catwalk-${scene}${debug === "true" ? "-debug" : ""}`)) > 200);
  }
});
for (const [name, code] of Object.entries(examples)) await check(`example: ${name}`, async () => {
  assert.deepEqual(await run(code), []);
  const colours = await shot(name.split(/[ ,]/)[0].toLowerCase());
  assert.ok(name === "Blank" ? colours === 1 : colours > 3, `${colours} colours`);
});
await check("every way to grow, every wave", async () => {
  for (const EDGE of ["bottom", "top", "left", "right", "middle", "centre"]) assert.deepEqual(await run(examples["Bars, line and filled area"], 150, { EDGE, STYLE: "area", PEAK_STYLE: "both", SHADE: true, FILL: "fade" }), []);
  for (const SHOW of ["stereo", "split", "field"]) assert.deepEqual(await run(examples["Waves and stereo field"], 150, { SHOW, TRAIL: true, GLOW: true }), []);
});
await check("the pasteable debug view", async () => {
  await page.evaluate(() => { restart(); engine.setPosition(0); });
  const code = read("../dist/music-brain.js").toString();
  assert.deepEqual(await run(code, 9000), []);
  assert.ok((await shot("brain")) > 20);
  for (const [w, h] of [[1100, 520], [300, 640]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.evaluate(([w, h]) => { const b = document.querySelector("#box").style; b.width = w + "px"; b.height = h + "px"; }, [w, h]);
    await page.waitForTimeout(600);
    await shot(`brain-${w}`);
  }
  assert.deepEqual(await page.evaluate(() => problems), []);
  await page.setViewportSize({ width: 640, height: 360 });
  await page.evaluate(() => { const b = document.querySelector("#box").style; b.width = "640px"; b.height = "360px"; });
});
await check("Stage Lights runs as it is, with WebGL", async () => {
  assert.deepEqual(await run(read("fixture-stage-lights.js").toString(), 9000, { QUALITY: "light" }), []);
  assert.ok((await shot("stage-lights")) > 1000);
  assert.ok(await page.evaluate(() => took.length > 10), "frames were drawn");
});
now = "safety";
await page.evaluate(() => { engine.patience = 1500; });
await check("v knows the beat", async () => {
  // Without a network, an error is a way to say something.
  await page.evaluate(() => { restart(); engine.setPosition(0); });
  const [p] = await say("function draw(v) { if (v.t > 4 && v.beat.sure > 0.3 && v.kick.count > 2) throw new Error(JSON.stringify([v.beat.bpm, v.style.name, v.song.section, v.track.artist])); }", 9000);
  const [bpm, ...rest] = JSON.parse(p.message);
  assert.ok(Math.abs(bpm - 128) < 1, `${bpm} BPM`);
  assert.deepEqual([rest[0], rest[2]], ["house", "Nobody"]);
});
await check("the cover arrives, with its colours", async () => {
  await page.evaluate(async () => { const c = new OffscreenCanvas(1200, 1200), g = c.getContext("2d"); g.fillStyle = "#e01030"; g.fillRect(0, 0, 1200, 1200); await engine.setCover(c); });
  const [p] = await say('const C = "var(--cover)"; // Colour\nfunction draw(v) { if (v.track.cover && v.t > 0.2) { v.g.drawImage(v.track.cover, 0, 0, 9, 9); throw new Error([v.track.cover.width, C].join()); } }');
  assert.equal(p.message, "800,#e01030");
});
await check("nothing can be loaded or sent", async () => {
  const tries = {
    fetch: `fetch("${origin}/leak")`, noCors: `fetch("${origin}/leak", { mode: "no-cors" })`, elsewhere: `new (async () => {}).constructor('return import("${origin}/leak")')()`,
    socket: `new Promise((a, b) => { const s = new WebSocket("${origin.replace("http", "ws")}/leak"); s.onopen = a; s.onerror = () => b(1); })`,
    request: `new Promise((a, b) => { const x = new XMLHttpRequest(); x.open("GET", "${origin}/leak"); x.onload = a; x.onerror = () => b(1); x.send(); })`,
    script: `(async () => importScripts("${origin}/leak"))()`, font: `new FontFace("x", "url(${origin}/leak)").load()`, database: `(async () => { const r = indexedDB.open("x"); await new Promise((a, b) => { r.onsuccess = a; r.onerror = b; }); })()`,
    nested: `new Promise((a, b) => { const w = new Worker(URL.createObjectURL(new Blob(['fetch("${origin}/leak").then(() => postMessage(1), () => postMessage(0))']))); w.onmessage = (e) => (e.data ? a() : b()); w.onerror = b; })`,
  };
  const [p] = await say(`const got = {}; let n = 0;\n${Object.entries(tries).map(([k, x]) => `(async () => { await ${x}; })().then(() => (got.${k} = "GOT OUT"), () => (got.${k} = "no")).finally(() => n++);`).join("\n")}\nfunction draw(v) { if (n === ${Object.keys(tries).length} || v.t > 1.5) throw new Error(JSON.stringify(got)); }`, 2500);
  assert.deepEqual(JSON.parse(p.message), Object.fromEntries(Object.keys(tries).map((k) => [k, "no"])));
  assert.equal(leaks, 0);
  await page.evaluate(() => fetch("/leak"));
  assert.equal(leaks, 1, "the page itself can, so the test would have noticed");
});
await check("an endless loop is stopped, and the page doesn't notice", async () => {
  const began = Date.now();
  await run("function draw(v) { if (v.t > 0.1) while (true); }", 300);
  assert.ok(Date.now() - began < 1500, "the page answers");
  await page.waitForTimeout(6000);
  const p = await page.evaluate(() => problems.at(-1));
  assert.match(p?.message || "", /never ends/);
  assert.deepEqual(await run(examples.Ring), []); // and the next one runs
});
await check("a mistake is reported once, with its line", async () => {
  const p = await run("function draw(v) {\n  v.clear();\n  nothing.x = 1;\n}", 500);
  assert.deepEqual([p.length, p[0].line, p[0].message], [1, 3, "nothing is not defined"]);
});
await check("options and theme change while it runs", async () => {
  await run('const C = "var(--accent)"; // Colour\nconst ON = false; // On\nfunction draw(v) { v.g.fillStyle = ON ? C : "#000"; v.g.fillRect(0, 0, v.w, v.h); }', 300);
  const pixel = async () => { await page.waitForTimeout(250); const b = await page.locator("#box").screenshot(); return page.evaluate(async (u) => { const g = new OffscreenCanvas(1, 1).getContext("2d"); g.drawImage(await createImageBitmap(await (await fetch(u)).blob()), 0, 0); return [...g.getImageData(0, 0, 1, 1).data].join(); }, "data:image/png;base64," + b.toString("base64")); };
  assert.equal(await pixel(), "0,0,0,255");
  await page.evaluate(() => engine.setOption("ON", true));
  assert.equal(await pixel(), "255,32,80,255");
  await page.evaluate(() => engine.setTheme({ accent: "#00ff00" }));
  assert.equal(await pixel(), "0,255,0,255");
});
await page.evaluate(() => { engine.dispose(); });
await browser.close();
server.close();
