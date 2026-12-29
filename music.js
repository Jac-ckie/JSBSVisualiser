// Makes music whose beats, hits and drops are known exactly.
function dice(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/**
 * plan: a list of [part, bars], where part is "full", "drums", "break" (no bass), "rise" (a build-up) or "rest".
 * metre: beats in a bar. Other than 4, the drums mark its parts: 3+2 for 5, 3+3 for 6, 4+3 for 7.
 * pattern: "four" (on the floor), "break" (drum and bass) or "back" (rock).
 */
export function song({ bpm = 124, rate = 44100, plan = [["full", 16]], pattern = "four", metre = 4, seed = 1, gain = 1 } = {}) {
  const beat = 60 / bpm, bars = plan.reduce((n, [, b]) => n + b, 0), size = Math.ceil(bars * metre * beat * rate);
  const left = new Float32Array(size), right = new Float32Array(size), rnd = dice(seed);
  const truth = { beats: [], bars: [], kicks: [], snares: [], hats: [], drops: [], parts: [] };
  const add = (t, long, f, pan = 0) => {
    const from = Math.round(t * rate), n = Math.min(size - from, Math.round(long * rate));
    for (let i = 0; i < n; i++) { const x = f(i / rate) * gain; left[from + i] += x * (1 - Math.max(0, pan)); right[from + i] += x * (1 + Math.min(0, pan)); }
  };
  const kick = (t) => { truth.kicks.push(t); add(t, 0.25, (x) => 0.6 * Math.exp(-x * 14) * Math.sin(2 * Math.PI * (50 * x + 5 * (1 - Math.exp(-x * 35)))) + 0.08 * Math.exp(-x * 400) * (rnd() - 0.5)); };
  const snare = (t) => { truth.snares.push(t); add(t, 0.2, (x) => 0.22 * Math.exp(-x * 25) * Math.sin(2 * Math.PI * 210 * x) + 0.32 * Math.exp(-x * 20) * (rnd() - 0.5)); };
  const hat = (t) => { truth.hats.push(t); let last = 0; add(t, 0.05, (x) => { const n = rnd() - 0.5, y = n - last; last = n; return 0.09 * Math.exp(-x * 80) * y; }, 0.3); };
  const roots = [57, 53, 48, 55], hz = (n) => 440 * 2 ** ((n - 69) / 12);
  const chord = (t, long, root, loud) => [0, root === 57 ? 3 : 4, 7, 12].forEach((n, i) => add(t, long, (x) => loud * Math.min(1, x * 40) * Math.min(1, (long - x) * 20) * (Math.sin(2 * Math.PI * hz(root + n) * x) + 0.3 * Math.sin(4 * Math.PI * hz(root + n) * x)), i % 2 ? 0.4 : -0.4));
  let bar = 0, held = 0;
  for (const [part, count] of plan) {
    truth.parts.push([part, bar * metre * beat]);
    if (part === "full" && held >= 2) truth.drops.push(bar * metre * beat);
    held = part === "break" || part === "rise" ? held + count : 0;
    for (let b = 0; b < count; b++, bar++) {
      const t = bar * metre * beat, root = roots[bar % 4];
      truth.bars.push(t);
      for (let i = 0; i < metre; i++) truth.beats.push(t + i * beat);
      if (part === "rest") continue;
      if (part !== "drums") chord(t, metre * beat, root, part === "break" ? 0.05 : 0.035);
      if (part === "rise") {
        const from = b / count;
        for (let i = 0; i < metre * (b >= count / 2 ? 4 : 2); i++) hat(t + (i * beat) / (b >= count / 2 ? 4 : 2));
        let low = 0;
        add(t, metre * beat, (x) => { const n = rnd() - 0.5; low += (n - low) * 0.3; return (0.02 + 0.16 * (from + x / (metre * beat) / count)) * (n - low); });
      }
      if (part === "full" || part === "drums") {
        const [k, s] = { four: [[0, 1, 2, 3], [1, 3]], break: [[0, 2.5], [1, 3]], back: [[0, 2, 2.5], [1, 3]], 3: [[0], [1, 2]], 5: [[0, 3], [2, 4]], 6: [[0, 3], [2, 5]], 7: [[0, 2, 4], [1, 3, 6]] }[metre === 4 ? pattern : metre];
        k.forEach((x) => kick(t + x * beat));
        s.forEach((x) => snare(t + x * beat));
        for (let i = 0; i < metre; i++) hat(t + (i + 0.5) * beat);
        if (part === "full") for (let i = 0; i < metre * 2; i++) if (pattern !== "four" || i % 2) add(t + (i * beat) / 2, beat * 0.45, (x) => 0.13 * Math.min(1, x * 100) * Math.exp(-x * 4) * Math.sin(2 * Math.PI * hz(root - 24) * x));
      }
    }
  }
  return { left, right, rate, truth, beat };
}

/** How well found times agree with the true ones, 0 to 1 (the F-measure). */
export function agreement(found, truth, within = 0.05) {
  const left = [...found];
  let hit = 0;
  for (const t of truth) { const i = left.findIndex((x) => Math.abs(x - t) <= within); if (i >= 0) { hit++; left.splice(i, 1); } }
  return found.length + truth.length ? (2 * hit) / (found.length + truth.length) : 1;
}
