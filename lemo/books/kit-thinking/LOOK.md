# One Page · Thinking, Fast and Slow — chalkboard kit (slot D)

Lemo-Opuscar `chalkboard` style (STYLE.md fixed), adapted to 1080×1920 portrait. Every slot D episode copies
`index.html`, `js/` and `fonts/` from here unchanged and writes only `film.js` (+ `mix.py`) in its project folder.

## Engine
- `js/chalk.js`, `js/hand.js`, `js/r2d.js`, `js/hz.js`: the style demo's chalk engine (MIT, copied as is).
- `js/app.js`: our portrait compositor. Canvas 2D only (no WebGL post; a 2D vignette). Reads `../film.js` `build(W,H)` →
  `{ S, DUR, camAt, wipe, SUBS, EV, TX, HEADER, FOLLOW0 }`. Strokes with `layer: 'W'` are the wipeable ones (the
  "what people think" block); everything else `'B'`.
- Fonts: EMS Readability (single-line, OFL; from the `hersheytext` npm package, svg_fonts/) for all chalk English;
  EMS Felix/Allure/Elfin kept as alternates (Felix tested: too cursive to read at reel size). Jost (OFL) for header,
  subtitles and follow pill.

## Room and board (world units)
- One long board, slate x 0…3300, y 0…1420, colour #0f1c15 with slow mottling; wooden frame 46 thick; tray under it with
  two white sticks, a yellow stub and a felt duster; warm white wall #ece4d4, green dado #3f6b55 from y 2050; a wall clock
  at 2:23 (slot D's daily time) above the board at (2250, -330).
- Three portrait sections: A x 70…1030 (cx 550), B x 1170…2130 (cx 1650), C x 2270…3230 (cx 2750). Camera s=1, cy 760
  for sections; eased lateral pans (0.7 s) between them on part changes; last part pulls back to the whole wall
  (cx 1650, cy 900, s 0.3) = the classroom shot.
- Text left margin: section x0 + 60. Sizes (cap height): big 88–100, keywords 52–64, labels 42–48. Keep each line
  inside its section (EMS Readability ≈ 0.69 × cap per character).

## Colour
- White chalk for everything; ONE accent chalk `yellow` (≈ #F2D46A, slot D accent) only for System 1 / the fast brain
  (or the one thing an episode tracks). No other colours.

## Lesson shape (every episode)
- Write what people think (layer 'W', section C usually) → one wipe pass (`wipe` {t0,t1,w,path}) → write what's true in
  the same place. One wipe per film.

## Overlays
- Header plate top (y 58–116): `ONE PAGE · THINKING, FAST AND SLOW · EP NN/30`.
- Follow pill (yellow, ink #1F3A2E) at y 134–182 from the start of part 6 (`FOLLOW0`).
- English subtitle plate, bottom edge y 1712, Jost 42, wraps at 940 px.

## Sound
- Voice on top; chalk grit synthesised per `chalk` event (yellow chalk duller), felt swell for the wipe, very low room
  tone; sparse plucked nylon + marimba + pizzicato bass, ducked ~17 dB under the voice, a plucked chord at the end.
  (Wikimedia chalk recordings are not reachable from the cloud sandbox; foley is synthesised in mix.py.)
