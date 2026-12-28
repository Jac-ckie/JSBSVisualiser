// Copies the sound that goes through a node, without changing it.
const TAP = `registerProcessor("visualiser-tap", class extends AudioWorkletProcessor {
  constructor() { super(); this.size = 512; this.start(); this.on = true; this.port.onmessage = () => { this.on = false; }; }
  start() { this.left = new Float32Array(this.size); this.right = new Float32Array(this.size); this.at = 0; }
  process([input]) {
    const a = input[0], b = input[1] || a, n = 128;
    if (!this.at) this.from = currentFrame;
    if (a) { this.left.set(a, this.at); this.right.set(b, this.at); }
    this.at += a ? a.length : n;
    if (this.at >= this.size) {
      this.port.postMessage({ from: this.from, left: this.left, right: this.right }, [this.left.buffer, this.right.buffer]);
      this.start();
    }
    return this.on;
  }
});`;
const loaded = new WeakMap();

/** @returns {Promise<() => void>} Stops listening. */
export async function tap(node, onSound, { workletUrl } = {}) {
  const { context } = node;
  if (!loaded.has(context)) {
    const url = workletUrl || URL.createObjectURL(new Blob([TAP], { type: "text/javascript" }));
    const adding = context.audioWorklet.addModule(url);
    loaded.set(context, adding);
    adding.catch(() => loaded.delete(context)).finally(() => workletUrl || URL.revokeObjectURL(url));
  }
  await loaded.get(context);
  const ear = new AudioWorkletNode(context, "visualiser-tap", { numberOfInputs: 1, numberOfOutputs: 0, channelCount: 2, channelCountMode: "clamped-max" });
  ear.port.onmessage = ({ data }) => onSound(data);
  node.connect(ear);
  return () => { try { node.disconnect(ear); } catch {} ear.port.postMessage("stop"); ear.port.onmessage = null; };
}
