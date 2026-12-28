// STAGE LIGHTS: a concert light show that follows the music.
// Kicks fire the back lights and send a wave down the stage, snares fire the lasers,
// and the tempo decides when the rig turns, swaps colours and moves to another stage.

// --- Stage ---
const STAGE = "auto"; // Stage: auto = Change with the music, gates = Turning gates, prism = Prism, towers = Tower avenue, spectrum = Spectrum hall, halo = Halo arena, warp = Ring tunnel, hive = Hive, kinetic = Kinetic ceiling, helix = Helix, cathedral = Cathedral, cube = Hypercube, festival = Festival, skyline = Skyline, jaws = Jaws, star = Starfall, ocean = Sound ocean, matrix = LED matrix, crystal = Crystal cave, diamond = Diamonds, void = The void, globe = Globe, pyramid = Pyramid, vortex = Vortex, lotus = Lotus, forest = Light forest, rain = Light rain, phoenix = Phoenix, monolith = Monolith, arena = Stadium, cyber = Cyber city, own = Mix my own
const STAY = 32; // Beats before changing stage, 8 to 128, if STAGE is auto or own
const FRAMES = "auto"; // Frames: auto = Automatic, square = Squares, triangle = Triangles, hexagon = Hexagons, circle = Rings, diamond = Double diamonds, star = Stars, arch = Arches, chevron = Chevrons, jaws = Jaws, helix = Helix, cube = Hypercube, globe = Globe, pyramid = Pyramid, vortex = Vortex, lotus = Lotus, halo = Halos overhead, none = None | Automatic goes with the stage, or keeps changing if you mix your own. Choose one to lock it.
const SIDES = "auto"; // Sides: auto = Automatic, towers = Towers, spectrum = Spectrum tubes, blades = Leaning blades, columns = Columns, panels = LED walls, crystals = Crystals, wave = Sound wave, crowd = Crowd with light sticks, skyline = City, forest = Light forest, none = None
const ROOF = "auto"; // Ceiling: auto = Automatic, truss = Moving spotlights, kinetic = Kinetic tubes, rails = Long rails, arches = Crossbars, rain = Falling light, none = None
const REAR = "auto"; // Back of the stage: auto = Automatic, ring = Giant ring, wall = Equaliser wall, burst = Starburst, portal = Portal, wings = Wings, monolith = Monolith, none = Just the glow
const RUNWAY = true; // Runway lights
// --- Genre ---
const GENRE = "auto"; // Tune the show to: auto = The track's genre, off = Nothing, house = House and dance, techno = Techno, trance = Trance, dnb = Drum and bass, bass = Dubstep and trap, synth = Synthwave and electro, pop = Pop, hiphop = Hip-hop, rnb = R&B and soul, funk = Funk and disco, rock = Rock, punk = Punk, metal = Metal, latin = Latin and Afro, reggae = Reggae and dub, lofi = Lo-fi and downtempo, acoustic = Folk and country and blues, jazz = Jazz, classical = Classical, cinema = Soundtracks, ambient = Ambient | Without a genre in the track, as on Spotify and YouTube, it goes by how the music sounds.
const TUNING = 1.5; // How strongly, 0 to 1.5, if GENRE is not off
const FITSTAGE = true; // Pick stages that suit it, if GENRE is not off | When the stage changes with the music.
const FITPAIR = true; // Pick colours that suit it, if GENRE is not off | When every stage gets a new pair.
const LABEL = false; // Show the tuning in the corner
// --- Colours ---
const PALETTE = "shuffle"; // Colours: shuffle = New pair with every stage, classic = Red and blue, neon = Pink and cyan, toxic = Green and violet, ember = Orange and ice, ultra = Violet and gold, aurora = Teal and purple, lava = Red and amber, ocean = Blue and aqua, candy = Pink and lemon, acid = Lime and magenta, royal = Blue and gold, coral = Coral and mint, frost = White and blue, blood = Red and white, mono = White, rainbow = Slow rainbow, theme = Follow my theme, own = Pick my own
const FIRST = "#ff1f3d"; // First colour, if PALETTE is own | Tip: pick Cover to follow the album art.
const SECOND = "#1f7bff"; // Second colour, if PALETTE is own
const DROPS = true; // Switch colours when the beat drops
// --- Lights ---
const MOOD = "auto"; // Mood: auto = Follow the energy, chill = Chill, club = Club, wild = Wild
const PATTERN = "auto"; // Light pattern: auto = Keep changing, run = Running away, swap = Every other one, chase = Chase, pulse = All together, burst = Out from the middle, spark = Random
const LASERS = 0; // Lasers on each side, 0 to 10
const AIM = "auto"; // Laser pattern: auto = Keep changing, fan = Fans, cross = Crossing, sweep = Sweeping together, fence = Fence, web = Web, if LASERS
const SWEEP = 1; // Laser movement, 0 to 3, if LASERS
const BACK = false; // Beams from the back
const BLIND = true; // White blinders on a drop
const BRIGHT = 1; // Brightness, 0.3 to 2
const FLASH = 0.6; // Flash strength, 0 to 1 | Turn down if flashing lights bother you.
// --- Atmosphere (folded) ---
const FLOOR = "auto"; // Floor: panels = Glossy panels, glass = Black glass, water = Water, matte = Matte, void = Bottomless drop, auto = Changes with the stage | Bottomless has nothing below the runway, so frames and towers carry on down.
const MIRROR = 0.6; // Reflections, 0 to 1, if FLOOR is not matte
const HAZE = 0.5; // Haze, 0 to 1
const DUST = true; // Floating dust
// --- Frames to pick from (folded) ---
const F_SQUARE = true; // Squares, if FRAMES is auto
const F_TRIANGLE = true; // Triangles, if FRAMES is auto
const F_HEXAGON = true; // Hexagons, if FRAMES is auto
const F_CIRCLE = true; // Rings, if FRAMES is auto
const F_DIAMOND = true; // Double diamonds, if FRAMES is auto
const F_STAR = false; // Stars, if FRAMES is auto
const F_ARCH = true; // Arches, if FRAMES is auto
const F_CHEVRON = true; // Chevrons, if FRAMES is auto
const F_JAWS = true; // Jaws, if FRAMES is auto
const F_HELIX = true; // Helix, if FRAMES is auto
const F_CUBE = true; // Hypercube, if FRAMES is auto
const F_GLOBE = true; // Globe, if FRAMES is auto
const F_PYRAMID = true; // Pyramid, if FRAMES is auto
const F_VORTEX = true; // Vortex, if FRAMES is auto
const F_LOTUS = true; // Lotus, if FRAMES is auto
const F_HALO = true; // Halos overhead, if FRAMES is auto
const F_NONE = true; // Sometimes nothing, if FRAMES is auto
// --- Sides to pick from (folded) ---
const S_TOWERS = true; // Towers, if SIDES is auto
const S_SPECTRUM = true; // Spectrum tubes, if SIDES is auto
const S_BLADES = true; // Leaning blades, if SIDES is auto
const S_COLUMNS = true; // Columns, if SIDES is auto
const S_PANELS = true; // LED walls, if SIDES is auto
const S_CRYSTALS = true; // Crystals, if SIDES is auto
const S_WAVE = true; // Sound wave, if SIDES is auto
const S_CROWD = false; // Crowd with light sticks, if SIDES is auto
const S_SKYLINE = true; // City, if SIDES is auto
const S_FOREST = true; // Light forest, if SIDES is auto
const S_NONE = true; // Sometimes nothing, if SIDES is auto
// --- Ceilings to pick from (folded) ---
const C_TRUSS = true; // Moving spotlights, if ROOF is auto
const C_KINETIC = true; // Kinetic tubes, if ROOF is auto
const C_RAILS = true; // Long rails, if ROOF is auto
const C_ARCHES = true; // Crossbars, if ROOF is auto
const C_RAIN = true; // Falling light, if ROOF is auto
const C_NONE = true; // Sometimes nothing, if ROOF is auto
// --- Backs to pick from (folded) ---
const B_RING = true; // Giant ring, if REAR is auto
const B_WALL = true; // Equaliser wall, if REAR is auto
const B_BURST = true; // Starburst, if REAR is auto
const B_PORTAL = true; // Portal, if REAR is auto
const B_WINGS = true; // Wings, if REAR is auto
const B_MONOLITH = true; // Monolith, if REAR is auto
const B_NONE = true; // Sometimes nothing, if REAR is auto
// --- Colours to pick from (folded) ---
const P_CLASSIC = true; // Red and blue, if PALETTE is shuffle
const P_NEON = true; // Pink and cyan, if PALETTE is shuffle
const P_TOXIC = true; // Green and violet, if PALETTE is shuffle
const P_EMBER = true; // Orange and ice, if PALETTE is shuffle
const P_ULTRA = true; // Violet and gold, if PALETTE is shuffle
const P_AURORA = true; // Teal and purple, if PALETTE is shuffle
const P_LAVA = true; // Red and amber, if PALETTE is shuffle
const P_OCEAN = true; // Blue and aqua, if PALETTE is shuffle
const P_CANDY = true; // Pink and lemon, if PALETTE is shuffle
const P_ACID = true; // Lime and magenta, if PALETTE is shuffle
const P_ROYAL = true; // Blue and gold, if PALETTE is shuffle
const P_CORAL = true; // Coral and mint, if PALETTE is shuffle
const P_FROST = true; // White and blue, if PALETTE is shuffle
const P_BLOOD = true; // Red and white, if PALETTE is shuffle
const P_MONO = false; // White, if PALETTE is shuffle
// --- Light patterns to pick from (folded) ---
const L_RUN = true; // Running away, if PATTERN is auto
const L_SWAP = true; // Every other one, if PATTERN is auto
const L_CHASE = true; // Chase, if PATTERN is auto
const L_PULSE = true; // All together, if PATTERN is auto
const L_BURST = true; // Out from the middle, if PATTERN is auto
const L_SPARK = true; // Random, if PATTERN is auto
// --- Laser patterns to pick from (folded) ---
const A_FAN = true; // Fans, if AIM is auto
const A_CROSS = true; // Crossing, if AIM is auto
const A_SWEEP = true; // Sweeping together, if AIM is auto
const A_FENCE = true; // Fence, if AIM is auto
const A_WEB = true; // Web, if AIM is auto
// --- Lens (folded) ---
const GLOW = 0.37; // Glow, 0 to 2
const STREAK = 0.15; // Lens streaks, 0 to 1
const FRINGE = 0.12; // Edge fringing, 0 to 1
// --- Camera (folded) ---
const CAMERA = "director"; // Camera: director = Cuts between angles, drift = Slow drift, roam = Roaming, still = Still
const PUNCH = 0.4; // Jump with the bass, 0 to 1
// --- Advanced ---
const QUALITY = "sharp"; // Quality: sharp = Sharpest, balanced = Balanced, light = Lightest | Pick Lightest if it stutters.
const DEBUG = true; // Debug overlay | Shows everything it hears and decides, live.

// Everything remembered between frames.
let gl = null, kit = null, lost = false;
let env = new Float32Array(512), envBin = -1, envFrom = 0, beat = null, doubt = 0, nextLook = 0;
let ear = { topLow: 0.001, topHigh: 0.001, low: 0, high: 0 };
let known = new Map();
let show = null;
let lamps = new Float32Array(2400 * 13), lampCount = 0;
let slabs = new Float32Array(1100 * 14), slabCount = 0, reach = 999, deep = false;

// Each stage is a frame, two sides, a ceiling and a back wall.
let stages = {
  gates: ["square", "none", "none", "none"],
  prism: ["triangle", "blades", "none", "portal"],
  towers: ["none", "towers", "none", "burst"],
  spectrum: ["none", "spectrum", "arches", "none"],
  halo: ["halo", "blades", "none", "ring"],
  warp: ["circle", "none", "none", "ring"],
  hive: ["hexagon", "columns", "none", "none"],
  kinetic: ["none", "columns", "kinetic", "wall"],
  helix: ["helix", "none", "none", "burst"],
  cathedral: ["arch", "columns", "none", "ring"],
  cube: ["cube", "crystals", "none", "none"],
  festival: ["none", "crowd", "truss", "wall"],
  skyline: ["none", "skyline", "none", "portal"],
  jaws: ["jaws", "none", "rails", "none"],
  star: ["star", "none", "none", "burst"],
  ocean: ["none", "wave", "none", "ring"],
  matrix: ["none", "panels", "rails", "wall"],
  crystal: ["chevron", "crystals", "none", "burst"],
  diamond: ["diamond", "blades", "none", "none"],
  void: ["none", "none", "none", "ring"],
  globe: ["globe", "none", "none", "burst"],
  pyramid: ["pyramid", "columns", "none", "none"],
  vortex: ["vortex", "none", "none", "portal"],
  lotus: ["lotus", "none", "none", "ring"],
  forest: ["none", "forest", "none", "none"],
  rain: ["none", "none", "rain", "ring"],
  phoenix: ["none", "none", "none", "wings"],
  monolith: ["none", "crystals", "none", "monolith"],
  arena: ["halo", "crowd", "none", "wall"],
  cyber: ["none", "skyline", "rain", "monolith"],
};
// Two colours, then the two they switch to on a drop.
let palettes = {
  classic: ["#ff1230", "#1470ff", "#c81eff", "#12d8ff"],
  neon: ["#ff1a94", "#12dcff", "#ff7a18", "#7a35ff"],
  toxic: ["#35ff3c", "#8a2bff", "#d8ff1e", "#18ffc0"],
  ember: ["#ff5a0a", "#6fc4ff", "#ff1e3c", "#ffc83c"],
  ultra: ["#7a20ff", "#ffae1e", "#ff2ab8", "#3a5cff"],
  aurora: ["#10ffb0", "#8a30ff", "#20c8ff", "#ff40c0"],
  lava: ["#ff1a10", "#ff9a10", "#ffd040", "#ff2060"],
  ocean: ["#1848ff", "#10f0d0", "#10b0ff", "#a0ffe8"],
  candy: ["#ff3fa8", "#ffe030", "#50e0ff", "#ff5a50"],
  acid: ["#b8ff10", "#ff18c8", "#10ffd0", "#ff5010"],
  royal: ["#2040ff", "#ffb020", "#8020ff", "#fff0a0"],
  coral: ["#ff5548", "#30ffb0", "#ffb038", "#30a8ff"],
  frost: ["#d8ecff", "#2a6cff", "#80e8ff", "#7a50ff"],
  blood: ["#ff0a20", "#fff0ec", "#ff5a10", "#ff0a20"],
  mono: ["#ffffff", "#c8dcff", "#ffe8c8", "#ffffff"],
};
let shots = [ // where the camera can stand: x, y, z, turned, tipped, rolled
  [0, 1.9, 0, 0, 0.13, 0], [0, 0.55, 1, 0, 0.2, 0], [0, 5.4, -2, 0, -0.03, 0], [-2.1, 1.3, 0, 0.13, 0.15, 0.06],
  [2.1, 1.3, 0, -0.13, 0.15, -0.06], [0, 2.3, 0, 0, 0.16, 0.22], [0, 2.6, 3, 0, 0.09, -0.16], [-1.6, 3.8, -1, 0.09, 0.03, -0.05],
];

function dice(a, b = 0) { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
function other(list, not) { const rest = list.filter((x) => x !== not); return rest[Math.floor(Math.random() * rest.length)]; }
function clamp(x, a = 0, b = 1) { return x < a ? a : x > b ? b : x; }
function ease(rate, dt) { return 1 - Math.exp(-rate * dt); }
function lerp(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
function hue(h) { return [0, 8, 4].map((n) => { const k = (n + h * 12) % 12; return 0.5 - 0.5 * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }); }
// A colour as light: linear, and strong enough to read as a lamp.
function light(v, c) {
  if (!known.has(c)) {
    if (known.size > 64) known.clear();
    let p = (v.mix(0, c, c).match(/[\d.]+/g) || [255, 255, 255]).slice(0, 3).map((x) => Number(x) / 255);
    const top = Math.max(...p, 0.02);
    known.set(c, p.map((x) => (x / top) ** 2.2));
  }
  return known.get(c);
}

// ---- Genres ----
// hit: how hard drums strike. flow: 0 follows drums, 1 swells with the music. fade: how fast flashes die.
// kick, snare: how sudden a sound must be. gap: least time between flashes. bpm, wide: where to expect the tempo.
// turn: beats between moves. stay: stage length. sweep, laser: laser speed and strength. bold: when it goes all out.
let plain = { hit: 1, flow: 0, fade: 1, kick: 0.28, snare: 0.3, gap: 0.2, bpm: 122, wide: 0.8, turn: 1, stay: 1, sweep: 1, laser: 1, bold: 0.55, drops: 1 };
let styles = {
  house: { hit: 1.05, bpm: 124, wide: 0.3, bold: 0.48, stages: "spectrum kinetic festival warp matrix arena gates diamond globe", pairs: "neon classic aurora candy acid ocean", patterns: "run pulse chase burst", aims: "fan sweep cross" },
  techno: { hit: 1.1, fade: 1.6, snare: 0.36, bpm: 132, wide: 0.3, turn: 2, stay: 1.5, sweep: 0.7, bold: 0.5, stages: "monolith towers void gates warp matrix jaws forest", pairs: "blood frost mono lava classic", patterns: "chase run swap", aims: "fence sweep web" },
  trance: { hit: 0.95, flow: 0.25, fade: 0.8, bpm: 137, wide: 0.25, sweep: 1.35, laser: 1.3, bold: 0.45, stages: "festival arena helix star vortex globe phoenix void", pairs: "aurora ocean neon ultra frost", patterns: "run chase burst", aims: "fan fan sweep cross" },
  dnb: { hit: 1.05, fade: 1.7, kick: 0.26, snare: 0.27, gap: 0.24, bpm: 173, wide: 0.2, turn: 2, stay: 1.6, sweep: 1.3, bold: 0.42, stages: "warp vortex jaws star cyber crystal hive matrix", pairs: "acid toxic ember neon classic", patterns: "run swap burst spark", aims: "cross web fan" },
  bass: { hit: 1.3, flow: 0.1, fade: 0.65, snare: 0.28, bpm: 143, wide: 0.35, sweep: 0.8, laser: 1.15, bold: 0.45, stages: "jaws monolith cube cyber matrix crystal arena vortex", pairs: "toxic acid classic ultra lava", patterns: "pulse burst swap", aims: "cross web fan" },
  synth: { hit: 0.9, flow: 0.15, fade: 0.85, bpm: 112, wide: 0.5, sweep: 0.8, stages: "prism skyline pyramid ocean cyber diamond gates cube", pairs: "neon candy ultra ember", patterns: "chase run swap", aims: "fence fan sweep" },
  pop: { hit: 0.95, flow: 0.15, bpm: 116, wide: 0.5, stay: 0.75, stages: "festival arena spectrum kinetic globe diamond lotus halo gates", pairs: "candy neon coral aurora classic royal", patterns: "run pulse burst swap", aims: "fan sweep cross" },
  hiphop: { hit: 1.15, flow: 0.05, fade: 0.65, snare: 0.27, bpm: 90, wide: 0.4, stay: 0.75, sweep: 0.55, laser: 0.8, bold: 0.6, stages: "skyline cyber towers monolith gates matrix jaws cube", pairs: "royal ultra blood ember toxic", patterns: "pulse swap burst", aims: "fence web cross" },
  rnb: { hit: 0.7, flow: 0.4, fade: 0.55, snare: 0.32, bpm: 88, wide: 0.5, sweep: 0.5, laser: 0.75, bold: 0.75, drops: 0.4, stages: "halo lotus skyline rain ocean spectrum towers", pairs: "ultra coral royal aurora", patterns: "run pulse chase", aims: "fan sweep" },
  funk: { hit: 0.95, flow: 0.1, fade: 1.2, snare: 0.27, bpm: 114, wide: 0.35, sweep: 1.2, stages: "globe kinetic diamond spectrum matrix star festival", pairs: "candy ultra coral neon royal", patterns: "spark swap chase", aims: "sweep fan web" },
  rock: { hit: 1.05, flow: 0.1, kick: 0.32, snare: 0.34, bpm: 122, wide: 0.6, sweep: 0.7, laser: 0.7, bold: 0.5, stages: "festival arena towers star crystal gates jaws monolith", pairs: "ember lava blood classic royal", patterns: "pulse swap burst", aims: "cross fan web" },
  punk: { hit: 1.1, fade: 1.4, kick: 0.34, snare: 0.32, gap: 0.24, bpm: 172, wide: 0.45, stay: 1.2, laser: 0.7, bold: 0.35, stages: "festival star jaws gates crystal hive", pairs: "blood acid toxic lava", patterns: "swap pulse spark", aims: "cross web" },
  metal: { hit: 1.2, fade: 1.3, kick: 0.38, snare: 0.36, gap: 0.28, bpm: 135, wide: 0.7, sweep: 0.9, laser: 0.85, bold: 0.35, stages: "jaws crystal star monolith void phoenix arena towers", pairs: "blood lava mono ember frost", patterns: "burst pulse swap", aims: "cross web" },
  latin: { hit: 0.95, flow: 0.1, snare: 0.27, bpm: 100, wide: 0.45, sweep: 1.1, stay: 0.75, stages: "festival kinetic lotus phoenix diamond hive spectrum arena", pairs: "coral candy lava acid", patterns: "swap spark run", aims: "sweep fan cross" },
  reggae: { hit: 0.8, flow: 0.25, fade: 0.55, snare: 0.27, bpm: 76, wide: 0.4, sweep: 0.45, laser: 0.8, bold: 0.7, drops: 0.5, stages: "ocean forest spectrum lotus halo rain", pairs: "toxic lava coral royal", patterns: "swap chase", aims: "sweep fence" },
  lofi: { hit: 0.45, flow: 0.55, fade: 0.45, kick: 0.32, snare: 0.36, bpm: 80, wide: 0.35, turn: 2, stay: 0.75, sweep: 0.3, laser: 0.5, bold: 0.95, drops: 0, stages: "rain skyline ocean forest halo void", pairs: "ultra aurora coral ocean", patterns: "chase run", aims: "fence sweep" },
  acoustic: { hit: 0.45, flow: 0.6, fade: 0.5, kick: 0.34, snare: 0.38, bpm: 108, wide: 0.6, turn: 2, sweep: 0.4, laser: 0.5, bold: 0.9, drops: 0, stages: "forest rain lotus cathedral halo towers", pairs: "ember coral lava royal", patterns: "run chase", aims: "fan fence" },
  jazz: { hit: 0.4, flow: 0.55, fade: 0.6, kick: 0.32, snare: 0.34, bpm: 125, wide: 0.9, turn: 2, sweep: 0.5, laser: 0.55, bold: 0.9, drops: 0, stages: "halo cathedral rain spectrum ocean lotus skyline", pairs: "royal ultra ember ocean", patterns: "chase spark run", aims: "sweep fan" },
  classical: { hit: 0.12, flow: 1, fade: 0.35, kick: 0.45, snare: 0.5, gap: 0.6, bpm: 100, wide: 1, turn: 4, stay: 1.25, sweep: 0.3, laser: 0.6, bold: 1.2, drops: 0, stages: "cathedral lotus globe halo ocean void pyramid", pairs: "royal frost aurora ember", patterns: "chase run", aims: "fan sweep" },
  cinema: { hit: 0.6, flow: 0.7, fade: 0.4, kick: 0.36, snare: 0.42, gap: 0.35, bpm: 110, wide: 0.9, turn: 2, sweep: 0.5, laser: 0.9, bold: 0.6, drops: 1, stages: "monolith cathedral void phoenix globe pyramid crystal", pairs: "frost ember royal ocean blood", patterns: "burst run chase", aims: "fan cross" },
  ambient: { hit: 0.05, flow: 1, fade: 0.25, kick: 0.5, snare: 0.55, gap: 0.8, bpm: 90, wide: 1, turn: 4, stay: 1.5, sweep: 0.2, laser: 0.4, bold: 1.5, drops: 0, stages: "ocean void rain forest globe lotus", pairs: "aurora ocean frost ultra", patterns: "chase", aims: "fence sweep" },
  // For tracks that don't say: named after how they sound.
  gentle: { hit: 0.4, flow: 0.75, fade: 0.5, kick: 0.3, snare: 0.36, turn: 2, sweep: 0.45, laser: 0.6, bold: 0.9, drops: 0 },
  fast: { hit: 1, fade: 1.6, gap: 0.24, bpm: 173, wide: 0.35, turn: 2, stay: 1.5, sweep: 1.2, bold: 0.45 },
};
// Which words mean which style. The first that fits wins, so the particular comes before the general.
let words = [
  ["lofi", /lo-?\s?fi|chill-?hop|trip-?\s?hop|down-?tempo|chill-?out|chill beats|lounge/],
  ["metal", /metal(?!l)|djent|grindcore|deathcore/],
  ["punk", /punk|post-hardcore|screamo|\bemo\b/],
  ["ambient", /ambient|new age|drone|meditat|relax|sleep|\bspa\b|nature sound/],
  ["cinema", /soundtrack|\bscore\b|\bost\b|cinema|filmi|film\b|movie|trailer|epic|musical|show tune|game/],
  ["dnb", /drum\s*(&|n|and|'n'?)\s*bass|\bd\s?(&|n)\s?b\b|jungle|liquid funk|neurofunk|breakcore/],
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
  ["house", /electronic|elektro|electronica|club/],
];
let read = new Map();
function styleOf(genre) {
  if (!read.has(genre)) {
    if (read.size > 200) read.clear();
    const parts = genre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/\s*[;,/|\\]\s*/).filter(Boolean);
    let best = "", rank = 1e9;
    parts.forEach((part, i) => {
      const at = words.findIndex(([, like]) => like.test(part));
      // Earlier genres count for more, except the two that say very little.
      const vague = at >= words.length - 2 ? 10 : 0;
      if (at >= 0 && i + vague < rank) [best, rank] = [words[at][0], i + vague];
    });
    read.set(genre, best);
  }
  return read.get(genre);
}
// Works out which style applies now, and eases every setting towards it.
function tune(v, s, now, dt, o) {
  const track = v.track || {}, id = [track.title, track.artist, track.album].join("\n");
  const fresh = id !== s.track;
  if (fresh) {
    const first = s.track === null;
    s.track = id;
    if (track.title) note(s, now, `track: ${track.title}`);
    s.heard = s.heardKicks = 0;
    s.feel = "";
    if (!first) {
      beat = null; // the old tempo says nothing about this track
      doubt = 0;
      env.fill(0);
      envFrom = envBin;
    }
  }
  if (!s.quiet) s.heard += dt;
  const known = styleOf(String(track.genre || ""));
  if (s.heard > 12) { // no genre: does it have drums, and how fast is it?
    const rate = s.heardKicks / s.heard;
    s.feel = rate < (s.feel === "gentle" ? 0.7 : 0.45) ? "gentle" : beat && beat.period < 60 / (s.feel === "fast" ? 150 : 158) ? "fast" : "";
  }
  const name = o.genre === "off" ? "" : o.genre !== "auto" ? o.genre : known || s.feel;
  const style = styles[name] || {}, to = { ...plain };
  for (const k in plain) if (k in style) to[k] = plain[k] + (style[k] - plain[k]) * o.tuning;
  to.flow = clamp(to.flow);
  for (const k of ["hit", "sweep", "laser", "drops"]) to[k] = Math.max(0, to[k]);
  for (const k of ["fade", "turn", "stay", "wide"]) to[k] = Math.max(0.2, to[k]);
  to.gap = Math.max(0.18, to.gap);
  to.kick = Math.max(0.15, to.kick);
  to.snare = Math.max(0.15, to.snare);
  // A tempo in the tags beats a guess. Tags often have half or double the tempo you'd tap.
  let tag = Number(track.bpm) || 0;
  if (tag > 40 && tag < 260) {
    for (const x of [tag / 2, tag * 2]) if (x > 58 && x < 200 && Math.abs(Math.log2(x / to.bpm)) < Math.abs(Math.log2(tag / to.bpm)) - 0.3) tag = x;
    if (tag > 200) tag /= 2;
    to.bpm = tag;
    to.wide = 0.06;
  }
  // A mood in the tags nudges the energy.
  const mood = String(track.mood || "").toLowerCase();
  if (o.genre !== "off" && /calm|chill|relax|mellow|sad|peace|soft|dream|melanch|gentle|sleep|ruhig/.test(mood)) to.hit *= 0.7, to.sweep *= 0.7, to.flow = clamp(to.flow + 0.2), to.bold += 0.2;
  else if (o.genre !== "off" && /energ|party|aggress|happy|excit|upbeat|power|angry|hype|danc/.test(mood)) to.hit *= 1.12, to.sweep *= 1.15, to.bold -= 0.1;

  if (!s.tune) s.tune = to;
  else for (const k in to) s.tune[k] = k === "bpm" || k === "wide" ? to[k] : s.tune[k] + (to[k] - s.tune[k]) * ease(1.5, dt);
  const list = (x) => (x && o.tuning > 0.05 ? x.split(" ") : null);
  s.poolStages = o.fitStage ? list(style.stages) : null;
  s.poolPairs = agree(o.fitPair ? list(style.pairs) : null, o.pairs);
  s.patterns = agree(list(style.patterns) || ["run", "run", "swap", "chase", "pulse", "burst", "spark"], o.patterns);
  s.formations = agree(list(style.aims) || ["fan", "fan", "cross", "sweep", "fence", "web"], o.aims);
  // Something was locked or unticked: act on it now if it concerns what's on.
  const rules = JSON.stringify([o.auto, o.mix, o.locks, o.pools, o.pairs, o.patterns, o.aims]);
  if (rules !== s.rules) {
    s.rules = rules;
    if (!o.patterns.includes(s.pattern)) s.pattern = pick(s.patterns);
    if (!o.aims.includes(s.aim)) s.aim = pick(s.formations);
    const fine = o.auto && s.stage !== "mix" ? allowedStages(o).includes(s.stage) : o.mix && s.stage === "mix" && s.parts.every((part, i) => o.locks[i] !== "auto" || part === "none" || o.pools[i].includes(part));
    if (o.moves && !fine) change(s, now, o);
    else if (!o.pairs.includes(s.pair)) s.pair = least(s.poolPairs, s.seenPairs, s.pair);
  }
  if (name !== s.style || fresh) {
    const newStyle = name !== s.style;
    s.style = name;
    if (newStyle) note(s, now, `tuning: ${name || "balanced"}`);
    if (newStyle) {
      s.pattern = pick(s.patterns);
      s.aim = pick(s.formations);
    }
    // A new song, or a genre that arrived late, gets a stage and colours of its own.
    const suits = (!o.auto || agree(s.poolStages, allowedStages(o)).includes(s.stage)) && s.poolPairs.includes(s.pair);
    if ((fresh && track.title) || !suits) o.moves ? change(s, now, o) : (s.pair = least(s.poolPairs, s.seenPairs, s.pair));
  }
  s.source = name === "" ? "" : o.genre !== "auto" ? "set by you" : known ? "from the genre" : "by ear";
}
function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
// One that hasn't been on for the longest time, and remembers it.
function least(list, seen, not) {
  const rest = list.filter((x) => x !== not), unseen = rest.filter((x) => !seen.includes(x));
  const next = unseen.length ? pick(unseen) : [...rest].sort((a, b) => seen.lastIndexOf(a) - seen.lastIndexOf(b))[0] || not;
  seen.push(next);
  if (seen.length > 60) seen.splice(0, 30);
  return next;
}

// ---- Listening ----
// How suddenly the lows and the highs got louder in this instant, from the raw samples.
function listen(v) {
  const raw = v.raw.mono, size = Math.min(2048, raw.length);
  let bass = 0, rest = 0;
  if (size) {
    const k = 1 - Math.exp((-2 * Math.PI * 160) / v.rate);
    let a = 0, b = 0;
    for (let i = raw.length - size; i < raw.length; i++) {
      a += (raw[i] - a) * k;
      b += (a - b) * k;
      if (i >= raw.length - size / 2) {
        bass += b * b;
        rest += (raw[i] - a) ** 2;
      }
    }
    bass = Math.sqrt((bass * 2) / size);
    rest = Math.sqrt((rest * 2) / size);
  }
  // Against the loudest lately, so it works at any volume.
  ear.topLow = Math.max(0.0005, bass, ear.topLow * Math.exp(-v.dt / 10));
  ear.topHigh = Math.max(0.0005, rest, ear.topHigh * Math.exp(-v.dt / 10));
  bass /= Math.max(ear.topLow, ear.topHigh * 0.3);
  rest /= Math.max(ear.topHigh, ear.topLow * 0.12);
  const kick = Math.max(0, bass - ear.low), snare = Math.max(0, rest - ear.high);
  ear.low = Math.max(bass, ear.low * Math.exp(-v.dt * 9));
  ear.high = Math.max(rest, ear.high * Math.exp(-v.dt * 13));

  const bin = Math.floor(v.t * 60);
  if (bin - envBin > 40) { // was hidden or stalled: start listening afresh
    envFrom = bin;
    env.fill(0);
    envBin = bin - 1;
  }
  while (envBin < bin) env[++envBin & 511] = 0;
  env[bin & 511] = Math.max(env[bin & 511], kick + 0.4 * snare);
  ear.kick = kick;
  ear.snare = snare;
  ear.bass = bass;
  ear.rest = rest;
  return { kick, snare };
}

// Finds the tempo and where the beats fall in the last 8 seconds.
function findBeat(bpm, wide) {
  const n = Math.min(480, envBin - envFrom);
  if (n < 200) return;
  const at = (i) => env[(envBin - n + i) & 511];
  const e = new Float32Array(n);
  let mean = 0;
  for (let i = 1; i < n - 1; i++) mean += e[i] = at(i) * 0.5 + (at(i - 1) + at(i + 1)) * 0.25;
  mean /= n;
  for (let i = 0; i < n; i++) e[i] -= mean;
  const same = new Float32Array(246);
  for (let lag = 0; lag < Math.min(246, n - 60); lag++) {
    let s = 0;
    for (let i = lag; i < n; i++) s += e[i] * e[i - lag];
    same[lag] = s / (n - lag);
  }
  if (same[0] < 1e-6) return void (++doubt > 6 && (beat = null));
  const between = (a, x) => {
    const i = Math.floor(x);
    return (a[i] || 0) + ((a[i + 1] || 0) - (a[i] || 0)) * (x - i);
  };
  // A period is good if the sound repeats after 1, 2, 3 and 4 of them.
  const rate = (p) => {
    const near = Math.log2(3600 / p / bpm) / wide;
    return ((between(same, p) + between(same, p * 2) + between(same, p * 3) + between(same, p * 4)) / 4 / same[0]) * Math.exp(-0.5 * near * near);
  };
  const best = (from, to, step) => {
    let top = -1, found = from;
    for (let p = from; p <= to; p += step) {
      const r = rate(p);
      if (r > top) [top, found] = [r, p];
    }
    return [found, top];
  };
  let [period, sure] = best(18, 61, 0.2);
  if (beat) { // Stay with the current tempo unless another is clearly better.
    const [p, r] = best(beat.period * 60 - 0.8, beat.period * 60 + 0.8, 0.1);
    if (r > sure * 0.8) [period, sure] = [p, r];
  }
  ear.same = same;
  ear.sure = sure;
  ear.lag = period;
  if (sure < 0.09) return void (++doubt > 6 && (beat = null));
  doubt = 0;
  [period] = best(period - 0.3, period + 0.3, 0.02);

  // Lay a comb of beats over the sound: the best fit gives the exact tempo, and where the beats are.
  const comb = (gap, p, keep) => {
    let s = 0, w = 1;
    for (let x = n - 2 - p; x > 0; x -= gap, w *= keep) s += between(e, x) * w;
    return s;
  };
  let top = -Infinity, back = 0, exact = period;
  for (let gap = period - 0.3; gap <= period + 0.3; gap += 0.03) {
    for (let p = 0; p < gap; p += 0.5) {
      const s = comb(gap, p, 0.99);
      if (s > top) [top, back, exact] = [s, p, gap];
    }
  }
  period = exact;
  // Settle between the steps: the middle of the hump around the best fit.
  let sum = 0, middle = 0;
  for (let d = -2; d <= 2; d += 0.25) {
    const s = Math.max(0, comb(period, back + d, 0.93));
    sum += s;
    middle += s * d;
  }
  if (sum) back += middle / sum;
  const start = (envBin - 2 - back + 0.5) / 60 - 0.02;
  period /= 60;
  if (beat && Math.abs(beat.period / period - 1) < 0.04) {
    let off = (start - beat.start) / period;
    off = (off - Math.round(off)) * period;
    const move = off * (Math.abs(off) > period * 0.2 ? 1 : 0.5);
    beat.period += (period - beat.period) * 0.3;
    beat.start += move;
  } else {
    beat = { period, start };
  }
}
// ---- The lighting desk ----
// Each group of lamps has a level that jumps when hit, then settles back to its base.
function group(side) { return { level: 0, base: 0.1, side, mix: side, rate: 4 }; }
function hit(g, power, base, side, rate = 4) {
  g.level = Math.max(g.level, power);
  g.base = base;
  g.side = side;
  g.rate = rate;
}
function opening() {
  return {
    back: group(1), frames: group(0), left: group(0), right: group(1), sides: group(1), floor: group(0),
    beats: 0, beatId: null, kicks: 0, snares: 0, lastKick: -9, lastSnare: -9, lastTick: 0,
    heat: 0, loudest: 0.05, quiet: 9, boost: 0, boosted: false, boostEnd: 0, punch: 0,
    spin: 0, twist: 0.05, twistNow: 0.05, thump: 0, gap: 5, wide: 5, turns: new Float32Array(20).fill(0), drift: 0,
    lean: 0.35, spread: 0.16, leanNow: 0.35, spreadNow: 0.16, fan: 0.2, fanNow: 0.2, tilt: 0, tiltNow: 0,
    stage: "gates", parts: ["square", "none", "none", "none"], seenParts: [[], [], [], []], ground: "panels", choices: 0, rules: "", seen: ["gates"], seenPairs: ["classic"], log: [], trail: [], told: 0, track: null, heard: 0, heardKicks: 0, feel: "", style: "", source: "", tune: null, swell: 0, pair: "classic", since: 0, cut: 0, reveal: 99, blind: 0, build: 0, dark: false, dim: 0, dt: 0, topBass: 0.1, hush: 0, rest: 0, restAt: -9, pos: 0,
    pattern: "run", aim: "fan", aims: new Float32Array(40), shot: 0, shotAt: 0, dust: Array.from({ length: 90 }, () => [Math.random(), Math.random(), Math.random(), Math.random()]),
  };
}
function tick(s, now, o) { // once a beat
  s.beats++;
  s.since++;
  s.lastTick = now;
  const t = s.tune, hot = o.mood === "wild" || (o.mood !== "chill" && s.heat > t.bold), slow = Math.max(1, Math.round(t.turn));
  if (s.beats % ((hot ? 2 : 4) * slow) === 0) {
    s.spin += (Math.random() < 0.5 ? -1 : 1) * (hot ? Math.PI / 2 : Math.PI / 4);
    s.twist = (Math.random() - 0.5) * (hot ? 0.36 : 0.16);
  }
  if (s.beats % (4 * slow) === 0) {
    s.frames.side = 1 - s.frames.side;
    s.lean = 0.1 + Math.random() * 0.6;
    s.spread = (Math.random() < 0.3 ? -1 : 1) * (0.09 + Math.random() * 0.22);
    s.tilt = (Math.random() - 0.5) * 0.7;
  }
  if (s.beats % (8 * slow) === 0) {
    s.wide = s.wide > 4.5 ? 3.4 : 5.6;
    s.fan = 0.1 + Math.random() * 0.2;
    s.sides.side = 1 - s.sides.side;
    s.pattern = other(s.patterns, s.pattern) || s.pattern;
    s.aim = other(s.formations, s.aim) || s.aim;
  }
  if (s.beats % (16 * slow) === 0) shoot(s, now);
  if (s.boosted && s.beats >= s.boostEnd) s.boosted = false;
  const stay = Math.max(4, Math.round((o.stay * t.stay) / 4) * 4);
  s.dark = o.moves && s.since >= stay - 1 && s.beats % 4 === 3; // one dark beat before the next stage
  if (o.moves && s.since >= stay && s.beats % 4 === 0) change(s, now, o);
  else if (!o.moves && s.since >= stay && s.beats % 4 === 0) { // the stage stays, its colours don't
    s.since = 0;
    s.pair = least(s.poolPairs, s.seenPairs, s.pair);
    s.ground = other(["panels", "glass", "water", "matte", "void", "void"], s.ground);
  }
}
function ticked(list) { return Object.keys(list).filter((k) => list[k]); }
// What suits the genre, out of what is allowed. What is allowed always wins.
function agree(wanted, allowed) {
  const both = wanted ? wanted.filter((x) => allowed.includes(x)) : [];
  return both.length ? both : allowed;
}
// The stages left after leaving out parts that aren't ticked. A locked part replaces the stage's own, so it never matters.
function allowedStages(o) {
  return Object.keys(stages).filter((name) => stages[name].every((part, i) => part === "none" || o.locks[i] !== "auto" || o.pools[i].includes(part)));
}
// A stage put together from single parts.
function mixed(s, o) {
  const parts = [];
  for (let i = 0; i < 4; i++) {
    if (o.locks[i] !== "auto") { parts.push(o.locks[i]); continue; }
    const real = o.pools[i].filter((x) => x !== "none"), wanted = s.poolStages && s.poolStages.map((name) => stages[name][i]).filter((x) => x !== "none");
    const bare = i === 1 && parts[0] === "none"; // don't leave out both the frames and the sides
    const skip = o.pools[i].includes("none") && !bare && Math.random() < [0.25, 0.25, 0.5, 0.2][i];
    parts.push(!real.length || skip ? "none" : least([...new Set(agree(wanted, real))], s.seenParts[i], s.parts[i]));
  }
  return parts;
}
function note(s, now, text) { // for the debug overlay
  s.log.push([now, text]);
  if (s.log.length > 9) s.log.shift();
}
function shoot(s, now) {
  s.shot = other(shots.map((_, i) => i), s.shot);
  s.shotAt = now;
}
function change(s, now, o) { // a stage that hasn't been on for a while, lit from the front to the back
  const fit = o.auto ? agree(s.poolStages, allowedStages(o)) : [];
  s.choices = fit.length;
  s.stage = fit.length ? least(fit, s.seen, s.stage) : "mix"; // no stage has only ticked parts: make one that does
  s.parts = fit.length ? stages[s.stage] : mixed(s, o);
  s.pair = least(s.poolPairs, s.seenPairs, s.pair);
  s.ground = other(["panels", "glass", "water", "matte", "void", "void"], s.ground);
  note(s, now, `stage: ${s.stage === "mix" ? s.parts.join(" + ") : s.stage}, colours: ${s.pair}`);
  s.since = 0;
  s.dark = false;
  s.cut = 1;
  s.reveal = 0;
  shoot(s, now);
}
function direct(v, s, now, dt, o) {
  const { kick, snare } = listen(v);
  s.quiet = v.playing && v.level > 0.01 ? 0 : s.quiet + dt;
  s.loudest = Math.max(0.1, v.level, s.loudest * Math.exp(-dt / 25));
  s.heat += (v.level * (0.4 + 0.6 * v.level / s.loudest) * (0.45 + 0.55 * clamp(v.bass * 1.6)) - s.heat) * ease(1.2, dt);
  // How long the bass has been away. Missed kicks alone, on a slow computer, are not a breakdown.
  tune(v, s, now, dt, o);
  const t = s.tune;
  s.topBass = Math.max(0.1, v.bass, s.topBass * Math.exp(-v.dt / 25));
  if (v.bass > s.topBass * 0.6) {
    if (s.hush > 0.5) [s.rest, s.restAt] = [s.hush, now];
    s.hush = 0;
  } else s.hush += v.dt;
  if (s.quiet > 2) beat = null;
  if (now > nextLook && !s.quiet) {
    nextLook = now + 0.4;
    findBeat(t.bpm, t.wide);
  }
  const hot = o.mood === "wild" || (o.mood !== "chill" && s.heat > t.bold);
  const power = (0.35 + o.flash * 0.95) * (o.mood === "chill" ? 0.6 : 1) * t.hit;
  // Music without drums: the lights breathe with it instead.
  s.swell += ((s.quiet ? 0 : clamp((v.level / s.loudest) ** 1.6)) - s.swell) * ease(2.2, dt);
  const base = s.quiet > 0.5 ? 0.1 : 0.12 + 0.3 * s.heat;

  if (kick > t.kick && now - s.lastKick > t.gap && !s.quiet) {
    const away = Math.max(s.hush, now - s.restAt < 0.5 ? s.rest : 0);
    const drop = t.drops > 0.5 && away > 1.8 && now - s.lastKick > 1.8 && s.beats > 8;
    if (drop) s.restAt = -9;
    s.lastKick = now;
    s.kicks++;
    s.heardKicks++;
    s.thump = Math.min(1, s.thump + (0.4 + kick * 0.6) * Math.min(1.1, t.hit));
    const side = s.kicks >> (hot ? 0 : 2) & 1;
    hit(s.back, power * (0.6 + kick), base * 0.7, side, 5 * t.fade);
    hit(s.floor, power * 0.9, base, side, 5 * t.fade);
    hit(s.frames, power * (hot ? 1 : 0.75), base * 1.1, s.frames.side, 3.5 * t.fade);
    if (!beat) hit(s.sides, power * 0.8, base, s.sides.side, 3.5 * t.fade);
    if (!beat && now - s.lastTick > 0.3) tick(s, now, o);
    if (drop) note(s, now, `drop after ${away.toFixed(1)}s without bass`);
    if (drop) { // the beat came back: everything at once
      for (const g of [s.back, s.frames, s.left, s.right, s.sides, s.floor]) hit(g, power * 1.6, base, g.side, 2);
      if (o.blind) s.blind = 1;
      s.boosted = true;
      s.boostEnd = s.beats + 16;
      s.spin += Math.PI;
      if (o.moves && s.since >= 8) change(s, now, o);
    }
  }
  if (snare > t.snare && now - s.lastSnare > t.gap && !s.quiet) {
    s.lastSnare = now;
    s.snares++;
    const flip = s.snares & 1;
    if (hot || flip) hit(s.left, power * (0.6 + snare * 0.7), base, hot ? flip : 0, 3.2 * t.fade);
    if (hot || !flip) hit(s.right, power * (0.6 + snare * 0.7), base, hot ? 1 - flip : 1, 3.2 * t.fade);
    hit(s.sides, power * 0.85, base, s.sides.side, 3.5 * t.fade);
  }
  if (beat) {
    const id = Math.floor((now - beat.start) / beat.period);
    const phase = (now - beat.start) / beat.period;
    // Small corrections to the tempo must not count a beat twice.
    if (id !== s.beatId && now - s.lastTick > beat.period * 0.6) {
      s.beatId = id;
      tick(s, now, o);
    }
    // Glide to the beat's position: finding the tempo again must not make anything skip.
    const off = phase - s.pos;
    s.pos += dt / beat.period + (off - Math.round(off)) * ease(4, dt);
  } else s.pos += dt * 2;
  // No kick for a while: hold back, ready for the drop.
  const waiting = !s.quiet && s.beats > 8 && t.drops > 0.5 ? clamp((s.hush - 1) / 5) : 0;
  s.build += (waiting - s.build) * ease(waiting > s.build ? 3 : 14, dt);
  s.dim += ((s.dark ? 1 : 0) - s.dim) * ease(12, dt);
  s.dt = dt;
  s.reveal += dt * 95;
  s.blind *= Math.exp(-dt * 2.6);

  const tempo = beat ? Math.round(60 / beat.period) : 0;
  if ((tempo > 0) !== (s.told > 0) || Math.abs(tempo - s.told) > 3) {
    note(s, now, tempo ? `tempo: ${tempo} BPM` : "tempo lost");
    s.told = tempo;
  }
  // Nothing to count: keep the show moving at a walking pace.
  if (!beat && !s.quiet && now - s.lastTick > 60 / clamp(t.bpm, 60, 100)) tick(s, now, o);

  const parts = [[s.back, v.bass], [s.frames, v.mid], [s.left, v.mid], [s.right, v.treble * 1.4], [s.sides, v.mid], [s.floor, v.bass]];
  for (const [g, part] of parts) {
    const breathe = t.flow * s.swell * (0.16 + 0.85 * part);
    g.base += (base + breathe - g.base) * ease(0.8 + t.flow * 1.6, dt);
    g.level += (g.base - g.level) * ease(g.rate, dt);
    g.mix += (g.side - g.mix) * ease(16, dt);
  }
  s.thump *= Math.exp(-dt * 6);
  s.punch += (s.thump - s.punch) * ease(s.thump > s.punch ? 38 : 60, dt); // quick, but never all in one frame
  s.cut *= Math.exp(-dt * 5);
  s.boost += ((s.boosted && o.drops ? 1 : 0) - s.boost) * ease(8, dt);
  s.gap += (s.wide - s.gap) * ease(3.5, dt);
  s.leanNow += (s.lean - s.leanNow) * ease(3, dt);
  s.spreadNow += (s.spread - s.spreadNow) * ease(3, dt);
  s.fanNow += (s.fan - s.fanNow) * ease(2.5, dt);
  s.twistNow += (s.twist - s.twistNow) * ease(2.5, dt);
  s.tiltNow += (s.tilt - s.tiltNow) * ease(1.5, dt);
  s.drift += dt * (0.25 + s.heat * 1.1) * ({ chill: 0.5, wild: 1.5 }[o.mood] || 1) * (0.4 + 0.6 * t.sweep);
  // The turn starts at the nearest frame and runs down the line.
  for (let i = 0; i < 20; i++) s.turns[i] += (s.spin + s.twist * i + s.drift * 0.12 - s.turns[i]) * ease(6 / (1 + i * 0.22), dt);
}

// ---- Placing lamps and dark structure: x right, y up, z away ----
function lamp(a, b, tint, power, core = 0.05, halo = 0.7, fade = 0, spread = 0) {
  const depth = Math.min(a[2], b[2]);
  if (depth > reach) return;
  if (deep) [a, b] = plunge(a, b);
  power *= 1 + 1.5 * clamp(1 - (reach - depth) / 14); // the leading edge as a stage lights up
  if (power < 0.004 || lampCount >= 2400) return;
  const at = lampCount++ * 13;
  lamps.set(a, at);
  lamps.set(b, at + 3);
  lamps[at + 6] = tint[0] * power;
  lamps[at + 7] = tint[1] * power;
  lamps[at + 8] = tint[2] * power;
  lamps[at + 9] = core;
  lamps[at + 10] = halo;
  lamps[at + 11] = fade;
  lamps[at + 12] = spread;
}
// Without a floor, what would stand on it carries on as far below.
function plunge(a, b) {
  if (Math.min(a[1], b[1]) > 0.7 || Math.abs(a[1] - b[1]) < 0.02) return [a, b];
  return a[1] < b[1] ? [a.map((x, i) => 2 * x - b[i]), b] : [a, b.map((x, i) => 2 * x - a[i])];
}
function slab(a, b, up, wide, deep, tint, power) {
  if (slabCount >= 1100 || Math.min(a[2], b[2]) > reach) return;
  if (deep) [a, b] = plunge(a, b);
  const at = slabCount++ * 14;
  slabs.set(a, at);
  slabs.set(b, at + 3);
  slabs.set(up, at + 6);
  slabs[at + 9] = wide;
  slabs[at + 10] = deep;
  slabs[at + 11] = tint[0] * power;
  slabs[at + 12] = tint[1] * power;
  slabs[at + 13] = tint[2] * power;
}
// How bright number i of n is, as light moves through a row.
function row(s, now, name, i, n, solo) {
  const k = i / Math.max(1, n - 1), flow = s.tune.flow;
  if (flow > 0.02 && !solo) { // slow waves of light in place of beats
    const wave = 0.5 + 0.5 * Math.sin(k * 7 - now * (0.7 + s.swell));
    return wave * wave * flow * 0.9 + row(s, now, name, i, n, true) * (1 - flow);
  }
  const since = now - s.lastKick;
  if (name === "swap") return ((i + Math.floor(s.pos)) & 1) ? 1 : 0.12;
  if (name === "chase") return (1 - ((((k * 2 - s.pos * 0.5) % 1) + 1) % 1)) ** 3 * 1.2;
  if (name === "pulse") return Math.exp(-since * 4) * 1.1;
  if (name === "burst") return Math.exp(-((Math.abs(k - 0.5) * 2 - since * 2.6) ** 2) * 14) * 1.3;
  if (name === "spark") return dice(i, Math.floor(s.pos)) > 0.55 ? 1.1 : 0.1;
  return Math.exp(-((k * 15 - since * 26) ** 2) / 4) * 1.4;
}
function build(v, s, now, o, one, two, plan) {
  lampCount = slabCount = 0;
  reach = 999;
  deep = false;
  const [frames, sides, roof, rear] = plan;
  const of = (g, flip) => lerp(one, two, flip ? 1 - g.mix : g.mix);
  const at = (i, n) => row(s, now, o.pattern, i, n);
  const calm = (1 - 0.75 * s.build) * (1 - 0.92 * s.dim);
  const soft = v.bars(20, { fall: "medium", quiet: -80, loud: -18 });
  const bars = v.bars(24, { fall: "medium", quiet: -82, loud: -16 });
  const white = [1, 1, 1], main = of(s.frames), swap = of(s.frames, true);
  const far = of(s.back), wall = s.back.level;

  // Far glow, and the beams from behind
  lamp([-3, 1.2, 88], [3, 1.2, 88], far, wall * 0.9 + s.build * 0.6, 0.5, 26);
  if (o.back) for (const side of [-1, 1]) for (let i = 0; i < 6; i++) {
    const a = side * (0.12 + i * s.fanNow * (1 - 0.7 * s.build)) + Math.sin(now * 0.3 * o.sweep + i) * 0.05;
    const x = side * (2 + i * 2.2);
    lamp([x, 0, 72], [x + Math.sin(a) * 90, Math.cos(a) * 90, 66], far, wall * 1.3, 0.13, 2.4, 1.2);
    if (o.deep) lamp([x, 0, 72], [x + Math.sin(a) * 90, -Math.cos(a) * 90, 66], far, wall * 0.9, 0.13, 2.4, 1.2);
  }
  if (s.blind > 0.02) for (let i = 0; i < 9; i++) {
    const x = (i - 4) * 5;
    for (const y of [15, 16.6]) lamp([x - 1, y, 64], [x + 1, y, 64], [1, 0.86, 0.66], s.blind * o.flash * 2.2, 0.5, 5);
  }

  // Lasers glide from one formation to the next
  for (const side of [-1, 1]) {
    const g = side < 0 ? s.left : s.right, tint = of(g), n = o.lasers;
    for (let i = 0; i < n; i++) {
      const k = n > 1 ? i / (n - 1) : 0.5, mid = i - (n - 1) / 2;
      const sway = Math.sin(s.drift * 1.3 * o.sweep + i * 0.55) * Math.min(1.5, o.sweep);
      const to = {
        fan: side * (s.leanNow + s.spreadNow * mid + sway * 0.28 - 0.2),
        cross: -side * (0.45 + 0.16 * mid + sway * 0.12),
        sweep: Math.sin(s.drift * 0.9 * o.sweep) * 0.75 + mid * 0.03,
        fence: side * 0.06 + sway * 0.05,
        web: (i & 1 ? 1 : -1) * (0.35 + 0.25 * k) + sway * 0.15,
      }[o.aim] * (1 - 0.8 * s.build);
      const spot = (side < 0 ? 0 : 20) + i;
      s.aims[spot] += (to - s.aims[spot]) * ease(5.5, s.dt);
      const a = s.aims[spot], x = side * (7.5 + k * 3), z = 13 + k * 30, p = [x, 0.35, z];
      lamp(p, [x + Math.sin(a) * 60, 0.35 + Math.cos(a) * 60, z - 6 + 14 * Math.sin(s.drift * 0.5 + i)], tint, g.level * 1.5 * s.tune.laser, 0.055, 0.9, 0.9);
      if (o.deep) lamp(p, [x + Math.sin(a) * 45, 0.35 - Math.cos(a) * 45, z], tint, g.level * 0.8 * s.tune.laser, 0.045, 0.8, 1.2);
      lamp(p, p, tint, g.level * 1.6, 0.14, 1.5); // the lens
      slab([x, 0, z], [x, 0.4, z], [0, 0, 1], 0.45, 0.45, tint, g.level * 0.2);
    }
  }

  if (o.runway) {
    for (const side of [-1, 1]) lamp([side * 2.6, 0.03, 1.2], [side * 2.6, 0.03, 80], side < 0 ? one : two, (o.deep ? 0.4 : 0.22) + s.floor.level * 0.75, o.deep ? 0.045 : 0.03, o.deep ? 0.6 : 0.35);
    for (let i = 0; i < 16; i++) {
      const z = 5 + i * 4.5;
      lamp([-2.5, 0.02, z], [2.5, 0.02, z], of(s.floor), (0.05 + row(s, now, "run", i, 16)) * s.floor.level, 0.025, 0.4);
    }
  }

  reach = s.reveal; // everything from here belongs to this stage
  const F = s.frames.level * calm, S = s.sides.level * calm;

  // ---- Frames ----
  deep = o.deep && frames === "arch";
  const shapes = { square: [4, 9, 16], triangle: [3, 10.5, 16], hexagon: [6, 7.8, 15], circle: [18, 7.6, 14], diamond: [4, 8.6, 12], star: [5, 9.4, 13] };
  if (shapes[frames]) {
    const [n, size, count] = shapes[frames], ring = frames === "circle", star = frames === "star";
    const middle = frames === "triangle" ? 3.4 : ring ? 5 : 4.2;
    for (let i = 0; i < count; i++) {
      const z = 7 + i * s.gap * (ring ? 0.95 : 1), tint = i % 2 ? swap : main;
      const power = F * (star ? 0.7 : 1) * (0.3 + 0.55 * soft[Math.min(19, i)] + at(i, count));
      const start = s.turns[i] + (n === 4 ? Math.PI / 4 : n === 3 || star ? Math.PI / 2 : 0);
      const spot = (k, r, near = 0, turn = start) => {
        const a = turn + (k * Math.PI * 2) / n;
        return [Math.cos(a) * r, middle + Math.sin(a) * r, z - near];
      };
      const step = star ? 2 : 1;
      for (let k = 0; k < n; k++) {
        const [a, b] = [spot(k, size), spot(k + step, size)];
        slab(a, b, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - middle, 0], ring ? 0.22 : star ? 0.16 : 0.3, star ? 0.25 : 0.55, tint, power * 0.5);
        const [c, d] = [spot(k, size * 0.96, star ? 0.3 : 0.62), spot(k + step, size * 0.96, star ? 0.3 : 0.62)];
        const trim = ring ? (k % 3 ? 0 : 0.35) : star ? 0.05 : 0.12; // rings are lit in arcs
        lamp(lerp(c, d, trim), lerp(c, d, ring ? 1 : 1 - trim), tint, power * 1.15, 0.07, 1.1);
      }
      if (frames === "diamond") for (let k = 0; k < 4; k++) {
        const turn = Math.PI / 4 - s.turns[i] * 1.5;
        lamp(spot(k, 5.6, 0, turn), spot(k + 1, 5.6, 0, turn), i % 2 ? main : swap, power * 0.9, 0.05, 0.9);
      }
    }
  } else if (frames === "halo") {
    for (let q = 0; q < 5; q++) {
      const size = 3 + q * 2.1, count = 28, tip = s.tiltNow * (0.4 + q * 0.22), roll = Math.sin(now * 0.4 + q * 0.5) * 0.12;
      const spot = (k) => {
        const a = (k / count) * Math.PI * 2 + s.turns[q] * (q % 2 ? 1 : -1);
        const [x, z] = [Math.cos(a) * size, Math.sin(a) * size];
        return [x, 8.4 + q * 0.35 + z * Math.sin(tip * 0.5) + x * Math.sin(roll + tip * 0.3), 19 + z];
      };
      const tint = q % 2 ? swap : main;
      for (let k = 0; k < count; k++) {
        const chase = 0.45 + 1.1 * Math.max(0, Math.cos((k / count) * Math.PI * 4 - s.drift * 3)) ** 3;
        lamp(spot(k), spot(k + 1), tint, F * chase * (0.4 + soft[q * 3] * 0.6 + at(q, 5) * 0.7), 0.07, 1);
        if (k % 2 === 0) slab(spot(k).map((x, i) => (i === 1 ? x + 0.25 : x)), spot(k + 2).map((x, i) => (i === 1 ? x + 0.25 : x)), [0, 1, 0], 0.1, 0.25, tint, F * 0.2);
      }
    }
  } else if (frames === "arch") {
    for (let i = 0; i < 11; i++) {
      const z = 8 + i * 5.2, tint = i % 2 ? swap : main, power = F * (0.3 + 0.4 * soft[i] + at(i, 11)), n = 10;
      const spot = (k, r, near) => [Math.cos((k / n) * Math.PI) * r, 4.6 + Math.sin((k / n) * Math.PI) * r * 1.15, z - near];
      for (let k = 0; k < n; k++) {
        const [a, b] = [spot(k, 6.6, 0), spot(k + 1, 6.6, 0)];
        slab(a, b, [a[0] + b[0], a[1] + b[1] - 9.2, 0], 0.28, 0.5, tint, power * 0.5);
        lamp(spot(k, 6.3, 0.55), spot(k + 1, 6.3, 0.55), tint, power * (0.5 + 0.5 * Math.sin((k + 0.5) / n * Math.PI)), 0.06, 1);
      }
      for (const side of [-1, 1]) {
        slab([side * 6.6, 0, z], [side * 6.6, 4.6, z], [side, 0, 0], 0.28, 0.5, tint, power * 0.4);
        lamp([side * 6.3, 0.2, z - 0.55], [side * 6.3, 4.6, z - 0.55], tint, power * 0.5, 0.06, 1);
      }
    }
  } else if (frames === "chevron") {
    for (let i = 0; i < 14; i++) {
      const z = 7 + i * 4.4, tint = i % 2 ? swap : main, power = F * (0.25 + 0.4 * soft[i] + at(i, 14)), top = 9.5 + Math.sin(s.drift + i * 0.5) * 1.2;
      for (const side of [-1, 1]) {
        lamp([side * 6.5, top - 4.5, z], [side * 0.25, top, z], tint, power * 1.1, 0.08, 1.2);
        slab([side * 6.6, top - 4.1, z + 0.2], [side * 0.1, top + 0.45, z + 0.2], [0, 1, 0], 0.15, 0.4, tint, power * 0.5);
      }
    }
  } else if (frames === "jaws") {
    for (let i = 0; i < 13; i++) {
      const z = 7 + i * 4.8, tint = i % 2 ? swap : main, power = F * (0.3 + 0.4 * soft[i] + at(i, 13));
      const open = 0.8 + 2.4 * (0.5 + 0.5 * Math.sin(s.turns[i] + i * s.twistNow * 5 + s.drift * 0.4)) - s.punch * 0.6;
      for (const side of [-1, 1]) {
        const [x, w] = [side * (3.4 + open), side * 2.4];
        const low = 0.8 + open * 0.3, high = 9 - open * 0.3;
        for (const [a, b, up] of [[[x, low, z], [x + w, low, z], [0, -1, 0]], [[x + w, low, z], [x + w, high, z], [side, 0, 0]], [[x + w, high, z], [x, high, z], [0, 1, 0]]]) {
          slab(a, b, up, 0.25, 0.5, tint, power * 0.5);
        }
        // One bent tube, set in from the frame so its corners meet.
        const [end, foot, head] = [x + w - side * 0.3, low + 0.3, high - 0.3], bend = [[x, foot], [end, foot], [end, head], [x, head]].map((p) => [...p, z - 0.56]);
        for (let k = 0; k < 3; k++) lamp(bend[k], bend[k + 1], tint, power * 1.1, 0.07, 1.1);
      }
    }
  } else if (frames === "helix") {
    const n = 100;
    const spot = (k, strand) => {
      const a = k * 0.115 + s.drift * 0.8 + s.turns[0] * 0.3 + strand * Math.PI, r = 6 + 0.7 * Math.sin(k * 0.21 - s.pos * 1.5);
      return [Math.cos(a) * r, 5.6 + Math.sin(a) * r, 5 + k * 0.75];
    };
    for (let k = 0; k < n; k++) for (const strand of [0, 1]) {
      const power = F * (0.35 + 0.5 * soft[Math.floor((k / n) * 20)] + at(Math.floor(k / 4), 21) * 0.9);
      lamp(spot(k, strand), spot(k + 1, strand), strand ? two : one, power * 1.1, 0.085, 1.2);
      if (!strand && k % 4 === 0) {
        const [a, b] = [spot(k, 0), spot(k, 1)];
        lamp(lerp(a, b, 0.02), lerp(a, b, 0.3), one, power * 0.8, 0.05, 0.8);
        lamp(lerp(a, b, 0.7), lerp(a, b, 0.98), two, power * 0.8, 0.05, 0.8);
      }
    }
  } else if (frames === "cube") {
    const corner = (k, size, a, b) => {
      const p = [k & 1 ? 1 : -1, k & 2 ? 1 : -1, k & 4 ? 1 : -1].map((x) => x * size);
      const [x, z] = [p[0] * Math.cos(a) - p[2] * Math.sin(a), p[0] * Math.sin(a) + p[2] * Math.cos(a)];
      return [x, 6 + p[1] * Math.cos(b) - z * Math.sin(b), 20 + p[1] * Math.sin(b) + z * Math.cos(b)];
    };
    const edges = [];
    for (let k = 0; k < 8; k++) for (const bit of [1, 2, 4]) if (!(k & bit)) edges.push([k, k | bit]);
    [4.4 + s.punch * 0.5, 2.5 + soft[2] * 0.8, 1.1 + soft[10]].forEach((size, i) => {
      const turn = (s.turns[i * 3] * 0.6 + s.drift * 0.4) * (i % 2 ? -1 : 1), tip = 0.62 + Math.sin(s.drift * 0.4 + i) * 0.4;
      const p = (k) => corner(k, size, turn, tip);
      edges.forEach(([a, b], e) => {
        const power = F * (0.45 + 0.4 * soft[i * 5] + at(i * 4 + (e % 4), 12));
        lamp(p(a), p(b), i % 2 ? swap : main, power * 1.1, 0.1 - i * 0.02, 1.6 - i * 0.3);
      });
      if (!i) for (let k = 0; k < 8; k++) { // struts to the inner cube
        lamp(p(k), corner(k, 2.5 + soft[2] * 0.8, -(s.turns[3] * 0.6 + s.drift * 0.4), 0.62 + Math.sin(s.drift * 0.4 + 1) * 0.4), swap, F * 0.22, 0.025, 0.5);
      }
    });
  }

  if (frames === "globe") {
    const size = 4.6 + s.punch * 0.5, turn = s.drift * 0.5 + s.turns[0] * 0.4, tip = 0.35 + s.tiltNow * 0.6;
    const spot = (lat, lon, r) => {
      const [x, y, z] = [Math.cos(lat) * Math.cos(lon + turn) * r, Math.sin(lat) * r, Math.cos(lat) * Math.sin(lon + turn) * r];
      return [x * Math.cos(tip) - y * Math.sin(tip), 6.4 + x * Math.sin(tip) + y * Math.cos(tip), 18 + z];
    };
    for (let i = -3; i <= 3; i++) for (let k = 0; k < 24; k++) {
      lamp(spot(i * 0.4, k * 0.2618, size), spot(i * 0.4, (k + 1) * 0.2618, size), main, F * (0.35 + at(i + 3, 7) * 0.9) + soft[(i + 3) * 2] * 0.15, 0.045, 0.7);
    }
    for (let i = 0; i < 12; i++) for (let k = -6; k < 6; k++) {
      lamp(spot(k * 0.2618, i * 0.5236, size), spot((k + 1) * 0.2618, i * 0.5236, size), swap, F * (0.2 + at(i, 12) * 0.4), 0.03, 0.5);
    }
    for (let i = 0; i < 40; i++) { // spikes that follow the spectrum
      const lat = Math.asin(1 - (2 * (i + 0.5)) / 40), lon = i * 2.4, loud = soft[i >> 1];
      lamp(spot(lat, lon, size * 1.06), spot(lat, lon, size * (1.1 + loud * 0.7)), i & 1 ? main : swap, 0.1 + loud * 0.9, 0.05, 0.8);
    }
  } else if (frames === "pyramid") {
    for (let q = 0; q < 5; q++) {
      const turn = (s.turns[q] * 0.5 + s.drift * 0.25) * (q % 2 ? -1 : 1), size = 6.6 - q * 1.25, y = 2.2 + q * 1.75 + Math.sin(s.pos * 0.785 - q * 0.7) * 0.45;
      const spot = (k, r, h) => [Math.cos(turn + k * Math.PI / 2) * r, h, 21 + Math.sin(turn + k * Math.PI / 2) * r];
      const power = F * (0.4 + at(q, 5)) + soft[q * 3] * 0.3, tint = q % 2 ? swap : main;
      for (let k = 0; k < 4; k++) {
        lamp(spot(k, size, y), spot(k + 1, size, y), tint, power * 1.1, 0.08, 1.3);
        lamp(spot(k, size, y), spot(k, size - 1.1, y + 1.55), tint, power * 0.7, 0.05, 0.9);
        slab(spot(k, size, y + 0.3), spot(k + 1, size, y + 0.3), [0, 1, 0], 0.2, 0.3, tint, power * 0.5);
      }
    }
    lamp([0, 11.6, 21], [0, 11.6 + 40 * (0.2 + s.punch), 21], main, F * 0.9 + s.punch * 0.6, 0.12, 2, 1);
  } else if (frames === "vortex") {
    for (let i = 0; i < 26; i++) {
      const z = 5 + i * 2.7, n = 12, turn = s.turns[Math.min(19, i)] + i * 0.13 + s.drift * 0.8, tint = lerp(one, two, 0.5 + 0.5 * Math.sin(i * 0.5 - s.drift * 1.5));
      const size = 6.2 + 1.6 * Math.sin(i * 0.45 - s.pos * 0.785) + s.punch, cx = Math.sin(i * 0.16 + s.drift * 0.4) * i * 0.12, cy = 5 + Math.cos(i * 0.13 + s.drift * 0.3) * i * 0.06;
      const power = F * (0.3 + at(i, 26)) + soft[Math.min(19, i)] * 0.3;
      for (let k = 0; k < n; k++) {
        const a = turn + (k / n) * Math.PI * 2, b = a + 0.3;
        lamp([cx + Math.cos(a) * size, cy + Math.sin(a) * size, z], [cx + Math.cos(b) * size, cy + Math.sin(b) * size, z + 0.7], k % 3 ? tint : lerp(tint, white, 0.35), power, 0.07, 0.9);
      }
    }
  } else if (frames === "lotus") {
    for (let q = 0; q < 3; q++) {
      const n = 8 + q * 4, open = 0.22 + q * 0.27 + 0.18 * Math.sin(s.pos * 0.785 - q * 0.6) + s.punch * 0.2, long = 5.4 + q * 1.3;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + s.turns[q] * 0.4 * (q % 2 ? -1 : 1);
        const power = F * (0.3 + at(i % 8, 8) * 0.8) + soft[q * 4 + (i % 4)] * 0.25, tint = q % 2 ? swap : main;
        // A petal: two edges that bow out and meet at the tip.
        const spot = (k, edge) => {
          const t = k / 6, out = 1 + Math.sin(open) * long * t, up = 1.6 + Math.cos(open) * long * t * (1.25 - 0.45 * t * open), w = Math.sin(t * Math.PI) * 0.3 * edge;
          return [Math.cos(a + w) * out, up, 19 + Math.sin(a + w) * out];
        };
        for (let k = 0; k < 6; k++) for (const edge of [-1, 1]) lamp(spot(k, edge), spot(k + 1, edge), lerp(tint, white, k / 24), power * (0.3 + k * 0.09), 0.045, 0.6);
      }
    }
    lamp([0, 1.2, 19], [0, 2.6 + s.punch * 2, 19], lerp(main, white, 0.3), F * 0.5, 0.18, 2.4);
  }

  // ---- Sides ----
  deep = o.deep && !["wave", "panels", "crowd", "forest"].includes(sides);
  for (const side of sides === "none" ? [] : [-1, 1]) {
    const g = side < 0 ? s.left : s.right, own = lerp(one, two, side < 0 ? s.sides.mix : 1 - s.sides.mix);
    if (sides === "spectrum") {
      const tops = v.peaks(24, { fall: "medium", quiet: -82, loud: -16, hold: 0.25 });
      for (let i = 23; i >= 0; i--) {
        const x = side * (6 + i * 0.12), z = 6 + i * 2.1, tall = 0.15 + bars[i] ** 1.4 * 10, top = 0.35 + tops[i] ** 1.4 * 10;
        lamp([x, 0.1, z], [x, tall, z], own, 0.12 + bars[i] * 0.5 + S * 0.3, 0.07, 1.1);
        lamp([x, top, z], [x, top + 0.07, z], lerp(own, white, 0.5), 0.15 + tops[i], 0.07, 0.6);
        slab([x + side * 0.5, 0, z], [x + side * 0.5, 11, z], [side, 0, 0], 0.12, 0.7, own, 0.03 + bars[i] * 0.22);
      }
    } else if (sides === "towers") {
      for (let i = 8; i >= 0; i--) {
        const x = side * (8.5 + (i % 2) * 1.6), z = 9 + i * 7, tall = 12 + ((i * 7) % 5) * 1.6, tint = of(i % 2 ? g : s.sides);
        const power = S * (0.35 + at(i, 9)) + soft[i * 2] * 0.22;
        slab([x, 0, z], [x, tall, z], [side, 0, 0], 1.5, 1.6, tint, power * 0.4);
        const edge = x - side * 1.58;
        lamp([edge, 0.2, z - 1.78], [edge, tall, z - 1.78], tint, power * 1.2, 0.07, 1.3);
        for (let k = 0; k < 5; k++) lamp([x - side * 1.1, 1 + k * 2.2, z - 1.75], [x + side * 1.1, 1 + k * 2.2, z - 1.75], tint, clamp(soft[i * 2] * 7 - k, 0, 1) * 0.6, 0.05, 0.5);
      }
    } else if (sides === "blades") {
      for (let i = 10; i >= 0; i--) {
        const z = 7 + i * 4.6, lean = 2.6 + Math.sin(s.drift * 0.6 + i * 0.4) * 1.1, tint = of(i % 2 ? s.sides : g);
        const power = S * (0.25 + at(i, 11)) + soft[Math.min(19, i * 2)] * 0.25;
        const [a, b] = [[side * 6.4, 0.1, z], [side * (6.4 + lean), 7.5, z + 1.5]];
        lamp(a, b, tint, power, 0.08, 1.1);
        slab([a[0] + side * 0.35, 0, z], [b[0] + side * 0.35, b[1] + 0.5, b[2]], [side, 0, 0], 0.16, 0.4, tint, power * 0.5);
      }
    } else if (sides === "columns") {
      for (let i = 8; i >= 0; i--) for (let k = 0; k < 3; k++) {
        const x = side * (8.6 + k * 0.9), z = 8 + i * 6 + k * 0.5, tall = 11 - k * 2.6;
        const power = S * (0.2 + at(i * 3 + k, 27)) + soft[Math.min(19, i * 2 + k)] * 0.35;
        lamp([x, 0.1, z], [x, tall, z], k === 1 ? own : of(g), power, 0.06, 1);
        if (!k) slab([x + side * 0.9, 0, z + 0.9], [x + side * 0.9, 0.5, z + 0.9], [side, 0, 0], 1.6, 1, own, power * 0.4);
      }
    } else if (sides === "panels") {
      for (let i = 0; i < 15; i++) {
        const z = 6.5 + i * 2.3, x = side * 7.4, loud = bars[Math.min(23, Math.floor(i * 1.5))] * 9;
        for (let k = 0; k < 9; k++) {
          const lit = clamp(loud - k) * 0.75 + S * 0.25 * at(i + k, 24) + 0.025;
          const y = 0.7 + k * 1.02;
          lamp([x, y, z - 0.62], [x, y, z + 0.62], lerp(own, side < 0 ? two : one, k / 11), lit * 0.85, 0.13, 0.6);
        }
        slab([x + side * 0.4, 0, z], [x + side * 0.4, 10, z], [side, 0, 0], 0.12, 1.1, own, 0.04 + loud * 0.012);
      }
    } else if (sides === "crystals") {
      for (let i = 11; i >= 0; i--) {
        const z = 8 + i * 4.3, x = side * (7 + dice(i, side) * 2.5), tall = 3.5 + dice(i, side + 7) * 6.5;
        const [a, b] = [[x, -0.5, z], [x + (dice(i, 3 + side) - 0.35) * side * 4, tall, z + (dice(i, 5) - 0.5) * 3]];
        const tint = of(i % 2 ? g : s.sides), power = S * (0.3 + at(i, 12)) + soft[i] * 0.3, w = 0.35 + dice(i, 9) * 0.45;
        slab(a, b, [side, 0, dice(i, 2) - 0.5], w, w, tint, power * 1.3);
        for (const q of [-1, 1]) lamp([a[0] + q * (w + 0.03), a[1], z - w - 0.05], [b[0] + q * (w + 0.03), b[1], b[2] - w - 0.05], tint, power * (q === -side ? 1 : 0.4), 0.04, 0.9);
      }
    } else if (sides === "wave") {
      const wave = side < 0 ? v.left : v.right;
      for (let q = 0; q < 3; q++) for (let i = 0; i < 40; i++) {
        const z = 4.5 + i * 1.2 + q * 0.4, x = side * (5.4 + q * 2.6 + 0.9 * Math.sin(i * 0.2 + s.drift));
        const sound = (wave[Math.floor((i / 40) * wave.length)] || 0) * 3;
        const y = 2.4 + q * 1.9 + Math.sin(i * 0.33 - s.pos * 1.2 + q * 0.9) * (0.5 + s.heat * 1.2) + sound;
        const half = 0.18 + soft[Math.min(19, i >> 1)] * 1.5;
        lamp([x, y - half, z], [x, y + half, z], lerp(own, side < 0 ? two : one, 0.5 + 0.5 * Math.sin(i * 0.15 - s.drift)), 0.2 + S * (0.2 + at(i >> 1, 22) * 0.8) + soft[Math.min(19, i >> 1)] * 0.3, 0.06, 0.9);
      }
    } else if (sides === "crowd") {
      if (o.deep) for (let i = 0; i < 6; i++) { // floating stands
        const z = 8 + i * 5, out = 7.5 + z * 0.55;
        slab([side * 3.5, -0.2, z], [side * out, -0.2, z], [0, 1, 0], 0.18, 2.3, own, S * 0.3);
        lamp([side * 3.5, -0.2, z - 2.35], [side * out, -0.2, z - 2.35], own, 0.15 + S * (0.2 + at(i, 6) * 0.7), 0.05, 0.8);
      }
      for (let i = 0; i < 95; i++) {
        const z = 6.5 + dice(i, side) ** 1.3 * 28, x = side * (3.9 + dice(i, side + 4) * (3 + z * 0.55)), shy = dice(i, 8);
        const hop = Math.abs(Math.sin((s.pos + shy * 0.12) * Math.PI)) * 0.3 * clamp(s.heat * 1.6), sway = Math.sin(s.pos * Math.PI * 0.5 + x * 0.1 + shy) * 0.55;
        const y = 1.05 + shy * 0.3 + hop;
        slab([x, 0, z], [x, y, z], [1, 0, 0], 0.23, 0.15, own, 0.25 * S);
        slab([x, y + 0.06, z], [x, y + 0.34, z], [1, 0, 0], 0.12, 0.12, own, 0.3 * S);
        if (shy > 0.3) { // arm up, light in hand
          const hand = [x + 0.2 + Math.sin(sway) * 0.25, y + 0.62, z];
          slab([x + 0.2, y - 0.1, z], hand, [0, 0, 1], 0.05, 0.05, own, 0.25 * S);
          lamp(hand, [hand[0] + Math.sin(sway) * 0.75, hand[1] + Math.cos(sway) * 0.75, z], shy > 0.65 ? one : two, 0.45 + S * 0.5, 0.045, 0.5);
        }
      }
    } else if (sides === "forest") {
      for (let i = 0; i < 60; i++) {
        const z = 4.5 + i * 0.95, x = side * (4 + dice(i, side) ** 1.4 * 14), low = dice(i, 4) * 3, tall = 2 + dice(i, side + 6) * 7;
        const power = S * (0.12 + at(Math.floor(dice(i, 12) * 16), 16) * 0.9) + soft[Math.floor(dice(i, 1) * 19)] * 0.45;
        lamp([x, low, z], [x, low + tall, z], lerp(own, side < 0 ? two : one, dice(i, 7) > 0.7 ? 1 : 0), power, 0.05, 1);
        lamp([x, low + tall, z], [x, 14, z], white, 0.012, 0.012, 0.1);
      }
    } else if (sides === "skyline") {
      for (let i = 11; i >= 0; i--) {
        const z = 12 + i * 5, x = side * (9 + dice(i, side) * 6), w = 1.4 + dice(i, side + 2) * 0.9, tall = 6 + dice(i, side + 3) * 15;
        const tint = of(i % 2 ? g : s.sides), power = S * (0.3 + at(i, 12));
        slab([x, 0, z], [x, tall, z], [side, 0, 0], w, w, tint, power * 0.25);
        const face = z - w - 0.04;
        for (const q of [-1, 1]) lamp([x + q * w, 0, face], [x + q * w, tall, face], tint, power * 0.8, 0.05, 0.9);
        lamp([x - w, tall, face], [x + w, tall, face], tint, power, 0.05, 0.9);
        for (let k = 0; k < tall / 1.5 - 1; k++) {
          const lit = dice(i * 9 + k, Math.floor(s.pos / 4) + side) > 0.5 ? 0.35 : 0.04;
          lamp([x - w * 0.6, 1.2 + k * 1.5, face], [x + w * 0.6, 1.2 + k * 1.5, face], lerp(tint, white, 0.25), lit + clamp(soft[Math.min(19, i + 2)] * tall / 1.5 - k) * 0.3, 0.07, 0.4);
        }
      }
    }
  }

  // ---- Ceiling ----
  deep = false;
  if (roof === "arches") for (let i = 0; i < 7; i++) {
    const z = 9 + i * 8, y = 11.2, power = F * (0.25 + at(i, 7));
    lamp([-7, y, z], [7, y, z], i % 2 ? one : two, power, 0.07, 1.1);
    slab([-8, y + 0.35, z], [8, y + 0.35, z], [0, 1, 0], 0.25, 0.4, main, power * 0.4);
  } else if (roof === "rails") for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 2.7;
    for (let k = 0; k < 9; k++) lamp([x, 10.8, 7 + k * 6], [x, 10.8, 11.6 + k * 6], (i + k) % 2 ? main : swap, F * (0.15 + at((i % 2 ? 8 - k : k), 9)), 0.06, 0.9);
  } else if (roof === "kinetic") for (let i = 0; i < 7; i++) for (let k = 0; k < 10; k++) {
    const x = (i - 3) * 2.1, z = 7 + k * 3.9, d = Math.hypot(i - 3, k - 4.5);
    const y = 7.6 + Math.sin(d * 0.8 - s.pos * 1.57) * 1.3 + Math.sin(x * 0.4 + s.drift) * 0.5;
    lamp([x - 0.75, y, z], [x + 0.75, y, z], lerp(one, two, 0.5 + 0.5 * Math.sin(d * 0.6 - s.drift)), F * (0.25 + at(Math.round(d * 2), 11)) + soft[Math.min(19, Math.round(d * 3))] * 0.3, 0.085, 1);
    lamp([x, y, z], [x, 13, z], white, 0.012, 0.012, 0.1);
  } else if (roof === "rain") for (let i = 0; i < 130; i++) {
    const x = (dice(i, 1) - 0.5) * 26, z = 5 + dice(i, 2) * 45, pace = 0.5 + dice(i, 3);
    if (Math.abs(x) < 1.6 && z < 12) continue;
    const fall = o.deep ? 30 : 15, y = 15 - ((dice(i, 4) * fall + s.drift * 7 * pace) % fall), long = 0.5 + dice(i, 5) * 1.4 + s.punch * 1.2;
    lamp([x, o.deep ? y : Math.max(0.05, y), z], [x, y + long, z], x < 0 ? main : swap, F * (0.4 + 0.5 * at(i % 16, 16)) * (o.deep ? clamp((y + 15) / 6) : clamp(y / 2)) + 0.1 * calm, 0.035, 0.6);
    if (y < 1 && !o.deep) lamp([x - 0.7 * (1 - y), 0.03, z], [x + 0.7 * (1 - y), 0.03, z], x < 0 ? main : swap, F * y, 0.02, 0.5); // splash
  } else if (roof === "truss") for (let q = 0; q < 4; q++) {
    const z = 13 + q * 11, y = 11;
    for (const h of [0, 0.9]) slab([-12, y + h, z], [12, y + h, z], [0, 1, 0], 0.09, 0.12, main, F * 0.4);
    for (let i = 0; i < 12; i++) slab([-12 + i * 2, y + (i & 1) * 0.9, z], [-10 + i * 2, y + (~i & 1) * 0.9, z], [0, 0, 1], 0.05, 0.05, main, F * 0.4);
    for (let i = 0; i < 6; i++) {
      const x = (i - 2.5) * 3.8, a = Math.sin(s.drift * 0.9 * o.sweep + i * (0.5 + s.spreadNow) + q) * 0.65, b = 0.15 + Math.sin(s.drift * 0.6 + q * 2) * 0.3;
      const tint = (i + q) % 2 ? main : swap, power = F * (0.25 + at(i + q, 9));
      const p = [x, y - 0.45, z];
      lamp(p, [x + Math.sin(a) * 15, y - 0.45 - Math.cos(a) * 14, z + b * 14], tint, power * 0.5, 0.03, 0.3, 0.9, 5);
      lamp(p, p, lerp(tint, white, 0.4), power * 1.5, 0.16, 1.2);
    }
  }

  // ---- Back wall ----
  deep = o.deep && (rear === "wall" || rear === "monolith");
  const lift = wall * calm + s.build * 0.35;
  if (rear === "ring") {
    for (let q = 0; q < 4; q++) for (let k = 0; k < 48; k++) {
      const size = [21, 24.5, 28, 15][q] + s.punch * (2.4 - q * 0.5), turn = s.drift * [0.1, -0.25, 0.17, -0.4][q];
      const spot = (x) => [Math.cos(turn + (x / 48) * Math.PI * 2) * size, 15 + Math.sin(turn + (x / 48) * Math.PI * 2) * size, 76];
      if (q && (k + q * 3) % [1, 12, 8, 16][q] > [0, 7, 2, 4][q]) continue;
      lamp(spot(k), spot(k + 1), q % 2 ? swap : far, lift * (q ? 0.9 : 1.6) + soft[k % 20] * 0.25, q ? 0.18 : 0.42, q ? 2.6 : 6);
    }
    for (let k = 0; k < 48; k++) { // the spectrum, all the way round
      const a = (k / 48) * Math.PI * 2 + Math.PI / 2, loud = bars[Math.floor(Math.abs(((k / 24) % 2) - 1) * 23)];
      const spot = (x) => [Math.cos(a) * x, 15 + Math.sin(a) * x, 76];
      lamp(spot(20 + s.punch * 2.4), spot(19.4 - loud * 9), k & 1 ? far : swap, 0.05 + loud * 0.7 * calm, 0.2, 1.8);
    }
  } else if (rear === "wall") for (let i = 0; i < 46; i++) {
    const k = Math.abs(i - 22.5), x = (i - 22.5) * 1.7, loud = bars[Math.min(23, Math.floor(k * 1.04))], top = 1 + loud ** 1.3 * 27;
    lamp([x, 0.6, 72], [x, top, 72], lerp(i < 23 ? one : two, far, clamp(1 - k / 14)), 0.12 + loud * 0.75 + lift * 0.3, 0.42, 2);
    lamp([x - 0.3, top + 1.4, 72], [x + 0.3, top + 1.4, 72], white, 0.1 + loud * 0.5, 0.2, 1.2);
  } else if (rear === "burst") for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2 + s.turns[4] * 0.25, k = Math.abs(((i / 24) % 2) - 1), loud = soft[Math.floor(k * 19)];
    const spot = (x) => [Math.cos(a) * x, 14 + Math.sin(a) * x, 74], tint = i % 2 ? far : of(s.back, true);
    lamp(spot(8), spot(9.5 + loud * 22 + lift * 5), tint, 0.15 + lift * 0.9 + loud * 0.35, 0.24, 2.4);
    const far2 = 12 + ((s.drift * 6 + dice(i) * 30) % 30);
    lamp(spot(far2), spot(far2 + 1.6), tint, lift * 0.9 * clamp((42 - far2) / 12), 0.16, 1.6);
  } else if (rear === "portal") for (let i = 0; i < 9; i++) {
    const k = (i / 9 + s.drift * 0.1) % 1, size = 3 + k ** 1.6 * 38, n = frames === "triangle" ? 3 : 4;
    const spot = (q) => { const a = (n === 3 ? Math.PI / 2 : Math.PI / 4) + (q * Math.PI * 2) / n + k * s.twistNow * 6; return [Math.cos(a) * size, 13 + Math.sin(a) * size, 74]; };
    for (let q = 0; q < n; q++) lamp(spot(q), spot(q + 1), i % 2 ? far : of(s.back, true), (0.3 + lift * 1.4) * Math.sin(k * Math.PI), 0.28, 3.2);
  } else if (rear === "wings") for (const side of [-1, 1]) {
    const flap = Math.sin(s.pos * Math.PI * 0.25) * 0.14 + s.punch * 0.12;
    for (let i = 0; i < 18; i++) { // feathers, longest near the top
      const k = i / 17, a = 1.35 - k * 1.75 + flap * (1 - k), long = (15 + 17 * Math.sin((1 - k) * 2.2)) * (0.75 + soft[Math.floor(k * 19)] * 0.5);
      const root = [side * (1.5 + k * 1.5), 15 - k * 7, 58], bend = 0.55;
      const spot = (t) => { const c = a - t * t * bend * (0.4 + k); return [root[0] + side * Math.cos(c) * long * t, root[1] + Math.sin(c) * long * t, 58]; };
      for (let q = 0; q < 5; q++) lamp(spot(q / 5), spot((q + 1) / 5), lerp(far, side < 0 ? one : two, k), (0.22 + lift * (0.45 + at(i, 18) * 0.8)) * (1.15 - q * 0.17), 0.2, 2.2);
    }
    lamp([side * 0.8, 6, 58], [side * 0.8, 17, 58], lerp(far, white, 0.4), 0.3 + lift, 0.3, 3);
  } else if (rear === "monolith") {
    const [w, h, z] = [7, 24, 44], hum = 0.25 + lift * 1.4;
    slab([0, 0, z], [0, h, z], [1, 0, 0], w, 1.2, far, 0.02);
    for (const side of [-1, 1]) {
      lamp([side * w, 0.2, z - 1.3], [side * w, h, z - 1.3], side < 0 ? one : two, hum, 0.18, 3.5);
      for (let i = 0; i < 9; i++) { // rays escaping from behind
        const a = side * (0.25 + i * 0.16 + Math.sin(s.drift * 0.3 + i) * 0.05);
        lamp([side * w * 0.8, h * 0.62, z + 3], [side * w * 0.8 + Math.sin(a) * 60, h * 0.62 + Math.cos(a) * 60, z + 5], far, lift * (0.3 + at(i, 9)), 0.16, 3, 1.4);
      }
    }
    lamp([-w, h, z - 1.3], [w, h, z - 1.3], far, hum, 0.18, 3.5);
    for (let i = 0; i < 20; i++) { // the sound, written on its face
      const long = soft[i] ** 1.3 * w * 0.85, y = 2.5 + i * 1.08;
      lamp([-long, y, z - 1.35], [long, y, z - 1.35], lerp(one, two, i / 19), 0.08 + soft[i] * 0.9, 0.14, 1.2);
    }
  }

  reach = 999;
  deep = false;
  if (o.dust) for (const d of s.dust) {
    const z = 3 + ((d[2] * 26 - s.drift * 0.7) % 26 + 26) % 26;
    const p = [(d[0] - 0.5) * 18 + Math.sin(now * 0.2 + d[3] * 9) * 0.6, (o.deep ? -6 : 0.4) + ((d[1] * (o.deep ? 15 : 9) + now * 0.05) % (o.deep ? 15 : 9)), z];
    lamp(p, p, lerp(d[3] < 0.5 ? one : two, white, 0.3), 0.1 + 0.35 * wall * d[3], 0.012, 0.06);
  }
}

// ---- WebGL ----
// How far away this pixel meets the runway, for the floor that is nothing but runway. -1 if it doesn't.
let deck = `
float deck() {
  vec3 ray = transpose(turn) * vec3((gl_FragCoord.xy / lens.z - vec2(lens.y, 1.)) / lens.x, 1.);
  if (ray.y > -.0005) return -1.;
  float t = eye.y / -ray.y; vec3 spot = eye + ray * t;
  return abs(spot.x) < 2.6 && spot.z < 80. ? t : -1.;
}
`;
let shaders = {
  // One lamp: a capsule of light between two points, always turned to face you.
  lampV: `#version 300 es
precision highp float;
layout(location=0) in vec2 corner;
layout(location=1) in vec3 a; layout(location=2) in vec3 b; layout(location=3) in vec3 tint; layout(location=4) in vec4 form;
uniform mat3 turn; uniform vec3 eye; uniform vec3 lens; uniform float flip; uniform float kind;
flat out vec2 pa; flat out vec2 pb; flat out vec4 size; flat out vec3 ink; flat out vec4 span; flat out float fadeEnd;
out vec2 where;
void main() {
  vec3 A = a, B = b; float s0 = 0., s1 = 1.;
  gl_Position = vec4(2., 2., 2., 1.); where = vec2(0.); pa = pb = vec2(0.); size = vec4(0.); ink = vec3(0.); span = vec4(0.); fadeEnd = 0.;
  bool open = kind > 2.5 && flip > 0.;
  if (max(A.y, B.y) < 0. && !open) return;
  if (open) {}
  else if (A.y < 0.) { s0 = -A.y / (B.y - A.y); A = mix(A, B, s0); }
  else if (B.y < 0.) { s1 = A.y / (A.y - B.y); B = mix(A, B, s1); }
  A.y *= flip; B.y *= flip;
  A = turn * (A - eye); B = turn * (B - eye);
  float near = .6;
  if (max(A.z, B.z) < near) return;
  float l0 = s0, l1 = s1;
  if (A.z < near) { float k = (near - A.z) / (B.z - A.z); A = mix(A, B, k); s0 = mix(l0, l1, k); }
  else if (B.z < near) { float k = (near - A.z) / (B.z - A.z); B = mix(A, B, k); s1 = mix(l0, l1, k); }
  pa = A.xy * lens.x / A.z; pb = B.xy * lens.x / B.z;
  float soften = flip < 0. ? 1.7 : 1.;
  vec2 wide = soften * lens.x * (1. + form.w * vec2(s0, s1)) / vec2(A.z, B.z); // form.w opens a beam into a cone
  size = vec4(form.x * wide, form.y * wide);
  size.zw = max(size.zw, vec2(4. / lens.z));
  vec2 d = pb - pa; float len = length(d);
  d = len > 1e-5 ? d / len : vec2(1., 0.);
  vec2 n = vec2(-d.y, d.x);
  float r = max(size.z, size.w);
  vec2 p = corner.x < 0. ? pa - d * size.z : pb + d * size.w;
  p += n * corner.y * (corner.x < 0. ? size.z : size.w);
  if (len < r) p = (pa + pb) * .5 + (d * corner.x + n * corner.y) * (r + len);
  where = p; ink = tint;
  span = vec4(1. / A.z, 1. / B.z, s0, s1);
  gl_Position = vec4(p.x / lens.y, p.y, 0., 1.); // the depth is worked out per pixel, below
  fadeEnd = form.z;
}`,
  lampF: `#version 300 es
precision highp float;
flat in vec2 pa; flat in vec2 pb; flat in vec4 size; flat in vec3 ink; flat in vec4 span; flat in float fadeEnd;
in vec2 where; out vec4 result;
uniform vec3 lens; uniform float haze; uniform float flip; uniform float gloss; uniform mat3 turn; uniform vec3 eye; uniform float time; uniform float kind;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(float x) { float i = floor(x), f = fract(x); return mix(hash(vec2(i, 1.)), hash(vec2(i + 1., 1.)), f * f * (3. - 2. * f)); }
` + deck + `void main() {
  vec2 at = where;
  float shine = 1.;
  if (flip < 0.) { // the floor
    vec3 ray = transpose(turn) * vec3(at / lens.x, 1.);
    if (ray.y > -.0005) discard;
    vec3 spot = eye + ray * (eye.y / -ray.y);
    shine = gloss * mix(1., .3, clamp(-ray.y * 2.2, 0., 1.));
    if (kind < .5) { // big panels, some glossier than others
      vec2 tile = spot.xz / vec2(2.6, 3.4), edge = abs(fract(tile) - .5);
      float blur = fwidth(tile.y) * 1.5 + .012;
      shine *= 1. - smoothstep(.5 - blur, .5, max(edge.x, edge.y)) * .55 * exp(-spot.z * .03);
      shine *= mix(.7 + .3 * hash(floor(tile)), .85, clamp(spot.z / 50., 0., 1.));
    } else if (kind > 2.5) { // only the runway shines
      if (deck() < 0.) discard;
      shine *= 1.3;
    } else if (kind > 1.5) { // water: the reflection sways
      float calm = exp(-spot.z * .035);
      float ripple = sin(spot.z * 2.1 + time * 1.7 + sin(spot.x * 1.1 + time)) + .6 * sin(spot.z * 4.7 - time * 2.3 + spot.x * 1.9) + .4 * sin(spot.x * 5.3 + spot.z * 7.9 + time * 3.1);
      at += vec2(ripple, ripple * .6) * .012 * calm;
      shine *= 1. + ripple * .16 * calm;
    }
  }
  vec2 d = pb - pa; float dd = dot(d, d);
  float t = dd > 1e-9 ? clamp(dot(at - pa, d) / dd, 0., 1.) : 0.;
  float dist = length(at - pa - d * t);
  float core = mix(size.x, size.y, t), halo = mix(size.z, size.w, t);
  float px = 1. / lens.z, thin = min(1., core / (px * .8));
  core = max(core, px * .8);
  float r = clamp(dist / halo, 0., 1.);
  float body = 1. - smoothstep(core - px, core + px, dist);
  float glow = pow(1. - r, 4.) * .32 + pow(1. - r, 12.) * .5;
  float inv = mix(span.x, span.y, t), z = 1. / inv;
  if (kind > 2.5 && flip > 0.) { // the runway hides what is under it
    float low = eye.y + (transpose(turn) * vec3((pa + d * t) / lens.x, 1.)).y * z, near = deck();
    if (low < -.03 && near > 0. && z > near) discard;
  }
  // The depth of the tube itself at this point, a touch forward so it sits on its frame, not in it.
  gl_FragDepth = clamp(1.001 - .6 / max(.6, z - .12), 0., 1.);
  float s = mix(span.z * span.x, span.w * span.y, t) / inv;
  float power = (body * 5. * thin + glow) * exp(-z * haze);
  if (fadeEnd > 0.) power *= pow(max(0., 1. - s), fadeEnd) * (.72 + .56 * noise(s * 16. + ink.r * 7. + pa.x * 3. - time * .7)); // smoke drifting through
  power *= shine;
  result = vec4(min(ink * power, vec3(40.)), 1.);
}`,
  slabV: `#version 300 es
precision highp float;
layout(location=0) in vec3 corner; layout(location=1) in vec3 face;
layout(location=2) in vec3 a; layout(location=3) in vec3 b; layout(location=4) in vec3 up; layout(location=5) in vec2 size; layout(location=6) in vec3 tint;
uniform mat3 turn; uniform vec3 eye; uniform vec3 lens; uniform float flip;
flat out vec3 ink; flat out vec3 rim; centroid out float tall; centroid out float away; centroid out vec4 side;
void main() {
  vec3 x = normalize(b - a), y = normalize(up - x * dot(up, x)), z = cross(x, y);
  vec3 p = mix(a, b, corner.x + .5) + y * corner.y * 2. * size.x + z * corner.z * 2. * size.y;
  vec3 n = x * face.x + y * face.y + z * face.z;
  tall = p.y;
  float inner = max(0., -face.y), front = max(0., -n.z);
  ink = tint * (inner * .3 + front * .035 + .006) + vec3(.0009, .001, .0014) * (1. + front);
  rim = tint * (.05 + inner * .25 + front * .22);
  vec3 full = vec3(length(b - a), size * 2.), spot = corner * full;
  side = abs(face.x) > .5 ? vec4(spot.yz, full.yz) : abs(face.y) > .5 ? vec4(spot.xz, full.xz) : vec4(spot.xy, full.xy);
  p.y *= flip;
  p = turn * (p - eye);
  away = p.z;
  gl_Position = vec4(p.x * lens.x / lens.y, p.y * lens.x, 1.002 * p.z - 1.2, p.z);
}`,
  slabF: `#version 300 es
precision highp float;
flat in vec3 ink; flat in vec3 rim; centroid in float tall; centroid in float away; centroid in vec4 side; out vec4 result;
uniform float haze; uniform vec3 fog; uniform float flip; uniform float gloss; uniform float kind; uniform mat3 turn; uniform vec3 eye; uniform vec3 lens;
` + deck + `void main() {
  if (kind < 2.5 || flip < 0.) { if (tall < 0.) discard; }
  if (kind > 2.5) {
    float near = deck();
    if (flip < 0. ? near < 0. : tall < 0. && near > 0. && away > near) discard;
  }
  float k = exp(-max(away, 0.) * haze * 1.4);
  vec2 edge = side.zw * .5 - abs(side.xy);
  float fine = max(.035, away * .0016);
  vec3 lit = ink + rim * (1. - smoothstep(0., fine, min(edge.x, edge.y))) * min(1., .035 * 640. / max(away, 1.) * .1 + .35);
  result = vec4(clamp(mix(fog, lit * (flip < 0. ? gloss * .5 : 1.), k), 0., 8.), 1.);
}`,
  fullV: `#version 300 es
out vec2 uv;
void main() { uv = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(uv * 2. - 1., 0., 1.); }`,
  // Drifting haze, lit from the back of the stage.
  hazeF: `#version 300 es
precision highp float;
in vec2 uv; out vec4 result;
uniform vec3 lens; uniform mat3 turn; uniform vec3 fog; uniform vec3 one; uniform vec3 two; uniform vec4 power; uniform float time; uniform vec3 eye; uniform float kind;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
` + deck + `void main() {
  vec2 p = (uv * 2. - 1.) * vec2(lens.y, 1.);
  vec3 ray = normalize(transpose(turn) * vec3(p / lens.x, 1.));
  float up = ray.y;
  vec2 q = vec2(ray.x * 3., up * 5.);
  float smoke = noise(q + vec2(time * .07, -time * .03)) * .6 + noise(q * 2.3 - vec2(time * .05, time * .04)) * .4;
  float low = exp(-abs(up) * 5.);
  vec3 lit = fog * low * (.4 + 1.2 * smoke);
  lit += one * power.x * exp(-max(0., ray.x + .55) * 3.) * smoke * .03 * power.w;
  lit += two * power.y * exp(-max(0., .55 - ray.x) * 3.) * smoke * .03 * power.w;
  if (up < 0.) lit *= mix(1., power.z * .3, smoothstep(0., .22, -up));
  if (kind > 2.5 && deck() > 0.) lit *= .25;
  result = vec4(lit + vec3(.0006, .0007, .0011), 1.);
}`,
  downF: `#version 300 es
precision highp float;
in vec2 uv; out vec4 result; uniform sampler2D image; uniform vec2 dot1; uniform float cap;
void main() {
  vec3 s = texture(image, uv).rgb * 4.;
  s += texture(image, uv + dot1 * vec2(1, 1)).rgb + texture(image, uv + dot1 * vec2(-1, 1)).rgb;
  s += texture(image, uv + dot1 * vec2(1, -1)).rgb + texture(image, uv + dot1 * vec2(-1, -1)).rgb;
  result = vec4(clamp(s / 8., vec3(0.), vec3(cap)), 1.);
}`,
  upF: `#version 300 es
precision highp float;
in vec2 uv; out vec4 result; uniform sampler2D image; uniform vec2 dot1; uniform float cap;
void main() {
  vec3 s = texture(image, uv).rgb * 4.;
  s += (texture(image, uv + dot1 * vec2(1, 0)).rgb + texture(image, uv - dot1 * vec2(1, 0)).rgb + texture(image, uv + dot1 * vec2(0, 1)).rgb + texture(image, uv - dot1 * vec2(0, 1)).rgb) * 2.;
  s += texture(image, uv + dot1).rgb + texture(image, uv - dot1).rgb + texture(image, uv + dot1 * vec2(1, -1)).rgb + texture(image, uv + dot1 * vec2(-1, 1)).rgb;
  result = vec4(s / 16. * cap, 1.);
}`,
  // Smears bright light sideways, like an anamorphic lens.
  streakF: `#version 300 es
precision highp float;
in vec2 uv; out vec4 result; uniform sampler2D image; uniform vec2 dot1; uniform float cap;
void main() {
  vec3 s = vec3(0.); float all = 0.;
  for (int i = -4; i <= 4; i++) { float w = exp(-float(i * i) * .12); s += texture(image, uv + vec2(float(i) * dot1.x * dot1.y, 0.)).rgb * w; all += w; }
  s /= all;
  result = vec4(max(s - cap, vec3(0.)), 1.);
}`,
  labelF: `#version 300 es
precision highp float;
in vec2 uv; out vec4 result; uniform sampler2D image; uniform vec4 box;
void main() { vec2 p = (uv - box.xy) / box.zw; if (min(p.x, p.y) < 0. || max(p.x, p.y) > 1.) discard; result = texture(image, vec2(p.x, 1. - p.y)); }`,
  lastF: `#version 300 es
precision highp float;
in vec2 uv; out vec4 result; uniform sampler2D image; uniform sampler2D bloom; uniform sampler2D streaks; uniform float streak; uniform float fringe; uniform float glow; uniform float bright; uniform float time;
void main() {
  vec2 q = uv - .5, off = q * dot(q, q) * fringe * .03;
  vec3 c = vec3(texture(image, uv - off).r, texture(image, uv).g, texture(image, uv + off).b);
  c += texture(bloom, uv).rgb * glow + texture(streaks, uv).rgb * streak;
  c *= bright * (1. - dot(q, q) * .9);
  float hot = max(c.r, max(c.g, c.b)); // very bright light burns out to white
  c = mix(c, vec3(hot), smoothstep(1.2, 9., hot) * .75);
  c = max(vec3(0.), c - .004); // keep the blacks black
  c = pow(1. - exp(-c * 1.5), vec3(1. / 2.2));
  c += (fract(sin(dot(gl_FragCoord.xy + fract(time) * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5) / 200.;
  result = vec4(c, 1.);
}`,
};

function program(vertex, fragment) {
  const p = gl.createProgram();
  for (const [kind, text] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const s = gl.createShader(kind);
    gl.shaderSource(s, text);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error("Shader: " + gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error("Shader: " + gl.getProgramInfoLog(p));
  const spots = {};
  return { use: () => gl.useProgram(p), at: (name) => (spots[name] ??= gl.getUniformLocation(p, name)) };
}
function setUp() {
  const deep = gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float");
  const make = {};
  make.lamp = program(shaders.lampV, shaders.lampF);
  make.slab = program(shaders.slabV, shaders.slabF);
  for (const name of ["haze", "down", "up", "streak", "label", "last"]) make[name === "label" ? "text" : name] = program(shaders.fullV, shaders[name + "F"]);
  const data = (values) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    if (values) gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(values), gl.STATIC_DRAW);
    return b;
  };
  const point = (spot, size, stride, from, each) => {
    gl.enableVertexAttribArray(spot);
    gl.vertexAttribPointer(spot, size, gl.FLOAT, false, stride * 4, from * 4);
    gl.vertexAttribDivisor(spot, each);
  };
  make.lampShape = gl.createVertexArray();
  gl.bindVertexArray(make.lampShape);
  data([-1, -1, 1, -1, -1, 1, 1, 1]);
  point(0, 2, 2, 0, 0);
  make.lampData = data();
  [[1, 3, 0], [2, 3, 3], [3, 3, 6], [4, 4, 9]].forEach(([spot, size, from]) => point(spot, size, 13, from, 1));

  const cube = [];
  for (let axis = 0; axis < 3; axis++) for (const side of [-1, 1]) for (const [u, w] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) {
    const p = [0, 0, 0], n = [0, 0, 0];
    p[axis] = side / 2;
    p[(axis + 1) % 3] = u / 2;
    p[(axis + 2) % 3] = w / 2;
    n[axis] = side;
    cube.push(...p, ...n);
  }
  make.slabShape = gl.createVertexArray();
  gl.bindVertexArray(make.slabShape);
  data(cube);
  point(0, 3, 6, 0, 0);
  point(1, 3, 6, 3, 0);
  make.slabData = data();
  [[2, 3, 0], [3, 3, 3], [4, 3, 6], [5, 2, 9], [6, 3, 11]].forEach(([spot, size, from]) => point(spot, size, 14, from, 1));
  make.empty = gl.createVertexArray();
  make.format = deep ? gl.RGBA16F : gl.RGBA8;
  make.kind = deep ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;
  make.most = Math.min(4, (gl.getInternalformatParameter(gl.RENDERBUFFER, make.format, gl.SAMPLES) || [0])[0] || 0);
  return make;
}
// Pictures to draw into, remade when the panel changes size.
function surfaces(w, h, smooth) {
  const key = [w, h, smooth].join();
  if (kit.key === key) return;
  kit.key = key;
  for (const t of [...(kit.pictures || []), ...(kit.streaks || [])]) gl.deleteTexture(t.image), gl.deleteFramebuffer(t.frame);
  if (kit.stage) gl.deleteFramebuffer(kit.stage), kit.buffers.forEach((b) => gl.deleteRenderbuffer(b));
  const picture = (w, h) => {
    const image = gl.createTexture(), frame = gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D, image);
    gl.texImage2D(gl.TEXTURE_2D, 0, kit.format, w, h, 0, gl.RGBA, kit.kind, null);
    for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, image, 0);
    return { image, frame, w, h };
  };
  const full = picture(w, h);
  kit.pictures = [full];
  for (let i = 0; i < 7; i++) {
    w = Math.max(1, w >> 1);
    h = Math.max(1, h >> 1);
    if (Math.min(w, h) < 3 && i > 1) break;
    kit.pictures.push(picture(w, h));
  }
  kit.streaks = [0, 1].map(() => picture(Math.max(1, full.w >> 2), Math.max(1, full.h >> 2)));
  kit.stage = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, kit.stage);
  kit.buffers = [[kit.format, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]].map(([format, spot]) => {
    const b = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, b);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, smooth ? kit.most : 0, format, full.w, full.h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, spot, gl.RENDERBUFFER, b);
    return b;
  });
}

function render(w, h, view) {
  surfaces(w, h, view.smooth);
  const { pictures } = kit, full = pictures[0], aspect = w / h;
  const lens = [view.zoom, aspect, h / 2];
  const send = (p, values) => {
    p.use();
    for (const name in values) {
      const x = values[name], at = p.at(name);
      if (typeof x === "number") gl.uniform1f(at, x);
      else if (x.length === 9) gl.uniformMatrix3fv(at, false, x);
      else gl["uniform" + x.length + "fv"](at, x);
    }
  };
  gl.bindFramebuffer(gl.FRAMEBUFFER, kit.stage);
  gl.viewport(0, 0, w, h);
  gl.depthMask(true);
  gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.disable(gl.DEPTH_TEST);
  gl.disable(gl.BLEND);
  gl.bindVertexArray(kit.empty);
  send(kit.haze, { lens, turn: view.turn, fog: view.fog, one: view.one, two: view.two, power: view.power, time: view.time, eye: view.eye, kind: view.kind });
  gl.drawArrays(gl.TRIANGLES, 0, 3);

  gl.bindBuffer(gl.ARRAY_BUFFER, kit.lampData);
  gl.bufferData(gl.ARRAY_BUFFER, lamps.subarray(0, lampCount * 13), gl.DYNAMIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER, kit.slabData);
  gl.bufferData(gl.ARRAY_BUFFER, slabs.subarray(0, slabCount * 14), gl.DYNAMIC_DRAW);
  gl.enable(gl.DEPTH_TEST);
  gl.blendFunc(gl.ONE, gl.ONE);
  for (const flip of view.gloss > 0.01 ? [-1, 1] : [1]) { // the reflection, then the real thing
    const shared = { lens, turn: view.turn, eye: view.eye, haze: view.haze, flip, gloss: view.gloss, time: view.time, kind: view.kind };
    gl.disable(gl.BLEND);
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.bindVertexArray(kit.slabShape);
    send(kit.slab, { ...shared, fog: view.fog.map((x) => x * (flip < 0 ? 0.1 : 0.18)) });
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, slabCount);
    gl.enable(gl.BLEND);
    gl.depthMask(false);
    gl.bindVertexArray(kit.lampShape);
    send(kit.lamp, shared);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, lampCount);
  }
  gl.disable(gl.DEPTH_TEST);
  gl.disable(gl.BLEND);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, kit.stage);
  gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, full.frame);
  gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);

  // Bloom: shrink the picture step by step, then add the steps back up.
  gl.bindVertexArray(kit.empty);
  gl.activeTexture(gl.TEXTURE0);
  const pass = (p, from, to, cap, step) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, to.frame);
    gl.viewport(0, 0, to.w, to.h);
    gl.bindTexture(gl.TEXTURE_2D, from.image);
    send(p, { dot1: step ? [1 / from.w, step] : [1 / from.w, 1 / from.h], cap });
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  for (let i = 1; i < pictures.length; i++) pass(kit.down, pictures[i - 1], pictures[i], 24);
  const [thin, long] = kit.streaks, from = pictures[Math.min(2, pictures.length - 1)];
  if (view.streak > 0.01) {
    pass(kit.streak, from, thin, 0.5, 1);
    pass(kit.streak, thin, long, 0, 3);
    pass(kit.streak, long, thin, 0, 9);
    pass(kit.streak, thin, long, 0, 20);
  }
  gl.enable(gl.BLEND);
  for (let i = pictures.length - 1; i > 1; i--) pass(kit.up, pictures[i], pictures[i - 1], 0.85);
  gl.disable(gl.BLEND);

  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
  send(kit.last, { glow: view.glow * 0.2, bright: view.bright, time: view.time, streak: view.streak > 0.01 ? view.streak * 1.6 : 0, fringe: view.fringe });
  gl.uniform1i(kit.last.at("streaks"), 2);
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_2D, long.image);
  gl.activeTexture(gl.TEXTURE0);
  gl.uniform1i(kit.last.at("image"), 0);
  gl.uniform1i(kit.last.at("bloom"), 1);
  gl.bindTexture(gl.TEXTURE_2D, full.image);
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, pictures[Math.min(1, pictures.length - 1)].image);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.activeTexture(gl.TEXTURE0);
}

// Lays a small drawn canvas over the finished picture, from the top or bottom left corner.
function stamp(name, c, changed, w, h, x, y, top) {
  const store = (kit.stamps ??= {}), image = (store[name] ??= gl.createTexture());
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, image);
  if (changed) {
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
  }
  gl.bindVertexArray(kit.empty);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  kit.text.use();
  gl.uniform4f(kit.text.at("box"), x / w, (top ? h - y - c.height : y) / h, c.width / w, c.height / h);
  gl.uniform1i(kit.text.at("image"), 0);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.disable(gl.BLEND);
}
// A line of text, only redrawn when it changes.
function label(text, w, h, dpr) {
  const key = [text, dpr].join(), changed = kit.label?.key !== key;
  if (changed) {
    const c = kit.label?.c || new OffscreenCanvas(1, 1), g = c.getContext("2d"), font = `600 ${Math.round(12 * dpr)}px system-ui, sans-serif`;
    g.font = font;
    c.width = Math.ceil(g.measureText(text).width + 16 * dpr);
    c.height = Math.ceil(24 * dpr);
    g.font = font;
    g.textBaseline = "middle";
    g.fillStyle = "rgba(0,0,0,0.55)";
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = "#fff";
    g.fillText(text, 8 * dpr, c.height / 2);
    kit.label = { key, c };
  }
  stamp("label", kit.label.c, changed, w, h, 10 * dpr, 10 * dpr, false);
}

// ---- The debug overlay ----
// Cards that follow the sound from the raw wave to the lamps, in the order things happen.
function inspect(v, s, now, o, info) {
  const t = s.tune, track = v.track || {}, last = s.trail[s.trail.length - 1];
  const bars = v.bars(48), bpm = beat ? 60 / beat.period : 0;
  const [soft, good, warm, hot, cool] = ["#9aa3b2", "#5dffa0", "#ffc04d", "#ff5d6c", "#5db8ff"];
  const num = (x, n = 2) => (Number.isFinite(x) ? x.toFixed(n) : "-");
  const clock = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, "0")}`;
  const row = (name, text, tint) => ({ h: 14, draw: (g, w) => {
    g.fillStyle = soft;
    g.fillText(name, 0, 10);
    g.fillStyle = tint || "#fff";
    const left = name ? 74 : 0;
    let words = String(text);
    while (words.length > 4 && g.measureText(words).width > w - left) words = words.slice(0, -2).replace(/…$/, "") + "…";
    g.fillText(words, left, 10);
  } });
  // A meter: how full, a mark on it, and the number.
  const meter = (name, x, tint, mark, most = 1) => ({ h: 14, draw: (g, w) => {
    g.fillStyle = soft;
    g.fillText(name, 0, 10);
    const wide = w - 74 - 36;
    g.fillStyle = "rgba(255,255,255,0.12)";
    g.fillRect(74, 3, wide, 7);
    g.fillStyle = tint;
    g.fillRect(74, 3, wide * clamp(x / most), 7);
    if (mark !== undefined) {
      g.fillStyle = "#fff";
      g.fillRect(74 + wide * clamp(mark / most) - 0.75, 1, 1.5, 11);
    }
    g.fillStyle = "#fff";
    g.fillText(num(x), w - 30, 10);
  } });
  const graph = (h, draw) => ({ h: h + 4, draw: (g, w) => {
    g.fillStyle = "rgba(255,255,255,0.06)";
    g.fillRect(0, 0, w, h);
    g.save();
    g.beginPath();
    g.rect(0, 0, w, h);
    g.clip();
    draw(g, w, h);
    g.restore();
  } });
  const line = (g, tint, count, at) => {
    g.strokeStyle = tint;
    g.lineWidth = 1;
    g.beginPath();
    for (let i = 0; i < count; i++) g.lineTo(...at(i));
    g.stroke();
  };
  const span = 6; // seconds of history
  const hits = (key, limit, fired, tint) => graph(34, (g, w, h) => {
    const x = (at) => w * (1 - (now - at) / span), y = (k) => h * (1 - clamp(k / 1.1));
    g.fillStyle = tint;
    for (const p of s.trail) {
      g.globalAlpha = p[fired] ? 1 : 0.55;
      g.fillRect(x(p.t), y(p[key]), p[fired] ? 2 : 1, h);
      if (p[fired]) g.fillRect(x(p.t) - 2, 0, 5, 4);
    }
    g.globalAlpha = 1;
    line(g, "#fff", s.trail.length, (i) => [x(s.trail[i].t), y(s.trail[i][limit])]);
  });
  const stay = Math.max(4, Math.round((o.stay * t.stay) / 4) * 4);
  const lamps3 = [["back", s.back], ["frames", s.frames], ["lasers left", s.left], ["lasers right", s.right], ["sides", s.sides], ["runway", s.floor]];
  const cards = [
    ["1 Sound in", [
      row("state", s.quiet ? `quiet for ${num(s.quiet, 1)}s` : "playing", s.quiet ? warm : good),
      graph(26, (g, w, h) => line(g, cool, Math.min(240, v.wave.length), (i) => [(i / 239) * w, h / 2 - v.wave[Math.floor((i / 240) * v.wave.length)] * h * 0.5])),
      graph(38, (g, w, h) => bars.forEach((b, i) => { g.fillStyle = i < 16 ? hot : i < 36 ? warm : cool; g.fillRect((i / 48) * w, h * (1 - b), w / 48 - 1, h); })),
      meter("bass", v.bass, hot, s.topBass * 0.6), meter("mid", v.mid, warm), meter("treble", v.treble, cool), meter("level", v.level, good, s.loudest),
      row("rate", `${v.rate} Hz, ${v.raw.mono.length} samples`),
    ]],
    ["2 Drums (line = needed to count)", [
      row("kick", `${num(ear.kick)} / ${num(t.kick)}   ${s.kicks} counted`, now - s.lastKick < 0.12 ? hot : "#fff"),
      hits("kick", "needKick", "hitKick", hot),
      row("snare", `${num(ear.snare)} / ${num(t.snare)}   ${s.snares} counted`, now - s.lastSnare < 0.12 ? cool : "#fff"),
      hits("snare", "needSnare", "hitSnare", cool),
      row("volume", `lows ${num(ear.topLow, 3)}, highs ${num(ear.topHigh, 3)} = full`),
      row("shortest gap", `${num(t.gap)}s between flashes`),
    ]],
    ["3 Tempo", [
      row("tempo", beat ? `${num(bpm, 1)} BPM` : "searching", beat ? good : warm),
      meter("certainty", ear.sure || 0, good, 0.09, 0.8),
      meter("in the beat", beat ? (((now - beat.start) / beat.period) % 1 + 1) % 1 : 0, warm),
      graph(30, (g, w, h) => { // sudden sounds, with the beats laid over them
        const n = 240, x = (at) => w * (1 - (now - at) / (n / 60));
        g.fillStyle = "#fff";
        for (let i = 0; i < n; i++) g.fillRect(x((envBin - i) / 60), h * (1 - clamp(env[(envBin - i) & 511] / 1.2)), 1.2, h);
        g.fillStyle = good;
        if (beat) for (let k = 0; k < 24; k++) g.fillRect(x(beat.start + (Math.floor((now - beat.start) / beat.period) - k) * beat.period), 0, 1, h);
      }),
      graph(30, (g, w, h) => { // how well the sound repeats, by tempo
        if (!ear.same) return;
        const top = ear.same[0] || 1, x = (lag) => ((lag - 15) / 50) * w;
        g.fillStyle = "rgba(93,255,160,0.18)";
        const [a, b] = [3600 / (t.bpm * 2 ** t.wide), 3600 / (t.bpm / 2 ** t.wide)];
        g.fillRect(x(a), 0, x(b) - x(a), h);
        line(g, "#fff", 50, (i) => [x(15 + i), h * (0.75 - 0.7 * (ear.same[15 + i] / top))]);
        g.fillStyle = good;
        g.fillRect(x(ear.lag || 0), 0, 1.5, h);
      }),
      row("expects", `about ${num(t.bpm, 0)}${Number(track.bpm) > 0 ? ` (tagged ${track.bpm})` : ""}`),
      row("missed", `${Math.min(doubt, 6)} of 6 before giving up`),
    ]],
    ["4 Track and genre", [
      row("title", track.title || "-"), row("artist", track.artist || "-"),
      row("genre tag", track.genre || "none", track.genre ? "#fff" : warm),
      row("tuning", `${s.style || "balanced"}${s.source ? `, ${s.source}` : ""}`, good),
      row("mood tag", track.mood || "none"),
      row("time", `${clock(track.position || 0)} / ${clock(track.duration || 0)}  ${track.codec || ""}`),
      row("heard", `${num(s.heard, 0)}s, ${num(s.heardKicks / Math.max(1, s.heard), 1)} kicks a second`),
    ]],
    ["5 Tuning now (was)", Array.from({ length: 7 }, (_, i) => ({ h: 14, draw: (g, w) => {
      Object.keys(plain).slice(i * 2, i * 2 + 2).forEach((k, q) => {
        g.fillStyle = soft;
        g.fillText(k, q * w * 0.5, 10);
        const same = Math.abs(t[k] - plain[k]) < 0.005;
        g.fillStyle = same ? "#fff" : warm;
        const n = k === "bpm" ? 0 : 2;
        g.fillText(num(t[k], n) + (same ? "" : ` (${num(plain[k], n)})`), q * w * 0.5 + 38, 10);
      });
    } }))],
    ["6 Energy", [
      meter("heat", s.heat, s.heat > t.bold ? hot : warm, t.bold), row("", s.heat > t.bold ? "all out" : "holding back", s.heat > t.bold ? hot : soft),
      meter("swell", s.swell, cool), meter("build-up", s.build, warm), meter("punch", s.punch, hot), meter("drop colours", s.boost, good), meter("blinders", s.blind, "#fff"), meter("blackout", s.dim, soft),
      row("no bass for", `${num(s.hush, 1)}s (drop needs 1.8)`, s.hush > 1.8 ? warm : "#fff"),
    ]],
    ["7 Lights (line = resting level)", [
      ...lamps3.map(([name, x]) => meter(name, x.level, css(lerp(info.one, info.two, x.mix)), x.base, 1.6)),
      row("pattern", o.pattern), row("lasers", `${o.aim}, ${o.lasers} a side`),
    ]],
    ["8 Stage", [
      row("stage", info.stage), row("parts", info.plan.join(" + ")), row("colours", info.pair),
      graph(8, (g, w, h) => info.set.forEach((c, i) => { g.fillStyle = css(c); g.fillRect((i / 4) * w, 0, w / 4, h); })),
      row("beats", `${s.beats}, ${s.since} here${o.moves ? `, next at ${stay}` : ""}`), row("camera", info.camera), row("choosing from", o.auto ? `${s.choices} stages` : o.mix ? "single parts" : "fixed"),
    ]],
    ["9 Drawing", [
      row("speed", `${num(info.fps, 0)} frames/s, script ${num(info.took, 1)} ms`, info.fps < 40 ? warm : good),
      graph(22, (g, w, h) => { g.fillStyle = good; for (const p of s.trail) g.fillRect(w * (1 - (now - p.t) / span), h * (1 - clamp(p.gone / 0.05)), 1, h); }),
      row("picture", `${info.w} x ${info.h} of ${v.canvas.width} x ${v.canvas.height}`),
      row("lamps", `${lampCount}, plus ${slabCount} solids`),
      row("bloom", `${kit.pictures.length - 1} steps, ${kit.kind === gl.HALF_FLOAT ? "16-bit" : "8-bit"}, ${info.smooth ? kit.most : 0}x smoothing`),
    ]],
    ["Log", s.log.length ? [...s.log].reverse().map(([at, text]) => row(`${num(now - at, 0)}s ago`, text)) : [row("", "nothing yet")]],
  ];

  // As large as fits, in columns from the left.
  const pad = 8, wide = 232, tall = (card) => 20 + pad + card[1].reduce((a, x) => a + x.h, 0);
  let scale = 1, spots;
  for (; ; scale -= 0.05) {
    const [w, h] = [v.w / scale - 6, v.h / scale - 6];
    let x = 6, y = 6, fits = true;
    spots = cards.map((card) => {
      if (y > 6 && y + tall(card) > h) [x, y] = [x + wide + 6, 6];
      if (x + wide > w || y + tall(card) > h) fits = false;
      const spot = [x, y];
      y += tall(card) + 6;
      return spot;
    });
    if (fits || scale < 0.45) break;
  }
  const c = (s.sheet ??= new OffscreenCanvas(1, 1)), g = c.getContext("2d"), k = scale * v.dpr;
  const [cw, ch] = [Math.max(...spots.map((p) => p[0])) + wide + 6, Math.max(...spots.map((p, i) => p[1] + tall(cards[i]))) + 6];
  c.width = Math.max(1, Math.min(v.canvas.width, Math.ceil(cw * k)));
  c.height = Math.max(1, Math.min(v.canvas.height, Math.ceil(ch * k)));
  g.scale(k, k);
  cards.forEach(([title, rows], i) => {
    g.save();
    g.translate(...spots[i]);
    g.fillStyle = "rgba(6,8,14,0.72)";
    g.fillRect(0, 0, wide, tall(cards[i]));
    g.font = "600 11px system-ui, sans-serif";
    g.fillStyle = good;
    g.fillText(title, pad, 15);
    g.font = "10px system-ui, sans-serif";
    g.translate(pad, 21);
    for (const x of rows) {
      x.draw(g, wide - pad * 2);
      g.translate(0, x.h);
    }
    g.restore();
  });
  return c;
}
function css(c) { return `rgb(${c.map((x) => Math.round(255 * clamp(x) ** 0.4545)).join()})`; }

// draw runs for every frame.
function draw(v) {
  if (!gl) {
    gl = v.canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "high-performance" });
    if (!gl) throw new Error("This visualiser needs WebGL 2, which this browser or graphics card doesn't offer");
    v.canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; });
    v.canvas.addEventListener("webglcontextrestored", () => { lost = false; kit = null; });
  }
  if (lost) return;
  const began = performance.now();
  kit ??= setUp();
  show ??= opening();
  const s = show, now = v.t, dt = Math.min(v.dt, 0.05);
  const before = [s.lastKick, s.lastSnare];

  // Options are read only here, so they change live without restarting the show.
  const o = {
    auto: STAGE === "auto", stay: STAY, drops: DROPS, flash: FLASH, lasers: Math.round(LASERS), sweep: SWEEP,
    back: BACK, runway: RUNWAY, dust: DUST, blind: BLIND, mood: MOOD,
    mix: STAGE === "own" && [FRAMES, SIDES, ROOF, REAR].includes("auto"), locks: [FRAMES, SIDES, ROOF, REAR],
    pools: [
      { square: F_SQUARE, triangle: F_TRIANGLE, hexagon: F_HEXAGON, circle: F_CIRCLE, diamond: F_DIAMOND, star: F_STAR, arch: F_ARCH, chevron: F_CHEVRON, jaws: F_JAWS, helix: F_HELIX, cube: F_CUBE, globe: F_GLOBE, pyramid: F_PYRAMID, vortex: F_VORTEX, lotus: F_LOTUS, halo: F_HALO, none: F_NONE },
      { towers: S_TOWERS, spectrum: S_SPECTRUM, blades: S_BLADES, columns: S_COLUMNS, panels: S_PANELS, crystals: S_CRYSTALS, wave: S_WAVE, crowd: S_CROWD, skyline: S_SKYLINE, forest: S_FOREST, none: S_NONE },
      { truss: C_TRUSS, kinetic: C_KINETIC, rails: C_RAILS, arches: C_ARCHES, rain: C_RAIN, none: C_NONE },
      { ring: B_RING, wall: B_WALL, burst: B_BURST, portal: B_PORTAL, wings: B_WINGS, monolith: B_MONOLITH, none: B_NONE },
    ].map(ticked),
    pairs: ticked({ classic: P_CLASSIC, neon: P_NEON, toxic: P_TOXIC, ember: P_EMBER, ultra: P_ULTRA, aurora: P_AURORA, lava: P_LAVA, ocean: P_OCEAN, candy: P_CANDY, acid: P_ACID, royal: P_ROYAL, coral: P_CORAL, frost: P_FROST, blood: P_BLOOD, mono: P_MONO }),
    patterns: ticked({ run: L_RUN, swap: L_SWAP, chase: L_CHASE, pulse: L_PULSE, burst: L_BURST, spark: L_SPARK }),
    aims: ticked({ fan: A_FAN, cross: A_CROSS, sweep: A_SWEEP, fence: A_FENCE, web: A_WEB }),
    genre: GENRE, tuning: TUNING, fitStage: FITSTAGE, fitPair: FITPAIR,
  };
  o.moves = o.auto || o.mix;
  if (!o.pairs.length) o.pairs = Object.keys(palettes);
  if (!o.patterns.length) o.patterns = ["pulse"];
  if (!o.aims.length) o.aims = ["fan"];
  direct(v, s, now, dt, o);
  const ground = FLOOR === "auto" ? s.ground : FLOOR;
  o.deep = ground === "void";
  o.sweep *= s.tune.sweep;
  o.pattern = PATTERN === "auto" ? s.pattern : PATTERN;
  o.aim = AIM === "auto" ? s.aim : AIM;

  let set;
  if (PALETTE === "rainbow") set = [0, 0.45, 0.2, 0.7].map((x) => hue((now * 0.02 + x) % 1).map((c) => c ** 2.2));
  else if (PALETTE === "theme" || PALETTE === "own") {
    const a = light(v, PALETTE === "own" ? FIRST : v.accent);
    const turned = lerp([a[2], a[0], a[1]], [0.03, 0.03, 0.03], 0.05);
    const b = PALETTE === "own" ? light(v, SECOND) : turned;
    set = [a, b, b, a]; // a drop swaps them over
  } else set = palettes[PALETTE === "shuffle" ? s.pair : PALETTE].map((c) => light(v, c));
  // Even out how bright different colours look.
  const [one, two] = [lerp(set[0], set[2], s.boost), lerp(set[1], set[3], s.boost)].map((c) => {
    const seen = 0.25 * c[0] + 0.6 * c[1] + 0.15 * c[2];
    return c.map((x) => (x + 0.006) * clamp(0.55 / (seen + 0.25), 0.6, 1.7));
  });

  const base = o.moves ? s.parts : stages[STAGE] || s.parts, plan = o.locks.map((part, i) => (part === "auto" ? base[i] : part));
  build(v, s, now, o, one, two, plan);

  // Camera
  const roam = CAMERA === "still" ? 0 : CAMERA === "roam" ? 1 : CAMERA === "drift" ? 0.35 : 0.2;
  const [sx, sh, sz, turned, tipped, rolled] = shots[CAMERA === "director" ? s.shot : 0];
  const push = CAMERA === "director" ? Math.min(2.5, (now - s.shotAt) * 0.22) : 0;
  const yaw = turned + Math.sin(now * 0.17) * 0.16 * roam, pitch = tipped - (o.deep ? 0.06 : 0) + Math.sin(now * 0.23 + 1) * 0.05 * roam;
  const roll = rolled + Math.sin(now * 0.13 + 2) * 0.07 * roam;
  const [cy, sy, cp, sp, cr, sr] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch), Math.cos(roll), Math.sin(roll)];
  const right = [cy, 0, -sy], ahead = [sy * cp, sp, cy * cp], up = [-sy * sp, cp, -cy * sp];
  const x = right.map((r, i) => r * cr + up[i] * sr), y = up.map((u, i) => u * cr - right[i] * sr);
  const aspect = v.w / v.h;

  // Draw fewer pixels than the screen has when that would be too many.
  const [scale, most] = { sharp: [1, 6e6], balanced: [1, 2e6], light: [0.6, 7e5] }[QUALITY];
  const [cw, ch] = [v.canvas.width, v.canvas.height];
  const size = Math.min(scale, Math.sqrt(most / (cw * ch)));
  const haze = 0.004 + HAZE * 0.018;
  const back = lerp(one, two, s.back.mix);
  const [pw, ph] = [Math.max(2, Math.round(cw * size)), Math.max(2, Math.round(ch * size))];
  render(pw, ph, {
    zoom: Math.min(1.25, 0.35 + aspect * 0.8) * (1 + PUNCH * 0.1 * s.punch),
    turn: [x[0], y[0], ahead[0], x[1], y[1], ahead[1], x[2], y[2], ahead[2]],
    eye: [sx + Math.sin(now * 0.21) * 1.5 * roam, sh + Math.sin(now * 0.16) * 0.8 * roam * Math.min(1, sh / 2), sz + push + Math.sin(now * 0.11) * 1.5 * roam],
    one, two, fog: back.map((c) => c * (0.02 + s.back.level * 0.1) * HAZE), haze,
    power: [s.left.level, s.right.level, o.deep ? 0.6 : MIRROR * 0.8, HAZE * 2], gloss: ground === "matte" ? 0.03 : MIRROR * (ground === "panels" ? 0.85 : 1),
    kind: { panels: 0, glass: 1, water: 2, matte: 1, void: 3 }[ground], streak: STREAK, fringe: FRINGE,
    glow: GLOW * 1.5, bright: BRIGHT * (1 + s.cut * FLASH * 0.8), time: now, smooth: QUALITY !== "light",
  });
  if (DEBUG) {
    const gone = now - (s.trail.length ? s.trail[s.trail.length - 1].t : now - 0.016);
    s.trail.push({ t: now, gone, kick: ear.kick, snare: ear.snare, needKick: s.tune.kick, needSnare: s.tune.snare, hitKick: s.lastKick !== before[0], hitSnare: s.lastSnare !== before[1] });
    while (now - s.trail[0].t > 6) s.trail.shift();
    const recent = s.trail.filter((p) => now - p.t < 2); // counted over the last two seconds
    s.fps = recent.length / Math.max(0.001, recent.reduce((sum, p) => sum + p.gone, 0));
    const changed = !kit.stamps?.debug || !(now - s.drawn < 0.05); // 20 times a second is plenty
    if (changed) {
      s.drawn = now;
      inspect(v, s, now, o, { one, two, set, plan, w: pw, h: ph, fps: s.fps, took: s.took || 0, smooth: QUALITY !== "light",
        stage: (o.auto ? `${s.stage}, changing` : o.mix ? "mixed, changing" : STAGE) + (o.locks.some((x) => x !== "auto") ? ", locks" : ""), pair: PALETTE === "shuffle" ? `${s.pair}, changing` : PALETTE, camera: CAMERA === "director" ? `angle ${s.shot + 1} of ${shots.length}` : CAMERA });
    }
    stamp("debug", s.sheet, changed, cw, ch, 0, 0, true);
  } else if (s.trail.length) s.trail = [];
  s.took = (s.took || 0) + (performance.now() - began - (s.took || 0)) * 0.1;
  if (LABEL && !DEBUG) {
    const names = { "": "Balanced", dnb: "Drum and bass", hiphop: "Hip-hop", rnb: "R&B", lofi: "Lo-fi", gentle: "Gentle", fast: "Fast" };
    const name = names[s.style] || s.style[0].toUpperCase() + s.style.slice(1);
    label(name + (s.source ? ` · ${s.source}` : "") + (beat ? ` · ${Math.round(60 / beat.period)} BPM` : ""), cw, ch, v.dpr);
  }
}
