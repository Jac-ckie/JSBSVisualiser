// ---- The show: numbers ----
const LAYERS = 14, GAP = 2.2, WIDE = 0.8, MIDDLE = 0.5, TAU = Math.PI * 2; // everything turns around a point just above the catwalk
const CLEAR = Math.hypot(WIDE, MIDDLE + 0.06) + 0.08; // from there past the catwalk's corners: nothing comes closer
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const mix = (a, b, t) => a + (b - a) * t;
const blend = (a, b, t) => a.map((x, i) => mix(x, b[i], t));
const ease = (rate, dt) => 1 - Math.exp(-rate * dt);

// A scene is a shape (its number in the shader), its size open and closed, after how many degrees it looks the same
// again, how far a beat turns it, and how far apart the layers can be turned in each part of a song.
const scenes = {
  square: { shape: 0, open: 2, shut: 1.05, same: 90, notch: 22.5, drift: 5, calm: [0], groove: [8, 12, -10, 6, -15], build: [8, 45], drop: [45, 22.5, 30, -22.5] },
  chevron: { shape: 1, open: 2.35, shut: 1.2, same: 360, notch: 22.5, drift: 14, calm: [0], groove: [30, -30, 45, 60, -72, 20], build: [30, 180], drop: [180, 90, 120, -60] },
};
// x, height, turned, tipped, rolled
const shots = { centre: [0, 1.15, 0, -0.05, 0], low: [0, 0.4, 0, 0.03, 0], high: [0, 1.42, 0, -0.12, 0], left: [-0.5, 0.95, 0.06, -0.02, 0.22], right: [0.5, 0.95, -0.06, -0.02, -0.22], side: [-0.75, 1.2, 0.15, -0.05, -0.07] };
const pairs = [["#ff3b6b", "#38c6ff"], ["#ff2fd0", "#2ff3ff"], ["#7dff3a", "#9a4bff"], ["#ff7a1f", "#4fb7ff"], ["#8f5bff", "#ffc53a"], ["#19e0c0", "#b04bff"], ["#ff4632", "#ffb52e"], ["#3a6bff", "#25ffd0"]];

// ---- The show: colours ----
const linear = (c) => c.map((x) => x ** 2.2);
let brush = null;
let rgb = (css) => { // any colour the browser understands
  brush ??= new OffscreenCanvas(24, 24).getContext("2d", { willReadFrequently: true });
  brush.clearRect(0, 0, 1, 1); brush.fillStyle = "#fff"; brush.fillStyle = css; brush.fillRect(0, 0, 1, 1);
  return [...brush.getImageData(0, 0, 1, 1).data].slice(0, 3).map((x) => x / 255);
};
function vivid(hue, much = 0.85) { return [0, 8, 4].map((n) => { const k = (n + hue * 12) % 12; return 1 - much * (0.5 + 0.5 * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }); }
/** The two strongest colours of the cover, as neon. Null if it has none, like a black and white one. */
function coverPair(cover) {
  if (!cover || !cover.width) return null;
  rgb("#000");
  brush.drawImage(cover, 0, 0, 24, 24);
  const d = brush.getImageData(0, 0, 24, 24).data, bins = Array.from({ length: 18 }, () => ({ w: 0, x: 0, y: 0 }));
  for (let i = 0; i < d.length; i += 4) {
    const [r, g, b] = [d[i] / 255, d[i + 1] / 255, d[i + 2] / 255], top = Math.max(r, g, b), span = top - Math.min(r, g, b);
    if (span < 0.12) continue;
    const hue = ((top === r ? (g - b) / span + 6 : top === g ? (b - r) / span + 2 : (r - g) / span + 4) % 6) / 6, w = span * span, k = bins[Math.floor(hue * 18) % 18];
    k.w += w; k.x += w * Math.cos(hue * TAU); k.y += w * Math.sin(hue * TAU);
  }
  const order = bins.map((b, i) => ({ ...b, i })).sort((a, b) => b.w - a.w), first = order[0];
  if (first.w < 1) return null;
  const hue = (b) => (Math.atan2(b.y, b.x) / TAU + 1) % 1, apart = (a, b) => Math.min(Math.abs(a - b), 18 - Math.abs(a - b));
  const second = order.find((b) => apart(b.i, first.i) >= 3 && b.w > first.w * 0.04);
  return [vivid(hue(first)), second ? vivid(hue(second)) : vivid((hue(first) + 0.12) % 1, 0.55)];
}
function colours(v, m, s) {
  let two = null;
  if (COLOURS === "own") two = [rgb(FIRST), rgb(SECOND)];
  else if (COLOURS === "theme") { const a = rgb(v.accent); two = [a, blend([a[2], a[0], a[1]], [1, 1, 1], 0.25)]; }
  else if (COLOURS === "cover") {
    const cover = v.track.cover || null;
    if (cover !== s.cover) { s.cover = cover; s.fromCover = coverPair(cover); }
    two = s.fromCover;
  }
  two ??= pairs[Math.floor(m.random(5) * pairs.length)].map(rgb);
  // Even out how bright different colours look.
  two = two.map(linear).map((c) => { const seen = 0.25 * c[0] + 0.6 * c[1] + 0.15 * c[2]; return c.map((x) => (x + 0.01) * clamp(0.6 / (seen + 0.25), 0.7, 1.6)); });
  return s.swapped ? [two[1], two[0]] : two;
}

// ---- The show: the director ----
let stage = null;
function opening() {
  return { layers: [], travel: 0, base: 0, spin: 0, way: 1, pos: 0, id: 0, scene: null, since: 0, next: false, shot: "centre", shotBeats: 0, cam: [...shots.centre], twist: 0, wish: 0, past: [], pick: 0, held: 0,
    sure: 0, punch: 0, energy: 0.3, burst: 0, flash: 0, kicks: [], haze: 0.5, one: null, two: null, swapped: false, song: null, cover: undefined, fromCover: null, section: "" };
}
const another = (list, not, chance) => { const rest = list.filter((x) => x !== not); return rest[Math.floor(chance * rest.length)] ?? not; };
/** How far each layer should be turned from the one in front, in degrees. */
function twistFor(m, s, scene) {
  const fixed = { line: 0, spiral: scene.groove[0], quarter: scene.same / 4, opposite: scene.same / 2, own: TWISTBY }[TWIST];
  if (fixed !== undefined) return fixed;
  const of = (list) => list[s.pick % list.length], drift = (s.energy - 0.5) * scene.drift;
  if (m.section === "drop") return of(scene.drop); // the first is opposite: that's what a drop lands on
  if (m.build > 0.15) return mix(scene.build[0], scene.build[1] * 0.9, m.build); // winds up
  if (m.section === "groove") return of(scene.groove) + drift;
  return of(scene.calm) + (m.swell - 0.4) * scene.drift * 0.8;
}
function direct(v, m, s) {
  const dt = Math.min(v.dt, 0.1), dropped = m.drop.hit > 0, song = trackNow.split("\n").slice(0, 3).join("\n");
  s.sure += (clamp((m.beat.bpm ? m.beat.sure : 0) * 2.5) - s.sure) * ease(1.5, dt);
  s.energy += (m.energy - s.energy) * ease(1.2, dt);
  const loud = { silent: 0, calm: 0.25, breakdown: 0.3, groove: 0.75, build: 0.55, drop: 1 }[m.section] ?? 0.6;
  s.punch += (loud * (0.55 + 0.6 * m.energy) - s.punch) * ease(dropped ? 100 : 2, dt);

  // Which scene. Changes wait for the 1 of a bar, and a build-up saves them for its drop.
  if (m.beat.on) { s.since++; s.shotBeats++; }
  if (song !== s.song) { if (s.song !== null) s.next = true; s.song = song; s.pick = 0; s.swapped = false; }
  if (m.section !== s.section) { if (s.section && s.since >= 16 && m.section !== "silent" && m.section !== "build") s.next = true; s.section = m.section; s.pick = s.held = 0; }
  else if (m.beat.on && ++s.held % 16 === 0) s.pick++;
  if (s.since >= STAY) s.next = true;
  const names = Object.keys(scenes);
  s.scene ??= names[Math.floor(m.random(1) * names.length)];
  if (SCENE !== "auto") { if (s.scene !== SCENE) { s.scene = SCENE; s.since = 0; } s.next = false; }
  else if (dropped ? s.since >= 8 : s.next && m.bar.on && (m.build < 0.15 || s.since > STAY * 2)) { s.scene = another(names, s.scene, m.random(m.bar.count + 20)); s.since = 0; s.next = false; }
  const scene = scenes[s.scene];
  if (dropped) { s.burst = 1; s.flash = m.drop.hit; s.way = -s.way; if (SWAP) s.swapped = !s.swapped; }
  s.burst *= Math.exp(-dt * 2.2); s.flash *= Math.exp(-dt * 6);

  // Which camera: a cut when it's lively, a slow move when it's calm.
  let cut = false;
  if (CAMERA !== "auto") s.shot = CAMERA;
  else if (dropped || (m.bar.on && s.shotBeats >= (s.energy > 0.6 ? 8 : 16))) { s.shot = dropped ? another(["low", "centre", "high"], s.shot, m.random(m.bar.count + 60)) : another(Object.keys(shots), s.shot, m.random(m.bar.count + 40)); s.shotBeats = 0; cut = dropped || s.energy > 0.45; }
  s.cam = blend(s.cam, shots[s.shot], cut ? 1 : ease(1.1, dt));

  // Spin: a notch on every beat and a glide in between, or only the glide while the beat isn't clear.
  const pos = m.beat.count + m.beat.phase, whole = Math.floor(pos), part = pos - whole;
  const step = clamp(pos - s.pos, 0, 1), notch = whole + mix(part, 1 - (1 - Math.min(1, part * 2.2)) ** 4, 0.75);
  const turned = pos >= s.pos && s.notch !== undefined ? clamp(notch - s.notch, 0, 1.5) : 0;
  s.pos = pos; s.notch = notch;
  s.spin += (s.way * SPIN * scene.notch * mix(step * 0.5, turned, s.sure) * (0.35 + 0.65 * s.punch) * TAU) / 360;

  // The row glides towards you. Layers that have passed come back at the far end.
  s.travel += (TRAVEL * dt * (0.12 + 0.75 * s.energy) * (1 + 0.8 * s.burst)) / (m.beat.period * 4);
  s.wish = twistFor(m, s, scene);
  s.past.unshift([v.t, s.wish]);
  while (s.past.length > 400 || v.t - s.past[s.past.length - 1][0] > 3) s.past.pop();
  const made = () => ({ id: s.id++, turn: null, kind: s.scene, grow: 1 });
  while (s.layers.length < LAYERS) s.layers.push(made());
  while (s.travel >= 1) { s.travel--; s.layers.shift(); s.base += s.wish; s.layers.push(made()); }
  s.base %= 360;

  if (m.kick.hit) s.kicks.unshift({ at: v.t, power: m.kick.hit * (0.4 + 0.6 * s.punch) });
  while (s.kicks.length > 6 || (s.kicks.length && v.t - s.kicks[s.kicks.length - 1].at > 2.5)) s.kicks.pop();

  const wanted = colours(v, m, s), k = dropped || !s.one ? 1 : ease(1.6, dt);
  s.one = s.one ? blend(s.one, wanted[0], k) : wanted[0]; s.two = s.two ? blend(s.two, wanted[1], k) : wanted[1];
  s.haze += ((0.55 + 0.6 * m.build + 0.2 * m.swell) * (1 - 0.6 * s.burst) - s.haze) * ease(dropped ? 100 : 1.5, dt);

  s.layers.forEach((layer, i) => place(v, m, s, layer, i, dt, dropped));
}
/** 1 when shut, 0 when open. Closes just before the beat, so it lands on it, then lets go. */
function squeeze(m, at) { // at: beats ago
  const pos = m.bar.beat + m.beat.phase - at, n = Math.floor(pos), f = pos - n, big = (k) => (((k % 4) + 4) % 4 === 0 ? 1 : 0.4);
  return Math.max(big(n) * Math.exp(-f * 3.2), f > 0.84 ? big(n + 1) * ((f - 0.84) / 0.16) ** 2 : 0);
}
const wave = (age, i, speed) => { const d = (age * speed - i) / 1.1; return Math.exp(-d * d); }; // light running down the row
function place(v, m, s, layer, i, dt, dropped) {
  // Changing shape runs down the row: each layer folds away and comes back as the new one. A drop is a hard cut.
  if (layer.kind !== s.scene) {
    if (dropped) { layer.kind = s.scene; layer.turn = null; }
    else if (s.since + m.beat.phase > i * 0.14 && (layer.grow -= dt * 6) <= 0) { layer.kind = s.scene; layer.turn = null; layer.grow = 0; }
  } else layer.grow = Math.min(1, layer.grow + dt * 5);
  const scene = scenes[layer.kind], late = i * 0.09 * m.beat.period;
  const wish = (s.past.find(([t]) => v.t - t >= late) || s.past[s.past.length - 1])[1], goal = s.base + i * wish;
  if (layer.turn === null) layer.turn = goal;
  let off = (goal - layer.turn) % scene.same; // the short way round
  if (off > scene.same / 2 + 0.01) off -= scene.same; else if (off < -scene.same / 2 - 0.01) off += scene.same;
  layer.turn += off * ease(dropped ? 9 : 5, dt);
  const kick = s.kicks.reduce((sum, k) => Math.max(sum, k.power * wave(v.t - k.at, i, 16)), 0);
  const beat = squeeze(m, i * 0.09) * s.punch, loose = 0.25 * m.swell + 0.5 * m.kick.pulse * s.punch;
  const shut = clamp(CLOSE * Math.max(mix(loose, beat, s.sure), 0.35 * m.build), 0, 1.25);
  layer.shut = shut;
  layer.z = (i + 1 - s.travel) * GAP + 0.4;
  layer.angle = ((layer.turn + (layer.id % 2 ? 1 : -1) * m.snare.pulse * s.punch * scene.same * 0.025) * TAU) / 360 + s.spin + (scene.shape ? TAU / 4 : 0);
  layer.half = (clamp(OPENING - FLEX * Math.min(1, shut), 30, 175) * TAU) / 720;
  // Never into the catwalk, and out of the way of the camera.
  const least = (CLEAR + 0.032 * THICK) / (scene.shape ? Math.sin(layer.half) : 1);
  layer.size = Math.max(least, mix(1.9, 0, clamp((layer.z - 1) / 3)), mix(scene.open, scene.shut, shut) * (1 + 0.45 * s.burst * (1 - i / LAYERS)) * (1.3 - 0.3 * layer.grow));
  layer.there = clamp((LAYERS - i - 1 + s.travel) / 1.5);
  layer.light = layer.grow * (0.42 + 0.3 * s.energy + 1.1 * kick + 0.5 * beat * s.sure + 0.8 * s.burst) * (v.playing ? 1 : 0.5) * clamp((layer.z - 0.8) / 2) * clamp((LAYERS + 0.4 - i - 1 + s.travel) / 2);
  layer.white = clamp(0.5 * kick + 0.7 * s.burst);
}

// ---- The show: drawing ----
const SHADER = `#version 300 es
precision highp float;
#define N ${LAYERS}
uniform vec2 size; uniform vec3 eye; uniform mat3 turn; uniform float zoom, time, travel, thick, glow, mirror, haze, flash, energy;
uniform vec4 layer[N];  // z, cos, sin, size
uniform vec4 light[N];  // colour, white
uniform vec4 form[N];   // shape, direction of an arm, a number of its own
uniform float there[N]; // 0 while it fades in, far away
uniform vec2 blocks;    // around the lights, the hall
uniform vec3 one, two;
uniform vec2 kicks[6];  // seconds ago, power
out vec4 colour;
const float WIDE = ${WIDE.toFixed(2)};

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y); }
float cloud(vec2 p) { return 0.55 * noise(p) + 0.3 * noise(p * 2.1 + 7.0) + 0.15 * noise(p * 4.3 + 3.0); }

float outline(vec2 p, float s, vec4 f) {
  if (f.x < 0.5) { vec2 q = abs(p) - s; return abs(length(max(q, 0.0)) + min(max(q.x, q.y), 0.0)); }
  p.y = abs(p.y); p.x -= s; // the tip points outwards, the arms reach back
  return length(p - f.yz * clamp(dot(p, f.yz), 0.0, 1.45 * s));
}
// A neon tube: a hot core that never gets thinner than a pixel, and its glow.
vec3 tube(float d, float w, float soft, vec4 l) {
  float r = max(w, soft * 0.6), core = smoothstep(r + soft, r - soft, d) * w / r;
  float halo = glow * (0.36 * exp(-d * 10.0) + 0.06 * exp(-d * 2.6));
  return l.rgb * (core * 2.4 + halo * 1.6) + vec3(core * (0.12 + 0.9 * l.a) * dot(l.rgb, vec3(0.5)));
}
float box(vec2 p, vec2 b) { vec2 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); }
// The solid piece that carries a light, seen from the front: it lies behind the tube and along its outside, so it
// stays clear of the catwalk too. A chevron's is one V that bends along, a square's is two halves, each an L.
const float BACK = 0.36;
float housing(vec2 p, float s, vec4 f) {
  float mid = (BACK - 0.055) * 0.5, thin = (BACK + 0.055) * 0.5;
  if (f.x < 0.5) {
    vec2 q = abs(p) - s;
    return max(abs(max(q.x, q.y) - mid) - thin, 0.018 - abs(p.x + p.y) * 0.7071);
  }
  p.y = abs(p.y); p.x -= s;
  vec2 u = vec2(dot(p, f.yz), dot(p, vec2(f.z, -f.y))); // along the arm, and outwards
  return box(u - vec2(0.725 * s - 2.0, mid), vec2(0.725 * s + 2.0, thin)); // too long at the tip, where the halves meet
}
// The hall: big blocks that hang still, left, right and overhead, between one light and the next.
float hall(vec2 p, float id) {
  float side = step(0.0, p.x), a = hash(vec2(side + 3.0, id)), b = hash(vec2(side + 9.0, id)), c = hash(vec2(17.0, id));
  float walls = box(vec2(abs(p.x) - 4.3 - 0.9 * a, p.y - 3.0 * b + 0.6), vec2(0.75, 1.1 + 1.3 * a));
  return min(walls, box(p - vec2(2.4 * c - 1.2, 4.2 + 0.7 * b), vec2(1.0 + 1.3 * c, 0.4)));
}
// Goes through a slab from t0 to t1 until it touches a block. Gives where, or -1. And for a front, how far from its edge.
vec2 meet(vec3 from, vec3 ray, float t0, float t1, vec2 c, int i, bool big) {
  float t = max(t0, 0.02), side = length(ray.xy) + 1e-3, d = 0.0;
  for (int k = 0; k < 9; k++) {
    vec2 q = (from + ray * t).xy; if (!big) { q.y -= ${MIDDLE.toFixed(2)}; q = vec2(c.x * q.x + c.y * q.y, c.x * q.y - c.y * q.x); }
    d = big ? hall(q, form[i].w) : housing(q, layer[i].w, form[i]);
    if (d < 0.004) return vec2(t, k == 0 ? -d : -1.0); // touched at once: the front. Later: a side.
    t += 0.85 * d / side + 0.001;
    if (t > t1) break;
  }
  return vec2(-1.0);
}
void main() {
  vec2 at = (2.0 * gl_FragCoord.xy - size) / size.y;
  vec3 ray = turn * normalize(vec3(at, zoom));
  float pixel = 2.0 / (size.y * zoom);
  float deck = ray.y < -1e-4 ? -eye.y / ray.y : 1e9; // where the ray meets the catwalk's height
  vec3 hit = eye + ray * deck;
  bool on = deck < 1e8 && abs(hit.x) < WIDE;
  vec3 all = vec3(0.0), both = mix(one, two, 0.5);

  // What the catwalk adds: dark glass with seams, and a light along both edges that kicks run down.
  vec3 floor_ = vec3(0.0);
  if (deck < 60.0) {
    float fade = exp(-deck * 0.06), soft = deck * pixel, run = 0.0;
    for (int i = 0; i < 6; i++) { float d = (hit.z - kicks[i].x * 35.0) / 2.2; run += kicks[i].y * exp(-d * d); }
    if (on) {
      float seam = abs(fract((hit.z + travel) / 1.1) - 0.5) * 1.1, wide = 0.008 + soft / max(-ray.y, 0.05);
      floor_ += both * (0.012 + 0.0032 * smoothstep(wide, 0.0, seam) / wide + 0.05 * run) * fade;
    }
    floor_ += tube(abs(abs(hit.x) - WIDE), 0.012, soft, vec4(mix(one, two, step(0.0, hit.x)) * (0.35 + 1.5 * run), 0.3 * run)) * fade;
  }
  // Mirrors reflect best at a flat angle.
  float shine = mirror * mix(0.42, 1.0, pow(1.0 - min(1.0, -ray.y), 3.0)), left = 1.0; // how much light still gets through
  bool past = false;
  // From near to far: each light, the blocks that carry it, and the hall behind it.
  for (int i = 0; i < N && left > 0.02; i++) {
    float t = (layer[i].x - eye.z) / ray.z;
    if (ray.z < 0.02) break;
    if (!past && t > deck) { past = true; all += floor_ * left; if (on) left *= shine; }
    bool seen = on && past; // in the mirror everything is upside down
    vec3 from = seen ? vec3(eye.x, -eye.y, eye.z) : eye, to = seen ? vec3(ray.x, -ray.y, ray.z) : ray;
    float soft = t * pixel, end = on && !past ? deck : 1e9; // the catwalk hides what's under it
    vec2 c = layer[i].yz;
    if (t > 0.05) {
      vec3 p = from + to * t;
      if (seen) soft += 0.012 * p.y;
      vec2 q = p.xy - vec2(0.0, ${MIDDLE.toFixed(2)}); q = vec2(c.x * q.x + c.y * q.y, c.x * q.y - c.y * q.x);
      all += tube(outline(q, layer[i].w, form[i]), thick, soft, light[i]) * left * exp(-t * 0.045);
    }
    for (int k = 0; k < 2; k++) {
      if ((k == 0 ? blocks.x : blocks.y) < 0.5) continue;
      float t0 = t + (k == 0 ? 0.03 : 0.95) / ray.z, t1 = t0 + (k == 0 ? 0.5 : 0.95) / ray.z;
      if (t1 < 0.05) continue;
      vec2 m = meet(from, to, t0, t1, c, i, k == 1);
      if (m.x < 0.0 || m.x > end) continue;
      vec3 p = from + to * m.x;
      vec2 q = p.xy - vec2(0.0, ${MIDDLE.toFixed(2)}); q = vec2(c.x * q.x + c.y * q.y, c.x * q.y - c.y * q.x);
      float d = outline(q, layer[i].w, form[i]), deep = p.z - layer[i].x, fine = m.x * pixel, lit;
      if (k == 0) lit = m.y >= 0.0 ? 0.30 * exp(-d * 3.5) : 0.55 * exp(-d * 2.5 - deep * 3.0);
      else lit = (m.y >= 0.0 ? 0.16 : 0.10) / (1.0 + 0.9 * d * d + 0.5 * deep);
      if (m.y >= 0.0) lit += (k == 0 ? 0.5 * exp(-d * 2.2) : 0.35 / (1.0 + d * d)) * smoothstep(0.016 + fine, 0.0, m.y) * 0.016 / (0.016 + fine); // edges catch the light
      float solid = min(1.0, 1.35 * exp(-m.x * 0.035)) * there[i]; // far ones sink into the dark
      all += (light[i].rgb * lit * exp(-m.x * 0.045) + both * 0.004) * solid * left;
      left *= 1.0 - solid;
    }
  }
  if (!past) all += floor_ * left;
  // Sky and void, behind everything. The haze lies in two sheets far below.
  if (!on && left > 0.02) {
    vec3 sky = both * (0.028 * exp(-abs(ray.y + 0.02) * 5.0)) * (0.5 + energy);
    for (int i = 0; i < 2; i++) {
      float deep = i == 0 ? 3.2 : 7.0;
      if (ray.y > -0.015) break;
      float t = -(eye.y + deep) / ray.y; vec3 p = eye + ray * t;
      float c = cloud(p.xz * (i == 0 ? 0.22 : 0.13) + vec2(time * 0.05, travel * 0.12 + time * 0.03));
      c = smoothstep(0.32, 0.85, c) * exp(-t * 0.045) * exp(-abs(p.x) * 0.09);
      sky += mix(one, two, smoothstep(-6.0, 6.0, p.x + 4.0 * sin(p.z * 0.15))) * c * haze * (i == 0 ? 0.42 : 0.6);
    }
    all += sky * left;
  }
  all += (both * 0.6 + 0.4) * flash;
  all = 1.0 - exp(-all * 1.25);
  all = pow(all, vec3(1.0 / 2.2)) * (1.0 - 0.22 * dot(at * vec2(size.y / size.x, 1.0), at * vec2(size.y / size.x, 1.0)));
  colour = vec4(all + (hash(gl_FragCoord.xy + fract(time) * 61.0) - 0.5) / 160.0, 1.0); // a little noise, or dark parts show bands
}`;
const CORNERS = `#version 300 es
out vec2 uv; void main() { uv = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0; gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0); }`;
const SHEET = `#version 300 es
precision mediump float; in vec2 uv; uniform sampler2D image; out vec4 colour; void main() { colour = texture(image, vec2(uv.x, 1.0 - uv.y)); }`;
let gl = null, kit = null, lost = false;
function program(fragment) {
  const p = gl.createProgram();
  for (const [kind, code] of [[gl.VERTEX_SHADER, CORNERS], [gl.FRAGMENT_SHADER, fragment]]) {
    const s = gl.createShader(kind);
    gl.shaderSource(s, code); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error("Shader: " + gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error("Shader: " + gl.getProgramInfoLog(p));
  const known = {};
  return { p, at: (name) => (known[name] ??= gl.getUniformLocation(p, name)) };
}
/** Lets the card draw fewer pixels than the screen has. Null when there's no need. */
function smaller(w, h, full) {
  if (full) return null;
  if (kit.small?.w !== w || kit.small?.h !== h) {
    if (kit.small) { gl.deleteFramebuffer(kit.small.frame); gl.deleteTexture(kit.small.image); }
    const image = gl.createTexture(), frame = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, image); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, image, 0);
    kit.small = { w, h, image, frame };
  }
  return kit.small.frame;
}
function show(v, m) {
  stage ??= opening();
  const s = stage;
  direct(v, m, s);
  const [cw, ch] = [v.canvas.width, v.canvas.height];
  if (!cw || !ch) return;
  const [scale, most] = { sharp: [1, 8e6], balanced: [1, 2.1e6], light: [0.7, 7e5] }[QUALITY], size = Math.min(scale, Math.sqrt(most / (cw * ch)));
  const [w, h] = [Math.max(2, Math.round(cw * size)), Math.max(2, Math.round(ch * size))], aspect = w / h;
  const small = smaller(w, h, w === cw && h === ch), { p, at } = kit.show;
  gl.bindFramebuffer(gl.FRAMEBUFFER, small);
  gl.viewport(0, 0, w, h);
  gl.useProgram(p);

  const [x, y, yaw, pitch, roll] = s.cam, sway = 1 - 0.5 * s.energy;
  const [a, b, c] = [yaw + 0.03 * Math.sin(v.t * 0.19) * sway, pitch + 0.015 * Math.sin(v.t * 0.23 + 1) * sway, roll + 0.03 * Math.sin(v.t * 0.13 + 2)];
  const [cy, sy, cp, sp, cr, sr] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b), Math.cos(c), Math.sin(c)];
  const right = [cy, 0, -sy], ahead = [sy * cp, sp, cy * cp], up = [-sy * sp, cp, -cy * sp];
  gl.uniformMatrix3fv(at("turn"), false, [...right.map((r, i) => r * cr + up[i] * sr), ...up.map((u, i) => u * cr - right[i] * sr), ...ahead]);
  gl.uniform3f(at("eye"), x + 0.12 * Math.sin(v.t * 0.21) * sway, y + 0.08 * Math.sin(v.t * 0.16), 0);
  gl.uniform2f(at("size"), w, h);
  const f = { zoom: 1.6 * Math.min(1, 0.25 + aspect * 0.75) * (1 + 0.05 * m.kick.pulse * s.punch - 0.12 * s.burst + 0.12 * m.build), time: v.t % 3600, travel: ((s.id - LAYERS + s.travel) * GAP) % 1100,
    thick: 0.032 * THICK, glow: GLOW, mirror: MIRROR, haze: HAZE * s.haze * (0.7 + 0.5 * m.kick.pulse * s.punch + 0.3 * m.swell), flash: FLASH * s.flash * 1.2, energy: s.energy };
  for (const name in f) gl.uniform1f(at(name), f[name]);
  const grey = (c) => blend(c, Array(3).fill(0.3 * c[0] + 0.55 * c[1] + 0.15 * c[2]), 0.65 * m.build); // colour drains before a drop
  const one = grey(s.one), two = grey(s.two), layers = [], lights = [], forms = [], theres = [];
  for (const l of s.layers) {
    const col = scenes[l.kind].shape ? (l.id % 2 ? one : two) : l.id % 6 < 3 ? one : two, there = l.there;
    layers.push(l.z, Math.cos(l.angle), Math.sin(l.angle), l.size);
    lights.push(...col.map((q) => q * l.light), l.white);
    forms.push(scenes[l.kind].shape, -Math.cos(l.half), Math.sin(l.half), l.id % 97);
    theres.push(there);
  }
  gl.uniform4fv(at("layer"), layers); gl.uniform4fv(at("light"), lights); gl.uniform4fv(at("form"), forms); gl.uniform1fv(at("there"), theres);
  gl.uniform2f(at("blocks"), BLOCKS === "both" || BLOCKS === "lights" ? 1 : 0, BLOCKS === "both" || BLOCKS === "hall" ? 1 : 0);
  gl.uniform3fv(at("one"), one); gl.uniform3fv(at("two"), two);
  gl.uniform2fv(at("kicks"), Array.from({ length: 6 }, (_, i) => (s.kicks[i] ? [v.t - s.kicks[i].at, s.kicks[i].power] : [99, 0])).flat());
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (small) {
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, small); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
    gl.blitFramebuffer(0, 0, w, h, 0, 0, cw, ch, gl.COLOR_BUFFER_BIT, gl.LINEAR);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
}

//DEBUG
/** The debug view needs a canvas of its own: the real one belongs to the graphics card. */
function debugOver(v, m) {
  const c = (kit.paper ??= new OffscreenCanvas(1, 1)), g = c.getContext("2d"), s = stage;
  if (c.width !== v.canvas.width || c.height !== v.canvas.height) { c.width = v.canvas.width; c.height = v.canvas.height; }
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, c.width, c.height);
  g.globalAlpha = 0.8; g.fillStyle = v.paper; g.fillRect(0, 0, c.width, c.height); g.globalAlpha = 1;
  g.scale(v.dpr, v.dpr);
  g.save(); debug(v, m, g); g.restore();
  g.font = "11px system-ui, sans-serif"; g.textAlign = "right"; g.fillStyle = v.ink;
  g.fillText(`${s.scene} for ${s.since} beats, camera ${s.shot}, ${s.wish.toFixed(0)}° between layers`, v.w - 12, v.h - 10);
  if (!kit.sheet) { kit.sheet = program(SHEET); kit.image = gl.createTexture(); }
  gl.bindTexture(gl.TEXTURE_2D, kit.image);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
  for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
  for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  gl.viewport(0, 0, c.width, c.height);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.useProgram(kit.sheet.p);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.disable(gl.BLEND);
}

// draw runs for every frame.
function draw(v) {
  if (!gl) {
    gl = v.canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance" });
    if (!gl) throw new Error("This visualiser needs WebGL 2, which this browser or graphics card doesn't offer");
    v.canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; });
    v.canvas.addEventListener("webglcontextrestored", () => { lost = false; kit = null; });
  }
  const m = hear(v); // keeps listening, whatever happens to the picture
  if (lost) return;
  kit ??= { show: program(SHADER) };
  show(v, m);
  if (DEBUG) debugOver(v, m);
}
