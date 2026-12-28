// Makes the files that can be pasted into the "Your own code" box: options, the listener, and a show, all in one.
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
const at = (p) => fileURLToPath(new URL("../" + p, import.meta.url)), read = (p) => readFileSync(at("paste/" + p), "utf8");
const r = await build({ entryPoints: [at("paste/listener.entry.js")], bundle: true, format: "iife", globalName: "Ears", target: "es2022", charset: "utf8", write: false });
const brain = "\n// ---- The listener ----\n" + r.outputFiles[0].text.replace(/^ *\/\/ (src|paste)\/.*\n/gm, "") + "const { Listener } = Ears; // its own names stay inside\n";
const genre = read("genre.js");
mkdirSync(at("dist"), { recursive: true });
for (const [name, show] of [["music-brain", "brain"], ["catwalk", "catwalk"]])
  writeFileSync(at(`dist/${name}.js`), read(show + ".head.js").replace("//GENRE\n", () => genre) + brain + read("hear.js") + read(show + ".js").replace("//DEBUG\n", () => read("debug.js")));
