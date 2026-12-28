import WORKER from "../generated/worker.js";

// Nothing may be loaded in here, from anywhere. The worker inherits these rules, and with "sandbox" it has an origin of
// its own: no cookies, storage or page to reach. A worker rather than the frame itself, so endless loops can be stopped.
const PAGE = `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:"><script>
onmessage = ({ data, ports, source }) => {
  if (source !== parent) return;
  onmessage = null;
  const url = URL.createObjectURL(new Blob([data.worker], { type: "text/javascript" }));
  const worker = new Worker(url);
  worker.onerror = (e) => ports[0].postMessage({ type: "problem", fatal: true, problem: { level: "error", message: e.message || "The sandbox couldn't start", line: 0, column: 0 } });
  delete data.worker;
  worker.postMessage(data, [data.canvas, ports[0]]);
};
</script>`;

/** Runs one visualiser, cut off from the page. */
export class Sandbox {
  /** @param {HTMLElement} container Gets the canvas. */
  constructor(container, { js, values, theme, patience = 4000, onReady, onDrawn, onProblem }) {
    Object.assign(this, { patience, onReady, onDrawn, onProblem });
    this.busy = true; // until it's ready
    this.ready = false;
    this.canvas = container.ownerDocument.createElement("canvas");
    this.canvas.style.cssText = "display:block;width:100%;height:100%";
    container.append(this.canvas);
    this.box = container.ownerDocument.createElement("iframe");
    this.box.setAttribute("sandbox", "allow-scripts");
    this.box.setAttribute("aria-hidden", "true");
    this.box.tabIndex = -1;
    this.box.style.display = "none";
    this.box.srcdoc = PAGE;
    const { port1, port2 } = new MessageChannel();
    this.port = port1;
    this.port.onmessage = ({ data }) => this.hear(data);
    const canvas = this.canvas.transferControlToOffscreen();
    this.box.addEventListener("load", () => this.box.contentWindow?.postMessage({ worker: WORKER, js, values, theme, canvas }, "*", [canvas, port2]), { once: true });
    container.append(this.box);
    this.watch(patience * 3); // starting up takes longer
  }
  hear(m) {
    if (this.over) return;
    if (m.type === "ready") { this.ready = true; this.rest(); this.onReady?.(); }
    if (m.type === "drawn") { this.rest(); this.onDrawn?.(Number(m.took) || 0); }
    if (m.type === "problem") {
      const p = m.problem || {};
      const problem = { level: "error", message: String(p.message).slice(0, 2000), line: Number(p.line) || 0, column: Number(p.column) || 0 };
      if (m.fatal) this.stop();
      this.onProblem?.({ ...problem, fatal: !!m.fatal });
    }
  }
  rest() { this.busy = false; clearTimeout(this.timer); }
  watch(ms) {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      const started = this.ready;
      this.stop();
      this.onProblem?.({ level: "error", line: 0, column: 0, fatal: true, message: started ? "It was stopped: a frame took too long. Is there a loop that never ends?" : "It was stopped: the code outside draw never finished, or the sandbox couldn't start" });
    }, ms);
  }
  send(message, transfer) { if (!this.over) this.port.postMessage(message, transfer || []); }
  /** Sends a frame if the last one is done. The first may take longer: shaders are made in it. */
  frame(message, transfer) {
    if (this.busy || this.over) return false;
    this.busy = true;
    this.watch(this.first ? this.patience : this.patience * 3);
    this.first = true;
    this.send({ type: "frame", ...message }, transfer);
    return true;
  }
  stop() {
    if (this.over) return;
    this.over = true;
    clearTimeout(this.timer);
    this.port.close();
    this.box.remove(); // ends its worker, even in the middle of a loop
  }
  /** Stops, and takes the picture away too. */
  remove() { this.stop(); this.canvas.remove(); }
}
