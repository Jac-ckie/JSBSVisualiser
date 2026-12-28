// Loudness as bars, from bass to treble.
export const LOWEST = 30, HIGHEST = 16000;
const RISE = { instant: Infinity, fast: 30, medium: 14, slow: 5 };
const FALL = { instant: Infinity, fast: 14, medium: 6.5, slow: 2.6 };
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);

/** Where a frequency sits across the bars, 0 to 1. */
export function place(hz, rate) { return clamp(Math.log(hz / LOWEST) / Math.log(Math.min(HIGHEST, rate / 2) / LOWEST)); }

export class Bars {
  constructor() { this.sets = new Map(); this.edges = new Map(); this.frame = 0; }
  /** The sound for this frame. dB per step up to half the rate, or null for silence. */
  next(freq, rate, dt) {
    this.freq = freq; this.rate = rate; this.dt = dt; this.frame++;
    for (const [key, set] of this.sets) if (this.frame - set.used > 600) this.sets.delete(key);
  }
  levels(count, how = {}) { return Float32Array.from(this.set(count, how).levels); }
  peaks(count, how = {}) { return Float32Array.from(this.set(count, how).peaks); }
  set(count, { rise = "instant", fall = "medium", quiet = -90, loud = -20, hold = 0.4 } = {}) {
    count = Math.round(clamp(Number(count) || 1, 1, 512));
    if (!(loud > quiet)) loud = quiet + 1;
    const key = [count, rise, fall, quiet, loud, hold].join();
    let s = this.sets.get(key);
    if (!s) this.sets.set(key, (s = { levels: new Float32Array(count), peaks: new Float32Array(count), held: new Float32Array(count), frame: 0 }));
    s.used = this.frame;
    if (s.frame === this.frame) return s; // asked for again in the same frame
    s.frame = this.frame;
    const up = 1 - Math.exp(-(RISE[rise] ?? Infinity) * this.dt), down = 1 - Math.exp(-(FALL[fall] ?? 6.5) * this.dt);
    const edges = this.freq && this.edgesFor(count);
    for (let i = 0; i < count; i++) {
      const now = edges ? clamp((this.band(edges[i], edges[i + 1]) - quiet) / (loud - quiet)) : 0;
      let x = s.levels[i];
      x += (now - x) * (now > x ? up : down);
      s.levels[i] = x < 0.0005 ? 0 : x; // all the way to 0
      if (s.levels[i] >= s.peaks[i]) { s.peaks[i] = s.levels[i]; s.held[i] = 0; }
      else if ((s.held[i] += this.dt) > hold) s.peaks[i] = Math.max(s.levels[i], s.peaks[i] - this.dt * Math.min(1.2, (s.held[i] - hold) * 2));
    }
    return s;
  }
  edgesFor(count) {
    const key = [count, this.freq.length, this.rate].join();
    if (!this.edges.has(key)) {
      const top = Math.min(HIGHEST, this.rate / 2), step = this.rate / 2 / this.freq.length;
      this.edges.set(key, Float32Array.from({ length: count + 1 }, (_, i) => (LOWEST * (top / LOWEST) ** (i / count)) / step));
    }
    return this.edges.get(key);
  }
  /** The loudest between two places, in steps. Bars narrower than a step get a smooth line instead of a staircase. */
  band(a, b) {
    const f = this.freq, last = f.length - 1;
    const at = (x) => { const i = Math.min(last, Math.floor(x)), j = Math.min(last, i + 1); return f[i] + (f[j] - f[i]) * (x - i); };
    let top = at((a + b) / 2);
    for (let i = Math.ceil(a); i < b && i <= last; i++) if (f[i] > top) top = f[i];
    return top;
  }
  /** The average loudness between two frequencies. */
  part(from, to) {
    const { levels } = this.set(64), a = place(from, this.rate) * 64, b = Math.max(a + 1, place(to, this.rate) * 64);
    let sum = 0, n = 0;
    for (let i = Math.floor(a); i < b && i < 64; i++) { sum += levels[i]; n++; }
    return n ? sum / n : 0;
  }
}
