import test from "node:test";
import assert from "node:assert/strict";
import { Listener, mapTrack, ahead, styleOf, tuningFor, Stage, compile, coverColours } from "../src/index.js";
import { FFT } from "../src/listen/fft.js";
import { song, agreement } from "./music.js";

function hear(s, { track = {}, size = 512, ...how } = {}) {
  const ear = new Listener(s.rate, how), out = { ear, beats: [], bars: [], events: [], states: [] };
  ear.setTrack(track);
  let last = 0;
  for (let i = 0; i < s.left.length; i += size) {
    ear.push(s.left.subarray(i, i + size), s.right.subarray(i, i + size));
    out.events.push(...ear.take());
    const x = ear.read(), beat = Math.floor(x.pos);
    if (x.bpm && beat !== last) { const t = x.t - ((x.pos % 1) * 60) / x.bpm; out.beats.push(t); if ((beat - x.one) % x.metre === 0) out.bars.push(t); }
    last = beat;
    out.states.push(x);
  }
  out.of = (kind) => out.events.filter((e) => e.kind === kind).map((e) => e.t);
  return out;
}
const late = (a, from = 5) => a.filter((t) => t > from);

test("the FFT measures like an AnalyserNode", () => {
  const f = new FFT(1024), out = f.magnitudes((i) => Math.sin((2 * Math.PI * 64 * i) / 1024), new Float32Array(512));
  assert.equal(out.indexOf(Math.max(...out)), 64);
  assert.ok(Math.abs(out[64] - 0.25) < 1e-6); // half the amplitude, halved by the window
});
for (const [name, how, track] of [
  ["house", { bpm: 124 }], ["rock", { bpm: 96, pattern: "back" }], ["drum and bass", { bpm: 174, pattern: "break" }],
  ["48 kHz", { bpm: 128, rate: 48000 }], ["96 kHz", { bpm: 128, rate: 96000 }], ["very quiet", { bpm: 124, gain: 0.03 }], ["a player turned almost all the way down", { bpm: 124, gain: 0.004 }], ["a tag at half tempo", { bpm: 140 }, { bpm: 70, genre: "techno" }],
]) test(`finds the beats, bars and drums: ${name}`, () => {
  const s = song({ plan: [["full", 10]], ...how }), h = hear(s, { track }), T = s.truth;
  assert.ok(Math.abs(h.ear.bpm - how.bpm) < 0.5, `tempo ${h.ear.bpm}`);
  for (const [found, truth, least] of [[h.beats, T.beats, 0.97], [h.bars, T.bars, 0.85], [h.of("kick"), T.kicks, 0.95], [h.of("snare"), T.snares, 0.9], [h.of("hat"), T.hats, 0.7]]) {
    const a = agreement(late(found), late(truth));
    assert.ok(a >= least, `agreement ${a.toFixed(2)} should be ${least}`);
  }
});
for (const [metre, name] of [[3, "a waltz"], [5, "five"], [6, "six"], [7, "seven"]]) test(`finds bars of ${metre}: ${name}`, () => {
  const s = song({ bpm: 132, metre, plan: [["full", Math.ceil(80 / metre)]] }), h = hear(s), from = 16;
  if (metre !== 6) { // six can be counted in slower beats too, but it has only one 1
    assert.ok(agreement(late(h.beats, from), late(s.truth.beats, from)) > 0.95);
    assert.equal(h.ear.metre.length, metre);
  }
  assert.ok(agreement(late(h.bars, from), late(s.truth.bars, from)) > 0.9, "the 1");
});
test("the length of a bar can be told", () => {
  const ear = new Listener(44100), s = song({ bpm: 132, plan: [["full", 8]] });
  ear.metre.fix(3);
  ear.push(s.left, s.right);
  assert.equal(ear.read().metre, 3);
});
test("a beat that starts out between the beats finds its place", () => {
  const s = song({ bpm: 124, pattern: "back", plan: [["full", 14]] }), ear = new Listener(44100), at = [];
  let last = 0, moved = false;
  for (let i = 0; i < s.left.length; i += 441) {
    ear.push(s.left.subarray(i, i + 441), s.right.subarray(i, i + 441));
    if (!moved && ear.time > 8) { ear.tempo.grid.start += ear.tempo.grid.period / 2; ear.tempo.side = 0; moved = true; }
    const x = ear.read(), beat = Math.floor(x.pos);
    if (beat !== last && x.t > 16) at.push(x.t - ((x.pos % 1) * 60) / x.bpm);
    last = beat;
  }
  assert.ok(agreement(at, late(s.truth.beats, 16)) > 0.95);
});
test("the size of the chunks makes no difference", () => {
  const s = song({ plan: [["full", 5]] }), a = hear(s, { size: 128 }), b = hear(s, { size: 4096 });
  assert.deepEqual(a.events, b.events);
  assert.equal(a.ear.pos, b.ear.pos);
});
test("one drop, where it is, after a build-up", () => {
  const s = song({ bpm: 128, plan: [["full", 8], ["break", 4], ["rise", 4], ["full", 6]] }), h = hear(s), [drop] = h.of("drop");
  assert.equal(h.of("drop").length, 1);
  assert.ok(Math.abs(drop - s.truth.drops[0]) < 0.05, `at ${drop}`);
  const names = h.events.filter((e) => e.kind === "section").map((e) => e.name);
  assert.deepEqual(names.slice(names.indexOf("groove")), ["groove", "breakdown", "build", "drop", "groove"]);
  assert.ok(Math.max(...h.states.map((x) => x.build)) > 0.6);
});
test("beats never come twice or go back, even when the tempo changes", () => {
  const a = song({ bpm: 120, plan: [["full", 6]] }), b = song({ bpm: 141, plan: [["full", 8]] });
  const join = (k) => { const x = new Float32Array(a.left.length + b.left.length); x.set(a[k]); x.set(b[k], a.left.length); return x; };
  const h = hear({ rate: 44100, left: join("left"), right: join("right") });
  h.states.reduce((p, s) => { assert.ok(s.pos >= p.pos); return s; });
  assert.ok(Math.abs(h.ear.bpm - 141) < 1, `tempo ${h.ear.bpm}`);
});
test("beats stay on the beat after a new track, a long silence and a seek", () => {
  const s = song({ bpm: 124, plan: [["full", 8]] }), part = (a, b) => [s.left.subarray(a * 44100, b * 44100), s.right.subarray(a * 44100, b * 44100)];
  for (const between of [(e) => e.setTrack({ title: "B" }, { fresh: true }), (e) => e.push(new Float32Array(44100 * 3.21)), (e) => e.jump()]) {
    const ear = new Listener(44100);
    ear.push(...part(0, 7.3));
    between(ear);
    const from = ear.pushed / 44100, found = [];
    let last = Math.floor(ear.pos);
    for (let i = 0; i < 12; i += 0.02) {
      ear.push(...part(i, i + 0.02));
      const x = ear.read(), b = Math.floor(x.pos);
      if (b !== last && x.bpm) found.push(x.t - ((x.pos % 1) * 60) / x.bpm - from);
      last = b;
    }
    const a = agreement(late(found, 6), late(s.truth.beats, 6).filter((t) => t < 12));
    assert.ok(a > 0.9 && Math.abs(ear.bpm - 124) < 0.5, `${between}: ${a}, ${ear.bpm} BPM`);
  }
});
test("the count in a bar only ever goes on or starts over at 1", () => {
  // Music that moves its bars by two beats halfway: the hardest case.
  const a = song({ bpm: 124, plan: [["full", 8]] }), cut = Math.round(a.beat * 30 * 44100), h = new Listener(44100), counts = [];
  let last = 0;
  for (const part of [a.left.subarray(0, cut), a.left]) for (let i = 0; i < part.length; i += 441) {
    h.push(part.subarray(i, i + 441));
    const x = h.read(), beat = Math.floor(x.pos);
    if (beat !== last) counts.push((((beat - x.one) % x.metre) + x.metre) % x.metre);
    last = beat;
  }
  let over = 0;
  counts.reduce((p, c) => { if (c !== (p + 1) % 4) { assert.equal(c, 0); over++; } return c; });
  assert.ok(over >= 1 && over <= 3, `${over} times`);
});
test("silence, noise and bad samples are survived", () => {
  const ear = new Listener(44100);
  ear.push(new Float32Array(44100 * 3));
  assert.deepEqual([ear.read().section, ear.bpm, ear.take().filter((e) => e.kind !== "section")], ["silent", 0, []]);
  ear.push(new Float32Array(44100).fill(NaN));
  ear.push(Float32Array.from({ length: 44100 }, () => Math.random() * 2 - 1));
  assert.ok(Object.values(ear.read()).every((x) => typeof x !== "number" || Number.isFinite(x)));
});
test("the past can be read, for sound that's heard later", () => {
  const s = song({ plan: [["full", 6]] }), ear = new Listener(44100);
  const n = 44100 * 8;
  ear.push(s.left.subarray(0, n), s.right.subarray(0, n));
  const now = ear.read(), before = ear.read(8 - 0.25);
  assert.ok(Math.abs(now.pos - before.pos - (0.25 * ear.bpm) / 60) < 0.02);
  assert.equal(ear.look(7.75).left.at(-1), s.left[44100 * 7.75 - 1]);
  assert.ok(ear.take(7.75).every((e) => e.t <= 7.75));
});
test("a map knows what's coming", async () => {
  const s = song({ bpm: 128, plan: [["full", 6], ["break", 3], ["rise", 3], ["full", 4]] }), map = JSON.parse(JSON.stringify(await mapTrack(s.left, s.right, s.rate)));
  assert.ok(Math.abs(map.bpm - 128) < 0.3);
  assert.equal(map.drops.length, 1);
  const a = ahead(map, s.truth.drops[0] - 5);
  assert.ok(Math.abs(a.drop - 5) < 0.06, `in ${a.drop}`);
  assert.equal(ahead(map, s.truth.drops[0] - 0.5).section, "drop");
  assert.equal(ahead(map, 1e4).drop, Infinity);
  await assert.rejects(mapTrack(s.left, s.right, s.rate, { pause: 0, signal: AbortSignal.abort() }));
});
test("genres", () => {
  for (const [g, want] of [["Drum & Bass", "dnb"], ["Pop; Synthwave", "synth"], ["Pop Rock", "rock"], ["Réggaeton", "latin"], ["Electronic", "house"], ["Nu Metal", "metal"], ["Lo-Fi Hip Hop", "lofi"], ["Mongolian throat singing", ""]]) assert.equal(styleOf(g), want, g);
  assert.equal(tuningFor({ genre: "Techno", bpm: 66 }).bpm, 132);
  assert.equal(tuningFor({ genre: "Techno" }, "", { style: "jazz" }).source, "chosen");
});

const run = (body, f, how = {}) => { const s = new Stage(compile(`${how.before || ""}\nfunction draw(v) { ${body} }`).js); s.setTrack(how.track || { title: "A" }); (Array.isArray(f) ? f : [f]).forEach((x) => s.frame({ dt: 1 / 60, w: 200, h: 100, dpr: 1, ...x })); return s.v; };
function frames(s, fps) {
  const ear = new Listener(s.rate), out = [], size = Math.round(s.rate / fps);
  for (let i = 0; i + size <= s.left.length; i += size) { ear.push(s.left.subarray(i, i + size), s.right.subarray(i, i + size)); out.push({ dt: 1 / fps, playing: true, rate: s.rate, state: ear.read(), events: ear.take(), ...ear.look() }); }
  return out;
}
test("v counts the same at 60, 144 and 15 frames a second", () => {
  const s = song({ plan: [["full", 6]] });
  const [a, b, c] = [60, 144, 15].map((fps) => run("if (v.every(4)) n++; v.n = n; if (v.kick.hit) k++; v.k = k; if (v.t < 10) v.loud = [v.bass, v.mid, v.treble, v.level];", frames(s, fps), { before: "let n = 0, k = 0;" }));
  for (const x of [b, c]) { assert.equal(x.beat.count, a.beat.count); assert.equal(x.n, a.n); assert.equal(x.k, a.k); assert.equal(x.kick.count, a.kick.count); }
  assert.ok(a.k > 18, `${a.k} kicks`);
  assert.ok(a.loud[0] > 0.5 && a.loud[0] < 1, `loudness ${a.loud}`);
  assert.equal(a.wave.length, 2048);
});
test("v is quiet when nothing plays, and settles to exactly 0", () => {
  const s = song({ plan: [["full", 1]] }), v = run("v.bars(48); v.peaks(48); v.b = v.bars(48); v.p = v.peaks(48);", [...frames(s, 60), ...Array(600).fill({ playing: false })]);
  assert.deepEqual([v.bass, v.level, v.wave.length, v.meter.left.peak, Math.max(...v.b), Math.max(...v.p)], [0, 0, 0, -Infinity, 0, 0]);
});
test("a tone shows up at its place", () => {
  const ear = new Listener(44100), hz = 1000;
  ear.push(Float32Array.from({ length: 44100 }, (_, i) => 0.5 * Math.sin((2 * Math.PI * hz * i) / 44100)));
  const v = run("v.b = v.bars(100); v.at = v.place(1000);", { playing: true, rate: 44100, state: ear.read(), events: [], ...ear.look() });
  assert.ok(Math.abs(v.b.indexOf(Math.max(...v.b)) - v.at * 100) < 2);
  assert.ok(Math.abs(v.meter.left.peak + 6.02) < 0.05);
});
test("chance is the same for the same track", () => {
  const roll = (title) => run("v.r = [v.random(), v.random(), v.random(7), v.pick(['a','b','c'], 3)];", {}, { track: { title } }).r;
  assert.deepEqual(roll("A"), roll("A"));
  assert.notDeepEqual(roll("A"), roll("B"));
  const many = Array.from({ length: 4000 }, (_, i) => 0).length && run("v.r = Array.from({ length: 4000 }, (_, i) => v.random(i));", {}).r;
  assert.ok(Math.abs(many.reduce((a, b) => a + b) / 4000 - 0.5) < 0.02);
});
test("colours", () => {
  const v = run("v.r = [v.mix(0.5, '#000', '#fff'), v.mix(0, 'rgb(1, 2, 3)', '#fff'), v.mix(1, '#000', '#f00', '#00f8')];", {});
  assert.deepEqual(v.r, ["rgb(128, 128, 128)", "rgb(1, 2, 3)", "rgba(0, 0, 255, 0.533)"]);
  const px = new Uint8Array(400).map((_, i) => (i < 240 ? [30, 30, 30, 255] : i < 340 ? [220, 20, 40, 255] : [20, 60, 220, 255])[i % 4]);
  assert.deepEqual(coverColours(px), ["#dc1428", "#143cdc"]);
});
