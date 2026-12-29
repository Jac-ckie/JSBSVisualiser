// Finds the tempo and where the beats fall, from how suddenly the music got louder at each step.
const LOOK = 800; // steps to look back over: 8 seconds
const LEAST = 280;
// How much each part of the sound (low to high) says that a hit is on the beat, for the beat itself and a quarter
// of a beat later, against the same half a beat on. Learned from real songs.
const ONBEAT = [1.25, 1.72, 2.12, 2.15, 0.38, -0.37, -0.46, -0.22];
const SLOWEST = 109, FASTEST = 30; // steps per beat: 55 to 200 BPM

export class Tempo {
  /** @param {number} steps How many steps there are in a second. */
  constructor(steps) {
    this.steps = steps;
    this.env = new Float32Array(1024);
    this.count = 0; // never starts over: grids are given in it
    this.reset();
  }
  reset() {
    this.from = this.count;
    this.grid = null; // { period, start }, in steps
    this.sure = 0;
    this.doubt = 0;
    this.rival = null;
    this.looks = 0; // how long this tempo has held
    this.side = 0; // above 0: the grid is on the beat, below: between the beats
  }
  /** The music skipped: what came before says nothing about where the beats are now, but the tempo likely holds. */
  jump() { this.side = 0; this.from = this.count; this.offbeat = 9; }
  add(x) { this.env[this.count++ & 1023] = x; }

  /** What sounded during one beat: 4 quarters of 4 parts. True if the grid turned out to be between the beats, and moved. */
  weigh(hits) {
    let says = 0;
    for (let i = 0; i < 8; i++) says += ONBEAT[i] * (hits[i] - hits[i + 8]);
    this.side = Math.max(-12, Math.min(12, this.side * 0.96 + says));
    if (this.side > -6 || !this.grid) return false;
    this.grid.start += this.grid.period / 2;
    this.side = 3;
    this.offbeat = 0;
    return true;
  }
  /** Looks again. bpm and wide say where the tempo is likely to be, wide in octaves. */
  look(bpm, wide) {
    const n = Math.min(LOOK, this.count - this.from);
    if (n < LEAST) return;
    const first = this.count - n, raw = (i) => this.env[(first + i) & 1023];
    // Even out: against its surroundings, so a loud passage doesn't outvote the rest.
    const e = new Float32Array(n);
    let sum = 0;
    const R = 40;
    for (let i = 0; i < Math.min(R, n); i++) sum += raw(i);
    for (let i = 0; i < n; i++) {
      if (i + R < n) sum += raw(i + R);
      if (i - R - 1 >= 0) sum -= raw(i - R - 1);
      const about = sum / (Math.min(n - 1, i + R) - Math.max(0, i - R) + 1);
      e[i] = Math.max(0, raw(i) * 0.5 + ((i ? raw(i - 1) : 0) + (i < n - 1 ? raw(i + 1) : 0)) * 0.25 - about);
    }
    let mean = 0;
    for (const x of e) mean += x / n;
    for (let i = 0; i < n; i++) e[i] -= mean;

    const far = Math.min(SLOWEST * 4 + 8, n - 100), same = new Float32Array(far);
    for (let lag = 0; lag < far; lag++) {
      if (lag && lag < FASTEST - 3) continue;
      let s = 0;
      for (let i = lag; i < n; i++) s += e[i] * e[i - lag];
      same[lag] = s / (n - lag);
    }
    if (same[0] < 1e-7) return this.lose();
    const between = (a, x) => { const i = Math.floor(x); return a[i] + ((a[i + 1] ?? a[i]) - a[i]) * (x - i); };
    // A period is good if the sound repeats after 1, 2, 3 and 4 of them. Without the lean towards the expected tempo:
    const plain = (p) => {
      let s = 0, w = 0;
      for (let k = 1; k <= 4 && p * k < far - 1; k++) { s += between(same, p * k); w++; }
      return w ? s / w / same[0] : 0;
    };
    const rate = (p) => { const near = Math.log2((60 * this.steps) / p / bpm) / wide; return plain(p) * Math.exp(-0.5 * near * near); };
    const best = (from, to, step) => {
      let top = -1, found = from;
      for (let p = Math.max(FASTEST, from); p <= Math.min(SLOWEST, to); p += step) { const r = rate(p); if (r > top) [top, found] = [r, p]; }
      return [found, top];
    };
    let [period, score] = best(FASTEST, SLOWEST, 0.25);
    const held = this.grid;
    if (held) { // stay with the tempo unless another is clearly better, and keeps being so
      const [p, r] = best(held.period * 0.98, held.period * 1.02, 0.1);
      const near = Math.abs(period / held.period - 1) < 0.02;
      const again = this.rival && Math.abs(period / this.rival.period - 1) < 0.02;
      this.rival = near || r > score * 0.8 ? null : { period, looks: again ? this.rival.looks + 1 : 1 };
      // The longer a tempo held, the longer another has to insist.
      if (near || !this.rival || this.rival.looks < Math.min(10, 2 + this.looks / 5)) [period, score] = [p, r];
      else this.looks = 0;
      this.looks++;
    }
    const sure = Math.max(0, plain(period));
    if (sure < 0.1 || score <= 0) return this.lose();
    this.doubt = 0;
    this.sure += (Math.min(1, sure * 1.8) - this.sure) * (held ? 0.4 : 1);

    // Lay a comb of beats over the sound: the best fit gives the exact tempo, and where the beats are.
    const comb = (gap, back, keep) => { let s = 0, w = 1; for (let x = n - 1 - back; x > 0; x -= gap, w *= keep) s += between(e, x) * w; return s; };
    let top = -Infinity, back = 0, exact = period;
    for (let g = -10; g <= 10; g++) {
      const gap = period * (1 + g * 0.0015);
      for (let b = 0; b < gap; b += 0.5) { const s = comb(gap, b, 0.985); if (s > top) [top, back, exact] = [s, b, gap]; }
    }
    // Settle between the steps: the middle of the hump around the best fit.
    let all = 0, middle = 0;
    for (let d = -2; d <= 2; d += 0.25) { const s = Math.max(0, comb(exact, back + d, 0.95)); all += s; middle += s * d; }
    if (all) back += middle / all;
    const start = this.count - 1 - back;
    if (!held || Math.abs(held.period / exact - 1) > 0.04) {
      this.grid = { period: exact, start };
      this.offbeat = this.side = 0;
      if (!held) this.looks = 0;
      return;
    }
    let off = (start - held.start) / exact;
    off -= Math.round(off);
    if (Math.abs(off) > 0.25) { // hats between the beats must not pull the grid over
      if (this.side > 3) return;
      const now = held.start + Math.round((this.count - 1 - held.start) / exact) * exact;
      const keep = comb(exact, (((this.count - 1 - now) % exact) + exact) % exact, 0.985);
      if (top < keep * 1.15 || ++this.offbeat < 3) return;
    }
    this.offbeat = 0;
    held.period += (exact - held.period) * 0.35;
    held.start += Math.round((start - held.start) / exact) * held.period + off * exact * 0.5;
  }
  lose() {
    this.sure *= 0.7;
    // About 12 seconds: a quiet passage doesn't change the tempo.
    if (++this.doubt > 30) { this.grid = null; this.sure = 0; }
  }
}
