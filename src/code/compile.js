import { parse } from "acorn";
import { readOptions } from "./options.js";

const problem = (level, message, line = 0, column = 0) => ({ level, message, line, column });

/**
 * Checks a visualiser's code and finds its options, without running it.
 * `js` is the code made ready to run: line for line the same, with options that can change while it runs.
 * It can only be run if `ok`.
 */
export function compile(code) {
  const problems = [], comments = [];
  let tree;
  try {
    tree = parse(code, {
      ecmaVersion: "latest", sourceType: "script", locations: true,
      onComment: (block, text, start, end, from) => { if (!block) comments.push({ text: text.trim(), start, line: from.line }); },
    });
  } catch (e) {
    if (!e.loc) throw e;
    const module = /import|export/.test(e.message) ? "A visualiser can't import or export anything" : e.message.replace(/ \(\d+:\d+\)$/, "");
    return { ok: false, problems: [problem("error", module, e.loc.line, e.loc.column + 1)], options: [], js: "" };
  }

  const draws = [], names = new Set();
  for (const node of tree.body) {
    if (node.type === "FunctionDeclaration") { names.add(node.id.name); if (node.id.name === "draw") draws.push(node); }
    if (node.type === "ClassDeclaration") names.add(node.id.name);
    if (node.type === "VariableDeclaration") for (const d of node.declarations) if (d.id.type === "Identifier") {
      names.add(d.id.name);
      if (d.id.name === "draw") {
        if (/Function/.test(d.init?.type)) draws.push(d.init);
        else problems.push(problem("error", "draw has to be a function", d.loc.start.line, d.loc.start.column + 1));
      }
    }
  }
  if (!draws.length && !names.has("draw")) problems.push(problem("error", "The code needs a function called draw: function draw(v) { … }"));
  if (draws.length > 1) problems.push(problem("error", "There is more than one function called draw", draws[1].loc.start.line, 1));
  if (draws[0]?.async || draws[0]?.generator) problems.push(problem("error", "draw can't be async or a generator: it has to finish each frame", draws[0].loc.start.line, 1));
  walk(tree, (node) => {
    if (node.type === "ImportExpression") problems.push(problem("error", "A visualiser can't load anything with import()", node.loc.start.line, node.loc.start.column + 1));
  });

  const options = readOptions(code, tree, comments, problems);
  // const becomes let, padded so that every column stays where it was, and a function next to the code can then set it.
  const chars = code.split("");
  for (const o of options) chars.splice(o.start, 5, "l", "e", "t", " ", " ");
  // A name the code can't be using already.
  let set = "setOption";
  while (code.includes(set)) set += "_";
  const js = `${chars.join("")}\n;function ${set}(name, value) { switch (name) { ${options.map((o) => `case ${JSON.stringify(o.name)}: ${o.name} = value; break;`).join(" ")} } }\nreturn { draw, set: ${set} };`;
  for (const o of options) delete o.start;
  problems.sort((a, b) => a.line - b.line);
  return { ok: !problems.some((p) => p.level === "error"), problems, options, js };
}

function walk(node, see) {
  see(node);
  for (const key in node) {
    const x = node[key];
    if (Array.isArray(x)) for (const y of x) y?.type && walk(y, see);
    else if (x && typeof x.type === "string") walk(x, see);
  }
}
