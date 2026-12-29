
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

