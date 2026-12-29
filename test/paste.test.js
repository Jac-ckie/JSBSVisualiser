import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { compile, fitAll, visible } from "../src/index.js";
import { song, agreement } from "./music.js";
const code = readFileSync(new URL("../dist/music-brain.js", import.meta.url), "utf8"), made = compile(code);

test("the pasted file has only its own options, and no complaints", () => {
  assert.deepEqual(made.problems, []);
  assert.deepEqual(made.options.map((o) => o.name), ["GENRE", "BAR", "DEBUG", "HISTORY"]);
});
// Like the real thing: windows of the latest 4096 samples, in blocks of 128, at uneven moments.
for (const fps of [60, 144, 20]) test(`hears everything at ${fps} frames a second`, () => {
  const s = song({ bpm: 128, plan: [["full", 8], ["break", 3], ["rise", 3], ["full", 5]] }), mono = s.left.map((x, i) => (x + s.right[i]) / 2);
  const { hear } = new Function(code + "\nreturn { hear };")();
  const near = 0.05 + 1.5 / fps, late0 = (a) => a.filter((t) => t > 5); // a hit shows in the first frame after it
  const kicks = [], snares = [], beats = [], drops = [];
  for (let t = 0.1, f = 0; t < mono.length / 44100; f++) {
    const dt = (1 / fps) * (0.7 + 0.6 * ((f * 7919 % 101) / 101)), end = Math.floor((t * 44100) / 128) * 128, raw = new Float32Array(4096);
    raw.set(mono.subarray(Math.max(0, end - 4096), end), Math.max(0, 4096 - end));
    const m = hear({ t, dt, rate: 44100, playing: true, raw: { mono: raw }, track: { title: "A", position: t } });
    if (m.kick.hit) kicks.push(t); if (m.snare.hit) snares.push(t); if (m.beat.on && m.beat.bpm) beats.push(t); if (m.drop.hit) drops.push(t);
    t += dt;
  }
  const late = (a) => a.filter((t) => t > 5), T = s.truth;
  const got = [[kicks, T.kicks], [snares, T.snares], [beats, T.beats]].map(([a, b]) => agreement(late(a), late(b), near));
  assert.equal(late0(kicks).length, late0(T.kicks).length, "every kick once, and nothing else");
  assert.ok(got.every((x) => x > 0.95), got.join());
  assert.equal(drops.length, 1);
  assert.ok(Math.abs(drops[0] - T.drops[0]) < near);
});
test("a new song starts counting from nothing, and silence has no kicks", () => {
  const s = song({ bpm: 128, plan: [["full", 6]] }), { hear } = new Function(code + "\nreturn { hear };")();
  const play = (title, sound) => { let m; for (let t = 0.1; t < 6; t += 1 / 60) { const end = Math.floor((t * 44100) / 128) * 128, raw = new Float32Array(4096); raw.set(sound.subarray(Math.max(0, end - 4096), end), Math.max(0, 4096 - end)); m = hear({ t, dt: 1 / 60, rate: 44100, playing: true, raw: { mono: raw }, track: { title, position: t } }); } return m; };
  const a = play("A", s.left), b = play("B", s.left);
  assert.ok(a.kick.count > 8);
  assert.ok(Math.abs(b.kick.count - a.kick.count) <= 1, `${a.kick.count} and then ${b.kick.count}`);
  assert.equal(play("C", new Float32Array(s.left.length)).kick.count, 0);
});

const catwalk = readFileSync(new URL("../dist/catwalk.js", import.meta.url), "utf8");
test("the catwalk's options all make sense to the box", () => {
  const c = compile(catwalk);
  assert.deepEqual(c.problems, []);
  // Only what the head file offers: any other const with a plain value would show up as a box nobody understands.
  const head = ["head", "genre"].map((f) => readFileSync(new URL(`../paste/${f === "head" ? "catwalk.head" : f}.js`, import.meta.url), "utf8")).join("\n");
  assert.deepEqual(c.options.map((o) => o.name).sort(), [...head.matchAll(/^const (\w+)/gm)].map((m) => m[1]).sort());
  const plain = [...catwalk.matchAll(/^const (\w+) = (-?[\d.]+|"[^"]*"|`[^`$]*`|true|false)[;,]/gm)].map((m) => m[1]);
  assert.deepEqual(plain.filter((n) => !c.options.some((o) => o.name === n)), []);
  for (const o of c.options) assert.ok(typeof o.value !== "number" || o.max > o.min, o.name + " needs a slider");
  assert.doesNotMatch(head, /in steps of/, "KayPlay doesn't know that, and puts it in the label");
  // A comma inside a choice's label would split it into two choices, one of which means nothing.
  for (const o of c.options) for (const x of o.choices ?? []) assert.match(String(x.value), /^[a-z\d]+$/, o.name);
  assert.ok(c.options.every((o) => o.group.foldable), "a section that can't be folded");
  assert.deepEqual([...new Set(c.options.filter((o) => o.group.open).map((o) => o.group.name))], ["Show", "Colours"]);
  const shown = (values) => visible(c.options, { ...fitAll(c.options), ...values });
  assert.ok(shown({}).includes("OPENING") && !shown({ SCENE: "square" }).includes("OPENING") && !shown({ BEAMS: "off" }).includes("BEAMPOWER"));
});
/** The director without a picture: what it decides through a song with a build-up and a drop. */
function perform(options = {}, fps = 30) {
  let code = catwalk;
  for (const [k, x] of Object.entries(options)) code = code.replace(new RegExp(`const ${k} = [^;]+;`), () => `const ${k} = ${JSON.stringify(x)};`);
  const s = song({ bpm: 126, plan: [["full", 10], ["break", 4], ["rise", 4], ["full", 8]] }), mono = s.left.map((x, i) => (x + s.right[i]) / 2);
  const show = new Function(code + "\nrgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);\nreturn { hear, direct, stage: opening() };")(), frames = [];
  for (let t = 0.1; t < mono.length / 44100; t += 1 / fps) {
    const end = Math.floor((t * 44100) / 128) * 128, raw = new Float32Array(4096);
    raw.set(mono.subarray(Math.max(0, end - 4096), end), Math.max(0, 4096 - end));
    const v = { t, dt: 1 / fps, rate: 44100, playing: true, raw: { mono: raw }, track: { title: "A", position: t } }, m = show.hear(v);
    show.direct(v, m, show.stage);
    const S = show.stage;
    frames.push({ t, arcs: S.layers.filter((l) => l.kind === "arc").map((l) => 360 - (l.tip * 360) / Math.PI), shot: S.shot, cam: [...S.cam], look: S.beam.look, power: S.beam.power, line: [...S.beam.line], reach: S.layers.map((l) => (l.kind === "bar" ? Math.hypot(l.size + 0.36, l.tip + 0.06) / Math.SQRT2 : l.kind === "arc" ? (l.size + 0.36) / Math.SQRT2 : l.kind === "triangle" ? (2 * l.size + 0.42) / Math.SQRT2 : l.kind === "ring" ? (l.size + 0.36) / Math.SQRT2 : l.kind === "iris" ? (l.tip + 0.08) / Math.SQRT2 : l.kind === "star" ? Math.hypot(l.tip + 0.4, 0.3) / Math.SQRT2 : l.kind === "square" ? l.size + 0.36 : l.kind === "bracket" ? Math.hypot(l.size + l.gap + 0.36, l.size + 0.36) / Math.SQRT2 : (l.size + 0.36 / Math.sin(l.half)) / Math.SQRT2) * Math.SQRT2), gaps: S.layers.map((l) => (l.kind === "chevron" ? l.size * Math.sin(l.half) : l.size) - 0.055), scene: S.scene, wish: S.wish, spin: S.spin, whirl: S.whirl, rush: S.rush, busy: S.busy / 8, gone: S.id + S.travel, drop: m.drop.hit, bar: m.bar.on, section: m.section, beat: m.beat.phase, one: m.bar.beat === 0, size: S.layers[2].size, roam: [...S.roam], move: S.move, clock: S.clock, mix: S.mix, risen: S.risen, beam: S.beam.power, sticks: S.layers.map((l) => l.stick && { ...l.stick }), layerZ: S.layers.map((l) => l.z), tip: S.layers[2].tip, gap: S.layers[2].gap, lean: (S.layers[2].lean * Math.PI) / 180, id: S.layers[2].id, layers: S.layers.map((l) => [l.z, l.angle, l.size, l.light]) });
  }
  return frames;
}
test("scenes only change on the 1 of a bar or on a drop, and a drop lands on opposite", () => {
  const f = perform(), turns = f.filter((x, i) => i && x.scene !== f[i - 1].scene);
  assert.ok(turns.length >= 2, "changes: " + turns.length);
  assert.ok(turns.every((x) => x.bar || x.drop), "in the middle of a bar");
  const drop = f.find((x) => x.drop);
  assert.ok(drop && turns.includes(drop));
  assert.equal(drop.wish, { square: 45, chevron: 180, bracket: 90, star: 36, triangle: 60, ring: 60, iris: 22.5, arc: 180, bar: 180 }[drop.scene]);
  assert.ok(f.every((x) => x.layers.flat().every(Number.isFinite)));
});
test("shapes are smallest on the 1, and options are obeyed", () => {
  const f = perform({ SCENE: "square", TWIST: "own", TWISTBY: 77, SPIN: 0 }).filter((x) => x.t > 10 && x.t < 18 && x.section === "groove");
  assert.ok(f.length > 100 && f.every((x) => x.scene === "square" && x.wish === 77 && x.spin === 0));
  const mean = (a) => a.reduce((s, x) => s + x.size, 0) / a.length, on = f.filter((x) => x.one && x.beat > 0.05 && x.beat < 0.22), off = f.filter((x) => x.beat > 0.6 && x.beat < 0.8); // the third layer is a touch later
  assert.ok(mean(on) < mean(off) * 0.85, `${mean(on)} and ${mean(off)}`);
});
test("stars shrink on the 1, spin, and their points push out as they close", () => {
  const f = perform({ SCENE: "star" }).filter((x) => x.t > 10 && x.t < 18 && x.section === "groove"), mean = (a, k) => a.reduce((n, x) => n + k(x), 0) / a.length;
  const on = f.filter((x) => x.one && x.beat > 0.05 && x.beat < 0.22), off = f.filter((x) => x.beat > 0.6 && x.beat < 0.8);
  assert.ok(mean(on, (x) => x.size) < 0.85 * mean(off, (x) => x.size));
  assert.ok(mean(on, (x) => x.tip / x.size) > 1.08 * mean(off, (x) => x.tip / x.size));
  const spins = f.map((x) => x.spin); // there and back, when it sways
  assert.ok(Math.max(...spins) - Math.min(...spins) > 0.3 && f.every((x) => x.tip > 1.2 * x.size));
});
test("arcs grow on the beat, stay as set without growth, and never close up", () => {
  const angles = (options) => perform({ SCENE: "arc", ...options }, 20).flatMap((x) => x.arcs), most = (a) => Math.max(...a), least = (a) => Math.min(...a);
  const grows = angles({}), fixed = angles({ ARCGROW: 0 }), wide = angles({ ARC: 300, ARCGROW: 90 });
  assert.ok(least(grows) > 119.99 && least(grows) < 125, `starts at ${least(grows)}`);
  assert.ok(most(grows) > 145 && most(grows) < 160.01, `grows to ${most(grows)}`);
  assert.ok(fixed.every((a) => Math.abs(a - 120) < 0.01));
  assert.ok(most(wide) < 345.01);
});
test("no light or block ever touches the catwalk, however the options are set", () => {
  const corner = Math.hypot(0.8, 0.56); // from the middle they turn around
  for (const options of [{}, { SCENE: "square", CLOSE: 150 }, { SCENE: "chevron", CLOSE: 150, OPENING: 60, FLEX: 45, THICK: 2.5 }, { SCENE: "bracket", CLOSE: 150, THICK: 2.5 }, { SCENE: "star", CLOSE: 150, THICK: 2.5 }, { SCENE: "triangle", CLOSE: 150, THICK: 2.5 }, { SCENE: "ring", CLOSE: 150, THICK: 2.5 }, { SCENE: "iris", CLOSE: 150, THICK: 2.5 }, { SCENE: "arc", ARC: 300, ARCGROW: 90, CLOSE: 150, THICK: 2.5 }, { SCENE: "bar", CLOSE: 150, THICK: 2.5 }])
    assert.ok(Math.min(...perform(options, 20).flatMap((x) => x.gaps)) > corner, JSON.stringify(options));
});
test("no light ever reaches the light tracks, not even on a drop", () => {
  for (const SCENE of ["square", "chevron", "bracket", "star", "triangle", "ring", "iris", "arc", "bar"]) for (const STAGE of ["still", "moving"]) for (const f of perform({ SCENE, STAGE, MIX: false }, 20)) {
    const [x, y] = catwalk.match(/^let TRACK = \[([\d., ]+)\]/m)[1].split(",").map(Number), away = Math.hypot(x, y - 0.5), [, apart, count] = f.line, wide = f.look === "ring" ? apart : (apart * (count - 1)) / 2;
    assert.ok(Math.max(...f.reach) < away - wide, `${SCENE} at ${f.t}`);
    assert.ok(x + wide < 3.55, "into the hall");
  }
});
test("brackets slam shut on the 1 at any angle, sometimes without turning, and don't stay at one angle", () => {
  const all = perform({ SCENE: "bracket", TWIST: "line" }), f = all.filter((x) => x.t > 6 && x.section === "groove"), deg = (x) => (x.lean * 180) / Math.PI;
  const slams = [];
  for (let i = 1; i < all.length; i++) if (f.includes(all[i]) && all[i].one && all[i].beat > 0.2 && all[i - 1].beat <= 0.2) slams.push([all[i], all[i - Math.round(30 * 0.43)]]); // and most of a beat earlier
  assert.ok(slams.length >= 4 && slams.every(([x]) => x.gap < 0.15), JSON.stringify(slams.map(([x]) => x.gap)));
  const turned = slams.map(([x, was]) => Math.abs(deg(x) - deg(was)));
  assert.ok(turned.some((d) => d < 1), "never in place: " + turned);
  assert.ok(new Set(slams.map(([x]) => Math.round(deg(x) / 10))).size >= 2, "always the same angle");
  assert.ok(Math.max(...f.filter((x) => !x.one && x.beat > 0.5 && x.beat < 0.7).map((x) => x.gap)) > 0.8);
});
test("movement is even: no more jumping from frame to frame than the music asks for", () => {
  const f = perform({ SCENE: "square", TWIST: "line" }, 60).filter((x) => x.t > 10 && x.t < 17), uneven = [];
  for (let i = 2; i < f.length; i++) uneven.push(Math.abs(f[i].spin - 2 * f[i - 1].spin + f[i - 2].spin) * (180 / Math.PI));
  uneven.sort((a, b) => a - b);
  assert.ok(uneven[Math.floor(uneven.length * 0.95)] < 0.6, "degrees: " + uneven[Math.floor(uneven.length * 0.95)]);
});
test("the camera goes outside now and then, or as told, and never flies through the lights", () => {
  const out = (x) => /^(out|above|below)/.test(x.shot), auto = perform();
  assert.ok(auto.some(out) && auto.some((x) => !out(x)), [...new Set(auto.map((x) => x.shot))].join());
  auto.forEach((x, i) => {
    const was = auto[i - 1];
    if (!was || was.shot === x.shot) return;
    assert.ok(!(out(was) && out(x)), "outside twice in a row");
    if (out(was) !== out(x)) assert.ok(out(x) === Math.hypot(x.cam[0], x.cam[1]) > 5, "a cut, not a flight");
  });
  assert.ok(perform({ CAMERA: "inside" }, 20).every((x) => !out(x)));
  const only = perform({ CAMERA: "outside" }, 20).slice(1);
  assert.ok(only.every(out) && new Set(only.map((x) => x.shot)).size > 1);
  assert.ok(perform({ CAMERA: "above" }, 20).every((x) => x.shot === "above" && x.cam[1] > 5));
});
test("spin and forward speed follow the part of the song and turn round, but only as told", () => {
  const f = perform({ SCENE: "square", STAGE: "moving" }), drop = f.find((x) => x.drop), mean = (a, k) => a.reduce((n, x) => n + Math.abs(x[k]), 0) / a.length;
  const calm = f.filter((x) => x.section === "breakdown").slice(-30), loud = f.filter((x) => x.t > drop.t && x.section === "drop");
  assert.ok(mean(loud, "whirl") > 1.5 * mean(calm, "whirl") && mean(loud, "rush") > 1.5 * mean(calm, "rush"));
  assert.ok(f.some((x) => x.whirl > 0.2) && f.some((x) => x.whirl < -0.2), "never turns round");
  assert.ok(Math.sign(f[f.indexOf(drop) - 1].whirl) !== Math.sign(drop.whirl), "a drop turns it round");
  f.forEach((x, i) => i && assert.ok(x.gone >= f[i - 1].gone && x.gone - f[i - 1].gone < 0.12, "forward only, and never a jump"));
  assert.ok(perform({ WAY: "left" }, 20).slice(20).every((x) => x.whirl > 0) && perform({ WAY: "right" }, 20).slice(20).every((x) => x.whirl < 0));
  assert.ok(perform({ VARY: 0 }, 20).slice(40).every((x) => Math.abs(x.rush - 1) < 0.05 && Math.abs(x.whirl) < 1.01));
  assert.ok(perform({ SPIN: 0, TRAVEL: 0, STAGE: "moving" }, 20).every((x, i, a) => x.spin === 0 && x.gone === a[0].gone));
});
test("on a still stage every shot is one smooth move, inside and outside, and a drop goes in", () => {
  for (const CAMERA of ["auto", "outside", "centre", "above"]) {
    const f = perform({ SCENE: "ring", CAMERA }), out = (x) => /^(out|above|below)/.test(x.shot), moves = new Set(f.map((x) => x.move));
    assert.ok(f.every((x) => x.gone === f[0].gone && x.layerZ.every((z, i) => z === f[0].layerZ[i])), "the stage moved");
    assert.ok(f.some((x) => Math.abs(x.spin - f[0].spin) > 1), "shapes still spin");
    assert.ok(moves.size >= 3, CAMERA + " only does " + [...moves]);
    const drop = f.findIndex((x) => x.drop);
    assert.ok(f[drop].move === "push");
    let from = 0, shots = 0;
    for (let i = 1; i <= f.length; i++) {
      if (i < f.length && f[i].move === f[i - 1].move && f[i].shot === f[i - 1].shot && !(f[i].drop && !f[i - 1].drop)) {
        assert.ok(f[i].roam.every((r, k) => Math.abs(r - f[i - 1].roam[k]) < 0.12), `${CAMERA}: a jump at ${f[i].t}`);
        continue;
      }
      if (i - from > 90) { // well into it, it goes one way only
        const part = f.slice(from + 60, i), k = f[from].move === "rise" ? 1 : f[from].move === "slide" && !out(f[from]) ? 0 : 2, steps = part.slice(1).map((x, n) => x.roam[k] - part[n].roam[k]);
        assert.ok(steps.every((d) => d >= -1e-6) || steps.every((d) => d <= 1e-6), `${CAMERA}: ${f[from].move} turns back`);
        shots++;
      }
      from = i;
    }
    assert.ok(shots >= 3);
    for (const x of f) if (!out(x)) assert.ok(x.roam[2] < x.layerZ[0] - 0.9, "through the nearest shape"); else assert.ok(x.cam[5] + x.roam[2] > (x.shot === "above" ? 2.5 : 3.8) && Math.max(Math.abs(x.cam[0] + x.roam[0]), Math.abs(x.cam[1] + x.roam[1])) > (x.shot === "below" ? 4.5 : 6), "too close");
  }
  assert.ok(perform({ TRAVEL: 0 }, 20).every((x) => x.roam.every((r) => r === 0)));
});
test("sticks dive in on the beat, pass under the catwalk and touch nothing", () => {
  for (const STAGE of ["still", "moving"]) {
    const f = perform({ STICKS: 10, STAGE, MIX: false }), landed = [];
    f.forEach((x, n) => x.sticks.forEach((k, i) => {
      if (!k) return;
      const up = [-Math.cos(k.angle), Math.sin(k.angle)], away = ([a, b]) => Math.abs((a - k.foot) * up[1] - (b + 4.2) * up[0]);
      for (const corner of [[-WIDE, 0], [WIDE, 0], [-WIDE, -0.16], [WIDE, -0.16]]) assert.ok(away(corner) > 0.35, "into the catwalk");
      assert.ok((0 - k.foot) * up[1] - (0 + 4.2) * up[0] !== 0 && k.foot > 0 && k.foot - 4.04 / Math.tan(k.angle) < -WIDE, "not under the catwalk");
      assert.ok(away([-3.25, 3.35]) > 0.45, "into a light track");
      if (k.hit !== null && !f[n - 1].sticks.some((j) => j && j.hit === k.hit)) landed.push([x, k]);
    }));
    assert.ok(landed.length >= 6 && new Set(landed.map(([, k]) => k.side)).size === 2, "both sides");
    for (const [x, k] of landed) assert.ok(k.shift === 0 && Math.abs(x.clock * 2 - Math.round(x.clock * 2)) < 0.25, `off the beat: ${x.clock}`);
    const drop = f.find((x) => x.drop);
    assert.ok(landed.filter(([x]) => x.t > drop.t && x.t < drop.t + 3).length >= 3, "a drop brings several");
  }
  // The numbers mean what they say: this many per bar, and never more at once.
  for (const DROPRATE of [0, 0.5, 1, 2, 4.5]) {
    const f = perform({ STICKS: 10, DROPRATE, MIX: false, GENRE: "auto" }, 20), calm = f.filter((x) => x.t > 4 && x.t < 10.5 && x.section === "groove"), hits = new Set(calm.flatMap((x) => x.sticks.filter((k) => k && k.hit > 4).map((k) => k.hit)));
    const bars = (calm.at(-1).clock - calm[0].clock) / 4;
    assert.ok(Math.abs(hits.size - DROPRATE * bars) <= Math.max(1, DROPRATE), `${hits.size} in ${bars} bars at ${DROPRATE}`);
  }
  for (const STICKS of [1, 5, 10]) {
    const at = perform({ STICKS, DROPRATE: 4.5, MIX: false }, 20).map((x) => x.sticks.filter((k) => k && k.out === null).length);
    assert.equal(Math.max(...at), STICKS);
  }
  assert.ok(perform({ STICKS: 0 }, 20).every((x) => x.sticks.every((k) => !k)));
});
const WIDE = 0.8;
test("light tracks, sticks and monolith come in a random mix, and what's off stays off", () => {
  const f = perform({ STAY: 8 }), mixes = f.filter((x, i) => !i || x.mix !== f[i - 1].mix);
  assert.ok(mixes.length >= 3, "it never changes");
  for (const x of mixes.slice(1)) assert.ok(x.bar || x.drop, "in the middle of a bar");
  let settled = 0;
  f.forEach((x, i) => { // three seconds after a change everything is where it should be
    if (i < 90 || f.slice(i - 90, i).some((y) => y.mix !== x.mix)) return;
    settled++;
    assert.equal(x.risen, x.mix & 4 ? 1 : 0);
    if (!(x.mix & 1)) assert.ok(x.beam < 0.01, "the tracks are still on");
  });
  assert.ok(settled > 30);
  assert.ok(perform({ MONOLITH: false, STICKS: 0, BEAMS: "off", STAY: 8 }, 20).every((x) => x.risen === 0 && x.beam === 0 && x.sticks.every((k) => !k)));
  assert.ok(perform({ MIX: false }, 20).every((x) => x.mix === 7));
  const m = new Function(catwalk + "\nreturn another;")(), seen = new Set(Array.from({ length: 64 }, (_, i) => m([0, 1, 2, 3, 4, 5, 6, 7], null, i / 64)));
  assert.equal(seen.size, 8, "every combination can come up");
});
test("the shapes can be closer together or further apart, over the same length", () => {
  for (const [ROW, count] of [[7, 7], [14, 14], [19, 19], [22, 22]]) for (const STAGE of ["still", "moving"]) {
    const f = perform({ ROW, STAGE, SCENE: "ring" }, 20), z = f.at(-1).layerZ;
    assert.equal(z.length, count);
    assert.ok(Math.max(...z) < 32 && Math.max(...z) > 25);
    if (STAGE === "still") assert.ok(Math.abs(z[0] - 1.28 - 0.44) < 0.01 || Math.abs(z[0] - 1.72) < 0.01, "the nearest is at " + z[0]);
  }
});
test("every style has its own pace", () => {
  const speed = (GENRE) => { const f = perform({ GENRE, WAY: "left", SCENE: "square" }, 20).filter((x) => x.t > 6); return ["whirl", "rush"].map((k) => f.reduce((n, x) => n + x[k], 0) / f.length); };
  const [ambient, hiphop, trance] = ["ambient", "hiphop", "trance"].map(speed);
  for (const k of [0, 1]) assert.ok(ambient[k] < 0.7 * hiphop[k] && hiphop[k] < 0.8 * trance[k], [ambient[k], hiphop[k], trance[k]].join());
});
test("light tracks: lasers when it's loud, a soft glow when it's calm, and none when they're off", () => {
  const f = perform({ MIX: false }), drop = f.find((x) => x.drop), loud = f.filter((x) => x.t > drop.t && x.section === "drop"), calm = f.filter((x) => x.section === "breakdown").slice(-20);
  assert.ok(loud.length > 20 && loud.every((x) => x.look !== "soft"));
  assert.ok(loud.filter((x) => x.power > 0.5).length > loud.length * 0.8, "too dark"); // dark only for a moment, to change
  assert.ok(calm.length && calm.every((x) => x.look === "soft"), [...new Set(calm.map((x) => x.look))].join());
  f.forEach((x, i) => i && x.look !== f[i - 1].look && !x.drop && assert.ok(f[i - 1].power < 0.04, "swapped in full view"));
  assert.ok(f.every((x) => x.line.every(Number.isFinite) && x.line[1] > 0.02 && x.line[3] >= 0));
  assert.ok(perform({ MIX: false, BEAMS: "off" }, 20).every((x) => x.line[3] === 0));
  assert.ok(perform({ MIX: false, BEAMS: "soft" }, 20).every((x) => x.look === "soft"));
});
