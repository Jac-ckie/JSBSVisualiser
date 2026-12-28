// ---- The show goes here ----
function show(v, m) {
}

//DEBUG
// draw runs for every frame.
function draw(v) {
  v.clear();
  const m = hear(v);
  show(v, m);
  if (DEBUG) debug(v, m, v.g);
}
