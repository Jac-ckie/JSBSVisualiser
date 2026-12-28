import { build } from "esbuild";
import { fileURLToPath } from "node:url";
const at = (p) => fileURLToPath(new URL("../" + p, import.meta.url));
// The worker travels inside the engine as text: a sandboxed frame can't load it from anywhere.
const worker = await build({ entryPoints: [at("src/run/worker.js")], bundle: true, minify: true, format: "iife", target: "es2022", write: false });
await build({
  entryPoints: [at("src/browser.js")], outfile: at("dist/visualiser-engine.js"), bundle: true, format: "esm", target: "es2022", sourcemap: true,
  plugins: [{ name: "worker", setup(b) {
    b.onResolve({ filter: /generated\/worker\.js$/ }, () => ({ path: "worker", namespace: "worker" }));
    b.onLoad({ filter: /.*/, namespace: "worker" }, () => ({ contents: worker.outputFiles[0].text, loader: "text" }));
  } }],
});
console.log("dist/visualiser-engine.js");
