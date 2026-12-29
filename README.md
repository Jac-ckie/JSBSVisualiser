# Visualiser engine

Runs music visualisers written as `function draw(v) { … }`. It takes the code KayPlay takes, unchanged, and also tells it what the music is *doing*: beats, bars, drums, build-ups, drops and style. No visualiser needs its own beat detection any more.

```js
import { Engine, mapTrack } from "visualiser-engine";

const engine = new Engine(document.querySelector("#panel"), { theme: { ink: "#111", accent: "#e03" } });
await engine.listen(audioNode);                       // any Web Audio node; the sound itself isn't touched
engine.setTrack({ title, artist, genre, duration });  // then setCover(), setPosition(), setPlaying(true)

const { ok, problems, options, values } = engine.load(code, savedValues);
engine.setOption("BARS", 64);                         // while it runs, without a restart
engine.addEventListener("problem", (e) => console.log(e.detail.line, e.detail.message));

engine.setMap(await mapTrack(left, right, rate));     // optional: hear a file beforehand, to know its drops in advance
```

## New in `v`

| | |
|---|---|
| `v.kick`, `v.snare`, `v.hat` | `.hit` (how hard, only in the frame it happens), `.pulse` (jumps, then falls), `.count`, `.since` |
| `v.beat` | `.on`, `.phase`, `.pulse`, `.count`, `.bpm`, `.period`, `.next`, `.sure` |
| `v.bar` | `.on`, `.phase`, `.beat` (0 is the 1), `.length` (3 to 7 beats), `.count`, `.sure` |
| `v.song` | `.energy`, `.swell`, `.build`, `.drop`, `.since`, `.section`: silent, calm, groove, breakdown, build or drop |
| `v.song.ahead` | `.drop` and `.in`: seconds until the next drop and section, with a map. `Infinity` if unknown |
| `v.style` | `.name`, `.source`, and how a show for it should behave: `.hit`, `.flow`, `.fade`, `.turn`, `.stay`, `.sweep`, `.bold` |
| `v.stereo`, `v.chroma` | Width and balance, and the strength of the 12 notes from C |
| `v.every(8)` | True once every 8 beats, even if frames are skipped |
| `v.random()`, `v.pick(list)` | Chance that repeats when the track does. `v.random(n)` is always the same for `n` |

Without a tempo, `v.beat` goes on at a walking pace with `.sure` at 0, so shows needn't handle that case.
Full types are in `types/v.d.ts`. In options, sliders also take `0 to 8 in steps of 0.5`, and `var(--cover)` and `var(--cover2)` are the cover's colours.

## Just the listening, to paste

`npm run build` also makes `dist/music-brain.js`: the listener and a debug view in one file, for the "Your own code" box. Draw in its `show(v, m)`.

## How it works

```
audio node → tap (AudioWorklet) → Listener, 100 steps a second → state + events, by time
                                                                       ↓ at the moment it's *heard*
code → compile (check, find options) → sandboxed frame → worker → Stage: builds v, calls draw
```

- `src/listen` depends on samples only, never on frames. A slow computer doesn't miss kicks. Bluetooth delay is taken into account.
- `src/code` finds options and mistakes without running anything.
- `src/run` is all there is inside the sandbox. `Stage` also runs in Node, for tests.
- `src/host` is the browser side. The sandbox has an origin of its own and a policy of loading nothing. Code that hangs is stopped without the page noticing.

## Files to paste into KayPlay

`npm run build` also makes two files for KayPlay's "Your own code" box, put together from `paste/` and the listener:

- `dist/catwalk.js`: the show. Neon squares, chevrons, brackets, stars, triangles, broken rings, shutters, half circles or bars with a black backing, around a catwalk they never touch. The floor (mirror, water, glass, solid), the ground below and the camera (inside the row, or outside: left, right, above, below) change with the music. Two light tracks run along it, high up on the left and right: lasers when it's loud, a soft glow when it's calm. A small monolith at the end shows the sound, and light sticks dive in under the catwalk. They and the light tracks come in a random mix (`MIX`). The stage stands still and every shot is one move of the camera, or glides towards you (`STAGE`). How fast it spins and moves, and which way round, depends on the style, on how busy the drums are and on the part of the song: see `gears` and `pace()`. To add a scene, add it to `scenes` in `paste/catwalk.js` and its outline to `outline()` in the shader.
- `dist/music-brain.js`: only the listener and its debug view, to start a new show from.

## Limits

- KayPlay passes on `v.track.bpm` from a Navidrome server since 0.60.1, after a rescan. Given a tempo, the listener finds it far more reliably.
- Sound is measured after KayPlay's mute, so a muted player shows silence.
- Bars of 3 to 7 beats are recognised, but the 1 is still a judgement: the usual mistake is taking beat 3 for it. `v.bar.sure` tells how clear it is. In 6/8 the beats counted are usually the slow ones.
- Drops and sections are tuned to electronic and pop music. In classical music they mean little.
- The page's own policy, if it has one, must allow `blob:` for the audio worklet (or pass `workletUrl`) and inline scripts in the sandbox frame.
- How `v.bars` and the loudness values scale is matched to the reference by description. Next to KayPlay itself they may differ a little.

## Commands

`npm run build`, `npm test`, `npm run test:browser` (needs Playwright), and `npm run bench -- visualiser.js` to compare with a visualiser that does its own listening.
