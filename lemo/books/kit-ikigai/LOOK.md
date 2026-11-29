# Ikigai slot kit — ink-wash look (One Page · slot C)

Lemo-Opuscar `ink-wash` grammar (STYLE.md is fixed), portrait 1080×1920, single-file Canvas2D rig (`index.html`).
Copy `index.html` + `fonts/` into each episode folder unchanged; write only `film.js` (`window.FILM = {dur, draw(t, INK), overlay(t, INK), events()}`) and `mix.py`.

- **Paper**: procedural rice paper #F2ECDE (cloud mottling, fibres, pulp flecks, light vignette), built once in the rig.
- **Ink**: warm black rgb(24,20,18) in five tones (`INK.TONE` jiao .96 · nong .82 · zhong .60 · dan .34 · qing .16). Wet layer (`L.wet`) bleeds (blur 7 px @ .55 + 1.6 px @ .75); dry layer (`L.dry`) is bitten by paper tooth. Strokes: `mk(points, {w,tone,dry,wet,prof,seed})` built once with fixed seeds, drawn with `draw / drawSeq`; progress stepped on twos (12 fps). `wash()` for soft rounds (sun, heads), `mass()` for hills/robes, `blot()` for dots/leaves.
- **Red**: only #B02E22 — the seal (`seal()`, baiwen sun-over-path mark, stamped once near the end of every reel, small gong/wood thump) and the small square before each subtitle line. Never red type or washes.
- **Type**: Cormorant Garamond (OFL). Header `ONE PAGE · IKIGAI · EP NN/12` 600 34 px, tracked, y=118 with a hairline. Subtitles = inscriptions: italic 500 58 px, centred, baseline y≈1590 (max 2 lines, 880 px), vermilion square at the line start, wet→dry in 0.3 s. Titles on the painting via `title()` (queued, drawn after compositing). Follow pill (outline, vermilion dot) y≈1688 in the last part.
- **Layout**: drawings live in y 200–1450, 60–80 % empty paper. Recurring motif: **one circle = one idea** (open enso strokes, `circlePts`); every reel ends on one enso + the seal.
- **Motion**: things are painted in stroke order; stillness (and a literal sound silence) before a decisive dry flying-white stroke; shots change by fading the ink away, never a wipe.
- **Sound** (`mix.py`): Karplus-Strong guqin-like plucks in a D pentatonic mode on painted strokes, glassy harmonics, a breathy low drone per shot, brush-air noise, drips, a silence before the slash, wooden thump for the seal; voice on top, music ducked, 1 s fade.
