// What to expect of a genre, and how a show for it should behave. Nothing here is about looks.
//   Listening  kick, snare: how sudden a hit must be, 0 to 1. gap: least seconds between hits. bpm, wide: where the tempo should be.
//   Behaviour  hit: how hard drums strike. flow: 0 follows the drums, 1 swells with the music. fade: how fast flashes die.
//              turn: beats between moves. stay: how long a scene lasts. sweep: how fast things move.
//              bold: the energy at which to go all out. drops: 0 when a returning beat is nothing special.
export const PLAIN = Object.freeze({ hit: 1, flow: 0, fade: 1, kick: 0.28, snare: 0.3, gap: 0.2, bpm: 122, wide: 0.8, turn: 1, stay: 1, sweep: 1, bold: 0.55, drops: 1 });

export const STYLES = {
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
  fast: { hit: 1, fade: 1.6, gap: 0.15, bpm: 173, wide: 0.35, turn: 2, stay: 1.5, sweep: 1.2, bold: 0.45 },
};

// The first that fits wins, so the particular comes before the general.
const WORDS = [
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
  ["house", /electronic|elektro|electronica|club/],
];

/** The style a genre tag means, or "" if it says nothing known. */
export function styleOf(genre) {
  const parts = String(genre || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/\s*[;,/|\\]\s*/).filter(Boolean);
  let best = "", rank = Infinity;
  parts.forEach((part, i) => {
    const at = WORDS.findIndex(([, like]) => like.test(part));
    // Earlier genres count for more, except pop and electronic, which say very little.
    const r = i + (at >= WORDS.length - 2 ? 10 : 0);
    if (at >= 0 && r < rank) [best, rank] = [WORDS[at][0], r];
  });
  return best;
}

const CALM = /calm|chill|relax|mellow|sad|peace|soft|dream|melanch|gentle|sleep|ruhig/;
const LIVELY = /energ|party|aggress|happy|excit|upbeat|power|angry|hype|danc/;

/**
 * Settings for a track: its genre, else how it sounds, then its tempo tag and mood.
 * `known` is a tempo measured earlier for this very track, which beats a tag.
 */
export function tuningFor({ genre = "", mood = "", bpm = 0 } = {}, feel = "", { style = "auto", known = 0 } = {}) {
  const tagged = styleOf(genre);
  const name = style === "off" ? "" : style !== "auto" ? style : tagged || feel;
  const to = { ...PLAIN, ...STYLES[name] };
  let tag = Number(bpm) || 0;
  if (known > 0) {
    to.bpm = known;
    to.wide = 0.04;
  } else if (tag > 40 && tag < 260) {
    // Tags often have half or double the tempo you'd tap.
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
