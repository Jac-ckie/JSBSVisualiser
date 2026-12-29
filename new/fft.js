// Real FFT of a power-of-two size: gives the amplitude of each step from 0 Hz to half the sample rate.
export class FFT {
  /** @param {number} size @param {"hann"|"blackman"} window */
  constructor(size, window = "hann") {
    if (size < 4 || size & (size - 1)) throw new RangeError("FFT size must be a power of two");
    this.size = size;
    this.re = new Float64Array(size);
    this.im = new Float64Array(size);
    this.cos = new Float64Array(size / 2);
    this.sin = new Float64Array(size / 2);
    for (let i = 0; i < size / 2; i++) {
      this.cos[i] = Math.cos((2 * Math.PI * i) / size);
      this.sin[i] = Math.sin((2 * Math.PI * i) / size);
    }
    this.window = new Float64Array(size);
    for (let i = 0; i < size; i++) {
      const a = (2 * Math.PI * i) / size;
      this.window[i] = window === "blackman" ? 0.42 - 0.5 * Math.cos(a) + 0.08 * Math.cos(2 * a) : 0.5 - 0.5 * Math.cos(a);
    }
    const bits = Math.log2(size);
    this.order = new Uint32Array(size);
    for (let i = 0; i < size; i++) {
      let r = 0;
      for (let b = 0; b < bits; b++) r |= ((i >> b) & 1) << (bits - 1 - b);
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
}
/** The power of two nearest to a length of time. */
export function sizeFor(rate, seconds) { return 2 ** Math.max(8, Math.min(15, Math.round(Math.log2(rate * seconds)))); }
