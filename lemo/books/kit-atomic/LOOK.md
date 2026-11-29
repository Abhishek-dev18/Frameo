# One Page · slot A — Atomic Habits — series look (keep identical every episode)

Lemo-Opuscar **sketchnote** style (styles/sketchnote/STYLE.md is fixed). Engine: copy this kit's `index.html`,
`glyphs.json` and `fonts/` into `lemo/books/atomic-NN/`; write the episode in `film.js` (defines `HEADER`, `DUR`, `CUE`,
`CAM`, `SUBS`, `buildPage()`), and `mix.py`. Reference episode: `lemo/books/atomic-01/`. Reuse technique, never shots.

## Colour
- Paper `#FBFAF6` with dot grid (26 px), ink `#1E1E22`, notes `#5B5852`, grey marker in three strengths.
- ONE yellow (marker rgba(255,205,40,.8), dark `#F5AA00` for sparks and the closing loop): the single thing that
  matters in the episode (the habit / the 1% thread), plus the title ribbon and fat arrows. Nothing else is yellow.
- Cover accent `#F5AA00`, accent ink `#1E1E22`.

## Type
- Kalam Bold (`KB`) titles/keywords 38–70 px, Patrick Hand (`PH`) notes 24–32 px. Glyph skeletons in glyphs.json cover
  ASCII + · × ’ → ≈ only: write "-" not en dashes; no other symbols on the page.
- Header (screen space): `ONE PAGE · ATOMIC HABITS · EP NN/20`, PH 34 px, notes grey, tracking 3 px, y 104, on a
  paper fade band (0–170 px).
- Subtitle: one English line per phrase on a paper slip with grey washi tape, PH 42 px (shrinks to fit, min 30),
  slip bottom at y 1712. Last part: "Follow @onepagebytes" ink-outlined pill at y 1556–1604.

## Layout (world = page, 1080 wide)
- Title ribbon (book name) at y ≈ 200 + author note; blocks stacked down the page between y 160 and 1530, dot-grid
  air between them. Final shot: pull back to z 1.0 centred (540, 940) so the whole page reads as a poster.
- Blocks are framed at z 1.25–2.3; subjects above y 1550 on screen.

## Grammar
- Opening: a desi everyday icon drawn in close-up (ride the pen); whip up to the title ribbon when the book is named.
- Middle: a hand-drawn chart or sum, one yellow thread through it; pan between blocks, never cut.
- Action block: a box with a checkbox; the yellow tick lands on "aaj hi". Ending: pull-back poster + dark-yellow loop
  around the key number, the comment question written in the action box.

## Voice & sound
- Sarvam shubh_enhi_ads, bulbul:v4-flash, pace 0.95 (repo default), tighten.py defaults, voice offset 0.5 s.
- Pen foley from window.EV (scratch for pen/write, softer "fsh" for marker), synthesized marimba / kalimba /
  glockenspiel motif per block, vibraphone closing chord; no drums, no pads; music ducked under the voice.
