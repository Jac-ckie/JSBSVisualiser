import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { compile, fit, fitAll, visible, Stage, explain } from "../src/index.js";

const read = (f) => readFileSync(new URL(f, import.meta.url), "utf8");
const examples = JSON.parse(read("fixture-examples.json"));
const by = (r, name) => r.options.find((o) => o.name === name);

test("the examples and Stage Lights compile without a complaint", () => {
  for (const [name, code] of [...Object.entries(examples), ["Stage Lights", read("fixture-stage-lights.js")]]) assert.deepEqual(compile(code).problems, [], name);
});
test("every option of Stage Lights is understood", () => {
  const code = read("fixture-stage-lights.js"), r = compile(code);
  assert.equal(r.options.length, code.slice(0, code.indexOf("// Everything remembered")).match(/^const /gm).length);
  assert.equal(by(r, "STAGE").choices.length, 32);
  assert.deepEqual(by(r, "STAY").only, { name: "STAGE", not: false, values: ["auto", "own"] });
  assert.equal(by(r, "GENRE").choices.find((c) => c.value === "rnb").label, "R&B and soul");
  assert.deepEqual([by(r, "FIRST").type, by(r, "FIRST").label, by(r, "FIRST").help], ["colour", "First colour", "Tip: pick Cover to follow the album art."]);
  assert.deepEqual([by(r, "AIM").type, by(r, "AIM").only.name], ["choice", "LASERS"]);
  assert.deepEqual(by(r, "HAZE").group, { name: "Atmosphere", foldable: true, open: false });
  assert.deepEqual(by(r, "QUALITY").group, { name: "Advanced", foldable: true, open: false });
  assert.deepEqual(by(r, "BRIGHT").group, { name: "Lights", foldable: false, open: true });
  assert.equal(by(r, "FLASH").help, "Turn down if flashing lights bother you.");
});
test("options read as the reference says", () => {
  const r = compile(examples["Bars, line and filled area"]);
  assert.deepEqual(by(r, "EDGE").choices.at(-1), { value: "centre", label: "Middle (left and right)" });
  assert.deepEqual([by(r, "QUIET").min, by(r, "QUIET").max, by(r, "QUIET").value], [-140, -30, -90]);
  assert.equal(by(r, "BARS").step, 1);
  assert.equal(by(r, "MAIN").type, "colour");
  const q = compile("const A = 12;\nconst B = 1; // Size, 0 to 8 in steps of 0.5, if not A\nlet c = 1;\nconst D = [1];\nfunction draw(v) { const E = 2; // no option\n}");
  assert.deepEqual(q.options.map((o) => [o.name, o.label, o.type]), [["A", "A", "number"], ["B", "Size", "slider"]]);
  assert.equal(by(q, "B").step, 0.5);
  assert.equal(by(q, "B").only.not, true);
});
test("an option on a hidden option is hidden too", () => {
  const { options } = compile(examples["Bars, line and filled area"]), values = fitAll(options, { PEAK_STYLE: "line" });
  assert.ok(visible(options, values).includes("SHADE"));
  assert.ok(!visible(options, { ...values, PEAKS: false }).includes("SHADE"));
  assert.ok(!visible(options, { ...values, STYLE: "line" }).includes("GAP"));
});
test("saved values are fitted to what the option allows", () => {
  const { options } = compile(examples["Bars, line and filled area"]);
  const v = fitAll(options, { BARS: 9999, STYLE: "gone", LABELS: "yes", MAIN: "url(x)", OLD: 1 });
  assert.deepEqual([v.BARS, v.STYLE, v.LABELS, v.MAIN, "OLD" in v], [256, "bars", false, "var(--ink)", false]);
  assert.equal(fit(options.find((o) => o.name === "GAP"), NaN), 2);
});
test("mistakes are found before running, where they are", () => {
  const first = (code) => compile(code).problems[0];
  assert.equal(first("let x = 1;\nfunction draw(v) { x = ; }").line, 2);
  assert.match(first("let a = 1;").message, /needs a function called draw/);
  assert.match(first("function draw(v) {}\nfunction draw(v) {}").message, /more than one/);
  assert.match(first("async function draw(v) {}").message, /async/);
  assert.match(first("function draw(v) { import('https://x.y/z.js') }").message, /load anything/);
  assert.match(first("import x from 'y';\nfunction draw(v) {}").message, /import or export/);
  assert.equal(compile("const A = 'x'; // Kind: a, b\nfunction draw(v) {}").problems[0].level, "warning");
  assert.match(first("const A = 1; // Size, if OTHER\nfunction draw(v) {}").message, /OTHER, which isn't an option/);
});
const frame = { dt: 1 / 60, w: 300, h: 100, dpr: 1, playing: false };
test("options change while it runs, and what it remembers stays", () => {
  const { js, options } = compile('const SIZE = 10; // Size, 0 to 50\nconst INK = "var(--accent)";\nlet n = 0;\nfunction draw(v) { n++; v.out = [SIZE, INK, n]; }');
  const s = new Stage(js, { values: fitAll(options), theme: { accent: "#abcdef" } });
  s.frame(frame);
  assert.deepEqual(s.v.out, [10, "#abcdef", 1]);
  s.setValues({ SIZE: 20 });
  s.setTheme({ accent: "#123456" });
  s.frame(frame);
  assert.deepEqual(s.v.out, [20, "#123456", 2]);
});
test("an error names the line it's on", () => {
  const { js } = compile("const A = 1; // One\n\nfunction draw(v) {\n  v.missing.x = 1;\n}");
  const s = new Stage(js, { values: { A: 1 } });
  try { s.frame(frame); assert.fail("no error"); } catch (e) { assert.equal(explain(e).line, 4); }
});
