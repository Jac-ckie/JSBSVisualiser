import { FFT, sizeFor } from "./fft.js";
import { Tempo } from "./tempo.js";
import { tuningFor } from "./styles.js";

export const STEPS = 100; // the music is looked at this often in a second, however often anything is drawn
const KEEP = 512; // steps remembered, for sound that is heard later than it is measured
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const QUIET = 3e-5; // nothing useful is softer than this
const db = (x) => (x > 1e-10 ? 20 * Math.log10(x) : -200);
const DT = 1 / STEPS;
const FLOOR = { low: 0.15, body: 0.05, mid: 0.04, high: 0.01 };
const FADE = { low: Math.exp(-DT * 9), body: Math.exp(-DT * 13), mid: Math.exp(-DT * 13), high: Math.exp(-DT * 25) };
const ease = (rate) => 1 - Math.exp(-rate * DT);

/**
 * Follows music from its samples alone: hits, tempo, bars, energy, build-ups and drops.
 * Times are in seconds of sound pushed. What it finds doesn't depend on the size of the pushes.
 */
export class Listener {
  constructor(rate, { style = "auto" } = {}) {
    if (!(rate > 0)) throw new RangeError("The sample rate must be above 0");
    this.rate = rate;
    this.chosen = style;
    this.track = {};
    this.known = 0;
    this.fft = new FFT(sizeFor(rate, 0.022)); // short, for when things happen
    this.mags = new Float32Array(this.fft.size / 2);
    this.tones = new FFT(sizeFor(rate, 0.093)); // long, for which notes there are
    this.toneMags = new Float32Array(this.tones.size / 2);
    this.view = new FFT(sizeFor(rate, 0.093), "blackman"); // what visualisers see, scaled like an AnalyserNode
    this.viewMags = new Float32Array(this.view.size / 2);
    this.length = 2 ** Math.ceil(Math.log2(rate * 1.5 + this.view.size));
    this.left = new Float32Array(this.length);
    this.right = new Float32Array(this.length);
    this.pushed = 0;
    const bin = (hz) => Math.min(this.fft.size / 2 - 1, Math.max(1, Math.round((hz * this.fft.size) / rate)));
    const band = (a, b) => [bin(a), Math.max(bin(a) + 1, bin(b))];
    this.bands = { body: band(170, 450), mid: band(1500, 6500), high: band(8000, 15000) };
    this.lowpass = 1 - Math.exp((-2 * Math.PI * 130) / rate);
    this.pitches = Int8Array.from({ length: this.toneMags.length }, (_, i) => {
      const hz = (i * rate) / this.tones.size;
      return hz < 180 || hz > 2200 ? -1 : ((Math.round(12 * Math.log2(hz / 440)) + 9) % 12 + 12) % 12; // 0 is C
    });
    this.tempo = new Tempo(STEPS);
    this.step = 0;
    this.history = new Array(KEEP).fill(null);
    this.events = [];
    this.pos = 0;
    this.lowSum = 0;
    this.clear();
  }
  /** Forgets the music so far, but not the count of beats, which only ever goes up. */
  clear() {
    this.tempo.reset();
    this.flux = {};
    for (const k of ["low", "body", "mid", "high"]) this.flux[k] = { now: 0, before: 0, older: 0, top: QUIET / 10, held: [0, 0, 0], about: 0 };
    this.lp = [0, 0]; this.lows = [0, 0]; this.lowSum = 0;
    this.quietUntil = this.step + 5; // the end of the last song is still in the first few steps
    this.snares = [];
    this.usual = 0;
    this.maybe = null;
    this.lastHit = { kick: -9, snare: -9, hat: -9 };
    this.chroma = new Float32Array(12);
    this.chromaSlow = new Float32Array(12);
    this.chromaBeat = null;
    this.metre = new Float32Array(4);
    this.settled = false; this.metred = 0; this.rivalOne = null;
    this.one = 0; // which of the four beats starts the bar
    this.beatHits = { kick: 0, snare: 0 };
    this.locked = false;
    this.topAmp = QUIET; this.topLow = QUIET / 10;
    this.amp = 0; this.lowHold = 0; this.highFast = 0; this.highSlow = 0;
    this.silent = 9; this.away = 0; this.rest = 0; this.restAt = -9;
    this.heard = 0; this.kicks = 0; this.density = 0;
    this.energy = 0; this.swell = 0; this.build = 0; this.rising = 0; this.width = 0; this.balance = 0;
    this.dropAt = -99; this.dropBeat = -99; this.section = "silent"; this.sectionAt = this.time ?? 0; this.wanted = null;
    this.feel = "";
    this.retune();
  }
  /** Everything measured so far, in seconds. */
  get time() { return this.step / STEPS; }

  /** Say what plays. A different track starts afresh; more tags for the same one only change what to expect. */
  setTrack(track = {}, { known = 0, fresh = false } = {}) {
    this.track = track;
    this.known = known;
    if (fresh) this.clear();
    else this.retune();
  }
  /** Call after a seek. */
  jump() { this.tempo.jump(); this.snares = []; this.away = this.rest = 0; }
  setStyle(style) { this.chosen = style; this.retune(); }
  retune() { this.tune = tuningFor(this.track, this.feel, { style: this.chosen, known: this.known }); }

  /** Takes the next samples. One channel is taken as both. */
  push(left, right = left) {
    const mask = this.length - 1;
    for (let i = 0; i < left.length; i++) {
      this.left[this.pushed & mask] = left[i] || 0; // a NaN must not stick in the averages
      this.right[this.pushed & mask] = right[i] || 0;
      const both = ((left[i] || 0) + (right[i] || 0)) / 2;
      this.lp[0] += (both - this.lp[0]) * this.lowpass;
      this.lp[1] += (this.lp[0] - this.lp[1]) * this.lowpass;
      this.lowSum += this.lp[1] * this.lp[1];
      this.pushed++;
      if (this.pushed >= Math.round(((this.step + 1) * this.rate) / STEPS)) this.advance();
    }
  }

  advance() {
    this.step++;
    this.decide(this.measure());
  }
  /** What this step sounds like. Everything after this works from these few numbers. */
  measure() {
    const { fft, left, right, mags } = this, mask = this.length - 1, from = this.pushed - fft.size;
    fft.magnitudes((i) => (from + i < 0 ? 0 : (left[(from + i) & mask] + right[(from + i) & mask]) / 2), mags);
    const span = Math.round(this.rate / 50);
    let ll = 0, rr = 0, lr = 0;
    for (let i = Math.max(0, this.pushed - span); i < this.pushed; i++) {
      const l = left[i & mask], r = right[i & mask];
      ll += l * l; rr += r * r; lr += l * r;
    }
    const power = { low: Math.sqrt((this.lowSum + this.lows[0]) / 2 / (this.rate / STEPS)) };
    this.lows[0] = this.lowSum;
    this.lowSum = 0;
    for (const name in this.bands) {
      let loud = 0;
      for (let i = this.bands[name][0]; i < this.bands[name][1]; i++) loud += mags[i] * mags[i];
      power[name] = Math.sqrt(loud) * 2;
    }
    return { amp: Math.sqrt((ll + rr) / 2 / span), ll, rr, lr, power, notes: this.step % 5 ? null : this.pitch() };
  }

  decide({ amp, ll, rr, lr, power, notes }) {
    // Measured over the last 20 ms: how loud, and how wide.
    // Silence is measured against the song too, so a player turned far down still counts as music.
    this.silent = amp > clamp(this.topAmp * 0.004, 2e-5, 1e-3) ? 0 : this.silent + DT;
    const both = ll + rr;
    if (both > 1e-9) {
      this.width += (clamp(1 - (2 * lr) / both) - this.width) * ease(4);
      this.balance += ((rr - ll) / both - this.balance) * ease(4);
    }
    // Each part of the sound: how much louder it is than just before.
    for (const name in this.flux) {
      const f = this.flux[name];
      // Against the loudest lately, so the volume control makes no difference, but not so close that hiss counts.
      f.top = Math.max(power[name], this.topAmp * FLOOR[name], f.top * Math.exp(-DT / 10));
      const x = power[name] / f.top;
      f.older = f.before; f.before = f.now;
      f.now = this.silent ? 0 : Math.max(0, x - f.held[2]);
      // A moment behind, so an attack counts as a whole and not in slices.
      f.held = [Math.max(x, f.held[0] * FADE[name]), f.held[0], f.held[1]];
      f.about += (f.now - f.about) * ease(5);
    }
    const { low, mid, high } = this.flux;
    this.tempo.add(low.now + 0.5 * mid.now + 0.2 * high.now);

    this.follow(amp, power);
    if (notes) for (let i = 0; i < 12; i++) {
      this.chroma[i] += (notes[i] - this.chroma[i]) * ease(60);
      this.chromaSlow[i] += (notes[i] - this.chromaSlow[i]) * ease(20);
    }
    this.hits();
    if (!this.silent && this.step % (this.tempo.grid ? 40 : 20) === 0) this.tempo.look(...this.expected());
    if (this.silent > 2 && this.tempo.grid) this.tempo.reset();
    this.count();
    this.sections();
    this.history[this.step % KEEP] = this.state();
  }

  // Hits are found one step late, once it's clear that they peaked.
  hits() {
    const { flux: f, tune: t } = this, at = this.time - DT * 2;
    if (this.silent || this.step < this.quietUntil) { this.maybe = null; return; }
    const peak = (x) => (x.before >= x.now && x.before > x.older ? x.before : 0);
    const say = (kind, strength, at) => {
      this.lastHit[kind] = at;
      this.density += 1;
      this.events.push({ t: at, kind, strength: clamp(strength) });
    };
    // Bass notes are far weaker than the kicks around them.
    const low = peak(f.low), mid = peak(f.mid), high = peak(f.high);
    this.usual *= Math.exp(-DT / 12);
    if (low > Math.max(t.kick, f.low.about * 1.5, this.usual * 0.55) && at - this.lastHit.kick > t.gap) {
      this.usual = Math.max(this.usual, low);
      say("kick", low, at);
      this.kicks++;
      this.beatHits.kick = Math.max(this.beatHits.kick, low);
      this.maybeDrop(at, low);
    }
    // A snare has a body and a rattle. A kick's click has no rattle, a hat has no body, and the body can come a moment later.
    if (mid > Math.max(t.snare, f.mid.about * 1.5) && at - this.lastHit.snare > t.gap && !(this.maybe?.mid > mid)) this.maybe = { at, mid, high: 0, body: 0, steps: 3 };
    const m = this.maybe;
    if (high > Math.max(0.1, f.high.about * 1.5) && at - this.lastHit.hat > 0.07 && at - this.lastHit.snare > 0.05) {
      if (m) m.hat = Math.max(m.hat || 0, high);
      else say("hat", high, at);
    }
    if (!m) return;
    m.high = Math.max(m.high, f.high.now, f.high.before, f.high.older);
    m.body = Math.max(m.body, f.body.now, f.body.before, f.body.older);
    if (m.body > (m.mid > 0.6 ? 0.06 : 0.12) && m.high > 0.1) {
      say("snare", m.mid, m.at);
      this.snares.push(m.at);
      if (this.snares.length > 12) this.snares.shift();
      this.beatHits.snare = Math.max(this.beatHits.snare, m.mid);
      this.maybe = null;
    } else if (--m.steps < 0) {
      if (m.hat) say("hat", m.hat, m.at);
      this.maybe = null;
    }
  }

  // The beat came back after a while without bass.
  maybeDrop(at, strength) {
    const away = Math.max(this.away, at - this.restAt < 0.5 ? this.rest : 0);
    const enough = this.tempo.grid ? Math.max(2, (this.tempo.grid.period / STEPS) * 4) : 2.5;
    if (this.tune.drops <= 0.5 || away < enough || this.heard < 5 || strength < 0.5 || at - this.dropAt < 10) return;
    this.restAt = -9;
    this.away = 0;
    this.dropAt = at;
    this.dropBeat = this.pos;
    this.events.push({ t: at, kind: "drop", strength: clamp(0.5 + away / 16), away });
  }

  follow(amp, power) {
    this.amp += (amp - this.amp) * ease(amp > this.amp ? 40 : 6);
    this.topAmp = Math.max(QUIET, this.amp, this.topAmp * Math.exp(-DT / 40));
    this.topLow = Math.max(power.low, this.topAmp * 0.08, this.topLow * Math.exp(-DT / 40));
    this.lowHold = Math.max(power.low, this.lowHold * Math.exp(-DT / 0.35));
    if (!this.silent) this.heard += DT;
    if (this.lowHold > this.topLow * 0.35) {
      if (this.away > 0.5) [this.rest, this.restAt] = [this.away, this.time];
      this.away = 0;
    } else if (!this.silent) this.away += DT;
    const high = this.silent ? 0 : db(power.mid + power.high);
    this.highFast += (high - this.highFast) * ease(1.5);
    this.highSlow += (high - this.highSlow) * ease(0.25);
    this.density *= Math.exp(-DT / 2);

    const loud = this.silent > 0.3 ? 0 : clamp(1 + db(this.amp / this.topAmp) / 30);
    const drive = 0.4 + 0.3 * clamp(this.lowHold / this.topLow) + 0.3 * clamp(this.density / 2 / 5);
    this.energy += (loud * drive - this.energy) * ease(1.2);
    this.swell += ((this.silent > 0.3 ? 0 : clamp(this.amp / this.topAmp) ** 1.6) - this.swell) * ease(2.2);

    // A build-up: no bass for a while, and the rest getting brighter or busier.
    this.rising += (clamp(0.35 + (this.highFast - this.highSlow) / 6 + (this.density / 2 - 3) / 12) - this.rising) * ease(2);
    const waiting = this.heard > 5 && this.tune.drops > 0.5 && this.silent < 1 ? clamp((this.away - 1) / 5) * clamp(this.rising * 2) : 0;
    this.build += (waiting - this.build) * ease(waiting > this.build ? 3 : 14);

    if (this.heard > 12 && this.step % STEPS === 0) { // no genre: does it have drums, and how fast is it?
      const rate = this.kicks / this.heard, bpm = this.bpm;
      const feel = rate < (this.feel === "gentle" ? 0.7 : 0.45) ? "gentle" : bpm > (this.feel === "fast" ? 150 : 158) ? "fast" : "";
      if (feel !== this.feel) { this.feel = feel; this.retune(); }
    }
  }

  pitch() {
    const next = new Float32Array(12), { toneMags: mags, tones } = this, mask = this.length - 1, from = this.pushed - tones.size;
    tones.magnitudes((i) => (from + i < 0 ? 0 : this.left[(from + i) & mask] + this.right[(from + i) & mask]), mags);
    let all = 0;
    for (let i = 0; i < mags.length; i++) if (this.pitches[i] >= 0) { next[this.pitches[i]] += mags[i] ** 2; all += mags[i] ** 2; }
    return next.map((x) => (all > 1e-12 ? Math.sqrt(x / all) : 0));
  }

  // Where to look for the tempo. Snares usually land on every other beat, which settles half or double when no tag does.
  expected() {
    const { bpm, wide, name, source } = this.tune;
    if (wide < 0.1 || (name && source !== "ear") || this.snares.length < 5) return [bpm, wide];
    const gaps = this.snares.slice(1).map((t, i) => t - this.snares[i]), mid = [...gaps].sort((a, b) => a - b)[gaps.length >> 1];
    const steady = gaps.filter((g) => Math.abs(g / mid - 1) < 0.08).length / gaps.length;
    return steady > 0.7 && this.time - this.snares.at(-1) < 6 && 120 / mid > 62 && 120 / mid < 190 ? [120 / mid, 0.4] : [bpm, wide];
  }
  get bpm() { return this.tempo.grid ? (60 * STEPS) / this.tempo.grid.period : 0; }

  // Counts beats. The position glides towards what was measured and never goes back, so no beat comes twice.
  count() {
    const grid = this.tempo.grid, before = Math.floor(this.pos);
    if (grid) {
      const off = (this.step - 1 - grid.start) / grid.period + (0.01 * STEPS) / grid.period - this.pos;
      const wrong = off - Math.round(off);
      if (!this.locked) { this.pos += off - Math.floor(off); this.metre.fill(0); this.settled = false; this.metred = 0; this.rivalOne = null; }
      else this.pos += Math.max(0.2 / grid.period, 1 / grid.period + wrong * ease(4));
    } else if (!this.silent) this.pos += clamp(this.tune.bpm, 60, 100) / 60 / STEPS; // nothing to count: a walking pace
    this.locked = !!grid;
    if (Math.floor(this.pos) === before || !grid) return;
    // Chords change, and kicks land, where a bar starts. Snares land on the second and fourth beat.
    // Judged a beat later, once what falls on it has been heard.
    const beat = Math.floor(this.pos) - 1, { kick, snare } = this.beatHits;
    let change = 0;
    if (this.chromaBeat) for (let i = 0; i < 12; i++) change += Math.max(0, this.chromaSlow[i] - this.chromaBeat[i]);
    this.chromaBeat = Float32Array.from(this.chromaSlow);
    for (let i = 0; i < 4; i++) this.metre[i] *= 0.94;
    this.metre[beat & 3] += change * 1.5 + 0.35 * kick;
    this.metre[(beat + 1) & 3] += 0.2 * snare;
    this.metre[(beat + 3) & 3] += 0.2 * snare;
    this.beatHits = { kick: 0, snare: 0 };
    // Another beat has to be the better "one" for a while, and then the count starts over when that beat comes:
    // 1 2 3 4 1 2 | 1 2 3 4, never a jump into the middle of a bar.
    const top = this.metre.indexOf(Math.max(...this.metre)), now = Math.floor(this.pos) & 3;
    const better = top !== this.one && this.metre[top] > this.metre[this.one] * (this.settled ? 1.3 : 1.12);
    if (!better || this.rivalOne?.one !== top) this.rivalOne = better ? { one: top, beats: 0 } : null;
    else this.rivalOne.beats++;
    this.metred++;
    if (this.rivalOne && now === top && this.rivalOne.beats >= (this.settled ? 12 : 2)) {
      this.one = top;
      this.rivalOne = null;
    }
    if (this.metred >= 16) this.settled = true;
  }

  sections() {
    const since = this.time - this.dropAt, beats = this.pos - this.dropBeat;
    let now;
    if (this.silent > 0.6) now = "silent";
    else if (since < 30 && beats < 16 && this.away < 1.5) now = "drop";
    else if (this.build > 0.45) now = "build";
    else if (this.away > 2) now = this.heard > 5 ? "breakdown" : "calm";
    else now = this.energy > (this.section === "groove" ? 0.36 : 0.44) && this.density / 2 > 0.8 ? "groove" : "calm";
    // Drops and silence show at once, the rest once it has lasted.
    if (now === this.section) this.wanted = null;
    else if (now === "drop" || now === "silent" || this.section === "silent") this.enter(now);
    else if (this.wanted?.name !== now) this.wanted = { name: now, at: this.time };
    else if (this.time - this.wanted.at > 0.8) this.enter(now);
  }
  enter(name) {
    this.section = name;
    this.sectionAt = this.time;
    this.wanted = null;
    this.events.push({ t: this.time, kind: "section", name });
  }

  state() {
    const m = this.metre, sum = m[0] + m[1] + m[2] + m[3];
    return {
      t: this.time, pos: this.pos, bpm: this.bpm, sure: this.tempo.grid ? this.tempo.sure : 0, pace: this.bpm || clamp(this.tune.bpm, 60, 100),
      one: this.one, barSure: sum ? clamp((m[this.one] / sum - 0.25) * 4) : 0,
      energy: this.energy, swell: this.swell, build: this.build, section: this.section, sectionAt: this.sectionAt,
      width: this.width, balance: this.balance, chroma: Float32Array.from(this.chroma), style: this.tune,
    };
  }

  /** How things stood at a time, up to about 5 seconds ago. A moment ahead of the sound, beats carry on. */
  read(time = this.time) {
    const step = Math.max(1, this.step - KEEP + 1, Math.min(this.step, Math.floor(time * STEPS + 1e-6)));
    const s = this.history[step % KEEP];
    if (!s) return this.state();
    const ahead = this.silent ? 0 : clamp(time - s.t, 0, 0.1);
    return { ...s, t: s.t + ahead, pos: s.pos + (ahead * s.pace) / 60 };
  }
  /** What happened up to a time, once. */
  take(time = this.time) {
    let n = 0;
    while (n < this.events.length && this.events[n].t <= time) n++;
    return this.events.splice(0, n);
  }
  /** The sound at a time: both waves, and the level in dB of each step from 0 Hz up. */
  look(time = this.time) {
    const size = this.view.size, end = clamp(Math.round(time * this.rate), Math.max(0, this.pushed - this.length + size), this.pushed);
    const left = new Float32Array(size), right = new Float32Array(size), mask = this.length - 1;
    for (let i = 0; i < size; i++) if (end - size + i >= 0) {
      left[i] = this.left[(end - size + i) & mask];
      right[i] = this.right[(end - size + i) & mask];
    }
    this.view.magnitudes((i) => (left[i] + right[i]) / 2, this.viewMags);
    return { left, right, freq: Float32Array.from(this.viewMags, db) };
  }
}
