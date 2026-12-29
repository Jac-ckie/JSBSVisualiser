// MUSIC BRAIN: hears drums, beats, bars, build-ups and drops, and shows what it hears.
// No show yet: draw your own in show(v, m), near the bottom. m has everything it knows.

// --- Listening ---
const GENRE = "auto"; // Music style: auto = The track's genre, off = No style, house = House and dance, techno = Techno, trance = Trance, dnb = Drum and bass, bass = Dubstep and trap, synth = Synthwave and electro, pop = Pop, hiphop = Hip-hop, rnb = R&B and soul, funk = Funk and disco, rock = Rock, punk = Punk, metal = Metal, latin = Latin and Afro, reggae = Reggae and dub, lofi = Lo-fi and downtempo, acoustic = Folk and country and blues, jazz = Jazz, classical = Classical, cinema = Soundtracks, ambient = Ambient | Without a genre in the track, it goes by how the music sounds.
const BAR = "auto"; // Beats in a bar: auto = Work it out, 3 = 3 (waltz), 4 = 4 (most songs), 5 = 5, 6 = 6, 7 = 7 | If a song is counted wrong, set it here.
// --- Debug ---
const DEBUG = true; // Debug view
const HISTORY = 8; // Seconds of history, 4 to 20, if DEBUG

// ---- The listener ----
var Ears = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  var listener_entry_exports = {};
  __export(listener_entry_exports, {
    Listener: () => Listener
  });

  var FFT = class {
    /** @param {number} size @param {"hann"|"blackman"} window */
    constructor(size, window = "hann") {
      if (size < 4 || size & size - 1) throw new RangeError("FFT size must be a power of two");
      this.size = size;
      this.re = new Float64Array(size);
      this.im = new Float64Array(size);
      this.cos = new Float64Array(size / 2);
      this.sin = new Float64Array(size / 2);
      for (let i = 0; i < size / 2; i++) {
        this.cos[i] = Math.cos(2 * Math.PI * i / size);
        this.sin[i] = Math.sin(2 * Math.PI * i / size);
      }
      this.window = new Float64Array(size);
      for (let i = 0; i < size; i++) {
        const a = 2 * Math.PI * i / size;
        this.window[i] = window === "blackman" ? 0.42 - 0.5 * Math.cos(a) + 0.08 * Math.cos(2 * a) : 0.5 - 0.5 * Math.cos(a);
      }
      const bits = Math.log2(size);
      this.order = new Uint32Array(size);
      for (let i = 0; i < size; i++) {
        let r = 0;
        for (let b = 0; b < bits; b++) r |= (i >> b & 1) << bits - 1 - b;
        this.order[i] = r;
      }
    }
    /** Reads `size` samples through `at(i)` and writes |X|/size to `out` (size/2 long), as an AnalyserNode does. */
    magnitudes(at, out) {
      const { size, re, im, cos, sin, order, window } = this;
      for (let i = 0; i < size; i++) {
        re[order[i]] = at(i) * window[i];
        im[i] = 0;
      }
      for (let half = 1; half < size; half *= 2) {
        const step = size / (half * 2);
        for (let from = 0; from < size; from += half * 2) {
          for (let k = 0; k < half; k++) {
            const a = from + k, b = a + half, c = cos[k * step], s = sin[k * step];
            const x = re[b] * c + im[b] * s, y = im[b] * c - re[b] * s;
            re[b] = re[a] - x;
            im[b] = im[a] - y;
            re[a] += x;
            im[a] += y;
          }
        }
      }
      for (let i = 0; i < size / 2; i++) out[i] = Math.sqrt(re[i] * re[i] + im[i] * im[i]) / size;
      return out;
    }
  };
  function sizeFor(rate, seconds) {
    return 2 ** Math.max(8, Math.min(15, Math.round(Math.log2(rate * seconds))));
  }

  var LOOK = 800;
  var LEAST = 280;
  var ONBEAT = [1.25, 1.72, 2.12, 2.15, 0.38, -0.37, -0.46, -0.22];
  var SLOWEST = 109;
  var FASTEST = 30;
  var Tempo = class {
    /** @param {number} steps How many steps there are in a second. */
    constructor(steps) {
      this.steps = steps;
      this.env = new Float32Array(1024);
      this.count = 0;
      this.reset();
    }
    reset() {
      this.from = this.count;
      this.grid = null;
      this.sure = 0;
      this.doubt = 0;
      this.rival = null;
      this.looks = 0;
      this.side = 0;
    }
    /** The music skipped: what came before says nothing about where the beats are now, but the tempo likely holds. */
    jump() {
      this.side = 0;
      this.from = this.count;
      this.offbeat = 9;
    }
    add(x) {
      this.env[this.count++ & 1023] = x;
    }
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
      const first = this.count - n, raw = (i) => this.env[first + i & 1023];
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
      const between = (a, x) => {
        const i = Math.floor(x);
        return a[i] + ((a[i + 1] ?? a[i]) - a[i]) * (x - i);
      };
      const plain2 = (p) => {
        let s = 0, w = 0;
        for (let k = 1; k <= 4 && p * k < far - 1; k++) {
          s += between(same, p * k);
          w++;
        }
        return w ? s / w / same[0] : 0;
      };
      const rate = (p) => {
        const near = Math.log2(60 * this.steps / p / bpm) / wide;
        return plain2(p) * Math.exp(-0.5 * near * near);
      };
      const best = (from, to, step) => {
        let top2 = -1, found = from;
        for (let p = Math.max(FASTEST, from); p <= Math.min(SLOWEST, to); p += step) {
          const r = rate(p);
          if (r > top2) [top2, found] = [r, p];
        }
        return [found, top2];
      };
      let [period, score] = best(FASTEST, SLOWEST, 0.25);
      const held = this.grid;
      if (held) {
        const [p, r] = best(held.period * 0.98, held.period * 1.02, 0.1);
        const near = Math.abs(period / held.period - 1) < 0.02;
        const again = this.rival && Math.abs(period / this.rival.period - 1) < 0.02;
        this.rival = near || r > score * 0.8 ? null : { period, looks: again ? this.rival.looks + 1 : 1 };
        if (near || !this.rival || this.rival.looks < Math.min(10, 2 + this.looks / 5)) [period, score] = [p, r];
        else this.looks = 0;
        this.looks++;
      }
      const sure = Math.max(0, plain2(period));
      if (sure < 0.1 || score <= 0) return this.lose();
      this.doubt = 0;
      this.sure += (Math.min(1, sure * 1.8) - this.sure) * (held ? 0.4 : 1);
      const comb = (gap, back2, keep) => {
        let s = 0, w = 1;
        for (let x = n - 1 - back2; x > 0; x -= gap, w *= keep) s += between(e, x) * w;
        return s;
      };
      let top = -Infinity, back = 0, exact = period;
      for (let g = -10; g <= 10; g++) {
        const gap = period * (1 + g * 15e-4);
        for (let b = 0; b < gap; b += 0.5) {
          const s = comb(gap, b, 0.985);
          if (s > top) [top, back, exact] = [s, b, gap];
        }
      }
      let all = 0, middle = 0;
      for (let d = -2; d <= 2; d += 0.25) {
        const s = Math.max(0, comb(exact, back + d, 0.95));
        all += s;
        middle += s * d;
      }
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
      if (Math.abs(off) > 0.25) {
        if (this.side > 3) return;
        const now = held.start + Math.round((this.count - 1 - held.start) / exact) * exact;
        const keep = comb(exact, ((this.count - 1 - now) % exact + exact) % exact, 0.985);
        if (top < keep * 1.15 || ++this.offbeat < 3) return;
      }
      this.offbeat = 0;
      held.period += (exact - held.period) * 0.35;
      held.start += Math.round((start - held.start) / exact) * held.period + off * exact * 0.5;
    }
    lose() {
      this.sure *= 0.7;
      if (++this.doubt > 30) {
        this.grid = null;
        this.sure = 0;
      }
    }
  };

  var PLAIN = Object.freeze({ hit: 1, flow: 0, fade: 1, kick: 0.28, snare: 0.3, gap: 0.2, bpm: 122, wide: 0.8, turn: 1, stay: 1, sweep: 1, bold: 0.55, drops: 1 });
  var STYLES = {
    house: { hit: 1.05, bpm: 124, wide: 0.3, bold: 0.48 },
    techno: { hit: 1.1, fade: 1.6, snare: 0.36, bpm: 132, wide: 0.3, turn: 2, stay: 1.5, sweep: 0.7, bold: 0.5 },
    trance: { hit: 0.95, flow: 0.25, fade: 0.8, bpm: 137, wide: 0.25, sweep: 1.35, bold: 0.45 },
    dnb: { hit: 1.05, fade: 1.7, kick: 0.26, snare: 0.27, gap: 0.15, bpm: 173, wide: 0.2, turn: 2, stay: 1.6, sweep: 1.3, bold: 0.42 },
    bass: { hit: 1.3, flow: 0.1, fade: 0.65, snare: 0.28, bpm: 143, wide: 0.35, sweep: 0.8, bold: 0.45 },
    synth: { hit: 0.9, flow: 0.15, fade: 0.85, bpm: 112, wide: 0.5, sweep: 0.8 },
    pop: { hit: 0.95, flow: 0.15, bpm: 116, wide: 0.5, stay: 0.75 },
    hiphop: { hit: 1.15, flow: 0.05, fade: 0.65, snare: 0.27, bpm: 90, wide: 0.4, stay: 0.75, sweep: 0.55, bold: 0.6 },
    rnb: { hit: 0.7, flow: 0.4, fade: 0.55, snare: 0.32, bpm: 88, wide: 0.5, sweep: 0.5, bold: 0.75, drops: 0.4 },
    funk: { hit: 0.95, flow: 0.1, fade: 1.2, snare: 0.27, bpm: 114, wide: 0.35, sweep: 1.2 },
    rock: { hit: 1.05, flow: 0.1, kick: 0.32, snare: 0.34, bpm: 122, wide: 0.6, sweep: 0.7, bold: 0.5 },
    punk: { hit: 1.1, fade: 1.4, kick: 0.34, snare: 0.32, gap: 0.15, bpm: 172, wide: 0.45, stay: 1.2, bold: 0.35 },
    metal: { hit: 1.2, fade: 1.3, kick: 0.38, snare: 0.36, gap: 0.15, bpm: 135, wide: 0.7, sweep: 0.9, bold: 0.35 },
    latin: { hit: 0.95, flow: 0.1, snare: 0.27, bpm: 100, wide: 0.45, sweep: 1.1, stay: 0.75 },
    reggae: { hit: 0.8, flow: 0.25, fade: 0.55, snare: 0.27, bpm: 76, wide: 0.4, sweep: 0.45, bold: 0.7, drops: 0.5 },
    lofi: { hit: 0.45, flow: 0.55, fade: 0.45, kick: 0.32, snare: 0.36, bpm: 80, wide: 0.35, turn: 2, stay: 0.75, sweep: 0.3, bold: 0.95, drops: 0 },
    acoustic: { hit: 0.45, flow: 0.6, fade: 0.5, kick: 0.34, snare: 0.38, bpm: 108, wide: 0.6, turn: 2, sweep: 0.4, bold: 0.9, drops: 0 },
    jazz: { hit: 0.4, flow: 0.55, fade: 0.6, kick: 0.32, snare: 0.34, bpm: 125, wide: 0.9, turn: 2, sweep: 0.5, bold: 0.9, drops: 0 },
    classical: { hit: 0.12, flow: 1, fade: 0.35, kick: 0.45, snare: 0.5, gap: 0.6, bpm: 100, wide: 1, turn: 4, stay: 1.25, sweep: 0.3, bold: 1.2, drops: 0 },
    cinema: { hit: 0.6, flow: 0.7, fade: 0.4, kick: 0.36, snare: 0.42, gap: 0.35, bpm: 110, wide: 0.9, turn: 2, sweep: 0.5, bold: 0.6 },
    ambient: { hit: 0.05, flow: 1, fade: 0.25, kick: 0.5, snare: 0.55, gap: 0.8, bpm: 90, wide: 1, turn: 4, stay: 1.5, sweep: 0.2, bold: 1.5, drops: 0 },
    // Without a genre: named after how the music sounds.
    gentle: { hit: 0.4, flow: 0.75, fade: 0.5, kick: 0.3, snare: 0.36, turn: 2, sweep: 0.45, bold: 0.9, drops: 0 },
    fast: { hit: 1, fade: 1.6, gap: 0.15, bpm: 173, wide: 0.35, turn: 2, stay: 1.5, sweep: 1.2, bold: 0.45 }
  };
  var WORDS = [
    ["lofi", /lo-?\s?fi|chill-?hop|trip-?\s?hop|down-?tempo|chill-?out|chill beats|lounge/],
    ["metal", /metal(?!l)|djent|grindcore|deathcore/],
    ["punk", /punk|post-hardcore|screamo|\bemo\b/],
    ["ambient", /ambient|new age|drone|meditat|relax|sleep|\bspa\b|nature sound/],
    ["cinema", /soundtrack|\bscore\b|\bost\b|cinema|filmi|film\b|movie|trailer|epic|musical|show tune|game/],
    ["dnb", /drum\s*(&|n|and|'n'?)\s*bass|\bd\s?(&|n)\s?b\b|\bdnb\b|jungle|liquid funk|neurofunk|breakcore/],
    ["bass", /dub-?step|brostep|riddim|\btrap\b(?! soul)|future bass|bass music|midtempo|glitch hop/],
    ["trance", /trance|goa\b/],
    ["techno", /techno|hard-?style|gabber|industrial(?! rock)|schranz|\bebm\b|hardcore/],
    ["latin", /latin|reggaeton|salsa|bachata|cumbia|samba|bossa|merengue|mariachi|ranchera|corrido|tango|flamenco|afro-?beats?|afro-?pop|amapiano|dancehall|soca|brazil|sertanejo|forro|funk carioca|baile funk/],
    ["house", /house|\bedm\b|\bdance\b|electro swing|uk garage|2-?step|big room|eurodance|rave|breakbeat|big beat/],
    ["synth", /synth|retrowave|outrun|vaporwave|chillwave|new wave|dark ?wave|cold ?wave|chiptune|8-?bit|electro\b|electroclash|\bidm\b|80s/],
    ["hiphop", /hip-?\s?hop|\brap\b|\bdrill\b|grime|boom bap|phonk|crunk/],
    ["reggae", /reggae|\bska\b|\bdub\b|roots|rocksteady/],
    ["funk", /funk|disco|boogie|motown/],
    ["rnb", /r\s?(&|n|and|'n'?)\s?b\b|rnb|\bsoul\b|gospel|trap soul|quiet storm/],
    ["acoustic", /acoustic|\bfolk|country|americana|bluegrass|singer|songwriter|celtic|unplugged|blues(?! rock)/],
    ["rock", /rock|grunge|shoegaze|\bindie\b(?! pop)|alternative|alt\b|garage|surf|psychedel|prog\b/],
    ["classical", /classical|klassi[ks]|clasica|classique|baroque|opera|orchestr|symphon|chamber|concerto|sonata|choral|choir|piano|string quartet|romantic era|renaissance/],
    ["jazz", /jazz|swing|big band|be-?bop|fusion|ragtime|blues/],
    ["pop", /pop|chanson|schlager|idol|\bhits\b|top 40/],
    ["house", /electronic|elektro|electronica|club/]
  ];
  function styleOf(genre) {
    const parts = String(genre || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/\s*[;,/|\\]\s*/).filter(Boolean);
    let best = "", rank = Infinity;
    parts.forEach((part, i) => {
      const at = WORDS.findIndex(([, like]) => like.test(part));
      const r = i + (at >= WORDS.length - 2 ? 10 : 0);
      if (at >= 0 && r < rank) [best, rank] = [WORDS[at][0], r];
    });
    return best;
  }
  var CALM = /calm|chill|relax|mellow|sad|peace|soft|dream|melanch|gentle|sleep|ruhig/;
  var LIVELY = /energ|party|aggress|happy|excit|upbeat|power|angry|hype|danc/;
  function tuningFor({ genre = "", mood = "", bpm = 0 } = {}, feel = "", { style = "auto", known = 0 } = {}) {
    const tagged = styleOf(genre);
    const name = style === "off" ? "" : style !== "auto" ? style : tagged || feel;
    const to = { ...PLAIN, ...STYLES[name] };
    let tag = Number(bpm) || 0;
    if (known > 0) {
      to.bpm = known;
      to.wide = 0.04;
    } else if (tag > 40 && tag < 260) {
      for (const x of [tag / 2, tag * 2]) if (x > 58 && x < 200 && Math.abs(Math.log2(x / to.bpm)) < Math.abs(Math.log2(tag / to.bpm)) - 0.3) tag = x;
      if (tag > 200) tag /= 2;
      to.bpm = tag;
      to.wide = 0.06;
    }
    const m = String(mood || "").toLowerCase();
    if (style !== "off" && CALM.test(m)) to.hit *= 0.7, to.sweep *= 0.7, to.flow = Math.min(1, to.flow + 0.2), to.bold += 0.2;
    else if (style !== "off" && LIVELY.test(m)) to.hit *= 1.12, to.sweep *= 1.15, to.bold -= 0.1;
    return { ...to, name, source: !name ? "" : style !== "auto" ? "chosen" : tagged ? "genre" : "ear" };
  }

  var WEIGHTS = [[0.59, -0.1, -0.31, -0.17, 0.11, 0.07, 0.12, 0.03, -0.39, -0.26, -0.04, -0.09, -0.27, -0.07, -0.03, -0.16, 0.58, 0.01, -0.07, -0.02, 0.14, -0.2, 0.19, 0.22, 0.03, 0.11, 0.18, 0.03, 0.03, 0.05, 0.11, -0.02, 0.07, 0.08, -0.15, -0.04, 0.07, -0.17, -0.04, -0.04, -0.04, -0.34, 0.31, 0.2, 0.11, -0.45, 0.7, -0.08, -0.21, -0.05, 0.11, -0.12, -0.18], [0.06, -0.2, -0.12, 0.08, -0.09, -0.12, 0.01, 0.04, 0.24, -0.07, 0.01, 0.13, -0, 0.14, 0.11, -0, -0.05, 0.02, 0.01, -0.25, 0.31, -0.43, 0.12, 0.18, 0.15, -0.26, -0.06, -0.2, -0.02, 0.18, 0.2, 0.05, -0.09, 0.27, -0.01, -0.1, 0.18, -0.03, -0.04, 0.03, 0.2, -0.17, 0.04, -0.46, 0.04, 0.34, 0.02, -0.74, -0.1, 0.47, 0.1, -0.03, 0.12], [-0.26, 0.19, 0.17, 0.14, -0.08, -0.07, -0.1, -0.01, 0.08, 0.12, 0.07, -0.08, 0.22, 0.02, -0.09, 0.1, -0.33, 0, 0.07, 0.05, -0.18, 0.55, -0.04, -0.27, -0.08, 0.12, 0.02, 0.11, -0.02, -0.44, -0.23, -0.06, -0.14, -0.35, 0.01, -0.01, -0.16, 0.43, 0.03, -0.07, 0.12, 0.2, -0.45, 0.31, 0.33, -0.01, -0.46, 0.67, 0.24, -0.29, -0.08, 0.15, -0.16], [-0.39, 0.12, 0.26, -0.05, 0.06, 0.12, -0.03, -0.06, 0.07, 0.2, -0.05, 0.04, 0.05, -0.08, 0.01, 0.06, -0.2, -0.03, -0.01, 0.22, -0.26, 0.09, -0.27, -0.13, -0.1, 0.03, -0.14, 0.06, 0.01, 0.21, -0.09, 0.03, 0.16, -0, 0.14, 0.15, -0.09, -0.23, 0.05, 0.07, -0.28, 0.31, 0.1, -0.04, -0.48, 0.12, -0.26, 0.15, 0.06, -0.13, -0.13, 0.01, 0.21]];

  var LENGTHS = [3, 4, 5, 6, 7];
  var WINDOW = 16;
  var log = (x) => Math.log(x + 1e-6);
  var plain = (r) => [...r.hits, ...Array.from(r.level, (x) => 0.5 * log(x / r.n)), 0.5 * log(r.loud / r.n)];
  var unit = (a) => {
    let s = 0;
    for (const x of a) s += x * x;
    s = Math.sqrt(s) || 1;
    return Float32Array.from(a, (x) => x / s);
  };
  var alike = (a, b) => {
    let s = 0;
    for (let i = 0; i < a.length; i++) s += a[i] * b[i];
    return s;
  };
  function clues(past) {
    const now = past[past.length - 1], n = past.length, dims = now.p.length, out = [];
    const mean = new Float32Array(dims), wide = new Float32Array(dims);
    for (const b of past) for (let i = 0; i < dims; i++) mean[i] += b.p[i] / n;
    for (const b of past) for (let i = 0; i < dims; i++) wide[i] += (b.p[i] - mean[i]) ** 2 / n;
    const z = (b, i) => Math.max(-3, Math.min(3, (b.p[i] - mean[i]) / (Math.sqrt(wide[i]) + (i < 16 ? 0.06 : 0.1))));
    const before = past[n - 2] || now;
    now.z = Float32Array.from({ length: dims }, (_, i) => z(now, i));
    for (let i = 0; i < dims; i++) out.push(now.z[i]);
    for (let i = 0; i < dims; i++) out.push(z(before, i));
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
  function echo(past, ago) {
    const now = past[past.length - 1], then = past[past.length - 1 - ago];
    if (!then?.z) return null;
    let s = 0, a = 0.5, b = 0.5;
    for (let i = 0; i < now.z.length; i++) {
      s += now.z[i] * then.z[i];
      a += now.z[i] ** 2;
      b += then.z[i] ** 2;
    }
    return 0.7 * (s / Math.sqrt(a * b)) + 0.3 * alike(now.notes, then.notes);
  }
  var hear = (r) => ({ p: plain(r), notes: unit(r.notes), bass: unit(r.bass) });
  var PLACES = { 3: [0, 2, 3], 4: [0, 2, 1, 3], 5: [0, 2, 4, 4, 3], 6: [0, 2, 3, 1, 2, 3], 7: [0, 2, 4, 4, 4, 4, 3] };
  var HOW = { trust: 0.7, echo: 1.8, change: 5e-4, lost: 1e-3, often: { 3: 0.12, 4: 0.76, 5: 0.03, 6: 0.05, 7: 0.04 }, hold: 1.5 };
  var Metre = class {
    constructor(weights = WEIGHTS) {
      this.weights = weights;
      this.fixed = 0;
      this.clear();
    }
    /** Another song: nothing is known. */
    clear() {
      this.length = this.fixed || 4;
      this.one = 0;
      this.sure = 0;
      this.beats = 0;
      this.next = null;
      this.past = [];
      this.odds = Object.fromEntries(LENGTHS.map((m) => [m, new Float64Array(m).fill(HOW.often[m] / m)]));
    }
    /** The place in the song isn't certain anymore, but the length of its bars likely stays. */
    slip() {
      this.next = null;
      this.past = [];
      this.beats = Math.min(this.beats, 4);
      for (const m of LENGTHS) this.odds[m].fill(this.odds[m].reduce((a, b) => a + b, 0) / m);
    }
    /** Say how long bars are. 0 to find out. */
    fix(length) {
      if (length !== this.fixed) {
        this.fixed = length;
        this.clear();
      }
    }
    add(beat, sounds) {
      const { past, odds } = this;
      if (past.length && beat !== this.last + 1) this.slip();
      this.last = beat;
      this.past.push(hear(sounds));
      if (this.past.length > WINDOW) this.past.shift();
      this.beats++;
      let ends = 0, all = 0;
      for (const m of LENGTHS) ends += odds[m][m - 1];
      for (const m of LENGTHS) {
        const o = odds[m], end = o[m - 1];
        for (let i = m - 1; i > 0; i--) o[i] = o[i - 1];
        o[0] = end * (1 - HOW.change) + ends * HOW.change * HOW.often[m];
        for (let i = 0; i < m; i++) o[i] = o[i] * (1 - HOW.lost) + HOW.lost * HOW.often[m] / m;
      }
      const x = clues(this.past);
      if (this.past.length >= 5) {
        const say = this.weights.map((w) => {
          let s = w[x.length];
          for (let i = 0; i < x.length; i++) s += w[i] * x[i];
          return s;
        });
        const top = Math.max(...say), p = say.map((s) => Math.exp(s - top)), sum = p.reduce((a, b) => a + b, 0);
        const fits = p.map((q) => Math.log(Math.max(0.02, 4 * q / sum)));
        fits.push(Math.log(Math.max(0.02, 4 * (sum - p[0]) / 3 / sum)));
        const echoes = LENGTHS.map((m) => echo(this.past, m)), known = echoes.filter((e) => e !== null), mean = known.reduce((a, b) => a + b, 0) / (known.length || 1);
        LENGTHS.forEach((m, k) => {
          const again = known.length === LENGTHS.length ? HOW.echo * (echoes[k] - mean) : 0;
          for (let i = 0; i < m; i++) odds[m][i] *= Math.exp(HOW.trust * fits[PLACES[m][i]] + again);
        });
      }
      for (const m of LENGTHS) {
        if (this.fixed && m !== this.fixed) odds[m].fill(0);
        for (const o of odds[m]) all += o;
      }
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
      const place = ((beat - this.one) % this.length + this.length) % this.length, now = this.odds[this.length][place];
      this.sure = now;
      if (best.m === this.length && best.i === place) return;
      const comes = (best.i + 1) % best.m === 0;
      if (this.beats > 6 && comes && best.odds > now * HOW.hold) this.next = { length: best.m, one: beat + 1, sure: best.odds };
    }
  };

  var STEPS = 100;
  var KEEP = 512;
  var clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
  var QUIET = 3e-5;
  var db = (x) => x > 1e-10 ? 20 * Math.log10(x) : -200;
  var DT = 1 / STEPS;
  var FLOOR = { low: 0.15, body: 0.05, mid: 0.04, high: 0.01 };
  var FADE = { low: Math.exp(-DT * 9), body: Math.exp(-DT * 13), mid: Math.exp(-DT * 13), high: Math.exp(-DT * 25) };
  var ease = (rate) => 1 - Math.exp(-rate * DT);
  var Listener = class {
    constructor(rate, { style = "auto" } = {}) {
      if (!(rate > 0)) throw new RangeError("The sample rate must be above 0");
      this.rate = rate;
      this.chosen = style;
      this.track = {};
      this.known = 0;
      this.fft = new FFT(sizeFor(rate, 0.022));
      this.mags = new Float32Array(this.fft.size / 2);
      this.tones = new FFT(sizeFor(rate, 0.093));
      this.toneMags = new Float32Array(this.tones.size / 2);
      this.view = new FFT(sizeFor(rate, 0.093), "blackman");
      this.viewMags = new Float32Array(this.view.size / 2);
      this.length = 2 ** Math.ceil(Math.log2(rate * 1.5 + this.view.size));
      this.left = new Float32Array(this.length);
      this.right = new Float32Array(this.length);
      this.pushed = 0;
      const bin = (hz) => Math.min(this.fft.size / 2 - 1, Math.max(1, Math.round(hz * this.fft.size / rate)));
      const band = (a, b) => [bin(a), Math.max(bin(a) + 1, bin(b))];
      this.bands = { body: band(170, 450), mid: band(1500, 6500), high: band(8e3, 15e3) };
      this.lowpass = 1 - Math.exp(-2 * Math.PI * 130 / rate);
      this.pitches = Int8Array.from({ length: this.toneMags.length }, (_, i) => {
        const hz = i * rate / this.tones.size;
        return hz < 180 || hz > 2200 ? -1 : ((Math.round(12 * Math.log2(hz / 440)) + 9) % 12 + 12) % 12;
      });
      this.tempo = new Tempo(STEPS);
      this.metre = new Metre();
      this.bass = [38, 200].map((hz) => Math.round(hz * this.tones.size / rate));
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
      this.lp = [0, 0];
      this.lows = [0, 0];
      this.lowSum = 0;
      this.quietUntil = this.step + 5;
      this.snares = [];
      this.usual = 0;
      this.maybe = null;
      this.lastHit = { kick: -9, snare: -9, hat: -9 };
      this.chroma = new Float32Array(12);
      this.metre.clear();
      this.open();
      this.locked = false;
      this.topAmp = QUIET;
      this.topLow = QUIET / 10;
      this.amp = 0;
      this.lowHold = 0;
      this.highFast = 0;
      this.highSlow = 0;
      this.silent = 9;
      this.away = 0;
      this.rest = 0;
      this.restAt = -9;
      this.heard = 0;
      this.kicks = 0;
      this.density = 0;
      this.energy = 0;
      this.swell = 0;
      this.build = 0;
      this.rising = 0;
      this.width = 0;
      this.balance = 0;
      this.dropAt = -99;
      this.dropBeat = -99;
      this.section = "silent";
      this.sectionAt = this.time ?? 0;
      this.wanted = null;
      this.feel = "";
      this.retune();
    }
    /** Everything measured so far, in seconds. */
    get time() {
      return this.step / STEPS;
    }
    /** Say what plays. A different track starts afresh; more tags for the same one only change what to expect. */
    setTrack(track = {}, { known = 0, fresh = false } = {}) {
      this.track = track;
      this.known = known;
      if (fresh) this.clear();
      else this.retune();
    }
    /** Call after a seek. */
    jump() {
      this.tempo.jump();
      this.metre.slip();
      this.snares = [];
      this.away = this.rest = 0;
    }
    setStyle(style) {
      this.chosen = style;
      this.retune();
    }
    retune() {
      this.tune = tuningFor(this.track, this.feel, { style: this.chosen, known: this.known });
    }
    /** Takes the next samples. One channel is taken as both. */
    push(left, right = left) {
      const mask = this.length - 1;
      for (let i = 0; i < left.length; i++) {
        this.left[this.pushed & mask] = left[i] || 0;
        this.right[this.pushed & mask] = right[i] || 0;
        const both = ((left[i] || 0) + (right[i] || 0)) / 2;
        this.lp[0] += (both - this.lp[0]) * this.lowpass;
        this.lp[1] += (this.lp[0] - this.lp[1]) * this.lowpass;
        this.lowSum += this.lp[1] * this.lp[1];
        this.pushed++;
        if (this.pushed >= Math.round((this.step + 1) * this.rate / STEPS)) this.advance();
      }
    }
    advance() {
      this.step++;
      this.decide(this.measure());
    }
    /** What this step sounds like. Everything after this works from these few numbers. */
    measure() {
      const { fft, left, right, mags } = this, mask = this.length - 1, from = this.pushed - fft.size;
      fft.magnitudes((i) => from + i < 0 ? 0 : (left[from + i & mask] + right[from + i & mask]) / 2, mags);
      const span = Math.round(this.rate / 50);
      let ll = 0, rr = 0, lr = 0;
      for (let i = Math.max(0, this.pushed - span); i < this.pushed; i++) {
        const l = left[i & mask], r = right[i & mask];
        ll += l * l;
        rr += r * r;
        lr += l * r;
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
      this.silent = amp > clamp(this.topAmp * 4e-3, 2e-5, 1e-3) ? 0 : this.silent + DT;
      const both = ll + rr;
      if (both > 1e-9) {
        this.width += (clamp(1 - 2 * lr / both) - this.width) * ease(4);
        this.balance += ((rr - ll) / both - this.balance) * ease(4);
      }
      for (const name in this.flux) {
        const f = this.flux[name];
        f.top = Math.max(power[name], this.topAmp * FLOOR[name], f.top * Math.exp(-DT / 10));
        const x = power[name] / f.top;
        f.older = f.before;
        f.before = f.now;
        f.now = this.silent ? 0 : Math.max(0, x - f.held[2]);
        f.held = [Math.max(x, f.held[0] * FADE[name]), f.held[0], f.held[1]];
        f.about += (f.now - f.about) * ease(5);
      }
      const { low, mid, high } = this.flux;
      this.tempo.add(low.now + 0.5 * mid.now + 0.2 * high.now);
      this.follow(amp, power);
      if (notes) for (let i = 0; i < 12; i++) {
        this.chroma[i] += (notes[i] - this.chroma[i]) * ease(60);
      }
      this.hits();
      if (!this.silent && this.step % (this.tempo.grid ? 40 : 20) === 0) this.tempo.look(...this.expected());
      if (this.silent > 2 && this.tempo.grid) this.tempo.reset();
      this.count();
      this.gather(amp, power, notes);
      this.sections();
      this.history[this.step % KEEP] = this.state();
    }
    // Hits are found one step late, once it's clear that they peaked.
    hits() {
      const { flux: f, tune: t } = this, at = this.time - DT * 2;
      if (this.silent || this.step < this.quietUntil) {
        this.maybe = null;
        return;
      }
      const peak = (x) => x.before >= x.now && x.before > x.older ? x.before : 0;
      const say = (kind, strength, at2) => {
        this.lastHit[kind] = at2;
        this.density += 1;
        this.events.push({ t: at2, kind, strength: clamp(strength) });
      };
      const low = peak(f.low), mid = peak(f.mid), high = peak(f.high);
      this.usual *= Math.exp(-DT / 12);
      if (low > Math.max(t.kick, f.low.about * 1.5, this.usual * 0.55) && at - this.lastHit.kick > t.gap) {
        this.usual = Math.max(this.usual, low);
        say("kick", low, at);
        this.kicks++;
        this.maybeDrop(at, low);
      }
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
        this.maybe = null;
      } else if (--m.steps < 0) {
        if (m.hat) say("hat", m.hat, m.at);
        this.maybe = null;
      }
    }
    // The beat came back after a while without bass.
    maybeDrop(at, strength) {
      const away = Math.max(this.away, at - this.restAt < 0.5 ? this.rest : 0);
      const enough = this.tempo.grid ? Math.max(2, this.tempo.grid.period / STEPS * 4) : 2.5;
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
      this.rising += (clamp(0.35 + (this.highFast - this.highSlow) / 6 + (this.density / 2 - 3) / 12) - this.rising) * ease(2);
      const waiting = this.heard > 5 && this.tune.drops > 0.5 && this.silent < 1 ? clamp((this.away - 1) / 5) * clamp(this.rising * 2) : 0;
      this.build += (waiting - this.build) * ease(waiting > this.build ? 3 : 14);
      if (this.heard > 12 && this.step % STEPS === 0) {
        const rate = this.kicks / this.heard, bpm = this.bpm;
        const feel = rate < (this.feel === "gentle" ? 0.7 : 0.45) ? "gentle" : bpm > (this.feel === "fast" ? 150 : 158) ? "fast" : "";
        if (feel !== this.feel) {
          this.feel = feel;
          this.retune();
        }
      }
    }
    pitch() {
      const next = new Float32Array(12), { toneMags: mags, tones } = this, mask = this.length - 1, from = this.pushed - tones.size;
      tones.magnitudes((i) => from + i < 0 ? 0 : this.left[from + i & mask] + this.right[from + i & mask], mags);
      let all = 0;
      for (let i = 0; i < mags.length; i++) if (this.pitches[i] >= 0) {
        next[this.pitches[i]] += mags[i] ** 2;
        all += mags[i] ** 2;
      }
      return next.map((x) => all > 1e-12 ? Math.sqrt(x / all) : 0);
    }
    // Where to look for the tempo. Snares usually land on every other beat, which settles half or double when no tag does.
    expected() {
      const { bpm, wide, name, source } = this.tune;
      if (wide < 0.1 || name && source !== "ear" || this.snares.length < 5) return [bpm, wide];
      const gaps = this.snares.slice(1).map((t, i) => t - this.snares[i]), mid = [...gaps].sort((a, b) => a - b)[gaps.length >> 1];
      const steady = gaps.filter((g) => Math.abs(g / mid - 1) < 0.08).length / gaps.length;
      return steady > 0.7 && this.time - this.snares.at(-1) < 6 && 120 / mid > 62 && 120 / mid < 190 ? [120 / mid, 0.4] : [bpm, wide];
    }
    get bpm() {
      return this.tempo.grid ? 60 * STEPS / this.tempo.grid.period : 0;
    }
    // Counts beats. The position glides towards what was measured and never goes back, so no beat comes twice.
    count() {
      const grid = this.tempo.grid;
      if (grid) {
        const off = (this.step - 1 - grid.start) / grid.period + 0.01 * STEPS / grid.period - this.pos;
        const wrong = off - Math.round(off);
        if (!this.locked) {
          this.pos += off - Math.floor(off);
          this.metre.slip();
        } else this.pos += Math.max(0.2 / grid.period, 1 / grid.period + wrong * ease(4));
      } else if (!this.silent) this.pos += clamp(this.tune.bpm, 60, 100) / 60 / STEPS;
      this.locked = !!grid;
    }
    // Everything that sounds during a beat, for finding the bars. Starts a little early: hits are rarely exactly on time.
    open() {
      this.now = { hits: new Float32Array(16), level: new Float32Array(4), loud: 0, notes: new Float32Array(12), bass: new Float32Array(16), n: 0, tones: 0 };
    }
    gather(amp, power, notes) {
      this.metre.settle(Math.floor(this.pos));
      const early = this.pos + 0.12, beat = Math.floor(early), now = this.now, slot = Math.floor((early - beat) * 4);
      if (beat !== this.gathering) {
        if (this.locked && now.n > 10) {
          if (this.tempo.weigh(now.hits)) this.metre.slip();
          else this.metre.add(this.gathering, now, this.time);
        }
        this.gathering = beat;
        this.open();
        return this.gather(amp, power, notes);
      }
      let k = 0;
      for (const name in this.flux) {
        now.hits[slot * 4 + k] = Math.max(now.hits[slot * 4 + k], this.flux[name].now);
        now.level[k++] += power[name];
      }
      now.loud += amp;
      now.n++;
      if (!notes) return;
      for (let i = 0; i < 12; i++) now.notes[i] += notes[i];
      for (let i = this.bass[0]; i < this.bass[1] && i < this.bass[0] + 16; i++) now.bass[i - this.bass[0]] += this.toneMags[i];
      now.tones++;
    }
    sections() {
      const since = this.time - this.dropAt, beats = this.pos - this.dropBeat;
      let now;
      if (this.silent > 0.6) now = "silent";
      else if (since < 30 && beats < 16 && this.away < 1.5) now = "drop";
      else if (this.build > 0.45) now = "build";
      else if (this.away > 2) now = this.heard > 5 ? "breakdown" : "calm";
      else now = this.energy > (this.section === "groove" ? 0.36 : 0.44) && this.density / 2 > 0.8 ? "groove" : "calm";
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
      return {
        t: this.time,
        pos: this.pos,
        bpm: this.bpm,
        sure: this.tempo.grid ? this.tempo.sure : 0,
        pace: this.bpm || clamp(this.tune.bpm, 60, 100),
        one: this.metre.one,
        metre: this.metre.length,
        barSure: this.metre.sure,
        energy: this.energy,
        swell: this.swell,
        build: this.build,
        section: this.section,
        sectionAt: this.sectionAt,
        width: this.width,
        balance: this.balance,
        chroma: Float32Array.from(this.chroma),
        style: this.tune
      };
    }
    /** How things stood at a time, up to about 5 seconds ago. A moment ahead of the sound, beats carry on. */
    read(time = this.time) {
      const step = Math.max(1, this.step - KEEP + 1, Math.min(this.step, Math.floor(time * STEPS + 1e-6)));
      const s = this.history[step % KEEP];
      if (!s) return this.state();
      const ahead = this.silent ? 0 : clamp(time - s.t, 0, 0.1);
      return { ...s, t: s.t + ahead, pos: s.pos + ahead * s.pace / 60 };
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
        left[i] = this.left[end - size + i & mask];
        right[i] = this.right[end - size + i & mask];
      }
      this.view.magnitudes((i) => (left[i] + right[i]) / 2, this.viewMags);
      return { left, right, freq: Float32Array.from(this.viewMags, db) };
    }
  };
  return __toCommonJS(listener_entry_exports);
})();
const { Listener } = Ears; // its own names stay inside

// ---- From frames to one unbroken sound ----
// Each frame brings the last few thousand samples, most of them seen before. Finding where the old ones end gives
// every sample exactly once, so slow drawing doesn't make it miss or misplace anything.
let ear = null, seen = null, trackNow = null, placeNow = 0, missed = 0, joined = 0, still = 0;
let mem = null, trail = [], news = [];
function overlap(old, now, expected) {
  const n = now.length, check = Math.min(256, n >> 2), most = n - check;
  const fits = (s) => { for (let i = 1; i <= check; i++) if (Math.abs(old[n - i] - now[n - s - i]) > 1e-6) return false; return true; };
  for (let d = 0; d <= n; d++) {
    if (expected - d >= 0 && expected - d <= most && fits(expected - d)) return expected - d;
    if (d && expected + d <= most && fits(expected + d)) return expected + d;
  }
  return -1;
}
function hear(v) {
  const track = v.track || {}, id = [track.title, track.artist, track.album].join("\n");
  if (!ear || ear.rate !== v.rate) { ear = new Listener(v.rate || 44100, { style: GENRE }); seen = trackNow = null; missed = joined = 0; mem = fresh(); trail = []; }
  if (ear.chosen !== GENRE) ear.setStyle(GENRE);
  ear.metre.fix(+BAR || 0);
  const tags = [id, track.genre, track.mood, track.bpm].join("\n");
  if (tags !== trackNow) {
    const other = trackNow === null || !trackNow.startsWith(id + "\n");
    ear.setTrack({ genre: track.genre, mood: track.mood, bpm: track.bpm }, { fresh: other });
    if (other) { missed = joined = 0; mem = fresh(); placeNow = track.position || 0; if (track.title) news.push([v.t, "track: " + track.title]); }
    trackNow = tags;
  }
  const at = track.position || 0;
  if (Math.abs(at - placeNow) > 1.5) { ear.jump(); news.push([v.t, "skipped to another place"]); }
  placeNow = at;

  const raw = v.raw.mono, expected = Math.round(Math.min(v.dt, 0.5) * ear.rate);
  still = v.playing && !raw.some((x) => x !== 0) ? still + v.dt : 0;
  if (!v.playing || !raw.length) { ear.push(new Float32Array(expected)); seen = null; }
  else {
    let count = Math.min(raw.length, expected);
    if (seen && seen.length === raw.length) {
      const s = overlap(seen, raw, count);
      if (s >= 0) { count = s; joined++; }
      else { missed++; if (expected > raw.length) ear.push(new Float32Array(expected - raw.length)); } // too slow: a hole
    }
    ear.push(raw.subarray(raw.length - count));
    seen = Float32Array.from(raw);
  }
  return understand(v, ear.read(), ear.take());
}

// ---- What it knows, as simple as possible to use ----
function fresh() { return { pos: null, beats: 0, bars: 0, hits: {} }; }
// m.kick, m.snare, m.hat, m.drop: hit (how hard, only in the frame it happens), pulse (jumps, then falls), count, since
// m.beat: on, phase, pulse, count, bpm (0 if unknown), period, next, sure     m.bar: on, phase, beat (0 is the 1), length (3 to 7 beats), count, sure
// m.energy, m.swell, m.build: 0 to 1     m.section: silent, calm, groove, breakdown, build or drop     m.since: seconds in it
// m.style: name, source, and hit, flow, fade, turn, stay, sweep, bold: how a show should behave     m.notes: C to B
// m.every(8): true once every 8 beats     m.random(n): chance, always the same for the same n and track
function understand(v, s, events) {
  const m = { energy: s.energy, swell: s.swell, build: s.build, section: s.section, since: s.t - s.sectionAt, style: s.style, notes: s.chroma, events };
  for (const kind of ["kick", "snare", "hat", "drop"]) {
    const h = (mem.hits[kind] ??= { pulse: 0, count: 0, at: -Infinity });
    let hit = 0;
    h.pulse *= Math.exp(-v.dt * (kind === "drop" ? 1.5 : 7));
    for (const e of events) if (e.kind === kind) { hit = Math.max(hit, e.strength); h.count++; h.at = v.t; }
    h.pulse = Math.max(h.pulse, hit);
    m[kind] = { hit, pulse: h.pulse, count: h.count, since: v.t - h.at };
  }
  const before = mem.pos ?? s.pos, pos = (mem.pos = Math.max(before, s.pos)), beat = Math.floor(pos), phase = pos - beat;
  const on = v.playing && beat > Math.floor(before), long = s.metre, number = (((beat - s.one) % long) + long) % long, period = 60 / s.pace;
  if (on) mem.beats++;
  if (on && !number) mem.bars++;
  m.beat = { on, phase, count: mem.beats, bpm: s.bpm, period, next: (1 - phase) * period, sure: s.sure, pulse: v.playing ? Math.exp(-phase * period * 6) : 0 };
  m.bar = { on: on && !number, phase: (number + phase) / long, beat: number, length: long, count: mem.bars, sure: s.barSure };
  m.every = (beats) => v.playing && Math.floor(pos / beats) > Math.floor(before / beats);
  let seed = 7;
  for (const c of trackNow.split("\n")[0]) seed = (seed * 31 + c.charCodeAt(0)) % 99991;
  m.random = (n) => { const x = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453; return x - Math.floor(x); };
  return m;
}

// ---- The show goes here ----
function show(v, m) {
}

// ---- The debug view ----
function debug(v, m, g) {
  const now = v.t, clamp = (x) => Math.max(0, Math.min(1, x));
  const tint = { kick: v.accent, snare: v.ink, hat: v.muted };
  const sectionTint = { silent: v.rule, calm: v.mix(0.35, v.rule, v.muted), groove: v.muted, breakdown: v.mix(0.35, v.paper, v.accent), build: v.mix(0.65, v.paper, v.accent), drop: v.accent };
  for (const e of m.events) if (e.kind === "section") news.push([now, "section: " + e.name]); else if (e.kind === "drop") news.push([now, "DROP"]);
  while (news.length > 30) news.shift();
  trail.push({ t: now, dt: v.dt, kick: m.kick.hit, snare: m.snare.hit, hat: m.hat.hit, beat: m.beat.on, bar: m.bar.on, energy: m.energy, build: m.build, section: m.section, drop: m.drop.hit });
  while (now - trail[0].t > HISTORY) trail.shift();
  const recent = trail.filter((p) => now - p.t < 1), fps = recent.length / Math.max(0.001, recent.reduce((s, p) => s + p.dt, 0));

  const text = (s, x, y, color = v.ink, align = "left") => { g.fillStyle = color; g.textAlign = align; g.fillText(s, x, y); };
  const row = (name, value, color) => [15, (w) => {
    text(name, 0, 11, v.muted);
    let s = String(value);
    while (s.length > 2 && g.measureText(s).width > w - 72) s = s.slice(0, -2) + "…";
    text(s, 72, 11, color);
  }];
  const meter = (name, x, color = v.accent, mark) => [15, (w) => {
    text(name, 0, 11, v.muted);
    g.fillStyle = v.rule; g.fillRect(72, 4, w - 108, 7);
    g.fillStyle = color; g.fillRect(72, 4, (w - 108) * clamp(x), 7);
    if (mark !== undefined) { g.fillStyle = v.ink; g.fillRect(72 + (w - 108) * clamp(mark), 2, 1.5, 11); }
    text(x.toFixed(2), w, 11, v.ink, "right");
  }];
  const across = (w, t) => w * (1 - (now - t) / HISTORY);
  const lane = (kind) => [24, (w) => {
    g.fillStyle = v.rule; g.fillRect(72, 21, w - 72, 1);
    g.fillStyle = tint[kind];
    for (const p of trail) if (p[kind]) g.fillRect(70 + across(w - 72, p.t), 21 - 18 * p[kind], 2, 18 * p[kind]);
    text(kind, 0, 19, v.muted);
    text(m[kind].count, 64, 19, v.ink, "right");
  }];
  const line = (w, h, key, color) => { g.strokeStyle = color; g.lineWidth = 1.5; g.beginPath(); for (const p of trail) g.lineTo(across(w, p.t), h - 1 - (h - 2) * clamp(p[key])); g.stroke(); };
  const name = m.style.name || "balanced", source = { genre: "from the genre", ear: "by ear", chosen: "set by you" }[m.style.source];
  const cards = [
    ["Sound", [
      [38, (w) => { g.strokeStyle = v.ink; g.lineWidth = 1; g.beginPath(); const n = Math.min(1024, v.wave.length); for (let i = 0; i < n; i += 2) g.lineTo((i / n) * w, 19 - v.wave[i] * 18); g.stroke(); }],
      [38, (w) => { const b = v.bars(40); g.fillStyle = v.muted; b.forEach((x, i) => g.fillRect((i * w) / 40, 36 - x * 34, w / 40 - 1.5, x * 34)); }],
      row("drawing", `${fps.toFixed(0)} frames/s`),
      row("listening", still > 2 ? "silence: is the player muted?" : missed > joined ? "to a preview, not a song" : `${missed} gaps`, still > 2 || (missed > 5 && missed <= joined) ? v.danger : v.ink),
    ]],
    ["Drums", [lane("kick"), lane("snare"), lane("hat")]],
    ["Beat", [
      [40, (w) => {
        for (let i = 0, n = m.bar.length; i < n; i++) {
          const lit = i === m.bar.beat ? 0.25 + 0.75 * m.beat.pulse : 0;
          g.fillStyle = v.mix(m.beat.bpm ? lit : lit * 0.4, v.rule, i ? v.ink : v.accent);
          g.fillRect((i * w) / n, 0, w / n - 4, 32);
          text(i + 1, (i * w) / n + 6, 13, v.paper);
        }
      }],
      row("tempo", m.beat.bpm ? `${m.beat.bpm.toFixed(1)} BPM` : "not found yet, walking pace"),
      meter("certainty", m.beat.sure), meter("bar", m.bar.sure),
      row("counted", `${m.beat.count} beats, ${m.bar.count} bars`),
    ]],
    ["Song", [
      [22, (w) => {
        for (let i = 0, from = 0; i < trail.length; i++) if (trail[i + 1]?.section !== trail[i].section) { // one piece per section
          const x = across(w, trail[from].t), end = trail[i + 1] ? across(w, trail[i + 1].t) : w;
          g.fillStyle = sectionTint[trail[i].section]; g.fillRect(x, 0, end - x, 16);
          from = i + 1;
        }
        g.fillStyle = v.danger;
        for (const p of trail) if (p.drop) g.fillRect(across(w, p.t) - 1, 0, 3, 20);
      }],
      row("section", `${m.section}, ${m.since.toFixed(0)}s`, m.section === "drop" ? v.accent : v.ink),
      [34, (w) => { g.fillStyle = v.rule; g.fillRect(0, 30, w, 1); line(w, 30, "energy", v.ink); line(w, 30, "build", v.accent); }],
      meter("energy", m.energy, v.ink, m.style.bold), meter("build-up", m.build), meter("swell", m.swell, v.muted),
      row("drops", m.drop.count ? `${m.drop.count}, last ${m.drop.since.toFixed(0)}s ago` : "none yet"),
    ]],
    ["Track", [
      row("title", v.track.title || "unknown"), row("genre", v.track.genre || "none given"),
      row("style", source ? `${name}, ${source}` : name, v.accent),
      row("expects", `around ${m.style.bpm.toFixed(0)} BPM`),
    ]],
    ["Notes", [[44, (w) => {
      ["C", "", "D", "", "E", "F", "", "G", "", "A", "", "B"].forEach((n, i) => {
        const x = clamp(m.notes[i]);
        g.fillStyle = n ? v.ink : v.muted; g.fillRect((i * w) / 12, 30 - 28 * x, w / 12 - 3, 28 * x + 1);
        text(n, (i * w) / 12 + 2, 42, v.muted);
      });
    }]]],
    ["Log", news.slice(-6).reverse().map(([t, s]) => row(`${(now - t).toFixed(0)}s ago`, s))],
  ];

  // Cards fill columns from the left, and shrink together until they fit.
  const high = ([, rows]) => 24 + rows.reduce((s, [h]) => s + h, 0) + 10;
  let scale = 1, places;
  for (; scale > 0.3; scale -= 0.04) {
    const w = v.w / scale - 12, h = v.h / scale - 12, columns = Math.max(1, Math.floor(w / 220)), wide = Math.min(340, w / columns);
    let x = 0, y = 0;
    places = [];
    for (const card of cards) {
      if (y && y + high(card) > h) { x++; y = 0; }
      places.push([12 + x * wide, 12 + y, wide - 12]);
      y += high(card);
    }
    if (x < columns && y <= h) break;
  }
  g.scale(scale, scale);
  g.font = "11px system-ui, sans-serif";
  cards.forEach(([title, rows], i) => {
    const [x, y, w] = places[i];
    if (v.card) { g.fillStyle = v.card; g.fillRect(x - 7, y - 6, w + 9, high(cards[i]) - 3); }
    g.save();
    g.translate(x, y);
    g.font = "600 12px system-ui, sans-serif";
    text(title, 0, 12);
    g.font = "11px system-ui, sans-serif";
    g.translate(0, 22);
    for (const [h, paint] of rows) { paint(w); g.translate(0, h); }
    g.restore();
  });
}

// draw runs for every frame.
function draw(v) {
  v.clear();
  const m = hear(v);
  show(v, m);
  if (DEBUG) debug(v, m, v.g);
}
