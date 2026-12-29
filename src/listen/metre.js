// Finds the bars: how many beats they have, and which beat is the 1.
import { WEIGHTS } from "./metre.weights.js";

export const LENGTHS = [3, 4, 5, 6, 7];
export const WINDOW = 16; // beats to compare with
const log = (x) => Math.log(x + 1e-6);

/** What one beat sounds like, as plain numbers: 16 hits, 4 levels and the loudness. */
const plain = (r) => [...r.hits, ...Array.from(r.level, (x) => 0.5 * log(x / r.n)), 0.5 * log(r.loud / r.n)];
/** Which notes, with a length of 1. */
const unit = (a) => { let s = 0; for (const x of a) s += x * x; s = Math.sqrt(s) || 1; return Float32Array.from(a, (x) => x / s); };
const alike = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };

/**
 * The clues of the latest beat. Everything is compared with the beats around it, so neither volume nor style matters.
 * past: the earlier beats, latest last. Each: { p, notes, bass }.
 */
export function clues(past) {
  const now = past[past.length - 1], n = past.length, dims = now.p.length, out = [];
  const mean = new Float32Array(dims), wide = new Float32Array(dims);
  for (const b of past) for (let i = 0; i < dims; i++) mean[i] += b.p[i] / n;
  for (const b of past) for (let i = 0; i < dims; i++) wide[i] += (b.p[i] - mean[i]) ** 2 / n;
  const z = (b, i) => Math.max(-3, Math.min(3, (b.p[i] - mean[i]) / (Math.sqrt(wide[i]) + (i < 16 ? 0.06 : 0.1))));
  const before = past[n - 2] || now;
  now.z = Float32Array.from({ length: dims }, (_, i) => z(now, i));
  for (let i = 0; i < dims; i++) out.push(now.z[i]);
  for (let i = 0; i < dims; i++) out.push(z(before, i));
  // New chords, new bass notes, and anything else that changes: from the last beat, and from the last four together.
  const news = ["notes", "bass"].flatMap((k) => {
    const four = new Float32Array(now[k].length);
    for (const b of past.slice(-5, -1)) for (let i = 0; i < four.length; i++) four[i] += b[k][i];
    return [1 - alike(now[k], before[k]), 1 - alike(now[k], unit(four))];
  });
  let jump = 0;
  for (let i = 16; i < dims; i++) jump += Math.abs(now.p[i] - before.p[i]);
  news.push(jump);
  now.news = news;
  for (let i = 0; i < news.length; i++) {
    let m = 0, w = 0;
    for (const b of past) m += (b.news?.[i] || 0) / n;
    for (const b of past) w += ((b.news?.[i] || 0) - m) ** 2 / n;
    out.push(Math.max(-3, Math.min(4, (news[i] - m) / (Math.sqrt(w) + 0.03))), Math.max(-3, Math.min(4, ((before.news?.[i] || 0) - m) / (Math.sqrt(w) + 0.03))));
  }
  return out;
}
/** How much this beat is like the one a number of beats ago. */
export function echo(past, ago) {
  const now = past[past.length - 1], then = past[past.length - 1 - ago];
  if (!then?.z) return null;
  let s = 0, a = 0.5, b = 0.5;
  for (let i = 0; i < now.z.length; i++) { s += now.z[i] * then.z[i]; a += now.z[i] ** 2; b += then.z[i] ** 2; }
  return 0.7 * (s / Math.sqrt(a * b)) + 0.3 * alike(now.notes, then.notes);
}
export const hear = (r) => ({ p: plain(r), notes: unit(r.notes), bass: unit(r.bass) });

// What a place in a bar should sound like: 0 the 1, 1 the middle of the bar, 2 right after a strong beat, 3 right before one, 4 none of these.
const PLACES = { 3: [0, 2, 3], 4: [0, 2, 1, 3], 5: [0, 2, 4, 4, 3], 6: [0, 2, 3, 1, 2, 3], 7: [0, 2, 4, 4, 4, 4, 3] };
export const HOW = { trust: 0.7, echo: 1.8, change: 0.0005, lost: 0.001, often: { 3: 0.12, 4: 0.76, 5: 0.03, 6: 0.05, 7: 0.04 }, hold: 1.5 };

/**
 * Weighs every length of bar and every place in it at once. Each beat makes some of them more likely, and with the
 * next beat they all move one place on.
 */
export class Metre {
  constructor(weights = WEIGHTS) { this.weights = weights; this.fixed = 0; this.clear(); }
  /** Another song: nothing is known. */
  clear() {
    this.length = this.fixed || 4; this.one = 0; this.sure = 0; this.beats = 0;
    this.next = null; // another count, waiting for its 1
    this.past = [];
    this.odds = Object.fromEntries(LENGTHS.map((m) => [m, new Float64Array(m).fill(HOW.often[m] / m)]));
  }
  /** The place in the song isn't certain anymore, but the length of its bars likely stays. */
  slip() {
    this.next = null;
    this.past = []; this.beats = Math.min(this.beats, 4);
    for (const m of LENGTHS) this.odds[m].fill(this.odds[m].reduce((a, b) => a + b, 0) / m);
  }
  /** Say how long bars are. 0 to find out. */
  fix(length) { if (length !== this.fixed) { this.fixed = length; this.clear(); } }
  add(beat, sounds) {
    const { past, odds } = this;
    if (past.length && beat !== this.last + 1) this.slip();
    this.last = beat;
    this.past.push(hear(sounds));
    if (this.past.length > WINDOW) this.past.shift();
    this.beats++;
    // One beat on.
    let ends = 0, all = 0;
    for (const m of LENGTHS) ends += odds[m][m - 1];
    for (const m of LENGTHS) {
      const o = odds[m], end = o[m - 1];
      for (let i = m - 1; i > 0; i--) o[i] = o[i - 1];
      o[0] = end * (1 - HOW.change) + ends * HOW.change * HOW.often[m];
      for (let i = 0; i < m; i++) o[i] = o[i] * (1 - HOW.lost) + (HOW.lost * HOW.often[m]) / m;
    }
    const x = clues(this.past);
    if (this.past.length >= 5) {
      const say = this.weights.map((w) => { let s = w[x.length]; for (let i = 0; i < x.length; i++) s += w[i] * x[i]; return s; });
      const top = Math.max(...say), p = say.map((s) => Math.exp(s - top)), sum = p.reduce((a, b) => a + b, 0);
      const fits = p.map((q) => Math.log(Math.max(0.02, (4 * q) / sum)));
      fits.push(Math.log(Math.max(0.02, (4 * (sum - p[0])) / 3 / sum)));
      const echoes = LENGTHS.map((m) => echo(this.past, m)), known = echoes.filter((e) => e !== null), mean = known.reduce((a, b) => a + b, 0) / (known.length || 1);
      LENGTHS.forEach((m, k) => {
        const again = known.length === LENGTHS.length ? HOW.echo * (echoes[k] - mean) : 0;
        for (let i = 0; i < m; i++) odds[m][i] *= Math.exp(HOW.trust * fits[PLACES[m][i]] + again);
      });
    }
    for (const m of LENGTHS) { if (this.fixed && m !== this.fixed) odds[m].fill(0); for (const o of odds[m]) all += o; }
    for (const m of LENGTHS) for (let i = 0; i < m; i++) odds[m][i] /= all || 1;
    this.choose(beat);
  }
  /** Say which beat plays, so that a new count starts exactly on its 1. */
  settle(beat) {
    if (!this.next || beat < this.next.one) return;
    Object.assign(this, this.next);
    this.next = null;
  }
  choose(beat) {
    let best = null;
    this.settle(beat);

    for (const m of LENGTHS) for (let i = 0; i < m; i++) if (!best || this.odds[m][i] > best.odds) best = { m, i, odds: this.odds[m][i] };
    const place = (((beat - this.one) % this.length) + this.length) % this.length, now = this.odds[this.length][place];
    this.sure = now;
    if (best.m === this.length && best.i === place) return;
    // Something else has to be clearly better, and then the count starts over when its 1 comes: 1 2 3 4 1 2 | 1 2 3 4,
    // never a jump into the middle of a bar.
    const comes = (best.i + 1) % best.m === 0;
    if (this.beats > 6 && comes && best.odds > now * HOW.hold) this.next = { length: best.m, one: beat + 1, sure: best.odds };
  }
}
