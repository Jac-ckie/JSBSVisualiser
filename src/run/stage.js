import { Bars, place } from "./bars.js";
import { mix } from "./colour.js";
import { fullTrack, trackId } from "./track.js";

const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const NONE = new Float32Array(0);
const HITS = ["kick", "snare", "hat", "drop"];
export const THEME = { ink: "#111113", accent: "#3c100c", muted: "#71717a", paper: "#ffffff", danger: "#d0242f", rule: "#e7e7ea", color: "#111113", color2: "#3c100c" };
// The first frames of quiet, before anything was heard.
const NOTHING = { t: 0, pos: 0, bpm: 0, sure: 0, pace: 90, one: 0, metre: 4, barSure: 0, energy: 0, swell: 0, build: 0, section: "silent", sectionAt: 0, width: 0, balance: 0, chroma: new Float32Array(12), style: { name: "", source: "" } };

/** Runs one visualiser on one canvas: turns what was heard into v, and calls draw. Works wherever there is a canvas, or none. */
export class Stage {
  constructor(js, { canvas = null, values = {}, theme = {} } = {}) {
    this.canvas = canvas;
    this.bars = new Bars();
    this.t = 0;
    this.track = fullTrack(null);
    this.cover = null;
    this.hits = Object.fromEntries(HITS.map((k) => [k, { hit: 0, pulse: 0, count: 0, at: -Infinity, glow: 0 }]));
    this.pos = null;
    this.beats = this.barCount = 0;
    this.seed = 1;
    this.beatAt = -Infinity;
    this.values = { ...values };
    this.saves = 0;
    this.carry = [0, 0];
    this.v = this.surface();
    const { draw, set } = new Function(js + "\n//# sourceURL=visualiser.js")();
    this.draw = draw;
    this.set = set;
    this.setTheme(theme);
  }
  setTheme(theme) {
    this.theme = { ...THEME, ...theme };
    for (const name in this.values) this.apply(name);
  }
  setValues(values) {
    for (const name in values) { this.values[name] = values[name]; this.apply(name); }
  }
  // Colours that follow the theme are looked up here, so the code only ever sees real ones.
  apply(name) {
    const x = this.values[name], m = typeof x === "string" && x.match(/^var\(--([\w-]+)\)$/);
    this.set(name, m ? this.theme[m[1]] || this.theme.ink : x);
  }
  setTrack(track) {
    const id = trackId(track);
    if (id !== this.trackId) { this.trackId = id; this.seed = hash(id); this.cover = null; }
    this.track = fullTrack(track);
  }

  /** The parts of v that stay the same from frame to frame. */
  surface() {
    const self = this, { bars } = this;
    let g = null;
    return {
      get g() {
        if (!g && self.canvas) {
          g = self.canvas.getContext("2d");
          if (!g) throw new Error("v.g can't be used once the canvas is used for WebGL");
          // Counted, so that a save without a restore can't leak into the next frame.
          const { save, restore } = g;
          g.save = () => { self.saves++; save.call(g); };
          g.restore = () => { if (self.saves) self.saves--; restore.call(g); };
          self.g = g;
          self.begin();
        }
        return g;
      },
      canvas: this.canvas,
      bars: (n, how) => bars.levels(n, how),
      peaks: (n, how) => bars.peaks(n, how),
      place: (hz) => place(hz, bars.rate),
      mix,
      clear() { const { g } = self.v; self.raw(() => g.clearRect(0, 0, self.canvas.width, self.canvas.height)); },
      fade(much = 0.2) {
        const { g } = self.v;
        self.raw(() => {
          g.globalCompositeOperation = "destination-out";
          g.fillStyle = `rgba(0, 0, 0, ${1 - (1 - clamp(much)) ** (self.v.dt * 60)})`; // as fast on every screen
          g.fillRect(0, 0, self.canvas.width, self.canvas.height);
        });
      },
      scroll(x = 0, y = 0) {
        const { g } = self.v, [a, b] = [x, y].map((d, i) => { const whole = d * self.v.dpr + self.carry[i], px = Math.round(whole); self.carry[i] = whole - px; return px; });
        if (a || b) self.raw(() => { g.globalCompositeOperation = "copy"; g.drawImage(self.canvas, a, b); });
      },
      from(edge, paint) {
        const { g, w, h } = self.v;
        const turn = (m, w, h) => { g.save(); g.transform(...m); try { paint(w, h); } finally { g.restore(); } };
        if (edge === "top") turn([1, 0, 0, -1, 0, h], w, h);
        else if (edge === "left") turn([0, -1, -1, 0, w, h], h, w);
        else if (edge === "right") turn([0, -1, 1, 0, 0, h], h, w);
        else if (edge === "middle") { turn([1, 0, 0, 1, 0, 0], w, h / 2); turn([1, 0, 0, -1, 0, h], w, h / 2); }
        else if (edge === "centre" || edge === "center") { turn([0, -1, 1, 0, 0, h], h, w / 2); turn([0, -1, -1, 0, w, h], h, w / 2); }
        else turn([1, 0, 0, 1, 0, 0], w, h);
      },
      curve(points, on = false) {
        const { g } = self.v, n = points.length;
        if (!n) return;
        on ? g.lineTo(...points[0]) : g.moveTo(...points[0]);
        const near = (y, a, b) => clamp(y, Math.min(a, b), Math.max(a, b)); // never past the points themselves
        for (let i = 0; i < n - 1; i++) {
          const [a, b, c, d] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(n - 1, i + 2)]];
          g.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, near(b[1] + (c[1] - a[1]) / 6, b[1], c[1]), c[0] - (d[0] - b[0]) / 6, near(c[1] - (d[1] - b[1]) / 6, b[1], c[1]), c[0], c[1]);
        }
      },
      every(beats, offset = 0) { return self.every(beats, offset); },
      random(n) { return n === undefined ? self.dice() : spread(self.seed, Number(n) || 0); },
      pick(list, n) { return list[Math.floor(self.v.random(n) * list.length)]; },
    };
  }
  raw(paint) { const g = this.v.g; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.shadowColor = "transparent"; g.filter = "none"; try { paint(); } finally { g.restore(); } }
  dice() { this.rolls = (this.rolls || 0) + 1; return spread(this.seed ^ 0x5bd1e995, this.rolls); }
  every(beats, offset) {
    if (!(beats > 0)) return false;
    return Math.floor((this.pos - offset) / beats) > Math.floor((this.posBefore - offset) / beats);
  }
  begin() {
    const g = this.g;
    if (!g) return;
    g.save();
    g.setTransform(this.v.dpr, 0, 0, this.v.dpr, 0, 0);
    g.beginPath();
  }

  /**
   * Draws a frame. `f` is what the host sends:
   * { dt, w, h, dpr, playing, rate, position, state, events, ahead, left, right, freq }
   */
  frame(f) {
    const { v, bars } = this, dt = clamp(f.dt, 0, 0.25), playing = !!f.playing && !!f.left?.length;
    this.t += dt;
    const c = this.canvas;
    v.w = f.w; v.h = f.h; v.dpr = f.dpr || 1;
    const [cw, ch] = [Math.max(1, Math.round(v.w * v.dpr)), Math.max(1, Math.round(v.h * v.dpr))];
    if (c && (c.width !== cw || c.height !== ch)) { c.width = cw; c.height = ch; }

    v.t = this.t; v.dt = dt; v.playing = playing; v.rate = f.rate || 44100;
    v.freq = playing ? f.freq : (this.none?.length === (f.freq?.length || 2048) ? this.none : (this.none = new Float32Array(f.freq?.length || 2048).fill(-200)));
    bars.next(playing ? f.freq : null, v.rate, dt);
    v.bass = bars.part(30, 220); v.mid = bars.part(220, 4000); v.treble = bars.part(4000, 16000);
    v.level = clamp(0.4 * v.bass + 0.4 * v.mid + 0.2 * v.treble);
    this.waves(playing ? f : null);

    const theme = this.theme;
    for (const k of ["ink", "accent", "muted", "paper", "danger", "rule", "color", "color2"]) v[k] = theme[k];
    this.track.position = f.position ?? this.track.position;
    this.track.cover = this.cover;
    v.track = this.track;
    this.music(f.state || NOTHING, f.events || [], f.ahead, dt, playing);

    this.begin();
    try { this.draw(v); } finally {
      if (this.g) while (this.saves > 0) this.g.restore();
    }
  }
  waves(f) {
    const { v } = this;
    if (!f) {
      v.wave = v.left = v.right = NONE;
      v.raw = { left: NONE, right: NONE, mono: NONE };
      v.meter = { left: { peak: -Infinity, average: -Infinity }, right: { peak: -Infinity, average: -Infinity } };
      return;
    }
    const { left, right } = f, n = left.length, mono = new Float32Array(n);
    for (let i = 0; i < n; i++) mono[i] = (left[i] + right[i]) / 2;
    v.raw = { left, right, mono };
    // Starting where the wave crosses 0 on its way up to its highest point keeps it still. The same place for both sides.
    let high = 0, top = 0;
    for (let i = 1; i < n / 2; i++) if (mono[i] > top) { top = mono[i]; high = i; }
    let start = high;
    while (start > 0 && mono[start] > 0) start--;
    const cut = (x) => x.subarray(start, start + n / 2);
    v.wave = cut(mono); v.left = cut(left); v.right = cut(right);
    const meter = (x) => {
      let peak = 0, sum = 0;
      for (const s of x) { peak = Math.max(peak, Math.abs(s)); sum += s * s; }
      return { peak: 20 * Math.log10(peak), average: 10 * Math.log10(sum / x.length) };
    };
    v.meter = { left: meter(left), right: meter(right) };
  }
  music(s, events, next, dt, playing) {
    const { v, t } = this;
    for (const k of HITS) {
      const h = this.hits[k];
      h.hit = 0;
      h.pulse *= Math.exp(-dt * (k === "drop" ? 1.5 : 7));
      if (h.pulse < 0.001) h.pulse = 0;
    }
    for (const e of events) {
      const h = this.hits[e.kind];
      if (!h) continue;
      h.hit = Math.max(h.hit, e.strength);
      h.pulse = Math.max(h.pulse, e.strength);
      h.count++;
      h.at = t;
    }
    const say = (h) => ({ hit: h.hit, pulse: h.pulse, count: h.count, since: t - h.at });
    v.kick = say(this.hits.kick); v.snare = say(this.hits.snare); v.hat = say(this.hits.hat);

    this.posBefore = this.pos ?? s.pos;
    this.pos = Math.max(this.posBefore, s.pos);
    if (!playing) this.posBefore = this.pos; // no beats while paused
    const beat = Math.floor(this.pos), on = beat > Math.floor(this.posBefore), phase = this.pos - beat, period = 60 / s.pace;
    if (on) this.beats++;
    if (on) this.beatAt = t;
    const long = s.metre, number = ((beat - s.one) % long + long) % long, barOn = on && number === 0;
    if (barOn) this.barCount++;
    v.beat = { on, phase, count: this.beats, bpm: s.bpm, period, next: (1 - phase) * period, sure: s.sure, pulse: playing ? Math.exp(-phase * period * 6) : 0 };
    v.bar = { on: barOn, phase: (number + phase) / long, beat: number, length: long, count: this.barCount, sure: s.barSure };
    v.song = {
      energy: s.energy, swell: s.swell, build: s.build, section: s.section, since: Math.max(0, s.t - s.sectionAt), drop: say(this.hits.drop),
      ahead: next || { known: false, drop: Infinity, section: "", in: Infinity },
    };
    v.stereo = { width: s.width, balance: s.balance };
    v.chroma = s.chroma;
    v.style = s.style;
  }
}
function hash(text) { let h = 2166136261; for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619); return h >>> 0; }
function spread(seed, n) {
  let s = (Math.imul(Math.floor(n) | 0, 0x9e3779b1) ^ Math.imul(Math.floor((n % 1) * 1e6), 0x85ebca6b) ^ seed) | 0;
  s = Math.imul(s ^ (s >>> 16), 0x21f0aaad); s = Math.imul(s ^ (s >>> 15), 0x735a2d97);
  return ((s ^ (s >>> 15)) >>> 0) / 4294967296;
}

/** An error as the author should see it, with the line in their own code. */
export function explain(error) {
  const message = error instanceof Error ? error.message : String(error);
  // new Function puts two lines above the code. Firefox writes "visualiser.js line 3 > Function:5:1", others "visualiser.js:5:1".
  const m = String(error?.stack || "").match(/visualiser\.js:(\d+):(\d+)/) || String(error?.stack || "").match(/> Function:(\d+):(\d+)/);
  return { level: "error", message, line: m ? Math.max(0, Number(m[1]) - 2) : 0, column: m ? Number(m[2]) : 0 };
}
