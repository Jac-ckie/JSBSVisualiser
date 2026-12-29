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

