// Lives in a worker inside a sandboxed frame: the only place a visualiser's code runs.
import { Stage, explain } from "./stage.js";

self.onmessage = ({ data, ports }) => {
  self.onmessage = null;
  const port = ports[0], { js, canvas, values, theme } = data;
  let stage = null, failures = 0, last = "";
  const fail = (e, fatal) => {
    const problem = explain(e), key = problem.message + problem.line;
    if (key !== last || fatal) port.postMessage({ type: "problem", problem, fatal });
    last = key;
  };
  try { stage = new Stage(js, { canvas, values, theme }); } catch (e) { fail(e, true); return; }
  const actions = {
    values: (m) => stage.setValues(m.values),
    theme: (m) => stage.setTheme(m.theme),
    track: (m) => stage.setTrack(m.track),
    cover: (m) => { stage.cover?.close?.(); stage.cover = m.cover; },
    frame(m) {
      const began = performance.now();
      try {
        stage.frame(m);
        failures = 0;
        last = "";
      } catch (e) {
        // A hiccup is forgiven. One that keeps coming back is not worth 60 tries a second.
        fail(e, ++failures >= 60);
        if (failures >= 60) { port.close(); return; }
      }
      port.postMessage({ type: "drawn", took: performance.now() - began });
    },
  };
  port.onmessage = ({ data }) => actions[data.type]?.(data);
  port.postMessage({ type: "ready" });
};
