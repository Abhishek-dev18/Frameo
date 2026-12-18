# Debug Diaries daily — style picker (Lemo-Opuscar reference)

Purpose: stop every daily Debug Diaries "Series" reel looking the same. Every daily episode now picks its look from the
Lemo-Opuscar library (99 film styles, library commit 439b98a, https://lemomo-ai.github.io/lemo-opuscar/, repo github.com/lemomo-ai/lemo-opuscar)
**after** the topic and script exist, choosing the style whose own grammar tells *this* debugging story best.

Scope: **only the daily Series reel** (Mon/Tue/Thu/Fri). Crashes (Wed, Remotion), Rewind (Sat), Sunday Inside, Access
Granted, Roz Ka Bug, Dev Memes and One Page Bytes keep their own fixed looks.

Files:
- `STYLE-REF.md` (this file): how to choose, the shortlist with debugging-beat mappings, feasibility, the rotation log.
- `lemo-style-catalogue.md`: all 99 styles, extracted from each `styles/<slug>/STYLE.md` + `style.json` (look, uses,
  essence, "not X", palette, type, camera, native moves with "fits content like", sound, pitfalls). Use it to compare.
- The real spec is always `styles/<slug>/STYLE.md` in the library clone: read it **fully** before building. This file
  only selects; it never replaces the STYLE.md.

---

## 1. What the library is (summary of the site, AGENTS.md, DIRECTOR.md, TECHNIQUE.md, core/README.md, the skill)

- 99 styles in 15 stations: Edit & Documentary (8), Painting & Illustration (5), Sketch & Board (7), Traditional Crafts (7),
  Print & Printmaking (8), Graphic & Type (8), Line Diagrams (8), Cartoons (6), Games (4), Film & Tape (5),
  Screens & Interfaces (6), Light & Lines (5), 3D & Miniature (8), Instruments & Evidence (8), Data & Maps (6).
- Each style = `styles/<slug>/STYLE.md` (fixed invariants: essence + "what it is not", materials & rendering, colour logic,
  type & subtitles, motion quality, camera grammar, sound palette, native moves, pitfalls, variation space, engine)
  + `style.json` (name, category, uses, demo film) + `DEMO.md` / `demo/` (one demo film made in code).
- Rules from the library (keep them):
  - **STYLE.md is fixed; story, structure, shots and timings are ours.** Never bend the topic toward the demo.
  - **Treatment first, demo later**: write a short TREATMENT (3 candidate structures → the choice, logline, shot list,
    beat sheet, cue map, sound table) before opening DEMO.md/demo code; then use the demo only for technique.
  - **Not the demo again**: at least 4 of 6 differ from the demo (structure, opening, signature shot, camera path,
    score shape, ending).
  - **One native move at the peak** (the moment only this medium can do), hook in the first 3 s, an ending that echoes.
  - **Sound is half the film**: ambience + foley tied to actions + music in the style's own instruments; ≥ 2 near-
    silences before the turn; sound as transition (J/L-cut) at least twice; music ducked ~10 dB under voice.
  - **Rhythm**: cue map before animating; vary the pace; subtitles held ≥ max(1.8 s, line + 0.6 s); text held about
    letters ÷ 15 + 1.5 s.
  - **Camera**: ≥ 4 different moves, one signature shot, transitions made from the medium (no default fades/hard cuts),
    subject ≥ 1/3 of frame height at key moments.
  - Common failures: subject too small, colour on same colour, subtitles over the subject, a gag too fast, blank
    transition frames, effects that don't track the subject.
  - Deterministic pages: `window.DUR`, `window.render(t)`, `window.READY`, optional `window.EV` (sound events) and
    `window.TEXTS` (readcheck). Seeded randomness only (`core/lib.js` mulberry/hash). Canvas 2D for most 2D, three.js
    for 3D, WebGL2 for post passes. Grain in ffmpeg, not in the page.
  - Tools (`core/`): `render/still.mjs` (stills), `render/sheet.py` (contact sheet), `render/events.mjs` (DUR + EV →
    events.json), `render/video.mjs` (frames → mp4, `--size 1080x1920 --fps 30 --workers N`), `render/readcheck.mjs`,
    `render/srt.py`, `audio/sampler.py` (real instruments: VSCO2 CE, VCSL, FreePats, Karoryfer, Salamander),
    `audio/pluck.py`, `audio/sfx.py` (procedural foley), `tts/*` (we use Sarvam instead).
  - Copyright: references teach grammar only; no real logos, brands, characters (never draw Clawd). No "LemoLab" sign-off.
  - ✦ styles (Text Flash Cuts, Comic History Cartoon, Manga Panels) need an image generator → **not usable here**.

### Our environment (proven by Roz Ka Bug, Access Granted, Inside, One Page Bytes runs)
- Clone: `git clone --depth 1 https://github.com/lemomo-ai/lemo-opuscar /home/claude/ext/lemo-opuscar`; `npm install`;
  `python3 -m venv .venv && .venv/bin/pip install -q -r requirements.txt`; instruments when the score needs them:
  `sh tools/fetch.sh instruments vsco2ce` (and/or `vcsl`).
- Render with `PLAYWRIGHT_CHROME=/usr/bin/google-chrome`. 2 CPU cores, no GPU: prefer Canvas/SVG styles; three.js
  styles render but slowly (budget ~2× time, fewer post passes, no depth-of-field at 2×).
- `mux.sh` needs ffmpeg 7 (machine has 6) → mux ourselves:
  `ffmpeg -i out/video.mp4 -i mix.wav -map 0:v:0 -map 1:a:0 -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart OUT.mp4`
- Vertical: pass `--size 1080x1920` to every render tool and lay the page out from innerWidth × innerHeight
  (many STYLE.md layouts assume 16:9: move subtitles to the bottom band y≈1560–1720, stack instead of side-by-side).
- Voice stays Sarvam Hinglish (scripts/audio/sarvam_tts.py, calm pace 0.95, tighten.py defaults); phrase times from
  tighten.py drive `window.EV` and the cue map. On-screen text in English / romanised Hinglish (most style fonts can't
  shape Devanagari; if a Devanagari line is needed, subset Noto Sans Devanagari).
- Working repo references for the engine in portrait: `lemo/rozkabug-01/` (stick rig), `lemo/iam-03/` + `lemo/iam-kit/`
  (isometric), `lemo/inside-ref/` (scale zoom), `lemo/books/kit-*/` (sketchnote, risograph, ink-wash, chalkboard,
  midcentury-toon). Technique only.

---

## 2. Styles owned by other series (do NOT use for the daily Series reel)
| Style | Owner |
|---|---|
| stick-explainer | Roz Ka Bug |
| isometric-picture-book | Access Granted |
| flat-space-explainer (Scale Zoom) | Sunday Inside |
| sketchnote, risograph, ink-wash, chalkboard, midcentury-toon | One Page Bytes slots A–E |
| Remotion house look (cine/glass/depth), HyperFrames house look (dark cards, mint/coral) | Crashes / the old daily look |

Not usable: text-flash-cuts, comic-history, manga-panels (✦ image generator); styles that must be cut from **real
licensed footage or scans** (caption-news, newsreel, countdown, city-symphony, visual-investigation, kino-montage,
telestrator, news-package, tilt-shift, microscope, lidar-survey, satellite-briefing, thermal-camera, archive-lighttable,
white-model, map-explainer) unless we genuinely have licence-clean material; low-fit painterly/craft styles (crayon-book,
watercolor, impasto, urban-sketch, colored-pencil, shadow-puppet, ukiyoe, papercut-red, paper-lantern, gilded-
illumination, stained-glass) are allowed only when the story is a fable-like "once upon a bug" and nothing
below fits better.

---

## 3. How to choose (do this every daily run, after topic + script, before any build)

1. **Name the story's shape.** Look at the 6 voice parts and ask what carries the debugging: logs? a number? rows of
   data? a request travelling? a timeline of evidence? many actors at once? a system's insides? a hidden byte? an
   environment mismatch? a dramatic night outage? a UI on screen?
2. **Find the shape in the matrix (§4)** → 2–3 candidate styles.
3. **Score each candidate 0–3** on: (a) the style's native move can *be* the clue or root-cause moment (weight ×2);
   (b) the debugging beats (impact → investigate → clue → root cause → fix → lesson) map onto its camera grammar;
   (c) on-screen code/config/log can live in it legibly; (d) feasible in the time budget (Canvas/SVG 3, light shader 2,
   three.js 1); (e) fresh: not used in the last 4 daily episodes (rotation log, §6) and not the same *station* as the
   previous episode.
4. Pick the highest. Ties → the one whose palette contrasts most with the previous episode.
5. Write one line in the reply: `Style: <name> (<slug>) — because <native move> = <the clue/fix>`.
6. Read the chosen `styles/<slug>/STYLE.md` fully, write `TREATMENT.md` in the project folder, then build.

Channel identity that survives every style (keep it small and in the style's own type and colours): a top tag
"DEBUG DIARIES · #NNN"; a 5-step progress element (IMPACT · INVESTIGATE · CLUE · ROOT CAUSE · FIX) drawn *in the
medium* (stamps in a dossier, cells in a sheet, pads on a PCB, chalk ticks, a status line in a terminal…); failure =
the style's warning colour, fix = the style's "good" colour; last card "Follow @debugdiaries.io".

---

## 4. Matrix: debugging story shape → best styles

| Story shape (what carries the bug) | Typical topics | 1st choice | Also strong |
|---|---|---|---|
| Logs, shell, stack traces, prod at 3 AM | crash loops, OOM kills, cron, deploy gone wrong, "works locally" | **ascii-crt** | scratch-film, one-bit-dither |
| Mystery / whodunit, wrong suspects, evidence | heisenbugs, flaky tests, blame-the-DB-but-it-was-DNS, incident post-mortems | **halftone-dossier** | silent-film, spy-titles |
| Numbers, precision, overflow, time, waves | float money, int overflow, leap second/day, clock skew, backoff curves, rate limits | **oscilloscope-math** | spreadsheet, art-deco (dials/clocks), pen-plotter |
| Rows of data, reports, CSV, totals off | duplicate rows, off-by-one in reports, timezone dates, rounding, Excel gene names | **spreadsheet** | dataviz, data-physical |
| A request travelling a path; signals; routing | DNS, BGP, load balancer, retries/timeouts, cascading failure, CDN | **circuit-board** | transit-map, flow-field |
| Many services and the calls between them | microservices, dependency graph, tracing, one service takes down five | **transit-map** | circuit-board, iso-infographic |
| Pipeline / stages / middleware order | CI/CD, queue workers, ETL, middleware ordering, event loop phases | **assembly-line-diagram** | precise-mechanism, instruction-manual |
| A system's insides, architecture | cache layers, replicas, sharding, thread pools, connection pools | **iso-infographic** | blueprint, hardcore-info |
| Config / spec / design flaw | config flag, schema, wrong unit, feature flag, YAML indentation | **blueprint** | instruction-manual, swiss-motion |
| Mechanism with forces and timing | lock contention, GC pauses, backpressure, cache stampede | **precise-mechanism** | assembly-line-diagram, oscilloscope-math |
| Many actors at once, crowds, races | race conditions, thundering herd, deadlock, queues, retries storm, hot partition | **pip-simulation** | pictogram-motion, game-show |
| Hidden bytes, encoding, payload contents | UTF-8 mojibake, BOM, zero-width space, JSON big ints, base64, headers | **security-xray** | one-bit-dither, ascii-crt |
| Monitoring, latency, "nothing visible until…" | latency spikes, p99, observability, memory leak found by a profiler | **dark-documentary** (radar sweep) | dataviz, oscilloscope-math |
| Performance regression, before/after charts | slow query, N+1, bundle size, cold starts | **dataviz** | data-physical, bauhaus-shapes |
| Environment mismatch, staging ≠ prod, "works on my machine" | env vars, versions, locale, OS differences | **scifi-toon** (parallel worlds) | double-exposure, pixel-rpg (era shift) |
| State / save / turn order, game-like logic | state machines, cache invalidation, session state, idempotency | **pixel-rpg** | hd-2d, microgame |
| Chain reaction, Rube Goldberg cascade | one change → cascade, retry amplification, cascading timeouts | **silent-film** (chain in one take) | neon-tubes (crack and drain), rubber-hose |
| Dramatic outage at night, everything goes dark | region down, power event, mass logout | **neon-tubes** | scratch-film, woodcut |
| A UI bug the user sees | double submit, layout shift, stale UI, wrong currency shown | **living-screencast** | desktop-flythrough, dark-keynote |
| Product/feature launch bug, keynote-y story | feature flag rollout, A/B bug, release gone wrong | **dark-keynote** | glass-product, swiss-motion |
| A worked problem / algorithm on paper | off-by-one, binary search bug, Big-O blow-up, regex backtracking | **marker-paper** | whiteboard, bauhaus-shapes |
| Rules, do/don't, safe procedure | migrations, rollbacks, runbooks, "never run this in prod" | **instruction-manual** | pictogram-motion, swiss-motion |
| Quick list ("5 bugs every dev ships") | listicles, interview-style traps | **microgame** | game-show, pictogram-motion |
| Hardware / device bug | firmware, sensors, battery, thermal throttling | **hardcore-info** | teardown, blueprint |
| Security incident (conceptual only) | leaked key, supply chain, misconfigured bucket | **spy-titles** | halftone-dossier (redaction), security-xray |
| Modularity, dependency hell, refactor | left-pad, breaking semver, monolith split | **brick-toy** | lowpoly-island |

---

## 5. Shortlist cards (how each style tells a debugging story)

Each card: look in one line · native moves → debugging beats · palette/type cues · engine & cost · watch out.
Always confirm against the full STYLE.md.

**ascii-crt — CRT ASCII Terminal** (Film & Tape · Canvas+WebGL · cost 2)
Everything is a real character on a monospace grid lit by green/amber phosphor. Moves: *typing rhythm = editing rhythm*
(logs scroll as the investigation), *font size = camera* (zoom by changing glyph size onto the one bad line),
*the picture is made of words* (draw the server/graph in characters), *a single colour change* (the root-cause line
turns from phosphor to warning colour), *the log file* as structure. Beats: impact = alarms flood; investigate = grep;
clue = one line; fix = patched config typed; lesson = a status line. Watch out: readable glyph size in portrait (≥ 28 px
cells), one colour change only.

**halftone-dossier — Halftone Dossier** (Print · Canvas · cost 3)
Retro case file: cream archive paper, halftone dots in few flat inks, huge misregistered headlines, rubber stamps.
Moves: *the accusation frame* (impact), *numbered exhibits* (logs, graphs as Exhibits A–C), *evidence board* with string
(investigation), *the mugshot* (the suspect component), *the stamp* ("NOT GUILTY" on the wrong suspect, "ROOT CAUSE" on
the real one), *redaction* (secrets, security topics), *dot density = emotion*. Best for whodunit framing.

**oscilloscope-math — Oscilloscope Math** (Light & Lines · SVG · cost 3)
Thin glowing green beam on near-black, graticule, monospace readouts, TeX formulas, every number computed from the same
values that draw the curve. Moves: *live readouts* (the counter ticking to overflow), *knob zoom* (zoom into
0.30000000000000004), *cursor measurement* (measure the skew/latency), *text into geometry*, *epicycle chain*.
Use for precision, time, curves (exponential backoff vs jitter).

**spreadsheet — Spreadsheet Film** (Screens · Canvas · cost 3)
The whole film in one spreadsheet window: cells are pixels, conditional formatting paints pictures, the formula bar
speaks. Moves: *pull out from a formula cell* (hook on the bad formula), *conditional format sweep* (the wrong rows light
up), *hidden columns* (the hidden cause: timezone, trailing space), *reference boxes as pointers*, *`####` gag*,
*a count drawn as cells*. Use for data/report/date/rounding bugs.

**circuit-board — Circuit Board** (Light & Lines · Canvas · cost 3)
The system as a PCB from above: copper traces under green solder mask, pads = services, silkscreen labels, flow = current.
Moves: *pulse-path explainer* (a request pulse travelling), *flow becomes current*, *detail callout*, *nested boards*
(zoom into one service's board), *timestamp tags*, *matched step-down*. Failure = a burnt trace/pad; fix = a re-routed
trace. Use for routing, retries, timeouts, cascades.

**transit-map — Transit Map** (Data & Maps · Canvas+WebGL · cost 2)
Metro schematic on a printed sheet: lines at 8 directions, stops, interchange capsules, drawn by glowing pen tips.
Moves: *the pen tip* (trace a request), *the interchange that falls* (a shared dependency fails), *you are here*,
*time lines*, *levels of detail*, *the odometer*. Services = stations, calls = lines. Use for microservice call graphs.

**assembly-line-diagram — Assembly-Line Diagram** (Line Diagrams · SVG · cost 3)
A process as a factory cut open in elevation: rooms on floors, each a station with a machine and a numbered plaque.
Moves: *station starts*, *gatekeeper* (validation/middleware), *warehouse and clock* (queue + latency), *porthole alarm*
(the failing stage), *follow the colour* (one request), *light the whole line* (fixed). Use for pipelines, queues,
middleware order, CI/CD.

**iso-infographic — Isometric Infographic** (Line Diagrams · Canvas · cost 3)
Isometric diorama of flat three-tone blocks, thin ink labels, Isotype numbers; things open to show insides.
Moves: *cutaway* (open the server to see the pool), *Isotype number* (count connections as icons), *focus + context*,
*frame within frame*, *scale reveal*, *tracked subject*, *strata cross-section* (cache → DB layers). Distinct from
Access Granted's isometric *people* scene: no people, system dioramas; keep palette away from the neon green/orange.

**blueprint — Blueprint** (Line Diagrams · WebGL/shader · cost 2)
White technical line work on Prussian-blue cyanotype, drawn in drafting order, live annotations. Moves: *drafting order*
(the system as designed), *live annotations* (the wrong value), *Fig. numbers as transitions*, *projection as camera*,
*the title block as story* (version/date of the change). Use for config/design flaws.

**precise-mechanism — Color-Coded Mechanism** (Line Diagrams · SVG+shader · cost 2)
A mechanism on a pale ground, one flat colour per subsystem, the explained part in one accent; runs with true ratios.
Moves: *dye by system*, *section with hatching*, *explode by system / remove one layer*, *follow the force* (follow
backpressure), *true slow motion of one contact* (the race window), *parameter drag* (turn up the load). Use for locks,
GC, contention, timing.

**pip-simulation — Blob Simulation** (Data & Maps · Canvas+shader · cost 2)
Small flocked characters (make our own, never Lemo's Pips) run a real simulation on a paper lab board; rules in code,
outcome computed. Use for races, herds, queues, deadlock, retry storms: show the rule, run it, show the measured result,
then the fix rule and the new result. Watch out: the simulation must actually compute what the voice claims.

**security-xray — Security X-ray** (Instruments · shader+three.js · cost 1–2)
Seen through a baggage-screening console: dual-energy colours (organic orange, mixed green, metal blue, opaque black),
console UI. Moves: *the scan curtain* (scan a payload/request), *box, zoom, read* (inspect the suspicious byte),
*material filter* (filter by byte class: ASCII / multibyte / control), *rescan*, *measure against a rule*. Use for
encoding, hidden characters, payload inspection; draw the "bag" as a 2D packet if three.js is too slow.

**dark-documentary — Radar Sweep Documentary** (Instruments · Canvas+WebGL · cost 1–2)
Black until a scan passes; what it touches lights up then fades to echoes (contours, range rings, wireframe edges).
Use for observability: the sweep is a trace/profiler pass that finally reveals the spike. Keep scenes 2D-canvas where
possible.

**dataviz — Data Storytelling** (Data & Maps · Canvas · cost 3)
A chart drawn mark by mark on cream paper by a red–blue pencil with pinned handwritten notes. Moves: *one mark = one
fact*, *axes grow with the story* (latency axis must grow to fit the spike), *pinned annotations* (the deploy line),
*breaking the frame*, *encoding morph*, *the empty next cell*. Use for perf regressions with real or clearly
illustrative data.

**data-physical — Data Physicalization** (Data & Maps · Canvas · cost 3)
Statistics as countable objects stacked to scale, product-shot lighting. Use for size/cost stories (bundle size, memory,
bill shock). Moves: *the unit close-up*, *the paired climb*, *the feed*, *the last object*.

**scifi-toon — Sci-Fi Sitcom Toon** (Cartoons · cost 2)
Thick boiling outlines, flat colour, a mismatched duo, a portal, one palette per world. Moves: *parallel worlds*
(staging world vs prod world), *duo contrast* (dev vs SRE), *rule of three → machine-gun*, *dead-air reversal*,
*callback button*. Use for env mismatch / works-on-my-machine. Original characters only.

**pixel-rpg — 16-bit Pixel RPG** (Games · cost 3)
320×180 pixels upscaled, indexed palette, typing text boxes, menus, save files, chip music. Moves: *save files as memory*
(state/cache), *game UI as narration*, *encounter swirl* (the bug appears), *level up* (the fix), *palette collapse*
(crash), *era shift*. Use for state, sessions, idempotency, turn-order races. Portrait: stack the game screen + a big
dialogue box.

**silent-film — 1920s Silent Film** (Film & Tape · Canvas+WebGL · cost 2)
Engraved-illustration silent film between velvet curtains, intertitles, cinema pianist. Moves: *the chain in one take*
(cascade), *the near-miss*, *the intertitle twist* (root cause card), *undercranked chaos*, *iris on the look*. Voice
still Hinglish (the style is voiceless: say so in the treatment; keep intertitles as the on-screen text).

**neon-tubes — Neon Tubes** (Light & Lines · Canvas+shader · cost 2)
Real neon signs on a rainy night street, flicker strikes, puddle reflections. Moves: *strike in sequence* (services coming
up), *crack and drain* (outage), *alternate circuits* (failover), *chaser*, *one sign left* (the single surviving region).
Use for big dramatic outages.

**scratch-film — Scratch Film** (Film & Tape · Canvas · cost 3)
Scratched through black emulsion, tinted dye, boiling hand-drawn lines. Moves: *scratch-in*, *hatching is light*, *one mark
to a whole place*, *lights on, one by one*. Use for "things that happen in the dark": 3 AM pager stories.

**woodcut — Woodcut Print** (Print · Canvas+WebGL · cost 2)
Black block, light only where carved, one burning colour. Moves: *carving = time*, *the one colour plate spreads*. Use for
grim, high-stakes incidents (Therac-25-like, safety bugs) told soberly.

**living-screencast — Mascot Screencast** (Screens · SVG · cost 3)
A realistic UI recording with a low-res mascot (our own) acting out what the software does. Moves: *spotlight freeze*
(freeze on the double click), *cursor and mascot as characters*, *time-lapse with a tag*, *the film changes state*. Use for
UI/frontend bugs. Draw generic UIs, never a real product's UI.

**desktop-flythrough — Tabletop App Flythrough** (Screens · Canvas+three.js · cost 1–2)
App screens as printed cards on a sunlit desk, voxel couriers carry the work, one unbroken camera. Moves: *messenger*,
*data run*, *drawer*, *UI rises*. Use for multi-app flows (OAuth redirect, webhook, payment callback).

**dark-keynote — Dark Tech Keynote** (Screens · Canvas · cost 3)
Near-black gradient, hairline grid, one accent, snap-grid UI, one giant number. Moves: *number from glyph noise*,
*the snap grid*, *light reveal*, *freeze*. Use for release/feature-flag stories; close to the old house look, so use rarely.

**marker-paper — Marker on Paper** (Sketch · Canvas · cost 3)
White pad, black bullet-tip marker; blue = what we know, red = what we want. Moves: *the unknown in red*, *scribble it
out* (wrong hypothesis), *bars to scale*, *the peel* (next sheet), *the last red circle* (answer). Use for worked
algorithm bugs (off-by-one, regex, binary search).

**whiteboard — Whiteboard Explainer** (Sketch · cost 3)
Stroke-order handwriting on a glossy board, floating markers, magnets, eraser that rewinds. Moves: *the eraser rewinds*
(rollback!), *magnets* (movable components), *ghosts of the old lesson*, *the full-board view*. Use for concept-heavy
bugs and rollbacks.

**instruction-manual — Instruction Manual Art** (Line Diagrams · cost 3)
Printed assembly manual: true isometric line art, faceless people, step numbers, do/don't boxes. Moves: *arrow-driven
assembly*, *new part yellow*, *magnifier circle*, *do / don't box*. Use for procedures: migrations, safe rollouts.

**pictogram-motion — Pictogram Motion** (Graphic · Canvas · cost 3)
Beat-locked square-grid core graphic + geometric pictograms. Moves: *one card = one item*, *chapter = colour*, *count-up
slam*, *icon wall*. Use for compact rule-based or list stories.

**swiss-motion — Swiss Motion Graphics** (Graphic · Canvas · cost 3)
Modular grid, one typeface, one signal colour, press-exact motion. Moves: *the grid means something*, *the exception*
(the one cell that breaks the grid = the bug), *knife cut*, *re-flow* (the fix). Use for clean, minimal config stories.

**bauhaus-shapes — Bauhaus Shapes** (Graphic · Canvas · cost 3)
Circles, squares, triangles as quantities drawn to scale on matte paper. Use for capacity/cost/proportion bugs.

**spy-titles — 60s Spy Title Sequence** (Graphic · cost 3)
Cut-paper four-ink title sequence, silhouettes, brass stabs as cuts. Use for security incidents (conceptual): the
"intruder" silhouette, type as the set, the leaked key as the object of the chase.

**art-deco — Art Deco** (Graphic · Canvas · cost 3)
Black lacquer, gold line, centre axis, bulbs switching on one by one. Moves: *dials carry the plot* (clocks, counters),
*counted light*, *the architectural cutaway*. Use for time/clock bugs with a dramatic tone.

**microgame — Microgame Frenzy** / **game-show — Rhythm Game Show** (Games · cost 2–3)
Rapid microgames in different looks / a rhythm-game variety show with judgement words. Use for list episodes
("3 bugs every junior ships") and quiz-like reels.

**hardcore-info — Line-Art Cutaway**, **teardown — Exploded Teardown** (Line Diagrams · shader / three.js · cost 1–2)
Hardware and device internals. Use only for hardware/firmware bugs.

**brick-toy — Brick Toy**, **lowpoly-island — Low-poly Isometric Island** (3D · three.js · cost 1)
Modularity / growth stories. Heavy to render here: only with time to spare.

**one-bit-dither — 1-bit Dither** (Screens · Canvas+shader · cost 2)
Two inks, dot patterns fixed to surfaces, printed things print line by line. Moves: *print it line by line*, *change of
dot*, *inversion strike*. Use for encoding/printing/signal chain bugs.

**flow-field — Flow-field Wind Lines** (Light & Lines · WebGL · cost 1–2)
Streamlines on warm paper computed from a field. Use for traffic flows crossing a threshold (load shedding, autoscaling).

---

## 5b. Script structure (v2, approved 2 Dec 2026 after studying Few Shot Studio and Fireship)
Pattern of the creators winning this niche: a "you" moment as the hook, ONE thing followed on its journey through the
system (the system is explained by riding along, not as a list of parts), a wrong guess that gets killed, a surprising
twist, and an opinion/takeaway that pays off the hook. Test length 75–90 s (Few Shot runs 2–2.5 min; compare Insights).
1. "YOU" HOOK 0–3 s: what *you* would have seen, in second person, specific and visual, ending in a question.
   e.g. "Tumne GitHub pe push kiya, sab green… par Pages site update hi nahi hui, poore ek din. Kaise?"
2. STAKES + ONE SURPRISING FACT (~3–12 s): how big it was, one sourced number, the famous name.
3. FOLLOW ONE THING (~12–35 s): a single write / request / ID / file travelling through the 2–3 parts the bug touches;
   name each part as the thing passes it, in everyday words.
4. THE BREAK + THE WRONG GUESS (~35–50 s): the moment it goes wrong on that journey; what everyone assumed; why not.
5. REAL CAUSE + TWIST + FIX (~50–70 s): the why (closes the hook's question), one surprising detail, the fix on screen.
6. TAKEAWAY (~70–85 s): one opinionated line that pays off the hook, then a short "Follow करो Debug Diaries".
A new visual beat at least every 5–8 s. Calm voice; cut words, never speed up.
Sources: fewshot.studio (format + numbers), Fireship CrowdStrike Code Reports (transcripts on rosetta.to),
quso.ai Shorts retention research, Shortzly storytelling structures.

## 6. Rotation log (append one row per daily episode; newest last)

| Ep | Date | Topic | Story shape | Style (slug) | Why |
|---|---|---|---|---|---|
| 020–032 | Nov 2026 | various | — | HyperFrames house look | old fixed look (reason for this file) |
| 034 | 2 Dec 2026 | GitHub 43 s partition → 24 h degraded (Oct 2018) | data travelling between regions, a cut link, split copies | Circuit Board (circuit-board) | traces = replication/links, the cut trace = the one red fault, stranded pulses = unreplicated writes |
| 035 | 2 Dec 2026 | Atlassian Apr 2022: script fed site IDs instead of app IDs, 883 sites deleted | a wrong value in a list of rows | Spreadsheet Film (spreadsheet) | the list IS a sheet; hidden ID TYPE column = root cause; #REF! = deleted site + the support-URL twist; first v2 script |
| 036 | 3 Dec 2026 | AWS us-east-1 Oct 2025: DNS Enactor race left DynamoDB's address empty (NOT MADE: Sarvam out of credits; script + treatment only) | whodunit: wrong suspect (DB) + two workers whose timing crossed | Halftone Dossier (halftone-dossier) | stamp = NOT GUILTY on the database / ROOT CAUSE on the stale plan; evidence board = race timeline; Print station after Light & Lines + Screens |
| 037 | 4 Dec 2026 | Reddit Pi-Day outage (14 Mar 2023, 314 min): k8s 1.24 removed the `master` node label; Calico route reflectors selected by it vanished, routes dropped | one click travelling routes between machines + a renamed config label | Transit Map (transit-map) | machines = stations, route reflectors = the falling interchange, route tables drain red when the label stops matching, green pen tips redraw on restore; counter = date/314 min/traffic ramp; top-view 2D camera (no tilt pass, time budget) |
| 038 | 7 Dec 2026 | Google Cloud 12 Jun 2025: Service Control null pointer on a blank-field quota policy replicated globally via Spanner; restart herd (no backoff) | one request through departments + a bad part copied to every station | Assembly-Line Diagram (assembly-line-diagram) | gatekeeper = Service Control checking each request; copier pipes the blank sheet to every region and the lamps flip red station by station; light-the-line in teal at the end; Line Diagrams station after Data & Maps |
| 039 | 8 Dec 2026 | Zoom 16 Apr 2025: GoDaddy Registry put a server hold on zoom.us after a registrar (MarkMonitor) miscommunication; NXDOMAIN worldwide ~2 h while Zoom's servers were fine | one DNS question travelling laptop → resolver → .us registry → Zoom and dying at one stop | Circuit Board (circuit-board) | pulse-path = the lookup riding the board; the one red fault = the registry hold; status-page LED dies with the domain (twist); amber call returns at the fix; FAMOUS tier (week's trending items were still-developing security cases or already covered); Light & Lines after #038's Line Diagrams |
| 041 | 10 Dec 2026 | Slack 4 Jan 2021: AWS Transit Gateway didn't scale for the post-holiday surge → packet loss; web servers' threads waited, CPU looked low → autoscaler scaled DOWN; 1,200 new servers stuck on provision-service's Linux open-files limit; AWS raised TGW capacity by hand, normal 10:40 AM PST | many messages queueing at one narrow hub + a rule misreading a number | Blob Simulation (pip-simulation) | Pips = messages; the queue at the hub gate is a real seeded run; per-server CPU computed from working vs waiting threads; autoscaler verdict removes servers on that number (twist); mint morning wave = hub widened; FAMOUS tier (week's outages had no stated cause yet or were covered companies); Data & Maps after #039 Light & Lines; Canvas 2D pinhole camera instead of three.js (time budget) |
| 042 | 11 Dec 2026 | Roblox 28–31 Oct 2021 (73 h, Halloween weekend): Consul's new streaming feature contended on one Go channel under heavy load + BoltDB rewrote a ~7.8 MB freelist on every ≤16 kB append; hardware blamed first (128-core machines made it worse); telemetry depended on Consul; streaming off, BoltDB compacted, players back in 10 % steps | whodunit with a wrong suspect + two real culprits + a blindfolded detective | Halftone Dossier (halftone-dossier) | accusation frame + giant halftone 73; Exhibit A follows one join request phone → Consul (phone directory) → BoltDB (diary); mugshot of HARDWARE stamped NOT GUILTY; Exhibits B (one-lane funnel) + C (16 kB vs 7.8 MB to scale) stamped ROOT CAUSE; MONITORING runs on CONSUL → FLYING BLIND; CASE CLOSED in teal; FAMOUS tier (this week's Apple/Cloudflare/Amadeus outages had no stated cause); Print station after #041 Data & Maps |
| 043 | 14 Dec 2026 | NATS UK air traffic control, 28 Aug 2023: a French Bee plan (LAX → Orly) with two different waypoints both coded DVL (Devils Lake / Deauville); FPRSA-R couldn't build the UK segment and fail-safed; backup ran the same code and stopped too; 1,500+ flights cancelled, 700,000+ passengers; engineer ~1.5 h to site; plan removed, restart, supplier update | one flight plan riding a route + a pipeline; the bug is a station NAME printed twice | Transit Map (transit-map) | two stations with one name IS the root cause; pen tip rides the route; FPRSA capsule falls as the interchange; red search tip runs to the wrong DVL across the Atlantic; pipeline redrawn green; odometer = date / cancelled / passengers / 08:32 / 90 min; FAMOUS tier (week's Meta + Apple outages had no stated cause; Azure's still unconfirmed and Microsoft already covered); Data & Maps after #042 Print |
| 044 | 15 Dec 2026 | Steam Store Christmas 2015 (25 Dec, 11:50–13:20 PST): during a DoS (~2000 % traffic) a second caching config cached logged-in pages, ~34,000 users' pages served to others; not a DB breach; Store shut, configs reviewed, cache purged | one request at a cache that keys copies by address, not by who; state handed to the wrong player | 16-bit Pixel RPG (pixel-rpg) | the clerk's SAVED COPIES list = the cache; User B handed A's scroll = the clue (red palette swap); WHOSE page? not checked = root cause; config as a SHIELD = twist; mint dither purge + LEVEL UP rule = fix; FAMOUS tier (this week's Azure storage outage = Microsoft already covered, Kotak's cause unstated); Games station after #043 Data & Maps; portrait 180×320 framebuffer |
| 046 | 17 Dec 2026 | Rogers Canada 8 Jul 2022 (~26 h, 12M+ customers, 9-1-1 down): phase 6 of a 7-phase IP-core upgrade; config cleanup removed the distribution routers' ACL policy filter → 900,000+ routes instead of ~10,000 flooded core routers with no overload protection; staff comms on the same network (other carriers' SIMs), ~14 h to find cause; rollback + on-site restarts | one route riding hopper → filtered valve → core gear train → output dials; a safety layer removed | Color-Coded Mechanism (precise-mechanism) | explode / remove one layer = the filter plate lifting out (root cause); dye by system as the route travels; gauge in the red + chip pile jamming the gears = the flood; empty dashed governor slot = no overload limit; filter slides back in green + gears re-dye on restart = fix; FAMOUS tier (week's trending = Azure storage / Microsoft 365, Microsoft already covered); Line Diagrams after #044 Games; Canvas 2D flat cel instead of three.js (time budget) |
| 047 | 18 Dec 2026 | Intel Pentium FDIV bug (1994): radix-4 SRT divider's lookup table had 5 cells holding 0 where +2 belonged (Intel: table-loading script error); 4,195,835 / 3,145,727 wrong from the 4th decimal; Nicely ruled out his code / motherboard over months; Intel's own testing found it earlier; Intel claimed once in 27,000 years; Dec 1994 replace-for-all, $475 M charge | one division walking steps that each read a lookup TABLE; five bad cells | Spreadsheet Film (spreadsheet) | the table IS a sheet: conditional-format sweep paints the −2…+2 staircase, reference box from each step to the cell it reads, the 5 holes flash red then fill lime; `####` gag on $475,000,000; Screens station after Line Diagrams |
