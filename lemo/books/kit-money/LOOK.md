# Slot B kit — The Psychology of Money · Lemo-Opuscar `risograph`

Reuse unchanged for every episode (copy `index.html` + `fonts/` into `lemo/books/money-NN/`, write a new `film.js` + `mix.py`).

## Page
- 1080×1920 portrait, 30 fps render. `index.html` = riso print shader (adapted from the style's demo, MIT) + drawing rig + overlay + page contract; it loads `film.js`.
- `film.js` defines `window.FILM = { dur, ep, total: 20, subs: [[t, text]], shots: [{t0, t1, draw(t, lt), off?, gate?(t), sweep?(t), drift?(t)}], kicks: [t], ev: [{t, type}], follow: t }`.

## Inks & paper (never more than these three)
- Paper `#F4EEE2`. Plates: R = Blue `#0078BF` (screen 15°), G = Yellow `#FFE800` (0°), B = Fluorescent Pink `#FF48B0` (75°). Halftone period 7 px.
- Recipes (`P.*`, densities [blue, yellow, pink]): blue, pink, yellow solids; violet = blue+pink; green = blue+yellow; red = yellow+pink; tints blueT .22 / blueM .45 / pinkT / pinkM / yelT .40; skin = Yellow 26 % only (never pink or blue dots on skin).
- Each area: at most two plates, at most one as a tint. Full overprint (all three) only for the reel's payoff.
- Meaning of the plates in this series: **Blue = the older / careful world (savings, safety)**, **Pink = you / the new, risk-taking world**, **Yellow = the book's idea (insight, money itself)**. Yellow usually rolls in (roller sweep + machine "ka-chunk") when the book's idea is named.

## Type
- Jost (OFL, variable 100–900): titles 800–900 as a riso double-hit (`title()`: Blue + Pink, 8 px offset); captions 600–700. (No Bricolage in repo; Jost Black stands in.)
- Header strip (paper knockout, y 66–126): `ONE PAGE · PSYCHOLOGY OF MONEY · EP NN/20`, Blue, Jost 700 30 px, track 3.
- Under it: `NOT FINANCIAL ADVICE` pill, Pink, Jost 600 22 px — on every reel.
- Subtitles: paper knockout strip, Blue Jost 600 46 px, ≤ 2 lines of ≤ 900 px, bottom at y 1700.
- Follow pill: Pink solid, paper text "Follow @onepagebytes", centred y 1532, from the start of part 6.
- Art zone: y 200–1480. Keep faces and key words out of y > 1480.

## Motifs
- `person(x, y, s, clothesRecipe, {hair, glasses, moustache, smile, mouth, arm, armR, flip, bob})` — flat geometric figure, paper halo via `layer()`. Elders: Blue clothes, moustache/glasses; "you": Pink clothes.
- `coin()` Yellow disc with green rim; `note()` Blue-tint banknote (no real currency design); `bubble()` paper speech bubble with ink edge; `stamp()` solid ink label with knockout letters.
- No real book cover, no logos, no real banknote art.

## Motion & camera
- Characters on twos (`twos(t)`), camera on ones. Registration: fixed per-shot offsets (±3 px), kicks (`FILM.kicks`) on accents, a drift in the one held moment.
- Transitions: hard cuts on phrase starts, roller sweeps for plate arrivals, overprint growth. Never dissolves.

## Sound
- Lo-fi, dry, handmade: Rhodes-ish electric piano chords + soft upright-style bass + shaker/rim, ~84 BPM, layered like plates (one instrument per plate). Machine foley: paper feed "shhk" + drum "ka-chunk" on plate arrivals and stamps. Music ducked under voice; −14 LUFS at mux.
