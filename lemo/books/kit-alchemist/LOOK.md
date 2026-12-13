# The Alchemist slot kit — watercolor look (One Page · slot E, queue book 2)

Lemo-Opuscar `watercolor` grammar (STYLE.md is fixed), portrait 1080×1920, one Canvas2D page. Stroke engine adapted from the style demo's engine.js (MIT): `mk/drawS/drawList/clump/edgeOf/withSeed`.
Copy `index.html` + `fonts/` into each episode folder unchanged; write only `film.js` (`window.FILM = {dur, ep, total, book, subs, follow, ev, init(), draw(c,t)}`) and `mix.py`.

- **Paper**: warm cotton `#f1e9da`, generated deterministically in the rig (noise octaves, fibres, grain, vignette). Paper is the white; mist (`mist()`) erases back to paper.
- **Palette**: sky `#f3dcb4`, sand `#d9a75f`, dune `#b9773f`, sage `#8ea06a`, leaf `#5d7a4a`, slate `#7d97a8`; ink `#2b2520` / brown `#6b5443`. **Accent vermilion `#c8442a`** = the dream / treasure mark only (the X at the pyramids, rings round a dream, the dashed route, key words, ticks).
- **Recurring motifs**: Santiago = small painted figure in a rust tunic with a staff (`person()` in film.js); pyramids = two washes (lit sand face + dune shadow) with a brown edge; the vermilion X; hand notes with pen leader lines.
- **Type**: Cormorant Garamond 600 (titles, header, choice pills) and 500 italic (subtitles), Patrick Hand (hand-written notes, revealed left→right over a paper halo). All OFL, in fonts/.
- **Overlay (rig)**: header `ONE PAGE · THE ALCHEMIST · EP NN/10` serif caps at y≈118 with a vermilion brush underline; subtitle serif italic 58 px on the paper (halo, no box), ≤2 balanced lines, baseline ≤1705; `Follow @onepagebytes` painted vermilion pill under the header from the last part. Scenes live in y≈240–1600.
- **Motion**: painting-in stroke by stroke (structure first), brush-edge wavy wipes between shots (0.9 s), lateral dolly over one painted world for journeys, mist rising for forgetting. Every reel ends on two painted choice pills (the A-or-B question).
- **Sound** (`mix.py`): original gentle score (felt piano + kalimba arpeggio + soft pad, D major, ~70 BPM), paper brush rustles, pencil scratch, page flips, desert wind, soft thumps, glass clinks; voice on top, music ducked ~4 dB, soft reverb, 1 s fade.
