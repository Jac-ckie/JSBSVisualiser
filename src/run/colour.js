// Colours as [r, g, b, a], 0 to 255 and a from 0 to 1.
const known = new Map();
let canvas;
export function parseColour(c) {
  c = String(c).trim();
  if (known.has(c)) return known.get(c);
  if (known.size > 500) known.clear();
  let out = null, m;
  if ((m = c.match(/^#([\da-f]{3,8})$/i))) {
    const x = m[1].length < 6 ? [...m[1]].map((d) => d + d).join("") : m[1];
    if (x.length >= 6) out = [0, 2, 4, 6].map((i) => parseInt(x.slice(i, i + 2) || "ff", 16));
    if (out) out[3] /= 255;
  } else if ((m = c.match(/^rgba?\(([^)]*)\)$/i))) {
    const p = m[1].split(/[\s,/]+/).filter(Boolean), n = p.map(parseFloat);
    if (n.length >= 3 && !n.some(Number.isNaN)) out = [...n.slice(0, 3).map((x, i) => (p[i].endsWith("%") ? x * 2.55 : x)), p[3]?.endsWith("%") ? n[3] / 100 : n[3] ?? 1];
  }
  if (!out && typeof OffscreenCanvas !== "undefined") { // names, hsl, oklch: the browser knows them
    canvas ??= new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: true });
    canvas.clearRect(0, 0, 1, 1);
    canvas.fillStyle = "#000";
    canvas.fillStyle = c;
    canvas.fillRect(0, 0, 1, 1);
    const d = canvas.getImageData(0, 0, 1, 1).data;
    out = [d[0], d[1], d[2], d[3] / 255];
  }
  out ??= [0, 0, 0, 1];
  known.set(c, out);
  return out;
}
/** A colour between others: 0 is the first, 1 the last. */
export function mix(at, ...colours) {
  colours = colours.flat();
  if (!colours.length) return "rgb(0, 0, 0)";
  const x = Math.min(1, Math.max(0, Number(at) || 0)) * (colours.length - 1), i = Math.min(colours.length - 1, Math.floor(x));
  const a = parseColour(colours[i]), b = parseColour(colours[Math.min(i + 1, colours.length - 1)]), t = x - i;
  const alpha = a[3] + (b[3] - a[3]) * t;
  // By opacity, so that fading to transparent doesn't pass through its hidden colour.
  const c = [0, 1, 2].map((k) => Math.round(alpha ? (a[k] * a[3] * (1 - t) + b[k] * b[3] * t) / alpha : 0));
  return alpha >= 0.999 ? `rgb(${c.join(", ")})` : `rgba(${c.join(", ")}, ${Math.round(alpha * 1000) / 1000})`;
}
