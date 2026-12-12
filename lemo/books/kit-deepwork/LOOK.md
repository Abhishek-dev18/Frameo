# Deep Work slot kit — pixel-rpg look (One Page · slot C, queue book 1)

Lemo-Opuscar `pixel-rpg` grammar (STYLE.md is fixed), portrait 1080×1920 = native **180×320** indexed framebuffer ×6 nearest neighbour.
Copy `index.html` into each episode folder unchanged; write only `film.js` (`window.FILM = {dur, ep, subs, follow, ev, port(t), draw(t,P), mosaic(t), lut(t)}`) and `mix.py`.
No font files: the type is the rig's original variable-width pixel font (cap 7), drawn in the framebuffer.

- **Palette**: ENDESGA-32 (free palette) + protected **FOCUS cyan** ramp (indices 32–35: #2ce8f5 / #0099db / #ffffff / #124e89). Cyan = focus/deep work, the one thread through every reel (the crystal, FOCUS bars, "GO DEEP"). Fades are LUT steps (`lut(t)` → `{fade|white|name:'faded'}`), never alpha. Gradients are 4×4 Bayer dither.
- **Hero**: 12×20 sprite, spiky umber hair (3 spikes), **amber headband with a tail** = silhouette mark, navy hoodie; poses `HERO`, `HERO_W1` (walk), `HERO_BACK`. 24×24 portrait in the dialog box with `n / smile / worry` (FILM.port).
- **Monsters**: distractions are pink **slimes** (`slime()`), mail = `MAIL` icon; episode bosses are drawn in film.js.
- **Overlay (rig)**: header window (8-bit black/white skin) `ONE PAGE · DEEP WORK · EP NN/14` at y 3–18; **dialog box = the subtitle** (16-bit blue skin, portrait left, types with the voice, ▼ when done) at y 228–278 native (≤1668 px); `Follow @onepagebytes` window slides in under the header in the last part. Scenes live in y 20–224.
- **Motion**: UI windows slide in 0.3 s ease-out integer px (`slide()`), sprites step at 8 fps, screen shake 3-2-1 px, cuts are a **mosaic cross** (1→12→1 over 0.6 s), integer-pixel camera tilts, KO blink for a beaten distraction, level-up / quest windows as narration. Every reel ends on a choice menu with the hand cursor (the A-or-B question).
- **Sound** (`mix.py`): original chiptune (pulse lead 12.5/25/50 %, 4-bit triangle bass, LFSR noise drums, echo taps ~180/270/370 ms), one 8-note motif varied per shot; synthesized foley (blips, pings, buzz, hits, KO, fanfare, crystal shimmer); voice on top, music ducked, 1 s fade.
