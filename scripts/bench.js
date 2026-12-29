// Compares the engine with a visualiser that does its own listening: node scripts/bench.js visualiser.js [raw stereo f32 44100 files…]
import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { Listener } from "../src/listen/listener.js";
import { song, agreement } from "../test/music.js";

function engine({ left, right, rate }, track) {
  const ear = new Listener(rate), beats = [], events = [], bars = [];
  ear.setTrack(track);
  let last = 0, cost = performance.now(), sure = 0, n = 0;
  const bpms = [];
  for (let i = 0; i < left.length; i += 512) {
    ear.push(left.subarray(i, i + 512), right.subarray(i, i + 512));
    events.push(...ear.take());
    const s = ear.read();
    if (s.bpm && Math.floor(s.pos) !== last) { const t = s.t - ((s.pos % 1) * 60) / s.bpm; beats.push(t); bpms.push(s.bpm); if ((Math.floor(s.pos) - s.one) % s.metre === 0) bars.push(t); }
    last = Math.floor(s.pos); sure += s.sure; n++;
  }
  return { beats, bars, events, bpms, sure: sure / n, cost: (performance.now() - cost) / (left.length / rate) / 10 };
}
// The visualiser's own functions, called once a frame as the host would.
function original(code, { left, right, rate }, fps) {
  const from = code.indexOf("function clamp"), listening = code.indexOf("// ---- Listening ----"), end = code.indexOf("// ---- The lighting desk ----");
  const parts = code.match(/^let env = .*$/m)[0] + "\n" + code.match(/^let ear = .*$/m)[0] + "\n" + code.slice(from, code.indexOf("\n", from)) + "\n" + code.slice(listening, end);
  const { listen, findBeat, beat } = new Function(parts + "\nreturn { listen, findBeat, beat: () => beat };")();
  const mono = left.map((l, i) => (l + right[i]) / 2), beats = [], kicks = [], bpms = [];
  let look = 0, id = null, lastTick = -9, lastKick = -9;
  for (let f = 1; f < (left.length / rate) * fps; f++) {
    const t = f / fps, at = Math.round(t * rate), wave = new Float32Array(2048);
    wave.set(mono.subarray(Math.max(0, at - 2048), at), Math.max(0, 2048 - at));
    const { kick } = listen({ raw: { mono: wave }, rate, t, dt: 1 / fps });
    if (kick > 0.28 && t - lastKick > 0.2) { kicks.push(t); lastKick = t; }
    if (t > look) { look = t + 0.4; findBeat(122, 0.8); }
    const b = beat();
    if (b) { const now = Math.floor((t - b.start) / b.period); if (now !== id && t - lastTick > b.period * 0.6) { id = now; lastTick = t; beats.push(b.start + now * b.period); bpms.push(60 / b.period); } }
  }
  return { beats, kicks, bpms };
}
const middle = (a) => (a.length ? [...a].sort((x, y) => x - y)[a.length >> 1] : 0), pc = (x) => String(Math.round(x * 100)).padStart(3) + "%";
const code = process.argv[2] && readFileSync(process.argv[2], "utf8");
const cases = [
  ["house 124", { bpm: 124 }], ["techno 138", { bpm: 138, seed: 2 }], ["rock 96", { bpm: 96, pattern: "back" }], ["rock 151", { bpm: 151, pattern: "back" }],
  ["dnb 174", { bpm: 174, pattern: "break" }], ["slow 76", { bpm: 76, pattern: "back" }], ["quiet 124 (-30 dB)", { bpm: 124, gain: 0.03 }],
  ["drop 128", { bpm: 128, plan: [["full", 8], ["break", 4], ["rise", 4], ["full", 8]] }],
];
if (!process.argv[3]) console.log("Agreement with the truth after the first 4 s (within 50 ms)\n" + "".padEnd(22) + "engine: beats bars kicks snares hats | original at 60 fps: beats kicks | at 20 fps: beats kicks");
const files = process.argv.slice(3).filter((f) => f !== "--real");
for (const [name, how] of files.length ? [] : cases) {
  const s = song({ plan: [["full", 12]], ...how }), late = (a) => a.filter((t) => t > 4), T = s.truth, e = engine(s);
  const of = (k) => late(e.events.filter((x) => x.kind === k).map((x) => x.t));
  let line = name.padEnd(29) + [pc(agreement(late(e.beats), late(T.beats))), pc(agreement(late(e.bars), late(T.bars))), pc(agreement(of("kick"), late(T.kicks))), pc(agreement(of("snare"), late(T.snares))), pc(agreement(of("hat"), late(T.hats)))].join("  ");
  if (code) for (const fps of [60, 20]) { const o = original(code, s, fps); line += "  |  " + pc(agreement(late(o.beats), late(T.beats))) + "  " + pc(agreement(late(o.kicks), late(T.kicks))); }
  console.log(line + `   ${middle(e.bpms).toFixed(1)} BPM, ${e.cost.toFixed(2)}% CPU` + (T.drops.length ? `, drops ${of("drop").map((x) => x.toFixed(2))} (true ${T.drops.map((x) => x.toFixed(2))})` : ""));
}
for (const file of files) {
  const b = readFileSync(file), all = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), n = all.length / 2;
  const s = { rate: 44100, left: Float32Array.from({ length: n }, (_, i) => all[i * 2]), right: Float32Array.from({ length: n }, (_, i) => all[i * 2 + 1]) };
  let ref = null; try { ref = JSON.parse(readFileSync(file + ".json", "utf8")); } catch {}
  const e = engine(s), count = (k) => e.events.filter((x) => x.kind === k).length, late = (a) => a.filter((t) => t > 5);
  let line = `${basename(file).slice(0, 24).padEnd(25)} ${(n / 44100).toFixed(0)}s  engine ${middle(e.bpms).toFixed(1)} BPM sure ${e.sure.toFixed(2)}`;
  if (ref) line += ` agree ${pc(agreement(late(e.beats), late(ref.beats), 0.07))} (librosa ${ref.bpm.toFixed(1)})`;
  if (code) for (const fps of [60, 20]) { const o = original(code, s, fps); line += ` | orig@${fps} ${middle(o.bpms).toFixed(1)}` + (ref ? ` ${pc(agreement(late(o.beats), late(ref.beats), 0.07))}` : ""); }
  console.log(line + ` | kicks ${count("kick")} snares ${count("snare")} hats ${count("hat")} | ` + e.events.filter((x) => x.kind === "section" || x.kind === "drop").map((x) => `${(x.name || "DROP").slice(0, 6)}@${x.t.toFixed(0)}`).join(" "));
}
