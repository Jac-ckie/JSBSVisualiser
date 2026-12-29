// Lets both detectors listen to the same made-up songs, whose beats are known exactly: node compare.js
import { Listener as Old } from "./old/listener.js";
import { Listener as New } from "./new/listener.js";
import { song, agreement } from "./music.js";

function listen(Listener, s) {
  const ear = new Listener(s.rate), beats = [], ones = [];
  let last = 0;
  for (let i = 0; i < s.left.length; i += 441) {
    ear.push(s.left.subarray(i, i + 441), s.right.subarray(i, i + 441));
    const x = ear.read(), beat = Math.floor(x.pos), long = x.metre ?? 4; // the old one always counts to 4
    if (beat !== last && x.bpm && x.t > 16) { // after 16 seconds of getting to know the song
      const t = x.t - ((x.pos % 1) * 60) / x.bpm;
      beats.push(t);
      if ((((beat - x.one) % long) + long) % long === 0) ones.push(t);
    }
    last = beat;
  }
  const late = (a) => a.filter((t) => t > 16), of = (a, b) => Math.round(100 * agreement(a, late(b))) + "%";
  return { beats: of(beats, s.truth.beats), ones: of(ones, s.truth.bars), bar: ear.read().metre ?? 4 };
}
const rows = {};
for (const metre of [3, 4, 5, 7]) {
  const s = song({ bpm: 110, metre, pattern: "back", plan: [["full", Math.ceil(80 / metre)]] }), a = listen(Old, s), b = listen(New, s);
  rows[`${metre} beats to the bar`] = { "old: beats": a.beats, "old: the 1": a.ones, "new: beats": b.beats, "new: the 1": b.ones, "new: bar length": b.bar };
}
console.table(rows);
