// CATWALK: a catwalk hovering over a void, with rows of neon lights that spin and close in on the beat.
// A director follows the song: it changes the scene, the floor, the ground, the camera and how far each layer is
// turned from the next.

// --- Show (open) ---
const SCENE = "auto"; // Shapes: auto = Change with the music, square = Squares, chevron = Chevrons, bracket = Brackets, star = Stars, triangle = Triangles, ring = Broken rings, iris = Aperture, arc = Arcs, bar = Bars
const CAMERA = "auto"; // Camera: auto = Change with the music, inside = Inside: changing, outside = Outside: changing, centre = Inside: centre, low = Inside: low, high = Inside: high, left = Inside: tilted left, right = Inside: tilted right, side = Inside: near the edge, outleft = Outside: left, outright = Outside: right, above = Outside: above, below = Outside: below
const FLOOR = "auto"; // Catwalk floor: auto = Change with the music, mirror = Mirror, water = Water, glass = Glass, solid = Solid
const GROUND = "auto"; // Below the catwalk: auto = Change with the music, haze = Haze, sea = Water, empty = Nothing
const STAGE = "still"; // Stage: still = Stands still while the camera moves, moving = Glides towards you
const MIX = true; // Random mix of light tracks, sticks and monolith | Shows any combination of the three, sometimes none, and changes it along with the shapes. Off shows all of them. What you turn off yourself stays off.
const MONOLITH = true; // Monolith at the end of the catwalk | A small black block. Its lines show the sound, low notes at the bottom.
const STICKS = 5; // Most light sticks at once, 0 to 10 | They dive in under the catwalk and stick in the ground. A drop brings them all, calm parts have about half.
const DROPRATE = 1; // Sticks dropping per bar, 0 to 4.5 | The oldest sinks away to make room. 0.5 is one every two bars, 0 is only on a drop in the music.
const STAY = 32; // Beats until the shapes change, 8 to 128 | 32 beats are 8 bars, about 15 seconds in dance music. A new part of the song or a drop can change them sooner. Whatever you pick above stays.
// --- Colours (open) ---
const COLOURS = "cover"; // Colours: cover = Album cover, shuffle = New pair with every song, theme = Player's colour, own = Choose | Songs without a cover get a pair.
const FIRST = "#ff3b6b"; // First colour, if COLOURS is own
const SECOND = "#38c6ff"; // Second colour, if COLOURS is own
const SWAP = true; // Swap the two colours on a drop
// --- Movement (folded) ---
const TRAVEL = 1; // Movement speed (times normal), 0 to 2.5 | Of the camera, or of the stage if that moves. 0 stands still, 2 is twice as fast. The music varies it from there.
const SPIN = 1; // Spin speed (times normal), 0 to 2.5 | Normal is 11 to 30 degrees per beat, depending on the shape. 0 stands still, 2 is twice as fast. Brackets only turn now and then.
const WAY = "auto"; // Spin direction: auto = Change with the music, left = Always anticlockwise, right = Always clockwise
const VARY = 1; // Speed changes with the music (times normal), 0 to 2.5 | At 1 shapes spin roughly 6 times as fast on a drop as in a calm part, at 0.5 about 2.5 times. 0 keeps the speed steady.
const CLOSE = 100; // Close in on the beat (%), 0 to 150 | How far the shapes close on the strongest beats. 100 is all the way, 150 is all the way on weaker beats too, 0 stays open.
const TWIST = "auto"; // Turn between layers: auto = Follow the music, line = In line, spiral = Spiral, quarter = Quarter turns, opposite = Opposite, own = Choose
const TWISTBY = 30; // Turn between layers (degrees), 0 to 180, if TWIST is own | 0 is in line, 180 is opposite.
const WAVES = 1; // Waviness (times normal), 0 to 2.5 | How much the water ripples, the camera sways and beats run down the row. 0 is still.
// --- Shapes (folded) ---
const ROW = 14; // Shapes in the row, 7 to 22 | The row is always as long, so more shapes are closer together. More than 14 needs a faster computer.
const THICK = 1; // Line thickness (times normal), 0.4 to 2.5
const BLOCKS = "both"; // Dark blocks: both = Behind the lights and around them, lights = Only behind the lights, hall = Only around them, none = None
const OPENING = 120; // Chevron angle (degrees), 60 to 170, if SCENE is auto or chevron | 60 is sharp, 170 is almost flat.
const FLEX = 20; // Chevron bend on the beat (degrees), 0 to 45, if SCENE is auto or chevron | How much smaller the angle gets on a strong beat. 0 is stiff.
const ARC = 120; // Arc angle (degrees), 60 to 300, if SCENE is auto or arc | How much of the circle there is. 120 is a third, 180 is half.
const ARCGROW = 40; // Arc growth on the beat (degrees), 0 to 90, if SCENE is auto or arc | How much more of the circle there is on a strong beat. 0 keeps it the same.
const POINTS = 1.7; // Star point length (times the inside), 1.4 to 2, if SCENE is auto or star | How far the points reach, compared with the notches between them. They push out further on the beat.
// --- Light (folded) ---
const GLOW = 1; // Glow (times normal), 0 to 2.5 | 0 is bare lines, 2 is twice as much.
const BEAMS = "auto"; // Light tracks: auto = Follow the music, lasers = Only lasers, soft = Only a soft glow, off = Off | Along the catwalk, high up on both sides. Following the music means lasers when it's loud and a soft glow when it's calm.
const BEAMPOWER = 1; // Light track brightness (times normal), 0 to 2.5, if BEAMS is auto or lasers or soft
const MIRROR = 80; // Reflections (%), 0 to 100 | How much light the catwalk and the water reflect at a flat angle. 100 is a perfect mirror.
const HAZE = 1; // Haze below (times normal), 0 to 2.5, if GROUND is auto or haze or sea | 0 is clear.
const FLASH = 1; // Flash on a drop (times normal), 0 to 2 | 0 is none. Turn it down if flashing lights bother you.
// --- Listening (folded) ---
const GENRE = "auto"; // Music style: auto = The track's genre, off = No style, house = House and dance, techno = Techno, trance = Trance, dnb = Drum and bass, bass = Dubstep and trap, synth = Synthwave and electro, pop = Pop, hiphop = Hip-hop, rnb = R&B and soul, funk = Funk and disco, rock = Rock, punk = Punk, metal = Metal, latin = Latin and Afro, reggae = Reggae and dub, lofi = Lo-fi and downtempo, acoustic = Folk and country and blues, jazz = Jazz, classical = Classical, cinema = Soundtracks, ambient = Ambient | Without a genre in the track, it goes by how the music sounds.
const BAR = "auto"; // Beats in a bar: auto = Work it out, 3 = 3 (waltz), 4 = 4 (most songs), 5 = 5, 6 = 6, 7 = 7 | If a song is counted wrong, set it here.
// --- Advanced (folded) ---
const QUALITY = "auto"; // Quality: auto = As sharp as runs smoothly, sharp = Sharpest, balanced = Balanced, light = Lightest
const DEBUG = false; // Debug view | Shows what it hears and what the director chose.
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

// ---- The show: numbers ----
// With let, because the box turns every const with a plain value into a setting.
// How far apart the layers are, and how many fit. Closer together, everything between one and the next gets thinner.
let LAYERS = ROW, GAP = 30.8 / LAYERS, SLIM = Math.min(1, GAP / 2.2);
let WIDE = 0.8, MIDDLE = 0.5, TAU = Math.PI * 2; // everything turns around a point just above the catwalk
let CLEAR = Math.hypot(WIDE, MIDDLE + 0.06) + 0.08; // from there past the catwalk's corners: nothing comes closer
let TRACK = [3.25, 3.35]; // the light tracks: how far to the side and how high. Outside the lights, inside the hall
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const mix = (a, b, t) => a + (b - a) * t;
const blend = (a, b, t) => a.map((x, i) => mix(x, b[i], t));
const smooth = (x) => { const k = clamp(x); return k * k * (3 - 2 * k); };
const ease = (rate, dt) => 1 - Math.exp(-rate * dt);

// The settings, from what the sliders say to what the show needs.
const set = () => ({ spin: SPIN, close: CLOSE / 100, travel: TRAVEL, flex: FLEX, points: POINTS, thick: THICK, glow: GLOW, mirror: MIRROR / 100, haze: 0.6 * HAZE, flash: 0.5 * FLASH, waves: 0.3 * WAVES, beams: BEAMPOWER, vary: VARY, stay: STAY });
const floors = ["mirror", "water", "glass", "solid"], grounds = ["haze", "sea", "empty"];
// A scene is a shape (its number in the shader), its size open and closed, after how many degrees it looks the same
// again, how far a beat turns it, and how far apart the layers can be turned in each part of a song.
const scenes = {
  square: { shape: 0, quarter: 22.5, opposite: 45, open: 2, shut: 1.05, same: 90, notch: 22.5, drift: 5, calm: [0, 5, -4, 9], groove: [8, -12, 15, 0, -6, 22.5], build: [8, 45], drop: [45, 22.5, 30, -22.5], spiral: 8 },
  chevron: { shape: 1, open: 2.35, shut: 1.2, same: 360, notch: 22.5, drift: 14, calm: [0, 15, -10, 24], groove: [30, -45, 60, 0, -72, 20, 180], build: [30, 180], drop: [180, 90, 120, -60], spiral: 30 },
  // Its size is where the notches are, which come closest to the catwalk. The points stay out when it closes, so they grow sharper.
  star: { shape: 3, open: 1.75, shut: 1.08, same: 72, notch: 18, drift: 5, calm: [0, 4, -3, 7.2], groove: [6, -9, 12, 0, -5, 36], build: [6, 36], drop: [36, 18, 24, -18], spiral: 6, quarter: 18, opposite: 36 },
  triangle: { shape: 4, open: 1.6, shut: 1.08, same: 120, notch: 30, drift: 5, calm: [0, 5, -4, 9], groove: [10, -14, 20, 0, 60, -6], build: [10, 60], drop: [60, 30, 40, -30], spiral: 10, quarter: 30, opposite: 60 },
  // Three arcs. The gaps between them close along with it.
  ring: { shape: 5, open: 2.1, shut: 1.12, same: 120, notch: 30, drift: 9, calm: [0, 10, -8, 16], groove: [20, -30, 40, 0, 60, -12], build: [20, 60], drop: [60, 30, 40, -30], spiral: 20, quarter: 30, opposite: 60 },
  // A round shutter of eight blades. The outside stays, the opening twists shut.
  iris: { shape: 6, open: 1.8, shut: 1.08, same: 45, notch: 11.25, drift: 3, calm: [0, 3, -2, 5], groove: [5, -7, 9, 0, 22.5, -4], build: [5, 22.5], drop: [22.5, 11.25, 15, -11.25], spiral: 5, quarter: 11.25, opposite: 22.5 },
  // One piece per layer, like the chevrons: part of a circle, and a straight bar.
  arc: { shape: 7, open: 2.1, shut: 1.12, same: 360, notch: 22.5, drift: 14, calm: [0, 15, -10, 24], groove: [30, -45, 60, 0, -72, 20, 180], build: [30, 180], drop: [180, 90, 120, -60], spiral: 30 },
  bar: { shape: 8, open: 2.2, shut: 1.1, same: 360, notch: 22.5, drift: 14, calm: [0, 15, -10, 24], groove: [30, -45, 60, 0, -72, 20, 180], build: [30, 180], drop: [180, 90, 120, -60], spiral: 30 },
  // These don't spin. They slide in and out, and slam shut on a big beat at whatever angle they are. Now and then
  // they turn to another angle, before a slam or along with it, and stay there.
  bracket: { shape: 2, open: 1.3, shut: 1.08, same: 180, notch: 0, drift: 3, calm: [0, 10, 45, -15], groove: [0, 45, 90, -15, 30], build: [0, 90], drop: [90, 0, 45, -30], spiral: 12, slam: true, turns: [45, -45, 90, 45, -22.5, -45], gap: 1.1 },
};
// x, height, turned, tipped, rolled
const shots = { centre: [0, 1.15, 0, -0.05, 0], low: [0, 0.4, 0, 0.03, 0], high: [0, 1.42, 0, -0.12, 0], left: [-0.5, 0.95, 0.06, -0.02, 0.22], right: [0.5, 0.95, -0.06, -0.02, -0.22], side: [-0.75, 1.2, 0.15, -0.05, -0.07] };
// From outside: also how far along the row. That's never the start of it, where layers disappear.
const outside = { outleft: [-8.2, 2.7, 0.72, -0.17, 0, 5], outright: [8.2, 2.7, -0.72, -0.17, 0, 5], above: [-3, 8.2, 0.2, -0.74, 0.1, 3.5], below: [6.2, -2.7, -0.62, 0.2, 0.06, 5] };
const views = { ...shots, ...outside };
/** One move of the camera, while the stage stands still: where it starts and ends, as x, height, along the row, turned, tipped, rolled. */
function path(move, shot, way) {
  const [x, y, yaw, pitch] = views[shot], out = !!outside[shot];
  let ends;
  if (move === "push" || move === "pull") {
    // Inside it stays in front of the nearest shape. From outside it moves the way it looks.
    const at = (d) => (out ? [Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d, Math.cos(yaw) * Math.cos(pitch) * d, 0, 0, 0] : [0, 0, d, 0, 0, 0]);
    ends = out ? [at(-1), at(2)] : [at(-1.4), at(0.6)];
    if (move === "pull") ends.reverse();
  } else if (move === "slide") { // from outside, along the row
    ends = out ? [[0, 0, -0.9, 0, 0, 0], [0, 0, 2.8, 0, 0, 0]] : [[-0.45, 0, -0.6, 0.07, 0, 0.03], [0.45, 0, -0.3, -0.07, 0, -0.03]];
    if (way < 0) ends.reverse();
  } else {
    ends = out ? [[0, -1, 0, 0, 0.07, 0], [0, 1.2, 0, 0, -0.07, 0]] : [[0, -0.4, -0.7, 0, 0.06, 0], [0, 0.45, -0.3, 0, -0.07, 0]];
    if (way < 0) ends.reverse();
  }
  if (!out) for (const e of ends) { e[0] = clamp(x + e[0], -0.9, 0.9) - x; e[1] = clamp(y + e[1], 0.35, 1.6) - y; }
  return ends;
}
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
  return { layers: [], travel: 0, base: 0, spin: 0, way: 1, whirl: 0, rush: 1, move: null, moved: 0, path: null, sided: 1, bands: Array(8).fill(0), rows: Array(12).fill(0), due: 0, mix: null, risen: 0, roam: [0, 0, 0, 0, 0, 0], busy: 2, gear: null, gearAt: 0, pos: 0, id: 0, scene: null, since: 0, next: false, floor: "mirror", floorWas: "mirror", floorAt: 99, floorBars: 0, ground: "haze", fog: 1, sea: 0, time: 0, step: 1 / 60, clock: null, bar: 0, hit: 0, snap: 0, breath: 0.4, wind: 0, shot: "centre", shotBeats: 0, cam: [...shots.centre, 0], twist: 0, wish: 0, lean: 0, leanAt: null, leanBy: 0, stayed: 0, past: [], pick: 0, held: 0,
    sure: 0, known: 0, long: 4, punch: 0, energy: 0.3, burst: 0, flash: 0, kicks: [], haze: 0.5, one: null, two: null, swapped: false, song: null, cover: undefined, fromCover: null, section: "", beam: { look: "soft", next: "rails", power: 0, turn: -1, rest: false, line: [0, 0.1, 1, 0], ring: 0, dash: 0 } };
}
const another = (list, not, chance) => { const rest = list.filter((x) => x !== not); return rest[Math.floor(chance * rest.length)] ?? not; };
/** How far each layer should be turned from the one in front, in degrees. */
function twistFor(m, s, scene) {
  const fixed = { line: 0, spiral: scene.spiral, quarter: scene.quarter ?? 90, opposite: scene.opposite ?? 180, own: TWISTBY }[TWIST];
  if (fixed !== undefined) return fixed;
  const of = (list) => list[s.pick % list.length], drift = (s.energy - 0.5) * scene.drift;
  if (m.section === "drop") return of(scene.drop); // the first is opposite: that's what a drop lands on
  if (s.wind > 0.15) return mix(scene.build[0], scene.build[1] * 0.9, s.wind); // winds up
  if (m.section === "groove") return of(scene.groove) + drift;
  return of(scene.calm) + (s.breath - 0.4) * scene.drift * 0.8;
}
// Ways to move, for each part of a song: how fast it spins and glides forward, and which way round: the same way on,
// the other way, or swaying: the other way with every bar.
const gears = {
  silent: [{ spin: 0.4, go: 0.5 }],
  calm: [{ spin: 0.7, go: 0.8 }, { spin: 0.45, go: 1.1, way: "other" }, { spin: 0.9, go: 0.6, way: "sway" }],
  breakdown: [{ spin: 0.5, go: 0.6, way: "other" }, { spin: 0.3, go: 0.9 }, { spin: 0.8, go: 0.45, way: "sway" }],
  groove: [{ spin: 1, go: 1 }, { spin: 1.6, go: 0.7, way: "other" }, { spin: 0.55, go: 1.6 }, { spin: 1.3, go: 1, way: "sway" }, { spin: 1.4, go: 1.4, way: "other" }],
  build: [{ spin: 0.8, go: 0.8, windSpin: 1.6, windGo: 1.5 }, { spin: 0.8, go: 0.9, windSpin: 1.8, windGo: -0.75 }], // speeds up, or holds its breath
  drop: [{ spin: 1.7, go: 1.7, way: "other" }, { spin: 1.3, go: 2, way: "other" }, { spin: 2, go: 1.2, way: "other" }],
};
/** How fast it all moves, and which way it spins: by the style, by how busy it sounds, and by the part of the song. */
function pace(v, m, s, dt, dropped) {
  const vary = s.set.vary, n = m.beat.count, list = gears[m.section] ?? gears.groove;
  // Drum hits per beat, over the last few bars.
  s.busy += (m.kick.hit > 0) + (m.snare.hit > 0) + 0.5 * (m.hat.hit > 0);
  s.busy *= Math.exp(-dt / (m.beat.period * 8));
  const busy = clamp(s.busy / 8 / 1.8, 0.4, 1.8);
  // A new way to move comes with a new part of the song, or after a while. It waits for the 1, a drop doesn't.
  const other = s.gear && m.section !== s.gearFor;
  if (!s.gear || dropped || (m.bar.on && (other || n - s.gearAt >= (s.punch > 0.8 ? 7 : 15)))) {
    s.gear = s.gear || dropped || other ? list[Math.floor(m.random(n + 700) * list.length)] : list[0];
    if (!other && !dropped && s.gear === s.gearWas) s.gear = another(list, s.gear, m.random(n + 750));
    s.gearWas = s.gear; s.gearFor = m.section; s.gearAt = n;
    if (dropped || (vary > 0 && s.gear.way === "other")) s.way = -s.way;
  } else if (vary > 0 && s.gear.way === "sway" && m.bar.on) s.way = -s.way;
  if (WAY !== "auto") s.way = WAY === "left" ? 1 : -1;
  const { sweep, turn, flow } = m.style, g = s.gear, wind = m.section === "build" ? s.wind : 0;
  const spin = (sweep ** 0.6 / turn ** 0.3) * busy ** 0.3 * g.spin * (1 + (g.windSpin ?? 0) * wind);
  const go = sweep ** 0.6 * busy ** 0.35 * g.go * (1 + (g.windGo ?? 0) * wind);
  // The setting stretches or shrinks the differences. At 0 there are none.
  const much = (x, most) => clamp(Math.max(x, 0.05) ** vary, 0.12, most);
  s.whirl += (s.way * much(spin, 2.6) - s.whirl) * ease(dropped ? 100 : 5, dt); // slows down, stops and turns round
  s.rush += (much(go, 2.4) - s.rush) * ease(dropped ? 100 : 2, dt);
  s.glide = clamp(flow * vary); // gentle music glides instead of moving in notches
}
function direct(v, m, s) {
  // Frames come at slightly uneven moments and the listener moves in steps of 1/100 s. Followed to the letter, that
  // looks like stutter. So everything here moves with a steady clock that is only gently pulled towards the music.
  s.step += (Math.min(v.dt, 0.1) - s.step) * 0.08;
  const o = (s.set = set()), dt = Math.abs(v.dt - s.step) < s.step * 0.45 ? s.step : Math.min(v.dt, 0.1), heard = m.beat.count + m.beat.phase;
  s.time += dt;
  if (s.clock === null || Math.abs(heard - s.clock) > 0.75) s.clock = heard;
  else if (v.playing) s.clock += Math.max(0, dt / m.beat.period + (heard - s.clock) * ease(4, dt));
  s.bar = m.bar.beat - Math.floor(heard); s.long = m.bar.length;
  s.known += (smooth((m.bar.sure - 0.35) / 0.4) - s.known) * ease(1.5, dt); // how clear it is which beat is the 1
  s.hit += (m.kick.pulse * s.punch - s.hit) * ease(16, dt); s.snap += (m.snare.pulse * s.punch - s.snap) * ease(12, dt);
  s.breath += (m.swell - s.breath) * ease(0.8, dt); s.wind += (m.build - s.wind) * ease(m.build < s.wind ? 6 : 1.5, dt);
  const dropped = m.drop.hit > 0, song = trackNow.split("\n").slice(0, 3).join("\n");
  s.sure += (clamp((m.beat.bpm ? m.beat.sure : 0) * 2.5) - s.sure) * ease(1.5, dt);
  s.energy += (m.energy - s.energy) * ease(1.2, dt);
  const loud = { silent: 0, calm: 0.25, breakdown: 0.3, groove: 0.75, build: 0.55, drop: 1 }[m.section] ?? 0.6;
  s.punch += (loud * (0.55 + 0.6 * m.energy) - s.punch) * ease(dropped ? 100 : 2, dt);

  // Which scene. Changes wait for the 1 of a bar, and a build-up saves them for its drop.
  if (m.beat.on) { s.since++; s.shotBeats++; }
  if (song !== s.song) { if (s.song !== null) s.next = true; s.song = song; s.pick = 0; s.swapped = false; }
  if (m.section !== s.section) { if (s.section && s.since >= 16 && m.section !== "silent" && m.section !== "build") s.next = true; s.section = m.section; s.pick = s.held = 0; }
  else { if (m.beat.on) s.held++; if (m.bar.on && s.held >= 7) { s.held = 0; s.pick++; } } // about every 8 beats, on the 1 of a bar
  if (s.since >= o.stay) s.next = true;
  const names = Object.keys(scenes), before = s.scene;
  s.scene ??= names[Math.floor(m.random(1) * names.length)];
  if (SCENE !== "auto") { if (s.scene !== SCENE) { s.scene = SCENE; s.since = 0; } s.next = false; }
  else if (dropped ? s.since >= 8 : s.next && m.bar.on && (m.build < 0.15 || s.since > o.stay * 2)) { s.scene = another(names, s.scene, m.random(m.bar.count + 20)); s.since = 0; s.next = false; }
  // The floor changes along with the scene, running down the catwalk. What's below changes every other time.
  s.floorAt += dt;
  const changed = before !== null && before !== s.scene, moment = m.bar.count + (dropped ? 7 : 0);
  if (changed) s.changes = (s.changes || 0) + 1;
  // With one scene locked, the floors keep their own time.
  const turn = changed || dropped || (SCENE !== "auto" && m.bar.on && m.build < 0.15 && ++s.floorBars >= o.stay / 4);
  const floor = FLOOR !== "auto" ? FLOOR : turn ? another(floors, s.floor, m.random(moment + 80)) : s.floor;
  if (floor !== s.floor) { s.floorWas = s.floor; s.floor = floor; s.floorAt = 0; }
  if (turn) s.floorBars = 0;
  // Which of the extras: 1 for the light tracks, 2 for the sticks, 4 for the monolith, added up.
  if (!MIX) s.mix = 7; else if (s.mix === null || turn) s.mix = another([0, 1, 2, 3, 4, 5, 6, 7], s.mix, m.random(moment + 160));
  s.risen = clamp(s.risen + (MONOLITH && s.mix & 4 ? 1 : -1) * (dropped ? 1 : dt / 1.2)); // it rises out of the catwalk, and sinks back
  if (GROUND !== "auto") s.ground = GROUND; else if (turn && (dropped || (s.turns = (s.turns || 0) + 1) % 2 === 0)) s.ground = another(grounds, s.ground, m.random(moment + 120));
  s.fog += ((s.ground === "haze" ? 1 : s.ground === "sea" ? 0.25 : 0) - s.fog) * ease(dropped ? 100 : 1.2, dt);
  s.sea += ((s.ground === "sea" ? 1 : 0) - s.sea) * ease(dropped ? 100 : 1.2, dt);

  const scene = scenes[s.scene];
  if (dropped) { s.burst = 1; s.flash = m.drop.hit; if (SWAP) s.swapped = !s.swapped; }
  s.burst *= Math.exp(-dt * 2.2); s.flash *= Math.exp(-dt * 6);

  // Which camera: a cut when it's lively, a slow move when it's calm.
  let cut = false;
  const all = Object.keys(shots), far = Object.keys(outside), was = s.shot;
  if (views[CAMERA]) s.shot = CAMERA;
  else if (dropped || (m.bar.on && s.shotBeats >= (s.energy > 0.6 ? 8 : 16)) || (CAMERA === "outside" && !outside[was]) || (CAMERA === "inside" && outside[was])) {
    // Left to itself, about one view in three is from outside, and never two in a row.
    const go = CAMERA === "outside" || (CAMERA === "auto" && !outside[was] && !dropped && m.random(m.bar.count + 50) < 0.45);
    s.shot = dropped ? another(["low", "centre", "high"], s.shot, m.random(m.bar.count + 60)) : another(all, s.shot, m.random(m.bar.count + 40)); if (go) s.shot = another(far, was, m.random(m.bar.count + 45));
    s.shotBeats = 0; cut = dropped || s.energy > 0.45; }
  if (s.shot !== was && (outside[was] || outside[s.shot])) cut = true; // never fly through the lights
  s.cam = blend(s.cam, views[s.shot].concat(0).slice(0, 6), cut ? 1 : ease(1.1, dt));

  pace(v, m, s, dt, dropped);
  // Spin: a notch on every beat and a glide in between, or only the glide while the beat isn't clear.
  const pos = s.clock, whole = Math.floor(pos), part = pos - whole;
  const step = clamp(pos - s.pos, 0, 1), notch = whole + mix(part, smooth(part / 0.55), 0.75 * (1 - s.glide));
  const turned = pos >= s.pos && s.notch !== undefined ? clamp(notch - s.notch, 0, 1.5) : 0;
  s.pos = pos; s.notch = notch;
  s.spin += (s.whirl * o.spin * scene.notch * mix(step * 0.5, turned, s.sure) * (0.35 + 0.65 * s.punch) * TAU) / 360;

  // The row glides towards you. Layers that have passed come back at the far end.
  if (STAGE === "still") { // or it all stays put, and every shot is one move of the camera
    s.travel = 1 - 1.32 / GAP; // the nearest one is always as far away
    const fixed = !!views[CAMERA] && m.bar.on && s.shotBeats >= 16, first = !s.move;
    if (first || dropped || s.shot !== was || fixed) {
      s.move = dropped ? "push" : another(["push", "pull", "slide", "rise"], s.move, m.random(m.bar.count + 70)); // a drop always goes in
      s.moved = 0; s.path = path(s.move, s.shot, m.random(m.bar.count + 80) < 0.5 ? -1 : 1);
      if (dropped) cut = true;
      else if (fixed) s.path[0] = [...s.roam]; // the view stays, so go on from here
      if (dropped || fixed) s.shotBeats = 0;
    }
    s.moved += o.travel * s.rush * dt * 0.18 * (0.4 + s.energy);
    const p = 1 - Math.exp(-s.moved); // slower and slower, so it never stops with a jerk
    s.roam = blend(s.roam, s.path[0].map((a, i) => (o.travel ? mix(a, s.path[1][i], p) : 0)), cut || first ? 1 : ease(1.1, dt));
  } else s.travel += (o.travel * s.rush * dt * (0.12 + 0.75 * s.energy) * (1 + 0.8 * s.burst) * 2.2) / (m.beat.period * 4 * GAP);
  s.wish = twistFor(m, s, scene);
  if (scene.turns && o.spin > 0) {
    if (m.beat.on && (m.bar.beat + 1) % bigEvery(s) === 0) { // a big beat is next: stay, turn before it, or turn with it
      const n = m.beat.count, chance = m.random(n + 200);
      if (chance < clamp(0.45 / Math.abs(s.whirl), 0.25, 0.7) && s.stayed < 2) s.stayed++; // turns more often when things spin fast
      else { s.stayed = 0; s.leanBy = scene.turns[Math.floor(m.random(n + 300) * scene.turns.length)]; if (WAY !== "auto") s.leanBy = Math.abs(s.leanBy) * s.way; s.leanAt = s.clock + (chance < 0.75 ? 0 : 0.7); }
    }
    if (s.leanAt !== null && s.clock >= s.leanAt) { s.lean += s.leanBy; s.leanAt = null; }
    if (dropped) s.lean += 45 * s.way;
  }
  s.past.unshift([s.time, s.wish, s.lean]);
  while (s.past.length > 400 || s.time - s.past[s.past.length - 1][0] > 3) s.past.pop();
  const made = () => ({ id: s.id++, turn: null, kind: s.scene, grow: 1 });
  while (s.layers.length < LAYERS) s.layers.push(made());
  while (s.travel >= 1) { s.travel--; s.layers.shift(); s.base += s.wish; s.layers.push(made()); }
  s.base %= 360;

  if (m.kick.hit) s.kicks.unshift({ at: s.time, power: m.kick.hit * (0.4 + 0.6 * s.punch) });
  while (s.kicks.length > 6 || (s.kicks.length && s.time - s.kicks[s.kicks.length - 1].at > 2.5)) s.kicks.pop();

  const wanted = colours(v, m, s), k = dropped || !s.one ? 1 : ease(1.6, dt);
  s.one = s.one ? blend(s.one, wanted[0], k) : wanted[0]; s.two = s.two ? blend(s.two, wanted[1], k) : wanted[1];
  s.haze += ((0.55 + 0.6 * m.build + 0.2 * m.swell) * (1 - 0.6 * s.burst) - s.haze) * ease(dropped ? 100 : 1.5, dt);

  sticks(m, s, dropped);
  shine(v, m, s, dt, dropped);
  s.layers.forEach((layer, i) => place(v, m, s, layer, i, dt, dropped));
}
/** Long sticks that dive in from high up on one side, pass under the catwalk and stick in the ground. Each has the gap
 * between a layer and the blocks behind it to itself, so it never meets anything. They land on a beat. */
function sticks(m, s, dropped) {
  const most = !(s.mix & 2) ? 0 : Math.round(STICKS * ({ silent: 0, calm: 0.5, breakdown: 0.5, build: 0, drop: 1 }[m.section] ?? 0.8));
  for (const layer of s.layers) {
    const k = layer.stick;
    if (!k) continue;
    if (k.hit === null) {
      if (k.land - s.clock > 9) k.land = s.clock + 1; // the count of beats started again
      const ahead = clamp((k.land - s.clock) / 0.9);
      k.shift = 15 * (1 - (1 - ahead) ** 2); k.there = ahead < 1; // faster and faster
      if (ahead === 0) k.hit = s.time;
    } else if (k.out !== null) { // the ground swallows it
      const x = Math.max(0, s.time - k.out) / (3 * m.beat.period);
      k.shift = -16 * x * x;
      if (x >= 1) layer.stick = null;
    }
    const age = k.hit === null ? 99 : s.time - k.hit; // it quivers after it lands
    k.angle = k.lean + 0.03 * Math.exp(-age * 3.5) * Math.sin(age * 38);
  }
  if (!m.bar.on && !dropped) return;
  const stuck = s.layers.filter((l) => l.stick && l.stick.out === null).map((l) => l.stick), moving = STAGE !== "still", roll = (n) => m.random(m.bar.count * 9 + n + 900);
  const old = stuck.filter((k) => k.hit !== null).sort((a, b) => a.hit - b.hit), room = most - stuck.length; // the oldest make room
  s.due = Math.min(s.due + DROPRATE, most);
  const now = Math.max(0, dropped ? room : Math.min(Math.floor(s.due + 0.01), room + old.length));
  s.due = dropped ? 0 : s.due - now;
  old.slice(0, Math.max(0, now - room)).forEach((k, n) => { k.out = s.time + 0.3 * n * m.beat.period; });
  const first = Math.round((moving ? 8.8 : 4.4) / GAP), last = Math.round(26.4 / GAP);
  for (let n = 0; n < now; n++) {
    const empty = s.layers.filter((l, i) => i >= first && i < last && !l.stick), apart = empty.filter((l) => { const i = s.layers.indexOf(l); return !s.layers[i - 1]?.stick && !s.layers[i + 1]?.stick; });
    const free = apart.length ? apart : empty; // not next to each other, while there's room
    if (!free.length) break;
    s.sided = -s.sided;
    const lean = mix(0.75, 0.9, roll(n * 4)), by = mix(1.5, 2.1, roll(n * 4 + 1)); // how steep, and how far from the catwalk's middle
    const foot = by * -Math.sin(lean) + (4.2 - by * Math.cos(lean)) / Math.tan(lean); // where it meets the ground, on the other side
    const long = Math.min((4.8 + foot) / Math.cos(lean), mix(8.6, 10.5, roll(n * 4 + 2)));
    free[Math.floor(roll(n * 4 + 3) * free.length)].stick = { side: s.sided, lean, angle: lean, foot, long, shift: 15, there: false, hit: null, out: null, land: dropped ? Math.round(s.clock) + 1 + 0.5 * n : Math.round(s.clock) + s.long + (now > 2 ? Math.round((2 * s.long * n) / now) / 2 : 2 * n) };
  }
}
/** 1 when shut, 0 when open. Closes just before the beat, so it lands on it, then lets go. */
function squeeze(s, at) { // at: beats ago
  const pos = s.clock + s.bar - at, n = Math.floor(pos), f = pos - n, rest = mix(0.7, 0.4, s.known), big = (k) => (((k % s.long) + s.long) % s.long === 0 ? mix(0.75, 1, s.known) : rest); // not sure of the 1: every beat alike
  return Math.max(big(n) * Math.exp(-f * 3.2), f > 0.76 ? big(n + 1) * ((f - 0.76) / 0.24) ** 2 : 0);
}
// Two tracks of light run along the catwalk, high up on the left and the right, and never cross it.
// Each look: how many lines, side by side or in a ring, at clock c how far they are turned, how far apart they are
// (or how wide the ring is), and whether they are broken into pieces that glide along with the row.
const looks = {
  rails: { count: 3, ring: 0, dash: 0, aim: () => 45, apart: (hit) => 0.08 + 0.15 * hit },
  dashes: { count: 2, ring: 0, dash: 1, aim: () => 45, apart: (hit) => 0.14 + 0.2 * hit },
  fan: { count: 5, ring: 0, dash: 0, aim: (c) => 45 + 35 * Math.sin((c / 16) * TAU), apart: (hit) => 0.04 + 0.08 * hit },
  ring: { count: 4, ring: 1, dash: 0, aim: (c) => c * 11.25, apart: (hit) => 0.12 + 0.14 * hit },
  soft: { count: 1, ring: 0, dash: 0, aim: () => 0, apart: () => 0.1 },
};
/** Lasers for the loud parts, a soft glow for the quiet ones. They swap in the dark. */
function shine(v, m, s, dt, dropped) {
  const b = s.beam, quiet = ["calm", "breakdown", "silent"].includes(m.section), n = m.beat.count;
  if ((m.bar.on && n - b.turn >= 15) || dropped) { // something else after 16 beats, on the 1 of a bar, and on a drop
    b.turn = n; b.rest = !dropped && m.section === "groove" && m.random(n + 500) < 0.3; // a groove goes without now and then
    b.next = another(["rails", "dashes", "fan", "ring"], b.next, m.random(n + 600 + (dropped ? 50 : 0)));
  }
  const soft = BEAMS === "soft" || (BEAMS === "auto" && (quiet || b.rest)), look = soft ? "soft" : b.next;
  const wanted = BEAMS === "off" || !(s.mix & 1) ? 0 : soft ? 0.35 + 0.65 * s.breath : quiet ? 0.25 : m.section === "build" ? 0.2 + 0.8 * s.wind : m.section === "drop" ? 1.5 : 0.45 + 0.55 * s.energy;
  if (look !== b.look && (dropped || b.power < 0.03)) { b.look = look; b.power = 0; }
  b.power += ((look === b.look ? wanted : 0) - b.power) * ease(dropped ? 100 : look === b.look ? 2.5 : 6, dt);
  const l = looks[b.look], hit = clamp(0.7 * squeeze(s, 0) * s.punch * s.sure + 0.4 * s.hit + 0.8 * s.burst);
  b.line = [(l.aim(s.clock) * TAU) / 360, l.apart(hit), l.count, b.power * (b.look === "soft" ? 1 : 0.55 + 0.45 * hit) * s.set.beams * (v.playing ? 1 : 0.4)];
  b.ring = l.ring; b.dash = l.dash;
}
const bigEvery = (s) => (s.punch > 0.85 && s.long % 2 === 0 ? s.long / 2 : s.long);
/** Like squeeze, but only on big beats: shuts just before, stays shut for a moment, and opens again. */
function slam(s, at) {
  const pos = s.clock + s.bar - at, n = Math.floor(pos), f = pos - n, every = bigEvery(s), big = (k) => ((k % every) + every) % every === 0;
  const held = (x) => 1 - smooth((x - 0.45) / 0.8); // x: beats since it shut
  return Math.max(big(n) ? held(f) : big(n - 1) ? held(f + 1) : 0, big(n + 1) && f > 0.76 ? ((f - 0.76) / 0.24) ** 2 : 0);
}
const wave = (age, i, speed) => { const d = (age * speed - i) / 1.1; return Math.exp(-d * d); }; // light running down the row
function place(v, m, s, layer, i, dt, dropped) {
  // Changing shape runs down the row: each layer folds away and comes back as the new one. A drop is a hard cut.
  if (layer.kind !== s.scene) {
    if (dropped) { layer.kind = s.scene; layer.turn = null; }
    else if (s.since + m.beat.phase > i * 0.14 && (layer.grow -= dt * 6) <= 0) { layer.kind = s.scene; layer.turn = null; layer.grow = 0; }
  } else layer.grow = Math.min(1, layer.grow + dt * 5);
  const scene = scenes[layer.kind], lag = i * 0.09 * s.set.waves, late = lag * m.beat.period;
  const [, wish, lean] = s.past.find(([t]) => s.time - t >= late) || s.past[s.past.length - 1], goal = s.base + i * wish;
  if (layer.turn === null) layer.turn = goal;
  let off = (goal - layer.turn) % scene.same; // the short way round
  if (off > scene.same / 2 + 0.01) off -= scene.same; else if (off < -scene.same / 2 - 0.01) off += scene.same;
  layer.turn += off * ease(dropped ? 9 : 5, dt);
  layer.lean = layer.lean === undefined ? lean : layer.lean + (lean - layer.lean) * ease(mix(2.5, 11, s.punch), dt);
  const kick = s.kicks.reduce((sum, k) => Math.max(sum, k.power * wave(s.time - k.at, i, 16)), 0);
  const beat = squeeze(s, lag) * s.punch, loose = 0.25 * s.breath + 0.5 * s.hit;
  const hard = scene.slam ? slam(s, lag) * s.sure * smooth((s.punch - 0.3) / 0.25) : 0; // calm parts only slide
  const shut = hard > 0 && s.set.close > 0 ? Math.max(hard, 0.5 * beat) : clamp((scene.slam ? 0.6 : 1) * s.set.close * Math.max(mix(loose, beat, s.sure), 0.35 * s.wind), 0, 1.25);
  layer.shut = shut;
  layer.z = (i + 1 - s.travel) * GAP + 0.4;
  const near = layer.z - (outside[s.shot] ? 0 : s.roam[2]); // to the camera
  layer.angle = ((layer.turn + (layer.id % 2 ? 1 : -1) * s.snap * scene.same * 0.02) * TAU) / 360 + (scene.slam ? (layer.lean * TAU) / 360 : s.spin) + (scene.shape === 1 ? TAU / 4 : 0);
  layer.gap = scene.gap ? scene.gap * (1 - Math.min(1, shut)) + 1.2 * s.burst * (1 - i / LAYERS) : 0;
  layer.half = (clamp(OPENING - s.set.flex * Math.min(1, shut), 30, 175) * TAU) / 720;
  // Never into the catwalk, and out of the way of the camera.
  const least = (CLEAR + 0.032 * s.set.thick) / (scene.shape === 1 ? Math.sin(layer.half) : 1);
  layer.size = Math.max(least, STAGE === "still" ? 0 : mix(1.9, 0, clamp((near - 1) / 3)), mix(scene.open, scene.shut, shut) * (1 + 0.45 * s.burst * (1 - i / LAYERS)) * (1.3 - 0.3 * layer.grow));
  // Nothing opens as far as the light tracks. Brackets stop sliding out, a star stops growing, first with its points.
  if (scene.shape === 2) layer.gap = Math.min(layer.gap, Math.sqrt(3.95 ** 2 - (layer.size + 0.36) ** 2) - layer.size - 0.36);
  if (scene.shape === 3) { layer.size = Math.max(least, Math.min(layer.size, 2.3)); layer.tip = Math.min(3.4, layer.size * (s.set.points + 0.4 * Math.min(1, shut) + 0.2 * kick)); }
  if (scene.shape === 4) { layer.size = Math.max(least, Math.min(layer.size, 1.68)); layer.tip = Math.sqrt(3) * layer.size; }
  if (scene.shape === 5) { layer.size = Math.min(layer.size, 3.3); layer.tip = 0.06 + 0.3 * (1 - Math.min(1, shut)); } // half a gap, as an angle
  if (scene.shape === 6) { layer.size = Math.min(layer.size, 2.5); layer.tip = Math.max(2.75, layer.size + 0.8); layer.angle += 0.5 * Math.min(1, shut); }
  if (scene.shape === 7) { layer.size = Math.min(layer.size, 3.3); layer.tip = Math.PI - (Math.min(345, ARC + ARCGROW * Math.min(1, shut)) * TAU) / 720; layer.angle += TAU / 2; } // half of what's missing
  if (scene.shape === 8) { layer.size = Math.min(layer.size, 3); layer.tip = 1.6; } // half its length
  layer.there = STAGE === "still" ? 1 : clamp((LAYERS - i - 1 + s.travel) / 0.6);
  layer.light = layer.grow * (0.42 + 0.3 * s.energy + 1.1 * kick + 0.5 * beat * s.sure + 0.8 * s.burst) * (v.playing ? 1 : 0.5) * (STAGE === "still" ? clamp((near - 0.4) / 0.9) : clamp((near - 0.8) / 2)) * clamp((LAYERS + 0.4 - i - 1 + s.travel) / 2);
  layer.white = clamp(0.5 * kick + 0.7 * s.burst);
}

// ---- The show: drawing ----
let SHADER = `#version 300 es
precision highp float;
#define N ${LAYERS}
uniform vec2 size; uniform vec3 eye; uniform mat3 turn; uniform float zoom, time, travel, thick, glow, mirror, haze, flash, energy, sea, front, waves;
uniform float far, away, over; // far: 1 from outside. away: the side of the hall that's in the way, -1 or 1. over: blocks overhead
uniform int count, steps; // layers, and how long to search for a block: from outside a ray can run along one for a long way
uniform vec2 kinds;     // the catwalk's floor, and the one it had: 0 mirror, 1 water, 2 glass, 3 solid. The new one reaches up to front
uniform vec4 layer[N];  // z, cos, sin, size
uniform vec4 light[N];  // colour, white
uniform vec4 form[N];   // shape, direction of an arm or the gap between brackets or how far a star's points or a shutter's blades reach, a number of its own
uniform vec4 beam;      // the light tracks: how far turned, how far apart, how many lines, how strong
uniform float softly, ring, dash; // 1 for a soft glow, for lines in a ring, for broken lines
uniform float there[N]; // 0 while it fades in, far away
uniform vec2 blocks;    // around the lights, the hall
uniform vec3 one, two;
uniform vec2 kicks[6];  // seconds ago, power
uniform vec4 stick[N];  // where it meets the ground, the way up, how far it still is from there
uniform vec4 pour[N];   // its colour, and how far the light comes down
uniform vec3 stuck[N];  // how long, seconds since it landed, 1 if there is one
uniform vec4 rings[10];  // where a stick stands in what's below: place, how bright, seconds since it landed
uniform float rows[12]; // the monolith's lines: how loud each part of the sound is, low notes first
uniform float mono, edge; // 1 if there is one, light around it
out vec4 colour;
const float SLIM = ${SLIM.toFixed(4)}, WIDE = ${WIDE.toFixed(2)}, DEEP = 0.16;

// Like smoothstep, which may do anything when it has to go down instead of up.
float ramp(float a, float b, float x) { x = clamp((x - a) / (b - a), 0.0, 1.0); return x * x * (3.0 - 2.0 * x); }
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y); }
float cloud(vec2 p) { return 0.55 * noise(p) + 0.3 * noise(p * 2.1 + 7.0) + 0.15 * noise(p * 4.3 + 3.0); }

// Folds a star onto half of one of its five points. Gives the place seen from the tip, and the way from there to the notch.
vec4 starred(vec2 p, float s, float tip) {
  const vec2 a = vec2(0.809017, -0.587785), b = vec2(-0.809017, -0.587785);
  p.x = abs(p.x); p -= 2.0 * max(dot(a, p), 0.0) * a; p -= 2.0 * max(dot(b, p), 0.0) * b; p.x = abs(p.x);
  return vec4(p.x, p.y - tip, s * 0.587785, s * 0.809017 - tip);
}
// Triangle, ring, shutter, part of a circle and bar: the light, or the solid piece that carries it. The first three are
// the same all the way round, so it's enough to know one of their 3 or 8 parts, the one that points up. A part of a
// circle is a ring with one gap, and a bar is one side of a triangle.
float rounded(vec2 p, float s, vec4 f, bool solid) {
  const float mid = 0.1525, thin = 0.2075;
  bool shutter = f.x > 5.5 && f.x < 6.5, single = f.x > 6.5;
  float r = max(length(p), 1e-4), part = shutter ? 0.7853982 : single ? 6.2831853 : 2.0943951, round_ = atan(p.x, p.y), a = mod(round_ + 0.5 * part, part) - 0.5 * part;
  if (f.x > 4.5 && f.x < 7.5 && !shutter) {
    a = abs(a);
    if (solid) return max(abs(r - s - mid) - thin, 0.02 - r * sin(clamp(a - f.y, -1.5, 1.5)));
    return a > f.y ? abs(r - s) : length(r * vec2(sin(a), cos(a)) - s * vec2(sin(f.y), cos(f.y)));
  }
  vec2 q = r * vec2(sin(a), cos(a));
  if (shutter) { // its blades end in lines that run on from the sides of the opening to the rim. d: how far outside the nearest one
    float b = acos(min(1.0, s / r)), d = r * cos(b + mod(round_ - b + 0.5 * part, part) - 0.5 * part) - s;
    if (solid) return max(max(s - 0.055 - q.y, r - f.y - 0.08), 0.045 - abs(d + 0.11)); // with a gap along every line
    return min(length(vec2(max(abs(q.x) - 0.4142136 * s, 0.0), q.y - s)), length(vec2(d, max(r - f.y, 0.0) + max(s - r, 0.0))));
  }
  return solid ? max(abs(q.y - s - mid) - thin, single ? abs(q.x) - f.y - 0.06 : r - 2.0 * s - 0.42) : length(vec2(max(abs(q.x) - f.y, 0.0), q.y - s));
}
float outline(vec2 p, float s, vec4 f) {
  if (f.x > 3.5) return rounded(p, s, f, false);
  if (f.x > 2.5) {
    vec4 t = starred(p, s, f.y);
    return length(t.xy - t.zw * clamp(dot(t.xy, t.zw) / dot(t.zw, t.zw), 0.0, 1.0));
  }
  if (f.x < 0.5) { vec2 q = abs(p) - s; return abs(length(max(q, 0.0)) + min(max(q.x, q.y), 0.0)); }
  if (f.x > 1.5) { // one bracket, the other is its mirror image
    p = abs(p); p.x -= f.y;
    return min(length(p - vec2(s, min(p.y, s))), length(p - vec2(clamp(p.x, 0.0, s), s)));
  }
  p.y = abs(p.y); p.x -= s; // the tip points outwards, the arms reach back
  return length(p - f.yz * clamp(dot(p, f.yz), 0.0, 1.45 * s));
}
// A neon tube: a hot core that never gets thinner than a pixel, and its glow.
vec3 tube(float d, float w, float soft, vec4 l, float air) { // air: how much of the glow
  float r = max(w, soft * 0.6), core = ramp(r + soft, r - soft, d) * w / r;
  float halo = air * glow * 0.36 * exp(-d * 10.0);
  return l.rgb * (core * 2.4 + halo * 1.6) + vec3(core * (0.12 + 0.9 * l.a) * dot(l.rgb, vec3(0.5)));
}
// The wide, soft part of the glow hangs in the air. It's kept apart, because over black it looks like tinted glass.
vec3 haloed(float d, vec4 l) { return l.rgb * glow * 0.067 * exp(-d * 2.6); }
float box(vec2 p, vec2 b) { vec2 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); }
// The solid piece that carries a light, seen from the front: it lies behind the tube and along its outside, so it
// stays clear of the catwalk too. A chevron's is one V that bends along, a square's is two halves, each an L, and
// every bracket has its own. A star's is one piece, with its tips cut off.
const float BACK = 0.36;
float housing(vec2 p, float s, vec4 f) {
  float mid = (BACK - 0.055) * 0.5, thin = (BACK + 0.055) * 0.5;
  if (f.x > 3.5) return rounded(p, s, f, true);
  if (f.x > 2.5) { vec4 t = starred(p, s, f.y); float d = abs(dot(t.xy, normalize(vec2(-t.w, t.z))) - mid); return max(d - thin, t.y - 0.4); }
  if (f.x < 0.5) {
    vec2 q = abs(p) - s;
    return max(abs(max(q.x, q.y) - mid) - thin, 0.018 - abs(p.x + p.y) * 0.7071);
  }
  if (f.x > 1.5) { p = abs(p); p.x -= f.y; return max(abs(max(p.x, p.y) - s - mid) - thin, 0.012 - p.x); }
  p.y = abs(p.y); p.x -= s;
  vec2 u = vec2(dot(p, f.yz), dot(p, vec2(f.z, -f.y))); // along the arm, and outwards
  return box(u - vec2(0.725 * s - 2.0, mid), vec2(0.725 * s + 2.0, thin)); // too long at the tip, where the halves meet
}
// The hall: big blocks that hang still, left, right and overhead, between one light and the next.
float hall(vec2 p, float id) {
  float side = away == 0.0 ? step(0.0, p.x) : step(away, 0.0), a = hash(vec2(side + 3.0, id)), b = hash(vec2(side + 9.0, id)), c = hash(vec2(17.0, id));
  float walls = box(vec2((away == 0.0 ? abs(p.x) : -away * p.x) - 4.3 - 0.9 * a, p.y - 3.0 * b + 0.6), vec2(0.75, 1.1 + 1.3 * a));
  if (over < 0.5) return walls;
  return min(walls, box(p - vec2(2.4 * c - 1.2, 4.2 + 0.7 * b), vec2(1.0 + 1.3 * c, 0.4)));
}
// Goes through a slab from t0 to t1 until it touches a block. Gives where, or -1. And for a front, how far from its edge.
${[["meetBack", `q.y -= ${MIDDLE.toFixed(2)}; q = vec2(c.x * q.x + c.y * q.y, c.x * q.y - c.y * q.x); d = housing(q, s, f);`], ["meetHall", "d = hall(q, f.w);"]].map(([name, what]) => `vec2 ${name}(vec3 from, vec3 ray, float t0, float t1, vec2 c, float s, vec4 f) {
  float t = max(t0, 0.02), side = length(ray.xy) + 1e-3, d = 0.0;
  vec2 found = vec2(-1.0);
  for (int k = 0; k < steps; k++) { // no return in here: some graphics drivers then lose count in the loop around it
    if (found.x < 0.0 && t <= t1) {
      vec2 q = (from + ray * t).xy; ${what}
      if (d < 0.004) found = vec2(t, k == 0 ? -d : -1.0); // touched at once: the front. Later: a side.
      t += 0.85 * d / side + 0.001;
    }
  }
  return found;
}`).join("\n")}
// Where a ray passes one of the two light tracks, and what it sees there. Every line runs straight along the row, so
// how close a ray gets to it can be seen from the front.
vec4 track(vec3 from, vec3 ray, float side, float pixel) {
  vec2 mid = vec2(side * ${TRACK[0].toFixed(2)}, ${TRACK[1].toFixed(2)});
  float flat_ = max(dot(ray.xy, ray.xy), 1e-7), t = max(dot(mid - from.xy, ray.xy) / flat_, 0.05);
  float z = from.z + ray.z * t, fade = exp(-t * 0.03) * (1.0 - ramp(24.0, 48.0, z)), run = 0.0, light = 0.0;
  if (fade < 0.002 || length(from.xy + ray.xy * t - mid) > 2.0) return vec4(0.0, 0.0, 0.0, 1e9);
  for (int i = 0; i < 6; i++) { float d = (z - kicks[i].x * 35.0) / 2.6; run += kicks[i].y * exp(-d * d); } // kicks run along
  float piece = mix(1.0, ramp(-0.12, 0.12, sin((z + travel) * 1.42800) + 0.2), dash);
  for (float k = 0.0; k < beam.z; k++) {
    float a = beam.x + ring * k * 6.28318 / beam.z;
    vec2 c = vec2(cos(a), sin(a)) * beam.y * mix(k - 0.5 * (beam.z - 1.0), 1.0, ring); c.x *= side;
    float near = max(dot(mid + c - from.xy, ray.xy) / flat_, 0.05), d = length(from.xy + ray.xy * near - mid - c);
    if (softly > 0.5) light += 0.24 * exp(-d * d * 22.0) + 0.3 * exp(-d * d * 220.0);
    else { float soft = t * pixel, w = max(0.014, soft * 0.6); light += ramp(w + soft, w - soft, d) * 0.014 / w * 1.5 + 0.09 * exp(-d * 11.0); }
  }
  vec3 tint = side < 0.0 ? one : two;
  return vec4((tint * 1.7 + 0.12) * light * piece * (0.6 + 1.3 * run) * fade * (0.75 + 0.5 * noise(vec2(z * 0.5 - time * 0.6, side))) * beam.w, t);
}
// The monolith, a small block on the end of the catwalk. Gives how far away it is, and which side: 1 the front, 0 another.
const vec3 STONE = vec3(0.95, 1.7, 0.4), STANDS = vec3(0.0, 1.54, 33.4); // while it rises, only its lower part is there
vec2 stone(vec3 from, vec3 ray) {
  vec3 a = (STANDS - from) / ray, b = abs(STONE / ray), n = a - b, f = a + b;
  float low_ = (STANDS.y - STONE.y - from.y) / ray.y, high = low_ + 2.0 * STONE.y * mono / ray.y;
  n.y = min(low_, high); f.y = max(low_, high);
  float t = max(max(n.x, n.y), n.z);
  return t > 0.0 && t < min(min(f.x, f.y), f.z) ? vec2(t, step(t, n.z)) : vec2(1e9, 0.0);
}
// Both tracks, straight on and in a mirror: colours, and how far away. Worked out once, because every copy of that
// makes the shader slower to start.
mat4x3 passed; vec4 passedAt; float done = 0.0;
vec3 upTo(float t) { // what lies between the last place asked for and t
  vec3 sum = passed * (step(vec4(done), passedAt) * (1.0 - step(vec4(max(t, done)), passedAt)));
  done = max(t, done);
  return sum;
}
void main() {
  vec2 at = (2.0 * gl_FragCoord.xy - size) / size.y;
  vec3 ray = turn * normalize(vec3(at, zoom));
  float pixel = 2.0 / (size.y * zoom);
  float deck = ray.y < -1e-4 && eye.y > 0.0 ? -eye.y / ray.y : 1e9; // where the ray meets the catwalk's height
  vec3 hit = eye + ray * deck;
  float ends = mono > 0.001 ? STANDS.z - STONE.z : 1e9; // the catwalk runs into the monolith
  bool on = deck < 1e8 && abs(hit.x) < WIDE && hit.z < ends;
  bool body = false; // its sides and its underside, only seen from outside
  if (far > 0.5 && !on) {
    float a = (-sign(ray.x) * WIDE - eye.x) / ray.x, b = eye.y < 0.0 && ray.y > 0.0 ? (-DEEP - eye.y) / ray.y : -1.0;
    vec3 p = eye + ray * a, q = eye + ray * b;
    if (a > 0.0 && p.y < 0.0 && p.y > -DEEP && p.z < ends) { body = on = true; deck = a; hit = p; }
    else if (b > 0.0 && abs(q.x) < WIDE && q.z < ends) { body = on = true; deck = b; hit = q; }
  }
  float gone = far > 0.5 ? ramp(20.0, 42.0, hit.z) : 0.0; // from outside, the far end dissolves in the dark
  float kind = body ? 3.0 : hit.z < front ? kinds.x : kinds.y;
  bool glass = on && kind > 1.5 && kind < 2.5, water = on && kind > 0.5 && kind < 1.5, solid_ = on && kind > 2.5;
  // Below the catwalk there can be water too. That makes two mirrors, and a ray meets one of them at most.
  bool low = !on && sea > 0.01 && ray.y < -0.004;
  float turnAt = on ? deck : low ? -(eye.y + 4.2) / ray.y : 1e9;
  vec3 at0 = eye + ray * turnAt, to2 = vec3(ray.x, -ray.y, ray.z);
  if (water || low) { // waves tilt the mirror, and every kick sends rings down the catwalk
    vec2 w = at0.xz + vec2(0.0, travel);
    vec2 tilt = vec2(sin(w.x * 5.0 + 1.7 * sin(w.y * 1.9 + time) + time * 1.3) + 0.6 * sin(w.x * 11.0 - w.y * 3.0 - time * 1.9), sin(w.y * 4.3 + 1.3 * sin(w.x * 2.7 - time * 0.8) - time * 1.6) + 0.6 * sin(w.y * 9.7 + w.x * 4.0 + time * 2.3)) * (low ? 0.018 : 0.009);
    if (water) for (int i = 0; i < 6; i++) { float d = length(vec2(at0.x, at0.z - 3.0)) - kicks[i].x * 7.0; tilt += 0.09 * kicks[i].y * sin(d * 9.0) * exp(-d * d * 2.5 - kicks[i].x * 1.2); }
    to2.xy += tilt * waves * min(1.0, 6.0 / turnAt); to2.y = max(to2.y, 0.002);
  }
  vec3 from2 = at0 - to2 * turnAt;
  vec3 mist = vec3(0.0), all = vec3(0.0), both = mix(one, two, 0.5);

  // What the catwalk adds: dark glass with seams, and a light along both edges that kicks run down.
  vec3 floor_ = vec3(0.0);
  if (deck < 60.0) {
    float fade = exp(-deck * 0.06), soft = deck * pixel, run = 0.0;
    for (int i = 0; i < 6; i++) { float d = (hit.z - kicks[i].x * 35.0) / 2.2; run += kicks[i].y * exp(-d * d); }
    if (on && !body) {
      float seam = abs(fract((hit.z + travel) / 1.1) - 0.5) * 1.1, wide = 0.008 + soft / max(-ray.y, 0.05);
      floor_ += both * (0.012 + 0.0032 * ramp(wide, 0.0, seam) / wide + 0.05 * run) * fade;
    }
    float rim = abs(abs(hit.x) - WIDE);
    if (body) { rim = (rim * abs(ray.y) + max(0.0, min(-hit.y, hit.y + DEEP)) * abs(ray.x)) / length(ray.xy); floor_ += both * 0.01 * fade; }
    else if (far > 0.5) rim *= -ray.y / length(ray.xy);
    floor_ += tube(rim, far > 0.5 ? 0.022 : 0.012, soft, vec4(mix(one, two, step(0.0, hit.x)) * (0.35 + 1.5 * run), 0.3 * run), 1.0) * fade;
    floor_ += haloed(rim, vec4(mix(one, two, step(0.0, hit.x)) * (0.35 + 1.5 * run), 0.0)) * fade;
    if (on && !body) floor_ += both * 0.9 * exp(-pow((hit.z - front) * 2.5, 2.0)) * fade; // where the new floor has got to
  }
  floor_ *= 1.0 - gone;
  // Mirrors reflect best at a flat angle.
  float shine = mirror * mix(0.42, 1.0, pow(1.0 - min(1.0, -ray.y), 3.0)), left = 1.0; // how much light still gets through
  float under = low ? sea * mix(0.6, 1.0, pow(1.0 - min(1.0, -ray.y), 3.0)) : 0.0;
  // From outside, water below shows the underside of the catwalk too.
  float roof = 1e9, lost = 0.0; vec3 above = vec3(0.0);
  if (low && far > 0.5 && to2.y > 0.0) {
    roof = (-DEEP - from2.y) / to2.y;
    float x = from2.x + to2.x * roof, z = from2.z + to2.z * roof;
    above = tube(abs(abs(x) - WIDE) * to2.y / length(to2.xy), 0.022, roof * pixel * 1.6, vec4(mix(one, two, step(0.0, x)) * 0.4, 0.0), 1.0) * exp(-roof * 0.06);
    lost = z > ends ? 1.0 : ramp(20.0, 42.0, z); above *= 1.0 - lost;
    if (abs(x) > WIDE) roof = -roof; // only its glow, it hides nothing
  }
  bool past = false, sunk = false, met = false;
  // Where sticks stand in the water or the haze they light it up, and rings run out from where one landed.
  vec3 feet = vec3(0.0);
  if (ray.y < -0.015 && (!on || glass)) {
    float t = -(eye.y + (low ? 4.2 : 3.2)) / ray.y; vec2 p = (eye + ray * t).xz;
    for (int i = 0; i < 10; i++) {
      float d = length(p - rings[i].xy), r = d - rings[i].w * 4.0;
      feet += mix(one, two, step(0.0, -rings[i].x)) * (rings[i].z * exp(-d * 1.6) + 0.5 * exp(-r * r * 9.0 - rings[i].w * 2.0)) * exp(-t * 0.045);
    }
    feet *= low ? 1.0 : min(1.0, haze * 1.5);
  }
  for (int i = 0; i < 4; i++) {
    bool back = i > 1;
    passed[i] = vec3(0.0); passedAt[i] = 1e9;
    if (beam.w < 0.002 || (back && !on && !low)) continue;
    vec4 a = track(back ? from2 : eye, back ? to2 : ray, i % 2 == 0 ? -1.0 : 1.0, pixel);
    if (back ? a.w >= turnAt : a.w < turnAt || glass) { passed[i] = a.rgb * (back && glass ? 0.35 * shine : 1.0); passedAt[i] = back && glass ? deck : a.w; }
  }
  // From near to far: each light, the blocks that carry it, and the hall behind it.
  // Everything about a layer is read once, at the start, and the number of them comes from outside. Some graphics drivers
  // lose count otherwise, and mix up the layers.
  for (int i = 0; i < count; i++) {
    if (left <= 0.02 || ray.z < 0.02) break;
    vec4 at_ = layer[i], lamp = light[i], shape = form[i], pole = stick[i], flow = pour[i]; vec3 stands = stuck[i]; float solid = there[i];
    float t = (at_.x - eye.z) / ray.z;
    if (!past && t > deck) { past = true; all += upTo(deck) * left; all += floor_ * left; if (on) left *= mix(body ? 0.0 : glass ? 0.75 : solid_ ? 0.3 * shine : shine, 1.0, gone); }
    if (low && !sunk && t > turnAt) { sunk = true; all += upTo(turnAt) * left; all += (both * 0.006 + feet) * left; left *= under; }
    if (sunk && !met && t > abs(roof)) { met = true; if (roof > 0.0) all += upTo(roof) * left; all += above * left; if (roof > 0.0) left *= lost; }
    bool seen = on ? past && !glass : sunk; // in a mirror everything is upside down
    vec3 from = seen ? from2 : eye, to = seen ? to2 : ray;
    float soft = t * pixel, end = on && !past ? deck : low && !sunk ? turnAt : 1e9; // what's under a floor is hidden, or seen in the next round
    vec2 c = at_.yz;
    // The black piece behind the tube. It swallows most of the glow, or it wouldn't look black.
    vec2 back = blocks.x > 0.5 && t + 0.53 * SLIM / ray.z > 0.05 ? meetBack(from, to, t + 0.03 * SLIM / ray.z, t + 0.53 * SLIM / ray.z, c, at_.w, shape) : vec2(-1.0);
    if (back.x > end) back.x = -1.0;
    if (t > 0.05) {
      vec3 p = from + to * t;
      if (seen) soft += (solid_ ? 0.16 : 0.012) * max(0.0, on ? p.y : p.y + 4.2) * (on ? 1.0 : 0.4);
      vec2 q = p.xy - vec2(0.0, ${MIDDLE.toFixed(2)}); q = vec2(c.x * q.x + c.y * q.y, c.x * q.y - c.y * q.x);
      // In loops, because the shape's code is copied to wherever it's called, and copies make the shader slower to start.
      vec3 near = vec3(0.0); // here, and a little to the side and up
      for (int k = 0; k < (far > 0.5 ? 3 : 1); k++) near += vec3(k == 0, k == 1, k == 2) * outline(q + 0.002 * vec2(k == 1, k == 2), at_.w, shape);
      float off = near.x, other = 1e9;
      bool twice = glass && past; // glass lets you look through, and still reflects a little
      vec2 also = vec2(0.0); float slip = 0.0;
      if (far > 0.5) { // from the side: where the ray comes closest to the light, instead of where it goes through its plane
        vec2 g = near.yz - off, dir = vec2(c.x * to.x + c.y * to.y, c.x * to.y - c.y * to.x);
        float lean = dot(dir, g / max(length(g), 1e-6)), go = -off * lean / (to.z * to.z + lean * lean);
        also = q + dir * go; slip = to.z * go;
      }
      if (twice) { p = from2 + to2 * t; q = p.xy - vec2(0.0, ${MIDDLE.toFixed(2)}); q = vec2(c.x * q.x + c.y * q.y, c.x * q.y - c.y * q.x); }
      for (int k = 0; k < 2; k++) {
        if (k == 0 ? far < 0.5 : !twice) continue;
        float d = outline(k == 0 ? also : q, at_.w, shape);
        if (k == 0) off = min(off, length(vec2(d, slip))); else other = d;
      }
      all += tube(off, thick, soft, lamp, back.x > 0.0 ? 0.07 : 1.0) * left * exp(-t * 0.045);
      mist += haloed(off, lamp) * left * exp(-t * 0.045);
      if (twice) all += tube(other, thick, soft, lamp, 1.0) * left * 0.35 * shine * exp(-t * 0.045);
    }
    for (int k = 0; k < 2; k++) {
      if (k == 1 && stands.z > 0.5) { // a stick, in the gap between the two: black, with a light inside
        vec3 foot = vec3(pole.x, -4.2, at_.x + 0.74 * SLIM), up = vec3(pole.yz, 0.0), w = from - foot;
        float b = dot(to, up), e = dot(w, up), s = clamp((e - b * dot(w, to)) / (1.0 - b * b), pole.w - 3.6, pole.w + stands.x);
        vec3 p = foot + up * s;
        float tt = dot(p - from, to), d = length(from + to * tt - p), fine = tt * pixel;
        if (tt > 0.05 && tt < end && d < 2.0 && !(seen && tt < turnAt) && !(low && p.y < -4.2)) {
          float veil = mix(ramp(-7.0, -3.0, p.y), 1.0, low ? 1.0 : 0.0), down = (pole.w + stands.x - s) / stands.x;
          vec2 q = (down - vec2(kicks[0].x, kicks[1].x) * 1.8) / 0.09; q = exp(-q * q); // the last two kicks run down into the ground
          float run = kicks[0].y * q.x + kicks[1].y * q.y, wide = max(thick * 1.1, fine * 0.6);
          float body = ramp(0.13 * SLIM + fine, 0.13 * SLIM - fine, d) * veil;
          if (body > 0.0) all += upTo(tt) * left;
          float lit = 0.07 + 0.75 * ramp(0.04, -0.04, down - flow.w) + 0.8 * run, core = ramp(wide + fine, wide - fine, d) * thick * 1.1 / wide;
          all += (flow.rgb * (lit * (core * 2.4 + glow * (0.35 * exp(-d * 10.0) + 0.067 * exp(-d * 2.6))) + 0.05 * ramp(0.03 + fine, 0.0, abs(d - 0.11 * SLIM))) + core * lit * (0.06 + 0.1 * run)) * veil * exp(-tt * 0.045) * left;
          left *= 1.0 - body; mist *= 1.0 - 0.85 * body;
        }
      }
      if ((k == 0 ? blocks.x : blocks.y) < 0.5) continue;
      float t0 = t + (k == 0 ? 0.03 : 0.95) * SLIM / ray.z, t1 = t0 + (k == 0 ? 0.5 : 0.95) * SLIM / ray.z;
      if (t1 < 0.05) continue;
      vec2 m = k == 0 ? back : meetHall(from, to, t0, t1, c, at_.w, shape);
      if (m.x < 0.0 || m.x > end) continue;
      all += upTo(m.x) * left; // what's in front of it
      vec3 p = from + to * m.x;
      vec2 q = p.xy - vec2(0.0, ${MIDDLE.toFixed(2)}); q = vec2(c.x * q.x + c.y * q.y, c.x * q.y - c.y * q.x);
      float d = outline(q, at_.w, shape), deep = clamp(p.z - at_.x, 0.0, 2.0), fine = m.x * pixel, lit;
      if (k == 0) lit = m.y >= 0.0 ? 0.008 * exp(-d * 5.0) : 0.02 * exp(-d * 3.0 - deep * 4.0);
      else lit = (m.y >= 0.0 ? 0.16 : 0.10) / (1.0 + 0.9 * d * d + 0.5 * deep);
      if (m.y >= 0.0) lit += (k == 0 ? 0.22 * exp(-d * 2.2) : 0.35 / (1.0 + d * d)) * ramp(0.016 + fine, 0.0, m.y) * 0.016 / (0.016 + fine); // edges catch the light
      // nothing shines through, only the very last one is still fading in
      all += (both * (k == 0 ? 0.004 : 0.016) * (1.0 - exp(-m.x * 0.05)) * (0.5 + energy) + lamp.rgb * lit * exp(-m.x * 0.045) + both * (k == 0 ? 0.0008 : 0.003)) * solid * left;
      left *= 1.0 - solid;
      if (k == 0) mist *= 1.0 - 0.85 * solid;
    }
  }
  // The monolith, straight on or in a mirror. The tracks end at it.
  if (mono > 0.001 && left > 0.02) {
    bool seen = !glass && turnAt < 1e8 && eye.z + ray.z * turnAt < STANDS.z - STONE.z;
    vec3 from = seen ? from2 : eye, to = seen ? to2 : ray;
    float power = 1.0; vec2 slab = stone(from, to);
    if (seen) power = on ? (past ? 1.0 : solid_ ? 0.3 * shine : shine) : sunk ? 1.0 : under; // what the mirror takes away
    float t = (STANDS.z - STONE.z - from.z) / to.z, fine = t * pixel;
    vec2 tall = vec2(STONE.x, STONE.y * mono), q = from.xy + to.xy * t - STANDS.xy; float top = STONE.y * (2.0 * mono - 1.0);
    q.y += STONE.y - tall.y;
    bool face = slab.x < 1e8, front_ = slab.y > 0.5;
    vec3 look = both * 0.05 * exp(-max(box(q, tall), 0.0) * 1.6) * mono * (0.6 + edge) * step(0.0, to.z); // a faint light behind it
    if (face) {
      all += upTo(slab.x) * left;
      vec3 p = from + to * slab.x - STANDS;
      look = both * (front_ ? 0.004 : 0.012);
      float rim = front_ ? -box(p.xy + vec2(0.0, STONE.y - tall.y), tall) : min(STONE.z - abs(p.z), top - p.y);
      look += both * (0.10 + 0.5 * edge) * ramp(0.05 + fine, 0.0, rim);
      if (front_) {
        float row = (p.y + 1.5) / 0.25, id = floor(row), v = id > -0.5 && id < 11.5 ? rows[int(id)] : 0.0; // the lines stay where they are
        float line = ramp(0.04 + fine, 0.04 - fine, abs(fract(row) - 0.5) * 0.25) * 0.04 / max(0.04, fine * 0.7) * ramp(fine, -fine, abs(p.x) - 0.05 - 0.7 * v);
        look += mix(one, two, ramp(-0.7, 0.7, p.x)) * line * (0.35 + 1.5 * v);
      }
    }
    all += look * power * left;
    if (face) left *= seen && !past && !sunk ? 1.0 - power : 0.0;
  }
  all += upTo((on && !past) || (low && !sunk) ? turnAt : 1e8) * left; // the rest of the tracks
  if (!past) all += floor_ * left;
  // Sky and void, behind everything. The haze lies in two sheets far below.
  if (low && !sunk) { all += (both * 0.006 + feet) * left; left *= under; }
  if (low && !met && roof < 1e8) { all += above * left; if (roof > 0.0) left *= lost; }
  if (on && !glass) left *= gone;
  if ((!on || glass || gone > 0.0) && left > 0.02) {
    vec3 sky = both * (0.028 * exp(-abs(ray.y + 0.02) * 5.0)) * (0.5 + energy);
    for (int i = 0; i < 2; i++) {
      float deep = i == 0 ? 3.2 : 7.0;
      if (ray.y > -0.015 || haze < 0.005) break;
      float t = -(eye.y + deep) / ray.y; vec3 p = eye + ray * t;
      float c = cloud(p.xz * (i == 0 ? 0.22 : 0.13) + vec2(time * 0.05, travel * 0.12 + time * 0.03));
      c = ramp(0.32, 0.85, c) * exp(-t * 0.045) * exp(-abs(p.x) * 0.09);
      sky += mix(one, two, ramp(-6.0, 6.0, p.x + 4.0 * sin(p.z * 0.15))) * c * haze * (i == 0 ? 0.42 : 0.6);
    }
    all += (sky + (low ? vec3(0.0) : feet)) * left;
  }
  all += mist + (both * 0.6 + 0.4) * flash;
  all = 1.0 - exp(-all * 1.25);
  all = pow(all, vec3(1.0 / 2.2)) * (1.0 - 0.22 * dot(at * vec2(size.y / size.x, 1.0), at * vec2(size.y / size.x, 1.0)));
  colour = vec4(all + (hash(gl_FragCoord.xy + fract(time) * 61.0) - 0.5) / 160.0, 1.0); // a little noise, or dark parts show bands
}`;
let CORNERS = `#version 300 es
out vec2 uv; void main() { uv = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.0; gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0); }`;
let SHEET = `#version 300 es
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
/** For automatic quality: fewer pixels while frames come too slowly. If that doesn't help, it isn't the drawing. */
function suited(v, s, pixels) {
  let q = s.fit;
  if (!q || q.pixels !== pixels) q = s.fit = { pixels, size: 1, frames: 0, time: 0, before: 0, tries: 0, done: false };
  if (q.done || v.dt > 0.5) return q.size; // a hidden window, not a slow one
  q.frames++; q.time += v.dt;
  if (q.time < 1.5 || q.frames < 8) return q.size;
  const each = q.time / q.frames;
  q.frames = q.time = 0;
  if (++q.tries === 1) return q.size; // the first moments are always slow
  if (q.before && each > q.before * 0.95) { q.size = q.last; q.done = true; }
  else if (each > 1 / 52 && q.size > 0.5) { q.before = each; q.last = q.size; q.size = Math.max(0.5, q.size * 0.8); }
  else q.before = 0;
  return q.size;
}
function show(v, m) {
  stage ??= opening();
  const s = stage;
  direct(v, m, s);
  const o = s.set;
  const [cw, ch] = [v.canvas.width, v.canvas.height];
  if (!cw || !ch) return;
  const [scale, most] = { auto: [suited(v, s, cw * ch), 3.7e6], sharp: [1, 8e6], balanced: [1, 2.1e6], light: [0.7, 7e5] }[QUALITY], size = Math.min(scale, Math.sqrt(most / (cw * ch)));
  const [w, h] = [Math.max(2, Math.round(cw * size)), Math.max(2, Math.round(ch * size))], aspect = w / h;
  const small = smaller(w, h, w === cw && h === ch), { p, at } = kit.show;
  gl.bindFramebuffer(gl.FRAMEBUFFER, small);
  gl.viewport(0, 0, w, h);
  gl.useProgram(p);

  const out = !!outside[s.shot], zoom = Math.max(1.6 * Math.min(1, 0.25 + aspect * 0.75), out ? aspect * 0.75 : 0) * (1 + 0.03 * s.hit - 0.12 * s.burst + 0.12 * s.wind);
  let [x, y, yaw, pitch, roll, z] = s.cam; const sway = (1 - 0.5 * s.energy) * o.waves;
  x += s.roam[0]; y += s.roam[1]; z += s.roam[2]; yaw += s.roam[3]; pitch += s.roam[4]; roll += s.roam[5];
  if (!out) { x = clamp(x, -0.9, 0.9); y = clamp(y, 0.35, 1.6); }
  if (out) { // drifts along, and never looks back, however wide the panel is
    const drift = STAGE === "still" ? 0.2 : 1;
    z += 1.1 * drift * Math.sin(s.time * 0.17); y += 0.35 * drift * Math.sin(s.time * 0.13 + 1);
    const most = (half) => Math.max(0, 1.47 - Math.atan(half));
    yaw = clamp(yaw, -most(aspect / zoom), most(aspect / zoom)); pitch = clamp(pitch, -most(1 / zoom), most(1 / zoom));
  }
  const [a, b, c] = [yaw + 0.03 * Math.sin(s.time * 0.19) * sway, pitch + 0.015 * Math.sin(s.time * 0.23 + 1) * sway, roll + 0.03 * Math.sin(s.time * 0.13 + 2) * o.waves];
  const [cy, sy, cp, sp, cr, sr] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b), Math.cos(c), Math.sin(c)];
  const right = [cy, 0, -sy], ahead = [sy * cp, sp, cy * cp], up = [-sy * sp, cp, -cy * sp];
  gl.uniformMatrix3fv(at("turn"), false, [...right.map((r, i) => r * cr + up[i] * sr), ...up.map((u, i) => u * cr - right[i] * sr), ...ahead]);
  gl.uniform3f(at("eye"), x + 0.12 * Math.sin(s.time * 0.21) * sway, y + 0.08 * Math.sin(s.time * 0.16) * o.waves, z);
  gl.uniform2f(at("size"), w, h);
  gl.uniform2f(at("kinds"), floors.indexOf(s.floor), floors.indexOf(s.floorWas));
  const f = { zoom, softly: s.beam.look === "soft" ? 1 : 0, ring: s.beam.ring, dash: s.beam.dash, far: out ? 1 : 0, away: out && s.shot !== "above" ? Math.sign(x) : 0, over: s.shot === "above" ? 0 : 1, time: s.time % 3600, travel: ((s.id - LAYERS + s.travel) * GAP) % 1100,
    thick: 0.032 * o.thick, glow: o.glow * (out ? 1.2 : 1), mirror: o.mirror, haze: o.haze * s.haze * s.fog * (0.7 + 0.5 * s.hit + 0.3 * s.breath), sea: s.sea * o.mirror, waves: o.waves, front: s.floorAt * 26, flash: o.flash * s.flash * 1.2, energy: s.energy };
  for (const name in f) gl.uniform1f(at(name), f[name]);
  const grey = (c) => blend(c, Array(3).fill(0.3 * c[0] + 0.55 * c[1] + 0.15 * c[2]), 0.65 * s.wind); // colour drains before a drop
  const one = grey(s.one), two = grey(s.two), layers = [], lights = [], forms = [], theres = [];
  for (const l of s.layers) {
    const col = scenes[l.kind].shape ? (l.id % 2 ? one : two) : l.id % 6 < 3 ? one : two, there = l.there;
    layers.push(l.z, Math.cos(l.angle), Math.sin(l.angle), l.size);
    lights.push(...col.map((q) => q * l.light * (out ? 1.35 : 1)), l.white);
    forms.push(scenes[l.kind].shape, ...(l.kind === "bracket" ? [l.gap, 0] : scenes[l.kind].shape >= 3 ? [l.tip, 0] : [-Math.cos(l.half), Math.sin(l.half)]), l.id % 97);
    theres.push(there);
  }
  gl.uniform4fv(at("layer"), layers); gl.uniform4fv(at("light"), lights); gl.uniform4fv(at("form"), forms); gl.uniform1fv(at("there"), theres); gl.uniform4fv(at("beam"), s.beam.line);
  gl.uniform2f(at("blocks"), BLOCKS === "both" || BLOCKS === "lights" ? 1 : 0, BLOCKS === "both" || BLOCKS === "hall" ? 1 : 0);
  gl.uniform3fv(at("one"), one); gl.uniform3fv(at("two"), two);
  // The sticks and the monolith's lines each follow a part of the sound, low notes first.
  const heard = v.bars(8), fast = Math.min(v.dt, 0.1);
  s.bands = s.bands.map((x, i) => x + ((heard[i] || 0) - x) * ease(heard[i] > x ? 20 : 5, fast));
  v.bars(12).forEach((x, i) => (s.rows[i] += (x - s.rows[i]) * ease(x > s.rows[i] ? 20 : 5, fast)));
  const poles = [], pours = [], stuck = [];
  s.layers.forEach((l, i) => {
    const k = l.stick, there = k && k.there;
    poles.push(...(there ? [k.foot * -k.side, Math.cos(k.angle) * k.side, Math.sin(k.angle), k.shift] : [0, 0, 1, 0]));
    pours.push(...(k?.side > 0 ? two : one), 0.12 + 0.88 * clamp(s.bands[i % 8]));
    stuck.push(there ? k.long : 1, there && k.hit !== null ? s.time - k.hit : 99, there ? 1 : 0);
  });
  const rings = s.layers.filter((l) => l.stick && l.stick.hit !== null).slice(0, 10).flatMap(({ stick: k, z }) => [(k.foot + (s.sea > 0.01 ? 0 : -1 / Math.tan(k.angle))) * -k.side, z + 0.74 * SLIM, k.out === null ? 0.12 + 0.12 * s.energy : 0, s.time - k.hit]);
  while (rings.length < 40) rings.push(99, 99, 0, 99);
  gl.uniform4fv(at("rings"), rings); gl.uniform4fv(at("stick"), poles); gl.uniform4fv(at("pour"), pours); gl.uniform3fv(at("stuck"), stuck); gl.uniform1fv(at("rows"), s.rows);
  gl.uniform1f(at("mono"), smooth(s.risen)); gl.uniform1f(at("edge"), 0.25 * s.hit + 0.8 * s.burst);
  gl.uniform1i(at("count"), LAYERS); gl.uniform1i(at("steps"), out ? 28 : 9);
  gl.uniform2fv(at("kicks"), Array.from({ length: 6 }, (_, i) => (s.kicks[i] ? [s.time - s.kicks[i].at, s.kicks[i].power] : [99, 0])).flat());
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (small) {
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, small); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
    gl.blitFramebuffer(0, 0, w, h, 0, 0, cw, ch, gl.COLOR_BUFFER_BIT, gl.LINEAR);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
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

/** The debug view needs a canvas of its own: the real one belongs to the graphics card. */
function debugOver(v, m) {
  const c = (kit.paper ??= new OffscreenCanvas(1, 1)), g = c.getContext("2d"), s = stage;
  if (c.width !== v.canvas.width || c.height !== v.canvas.height) { c.width = v.canvas.width; c.height = v.canvas.height; }
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, c.width, c.height);
  g.scale(v.dpr, v.dpr);
  // Light on small dark cards, whatever the player's theme, so the show around them keeps its colours.
  const bright = `rgb(${s.one.map((x) => Math.round(255 * clamp(0.25 + 0.75 * x ** 0.45)))})`;
  const look = { t: v.t, dt: v.dt, w: v.w, h: v.h - 24, wave: v.wave, track: v.track, bars: (n) => v.bars(n), mix: (...a) => v.mix(...a), ink: "#f4f4f6", muted: "#a9a9b4", rule: "#3d3d47", paper: "#0c0c10", accent: bright, danger: "#ff6b6b", card: "rgba(8,8,12,0.62)" };
  g.save(); debug(look, m, g); g.restore();
  const line = `${s.scene} for ${s.since} beats, ${s.long} to the bar, ${s.floor} over ${s.ground}, camera ${s.shot}${s.move ? ` (${s.move})` : ""}, ${s.wish.toFixed(0)}° between layers, spin ${Math.abs(s.whirl).toFixed(1)}× ${s.whirl > 0 ? "anticlockwise" : "clockwise"}, forward ${s.rush.toFixed(1)}×, tracks ${s.beam.look} ${Math.round(s.beam.power * 100)}%, ${Math.round((s.fit?.size ?? 1) * 100)}% sharp`;
  g.font = "11px system-ui, sans-serif";
  const wide = Math.min(v.w - 10, g.measureText(line).width + 14);
  g.fillStyle = look.card; g.fillRect(5, v.h - 23, wide, 18);
  g.fillStyle = look.ink; g.fillText(line, 12, v.h - 10, v.w - 24);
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
