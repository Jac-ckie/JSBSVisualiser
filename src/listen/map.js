import { Listener, STEPS } from "./listener.js";

/**
 * Listens to a whole track ahead of time, much faster than it plays, so a show can see what's coming.
 * The result is plain JSON, to keep next to the track.
 */
export async function mapTrack(left, right, rate, { track = {}, style = "auto", signal, pause = 12 } = {}) {
  right ??= left;
  const first = await listen(left, right, rate, { track, style }, signal, pause);
  // The tempo most of the track agrees on. With it the second time round locks sooner and holds better.
  const bpm = middle(first.tempos);
  const all = bpm ? await listen(left, right, rate, { track, style, known: bpm }, signal, pause) : first;
  const duration = left.length / rate, of = (kind) => all.events.filter((e) => e.kind === kind);
  const starts = of("section");
  return {
    version: 1, duration, bpm: Math.round(bpm * 100) / 100,
    beats: all.beats, bars: all.bars,
    hits: Object.fromEntries(["kick", "snare", "hat"].map((k) => [k, of(k).map((e) => [round(e.t), round(e.strength)])])),
    drops: of("drop").map((e) => round(e.t)),
    sections: starts.map((e, i) => ({ name: e.name, start: round(e.t), end: round(starts[i + 1]?.t ?? duration) })),
    energy: all.energy, // ten a second
  };
}
const round = (x) => Math.round(x * 1000) / 1000;
/** Weighted by nothing but how long each tempo held. */
function middle(list) { return list.length ? list.sort((a, b) => a - b)[list.length >> 1] : 0; }

async function listen(left, right, rate, { track, style, known = 0 }, signal, pause) {
  const ear = new Listener(rate, { style }), out = { events: [], beats: [], bars: [], energy: [], tempos: [] };
  ear.setTrack(track, { known });
  const step = Math.round(rate / STEPS);
  let last = 0, rested = performance.now(), wasLocked = false;
  for (let i = 0; i < left.length; i += step) {
    ear.push(left.subarray(i, i + step), right.subarray(i, i + step));
    out.events.push(...ear.take());
    const beat = Math.floor(ear.pos), at = Math.round(i / step);
    if (ear.locked && wasLocked && beat !== last) {
      const t = round(ear.time - ((ear.pos - beat) * 60) / ear.bpm);
      out.beats.push(t);
      if ((beat - ear.metre.one) % ear.metre.length === 0) out.bars.push(t);
      out.tempos.push(ear.bpm);
    }
    last = beat;
    wasLocked = ear.locked;
    if (at % 10 === 0) out.energy.push(Math.round(ear.energy * 100) / 100);
    if (performance.now() - rested > pause) { // let the page breathe
      signal?.throwIfAborted();
      await new Promise((r) => setTimeout(r));
      rested = performance.now();
    }
  }
  return out;
}

/** What comes after a position in a mapped track. */
export function ahead(map, position) {
  const next = map?.sections.find((s) => s.start > position);
  const drop = map?.drops.find((t) => t > position);
  return { known: !!map, drop: drop === undefined ? Infinity : drop - position, section: next ? next.name : "", in: next ? next.start - position : Infinity };
}
