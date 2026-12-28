/** Two colours that stand for a picture: the liveliest common one, and one that differs from it. From RGBA pixels. */
export function coverColours(pixels) {
  const bins = new Map();
  for (let i = 0; i < pixels.length; i += 4) {
    const [r, g, b, a] = [pixels[i], pixels[i + 1], pixels[i + 2], pixels[i + 3]];
    if (a < 128) continue;
    const key = (r >> 4 << 8) | (g >> 4 << 4) | (b >> 4), x = bins.get(key) || [0, 0, 0, 0];
    x[0] += r; x[1] += g; x[2] += b; x[3]++;
    bins.set(key, x);
  }
  const all = [...bins.values()].map(([r, g, b, n]) => {
    const c = [r / n, g / n, b / n], top = Math.max(...c), low = Math.min(...c);
    // Vivid beats plentiful, but a few stray pixels don't win.
    return { c, score: Math.sqrt(n) * (0.08 + ((top - low) / 255) * (top / 255)) };
  }).sort((a, b) => b.score - a.score);
  if (!all.length) return null;
  const apart = (a, b) => Math.hypot(...a.map((x, i) => x - b[i])), first = all[0].c;
  const second = all.slice(1).reduce((best, x) => { const s = x.score * Math.min(1, apart(x.c, first) / 160); return s > best.s ? { s, c: x.c } : best; }, { s: 0, c: first }).c;
  return [first, second].map((c) => "#" + c.map((x) => Math.round(x).toString(16).padStart(2, "0")).join(""));
}
/** Makes a cover ready for visualisers: at most 800 pixels, and its colours. Null if it can't be read. */
export async function prepareCover(source) {
  try {
    const whole = await createImageBitmap(source), k = Math.min(1, 800 / Math.max(whole.width, whole.height));
    const cover = k < 1 ? await createImageBitmap(whole, { resizeWidth: Math.max(1, Math.round(whole.width * k)), resizeHeight: Math.max(1, Math.round(whole.height * k)), resizeQuality: "high" }) : whole;
    if (cover !== whole) whole.close();
    const g = new OffscreenCanvas(48, 48).getContext("2d", { willReadFrequently: true });
    g.drawImage(cover, 0, 0, 48, 48);
    return { cover, colours: coverColours(g.getImageData(0, 0, 48, 48).data) }; // throws if the picture may not be read
  } catch { return null; }
}
