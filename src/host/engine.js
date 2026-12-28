import { compile } from "../code/compile.js";
import { fit, fitAll, visible } from "../code/options.js";
import { Listener } from "../listen/listener.js";
import { ahead } from "../listen/map.js";
import { trackId } from "../run/track.js";
import { prepareCover } from "./cover.js";
import { Sandbox } from "./sandbox.js";
import { tap } from "./tap.js";

/**
 * Everything together, for one panel: listens to an audio node, runs a visualiser in a sandbox and keeps its options.
 * Events: "ready", "problem", "frame" ({ took, skipped }).
 */
export class Engine extends EventTarget {
  constructor(container, { theme = {}, patience, maxFps = 0, workletUrl } = {}) {
    super();
    Object.assign(this, { container, theme, patience, maxFps, workletUrl });
    this.options = [];
    this.values = {};
    this.playing = false;
    this.track = null;
    this.events = [];
    this.skipped = 0;
    this.positionAt = [0, 0];
    this.size = [0, 0];
    this.sizes = new ResizeObserver(() => { this.size = [container.clientWidth, container.clientHeight]; });
    this.sizes.observe(container);
    this.size = [container.clientWidth, container.clientHeight];
    this.loop = (now) => { this.request = requestAnimationFrame(this.loop); this.tick(now); };
    this.request = requestAnimationFrame(this.loop);
  }
  say(type, detail) { this.dispatchEvent(new CustomEvent(type, { detail })); }

  // ---- Code and options ----
  /** Checks and starts a visualiser. If the code has errors, what's running carries on. */
  load(code, saved = {}) {
    const { ok, problems, options, js } = compile(code);
    if (!ok) return { ok, problems, options: [], values: {} };
    this.sandbox?.remove();
    this.options = options;
    this.values = fitAll(options, saved);
    const sandbox = this.sandbox = new Sandbox(this.container, {
      js, values: this.values, theme: this.colours(), patience: this.patience,
      onReady: () => this.say("ready"),
      onDrawn: (took) => { this.say("frame", { took, skipped: this.skipped }); this.skipped = 0; },
      onProblem: (p) => this.say("problem", p),
    });
    sandbox.send({ type: "track", track: this.track });
    if (this.cover) sandbox.send({ type: "cover", cover: this.cover.cover });
    return { ok, problems, options, values: { ...this.values } };
  }
  /** Changes an option while it runs. Returns the value it really got. */
  setOption(name, value) {
    const o = this.options.find((x) => x.name === name);
    if (!o) return undefined;
    this.values[name] = fit(o, value);
    this.sandbox?.send({ type: "values", values: { [name]: this.values[name] } });
    return this.values[name];
  }
  visibleOptions() { return visible(this.options, this.values); }
  setTheme(theme) { this.theme = theme; this.sandbox?.send({ type: "theme", theme: this.colours() }); }
  colours() {
    const [cover, cover2] = this.cover?.colours || [];
    return { ...this.theme, ...(cover && { cover, cover2 }), ...(!cover && this.theme.accent && { cover: this.theme.accent, cover2: this.theme.ink }) };
  }

  // ---- Sound ----
  /** Listens to a Web Audio node. Replaces the one before. */
  async listen(node, { style = "auto" } = {}) {
    this.stopListening();
    const turn = (this.turn = {});
    const context = node.context, ear = new Listener(context.sampleRate, { style });
    ear.setTrack(this.track || {}, { known: this.map?.bpm });
    let start = null;
    const stop = await tap(node, ({ from, left, right }) => {
      start ??= from;
      // Sound that got lost, say while the computer slept, is counted as silence so that times stay right.
      const lost = from - start - ear.pushed;
      if (lost > 0 && lost < context.sampleRate * 5) ear.push(new Float32Array(lost));
      else if (lost > 0) start = from - ear.pushed;
      ear.push(left, right);
    }, { workletUrl: this.workletUrl });
    if (this.turn !== turn) return stop();
    this.ear = ear;
    // What's coming out of the speakers now, which over Bluetooth can be a quarter of a second behind.
    this.heardAt = () => {
      if (start === null) return 0;
      return Math.max(0, context.currentTime - (context.outputLatency || context.baseLatency || 0) - start / context.sampleRate);
    };
    this.stopTap = stop;
  }
  stopListening() { this.turn = null; this.stopTap?.(); this.stopTap = this.ear = null; this.events = []; }
  setStyle(style) { this.ear?.setStyle(style); }

  // ---- The track ----
  setPlaying(playing) { this.setPosition(this.position); this.playing = !!playing; }
  setTrack(track) {
    const fresh = trackId(track) !== trackId(this.track);
    this.track = track;
    if (fresh) { this.map = null; this.coverTurn = null; this.cover = null; this.setPosition(track?.position || 0); }
    this.ear?.setTrack(track || {}, { fresh, known: this.map?.bpm });
    this.sandbox?.send({ type: "track", track });
    if (fresh) this.sandbox?.send({ type: "theme", theme: this.colours() });
  }
  /** The cover, as anything createImageBitmap takes. Belongs to the track set last. */
  async setCover(source) {
    const turn = (this.coverTurn = {}), ready = source ? await prepareCover(source) : null;
    if (this.coverTurn !== turn) return;
    this.cover = ready;
    this.sandbox?.send({ type: "cover", cover: ready?.cover || null });
    this.sandbox?.send({ type: "theme", theme: this.colours() });
  }
  /** What mapTrack found, for v.song.ahead and a tempo that's right from the start. */
  setMap(map) { this.map = map; this.ear?.setTrack(this.track || {}, { known: map?.bpm }); }
  setPosition(seconds) {
    if (Math.abs((Number(seconds) || 0) - this.position) > 0.3) this.ear?.jump(); // sought, not just kept in step
    this.positionAt = [Number(seconds) || 0, performance.now()];
  }
  get position() {
    const [at, when] = this.positionAt, now = this.playing ? at + (performance.now() - when) / 1000 : at;
    return this.track?.duration ? Math.min(this.track.duration, now) : now;
  }

  // ---- Frames ----
  tick(now) {
    const { sandbox, ear } = this;
    if (ear) this.events.push(...ear.take(this.heardAt()));
    if (this.events.length > 200) this.events.splice(0, this.events.length - 200);
    if (!sandbox || sandbox.over || !this.size[0] || !this.size[1]) return;
    if (this.maxFps && now - (this.drawnAt || 0) < 1000 / this.maxFps - 2) return;
    // Still drawing the last one: skip this frame, but keep what happened for the next.
    if (sandbox.busy) { this.skipped++; return; }
    const at = ear ? this.heardAt() : 0, sound = ear ? ear.look(at) : {};
    const message = {
      dt: Math.min(0.25, (now - (this.drawnAt ?? now - 16)) / 1000), w: this.size[0], h: this.size[1], dpr: devicePixelRatio || 1,
      playing: this.playing && !!ear, rate: ear?.rate, position: this.position, state: ear?.read(at),
      events: this.events, ahead: this.map ? ahead(this.map, this.position) : null, ...sound,
    };
    this.drawnAt = now;
    this.events = [];
    sandbox.frame(message, ear ? [sound.left.buffer, sound.right.buffer, sound.freq.buffer] : []);
  }
  dispose() {
    cancelAnimationFrame(this.request);
    this.sizes.disconnect();
    this.stopListening();
    this.sandbox?.remove();
    this.sandbox = null;
  }
}
