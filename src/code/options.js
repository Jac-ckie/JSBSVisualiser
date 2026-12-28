// Options are constants outside draw, described by the comment after them:
//   const NAME = value; // Label: a = First, b = Second, if OTHER is x or y | Help
//   const NAME = value; // Label, 0 to 10 in steps of 2, if not OTHER | Help
// and grouped by // --- Heading --- on a line of its own.

const COLOUR = /^(#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})|var\(--[\w-]+\)|(rgb|hsl)a?\([^)]*\))$/i;
const NUMBER = "-?(?:\\d+\\.?\\d*|\\.\\d+)";
const RANGE = new RegExp(`^(?:(.*?),\\s*)?(${NUMBER})\\s+to\\s+(${NUMBER})(?:\\s+in\\s+steps\\s+of\\s+(${NUMBER}))?$`);
const ONLY = /^(?:(.*?),\s*)?if\s+(not\s+)?([A-Za-z_$][\w$]*)(?:\s+is\s+(not\s+)?(.+))?$/;

export function readOptions(code, tree, comments, problems) {
  const options = [], lines = code.split("\n");
  const warn = (line, message) => problems.push({ level: "warning", message, line, column: 1 });
  const inside = (at) => tree.body.some((n) => n.start < at && at < n.end);
  const items = [];
  for (const c of comments) {
    const heading = c.text.match(/^-{3,}\s*(.+?)\s*-{3,}$/);
    if (!heading || inside(c.start) || !lines[c.line - 1].trimStart().startsWith("//")) continue;
    const [, name, how] = heading[1].match(/^(.*?)\s*(?:\((folded|open)\))?$/);
    items.push({ at: c.start, heading: { name, foldable: !!how || name === "Advanced", open: how ? how === "open" : name !== "Advanced" } });
  }
  for (const node of tree.body) {
    if (node.type !== "VariableDeclaration" || node.kind !== "const" || node.declarations.length !== 1) continue;
    const [d] = node.declarations, value = literal(d.init);
    if (d.id.type === "Identifier" && value !== undefined) items.push({ at: node.start, node, name: d.id.name, value });
  }
  items.sort((a, b) => a.at - b.at);
  const all = new Map(items.filter((x) => x.node).map((x) => [x.name, x]));
  let group = null;
  for (const item of items) {
    if (item.heading) { group = item.heading; continue; }
    const { node, name, value } = item, line = node.loc.end.line;
    const comment = comments.find((c) => c.line === line && c.start >= node.end)?.text || "";
    const bar = comment.indexOf("|");
    let text = (bar < 0 ? comment : comment.slice(0, bar)).trim();
    const o = { name, label: name, type: typeof value === "string" ? (COLOUR.test(value) ? "colour" : "text") : typeof value === "number" ? "number" : "toggle", value, help: bar < 0 ? "" : comment.slice(bar + 1).trim(), group: group && { ...group }, line, start: node.start };

    const only = text.match(ONLY);
    if (only) {
      const [, rest = "", not, other, isNot, values] = only;
      if (!all.has(other) || other === name) {
        // "if" can also be part of a sentence.
        if (/^[A-Z][A-Z\d_$]*$/.test(other)) { warn(line, `${name} depends on ${other}, which isn't an option`); text = rest.trim(); }
      } else {
        const type = typeof all.get(other).value;
        o.only = { name: other, not: !!(not || isNot), values: values ? values.split(/\s+or\s+|\s*,\s*/).map((x) => cast(x.trim(), type)) : null };
        text = rest.trim();
      }
    }
    const range = typeof value === "number" && text.match(RANGE);
    const colon = text.indexOf(":");
    if (range) {
      const [min, max] = [Number(range[2]), Number(range[3])].sort((a, b) => a - b);
      const step = Number(range[4]) || stepFor(min, max, value);
      Object.assign(o, { type: "slider", min, max, step });
      if (value < min || value > max) warn(line, `${name} is ${value}, outside its slider of ${min} to ${max}`);
      text = range[1] || "";
    } else if (colon >= 0 && typeof value !== "boolean") {
      const choices = split(text.slice(colon + 1)).map((x) => {
        const at = x.indexOf("="), key = (at < 0 ? x : x.slice(0, at)).trim();
        return { value: cast(key, typeof value), label: at < 0 ? key : x.slice(at + 1).trim() };
      });
      const twice = choices.find((c, i) => choices.findIndex((x) => x.value === c.value) !== i);
      if (choices.length > 1 || choices[0]?.value === value) {
        Object.assign(o, { type: "choice", choices });
        if (!choices.some((c) => c.value === value)) { warn(line, `${name} is ${JSON.stringify(value)}, which isn't one of its choices`); choices.unshift({ value, label: String(value) }); }
        if (twice) warn(line, `${name} has the choice ${JSON.stringify(twice.value)} twice`);
        text = text.slice(0, colon);
      }
    }
    o.label = text.trim() || name;
    options.push(o);
  }
  for (const o of options) for (const x of o.only?.values || []) {
    const other = options.find((p) => p.name === o.only.name);
    if (other.type === "choice" && !other.choices.some((c) => c.value === x)) warn(o.line, `${o.name} shows if ${other.name} is ${JSON.stringify(x)}, which isn't one of its choices`);
  }
  return options;
}
function literal(n) {
  if (n?.type === "Literal" && ["string", "number", "boolean"].includes(typeof n.value)) return n.value;
  if (n?.type === "UnaryExpression" && n.operator === "-" && typeof n.argument.value === "number") return -n.argument.value;
  if (n?.type === "TemplateLiteral" && !n.expressions.length) return n.quasis[0].value.cooked;
}
function cast(x, type) { return type === "number" ? Number(x) : type === "boolean" ? x === "true" : x; }
// At commas, but not those in brackets.
function split(text) {
  const out = [""];
  let deep = 0;
  for (const c of text) {
    if (c === "(") deep++;
    if (c === ")") deep = Math.max(0, deep - 1);
    if (c === "," && !deep) out.push("");
    else out[out.length - 1] += c;
  }
  return out.map((x) => x.trim()).filter(Boolean);
}
// Whole numbers for long ranges of them, else about a hundred steps.
function stepFor(min, max, value) {
  const whole = [min, max, value].every(Number.isInteger);
  if (whole && max - min >= 8) return 1;
  const rough = (max - min) / 100 || 0.01, ten = 10 ** Math.floor(Math.log10(rough));
  const step = [5, 2, 1].map((x) => x * ten).find((x) => x <= rough * 1.0001) || ten;
  // The value it starts with has to be on a step.
  const on = (value - min) / step;
  return Math.abs(on - Math.round(on)) < 1e-6 ? step : Number((ten / 10).toPrecision(1));
}

/** A value as the option allows it: the wrong kind gives the default, too much gives the most. */
export function fit(option, value) {
  if (typeof value !== typeof option.value) return option.value;
  if (typeof value === "number" && !Number.isFinite(value)) return option.value;
  if (option.type === "slider") return Math.min(option.max, Math.max(option.min, value));
  if (option.type === "choice") return option.choices.some((c) => c.value === value) ? value : option.value;
  if (option.type === "colour") return COLOUR.test(value) ? value : option.value;
  return value;
}
/** Every option's value, from saved ones. Saved values for options that are gone are left out. */
export function fitAll(options, saved = {}) {
  return Object.fromEntries(options.map((o) => [o.name, Object.hasOwn(saved, o.name) ? fit(o, saved[o.name]) : o.value]));
}
/** The names of the options to show. One that depends on a hidden option is hidden too. */
export function visible(options, values) {
  const by = new Map(options.map((o) => [o.name, o]));
  const shown = (o, seen = []) => {
    if (!o.only || seen.includes(o.name)) return true;
    const { name, not, values: wanted } = o.only, other = by.get(name), x = values[name];
    if (!shown(other, [...seen, o.name])) return false;
    return (wanted ? wanted.includes(x) : !!x) !== not;
  };
  return options.filter((o) => shown(o)).map((o) => o.name);
}
