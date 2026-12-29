# The beat detector: old and new

Only the listening part of the visualiser, without anything that draws. This branch is for looking and comparing; the
real thing lives in `src/listen` on `main`.

`node compare.js` lets both listen to the same made-up songs. It needs nothing but Node.

| | old | new |
| --- | --- | --- |
| Drums, energy, build-ups, drops | | the same |
| Tempo | looks for what repeats | the same |
| On the beat, or between beats? | goes by the loudest hits | also learned what a beat sounds like, and moves over by half a beat if it's wrong |
| Bar length | always 4 | 3, 4, 5, 6 or 7, or set by hand |
| Clues for the 1 | chord changes, kicks, and snares on the beats next to it | 52 per beat: four parts of the sound in each quarter of the beat, loudness, chords and bass notes, for this beat and the one before |
| How much each clue counts | three numbers chosen by hand | learned from real songs |
| Deciding | four running totals, the highest wins | keeps the odds of every bar length and every place in it, and updates them with each beat |
| How sure it is | how far the winner is ahead | the odds of what it chose |

## Where to look

- `new/metre.js` is the new part: `clues()` collects what a beat sounds like, `echo()` how much it is like the beat
  3 to 7 beats ago, and `Metre.add()` weighs it all up.
- `new/metre.weights.js` holds the learned numbers.
- `new/tempo.js`, `weigh()`: on the beat or between beats.
- `old/listener.js`, `count()`: all of the old way of finding the 1.
- `fft.js` and `styles.js` are the same in both.

## How well it does

On 18 real songs that it wasn't trained on, compared with madmom, a published beat tracker that can be wrong too.
1 would be full agreement:

| | old | new |
| --- | --- | --- |
| the 1 of each bar | 0.22 | 0.47 |
| beats that fall on a beat | 0.67 | 0.70 |

These 18 were measured before the final training, which used them as well. The usual mistake is taking beat 3 for the 1.
Made-up songs are much easier than real ones, so `compare.js` flatters the new detector.
