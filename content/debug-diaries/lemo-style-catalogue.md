# Lemo-Opuscar style catalogue (all 99 styles)

Extracted from github.com/lemomo-ai/lemo-opuscar `styles/<slug>/STYLE.md` + `style.json` (commit 439b98a, cloned 2 Dec 2026).
A comparison aid for STYLE-REF.md; the full STYLE.md in the library clone is always the spec. Look text is truncated.

### 01 Caption News · `caption-news` · Edit & Documentary
- Demo: *The Bee Ledger* (59.5 s) — America lost 1.3 million bee colonies, yet the count rose 6 %: a news short that works with the sound off.
- Uses: Social news, Report explainers, Data shorts
- Look: Social-video news that reads with the sound off. Real footage, photos and the source document are the ground; huge captions are the lead actor, slammed in a chunk at a time with one keyword on a yellow block. Hard cuts on a music grid, numbers that roll, a source tag that slides in whenever a figure appears, and the original document highlighted on screen before its number is believed. 16:9, built for a feed. Referen
- Essence: 
- Not **Data Storytelling** (charts are short inserts between footage, never the whole film, never a dashboard). Not a **TV news package** (no anchor, no lower-third ticker, no studio, no scrolling crawl). Not a keynote: no headers, no centred title-and-bullets, no page turns.
- Tech: ffmpeg, footage
- Pitfalls: Text that can't be read in its shot.; Two-line Chinese captions in 16:9; The voice running to the cut; Homophones in ASR; Words stronger than the source

### 02 1920s Newsreel · `newsreel` · Edit & Documentary
- Demo: *Knock-Knee Alert* (54.6 s) — 1926: the papers say the Charleston will ruin America's knees; at Ford's own picnic the kids dance it anyway.
- Uses: History stories, Fads & eras, Anniversaries
- Look: A sound newsreel of the late 1920s, cut from real archive material: a searchlight-and-globe ident with a brass fanfare, a newspaper that spins into the lens, a fast and cheerful announcer on an optical soundtrack, place-and-date cards, maps, magazine pages and documents, wipes, flips and irises, and a hot band that can stop dead for the punchline. References (grammar only): **Fox Movietone News** and **Universal News
- Essence: Archive in a projected gate / News objects / A voice talks over everything / Music is a band, and it edits
- Not `silent-film` (1920s Silent Film, in this library): that style is a drawn, inked comedy projected between velvet curtains, with intertitles instead of voices, a cinema pianist and no foley. Here nothing is drawn but the packaging; the footage and print are real; somebody always speaks; the sound
- Palette: #f3eee4 #d6cfc0 #d9d4ca #9e978a #efebe2
- Tech: footage
- Sound: **Announcer** (Kokoro): a bright, energetic male voice; a blend of two voices (e.g. `am_liam:0.6,bm_george:0.4`) gives a mid-Atlantic tinge; speed ≈ 1.15–1.2;
- Pitfalls: Catalogue descriptions matter: a picnic film can contain both old-time dances and the Ch; Archive transfers start and end with archive slates, "End of Recording" and white flashe; Newspaper pages hold unrelated, sometimes offensive stories next to yours: crop to the f; Per-frame auto-levels make footage pump; use one level set per clip.

### 03 Live Countdown Split-screen · `countdown` · Edit & Documentary
- Demo: *Counting Itself Down* (59.5 s) — The last minute of the Artemis II launch, uncut: one cell opens to nine, and they merge into one at ignition.
- Uses: Launches, Countdowns, Live events
- Look: An edit style, not a look. Real footage of one event with a known zero (a launch, a verdict, a final whistle, polls closing), shown in real time: screen time equals event time, a clock ticks every second, and the screen splits into more and more cells as the moment nears, every cell showing the same second. At zero the cells merge into one picture and the clock flips. References (grammar only): the real-time clock an
- Essence: 
- Not a montage (time jumps), not a security wall (the layout never moves), not a flashback structure (real time cannot go back), not a slide deck (cells that don't follow events, text filling the cells, centred titles with page turns).
- Palette: #06080A #0B0E11 #F2F5F7 #7C878D #FF5B1F #FF3B30 #0A0B0C
- Tech: Canvas, ffmpeg, footage
- Sound: Mix: music about 8–10 dB under the native sound and ducked under speech; the ignition (or the event's own climax sound) is the loudest moment; master −14 LUFS
- Pitfalls: Unsyncable footage; Measuring zero.; Audio and picture of one file can disagree; Slow-motion sources; Burned-in text

### 04 City Symphony · `city-symphony` · Edit & Documentary
- Demo: *One Day in New York* (52.0 s) — One day in New York in time-lapse: rivers of light, a grid on the sixteenths, 1899 beside today.
- Uses: City films, Music montages, Openers
- Look: A city film cut like a piece of minimalist music: time-lapse turns traffic, crowds and clouds into rivers of light, the cuts get denser with the score's subdivisions, one thing is slowed almost to a stop, and the film ends on a hard cut to black on a downbeat. No narrator. The music carries it. Grammar learned from the city-symphony tradition and the "Qatsi" films (Reggio / Fricke, scores in the Philip Glass manner).
- Essence: An edit style. / The score is the script. / Machines fast, people slow. / Few words, each one earned. / It is not
- Palette: #EDE8DF #B0AAA0 #D9772F #000000
- Tech: ffmpeg, footage
- Camera: Eighths → 2 beats → 1 beat; Triplets against eighths (3:2) → 1 beat → ½ beat; Sixteenths, full ensemble → grid cells light every 1–2 frames; cells re-cut every sixteenth; Arpeggios stop, one long chord → 3–4 s, one or two shots; Sixteenths + triplets + horns → ½ beat → 4 frames → 2 frames
- Sound: **Music only.** No narrator, no source sound (the footage soundtracks are other people's music), no sound effects. A narrator would turn watching into listeni
- Pitfalls: Watermarks and slates hidden in CC footage; Hidden cuts inside sources.; Too much blending; Grey-world balance kills night; Tracking needs a fixed camera.

### 05 Visual Investigation · `visual-investigation` · Edit & Documentary
- Demo: *The Hindenburg: Four Minutes, 32 Seconds* (60.0 s) — Newsreel, photos, testimony and the 1937 inquiry on one clock: five sources point to the same spot.
- Uses: Reconstructions, Fact-checks, Incident reports
- Look: A cold investigation desk: footage, photographs, documents, sound and maps from one real event, laid out on one shared clock so they check each other. The clock lives inside the picture — timestamps on the evidence, a playhead on a data chart, a stopwatch over the decisive seconds; frozen frames are circled and magnified; quotes are highlighted on the page they come from; a plan shows where cameras stood and where th
- Essence: 
- Not **Satellite Briefing** (no orbital imagery, no zoom from space). Not **Archive Light Table** (no paper on glass, loupes or hands: documents are flat evidence frames). Not **Halftone Dossier** (no print texture, stamps or collage). Not a newsreel package (no channel bug, ticker or anchor voice). 
- Palette: #0B0C0E #141619 #2E3238 #ECEAE4 #8B9097 #4A4F57 #FF4A2E #E4E0D4 #1D1D1B
- Tech: Canvas, ffmpeg, footage
- Pitfalls: Inference passed off as fact.; Early reports as facts.; Faking a multi-camera event.; Seams in "continuous" shots.; Time zones and clocks.

### 06 Constructivist Montage · `kino-montage` · Edit & Documentary
- Demo: *410 Days* (60.0 s) — The Empire State's 1931 brochure credits its builders; the site film and Hine's photos answer: 2,500 a day.
- Uses: Industry histories, Milestones, Collective effort
- Look: Real archive footage, photographs and documents, printed as one ink-and-paper poster with a single red, and cut on a machine beat. Diagonal bands carry the type; windows cut along the axis hold the film; people are scissored out of photographs and stacked into structures; numbers count, documents are marked in red, and two images collide to make a third idea. References (grammar only): Soviet montage cinema of the 19
- Essence: 
- Not **Data Storytelling** or a keynote: no centred headline with bullets, no slide transitions, no header bars; data appears as marked documents, counters and measured bars inside the composition. Not **Swiss Motion Graphics**: asymmetric, diagonal, no grid of white space, no thin rules as decoratio
- Palette: #D52B1E #141210 #EDE4D0
- Tech: Canvas, footage
- Sound: **Score**: an original machine ostinato (eighths, minor, e.g. D–D–F–D–A–D–E–F) in spiccato cellos + staccato bassoon, staccato tuba / trombone on the beat, sn
- Pitfalls: Upscaled archive film; Per-frame grading pumps; Type on a band running off frame; Red on red; A face as hero

### 07 Sports Telestrator · `telestrator` · Edit & Documentary
- Demo: *Freeze Frame* (54.4 s) — Down 3–0 at half-time, Fenerbahçe scored three in 12 minutes: freeze, draw, split screen, shot map.
- Uses: Sports analysis, Match recaps, Coaching
- Look: The TV football analysis segment: play the clip at full speed, rewind, freeze it, and draw on the broadcast picture — rings under players' feet, marker arrows for the ball, a red patch for the space nobody covered — then play on, switch angles, count the frames, and flatten the pitch into a board. Real match footage is the ground; every line is drawn on top of it and moves with it. A studio show's packaging (sting, c
- Essence: 
- Not **Visual Investigation** (that is restrained, synchronised multi-camera evidence where the timeline is the protagonist; this is a pundit's show with packaging and enthusiasm). Not a **highlight reel** (no montage of goals to music; each clip is analysed). Not **Data Storytelling** or an infograp
- Palette: #FFD400 #3FD8FF #FF3B30 #F4F1E8 #0C1411 #080C0E
- Tech: Canvas, footage
- Sound: **Layers**: English voice-over (one line per freeze, ≈2.5–3 s) → match sound (commentary + crowd at full level in live play; under freezes only a low-passed c
- Pitfalls: Wrong tracking points; Overlays not under the punch transform; Balls vanish; Numbers the footage can't support; Packaging late by one frame

### 08 Broadcast News Package · `news-package` · Edit & Documentary
- Demo: *The Week in AI* (53.5 s) — Four AI stories from one week in a full on-air package: rundown, headline strap, price board, spec card.
- Uses: News round-ups, Bulletins, Market updates
- Look: A television newsroom's on-air package, built entirely in code: a sting that becomes the channel bug, a rundown of today's stories that opens and closes the bulletin, a lower-third strap that never leaves the bottom of the frame, and full-frame graphics (split-flap price boards, a line breaking a threshold, explainer maps, documents flying out of a city, quote cards, spec cards with proportion bars, stamps) that carr
- Essence: 
- Not **Caption News** (that is captions-first social video: huge slammed captions are the lead, no rundown, no strap; here type is small and orderly and the graphics lead). Not **Data Storytelling** (one chart per beat, never a dashboard; the chart is an insert in a bulletin). Not a keynote: no centr
- Palette: #121417 #1B1E23 #22262C #F2CF1D #F8DE4A #D8B30C #D4B064 #F4F1E8 #FE6B3D
- Tech: footage
- Pitfalls: Package left behind.; Leftover layout.; Masked type peeking in.; Words stronger than the source.; Thresholds depend on the reference.

### 09 Crayon Picture Book · `crayon-book` · Painting & Illustration
- Demo: *The Moon Can't Sleep* (52.0 s) — The moon can't sleep, so a little girl climbs onto the roof to sing it a lullaby.
- Uses: Picture books, Bedtime stories, Kids' learning
- Look: A picture-book page drawn live in wax crayon on toothy paper, with a watercolour wash that reveals what the crayon was hiding. References (grammar only): Raymond Briggs' *The Snowman* (1982) (hand-textured frames that breathe, wordless tenderness, a lyrical passage carried by one tune, still backgrounds with living figures). Copy none of its characters, song or imagery, and never name it in the film.
- Essence: 
- Tech: Canvas, WebGL, ffmpeg, shader
- Camera: Push toward a character → "This one"; Locked medium close-up → Substitution poses act; Tilt along a gaze → We see what they see; Tight follow → The world draws itself ahead of the subject; Held wide while the brush moves → The material is the motion
- Native moves: Wax resist. (fits: a farewell message; a product's hidden feature; roots under a garden.) | Drawn live. (fits: a bridge plank by plank; a journey map; a company timeline.) | Colouring is an action. (fits: a town lighting up window by window; a team putting on kit; fruit ripening.) | Boil. (fits: a pause for thought; grief; rest.) | Child logic. (fits: a launch countdown; a talking house on insulation; a sun that clocks out.) | It is a book. (fits: a year in review; a "chapter two"; a thank-you card.)
- Sound: **Small wooden and metal-toothed instruments, no strings or grand piano**: ukulele or nylon guitar, clarinet or bassoon (bass, humour), music box (can wind do
- Pitfalls: Gaps between wash bands leave white stripes → overlap bands and cover all intended paper; Wavy band edges and wide light streaks read as hills → small high-frequency waviness, th; Light-pressure colouring goes muddy under a wash → pressure ≥ 0.8 or cross-hatch whereve; Text where the wash passes survives it (wax resists) → place it elsewhere or accept it.

### 10 Watercolor Brush · `watercolor` · Painting & Illustration
- Demo: *Follow the Rain* (113.6 s) — Follow the rain from Australia's red desert heart to its green coast in one unbroken painted walk.
- Uses: Nature documentary, Travel, Science explainers
- Look: A hand-painted journal page that paints itself: translucent brush strokes with dry-brush flying white on warm cotton paper, hand-written notes beside what is painted, nothing drawn with a vector line. References (grammar only): naturalist field-journal and botanical-plate watercolours (specimen + note); long horizontal handscroll panoramas (one continuous painted world); the textbook "transect" diagram (a gradient re
- Essence: One sheet of warm, fibrous paper / Everything is individual brush strokes / Things paint themselves in / An annotation layer
- Not ink wash (colour, not ink tones; no calligraphic brush-as-gesture), not impasto (no thick paint, no knife), not a children's picture book (no crayon, no cute outlines), not vector illustration with a watercolour texture laid on top.
- Palette: #f3e2c8 #9fb4c4 #5f7486 #c8442a #e8e0c0 #8ea860 #4e6e3c #d9632e
- Tech: Canvas
- Type: Cormorant Garamond, Caveat, IBM Plex Mono
- Camera: Vertical tilt along one object → scale; measurement; Locked sheet, things painted in → study; attention; Slow push into a detail → the observer leaning in; Pull-back to a map or diagram → the whole re-framed; Mist wash to blank paper → chapter end; time passing
- Native moves: Painting-in as reveal. (fits: the stages of a building; the ingredients of a dish; the organs of a body.) | Burst. (fits: a festival crowd; a field in bloom; a city lighting up.) | Palette as data. (fits: pollution along a river; temperature by altitude; noise across a city.) | Specimen + note. (fits: a tool kit; a wine region's grapes; parts of a bicycle.) | Mist erase. (fits: forgetting; a dream ending; a site demolished.) | Map in time. (fits: a language spreading; a coastline eroding; a railway network growing.) | Painted transformation. (fits: a wildfire and recovery; a flood; a restoration.)
- Sound: **Music**: acoustic and gentle: felt piano, fingerpicked guitar, woodwinds, light strings, glockenspiel, kalimba, soft pads. A licensed track can be edited wi
- Pitfalls: Offscreen wash strips too short flatten tall shapes into flat tops and expose seams on t; A translucent wash that ends at its canvas edge shows a hard seam under other layers → e; Classic scripts share one global scope: touching a `const` before its declaration in asy; The stroke builder consumes the global RNG: any stroke created in `render(t)` must be wr

### 11 Impasto Oil Painting · `impasto` · Painting & Illustration
- Demo: *The Colour of Rain* (39.7 s) — In a grey, rainy square one red umbrella opens, and a waltz paints the whole plaza in colour.
- Uses: Music videos, Art & culture, Emotional ads
- Look: Thick oil paint laid with a palette knife: big, flat, sharp-edged planes of colour, raked by light so every ridge of paint shows. Clarity first: value structure before texture, hard edges at the focus, calm planes everywhere else. References (grammar only): the opening titles of *The Umbrellas of Cherbourg* (1964) (overhead choreography read as moving colour); palette-knife street paintings (Leonid Afremov and the ge
- Essence: 
- Not a Van Gogh swirl filter (strokes boiling everywhere), not a brush texture over flat vector art, not watercolour (paint is opaque), not a "painterly" photo filter (strokes are designed, not sampled from noise).
- Tech: Canvas, WebGL
- Type: Cormorant
- Camera: Push-in through a silence → inner pressure; Tilt-up from the ground or a reflection → discovery from below; Pull-back from a close-up → reaction; the world answering; Rotating crane-out, overhead → pattern emerging from many; Same wide, repeated → before/after
- Native moves: Colour re-laid by the knife. (fits: a town waking up; a patient recovering; a brand relaunch; a season turning.) | The one coloured thing. (fits: one person in a crowd; the fruit that ripened; a warning light.) | Motion paints the picture. (fits: a dance; delivery routes across a city; a football play; migration.) | Raking light. (fits: a sunrise; a moment of recognition; unveiling a sculpture.) | Paint-over transition. (fits: a renovation; memory replacing the present; a timeline of versions.) | Sound made visible. (fits: a song reaching listeners; a radio broadcast; a rumour spreading.)
- Sound: **Foley follows the paint and the world**: palette-knife scrapes on every repaint or paint-over, wet dabs, the materials of the scene (wet stone, nylon, wood,
- Pitfalls: Confined strokes shrink near edges and leave canvas-coloured outlines → add the underpai; Draw order in the reference matters: painting the ground after the buildings covers thei; Plain rectangles read as posts or blocks → give silhouettes taper, a lit edge, and one o; Proportions carry the object's identity at this stroke size: a prop drawn too wide reads

### 12 Urban Sketch · Pen & Wash · `urban-sketch` · Painting & Illustration
- Demo: *Where the Wind Went* (33.4 s) — A park that is only a pen sketch; wherever the wind carries her straw hat, colour follows.
- Uses: City & travel, Architecture, Lifestyle brands
- Look: A sketchbook page drawn on location: fine sepia fineliner lines that wobble, overshoot and never quite close, with loose transparent watercolour dropped on top. The colour sits slightly off the lines, spills over them, and dissolves into cream cold-press paper at the page edge. References (grammar only): - Urban-sketching sketchbook pages: line first, then wash; colour off-register; handwritten date and place in the 
- Essence: 
- Not Watercolor Brush (no line-free wet-in-wet painting, no painterly edges without ink), not Whiteboard (no marker, no explainer diagrams), not Chinese Ink Wash (no brush calligraphy, no monochrome ink tones). Line and wash, both, always.
- Palette: #c3c96f #7fa04a #9fbcd6 #d8c6a0 #7fa6b8 #c9573f #c8a86b #bcd0dc #8b93a6
- Tech: Canvas, WebGL, shader
- Type: Reenie Beanie: day, Caveat 500–600
- Camera: Lateral follow on a spring → travel, pursuit; Crane up → a new level, a view opening; Whip-tilt with slight roll → sudden change of direction; Punch-in with a short shake → impact; Pull back to the whole page → scale; the sketch as an object
- Native moves: Line before colour. (fits: a cathedral façade; a chef plating a dish; a street musician.) | Colour as arrival. (fits: a sunrise over a harbour; a parade moving down a street; the lights of a market switching on.) | The one coloured thing. (fits: a red umbrella in the rain; a yellow taxi; a child's kite.) | The page as frame. (fits: a travel diary entry; a neighbourhood portrait; a day in a place.) | Carrot people. (fits: a station at rush hour; a stadium; a beach.)
- Sound: **Ambience from the place**: paper room tone first, then the location once it has colour (birds, traffic, harbour gulls, market chatter). J-cut a place's soun
- Pitfalls: Straight edges in the colour field; Rectangular masks around complex silhouettes; Characters losing colour; Static ink can't be occluded by later washes; IK feet pinned while blending poses

### 13 Colored-Pencil Science Illustration · `colored-pencil` · Painting & Illustration
- Demo: *The Other Half* (50.8 s) — Do trees feed each other? A pencil drawing sinks below the grass, follows one grain of sugar along a fungal thread to the next tree, and pulls back over a whole wood joined underground.
- Uses: Natural-science cutaways, Picture-book explainers, Hidden structures and processes
- Look: A real 3D cutaway world (ground, soil horizons, stones, buried structures, living things) redrawn every frame as a colored-pencil plate on toothed paper: four layers of pencil, a wobbling graphite contour, labels pencilled on cream paper tags. The camera can sink below the ground, and the drawing can be *drawn in* while you watch: horizons coloured in stroke by stroke, growing things drawn out from their base, fine l
- Essence: The whole frame is one pencil drawing. / The cutaway is the signature composition. / It is a real 3D world. / Drawing is an event. / Restraint.
- Not Watercolor (no washes, blooms or wet edges: every tone is built from strokes), not Urban Sketch (no ink line plus wash; the line is graphite and coloured pencil), not Crayon Picture Book (fine, controlled hatching, not waxy scribbles), not Isometric People Scene (perspective camera, a real cut f
- Palette: #F8F4EA #8DAA45 #5E8A3A #B3D4E6 #4D3018 #66402A #BD763B #B38C5C #DCB990
- Tech: Canvas, shader, three.js
- Sound: Pencil foley driven by what is being drawn: graphite writing (high, fine), waxy colour pencil hatching back and forth (lower, panned with the sweep), long sof
- Pitfalls: Hatching fixed to the screen while things slide under it ("through glass"), or re-random; Rotating the camera inside a shot group: the anchored strokes stretch. Turn by changing; Square noise cells as soil grit; grains must be round.; Blank paper left "waiting" for more than about a second, with no drawing front moving: i

### 14 One-line Drawing · `one-line` · Sketch & Board
- Demo: *The Line That Never Lifted* (47.5 s) — One unbroken line draws a whole life, then the pen passes to a child.
- Uses: Brand stories, Life milestones, Minimal ads
- Look: A single ink line that never leaves the paper. Everything on screen is that one line being drawn; scenes don't cut, they morph. References (grammar only): Osvaldo Cavandoli's *La Linea* (1971) — one line is both the world and the character, and transformations of the line are the jokes and the transitions; Gjon Mili's 1949 photographs of Picasso drawing with light — the confidence and speed of a single gesture; Norma
- Essence: One continuous line / Everything is a line / We watch the line being drawn
- Not a whiteboard explainer (no hand, no marker, no erasing, no text-heavy boards), not ink wash (no tones, no brush bloom as a look), not a line-art animation with cuts and many strokes.
- Palette: #1D1A17
- Tech: SVG
- Type: Caveat, Sacramento: itself a one-line drawing
- Camera: Composed frame, low follow weight → a scene that must read as a whole; Macro on the nib → intimacy; the act of making; Hold with a slow push-in → weight; a stop; Mirrored framing → rhyme across time; Continuous pull-back → everything was one picture
- Native moves: The pen never lifts. (fits: a river from source to sea; a relay race; a production line.) | The line is time. (fits: a building aging; a runner tiring; a machine wearing out.) | Transformation. (fits: a seed becoming a tree becoming a table; a sketch becoming a product; a word becoming its object.) | Stopping is an event. (fits: a power cut; a pause for a minute's silence; a hesitation before a signature.) | Reverse-designed scale reveal. (fits: a city's landmarks forming its skyline; a company's milestones forming its logo; a recipe's steps forming the ) | Handoff. (fits: a teacher and a student; a founder and a successor; one generation to the next.) | Line as graph. (fits: a heartbeat; a temperature record; a football match's momentum.)
- Sound: **Music: one solo instrument, one unbroken melodic line**, the sound equivalent of the drawing: a bowed or plucked string (cello, violin, viola, harp), a solo
- Pitfalls: Stray connectors ruin a reveal; Test the reveal early and often

### 15 Whiteboard Explainer · `whiteboard` · Sketch & Board
- Demo: *Einstein in Your Pocket* (111.0 s) — How your phone knows where you are: GPS, atomic clocks, and the 38 microseconds relativity adds every day.
- Uses: Explainers, Online courses, Science
- Look: An explainer drawn live on one glossy dry-erase board: single-line handwriting that is actually *written* stroke by stroke, floating markers with no hand, magnets that can move, an eraser that can rewind, and a camera that travels across the board instead of cutting. References (grammar only): RSA Animate / Cognitive Media (one continuous board, the camera travels instead of cutting, a full-board view); minutephysics
- Essence: One physical whiteboard. / The board is a map / Real marker, not animated text / No hands.
- Not Blueprint (no blue sheet, no drafting conventions), not Crayon Picture Book (no wax texture, no children's story), not a kinetic-type explainer (text is handwritten stroke by stroke, never animated as blocks).
- Palette: #23262c #2a5cb3 #d97757 #2e8b57 #c8363a #1f2a44 #1f8a8a #7a4fb3
- Tech: 
- Type: EMS Tech, Architects Daughter ~44 px
- Camera: Ride the line the pen is drawing → one idea leads to the next; Hold still → read now; Whip to a new region → a new idea after a pause; Return to an earlier region → a callback, for free; Split view of two regions (zoomed out enough for both) → two things at once
- Native moves: Writing in stroke order. (fits: compound interest; the Drake equation; a recipe's ratios.) | The pen leads the camera. (fits: a nerve signal; a supply chain; the water cycle.) | Magnets. (fits: a delivery truck on a route; a cell in a bloodstream; a player on a pitch.) | The eraser rewinds. (fits: an undo in software; reversing a chemical reaction; "what if we hadn't…".) | Two pens at once. (fits: two savings plans; two runners; a population vs its food supply.) | Ghosts of the old lesson. (fits: a theory replaced; last year's forecast; a first draft.) | The full-board view. (fits: a system diagram; a history; a map of a field.)
- Sound: **Every stroke sounds**: band-passed felt-on-gloss noise (a hiss band ~2–7.5 kHz + body ~0.5–1.5 kHz) enveloped by the stroke's own speed curve, a tiny nib ti
- Pitfalls: One pen, too many jobs; Minimum stroke duration × many dashes; A pooled-ink dot bigger than the stroke start; Punctuation vanishes; Labels half-cut by a push-in

### 16 Chalkboard · `chalkboard` · Sketch & Board
- Demo: *The Story of Chinese Characters* (49.3 s) — Chalk writes a popular claim about two characters, wipes it, and traces 射 back three thousand years.
- Uses: Word origins, Myth-busting, Lessons
- Look: A real classroom blackboard on which chalk writes itself, stroke by stroke in true stroke order, with no hand, no chalk stick and no eraser in sight. One idea is taught the way a teacher does it: write what people think, wipe it with one pass, write what is true in the same place. References (grammar only): a primary-school literacy lesson on a sliding double blackboard; the way a teacher underlines the parts of a ch
- Essence: A clean, freshly wiped board. / Writing that grows like a hand writes. / Three chalks at most. / A real object in a real room. / Few words, large letters.
- Not Whiteboard Explainer: that style is a bright glossy board, coloured markers, floating marker props and magnets, ghost marks of old lessons, and a camera travelling across a knowledge map of many regions to explain how something works. Chalkboard is a dark matte slate with nothing floating in fro
- Tech: Canvas, SVG, WebGL
- Camera: Slow lateral pan along a line → time or sequence; Pull back to a fixed medium frame → the whole question at once; Same frame later → judgement; Locked frame while a panel slides → a page turned in the room's own way; Whip with motion blur (≤ 0.5 s) → a jump to another part of the wall
- Native moves: Write, wipe, rewrite in place. (fits: a common misconception in physics; a misremembered date; a sum everybody gets wrong.) | Tracked component in accent chalk. (fits: a root through a word family; a variable through an equation's rearrangements; a gene through generations.) | Sliding panel reveal. (fits: "but before that…"; the hidden proof; the answer kept back.) | A line that sews two boards. (fits: the same constant in two formulas; a quote and its source; cause and effect.) | Drying wet streak. (fits: yesterday's question; a note left by a student; a reminder at the corner.) | Second hand. (fits: a pupil's question; a visitor's comment; a wrong attempt.) | Chalk as a measuring tool. (fits: a unit's origin; a scale; how many of one thing fit another.)
- Sound: Voice first: it is the loudest element; music sits 15–18 dB under it and comes up only in the pauses.
- Pitfalls: Dirty boards (old swirls, ghosts, floating dust) read as "messy", not "real". Keep the s; Equal-width polylines look like a plotter and make characters misread. Use stroke-type w; Character data that is structurally wrong is caught at once by native readers: check eve; Small writing at 1080p disappears with the same chalk width as large writing; give small

### 17 Sketchnote · `sketchnote` · Sketch & Board
- Demo: *How Bees Make Honey* (51.0 s) — One bee makes 1/12 of a teaspoon of honey in her life; the pen follows one yellow drop from flower to jar until the whole page is a poster.
- Uses: Lecture notes, Science explainers, One-page summaries
- Look: One page of visual notes on dot-grid paper, drawn while you watch: a black fineliner writes and draws, a grey marker gives volume and shadow, one yellow marker carries the single thing that matters. Banners, rounded boxes, fat arrows, icons and hand lettering grow stroke by stroke; the camera rides the pen across the page and ends by pulling back until the whole page reads as a poster. References (grammar only): live
- Essence: The frame is the page. / Everything is drawn in front of you / Three tools only / Hand lettering is the typography / The page is planned as a poster.
- Not Whiteboard Explainer (no hand, no wipe, a page that is kept, not erased; tone and volume from marker, not a bare marker line), not Urban Sketch · Pen & Wash (no watercolour, no perspective scene), not Chalkboard, not Data Storytelling (charts are hand-drawn notes on the page, not a chart engine)
- Palette: #FBFAF6 #1E1E22 #5B5852 #F5AA00
- Tech: Canvas
- Type: Kalam Bold, Patrick Hand, ZCOOL KuaiLe
- Camera: Slow push while words are written → attention, reading time; Pan along the page between blocks → the next idea follows from this one; Whip across empty dots (quintic ease) → a jump in thought, a question; Dive (10–15×) into an icon → the detail inside the thing; Shape match cut (one round shape to another of the same screen size) → this becomes that
- Native moves: The page writes itself. (fits: a recipe's steps; a meeting's decisions; how a law gets passed.) | One colour as the thread. (fits: one euro through a supply chain; one signal through a nervous system; one idea through a book.) | Shape match cut. (fits: a seed becomes a tree; a coin becomes a bank vault; a cell becomes an organ.) | Dive into an icon. (fits: a chip's transistors; the ingredients inside a pill; a clause inside a contract.) | Ride the pen. (fits: drawing a route on a map; tracing a timeline; outlining a building plan.) | The pull-back poster. (fits: a lecture summary; a product one-pager; a year in review.)
- Sound: **Foley from the strokes**: fineliner scratch (band-passed noise 2.4–6.5 kHz with paper-tooth grain), lettering (same pen, choppier), marker (softer, 0.7–3.2 
- Pitfalls: Flicker; Text that appears at once; Yellow everywhere; Overcrowded page; Heavy black and dirty shadows

### 18 Stick-figure Explainer · `stick-explainer` · Sketch & Board
- Demo: *Six Hands Away* (52.0 s) — A chain of hands from you to a stranger: tested with letters in 1967, explained by rings that outgrow the Earth, closed around the globe.
- Uses: Science explainers, Networks & social ideas, Data comparisons
- Look: Plain stick people on warm paper, one accent colour, and a logic you can watch: people stand on a "system line", react to each other, and hold hands. A held hand is not two arms touching but one continuous curve from one shoulder to the next, so a crowd can join into a line, a ring or a shape, and a red pulse can run through all of them. References (grammar only): explainer channels that argue with stick people and o
- Essence: The people are the diagram. / Bodies are continuous. / Hands join into one line. / One accent, one meaning. / Logic as motion.
- Not Whiteboard Explainer (no hand drawing the frame, no marker texture), not Pictogram Motion (figures are drawn lines, not filled ISO-style pictograms), not Data Storytelling (the people are the chart), not Mid-century Cartoon (no character design, no faces, no props).
- Palette: #F3F0EA #24242C #9C978C #E2DDD2 #EB4A2A #E9E4DA
- Tech: Canvas
- Type: Jost, Noto Sans SC
- Camera: Pull back → one case becomes many; Push in + focus shift → singling one out; Fractal pull back → growth by a constant factor; Through a shape → a jump to another place or time; Match transform → the same thing seen anew
- Native moves: Join the hands. (fits: a friendship; a trade; a handshake deal; a contract.) | The chain. (fits: supply chains; a relay of messages; a family tree line; steps of a proof.) | The ripple. (fits: a rumour; a bank run; a traffic jam; a market panic.) | Let go. (fits: a broken link; a lost message; a failed handover.) | Rings. (fits: compounding; generations; viral spread; orders of magnitude.) | The bar chart of people. (fits: degrees of separation; queue lengths; steps in a process; ranking.) | The whole shape. (fits: "everyone"; a closed loop economy; a cycle; a finale.)
- Sound: Small, light, pitched sounds that follow the hands: kalimba or celesta for each handshake (a rising series when counting), glockenspiel for a pulse passing no
- Pitfalls: Polyline limbs.; Detached heads.; Two arms touching.; Straight bars.; Hands through bodies.

### 19 Tablet Sketch Explainer · `ipad-sketch` · Sketch & Board
- Demo: *From Cherry to Cup* (51.0 s) — The coffee in your cup turns into a red cherry, then walks back to the cup: ripening, drying, roasting and grinding, one colour change at a time on a single pencil page.
- Uses: Food & drink explainers, Craft and how-to, Lifestyle science
- Look: The whole frame is a cream drawing canvas on a tablet, seen while someone draws and explains: grainy pencil lines go down first, flat colour blocks come after, shifted off the line and not quite filled, and the canvas itself is pinched, panned and turned between ideas. References (grammar only): draw-along explainers and time-lapse recordings of tablet sketching; pencil-and-marker recipe and craft illustration; off-r
- Essence: One canvas. / Line first, colour second. / Still drawing. / The canvas moves, the marks don't. / A stylus, no hand.
- Not the sketchnote (dotted paper, ink fineliner that boils, grey marker + one yellow, a pen you never see). Not a whiteboard explainer (white board, black marker, hand). Not urban sketch pen-and-wash (watercolour washes that bleed). Not a vector flat explainer (no pencil grain, no off-register).
- Palette: #F3EADB #43362E #A8998A #DC6A4C #F1C04F
- Tech: Canvas
- Type: Caveat Bold for titles, Long Cang, LXGW WenKai
- Camera: Pinch out → "now see what it was"; Two-finger turn → the artist settling into the next drawing; Pan / tilt along the page → moving to the next idea on the same sheet; Follow the stylus → being led; Match cut between a small and a magnified copy of a drawing → zooming in without leaving the page
- Native moves: Line, then colour. (fits: a plant part by part; a dish's ingredients; a city block before it is zoned.) | Re-register a block. (fits: bread browning in an oven; leaves through autumn; a bruise healing; paint mixing.) | Holes as layers. (fits: a geological core; a cake's layers; an onion; a cable's insulation.) | Colour flood into the next shape. (fits: a snowfield becoming a sheet of paper; a sunset becoming an orange; a stop sign becoming a tomato.) | Shatter a block. (fits: a window breaking; seeds scattering; salt dissolving; a budget split into spending.) | Match cut to the magnified copy. (fits: a cell inside a leaf; a gear inside a watch; a word inside a page.) | Still drawing. (fits: any explainer that should feel live rather than finished.)
- Sound: **Foley is the pencil:** graphite on paper (band noise 0.7–4.2 kHz with paper-tooth bumps and the slow rhythm of a hand), lighter and higher for construction 
- Pitfalls: Boiling lines; Colour on top of the line; Perfect fills; Grain in screen space; Stylus parked over the subject or a note:

### 20 Marker on Paper · `marker-paper` · Sketch & Board
- Demo: *How Far Can You See?* (52.0 s) — A felt-tip marker works out how far the horizon is from a beach, then shows that climbing a hundred times higher only lets you see ten times farther.
- Uses: Worked problems, Science explainers, Lessons
- Look: A pad of matte white paper and one bullet-tip permanent marker in black, with a red and a blue marker for meaning only: blue is what we know, red is what we want. A problem is drawn, reasoned out and answered one sheet at a time, stroke by stroke, with no hand and no pen in sight. When a sheet is done it is pushed through or peeled away and the next one begins. References (grammar only): one-idea-per-drawing science 
- Essence: The frame is the sheet. / One bullet-tip marker line. / Three inks with fixed meanings. / One question per sheet / Ink behaves like ink.
- Not Whiteboard Explainer: that is a glossy board with ghost marks, floating markers and magnets, and a camera travelling over one big knowledge map. Not Chalkboard: dark slate, chalk grain, wipe-and-rewrite. Not a sketchnote: no dot grid, no fineliner, no grey or yellow marker fills, no page-wide po
- Palette: #FAF9F5 #1B1C20 #E23B2E #2456D6 #463F33
- Tech: Canvas
- Camera: lean in (≤ 2×) → this is the part that matters; pull back → the whole picture, or a comparison read at once; push through a drawn shape → "look closer" as a transition; peel → a new question
- Native moves: The unknown in red. (fits: how long a shadow is at noon; how much a loan costs in total; how fast a falling key hits the ground.) | Same colour, same quantity. (fits: splitting a bill with tip and tax; Ohm's law on a sketched circuit; area of a garden bed.) | Scribble it out. (fits: a negligible term; a myth corrected; an option ruled out.) | Push through a shape. (fits: a dot on a map becoming a city plan; a decimal point becoming a ruler; one cell becoming a table.) | Bars to scale, even when one is a dot. (fits: a country's water use against agriculture; a lifetime against geological time; one person's emissions against ) | The peel. (fits: the next case; the second half of a proof; "now what if…".) | The last red circle. (fits: the formula worth remembering; a deadline; the one figure to quote.)
- Sound: **Foley follows every pen-down**: a felt tip on matte paper — band-limited noise lower and softer than a fineliner, brightening with nib speed, with the paper
- Pitfalls: Flicker in letters.; Dirty paper.; Red everywhere.; Text cut by the frame edge; Corners that pop.

### 21 Chinese Ink Wash · `ink-wash` · Traditional Crafts
- Demo: *The Swordsman and the River* (48.0 s) — A swordsman crosses the river on the water and splits the current with a single stroke.
- Uses: Wuxia, Cultural brands, Poetry
- Look: Xieyi ink painting on rice paper, animated: blank paper is space, one brushstroke is a mountain, a wave, a gesture or a cut. References (grammar only): Shanghai Animation Film Studio's *Feelings of Mountains and Water* (1988) (blank-paper space, ink bloom, guqin pacing, figures in a few strokes); the bamboo-forest fight of *Crouching Tiger, Hidden Dragon* (weightlessness, stillness before action). Copy none of their 
- Essence: 
- Not watercolour (no colour washes), not vector art with a brush texture (no flat fills or closed outlines), not a calligraphy title sequence.
- Palette: #B02E22
- Tech: WebGL
- Camera: Right-to-left pan (handscroll) → Time and distance as one painting; Vertical tilt (hanging scroll) → Height, stages stacked; Lateral tracking, lead room, slow far parallax → Motion through a world; High wide, a tiny figure in blank paper → Smallness, solitude; Low angle, dark mass towering, slow push-in with shake → Weight, threat
- Native moves: One stroke is everything. (fits: a product born from one line; a city growing from a single street; a day beginning with one bird.) | Emptiness is matter. (fits: a door opening in a wall; a crowd parting; an absence in a family portrait.) | Brush = gesture = action. (fits: a dancer's phrase that spells a word; a signature; a chef's knife work.) | Flying white (飞白). (fits: a sprint finish; a decision; a comet.) | Ink bloom transition. (fits: memories; seasons; one era giving way to the next.) | The handscroll. (fits: a history; a supply chain from field to hand; a day in a street.) | Splitting a mass. (fits: breaking a record; a barrier falling; an idea splitting in two.)
- Sound: **Guqin-led, not piano and strings**: guqin (`core/audio/pluck.py` `guqin`: open and stopped strings, slides, vibrato, glassy harmonics, sweeps), a low breath
- Pitfalls: Dry brush looks like dashed lines → breaks from long-scale noise and an ink load that dr; Parallel semi-transparent strokes make bodies look like organ pipes → one base mass + tw; Big side-brush strokes look like a hairbrush → a gradient mass + a few low-dryness strok; A stroke body split between wet and dry layers loses density → full body in the dry laye

### 22 Shadow Puppetry · `shadow-puppet` · Traditional Crafts
- Demo: *Hou Yi Shoots the Suns* (54.4 s) — Ten suns scorch the earth until the archer Hou Yi draws his bow, told with leather puppets on a lit screen.
- Uses: Myths & folklore, Heritage, Festivals
- Look: Chinese shadow theatre: translucent dyed-hide puppets, carved like lace, pressed against a cotton screen and lit from behind by oil lamps. References (grammar only): Lotte Reiniger's *The Adventures of Prince Achmed* (1926) for profile acting and lace-like scenery; Shaanxi / Huayin shadow theatre for carving, colour and gong-and-drum rhythm. Never reproduce a specific historical puppet, melody or recording, and never
- Essence: 
- Not a black silhouette film (colour is the second protagonist), not paper-cut (the light comes *through*), not stained glass (no lead lines; pieces move and overlap), not flat vector cut-out animation.
- Tech: Canvas, WebGL
- Type: Cormorant Garamond 600
- Camera: Push through the frame onto the cloth → Entering the tale; Lateral pan across a wide cloth → Extent, a place laid out; Follow a puppet, slight zoom → Being with one figure; **Crash zoom** of a few frames on a percussion hit → The drum becomes the camera; Whip pan along a moving piece → Cause to effect
- Native moves: The light is the world. (fits: city lights spreading at night; a fever rising and falling; servers switching on one by one.) | Off the screen = big and blurry. (fits: a rumour growing; a memory fading; a deadline pressing onto the cloth and snapping sharp.) | Go behind the screen. (fits: how a product is really made; who controls a market; a teacher revealing the method.) | Carved and translucent. (fits: an x-ray of a system; good and bad actors in a fable; layers of a city.) | Hand-held. (fits: a nervous interview; a tightrope; a toddler's first steps.) | Piece swap. (fits: seasons; a machine's states; weather over a harvest.) | Strip lift-off. (fits: geological layers; before/after a flood; an old town under a new one.)
- Sound: **Percussion first, not piano and strings** (gong-and-drum pattern thinking, 锣鼓经): low barrel drum, hard high clapper drum (woodblock), cymbals, small gong wi
- Pitfalls: Flat clip-art look → hide texture, denser openwork, deeper dyes, carved outlines everywh; Figures unreadable in profile → bigger head, fuller lower body, collar piece, contrastin; Radiating shapes read as saw blades or petals → flame tongues with a fat base, belly and; Grey corners when overexposed → warm vignette.

### 23 Ukiyo-e · `ukiyoe` · Traditional Crafts
- Demo: *Toward the Mountain* (44.0 s) — A traveller walks toward a distant mountain; every shot is a woodblock print, a great wave at the climax, the mountain and the whole scroll at the end.
- Uses: Travel, Japanese culture, Poetry
- Look: Edo-period woodblock prints brought to life: flat colour blocks, carved ink lines, bokashi skies, paper you can feel, and a camera that moves over the print like an unrolling handscroll. References (grammar only): Hokusai's *Thirty-six Views* (one constant subject placed differently each time; bold geometric cropping); Hiroshige's *Fifty-three Stations* and *Hundred Famous Views* (small figures, rain lines, extreme f
- Essence: Paper / Each colour is its own block / Bokashi
- Not a flat vector illustration with a paper overlay (no woodgrain, no misregistration), not Chinese ink wash (no bleeding washes, colour is printed, not painted), not anime cel shading (no light and shadow on forms).
- Tech: Canvas
- Type: Yuji Syuku
- Camera: Handscroll slide, right → left through the mounting gap (shorter slides = urgency) → Travel, the next station; Very slow push toward a framing device (a window, a fan, a gate) → Attention narrowing; Tilt past the border into the mount → Something larger than the print; Pull-back from one sheet to many → The series seen whole; Crash-zoom into the texture (grain, specks, fibres) → The medium itself becomes the image
- Native moves: A series of views. (fits: one building through a century; a product in five homes; the same street in four seasons.) | The handscroll. (fits: a supply chain; the stations of a pilgrimage; the steps of a recipe.) | Printing, block by block. (fits: a building going up; an idea taking shape; a character being "made" for the story.) | Paper is the white. (fits: a snowfall that erases a town; forgetting; a clean start.) | The frame is an object. (fits: a festival that can't be contained; a legend; a runaway success.) | Alternate impressions. (fits: before and after; a city lit at night; two lives in one house.) | The triptych. (fits: three generations; a panorama of a harbour; a debate between three voices.)
- Sound: **Japanese instruments, not piano and pads**: shamisen (`core/audio/pluck.py shamisen`, with sawari buzz), shakuhachi, koto, taiko and shime-daiko, kotsuzumi 
- Pitfalls: Bokashi from `fillRect` strips leaves vertical seams → build it per pixel.; Too much speckle or fibre makes dark areas look like sandpaper or scratched film → speck; A perspective grid for fields looks digital → parallel, slanted, flat layering.; Pine clusters drawn as half-discs look like parasols → flat pads with needle fans.

### 24 Red Paper-cut · `papercut-red` · Traditional Crafts
- Demo: *Nian Comes to Town* (49.0 s) — On New Year's Eve the beast Nian comes to town, and one girl's giant paper-cut lights up the village to scare it off.
- Uses: Lunar New Year, Festive greetings, Folk tales
- Look: Chinese window-flower paper-cuts brought to life: jointed red cut-outs on paper grounds, where the cut *is* the drawing and the holes are where the light gets in. References (grammar only): folk window flowers of Shaanxi and Yuxian (sawtooth, crescent, cloud and swirl cuts, fold-symmetric rosettes, *yin* and *yang* cutting); the 1958–59 Shanghai Animation Film Studio cut-paper shorts (jointed figures, profile acting,
- Essence: 
- Not shadow puppetry: no light behind a screen, no translucent dyed hide, no rods. Here the paper is **front-lit and opaque**; backlight is a special event you save for the moment that needs it. Not flat vector art (no strokes, no gradients), not a silhouette film (every shape's interior is cut).
- Palette: #d2201f #c8102e #d7261e
- Tech: 
- Type: a red banner (横批, Fraunces SemiBold
- Camera: Flat front view, locked → the cut-out as an emblem; Slow pan across paper layers (parallax) → a world laid out; Low wide, a shape standing up from the ground layer → scale, threat; Top-down tabletop → the craft as plot; Push toward a lit piece, pull back to many → one act spreading
- Native moves: Fold – cut – unfold. (fits: one teacher, many students; a single design mass-produced; one seed becoming a field.) | Holes are light. (fits: an idea shining through a person; a lighthouse; a window at night in a story about home.) | Symmetry replicates. (fits: a franchise; cell division; a song spreading through a crowd.) | Scraps have a future. (fits: recycling; leftover time; small failures that add up.) | Everything is one flat sheet. (fits: a landscape that becomes a map; a factory that turns out to be one machine; a zoom out to the made object.) | Mirrored pair. (fits: twins; a partnership; before/after of the same person.)
- Sound: **Foley follows the material:** scissors = metallic shear sweep (2.5–9 kHz) + a short ring + a fibre crack; folds = swish + crease tap; unfold = sharp snap; h
- Pitfalls: Red on red; Darkening a layer through the light map; A flat cos-squashed flap reads as a sliding card; Cut reveal shows the uncut stack through the holes

### 25 Paper-cut Lightbox · `paper-lantern` · Traditional Crafts
- Demo: *The Last Night Train* (51.0 s) — An old night train makes its last run, from a snowy mountain halt through a long tunnel to the sea, its lit windows going out one by one at the end of the line.
- Uses: Journeys and travel, Farewells and anniversaries, Places and their stories
- Look: A layered paper-cut shadow box (纸雕灯) lit from behind: 6–9 sheets of cut card stacked in a shallow box, a warm light glowing through the paper, windows and moons burning through holes, soft shadows falling from each layer onto the next. The camera is a macro lens inside a lamp: it can show the box, or let the paper scenery fill the whole screen. References (grammar only): commercial paper-cut shadow-box lamps (纸雕灯 / "
- Essence: 
- Not flat paper-cut animation (here: depth, backlight, cast shadows), not shadow puppetry (no single screen, no rods), not a 3D diorama (every element is a flat sheet parallel to the box front).
- Palette: #0a1330 #6a86c2 #3f5a92 #0e1532 #ffb862 #f0c890 #c07850 #6a3020 #1e0e08
- Tech: Canvas, shader
- Type: Ma Shan Zheng, Cormorant
- Camera: Slow dolly out → context; loneliness; scale; Rack focus between layers → attention moving in depth; Lateral travel with depth parallax → journey; time passing; Top-down layer stack → a made thing seen as a craftsman sees it; Pull out of / push into the box → the frame as object; "this is a story told"
- Native moves: The lamp turns on. (fits: a shop opening at dawn; a startup's first customer; a stadium before a match.) | Two windows, one light. (fits: a long-distance friendship; two labs working on the same problem; a sister city pair.) | Depth as distance. (fits: a migration route; shipping a parcel; the history of a river.) | Paper that writes itself. (fits: a recipe; the terms of a treaty; a child's first word.) | The box as keepsake. (fits: a wedding anniversary; a product unboxing; a museum object's story.) | Light burst from an opened thing. (fits: a gift; a discovery; a new idea.) | Silhouette in a window. (fits: someone working late; a portrait of a craftsperson; a patient waiting.)
- Sound: **Instruments** that sit like light behind paper: felt piano, music box, celesta, harp or plucked zithers, bamboo flutes, soft strings; a solo instrument of t
- Pitfalls: Grade state must not carry over; Light over paper text; Subtitles over a lit window

### 26 Stained Glass · `stained-glass` · Traditional Crafts
- Demo: *The Dragon of the East Window* (56.5 s) — Sunlight crosses a cathedral window from dawn to dusk, waking each pane of a knight-and-dragon tale.
- Uses: Legends, Heritage, Holiday stories
- Look: A medieval stained-glass window seen from inside a dark stone hall, alive only where the sun touches it: light is the clock, the camera and the story. References (grammar only): the window prologue of *Beauty and the Beast* (1991) (chapters pane by pane, a storyteller's pace); the glass knight of *Young Sherlock Holmes* (1985) (glass that cracks and recombines piece by piece); 12th–13th-century Chartres glass (colour
- Essence: Cut pieces of coloured glass in dark lead cames / Secular
- Not vector art with black outlines, not a kaleidoscope or Voronoi filter, not Tiffany Art Nouveau, not mosaic (mosaic reflects; glass transmits).
- Tech: Canvas, WebGL, shader
- Camera: Locked close-up on one pane → This panel is "now"; Pull back to the whole window → The rule, or the whole story at once; Tilt down the shafts to the floor, then top-down → The picture leaves the glass and becomes light; Hold through a crack, no cut → The event is the medium breaking; Slow push toward a small light → Attention narrowing to one source
- Native moves: Light is time, and the camera. (fits: the steps of a recipe; a factory's shifts; four seasons of one farm.) | Glass projects onto stone. (fits: a memory seen larger than life; a sports play replayed as shadows; a data trend drawn by lengthening light.) | Glass cracks, lead mends. (fits: a company's reinvention; an injury and recovery; an old building restored.) | A window holds its own light. (fits: a lighthouse keeper; a night-shift nurse; a server that never sleeps.) | The window as a diagram. (fits: a product lineup; the parts of a cycle; a family tree.)
- Sound: **Instruments**: organ (pedal drone, soft stops, full), harp, hand chimes, tubular bells, recorder or a chant-like voice, water-glass notes, timpani; also hur
- Pitfalls: Hidden leads show through front pieces → erase the surface under each piece before strok; Pastel glass → hue-preserving tone mapping; darker flesh. Red dusk × blue glass = mud →; Voronoi reads as a filter; flat fills read as clip-art → hand-cut lozenges, texture on e; A sharp floor patch looks like a decal → blur, desaturate, stone-modulate, halo. Shafts

### 27 Gilded Illumination · `gilded-illumination` · Traditional Crafts
- Demo: *Borrowed Light* (46.8 s) — In a painted world where only gold shines, the sun goes out; a girl carries the last lamp up the mountain and gives it its light back.
- Uses: Fables and picture-book stories, Holiday and festival shorts, Brand and origin stories
- Look: The whole frame is one gilded miniature painting, and the story happens inside it: flat mineral pigments inside firm ink outlines, white-lead highlights and dots, and real gold leaf (laid in squares, with seams, burnished) that only shines when a light inside the picture moves across it. No book, no page, no desk: the picture fills the screen edge to edge, and at the end it can be revealed as one whole painting insid
- Essence: Flat pigment, firm line. / Gold is a material, not a colour. / White lead in strokes and dots. / The picture is the place. / The world is painted too. / Night is deep ultramarine. / Medieval pictorial logic.
- Not Stained Glass (no lead cames, no transmitted light), not Art Deco (no streamlined geometry, no metallic gradients as decoration), not Ukiyo-e (no woodblock bleed, no bokashi), not Paper-cut Lightbox, not a fantasy game map, not a flat vector illustration with yellow circles.
- Palette: #22379a #c8321f #3f8f7a #d97a8a #2a1a10 #c99a3e #efe2c4
- Tech: Canvas
- Camera: push through a quatrefoil / foliate frame → entering the picture, changing chapter; follow along the path of a continuous narration → a journey, time passing; foreground spire or cloud wiping across → an elided stretch of time without a cut; locked frame while light rakes → revelation, value; a band of light sweeping the whole picture → the world changes
- Native moves: The touch. (fits: a launch; a first sale; the moment a thing starts working.) | Gold laid, then lit. (fits: revealing a finished seal; an inventory of treasures; a medal list.) | Lit by a lamp. (fits: a guide, a teacher, a product that changes what it touches.) | Into the material. (fits: where a thing comes from; an opening that starts from texture.) | Continuous narration. (fits: a journey; a process with stations; a life.) | Through the frame. (fits: introducing a hero; a chapter change.) | Painted in layers. (fits: a reveal; a signature; a product being made.) | Holy card. (fits: a herb; a tool; a coin.) | Brush fill. (fits: a design completed; a sky; a filled map region.)
- Sound: *Reference band:* bowed fiddle (a solo violin played plainly stands in), harp, portative organ (a soft organ register), frame drum, recorder; bells (tubular, 
- Pitfalls: Shading creeps in.; Flat-illustration drift.; Gold everywhere, lit all the time.; The white-out climax.; Day by brightening.

### 28 Risograph Print · `risograph` · Print & Printmaking
- Demo: *Sunday Ride* (40.0 s) — A Sunday-morning bike ride through the city — bakery, park, riverside — each stop adding an ink until three misregistered plates overprint.
- Uses: Indie brands, Zines, Lifestyle
- Look: Animation that looks printed, frame by frame, on a stencil duplicator: two or three translucent spot inks overprinted on warm paper, halftone dots, ink grain, and plates that never quite line up. References (grammar only): Tom Haugomat's riso illustrations (colour fields and silhouettes, a small figure in a large world, extra colours made by overprinting); Jacques Tati's *Jour de fête* (comedy staged small in a wide 
- Essence: A tiny palette / Overprint mixing / Misregistration / Halftone dots / Flat shapes, no outlines
- Not flat vector art with a noise overlay (every colour comes from the plates), not CMYK pop-art halftone (no process colours, no keyline), not screen-print posters (riso ink is translucent and grainy, not opaque). **Never** show the RISO brand, logo or machine trade dress; ink names are colour refer
- Palette: #F4EEE2 #0078BF #FFE800 #FF48B0 #00838A #FF7477 #3D5588 #FF665E #FFB511
- Tech: Canvas, WebGL, shader
- Type: Bricolage Grotesque 800, Jost 500–700
- Camera: Static wide, the subject crosses the frame → Comedy of scale; Locked composition: horizon, disc, figure → Stillness, awe; Ground-level low angle, big foreground shapes → Energy, abundance; Medium two-shot held for a look → Reaction; Straight top-down, long shadows → Pattern, a map
- Native moves: Plates as narrative. (fits: a product arriving as a new ink; a city history, one ink per era; colour returning during a recovery.) | Two inks, a third where they meet. (fits: a merger; a duet; two data sets whose overlap is the finding.) | Overprint transition. (fits: a pill dissolving; a spotlight becoming a moon; a stamp becoming a map pin.) | Registration as rhythm and feeling. (fits: nerves before a speech; dizziness; a memory coming into focus.) | Reflections as separated plates. (fits: a shop window; heat over a road; a coffee surface.) | Knockout reveal. (fits: a missing piece; a secret; a logo hidden in plain sight.) | Halftone scale. (fits: population; rainfall; a crowd that turns out to be people.) | It is a sheet of paper. (fits: a zine; a poster series; a flyer passed hand to hand.)
- Sound: **Instruments**, as options: warm, dry, handmade, slightly lo-fi: upright or electric bass, vibraphone or marimba, nylon guitar, whistled or hummed melody, Rh
- Pitfalls: Three halftoned plates in one area = mud → two plates, one tint.; `fract(p*vec2(233.34,851.73))` draws vertical stripes across solids at 1080p → a well-mi; Per-frame registration jitter and sheet streaks flicker and blow up file size → fixed of; JPEG screenshots (4:2:0) smear saturated dots → PNG frames into a lossless yuv444 interm

### 29 Halftone Dossier · `halftone-dossier` · Print & Printmaking
- Demo: *Case File: Chubby* (30.0 s) — A chubby orange cat stands trial for testing gravity and 4 a.m. parkour, and walks free.
- Uses: Humour, Pet content, Social shorts
- Look: A retro print case file: cream archive paper, overprinted halftone dots in a few flat inks, huge heavy headlines with misregistered shadows, rubber stamps that slam, and thick-outlined characters. The film is a file that is read out one exhibit at a time. References (grammar only, never copy): Ben-Day-dot pop-art printing (Roy Lichtenstein era comics) for dot density as shading; riso/offset overprint zines for multip
- Essence: The whole film is paper. / Shading is never a gradient / Bureaucratic apparatus / Loud but readable
- Not Risograph (no grainy two-ink riso texture as the whole look, no zine collage), not Swiss motion (no grid-driven kinetic type on white), not Rhythm Game Show (no candy sets, no rhythm-game rounds). Dots, paper and stamps must be visible in every frame.
- Tech: Canvas
- Type: Noto Serif SC 900 for CJK, Bagel Fat One, ZCOOL KuaiLe
- Camera: Slow push-in (1 → 1.05–1.08) → scrutiny, rising tension; Shake with quadratic decay (5–26 px) → impact; Flash frames (white overlay ≤ 0.95 → 0, capped at 0.5 for big hits) → being photographed, a revelation; Pan across a pinned board → connection between exhibits; Snap zoom into a halftone detail until dots are huge → "look closer"
- Native moves: The accusation frame. (fits: a cognitive bias on trial; a city's traffic problem; a plant that won't stop growing.) | Numbered exhibits. (fits: five causes of a blackout; three clauses of a contract; the stages of a recall.) | The stamp. (fits: APPROVED on a grant; EXPIRED on a policy; VERIFIED on a rumour check.) | The mugshot. (fits: a new species; a product teardown; the "suspect" in a bug report.) | Evidence board. (fits: a supply chain; a family tree; a heist's timeline.) | Dot density = emotion. (fits: a record broken; a deadline closing in; a reunion.) | Redaction. (fits: a leaked memo; a surprise party plan; spoilers.)
- Sound: **Synth pop-print toolkit**: synth kick, snare, clap, hat; a square-ish 8th-note bass; triangle pad; a **marimba-like pluck** (fundamental + ~4× partial) for 
- Pitfalls: Fonts not loaded before layout; Boil on text or dots; Clip-path ids are global; Time-windowed scenes; A dot wipe short of full coverage

### 30 Woodcut Print · `woodcut` · Print & Printmaking
- Demo: *The Bell Founder* (58.5 s) — A village spends a whole winter casting one bell; the first time it rings, the snow stops.
- Uses: Folk tales, Craft brands, Book trailers
- Look: A relief print that carves itself: every frame is a black wood block, and light only exists where a knife has cut it away. One colour at most, and only for the thing that burns. References (grammar only): Frans Masereel *Passionate Journey* (1919) and Lynd Ward *Gods' Man* (1929), wordless woodcut novels told as a sequence of self-contained plates; Käthe Kollwitz's woodcuts, where emotion lives in the direction of th
- Essence: 
- Not copperplate engraving (no swelling burin lines on white, no crosshatch built up from white ground), not linocut poster art (no flat colour areas), not a black-and-white photo run through a threshold filter (the cuts must follow the form).
- Tech: Canvas, WebGL, shader
- Camera: Continuous pull-back as cuts spread → A line becomes a world; scale; Locked plate → A page of a wordless novel; reading time; Slow macro push on a sculpted close-up → Patience, touch, labour; Snap zoom and hold → Shock; the detail that breaks; Frame in a frame (door, window, arch) → Distance, exclusion, waiting
- Native moves: Light is carved. (fits: a power grid switched on; a scientific insight; a lighthouse restored.) | Carving = time. (fits: a year of training; a building rising; a craft apprenticeship.) | Mirrored block → true print. (fits: a vote result; a name cleared; a misunderstanding put right.) | Stab cuts as texture. (fits: stars going out over a city; rain stopping; a disease receding on a map.) | The one colour plate spreads and withdraws. (fits: a blood donation; a sunrise over a harvest; a single lit window in a blackout.) | Filter a sculpt or a frame (fits: a portrait of a real person drawn from a photo; a machine part; an archive image re-cut.) | Wordless-novel sequencing. (fits: a migration; a strike; a life in seven plates.)
- Sound: **Instruments**: low strings (contrabass, cellos; spiccato, pizzicato), wood and skin (log drum, woodblock, frame drum), gran cassa, timpani, one tam-tam, syn
- Pitfalls: White marks on white areas are invisible; Hatching every surface looks like fur or rain; Black faces with white cuts don't read small; Hand-drawn close-up props look like mittens and blobs; Short hatch segments with a tonal wobble turn into zig-zag chevrons

### 31 Copperplate Engraving · `engraving` · Print & Printmaking
- Demo: *The Honeybee, Plate VII* (40.0 s) — A natural-history plate engraves itself: the burin cuts the copper, the bee builds up line by line, and a watercolour wash brings it to life.
- Uses: Museum labels, Science explainers, Brand heritage
- Look: An intaglio plate that engraves itself: a burin cuts swelling lines into copper, a proof is pulled, and the figure builds up — outline, hatching, cross-hatching — until engraved lettering, magnified details and a hand-laid wash make a finished plate. References (grammar only): 19th-century natural-history plates — Haeckel, Audubon, Westwood, the *Britannica* copperplates (centred subject, numbered roundels, roman tit
- Essence: 
- Not a woodcut (black block, white gouges — `woodcut`), not a pen sketch (loose broken lines — `urban-sketch`), not an engineering drawing (`blueprint`), not a sepia filter.
- Tech: SVG
- Camera: Log-zoom pull-out → The line was part of something larger; Push to a part, ride with its roundel → Where → what, in one take; Tilt/pan along the sheet at reading zoom → Labels in order; Pull back while something flies → Everything placed in relation; Locked frame, or a ≤ 2 % breathing push → The plate as document
- Sound: **Foley by material**: paper (peel crackle, slip tapped down, tissue rustle, sheet whoosh); press (roller rumble, thump); copper and steel (high band-passed b
- Pitfalls: Uniform width reads as pen → swell hatches, pinch contours between runs (`hatch({swell}); Overlaps without occlusion → pass occluders as `excl` (subtracted ring by ring; even-odd; Outline-only parts beside a hatched body → hatch along each part's axis, a dark at every; Burin along the cut hides the groove; big skew looks like poking → ≤ 15°. Regular swarf

### 32 Silkscreen Travel Poster · `silkscreen-poster` · Print & Printmaking
- Demo: *The Long Way Home* (50.0 s) — A traveller crosses the world one full-bleed screen print at a time, a ticket stub counting the distance from home, until the far side turns into the way back.
- Uses: Destination guides, Tourism, Event posters
- Look: Opaque, hard-edged flat inks pulled one colour at a time through a screen: 4–6 inks per poster, stepped colour bands instead of gradients, thin paper-white gaps where the registration slips. Information is revealed the way the print is made: one layer, one beat. References (grammar only): - **1930s–40s WPA national-park screen prints**: 4–6 flat inks, lit and shade faces, stepped-band skies, a dark information band, 
- Essence: Registration / Overprint edge / Ink thickness / Paper
- Not risograph (translucent fluorescent overprint with halftone grain), not ukiyo-e (key-block line work with bokashi), not woodcut (carved line), not low-poly (3D facets). This style is opaque, line-free, flat and banded.
- Palette: #F6CD98 #EE9A73 #9A7FA8 #3E7079 #1E3B3F #FBE6B4 #E8F0F2 #7FB3C8 #D9C7A3
- Tech: 
- Type: Big Shoulders Display, Outfit 600
- Camera: Locked top-down full sheet → layers stacking into a picture; Fast pull-back as the screen lifts → the reveal of a finished layer; Push + tilt to the info band → reading; Truck through a foreground silhouette (tree, lamp post, sail) in screen space → passing into the next poster; Crane through loose planes (multi-plane parallax) → depth, a journey inside the print
- Native moves: One ink, one beat. (fits: museum hours; a ferry timetable; tasting notes.) | Split fountain. (fits: a festival's night sky; a sunset beach bar; a rainbow of colourways.) | Palette re-ink. (fits: summer vs winter hours; three jacket colourways; day and night at a market.) | Registration slip → snap. (fits: the date of a race; a launch price; a ticket sale opening.) | Paper as a colour. (fits: a ski slope; a lighthouse beam; fresh snow on a roof.) | The route as a printed layer. (fits: a bus line; a marathon course; a delivery path.) | The series wall. (fits: a city's four districts; a band's tour dates; a product family.)
- Sound: **Acoustic, hand-played instruments**: strummed guitar, slide guitar, harmonica, upright bass, cajon or brushes, banjo, fiddle, accordion, harmonium, ukulele.
- Pitfalls: Stroke edge effects draw internal lines on unioned paths → fills only (fill, then fill s; A full-rectangle screen shadow muddies the print → ring shadow.; Cool shadow facets next to water read as water → shadows in the near ink.; Jagged ink beads read as paper edges → a round bead.

### 33 Scratchboard Long Take · `printed-long-take` · Print & Printmaking
- Demo: *Thirty-Three Cranes* (60.0 s) — Red-crowned cranes in a Hokkaido valley, one scratchboard take, counted back from 33 to 1,927.
- Uses: Journeys, Wildlife, Landscapes
- Look: A three-dimensional world rendered as a scratchboard print, ink and paper with one red, crossed by one unbroken camera move. Depth, weather and light are all cut lines; the camera travels through the print instead of the print being turned page by page. References (grammar only): wood engraving and scratchboard illustration (tone made by the width of parallel cuts), Japanese shin-hanga landscapes (layered planes of m
- Essence: Only ink, paper and one red. / Tone is cut, not shaded. / Real depth, flat marks. / At least three layers in every held frame: / One continuous move
- Not woodcut (flat printed blocks, a mostly static camera, one block per image). Not ukiyo-e (flat colour fields, no depth travel). Not a toon-shaded 3D game (no smooth shading, no gradients, no specular). Not a pencil sketch (no hatching that follows form loosely; every line is a knife cut with a bl
- Palette: #16171b #ede5cd #c4332b #dfa443
- Tech: Canvas, shader, three.js
- Type: Noto Serif SC
- Camera: Low glide over water or snow → speed, intimacy with the ground; foreground marks rush past; Hold on a prop with words, long lens → reading time inside the take; Pass through a structure (bridge, gate, arch, tunnel) → a threshold, a change of time or light; Locked frame → a document, a comparison, a count; Rise and pull back to the opening angle → the place again, changed
- Native moves: The sky carved open. (fits: a factory's first shift; the first day after a war; a city's lights coming on in reverse at dawn.) | One red waking. (fits: poppies opening on a hillside; lanterns along a river; the first lit windows of a rebuilt street.) | Through the steam. (fits: a ship into fog and out at a harbour; a train through a tunnel's smoke; a balloon through cloud.) | The same place printed again. (fits: a coastline retreating; a forest replanted; a village growing into a town.) | Words cut into the world. (fits: a flood mark on a wall; a ship's name on the hull; a record on a mountain hut.) | A plate of type in the sky. (fits: a title over a skyline; chapter names over a sea; a dedication over a valley.)
- Sound: Three layers. **The world:** the matter of the place (water under ice, frost cracking, wind in three weights, wings, steps on snow, small animal sounds). **Th
- Pitfalls: Close-ups expose the flat shading.; Empty paper.; Grey sludge.; Sliding lines.; The road look.

### 34 Pop Art · `pop-art` · Print & Printmaking
- Demo: *The Same Banana* (52.0 s) — Almost every banana in the shops is one plant, copied: a wall of identical prints, an old banana eaten black by dots, and a wave of colour that turns into many bananas.
- Uses: Everyday-object explainers, Brand and product posters, Small data stories
- Look: Sixties screen-print and pop-art poster language used to tell something: Ben-Day dots fixed to the paper, heavy black key lines, flat red, yellow and blue, plates that never quite register. Every frame is one whole printed poster; the camera pushes into the dots, pulls back to the wall of prints, and moves through the shapes of the print itself. References (grammar only): 1960s silkscreen editions (the same image rep
- Essence: A printed object, not an illustration. / Dots live on the paper. / Repetition is meaning. / Whole-frame posters. / Telling, not a comic.
- Not Halftone Dossier (cream archive paper, soft colours, characters), not Risograph Print (pink/blue/yellow soy inks overprinting into new colours), not Silkscreen Travel Poster (scenic places in flat layered colour, no dot screen), not Swiss Motion Graphics (grid type with no printed image), and no
- Palette: #E4232B #FFD21F #1E62B0 #141414 #F8F2E2
- Tech: Canvas, WebGL, shader
- Type: Anton
- Camera: Pull from one print to a wall of copies → sameness, quantity, mass production; Push into a round shape, match-cut to another round shape → one thing is part of another; Through a hole in a printed letter or number → passing into another time or chapter; Lateral track along a long print → sequence, growth, a line of things; Push to fill the frame with one tile, then flip it → a substitution, a turn
- Native moves: Dot pull. (fits: the pixels of a famous photograph; a skin tone that turns out to be a face; a crowd that turns out to be one p) | Stamped copies. (fits: factory output; viral copies of a post; identical houses in a suburb.) | Plate-by-plate print. (fits: a product launch; a new version; a portrait assembled from its parts.) | Dots as data. (fits: a drought across farmland; inflation across a shopping list; a rumour across a city.) | Colour wave. (fits: diversity; a team; a market opening up.) | Through a letterform. (fits: a year; a score; a price.) | Mosaic echo. (fits: many faces making one face; many cities making a country; many small donations making one building.)
- Sound: The print shop is the foley: squeegee drags (band-passed noise), stamps (low thump plus a paper slap), paper whooshes for camera moves, a card flick for every
- Pitfalls: It turns into a comic.; Dots in screen space.; Moiré in wide shots.; Dirty paper.; Same-colour collisions.

### 35 Vintage Engraving Collage · `vintage-collage` · Print & Printmaking
- Demo: *The Inverted Jenny* (52.0 s) — A 1918 airmail sheet printed with its plane upside down: bought for $24, cut up and scattered, and number 66 is still missing.
- Uses: The history of an object, Magazine-style explainers on ideas and society, Archive and collecting stories
- Look: A magazine collage made on a paper table: public-domain engravings, stamps, old photographs and printed ephemera are cut out with a white paper margin and laid over torn sheets of flat colour, and the pieces move like cut-out animation, on twos, with paper thickness and real shadows. Numbers are drawn as our own "data engravings": engraved lines that swell with the value. References (grammar only): Terry Gilliam's cu
- Essence: Real printed matter, cut by hand. / Flat torn colour behind it. / It is paper on a table. / Cut-out motion. / Our own addition: the data engraving.
- Not Halftone Dossier (that one is a case file of documents; here the printed matter is cut free and performs), not Woodcut Print or Copperplate Engraving (we never re-engrave the whole frame; engravings arrive as found pieces), not Paper Pop-up Book (no 3D folds or depth stages), not a scrapbook sli
- Palette: #ECDFC2 #F6EEDB #221C17 #C65F3A #2F7F7A #E1AB3B #C8463F #2F5D8C #B49D78
- Tech: Canvas
- Type: IM FELL English roman, Courier Prime, Noto Serif SC
- Sound: Paper foley for every piece: slides (band-passed noise with fibre grain), pats when a piece lands, slaps for type, flutter for flips and wings, scissors snips
- Pitfalls: A cut-out without a margin or shadow reads as a digital sticker; one with a fat, even ma; Shadows from different light directions, or shadows that do not change with height, flat; Smooth scaling, fades and easing curves that never overshoot read as software, not paper; Too many pieces: one subject per frame, about twenty flying pieces at most, leave the bo

### 36 Swiss Motion Graphics · `swiss-motion` · Graphic & Type
- Demo: *Five Rules for a Poster* (44.0 s) — A concert poster lays itself out by five Swiss design rules; the fifth is to break just one.
- Uses: Brand identity, Events, Design education
- Look: International Typographic Style in motion: a modular grid, one typeface, one signal colour, and movement as exact as a printing press. References (grammar only): 1950s–70s Zurich posters (Müller-Brockmann, Hofmann, Gerstner, Crouwel) for the grid, flush-left type, scale contrast and "designing programmes"; modern identity systems in motion (Experimental Jetset, Pentagram) for snaps on the beat. Never copy a specific 
- Essence: Pure 2D graphic design animated on a grid / Every element snaps to the grid, every move lands on a beat, nothing bounces. / Rigor with one exception / Extreme scale contrast
- Not a keynote (no gradients, no glow, no device renders), not kinetic typography for a lyric video (words don't fly, spin or bounce), not data visualisation (bars have mass as graphic form, not as charted quantities, unless the grid gives them that meaning), not a Bauhaus pastiche of primary shapes.
- Palette: #EAE9E5 #FFFFFF #111111 #E30613 #F2F0EA #141414 #FF5A00 #E9ECEF #0B0B0B
- Tech: Canvas
- Camera: Hard pan by one page or column → the next step in a system; Rotate 90° and stop → the same thing read another way; Pull out to a wall of artifacts → one programme, many outputs; Push into one module → detail; the unit of the system; Grid extends past the page → the system is bigger than the artifact
- Native moves: The grid means something. (fits: a building's floors and rooms; a week's timetable; a city's districts.) | Snap = beat. (fits: a product's feature list; the steps of a recipe; a countdown.) | Programme. (fits: a brand identity; a typeface family; a set of stamps.) | Extreme scale contrast. (fits: a record statistic; a year; a price.) | The exception. (fits: an inventor; an outlier in the data; a rebel employee.) | Knife cut. (fits: budget cuts; editing a text; removing a feature.) | Re-flow. (fits: a team reorganised; traffic after a road closes; a layout adapting to a phone.)
- Sound: **Music with a grid of its own**: a steady pulse whose subdivisions give snap durations. Options: motorik / krautrock kit and bass, minimal techno, marimba or
- Pitfalls: Too many thin columns look like a chart → fewer, wider modules.; A "better" composition that isn't obviously better → one strong diagonal with long/short; Rotating and labelling at once reads as noise → rotate, hold, then add labels.; Merged bars show seams after rotation → overdraw 1 px.

### 37 60s Spy Title Sequence · `spy-titles` · Graphic & Type
- Demo: *The Velvet Cipher* (44.1 s) — Opening titles for an imaginary 1964 spy film: a chase for a stolen key until the shapes lock into the title.
- Uses: Title sequences, Event openers, Trailers
- Look: A cut-paper, four-ink opening title sequence for a film that never existed: silhouettes move through sets built out of the credits themselves, every brass stab is a cut, and a title is assembled from the pieces. References (grammar only): Saul Bass's titles for *North by Northwest*, *Anatomy of a Murder* and *Vertigo* (flat opaque inks, abstraction down to silhouettes, type as structure); the 2002 homage by Kuntzel +
- Essence: Flat, opaque inks on paper / Hand-cut edges / Abstraction down to silhouettes / Typography is the picture's structure / Music cuts the picture
- Not flat vector motion graphics (the edges are cut, the paper is physical), not a halftone print style (no dots), not a Swiss grid (diagonals, jaunty type, playful), not a spy parody with gadgets and gun barrels.
- Palette: #1b1714 #efe4c9 #d23a22 #e2a52a #161a22 #ece6d6 #1f8a8a #f07a28 #f3d6cc
- Tech: 
- Type: League Spartan 600
- Camera: Lateral tracking, one screen direction → pursuit; momentum; Hard cut on a brass stab → punch; a new location; Graphic match cut (same shape, same position) → rhyme; acceleration; Locked single shape on a flat ground → mystery; an icon; Silhouette against a giant circle → the hero moment
- Native moves: Type is the set. (fits: a conference programme as a city; a menu as a restaurant; team names as a stadium.) | Credits are rhythm. (fits: a product's features; a festival line-up; an award's nominees.) | Graphic match cuts. (fits: a coin → a planet → a clock; a gear → a wheel → a sun.) | The diagonal grid. (fits: a puzzle solved; a team forming; a logo assembled.) | Silhouette puppets. (fits: a heist; a courier on a deadline; a detective.) | Stop-time gag. (fits: a near miss; a double take; a price reveal.) | The object of the chase is the title. (fits: a product launch; a book's name; a birthday name.)
- Sound: **1960s spy big band**: stacked staccato trumpets and trombones in octaves with crash (the stab), surf guitar low-string twang through a spring reverb, walkin
- Pitfalls: Every internal piece outlined with a gap looks like a mannequin diagram → merge pieces i; A `clear()` that resets the transform silently kills the camera.; A figure fully hidden behind a letter reads as "nobody there" → let hat, nose and accent; A credit only ever seen partially is uncomfortable → always open wide on the full line.

### 38 Art Deco · `art-deco` · Graphic & Type
- Demo: *Midnight at the Starlight Hotel* (58.4 s) — A grand hotel, 1930: a bellboy races lifts and revolving doors to deliver one letter before midnight.
- Uses: Luxury & hospitality, Galas, Invitations
- Look: Black lacquer, engraved gold line and airbrushed geometry: a 1930s poster that moves. Every composition has a centre axis, transitions open or close along it, and light arrives as bulbs switching on one by one. References (grammar only): **A. M. Cassandre** posters (giant geometry, steep perspective, airbrush inside hard edges); **Chrysler Building / Rockefeller Center ornament** (setbacks, sunbursts, chevrons); **Bu
- Essence: 
- Not a gold-foil slideshow (things move and have volume), not Art Nouveau (no whiplash curves, no flowers), not a flat vector poster (volumes are airbrushed and rimmed), not a 60s spy title (no silhouettes on flat colour).
- Tech: Canvas
- Camera: Leaves sliding shut over the live shot → a door closing on a moment; Extreme low-angle Cassandre tilt → scale and aspiration; Architectural section (pull out to a cutaway of the whole building) → progress through a structure; Busby Berkeley overhead, mirrored and rotating → people become pattern; Push-in on a dial, medallion or clock → the number is the plot
- Native moves: Counted light. (fits: the countdown to a product launch; the letters of a city name lighting as a train arrives; votes tallied into ) | Threshold doors. (fits: the departments of a company; the rooms of a museum; stages of a career.) | Machine kaleidoscope. (fits: a team becoming a logo; gears of a supply chain; a choir becoming a clock.) | Dials carry the plot. (fits: a funding thermometer; the altitude of a climb; a stock ticker at the opening bell.) | The architectural cutaway. (fits: data moving through a server stack; a letter through a post office; a skier down a resort.) | Sheen sweep / draw-on. (fits: unveiling a trophy; a map route; a signature on a treaty.) | The one colour. (fits: the one product among competitors; the patient among doctors; the new idea in an old firm.)
- Sound: **Symphonic jazz of the 1920s–30s, not a 60s big band.** Options: stride or concert piano, clarinet (trill; a glissando by time-varying resampling of a long n
- Pitfalls: Bulb signs from glyph skeletons break on curves (G, S, R): Zhang–Suen staircase pixels f; A generic cartoon character looks pasted in → characters are deco (§2).; Fish-scale reads as brickwork → lower half-circles row by row, each overlapping the prev; Door leaves over a flat "interior" read as a blank frame → draw only the leaves, closing

### 39 Pictogram Motion · `pictogram-motion` · Graphic & Type
- Demo: *Left Behind* (50.0 s) — A yellow umbrella left on a bus waits out a sunny day on the lost-property shelf, then opens with 312 others when the storm comes back: objects, vehicles, weather and signs as beat-locked geometric pictograms.
- Uses: Public services and city stories, Brand and event identity films, Explainers told through signs and objects
- Look: A beat-locked film built from three things only: a **square-grid "core graphic"** of circles, half-discs and tiny patterned cells whose rows slide past each other; **geometric pictograms** (objects, vehicles, weather, signs, and a disc-headed figure when one is needed) made of round-capped bars, discs and capsules; and **bold bilingual type** that slides up out of masks. Every cut lands on a drum hit. References (gra
- Essence: 
- Not an isometric infographic (no depth, no 3D), not Swiss motion graphics (the pictograms and the pattern carry as much as the type), not a cartoon (pictograms never emote, figures have no faces), not a data film (numbers are labels, not charts).
- Tech: Canvas
- Type: Inter Tight, DM Mono
- Camera: Lateral track with a one-screen whip per beat → one continuous family, momentum; Slow drift along a row → calm, browsing; Vertical scroll by grid rows → ranking, depth, descent; Push into one motif cell until it becomes the next frame → zooming into a part; Pull back to a tiled wall of items → the whole set at once
- Native moves: One card = one item. (fits: every tool in a workshop; every station of a subway line; every dish of a regional cuisine.) | Chapter = colour. (fits: instrument sections of an orchestra; food groups; departments of a company.) | One verb per item. (fits: yoga poses; kitchen techniques; jobs on a construction site.) | Pace ladder run. (fits: four knife cuts; the bones of a hand; weekday routines.) | Long take down a track. (fits: the steps of a recipe; checkpoints of a marathon; stages of a rocket launch.) | Count-up slam. (fits: tonnes recycled; members of a club; years of a company.) | Icon wall. (fits: a summary of a year; a periodic table of habits; a team roster.)
- Sound: **Type and music can carry the film alone**; a voice is optional, calm, one or two lines per chapter.
- Pitfalls: Figure environments spread into the text column → render the figure layer into its own b; Cream on light hues fails contrast → dark type and dark figures on light hues; their dis; The sun disc vanishes on the dark neutral → use a lighter tone for it.; Pattern canvases are large and seeded per card → cache with a bounded LRU; an unbounded

### 40 Bauhaus Shapes · `bauhaus-shapes` · Graphic & Type
- Demo: *COMPOUND* (52.0 s) — One dot doubles every ten years: 128 after seventy, 6.02 without compounding, and the last ten years are worth all the rest.
- Uses: Finance and economics explainers, Mechanisms and principles, Titles and chapter cards
- Look: An explainer told only with circles, squares, triangles, arcs and straight lines, set in opaque colour on a light, matte paper. Every shape is a quantity drawn to scale (area is the amount), the shapes are the characters, and type only names them. A thin construction grid lays out each scene before anything lands, and folds away when it is done. References (grammar only): the Bauhaus preliminary course (Itten, Albers
- Essence: Shapes are amounts. / Shapes have roles. / Point → line → plane. / The grid is visible. / Few words, large.
- Not Swiss Motion Graphics (there type is the material; here type is a label and the shapes carry the meaning), not Mid-century Cartoon (no characters, no faces), not Data Storytelling (no axes, ticks and legends as chrome: a ruler appears only when it measures something), not a slide deck (no header
- Palette: #F8F7F3 #0E9F7A #2138C8 #F4E04D #D5DCEE #161C3A #F5E8E1 #E9476B #3552E8
- Tech: Canvas
- Type: Jost, Noto Sans SC
- Sound: Score: light tuned percussion and plucked strings (marimba, vibraphone, kalimba, harp, pizzicato) on a steady grid; chords land with each completed shape.
- Pitfalls: A dark ground or large dark areas: the style turns heavy; ink is for line and type only.; More than one field per frame, more than six colours, any gradient or drop shadow.; Proportions bent for looks: the areas must match the numbers, or the film says something; Text crossing construction lines or tangents: move the label, or end the line where the

### 41 Scale Zoom Explainer · `flat-space-explainer` · Graphic & Type
- Demo: *The Long Way Down* (52.0 s) — A little probe whose eye is a zoom lens fires a dotted sight line at each next stop and takes us from the Milky Way down to a virus.
- Uses: Science explainers, Scale and size, Classroom
- Look: Solid flat shapes on a deep night-blue ground, each with one shade step and hard-edged ring "glows", drawn to true scale inside each frame, guided by a small character who is the camera's own lens. A continuous change of scale carries the viewer through orders of magnitude while a scale ribbon in the corner reads the field of view. References (grammar only): mid-century educational posters and flat vector science ill
- Essence: Flat and opaque / Glow is two hard rings / True scale inside each frame, a readout for the camera / A guide with a lens for an eye / Next-stop ring
- Not Isometric Infographic (no isometric projection, no dioramas), not Data Storytelling (no charts on paper), not a 3D soft-body render (no rim light, bloom or depth of field), not Sci-fi Hologram HUD (no glowing wireframes), not a keynote (no header bars, centred stacks or page turns).
- Palette: #1D2052 #252A63 #30367C #4D7CFE #3A5FD9 #3FD8AE #22B38C #FF6B5E #E14B45
- Tech: SVG
- Type: Jost, Noto Sans SC Bold
- Camera: Pull back from an extreme close-up → revealing who and where; Slow push with a 2–5 % creep → attention, reading time; Tracking with a moving thing while pulling out → travel, duration; Frame within frame (a magnifier inset) → a detail too small for the scale; Shape match (a small dot becomes the next subject) → the same thing at two scales
- Native moves: The sight line. (fits: the distance from a city to its water source; a nerve signal; the route of a migrating bird.) | Through the ring. (fits: a country to a city; a city to a building; an organ to a tissue.) | True size, at last. (fits: a microchip; an ant; a snowflake.) | The scale ribbon summary. (fits: the ages of the Earth; the sizes of particles; a history of computing power.) | Inside the lens. (fits: a look into a cell; a peek inside an atom; switching from a map to street level.)
- Sound: **Tuned percussion and plucks**: vibraphone (soft and bowed), glockenspiel, marimba, xylophone, harp, hand chimes; pizzicato strings and double bass; nylon gu
- Pitfalls: Readable scale; The guide's size; A flat face; Light grounds; Overshoot of a pull-back

### 42 Text Flash Cuts · `text-flash-cuts` · Graphic & Type
- Demo: *Behind You* (46.2 s) — A letter, a phone call, a wall of windows, thirteen steps: the girl who told him not to look back is always one step closer, until she turns her head.
- Uses: Suspense & drama trailers, Title sequences, Manifesto films · NEEDS: image-generation
- Look: Avant-garde TV anime in the manner of the early-2000s "text frame" school: full-screen heavy Mincho title cards cut in for two to nine frames, architecture reduced to symbolic geometry, a red-black-white palette, characters as silhouettes or extreme close-ups, and the signature over-the-shoulder head tilt. Painted characters come from image generation; everything else (cards, buildings, rain, cuts, inversions) is cod
- Essence: Type as picture. / Symbolic architecture. / Flat characters in three states only
- Palette: #d4162b #0a0a0c #f2efe8 #8d8a84 #d8d4cc #26262a #1b1b1f
- Tech: Canvas, image generator
- Camera: Extreme offset: subject at one edge, half the frame empty → isolation, something missing; Hard push into one element of a grid (a locker, a window) → this one, out of many; Lateral track along an orthogonal wall → searching, passing time; Beat-locked step push (the camera jumps one step per beat) → effort, climbing; Low angle from below a figure at the top of a space → power, the end of a path
- Native moves: Flash card (fits: a countdown; a list of demands; a word that interrupts.) | Speaker rail (fits: a phone call; a confession; a two-hander argument.) | Chapter card (fits: a series trailer; a manifesto in parts; a product in four promises.) | The head tilt (fits: a reveal; a challenge; a brand mascot's "look".) | Symbolic architecture (fits: a school; an office tower; a city at night.) | Stepping approach (fits: a deadline; a rival; an incoming storm.) | Fragment insert (fits: a clue; a touch; a lie.) | Multi-panel faces (fits: surveillance; a split personality; many fans.) | Count-up acceleration (fits: a launch; floors of a building; days until.) | Object on a solid field (fits: a product; a clue; a keepsake.)
- Sound: **Instruments**: harpsichord ostinato in 16ths, contrabass and cello pizzicato, a woodblock as a clock, glockenspiel for a lullaby motif, violins tremolo at a
- Pitfalls: RGB inversion turns red cyan → red-black swap (§3).; A large head rotation shows a gap at the neck → only rotate far while the figure is a si; A black silhouette in a black doorway disappears → doorways are white.; A half-body image standing in a long shot "breaks at the waist" → generate a full-body b

### 43 Silhouette Rhythm · `silhouette-rhythm` · Graphic & Type
- Demo: *Half a Beat* (49.0 s) — A flock of flamingos moves on every beat, and one young bird is always half a beat late; the ripples the others left on the water teach it the beat.
- Uses: Music videos, Sports and team films, Nature and festival openers
- Look: Pure black silhouettes against a saturated sunset, changing pose on every beat; on the key beat everything freezes and only the sky keeps moving. The water is the second canvas: reflections, ripples and back-lit droplets. References (grammar only): beat-locked silhouette commercials of the 2000s (flat black figures, every pose and cut on the beat); Lotte Reiniger's silhouette films (acting in profile, the outline car
- Essence: The figure is one black shape. / There is always light behind it / Poses land on the beat / The freeze / The sky is the clock
- Not Shadow Puppetry (no visible rods, no paper texture, no lamp behind a screen), not Paper-cut Lightbox (no layered paper, no inner light), not Red Paper-cut (no ornament inside the shape), not a sunset stock photo (the figures act, on a grid).
- Palette: #090307 #FFF6DC #FFB347 #FC4D2B #E0245C #380A52 #1A083D
- Tech: Canvas, shader
- Type: Anton, Barlow Condensed, Noto Sans SC
- Camera: Low lateral track at water level → a group moving together, legs and splashes; Side view, slow pan → a sequence happening in order; Whip pan with directional blur → a sudden change of attention; High wide, slow pull back → scale and solitude; Locked medium → the beat itself, counted
- Native moves: The beat in unison. (fits: a team where one player finds their timing; a choir; a production line with one machine out of step.) | The cascade. (fits: a relay; a domino of decisions; a crowd standing up for an anthem.) | The beat written on the water. (fits: a trail to follow; a training plan; a song's rhythm shown as a path.) | The freeze with the sky still moving. (fits: a record jump; a goal; a wedding kiss; the last note of a show.) | The comic freeze. (fits: a blooper; a failed first attempt; a punchline.) | The line across the sun. (fits: a caravan; a migration; a team walking out.) | The black wipe. (fits: a change of place; a jump in time; a reveal.)
- Sound: **Instruments**: tuned wood and metal percussion (marimba, kalimba, vibraphone, glockenspiel), plucked bass, a dry kit, claps and shakers; strings only for he
- Pitfalls: Black on dark.; Merged shapes.; Unreadable spread shapes.; Puppet humans.; Tiny subject in the wide.

### 44 Blueprint · `blueprint` · Line Diagrams
- Demo: *Patent Pending: The Cloud Catcher* (46.7 s) — An inventor's blueprint draws, explodes and assembles a cloud-catching machine, and its revision cloud starts to rain.
- Uses: Engineering, Hardware launches, Tech explainers
- Look: Engineering drawings that come alive on a sheet of cyanotype paper: white technical line work on Prussian blue, drawn in drafting order, with annotations that move. References (grammar only, never copy): the moving technical drawings in Prologue Films' *Iron Man* (2008) end credits, Leonardo's *Codex Atlanticus* pages, 19th-century US patent drawings (Fig. 1 / Fig. 2, part balloons, fine-line shading), the automaton 
- Essence: The whole film happens on one sheet of blueprint paper / White line work on uneven Prussian blue / A 2D line-drawing language / Rigorous convention carries the tone / The designed thing is the character.
- Not Hologram HUD (no glowing wireframe, no 3D orbit), not Whiteboard (no marker on white), not Copperplate Engraving (no burin tonal hatching as the whole look).
- Palette: #18336B #2A58A6 #E7F0F9 #0D1116 #3A6DA8 #5B8CC4 #0F2350 #1D3F80
- Tech: WebGL, shader
- Type: Architects Daughter, B612, Allura
- Camera: Medium on a figure, subject ~80 % of height, sky on one side → the design being drawn; Track along a path of force (chain, pipe, wire, beam) → cause and effect; 2× close-up cut on a downbeat → the mechanism's heart; Locked-off, hold a beat → deliberation; Oblique depth factor 0 → 0.5 → the flat drawing "turns" and gains thickness
- Native moves: Drafting order. (fits: a bridge; a violin; a kitchen renovation.) | Live annotations. (fits: a heart valve; a folding bicycle; a rocket stage separating.) | Fig. numbers as transitions. (fits: versions of a product; phases of a construction; a recipe's stages.) | Projection as camera. (fits: a floor plan becoming a building; a circuit board; flat-pack furniture.) | A symbol made real (fits: an invention finally working; a city plan becoming a street; a dream becoming a plan.) | Cyanotype and water. (fits: a flood-defence design; grief; a harbour wall.) | The title block as story. (fits: a rejected permit; REV. 1–5 of a city; an approval after years.)
- Sound: **Contrapuntal, mechanical music**: harpsichord, bassoon, strings spiccato, harp, celesta, music box, clavichord, a small wind ensemble. Imitative lines (an i
- Pitfalls: Main figure near the sheet edge; Upward explosions hit the header; Subtitles on the ink buffer; An object darkened by its own shadow; Per-lobe shading on a blobby shape reads as grapes

### 45 Isometric Infographic · `iso-infographic` · Line Diagrams
- Demo: *From Bean to Cup* (58.8 s) — A coffee's journey from the plantation to your hands, across one isometric world.
- Uses: Process explainers, Supply chains, Annual reports
- Look: A system diagram comes alive: an isometric diorama of flat three-tone blocks, thin ink labels and Isotype numbers, where things open up to show their insides and the numbers are drawn, not stated. References (grammar only): *Monument Valley* (true-isometric architecture, flat colour blocks, three fixed tones per face, a camera that pans and zooms but never breaks the projection); *SimCity 2000*-style cutaway dioramas
- Essence: Flat, true isometric. / Infographic furniture is part of the picture / Numbers are built from icons / A diorama
- Not low-poly 3D (no perspective, no lighting beyond three face tones), not a flat 2D explainer (everything has isometric depth), not a blueprint (colour blocks, not line drawings on blue).
- Tech: Canvas
- Type: Jost
- Camera: Hold wide + circular inset → the system and the individual together; Push through nested cutaways → a fall into scale; finding one thing among millions; Fast log pull-out → release; the big picture after a detail; Locked frame while things accumulate → a system filling up; overload; Lateral follow over emptiness → a breath; distance
- Native moves: Cutaway. (fits: a heart's chambers; a server rack; a beehive.) | Isotype number. (fits: votes in an election; litres of water per product; users of an app.) | Focus + context. (fits: one patient in a hospital; one packet in a network; one tree in a forest.) | Frame within the frame. (fits: a chip on a circuit board; a worker's hands; a crack in a bridge.) | Scale reveal. (fits: how a city is powered; a school's day; a festival site.) | Tracked subject. (fits: a letter through the post; a drop through a water plant; a vaccine dose.) | Strata cross-section. (fits: a mine; an archaeological dig; a building's floors.)
- Sound: **Music**: acoustic and light: kalimba, marimba, nylon guitar, pizzicato, woodblock and hand percussion (shaker, bongo, cajon), upright or synth bass, glocken
- Pitfalls: Newell normals depend on vertex order: faces get culled as back faces → give every face; Painter sorting breaks on composites → draw them as one ordered item; add depth bias for; Semi-transparent moving solids look like ghosts → motion only, no alpha.; A hull or wheel touching the wrong surface reads as an accident → leave visible clearanc

### 46 Exploded Teardown · `teardown` · Line Diagrams
- Demo: *21 Keys, Opened* (38.8 s) — Half an open-source keyboard comes apart in one orbit, down to the chip, then closes with its real dimensions.
- Uses: Hardware launches, Product pages, Spec explainers
- Look: A real product, built from its own engineering files (CAD, PCB layout, bill of materials), lit like a studio packshot and taken apart in front of the camera: the layers lift on one axis, the camera travels between them, every part is named with the numbers its files contain, and it closes again into one object. References (grammar only): hardware-launch exploded films (layer stagger, orbit timing), repair-guide teard
- Essence: the object is real and exact / it is shown apart / it is photographed, not drawn / the numbers live on the object / the camera never stops travelling
- Palette: #34363a #0d0e10 #f1efe9 #ff6b3d
- Tech: three.js
- Camera: Grazing macro dolly → touch, material, finish; Dive between layers → being inside; Slow push on one still part → the part that matters; Rise through the stack → one subsystem to the next; Fast pull back → return, synthesis
- Native moves: The wave lift. (fits: battery cells; solar tiles; the drawers of a modular shelf.) | Inside the gap. (fits: the back of a logic board; the inside of a drone arm; the underside of a sensor module.) | The leader that lands on the part. (fits: a pressure sensor in a shoe; a gasket in a waterproof case; a motor driver.) | Dimensions drawn on the thing. (fits: the thickness of a laptop lid; the footprint of a router; the bore of a valve.) | One real motion. (fits: a camera shutter; a buckle; a folding hinge.) | Lights on inside. (fits: status LEDs; a backlit display; an indicator ring.)
- Sound: Instruments: tuned mallets (marimba, vibraphone, glockenspiel, glass), a round bass, a short synthetic kick and small dry percussion. Precise and dry outside 
- Pitfalls: Invented numbers.; Mixed-up revisions.; Panelised boards.; Zero-length edges.; Overshooting camera splines.

### 47 Line-Art Cutaway · `hardcore-info` · Line Diagrams
- Demo: *Where Is Your Phone's Antenna?* (52.0 s) — A phone loses signal when held by the corner; taken apart, its metal frame turns out to be the antenna, cut into pieces your hand can bridge.
- Uses: Hardware explainers, Product engineering, Science education
- Look: A real-sized object, modelled in 3D and traced live into a black-line technical drawing on warm white paper: it turns, comes apart, is cut open and is flown into, while numbered leaders, dimension lines and section hatching stay attached to its parts. One single accent colour belongs to the one path the film explains (a signal, a current, an airflow). References (grammar only): textbook and patent drawings (line hier
- Essence: everything is line on paper / the lines have a hierarchy / one accent, one meaning / the words are attached to the object / the object is a real, sized model
- Palette: #F6F5F0 #141414 #5A5955 #FBFBF9 #EDEDEA #DCDCD8 #BCBCB8 #4A4A49 #FF4D1A
- Tech: shader
- Camera: Slow push to a detail → attention, a symptom; Orbit under or around → the hidden side; Tip-over plus crane up while layers lift → the whole, its order; Tracking the accent's head → following a process; Dive into a gap until a material fills the frame → scale change, "inside"
- Native moves: Section sweep. (fits: revealing an engine block; showing the layers of a road; opening a heart valve model.) | Lift on the beat. (fits: a laptop's internals; the strata of a glacier core; a building's floors.) | The one-colour path. (fits: power from a socket to a motor; air through a heat pump; a nerve signal to a muscle.) | Dive through a gap. (fits: the grille of a speaker; a crack in a dam; the gap of a disk brake.) | Magnifier cross-section. (fits: a weld seam; the layers of a solar cell; the gasket in a tap.) | Ruler at model scale. (fits: a raindrop against a sensor pixel; tyre tread against a legal minimum; a cable bend radius.) | Title block. (fits: an end card; a chapter card; a spec summary.)
- Sound: Score: tuned mallets and plucks — vibraphone (hard mallets for pulses, bowed for pads), glockenspiel, harp sweeps, pizzicato or jazz bass — plus a very quiet 
- Pitfalls: Uniform line width; Crawling and flickering small parts.; Coplanar touching parts draw no line; A 2D anchor on a hidden part.; Render targets cached at one size.

### 48 Color-Coded Mechanism · `precise-mechanism` · Line Diagrams
- Demo: *Three Systems Keep the Time* (52.0 s) — A watch with no battery is cut open: its three systems are dyed one by one, the train races when the escapement is pulled out, and one slowed tick lets it all out again.
- Uses: How machines work, Product and engineering explainers, Science teaching
- Look: A real mechanism built in 3D and coloured like an anatomy plate: a pale ground, one flat colour per subsystem, the part being explained in a single accent. The machine runs truthfully (true ratios, true rates, true physics), and the camera cuts it open, explodes it by system and follows the force through it. References (grammar only): anatomical atlas plates (one colour per system, colour as the legend); technical dr
- Essence: Colour is the structure. / Soft cel, own-colour outlines. / The machine is true. / Cut, explode, follow. / One thing to read at a time.
- Not Exploded Teardown (no product photography, no materials, no real-brand object), not Blueprint (light ground, filled solids, not line-only), not Isometric Infographic (a perspective camera that moves through the object, not a fixed diorama), not Glass Product Render (opaque, matte, no refraction)
- Palette: #F3F0EA #DDD8CF #25282D #E6B94F #79B09F #8A97D4 #E8472A
- Tech: SVG, shader
- Type: Inter, IBM Plex Mono, Noto Sans SC
- Camera: slow orbit around the object → volume, that it is real; crane down through a cut → entering the inside; low tracking shot skimming over the parts → following the force or signal; locked overhead → reading and comparing; side view of an exploded stack → the systems as layers
- Native moves: Dye by system. (fits: the power path in a drone; the signal chain in a radio; the blood route in a pump.) | Section with hatching. (fits: a valve body; a camera lens barrel; a lock cylinder.) | Explode by system, remove one layer. (fits: a brake without its caliper; a router without its clock; a dam without its gate.) | Follow the force. (fits: a bicycle drivetrain; a heat path in a laptop; water through a turbine.) | True slow motion of one contact. (fits: a shutter curtain; a ratchet pawl; a relay closing.) | Parameter drag. (fits: aperture vs depth of field; gear ratio vs speed; tension vs amplitude.) | Whole object, still cut open. (fits: an engine in its car; a heart in its chest; a server in its rack.)
- Sound: **Foley from the mechanism**: metal ticks built from three micro-clicks (unlock, impulse, drop) panned to the part; a thin metallic swish for a section cut; b
- Pitfalls: Outline flicker on fine teeth; Wagon-wheel aliasing; Rainbow parts; Plastic or metal look; Labels everywhere at equal weight

### 49 Instruction Manual Art · `instruction-manual` · Line Diagrams
- Demo: *Step Ten* (50.6 s) — Two first-timers build a crib from a flat-pack manual, ten steps on one 45° page; step ten was never in the manual.
- Uses: Assembly and set-up guides, Safety instructions, Product onboarding
- Look: The film is a printed assembly manual: one sheet of off-white paper, black line art in true isometric (45°), flat white parts, faceless people at real proportions, and the manual's own signs (step numbers, parts call-outs, dotted guide lines, flat arrows, magnifier circles, a do/don't box) telling the story. The view never turns; the camera only travels over the page. References (grammar only): flat-pack furniture an
- Essence: One angle: true isometric, orthographic. / The frame is the paper. / Line art with flat fills. / Yellow means "new in this step". / The manual's signs do the explaining / Faceless people at real proportions
- Not Isometric Infographic (no coloured diorama, no data panels), not Isometric People Scene (no painted scene, no faces), not Blueprint (dark ground, technical dimensions), not Exploded Teardown (no rendered product, no photoreal materials), not a slide deck (no header bars, centred titles or page t
- Palette: #F4F1EA #1E1D1B #FFFFFF #ECE8DF #DCD7CC #F7D35A #F2C230 #DEAA1F #CFCBC2
- Tech: 
- Type: Inter 700, Noto Sans SC 500
- Camera: Pan or whip along the page to the next step → progress; Tilt to the next row, the step number entering first → a new stage; Locked frame on a do/don't box → judging; Push through a shape (the ✓ cell, a magnifier circle) → going into the detail; Shape-matched cut (a bolt head → a round knob) → jumping to the consequence
- Native moves: Parts explosion. (fits: unboxing; a kit's contents; what a product is made of.) | Line art grows. (fits: a step being built up; a scene appearing.) | Arrow-driven assembly. (fits: any fitting, inserting, sliding step.) | New part yellow. (fits: what changed in this step; the one new thing at the end.) | Magnifier circle. (fits: tightening, pressing, a latch, a connector.) | Do / don't box. (fits: safety rules; common mistakes; two ways to hold something.) | Push through a shape. (fits: zooming into the right way; changing scene inside one page.) | The whole page. (fits: a summary; the full procedure at a glance.)
- Sound: A small tidy ensemble that counts steps: pizzicato strings, marimba, glockenspiel, felt piano; one bright note per part landing, rising through the chord.
- Pitfalls: The assembly must be one model with a state table.; Footprints and guide lines come from the same geometry.; Knees bend with the body, not the world.; Kneeling hip height comes from leg length; The far leg is one shade darker

### 50 Pen Plotter · `pen-plotter` · Line Diagrams
- Demo: *8848.86* (49.9 s) — At night under a desk lamp, a pen plotter draws Mount Qomolangma from real elevation data with four pens, and writes its height last.
- Uses: Maps and terrain, Measurements and records, Generative and data drawings
- Look: A pen plotter on a desk draws the subject one stroke at a time: real pens, real ink on paper, real machine motion. Maps, charts and lettering appear as polylines a gantry lays down, with pen changes at a rack, pen-up travel and pen-down ink, and the camera lives on the desk with the machine. References (grammar only): flatbed plotters of survey and drafting offices (HP-GL era pen carousels, multi-pen drafting plots);
- Essence: Every mark is a stroke. / The machine is in the shot. / Machine time is honest. / Information design made by hand. / Few inks, each with a job
- Not Blueprint (no white-on-blue, no CAD chrome), not Data Storytelling (no screen-space charts that grow by tweening), not Whiteboard Explainer or One-line Drawing (no hand, no marker; the line is mechanical, not gestural), not Engineering Briefing Board (the sheet is being made, not presented).
- Palette: #F1ECDF #16161C #763C1A #686662 #CC221A
- Tech: Canvas, SVG
- Camera: Overhead pull-back during jump-cut time-lapse → a whole emerging from strokes; Low angle across the paper → the sheet as landscape; Long lens following the pen → travel, a path, sequence; Locked three-quarter on a panel, slight creep → reading, judging; Insert at the pen rack → a change of subject or voice
- Native moves: Contours growing outward. (fits: a city's growth rings; a heat map spreading from a source; a population density surface.) | The sheet stands up. (fits: a surface chart of rainfall; a sound spectrogram; a stock price landscape.) | Hatching as tone. (fits: flood-risk zones; areas lost to fire; the shadow side of any terrain.) | The path in the accent ink. (fits: a migration route; a delivery round; a river's course.) | The enlarged scale. (fits: successive measurements of a constant; three bids within a cent; record times.) | The pen change as punctuation. (fits: the verdict after evidence; the corrected figure after the old one; today's value after history.) | The hero number in single line (fits: a total; a date; a record.)
- Sound: **The machine is the rhythm**: stepper whine whose pitch follows pen speed, pen-on-paper scratch while the pen is down, the tick of a drop, a servo buzz on li
- Pitfalls: Flying pens.; The carriage hides the work.; Beam shadows.; Thin lines vanish in wide shots; Fat lines in 3D.

### 51 Assembly-Line Diagram · `assembly-line-diagram` · Line Diagrams
- Demo: *The Disassembly Line* (54.9 s) — A body cut open as a factory that runs backwards: a 12:30 sandwich is taken apart station by station, and six hours later it runs for the bus.
- Uses: How a process works, Biology and medicine, Supply chains and pipelines
- Look: A process explained as a factory cut open in elevation: a silhouette (a body, a machine, a building, a city) is sliced like a doll's house into rooms on floors, each room a work station with a machine, a numbered plaque and tiny workers; coloured pipes carry the goods between them, and the colour of a pipe is the legend. The camera rides one piece of cargo through the whole line, and every station starts working the 
- Essence: One line, one direction. / Metaphor per station, said straight. / Colour is the legend. / The cut-away is the frame. / Workers are scale and action.
- Not Isometric Infographic (no isometric or perspective view: everything is a flat front elevation), not Whiteboard Explainer (no hand, no drawing-on), not Exploded Teardown (no 3D parts flying apart), not Blueprint (full colour on paper, not white lines on blue), not a keynote (no slides, no centred
- Palette: #F2ECE0 #1D2030 #24345A #FBF7EE #EE9F87 #E04A2F #F3B23A #2E8D87
- Tech: SVG
- Camera: Push through a door shape → entering the system; Tilt down a chute, slabs wiping past → going down a level; Pull back from a part to the whole floor → the parts working together; Follow one colour → one output's path; Porthole POV (circular mask) → the outside world reaching in
- Native moves: Station starts. (fits: each step of a manufacturing process; each stage of a data pipeline; each department a request passes through.) | Taking it apart into colours. (fits: a mail sack into postcodes; crude oil into fractions; revenue into costs; ore into metals.) | Gatekeeper. (fits: a valve, a rate limit, a queue, a customs desk, a dam.) | Warehouse and clock. (fits: energy storage, inventory, a battery, savings.) | Porthole alarm. (fits: demand arriving, an order, a sensor trigger.) | Follow the colour. (fits: where one product goes; one signal's route; one customer's journey.) | Light the whole line. (fits: the summary of any process; a product's whole life; an ending.)
- Sound: **Score as a production line**: a march on a fixed figure (around 120 BPM) that the stations add to; each line or machine brings in its own voice (bassoon, cl
- Pitfalls: Process diagram, not a story.; Text creep.; Hairlines and blobs at distance.; The silhouette disappears; Spot colours that vanish on the ground.

### 52 1930s Rubber Hose Cartoon · `rubber-hose` · Cartoons
- Demo: *Coffee Cup Chase* (50.0 s) — A coffee cup chases a runaway sugar cube around the kitchen, 1930s-cartoon style.
- Uses: Food & drink, Retro ads, Kids
- Look: Black-and-white hand-inked cartoons where every object is alive and swings to a hot jazz band. References (grammar only): early Fleischer Studios shorts (c. 1930–33) for "the whole world dances", surreal transformation, the bouncing-ball singalong and ink-and-pen framing devices; *Cuphead* for how a modern team finishes the look and scores it with a big band. Never use an existing cartoon character, name or silhouett
- Essence: 
- Not a 1950s flat cartoon (no limited animation, no colour, no graphic backgrounds), not a silent film (the synchronised music is the engine), not a "retro filter" over modern animation (no joints, no rendered shading).
- Tech: Canvas, ffmpeg
- Camera: Hard cut to a face close-up → The reaction is the joke; Trucking pan beside a runner, eased start and stop → Pursuit, momentum; Medium follow shot (character ≈ 1/4–1/3 of the frame height) → Every step is a note; Tilt with a fall or a rise → Gravity as rhythm; Slightly high angle, one unbroken shot → The hazard and the answer in one frame
- Native moves: Everything breathes on the beat. (fits: a factory at shift change; a garden after rain; a city waking up.) | Mickey-mousing. (fits: stairs as a piano; a typewriter as a drum kit; fence posts as a xylophone.) | Rubber-hose stretch. (fits: reaching a top shelf; a long-distance handshake; catching a falling baby bird.) | Transformation. (fits: an idea turning into a product; a problem into a tool; a word into an object.) | The bouncing-ball singalong. (fits: a jingle; a safety rhyme; a slogan to remember.) | The film is a physical object. (fits: a brand reveal; a "the end?" twist; a character escaping the cartoon.) | The ink bottle. (fits: a making-of; a mascot introduction; a lesson about drawing.)
- Sound: **1930s hot dance band / ragtime**: stride piano, clarinet, trumpet (open + plunger-mute "wah-wah"), trombone (smears), tuba oom-pah, banjo on 2 & 4, snare wi
- Pitfalls: Flat grey frames.; Wide shots kill gags

### 53 80s Cel Anime · `cel-anime-80s` · Cartoons
- Demo: *City Lights, 1987* (59.0 s) — A courier girl rides through a rain-soaked neon city to deliver a tape before the dawn launch.
- Uses: Music videos, Game trailers, Nostalgia
- Look: Hand-painted cel animation from the golden age of Japanese OVAs, re-created in code: flat two-tone cels over airbrushed backgrounds, backlit neon, limited-animation timing, played back as a late-80s videotape on a CRT television. References (grammar only): 1980s Japanese OVA and TV cel animation in general (painted-background vs flat-cel contrast, backlit light, held drawings, speed grammar, city-pop openings). Borro
- Essence: Background painting / Cel / Light / Playback
- Tech: Canvas, WebGL, ffmpeg, shader
- Type: Barlow Semi Condensed 600, Dela Gothic One
- Camera: Side tracking, 3–4 parallax layers → steady momentum; Rear view into a pseudo-3D canyon → speed, pressure ahead; Held bust with light bands → speed or tension without animation; Insert with bokeh and a sliding highlight → this object matters; Extreme close-up on eyes → resolve, recognition
- Native moves: Small flat hero in a huge painted world. (fits: a first day in a big company; a child in a museum hall; a lone researcher at an observatory.) | Stillness as drama (fits: an exam result; a goodbye at a gate; an unveiling.) | Backlit light. (fits: a lantern festival; a screen full of code; a lighthouse; stage lights.) | Speed grammar (fits: a sprint final; a data packet crossing the world; a kitchen rush.) | Light-band sweep on a held cel. (fits: a night train; a scanner reading a page; a heartbeat quickening.) | A song as an object (fits: a band's origin; a family memory; a call-in show.) | Tape artefacts as punctuation. (fits: found home video; a rewind to the past; an interrupted broadcast.) | Colour-model change (fits: a day in a shop; a farm's seasons; before/after a renovation.)
- Sound: **Instruments** (city pop, synth funk, anime-opening pop): saxophone or synth-brass lead, FM electric piano with a bell transient, slap bass, chorus-y 16th gu
- Pitfalls: White cels bloom pink → bloom from the emissive canvas; weak, high-threshold bloom on co; Neon bleeds through characters → silhouettes stamped into the emissive canvas.; Black holes in highlights → clamp before S-curves.; Thick rim light swallows thin shapes → 2–4 px offsets.

### 54 Sci-Fi Sitcom Toon · `scifi-toon` · Cartoons
- Demo: *Coffee Run* (57.5 s) — A jaded genius opens a portal just to buy coffee and tumbles through ever-stranger universes.
- Uses: Comedy, Tech brands, Social shorts
- Look: Adult-animation sci-fi sitcom: thick boiling outlines, flat colour, a duo whose reactions don't match, a glowing portal, and one palette per world. References (grammar only): adult-swim-era sci-fi sitcom cartoons (dialogue-driven comedy, reaction close-ups, boiling line, sci-fi hardware as household junk). Borrow the *grammar*, never the characters.
- Essence: 
- Not a kids' cartoon (dry humour, long pauses), not anime (no sparkly eyes), not a vector explainer (lines boil).
- Tech: ffmpeg
- Camera: Hard cut to a close-up → an interruption, a face breaking; Insert extreme close-up of an object → the absurd detail; Reaction close-up → the laugh lives on the face; Tight close-up + short shake on one word → panic; Rush zoom into the portal → swirl wipe → leaving a world
- Native moves: Parallel worlds. (fits: versions of a product; careers you could have had; the same city in five eras.) | Duo contrast. (fits: a veteran and a new hire; a parent and a teenager; an AI and its user.) | Rule of three → machine-gun. (fits: failed prototypes; bad date ideas; tax forms.) | The suspiciously normal world. (fits: the one boring answer that works; a quiet office after chaos; the real customer.) | Dead-air reversal. (fits: a price reveal; a fine print clause; a gift that wasn't wanted.) | Hardware as junk. (fits: a quantum computer used for a grocery list; a rocket to deliver a sandwich; a time machine to fix a typo.) | Callback button. (fits: a catchphrase of a brand; a morning routine; a running complaint.)
- Sound: **Synthesized score, no samples needed.** A **theremin**-like lead (sine + a little 2nd/3rd harmonic, legato portamento ~70 ms, vibrato fading in ~150 ms afte
- Pitfalls: TTS reads hyphen stutters as words: write syllables ("buh, buh-broken"); respell words i; Whisper mis-hears very short clips unless padded with ~0.6 s of silence.; A real interruption: generate the interrupted line *longer* than needed and truncate the; A springy overshoot swallows the actors: gentle back-ease.

### 55 Mid-century Cartoon · `midcentury-toon` · Cartoons
- Demo: *Meet Pip* (40.0 s) — A robot vacuum set up in three steps, told like a 1950s classroom film.
- Uses: Set-up guides, Help centres, How-to
- Look: 1950s flat colour and limited animation for "follow along" films: colour printed a few pixels off its broken ink line, bodies that hold still while hands do the work, abstract colour-block rooms, a calm classroom narrator, and a cool-jazz combo. References (grammar only): UPA's early-1950s shorts (*Gerald McBoing-Boing*, *Rooty Toot Toot*): colour and line on separate cels, geometric people, colour-plane backgrounds,
- Essence: 
- Not the 1930s rubber-hose cartoon (no black-and-white, no bouncing world, no hot jazz). Not a whiteboard explainer: it shows *how to do*, not *why*. The pictures are printed, not written on.
- Tech: 
- Camera: Iris through a medallion → The number *is* the door; Round call-out with a leader line → Context and detail at once; Tilt with a pointing finger → The finger leads the frame; Push into a device, pan along signal rings → Person → interface → device; Iris from a round object into a top view → Circle to circle, function to plan
- Native moves: Off-register colour (fits: museum rules; a bank app screen; hotel check-in.) | Limited animation points the eye (fits: threading a sewing machine; changing a bike tyre; setting a thermostat.) | The round call-out (fits: a dosage on a measuring cup; a torque value on a bolt; a PIN on a keypad.) | The numbered medallion (fits: a pool's five rules; a checklist for a flight; stages of a recycling sort.) | The payoff turns function into ornament (fits: a sprinkler's coverage; a delivery round; a week of medication.)
- Sound: **Music**: an original West-Coast cool-jazz combo: flute or muted trumpet, vibraphone (chords, arpeggios, glissandi, tremolo), pizzicato walking bass, brushes
- Pitfalls: A route that ignores obstacles → follow the product's real rules; flow streamlines bend; A separate nose wedge looks glued on → one open spline from the bridge round the skull,; Thin arms read as sticks from the neck → shoulders at the torso corners, sleeves as a th; Fat-blob fingers turn the hand into a cloud → stroke every part first, fill second (one

### 56 Comic History Cartoon · `comic-history` · Cartoons
- Demo: *One Piece of Paper* (51.0 s) — Alsace-Lorraine changed hands four times between 1871 and 1945: each time someone tore off the paper and pasted a new piece, and the woman living on it never moved.
- Uses: Territorial changes in history, Light explainers on geopolitics, Market share and turf-war stories · NEEDS: image-generation
- Look: Countries are paper puppets joined with brass split pins, standing on a map printed on paper; whoever takes a piece of land cuts a scrap of paper and slaps it onto the map. The whole film is one comic page on a table, a panel per moment, and the camera travels between the panels. References (grammar only): fast comic history explainers on video platforms (personified countries bickering over a map); cut-out paper ani
- Essence: Every change of territory is a paper action. / The map is printed matter. / Countries are people made of paper. / A comic page holds the film. / Comedy, with one serious register.
- Not Paper Pop-up Book (no folds that stand up from a spread), not Isometric Infographic or Data Storytelling (no charts, no clean vector map), not Shadow Puppetry (opaque colour, not silhouettes), not Mid-century Cartoon (cut paper with texture and pins, not cel lines).
- Palette: #F1E8D2 #2B2219 #6E93D6 #5D6672 #A6CCD3 #C8463A #D9B158 #F5E9C4 #7B6A57
- Tech: Canvas, image generator
- Type: IM FELL English SC, Old Standard TT, Lilita One
- Camera: Shake (small / large) → weight of paper landing; Pull back to the whole page → "this is a comic page"; Lateral slide into the next panel → the same moment elsewhere; Whip across a gutter with speed lines → a jump in time; Diagonal drop down the page → the next row of the story
- Native moves: Cut along the dotted line. (fits: a company buying a rival's market; a district redrawn for an election; a river changing course and moving a bo) | Tear it back. (fits: a treaty revoked; a franchise reclaimed; a merger undone.) | It won't lie flat. (fits: an occupation; a policy nobody accepts; a rebrand that doesn't stick.) | Layer on layer. (fits: a city's successive names; layers of regulation; a product's version history.) | Stamp the papers. (fits: a citizenship change; a visa rule; a currency switch.) | Pin on the map. (fits: where a headquarters moved; where a battle ended; where a person still lives.)
- Sound: **Accents per side**: each country gets one instrument family (e.g. tuba and trombone oom-pah, accordion), so the audience hears who is winning. Xylophone ste
- Pitfalls: Recolouring a country without a paper action: the style disappears.; A new patch in exactly the printed colour of its owner: once it moves it reads as a whit; Outlines, glows or drop shadows on type; old-style figures in years; system fonts.; Two speech bubbles on screen at once, bubbles over place names, tails pointing at hats i

### 57 Manga Panels · `manga-panels` · Cartoons
- Demo: *KOMA ONE: Thirty Frames a Second* (48.0 s) — A street photographer chases a running light to the moment the pigeons rise; her pocket camera splits that second into thirty panels.
- Uses: Music videos, Product launches, Anime openings · NEEDS: image-generation
- Look: A black-and-white Japanese manga page that moves: G-pen ink, screentone dots, one spot colour, panels that open on the beat, sound effects slammed in letter by letter, and a camera that travels across the paper and through the gutters. The panel is the cut. References (grammar only): Japanese shōnen / seinen manga printing and page grammar in general (screentone, focus lines, speed lines, hand-lettered sound effects,
- Essence: Only ink and paper. / The panel is the unit of time. / Lettering is drawn, not typed.
- Palette: #F3F0E8 #121212 #F03C1E
- Tech: image generator
- Camera: Push into a point inside a panel (an eye, a keyhole), then cut on an impact frame → entering the next thought; Glide through the gutters from panel to panel, one beat each → a series, a collection; Pull back from one panel to the whole page → the moment becomes part of a story; Static frame while the panels change around it → the grid itself is the action; Slow push on a single big panel with emotional tone → feeling, a held breath
- Sound: **Score** (default for a music-led film; a story with narration can use a quieter cue under the voice): anime-opening rock (distorted power chords, melodic ba
- Pitfalls: Grey creeping in (alpha over tone, smooth gradients, a toned image drawn semi-transparen; Dots turning into mush when an image is shown small → screen at display size; keep a coa; Spot colour spreading to clothes, lettering or effects → one subject only.; Lettering inner counters filling with ink → paper stroke ≥ 0.27 × size, ink stroke only

### 58 16-bit Pixel RPG · `pixel-rpg` · Games
- Demo: *The Last Save Point* (54.5 s) — At the final boss door a hero saves the game, and the save screen replays the whole journey.
- Uses: Game trailers, Recaps, Nostalgia
- Look: A short film that looks, sounds and *behaves* like a mid-90s console role-playing game: 320×180 pixels, a limited indexed palette, text boxes that type, menus, save files, chip music with echo. References (grammar only): mid-90s console RPGs as a system of dialog boxes, menus, battles, overworlds and save points; the palette tricks of indexed hardware (palette swaps, fades by steps, cycling); the colour-depth history
- Essence: 320×180 native pixels / A limited, indexed palette / Sprites / Story told the way a game tells it
- Not 2.5D Pixel Art (no depth of field, bloom or real-time light), not CRT nostalgia (no scanlines, no grain), not a parody.
- Tech: 
- Camera: Locked frame with UI on one third → a choice; a system speaking; Battle side view (enemy / party / windows) → conflict as a system; Top-down overworld pan → the whole world; where things are; Integer-pixel tilt up something tall → awe; scale; Hold while the palette changes → loss or change without motion
- Native moves: Palette collapse / flood. (fits: a city blackout and recovery; a company in crisis; burnout and rest.) | Protected colour match cut. (fits: a family heirloom; a brand colour across decades; a team jersey.) | Save files as memory. (fits: versions of a product; chapters of a career; photo albums.) | Game UI as narration. (fits: a team member leaving; a skill learned; a budget.) | Level up. (fits: a student's year; a startup's funding round; learning a language.) | Encounter swirl. (fits: a deadline; a diagnosis; a storm.) | Era shift. (fits: a town's history; grandparents' youth; the evolution of a device.)
- Sound: **Chiptune voices**: pulse waves at 12.5/25/50 % duty, 4-bit triangle bass, LFSR noise drums, wavetable leads, SNES-style echo (a few taps ~180–370 ms, feedba
- Pitfalls: Rank-based palette mapping crushes a scene to black → map by luminance with a gamma.; Reduced subsets without warm hues turn a sunset solid red → keep warm hues.; An 8-bit set without dark green or brown turns night grass blue; generic brightening nea; Post-quantising a full-colour scene to 4 shades is mud → draw low eras natively with kno

### 59 2.5D Pixel Art · `hd-2d` · Games
- Demo: *The Lampbearer* (76.5 s) — The lighthouse goes dark; a girl carries the last flame through a night forest and up the storm cliffs.
- Uses: Game trailers, Fantasy, Story films
- Look: Hand-made pixel sprites standing like paper cut-outs inside a lit, fogged, fully 3D diorama, shot from a high three-quarter angle through a tilt-shift lens: a toy world where every lamp throws a real shadow. References (grammar only): *Octopath Traveler* (Square Enix × Acquire, 2018) and its sequel (2023), the games that defined the HD-2D look. Learn the grammar: sprite-in-diorama, high 3/4 camera, tilt-shift focus b
- Essence: 
- Not a voxel game (no cubic characters), not a flat 2D pixel RPG (the set is real 3D with real light), not a tilt-shift photo of a real miniature (textures are pixels, not materials).
- Tech: Canvas, shader
- Camera: Medium-high 3/4, near-static drift → Two figures on one stage; Lateral tracking, camera leading slightly, foreground passing blurred → A path through a world; Dive low and close while a figure kneels or stops → The toy world suddenly personal; Rising pull-back, focus handed from figure to object → The act spreads outward; Orbit half-way round a building or prop → An object seen from all sides
- Native moves: Shadows jump when a light is lit. (fits: a shop opening at dawn; a server rack powering up; a teacher switching on a projector.) | The carried light as a meter. (fits: a phone battery on a long trip; a patient's heart monitor; a candle vigil.) | Tilt-shift preciousness. (fits: a single delivery van in a city; a newborn's room in a whole hospital; one stall in a night market.) | Lights popping on one by one. (fits: users joining a network; a village getting electricity; a festival beginning.) | RPG grammar. (fits: onboarding a new employee; a history in eras; a recipe in stages.) | Weather passes over the diorama. (fits: a market crash; a harvest threatened; a hard week at work.)
- Sound: **Music**: chamber-fantasy or cinematic colours (harp, celesta, strings, horns, low choir, timpani) or small folk instruments (lute, recorder, hand drum). Eit
- Pitfalls: Checkerboard everywhere; A light burns out the sprite that holds it; Lights behind a billboard don't light it; Cylinder beams facing the camera give NaN; Dark scenes unreadable

### 60 Microgame Frenzy · `microgame` · Games
- Demo: *Five-Second Astronaut* (59.8 s) — A clumsy cadet survives a five-second boot camp, faster and faster, until the boss: landing home.
- Uses: Game trailers, Onboarding, Social shorts
- Look: A rapid-fire party-game film: one command word, a few seconds, one action. Every microgame is drawn in a completely different art style, and the film keeps getting faster. Genre reference (grammar only): the WarioWare series. Never use its name, characters, UI, microgames or music.
- Essence: A microgame = a shouted command word + 2.5–4 s + one action + one result / Each microgame uses a different visual medium / One fixed home look / It keeps accelerating / The hero survives every medium
- Not Rhythm Game Show (one art style, rounds of bars, call-and-response), not a style sampler reel (every game has stakes; lives connect them), not a montage (each game has a rule grasped in under a second).
- Palette: #2a0f5c #ff2e88 #ffc928 #1fd1d1
- Tech: Canvas, WebGL, shader
- Type: Titan One, Lilita One ~50 px
- Camera: Pull back out of the game screen → scale: this was one screen on a show; Locked frontal home frame → the constant; only the scoreboard changes; Slot reels (the stage splits into spinning strips of earlier frames, stopping one per beat) → acceleration, a summary; Extreme insert on the trigger prop → the start, felt; Lights cut to one top spot, frame unchanged → stakes; the last chance
- Native moves: Style switch per game. (fits: the steps of baking bread (flour in crayon, oven dial in blueprint, crust in woodcut); a day of a nurse; a hei) | Command word. (fits: SCAN! at a checkout; BREATHE! in a yoga class; SIGN! at a contract signing.) | Lives as UI. (fits: a phone battery; retries on a driving test; chances left on a quiz.) | SPEED UP. (fits: rush hour; the last week before a deadline; a kitchen during dinner service.) | Failure becomes the solution. (fits: a spilled coffee that later stains the winning map; a bug that becomes a feature; a missed train that leads to) | Boss mixes the rules. (fits: a final exam; launch day; a festival's closing night.) | Instant replay. (fits: a goal-line decision; a typo that shipped; a cat's leap that missed.)
- Sound: **Music first**: a tempo grid and a cue table before any animation; every picture hit lands on a listed cue.
- Pitfalls: A luminance-ramp ASCII figure is mush; Ink shapes read as smoke; A failure at high tempo goes unread; Alpha-coverage media show the background through gaps; Drawing helpers with a global context

### 61 Rhythm Game Show · `game-show` · Games
- Demo: *Rhythm of AI, 1997 → 2026* (148.8 s) — The history of AI as a rhythm game: models take the stage on the beat, and a report card closes the show.
- Uses: Tech timelines, Year in review, Variety shows
- Look: A rhythm-game variety show in flat vector: toy-like mascots with thick ink outlines on candy-coloured stripes and sunbursts, every hit landing on a fixed tempo grid, call-and-response patterns, and a judgement word when each round is won. References (grammar only): rhythm-action party games in the Rhythm Heaven mould (cue → answer, round cards, judgement words), Japanese variety-show telops (thick outlined captions, 
- Essence: Everything is on the grid. / One drawing kit, many sets. / Characters are toys. / A round = a repeatable verb + a win.
- Not a microgame frenzy (no timer or one-verb command per 3 s game, no change of art style per round), not a mid-century cartoon (no textured painted backgrounds, no character acting), not a keynote (no slow reveals, no gradients).
- Palette: #FFB870 #FFA85A
- Tech: Canvas, SVG
- Type: Fredoka 700, Noto Sans SC 900, ZCOOL KuaiLe
- Camera: Several punches in one bar → the frame breathing with the music; Locked frontal wide → the whole stage as a game board; Hard cut on the bar line + flash → a new round, a new set; Split stage (two halves, two sets) → two sides answering each other; Shrink to thumbnail (a finished bit scales down into a slot) → memory, accumulation
- Native moves: Rounds with a card. (fits: the steps of a recipe; the stages of a startup; the chapters of a museum tour.) | Report card. (fits: a quarterly review; a trip summary; a final score.) | Call-and-response. (fits: a teacher's question and the class answer; a customer order and the barista's reply; ping-pong between two neg) | Next-level tease. (fits: a next version; next season; a next grade.) | Judgement word. (fits: "Delivered!" on a logistics step; "Approved!" on a permit; "Personal best!" on a training plan.) | Remix board. (fits: a year in review; a team's release list; a festival line-up.) | Stats as game UI. (fits: fundraising progress; calories per dish; downloads of an app.) | Crowd drop. (fits: every member of a club; the planets; the ingredients of a dish.)
- Sound: **All synthesized** from the picture's events: a sine kick with soft saturation, band-passed noise snare and clap, hats, slap bass, detuned-saw brass stabs wi
- Pitfalls: Stateful updates break parallel renders; Cue lists drift; Fixed-length audio buffers; Text measured before fonts load; TTS misreads digits and symbols

### 62 CRT ASCII Terminal · `ascii-crt` · Film & Tape
- Demo: *Tranquility.log* (59.8 s) — A moon-base AI wakes after forty years to a signal from Earth, and replies by drawing “home” in characters.
- Uses: Developer tools, Sci-fi, Tech brands
- Look: Everything on screen is a real character on a monospace grid, lit by the phosphor of an old monochrome CRT. References (grammar only): 1970s–80s monochrome terminals and teletype logs (typed output, cursor, status lines); ASCII art and demoscene text-mode pictures (images from glyph density); analog-synth film scores of the early 1980s (cold pulse, patient drones). Copy no film's interface text, fonts or logos, and u
- Essence: 
- Tech: Canvas, WebGL
- Camera: Push in (cells grow) → Attention, intimacy; Pull out (cells shrink) → Context, scale; Push into a single glyph → Hidden depth; what a symbol is made of; Scroll (the buffer moves) → Accumulation, time passing; Clear screen / hard redraw → A cut; a new state
- Native moves: The picture is made of words. (fits: a manifesto becoming a crowd; a recipe becoming the dish; a poem becoming a landscape.) | Font size = camera. (fits: a company name made of employee names; a year made of its headlines; a heart glyph made of messages.) | Typing rhythm = editing rhythm. (fits: a job application; an apology; a password remembered.) | CRT physics. (fits: a hospital monitor; a night shift ending; an old archive reopened.) | A single colour change. (fits: a first green leaf in a data log; a blood-orange sunset in a weather report; a child's drawing in a server roo) | The log file. (fits: a product launch day; a rescue; a migration.)
- Sound: **Music**: an original analog-synth score, rendered in code (numpy / numba): PolyBLEP saw and square oscillators, a resonant 4-pole ladder filter with moving 
- Pitfalls: Inverse video; Negative not aligned to the grid; Wrong cell centre; Every dark pixel becomes a character; Noise-textured subjects read as textured blobs

### 63 1920s Silent Film · `silent-film` · Film & Tape
- Demo: *The Runaway Loaf* (54.2 s) — A baker's boy chases a runaway loaf downhill, then breaks it in half for a hungry girl.
- Uses: Comedy, Retro brands, Silent storytelling
- Look: An engraved-illustration silent film projected in a picture house: ink line and silver wash, a 4:3 print that flickers and weaves between velvet curtains, intertitles instead of voices, and a cinema pianist who plays every beat. References (grammar only): **Buster Keaton**, *The General* (1926) and *Sherlock Jr.* (1924) — the whole gag in one locked-off wide shot, a deadpan face, a body that does the acting; **Harold
- Essence: A 4:3 print in a gate between theatre curtains / An ink drawing with washed greys and hatching / Nobody speaks. / The only sound is a cinema instrument
- Not a noir (no hard shadows as mood, no voice-over), not a sepia photo filter on modern animation (the drawing itself is engraved and inked), not a Chaplin pastiche.
- Tech: Canvas, WebGL, footage
- Type: Playfair Display SC, Old Standard TT Italic
- Camera: Locked full shot → the premise in one frame; Tracking shot with foreground passing → pursuit; momentum; Iris in / out → attention on one thing; a beginning or end of a thought; Half-open iris, held → a character sharing a look with the audience; Slow motivated push-in → tenderness; realisation
- Native moves: The chain in one take. (fits: a supply chain gone wrong; how a rumour spreads; a Rube Goldberg invention.) | The near-miss. (fits: catching a bus; a startup missing a deal; a goalkeeper.) | The intertitle twist. (fits: "Meanwhile, in the lab…"; "The machine had other ideas."; a statistic as a punchline.) | Undercranked chaos. (fits: rush hour; a kitchen at dinner service; a stock crash.) | Iris on the look. (fits: a product winking; a cat that knows; a scientist's secret.) | Redrawn footage. (fits: a company's archive; a family film; a sports clip.) | The echo gesture. (fits: a teacher and a pupil; a handover; a tradition.)
- Sound: **The instrument is the sound design**, as in a picture house: an upright piano (optionally a reed organ, theatre organ, violin or small ensemble) plays every
- Pitfalls: Too much content kills a silent film; Puppet arms; Pose pops; Floating props

### 64 Liminal Found Footage · `backrooms` · Film & Tape
- Demo: *Night Shift Orientation* (59.7 s) — A new night-shift hire films their first night in an endless yellow office, following the rules on the wall.
- Uses: Horror, Mystery & ARG, Game teasers
- Look: Camcorder tapes recovered from empty, endless, fluorescent-lit spaces. Rules instead of monsters. Genre reference (grammar only): "the Backrooms" internet folklore and new-weird / rule-horror; 1990s consumer camcorder footage. **Never** use the word "Backrooms", wiki "Level" numbers, community entity names, or any existing organisation or logo inside the film. Everything on screen (rules, forms, company voice, any pr
- Essence: One first-person camcorder recording / An empty, familiar-but-wrong interior / Dread from emptiness, repetition, bureaucratic rules, and the camera's own machinery failing at the wrong moment. / The medium is the storyteller
- Not a horror film (no monster close-ups, no gore, no jump scares, no score stings), not an ASCII/CRT terminal piece (the artefacts are tape and lens, not phosphor and scanlines), not a ruin (clean is part of the style).
- Palette: #d5bd66 #4d3d26 #8c763c #9fc7c0 #e6ece6 #5e8f96 #b9c49a #6f7f66 #a89a7d
- Tech: footage, shader
- Type: IBM Plex Mono 600
- Camera: Slow pan off a detail to the space → scale; the space goes on; Glance down at the feet → obedience, avoidance; Crouch and hold on printed text → reading; bureaucracy; Zoom + focus hunt into the distance → seeing / not seeing; Identical framing after a tear, only the OSD changed → time removed
- Native moves: Autofocus / auto-exposure hunting. (fits: a missing pet on a hotel floor; a figure in an empty stadium; a shape at the end of a hospital corridor.) | Tape tracking damage. (fits: a night-watch log; a lost weekend in a mall; a house that ages between tapes.) | The OSD is plot. (fits: an alibi; a countdown; a dated inspection.) | Rules as text in frame. (fits: a pool's safety rules; a school fire drill; a museum after hours.) | Emptiness and repetition. (fits: a moving-day walkthrough; an airport at 4 a.m.; an office after layoffs.) | The thing that is almost human. (fits: a mannequin that is not; a night guard; a reflection that lags.)
- Sound: **No score.** Only what the tape would have recorded. Music exists only inside the world (hold music, a radio through walls, a tinny PA jingle), filtered and 
- Pitfalls: A fully bright scene reads as a hospital corridor; Lights leak through walls; Background shows as a bright rectangle; Uniform fog lifts silhouettes to grey; Line wobble skews text; pitching down italicises it

### 65 Scratch Film · `scratch-film` · Film & Tape
- Demo: *The Night Climb* (52.0 s) — A finger-long lanternfish climbs half a kilometre in the dark, hides its shadow with its own lights, and turns out to be one of countless animals rising every night.
- Uses: Things that happen in the dark, One mark to a whole system, Small adventures told in light and shadow
- Look: Direct animation: every picture looks scratched through black emulsion with a needle and tinted with transparent dye, redrawn by hand fifteen times a second and projected. Black is the ground; everything bright is a cut. Lines boil from drawing to drawing, light glows through every cut, colour lies in the grooves like dye. References (grammar only): the direct-animation tradition (films scratched and painted straight
- Essence: Black is the ground, light is a cut. / The line boils. / The whole frame is the drawing. / The cut is visible.
- Not a chalkboard or whiteboard explainer (no flat board, no clean vector strokes), not Ink Wash (no wet tonal washes, no paper), not ASCII / CRT (no raster, no character cells), not a neon sign (no tubes), not a collage (no photographs). Film props are not the subject: perforations, frame lines, fil
- Palette: #050403 #FFF4DC #1FB39A #2F86FF #FF3220 #FFC81C #46D65A
- Tech: Canvas
- Camera: one continuous log-scale pull from one mark to a whole place → scale; "all of this from that"; a descent or climb past a scratched ruler → distance, depth, time; tracking alongside, specks streaming in parallax → travel, effort; from below into hatched light, the subject a black silhouette → exposure, being seen; split screen, two views on one beat → cause and effect
- Native moves: Scratch-in. (fits: a title; a first diagram line; a character being born; a correction.) | Hatching is light. (fits: a searchlight; being seen; switching something on.) | One mark to a whole place. (fits: a city's population; crowds; networks; "you are not alone".) | Lights on, one by one. (fits: a sequence; a count; a signal; a city at dusk.)
- Sound: **Hand-made instruments**: struck and bowed vibraphone, glockenspiel for each new light, pizzicato double bass, log drum for a threat, brushes. Avoid generic 
- Pitfalls: Flat bright areas look digital: always hatch; stack sparse layers for gradients.; Large light drawn as segments or bands reads as film frames: fade it with a mask instead; Tremble scaled with zoom shakes macros and blurs wide shots: tremble in screen pixels, w; Boiling text becomes unreadable: tremble ≤ 1 px on text, never re-letter a word per draw

### 66 Double Exposure · `double-exposure` · Film & Tape
- Demo: *Mountains and Seas* (50.5 s) — From the mountains to the sea as night falls: a stag, a wolf, an eagle, a salmon and a whale, each carrying its own place inside its silhouette, until the whale's harbour lands on the real shore.
- Uses: Brand and city films, Documentary and series openings, Music video intros
- Look: A silhouette is a window. A dark animal shape from the first exposure holds a second photograph, the place that animal carries with it, while the world outside the shape is where it is now. Monochrome photographs, warm lamps as the only colour, and a camera that moves the outline and the world inside it at different speeds, so the window and the place slide past each other. References (grammar only): in-camera multip
- Essence: Animal silhouette × landscape. / Two speeds. / The animal is alive. / Monochrome photographs, warm lamps. / Two images become one.
- Not Vintage Collage (no paper cut-outs, no mixed print processes), not Ukiyo-e or Paper-cut (no flat graphic fills: the fill is always a photograph), not Shadow Puppetry (the silhouette is a window, not a lit cut-out), not a keynote (no header bars, no centred title cards, no slide transitions).
- Tech: WebGL, shader
- Type: Noto Serif SC 600 for Chinese
- Camera: Push into the silhouette until its edge leaves the frame → entering the place it carries; Pull back from inside to reveal the outline → "this place was inside an animal"; Whip upwards with motion blur → a sudden change of altitude or scene; Push and return during a gesture (a wing beat, a turn) → weight and scale; Crossing a surface (waterline, cloud layer) in one move → one continuous world
- Native moves: The window. (fits: an emigrant's profile holding a hometown street; a train carrying its destination; a migratory bird carrying i) | Develop the second exposure. (fits: a memory arriving; a product showing what it is for; a building filling with its history.) | Through the window. (fits: entering a person's memory; going from a map to a city; a chapter hand-over.) | Lamps inside. (fits: a town waking up; members of a network joining; a list counted without numbers.) | Superimpose, don't morph. (fits: a child becoming an adult; a seed becoming a tree; one company becoming another.) | Cross the surface. (fits: a launch; a diver surfacing; a plane breaking through cloud.) | Register. (fits: arriving home; a plan becoming a building; a forecast met by the day.)
- Sound: The shutter is the medium's sound: a click when an image develops into a shape, another when two images become one.
- Pitfalls: Mush.; Sticker silhouettes.; Shear instead of swimming.; The averaged loaf.; Features in the wrong place.

### 67 Dark Tech Keynote · `dark-keynote` · Screens & Interfaces
- Demo: *Room to Think* (42.0 s) — Launch film for Tidy, a fictional app: one buried cursor snaps hundreds of windows back into place.
- Uses: Product launches, SaaS, Keynotes
- Look: A software launch film where the interface itself is the star: near-black gradient, hairline grid, soft light, one brand accent, and UI that moves with snap-grid precision. Light reveals, one giant number, and a sound design that is as ordered as the pixels. **References (grammar only):** Apple product reveals (black stage, light sweeps, one line per screen, the lone giant number); Linear / Stripe / Vercel launch vid
- Essence: 
- Not a glass product render (no physical object), not a screencast (no real OS or apps), not a hologram HUD (no scanlines), not a chart film (one number, not a chart).
- Palette: #B7F34A #8B7CFF #FF7A1A
- Tech: Canvas
- Camera: Continuous pull-back, keyed per bar in log space → Accumulation, scale growing out of one point; Push-in through a frozen frame → Time stopped, focus narrowing; Whip pull-out in one beat → Cause and effect seen at once; Dive into a small UI element (log-zoom) + match cut → Going inside the detail; Half-second inserts expanding from their source → Overload, too much to read
- Native moves: Generated accumulation. (fits: unread tickets piling up; cloud costs creeping; a dependency tree exploding.) | The snap grid. (fits: a CMS publishing to every channel; a scheduler filling a week; an audit turning green.) | The living element. (fits: a search box that grows ambitious; a progress ring that refuses to finish; a status dot.) | Freeze. (fits: a security breach caught; a failed deploy; the second before "send".) | Light reveal. (fits: a redesign; a new pricing page; an API console.) | Number from glyph noise. (fits: latency cut; a count of users; a price.) | Type streams. (fits: an inbox triaged; logs routed by severity; files synced by device.) | Put-away. (fits: "less is more" features; offboarding; focus mode.)
- Sound: **Tuned percussion and pads**: marimba, vibraphone (mallet or bowed), glockenspiel, celesta, a synth pad or drone, a low sine pulse, a shaker, plucked synth, 
- Pitfalls: Strip perspective of a semi-transparent canvas shows vertical seams (overlapping slices; A hard white glint reads as a sticker reflection → soft front, glint ≤ 20 %.; Nearest-slot snapping looks like a flicker, not a collapse → typed destinations, curved; Too few elements leave holes in a grid that read as a mistake → generate by rule, then t

### 68 Mascot Screencast · `living-screencast` · Screens & Interfaces
- Demo: *Clawd Moves In* (59.4 s) — Clawd hops out of the terminal into the Claude app and acts out plan mode and self-checks in one take.
- Uses: Product tutorials, Feature launches, Onboarding
- Look: A product walkthrough that looks like a real screen recording, where a low-resolution mascot lives inside a high-resolution interface and acts out what the software is doing. References (grammar only): - **Screen Studio-style product recordings:** auto-zoom to the cursor, cursor smoothing, click push-ins, and a window floating on wallpaper. - **Apple "Guided Tour" videos:** real interface, calm narration, one feature
- Essence: 
- Not a dark tech keynote (no black stage, no invented abstract UI: this is the real product), not a pixel-art game (the world is hi-res vector UI; only the mascot and its props are pixels), not a real capture (nothing is a screenshot).
- Tech: SVG, footage
- Camera: Slow drift at rest → the app is alive while we listen; Whip-pan between panes (with blur) → cause here, effect there; Push-in + vignette freeze → the one promise to remember; Rack focus between panes → attention moves, nothing else does; Pull back to the full window → the whole workflow in view
- Native moves: Match-cut origin. (fits: a chat bubble turning into a guide; an icon becoming an assistant; a spinner becoming a helper.) | Diegetic title. (fits: an empty state; a new-project dialog; a welcome email.) | Moving floor. (fits: a message flying into a thread; an upload bar; a drag-and-drop.) | Time-lapse with a tag. (fits: indexing a library; a data import; a build.) | Spotlight freeze. (fits: "Saved"; "Encrypted"; "No charges until…".) | The film changes state. (fits: dark mode; a language switch; offline mode.) | Cell division. (fits: parallel tasks; multiple accounts; team members.) | Cursor and mascot as characters. (fits: approving a suggestion; undoing; onboarding delight.) | Karaoke-ball words. (fits: a slogan; a shortcut list; step names.)
- Sound: **Two resolutions in the music**: a hi-fi layer (piano, upright or electric bass, brushed or tight kit, glockenspiel, real samples) is the world; a chiptune s
- Pitfalls: Invented features or renamed modes → check every button, mode and shortcut against the p; The mascot floats or drifts off its element → measure the DOM every frame, stand only on; The mascot covers text or sits under a caption → reserve a text-free lane for it.; Blur-filter "fake depth" on text you want read, or zooming out past the screen → rack fo

### 69 Sci-fi Hologram HUD · `hologram-hud` · Screens & Interfaces
- Demo: *Volt · Spec Scan* (39.0 s) — An e-bike is scanned into a hologram; target boxes lock onto the battery, motor and brakes.
- Uses: Spec walkthroughs, Launch videos, Trade shows
- Look: An object is scanned into a glowing wireframe. Target boxes lock onto its parts; each opens in a local exploded view, a leader pulls out, and its number rolls from garbage glyphs into the real value. It may light up, once, into a solid hologram. References (grammar only): the *Iron Man* / *Avengers* HUDs (target boxes, callouts, rolling numbers, layered depth); the *Oblivion* interfaces (one colour, hairlines, space)
- Essence: 
- Not a type-driven keynote (dark-keynote), not a drafting sheet (blueprint), not a product render (glass-product). The subject stays a wireframe; it may gain translucent faces once, and even then the lines stay on top.
- Tech: 
- Camera: Top-down plan view → Layout, order; Eye-level profile, locked → The object as it stands in use; Push-in, then drift, 3/4 → This part matters; internals come towards the lens; Whip following the target box → Attention jumps to the next part; Orbit around a part's own axis → Axial structure only reads in rotation
- Native moves: Scan growth = "this is real data." (fits: a coffee machine; a satellite; an architectural model.) | Target lock = "look here now." (fits: a car's sensors; a laptop's ports; a robot arm's joints.) | Local explode = "why the number is true." (fits: the burr set of a grinder; the layers of a running shoe sole; the elements of a camera lens.) | Rolling digits = the payoff beat. (fits: a brew temperature; a tolerance in microns; a price.) | Chip accumulation = reading time. (fits: 3–5 facts that must all be read.) | Loupe = two scales at once. (fits: a screw inside a watch; a chip on a board; a valve in an engine.) | Solid hologram + beam = "the whole is ready." (fits: a launch reveal; a finished assembly; a v2 replacing v1.)
- Sound: **Music first**, on a grid (a bar = one information beat); locks land on downbeats, checked against the score.
- Pitfalls: Target boxes balloon → rest pose, skip `internal` pieces, long attachments `box:false`.; Long diagonal leaders point at the wrong part → ring on the part body, flash the part.; Two parallel boxes moving don't read as an explode → shell slides on its axis, contents; A part built from generic boxes doesn't read as that part → give it its characteristic s

### 70 Tabletop App Flythrough · `desktop-flythrough` · Screens & Interfaces
- Demo: *Before the Ding* (60.0 s) — A cat photo hops across app cards on a sunlit desk, from one phone to a friend's.
- Uses: App explainers, Workflows, Products
- Look: App screens and tools lie on a sunlit desk as printed paper cards; small pixel characters, popped up into voxel toys, carry the work from card to card, while one unbroken camera flies after them, whips between stops and finally pulls back over the whole desk. References (grammar only): one-take desktop tours in software launch films (windows laid flat as places, a small helper as the guide); macro toy photography (lo
- Essence: The desk is the world. / Interfaces are paper cards. / The cast are pixel sprites made solid. / Every stop is busy. / One take. / Everything lands on the beat.
- Not a screen recording (no cursor, no glowing monitor, no real app chrome or logos); not a brick or clay toy film (pixel voxels on printed paper); not an isometric infographic (perspective camera, real light); not flat motion graphics (everything has thickness and a shadow).
- Palette: #e7e4f3 #cbc5e2 #fcfbff #1d1a2e #807a96 #e2dfee #6b4ce6 #f39a5b #5fb4e8
- Tech: Canvas, three.js
- Type: DM Mono or JetBrains Mono
- Camera: Whip from card to card (0.3–0.5 s, banking into the turn) → the next step, cause → effect; Rise to near top-down (55–70° down) → reading, one card as a whole; Ride along, low behind the subject → travel, momentum, pursuit; Pull back over the desk → the whole system, scale; Hold with a shake → impact
- Native moves: Sticker pop. (fits: a new user, file or job appearing; a feature switched on; an order placed.) | Reverse pop. (fits: a photo delivered into a chat; a snapshot saved; a task archived.) | Press. (fits: compression; a budget cut; a summary of a long report.) | Drawer. (fits: storing something in the cloud; a queue; an archive.) | Messenger. (fits: a notification; a hand-off; an alert.) | Data run. (fits: a download; a sync; a payment going through.) | Blurry, then sharp. (fits: loading; focus; a draft becoming final.) | UI rises. (fits: progress; a metric climbing; a step badge.) | Curtain call. (fits: a recap; a team; a pipeline shown whole.)
- Sound: **Score**: bright and warm, acoustic in feel: marimba (with vibraphone under long notes), plucked bass, a soft synthetic kick (a short sine sweep), claps, sha
- Pitfalls: Softness; Flat print read at a low angle; A standing toy hides the row behind it; Text under the subtitle bar or cut at the frame edge; Screens that read as blank

### 71 Spreadsheet Film · `spreadsheet` · Screens & Interfaces
- Demo: *The Hidden Column* (52.0 s) — The total says treatment B; unhide the stone-size columns and A wins every group. Simpson's paradox told in one sheet, 1 cell = 1 patient.
- Uses: Data literacy, Finance & costs, Analytics explainers
- Look: A whole film inside one spreadsheet window. Cells are the pixels, conditional formatting paints the pictures, the formula bar speaks the lines, and the camera is the sheet's own zoom and scroll. Every picture is made of numbers, and the picture turns out to be the answer. References (grammar only): music videos and campaigns built inside a real spreadsheet file (rectangular cell pixels, conditional-format colour band
- Essence: 
- Not a data-storytelling chart on paper (there is no paper, no pencil: the sheet is the medium), not a dashboard (one idea per beat, no widgets), not a screencast of real software (the shell is generic and drawn, every action is staged), not pixel art (cells are wide, carry values and sit in a live g
- Palette: #b8f25a #e8382d #2a2f6c #ffb21f #17120a #dcdbd5 #f1f0eb
- Tech: Canvas
- Camera: Push into a cell or range → this one number matters; Follow the selected cell → the eye is led step by step; Whip to the headers → look at the structure, not the data; Track along a row or column → reading a series; Follow cells that move → the data reorganises
- Native moves: Pull out from a formula cell. (fits: a budget that becomes a portrait of a city; survey answers that become a map; one sale among a year of sales.) | Conditional format sweep. (fits: turning raw numbers into a heat map; flagging outliers; a season of temperatures.) | Hidden columns. (fits: a confounder; a missing cost; the fine print of a contract.) | Cells that move. (fits: a ranking that reshuffles; a cohort split by age; votes regrouped by region.) | A count drawn as cells. (fits: market share; a quota; "3 of 10 households".) | Reference boxes as pointers. (fits: a weighted average; a dependency between two tables; where a total comes from.) | Merged cell as stage. (fits: chapter titles; a verdict; a credit.) | `####` gag. (fits: a number too big to believe; a surprise price; a hidden score.)
- Sound: **The sheet's foley**: key clicks for every typed character, a clack + low thump on Enter, a short tick per hop of the selected cell, one tiny sine blip per p
- Pitfalls: Grey mush when zoomed out; Text unreadable at the zoom it is shown; Wide-and-short compositions; Selection box drawn over the value; Brand look-alike

### 72 1-bit Dither · `one-bit-dither` · Screens & Interfaces
- Demo: *The Moon's Fax* (50.0 s) — February 1966: the first close-up of the Moon arrives at an English radio telescope as a newspaper fax, printed one line at a time in two inks, a day early and stretched too tall.
- Uses: History told through a chain of media, Printing, scanning and signals, Night scenes and space
- Look: A real 3D world shown with exactly two inks: every grey becomes a pattern of dots that is fixed to the surfaces, outlines come from depth and normal breaks, and printed things (fax prints, newspapers, labels) carry their own physical dots. The camera moves freely through it; the pattern never swims. References (grammar only): 1-bit computer games with first-person 3D (the ordered-dither look of *Return of the Obra Di
- Essence: Two inks, no grey. / The dots belong to the surface. / Drawn edges. / Each medium has its own dot. / Low internal resolution, large shapes.
- Not Halftone Dossier (that is printed paper and flat collage, not a navigable 3D world), not Woodcut or Copperplate (carved line, not dot density), not CRT ASCII Terminal (no glyph cells, no phosphor), not a greyscale render with a filter on top.
- Palette: #16161A #E9E6D6
- Tech: Canvas, shader
- Camera: Fall through the dots → scale change between media; Low glide (camera centimetres above ground) → presence, scale, long shadows crossing the lens; Orbit to backlight → revelation by silhouette and rim; Exponential pull-back → context arriving in layers; Locked frame → judgement, reading time
- Native moves: Print it line by line. (fits: a weather chart arriving at a ship; a wanted poster on a police printer; a newborn's first scan.) | Change of dot. (fits: a photograph's journey to a newspaper; a satellite image to an atlas; a painting to a postcard.) | Fall through the dots. (fits: entering a memory; going inside a map; a scan becoming the room it shows.) | Inversion strike. (fits: a stamp or verdict; a camera flash; a lightning strike; a gunshot.) | Rim in the dark. (fits: a spacecraft; a statue at night; a lighthouse.) | Density time-lapse. (fits: a night passing; a season; a fire dying.)
- Sound: The medium has a mechanical, printed character: clocks, relays, scanning tones, stylus scratch, paper, rubber stamps on cork, switches, motors.
- Pitfalls: Swimming pattern; Octave rings on large grazing planes; Stencil bridges on CJK; Moiré on thin repeating structure; Grey text

### 73 Circuit Board · `circuit-board` · Light & Lines
- Demo: *Seven Milliseconds* (60.0 s) — Rivers become copper traces as current runs 2,080 km from a dam to a phone charger.
- Uses: Energy, Supply chains, Devices
- Look: The subject is drawn as a printed circuit board seen from straight above: the world is copper under green solder mask, routes are traces, places are pads, words are white silkscreen, and what flows (power, water, signals, goods) is light running along the copper. The camera rides that light and jumps between the scale of a map and the scale of a single component. References (grammar only): real PCB design files and a
- Essence: 
- Palette: #05190F #1C6A44 #4AA977 #D9B25B #F2EEE1
- Tech: Canvas
- Type: Noto Sans SC
- Camera: Rise while following (zoom out during the ride until both ends are in frame) → the whole length becomes visible; Crash zoom onto a pad → arrival, impact; Locked macro hold → reading, comparing, verdict; Whip along a trace → jump to the next station; Matched cut on a centred symbol (same symbol, same screen size, the world around it changes scale) → the same step repeated at every level
- Native moves: Flow becomes current. (fits: raw material entering a factory and leaving as product; requests hitting servers and leaving as responses; don) | Pulse-path explainer. (fits: a payment's clearing path; a parcel's sorting hubs; a message across a network.) | The map is a board. (fits: a pipeline across countries; a migration route; the cables under an ocean. A board that covers China follows D) | Detail callout. (fits: the same mechanism at two sizes; a lab prototype beside the plant; yesterday's version beside today's.) | Nested boards. (fits: a country → city → building → device; an organisation → team → person; a chip → core → transistor.) | Matched step-down. (fits: voltage levels; approval tiers; zoom levels of a map.) | Timestamp tags. (fits: latency; a race between two routes; before and after.)
- Pitfalls: Flat pour.; Decorative routing.; Lines crossing on one layer.; Overexposed light.; Text in the blur or under the frame edge.

### 74 Firefly Pointillism · `firefly-pointillism` · Light & Lines
- Demo: *Shine Back* (50.6 s) — A firefly's blink is a question: a girl gets her answer as a deer, loses every light in a storm, and asks the whole dark with the last one.
- Uses: Picture-book stories, Many becoming one, Night and nature lyric
- Look: Thousands of soft, breathing points of light on black make up the people, animals, grass, moon, rain and words. The points are never created or destroyed: they scatter, fly off and gather somewhere else as something new, and that is how this style tells a story. A moving pointillist painting, or a summer night of fireflies. References (grammar only): pointillism (Seurat: form out of discrete dots); Johansson's point-
- Essence: Black is more than half the frame. / Everything is the same kind of point. / Depth is size and blur. / Forms are outlines. / Conservation.
- Not a digital-rain, hologram or dark-keynote look (no cold blue, no wireframes, no tech); not a particle-logo reel (there are characters and a story); not a fluid gradient; not iron filings or hard pixels. The points are always round, soft and warm.
- Palette: #050708 #060907 #B2A076 #F5ECC6 #A3B286 #EEF5D6 #A6B279 #F0F5C8 #73965F
- Tech: ffmpeg
- Camera: Lateral tracking with parallax → travelling together; Locked wide shot → smallness, quiet, reading time; Focus pull (bokeh → sharp) → appearing, "it is real"; Fast pull-back → reveal of scale; Whole-scene re-forming → a change of place without a cut
- Sound: Real sampled instruments (`core/audio/sampler.py`): harp (glissandi for flows, arpeggios for gathering, chords for landing), glockenspiel, hand chimes, glass 
- Pitfalls: Green fog; Walls of light; Hard distribution edges; Unreadable characters; Shapes dissolving at the peak

### 75 Flow-field Wind Lines · `flow-field` · Light & Lines
- Demo: *Typhoon Yagi over Qiongzhou* (52.0 s) — Thousands of ink wind lines, computed from the best track, draw Super Typhoon Yagi: the eye opening over the South China Sea, the landfall on Hainan, the spiral coming apart in Vietnam, and a whole week folded into one last line.
- Uses: Storms, monsoons and other weather, Ocean currents and river floods, Any flow measured against a threshold
- Look: An invisible field — wind, current, traffic, any flow — made visible as thousands of thin ink streamlines engraved on warm paper, with darker strokes running along them at the local speed. The lines are computed from data or a physical model, never drawn by hand; they bend round coasts, mountains and objects, change colour as the magnitude crosses meaningful thresholds, and the camera travels over the printed world b
- Essence: Every line is a streamline of a real field. / Two layers of ink: / Warm paper, blue-black ink, one warm ramp / The field meets things: / Measured, then printed:
- Not a particle effect (no glowing dots, no additive light, no bloom), not Data Storytelling (no axes floating on blank paper as the main picture), not Satellite Briefing (no photographs), not a weather app (no rainbow ramp, no neon on black), not a keynote (no slides, header bars, chapter numbers).
- Palette: #ECE0C4 #E9D3A6 #262C38 #2C3A4A #3E525C #705C3A #9E6828 #C46C26 #C83A24
- Tech: WebGL
- Type: Noto Serif SC, Newsreader, IBM Plex Mono Medium
- Camera: Orbit round a centre while descending → something organising itself; Pull-up to the whole map, north up → the path, the context; Near-nadir lock with creep → reading, judging; Dive to a grazing pass over the surface → force, contact; Top-down follow of the moving feature → travel, squeeze
- Native moves: The field organises. (fits: a whirlpool at a bridge pier; a crowd circling a plaza; a market panic converging on one stock.) | The coast twists the lines. (fits: a river in flood meeting a levee; wind round a skyscraper; traffic meeting a closed junction.) | The ramp crosses a threshold. (fits: air-quality bands; speed limits on a road network; heat stress levels.) | Beads on a track. (fits: a migrating bird; a drifting buoy; a ship's voyage.) | The printed verdict. (fits: a building code against measured load; a forecast against what happened; a rating scale.) | The grazing pass. (fits: a tidal race; a ski slope's wind; a jet stream crossing an ocean.) | The field relaxes. (fits: a storm's decay; a crowd dispersing; a current slackening at the turn of the tide.)
- Sound: **The field is the lead instrument:** filtered noise in three bands (body 90–420 Hz, mid 0.4–1.6 kHz, air 1.8–6.5 kHz) whose levels follow the mean magnitude 
- Pitfalls: Flicker; Piling at sinks:; Shimmer:; Fake fields:; Perspective text:

### 76 Oscilloscope Math · `oscilloscope-math` · Light & Lines
- Demo: *The Gibbs Phenomenon* (51.1 s) — How do you roll a square out of circles? Spinning circles stack into a square wave, until a dive into one corner finds the 9% spike that never goes away.
- Uses: Maths and physics lessons, Signals and electronics, Science explainers
- Look: Mathematics drawn by an electron beam on a phosphor screen: thin glowing green lines on near-black, a dotted graticule, monospace readouts and TeX formulas, every number on screen computed from the same values that draw the picture. The screen is a window onto a mathematical world larger than the frame, and the camera moves through it: it follows a point, dives into a corner, pulls back over a whole wave. Zooming is 
- Essence: The maths is real. / Light, not ink. / The screen is glass in front of a world. / Text becomes geometry.
- Not Sci-fi Hologram HUD (no fantasy chrome, no cyan-magenta palette), not Data Storytelling (no bars and pies on white), not Blueprint (no paper, no drafting), not ASCII/CRT Terminal (no raster, no scanlines, no character grid).
- Palette: #010402 #0B2412 #4DFF88 #8DFFB0 #E6FFEC #FFB547
- Tech: SVG
- Type: JetBrains Mono, STIX Two Text, Noto Serif SC
- Camera: Push onto a rotation, then ride a moving point → attention on a mechanism; Match cut between two curves of the same shape → "this is that"; Pull back over a whole curve → the result; Dive into a detail (×10 and more), graticule refining, TIME/DIV shrinking → looking closely; the twist; Locked frame with cursors → measuring
- Native moves: Epicycle chain (fits: Fourier series; phasors in AC circuits; planetary epicycles.) | Live readouts (fits: a pendulum's energy; a filter's gain; a running sum.) | Text into geometry (fits: naming a theorem before it appears; a chapter title becoming an axis.) | Knob zoom (fits: the fine edge of a fractal; a discontinuity; numerical error near a limit.) | Cursor measurement (fits: a period; a rise time; a peak height.)
- Sound: **The signal is audible**: a quiet tone computed from the same numbers as the trace on screen (in our demo, the same partial sum as the picture: each new circ
- Pitfalls: Numbers that don't match the picture.; Strobing afterglow.; Thin features vanish when sampled.; Crowded chains.; Out of frame.

### 77 Neon Tubes · `neon-tubes` · Light & Lines
- Demo: *Midnight Snack* (48.0 s) — A neon cat goes out for the goldfish on the sign at the end of the street, cracks its bowl, and runs the fading fish home through the rain to the goblet on its own sign.
- Uses: Shop openings and mascot stories, Nightlife and city-pop music videos, City and festival night idents
- Look: Real neon signs on a rainy night street: bent glass tubes filled with gas on painted boards, striking with a flicker, lighting the wet walls and doubling in every puddle. The figures on the signs are alive: an animal or a mascot made of one bent tube per pose moves from sign to sign by switching, frame by frame, like an animated sign, and the street answers on the beat. References (grammar only): night street photogr
- Essence: Glass, not lines. / Real gas colours. / Built objects. / Light does the work. / Figures are tubes too.
- Not a vector glow line on black (no bore, no board, no wet street); not LED "neon flex" (uniform, no electrodes); not Sci-fi Hologram HUD (screen light); not a cartoon drawn in glowing strokes (no in-betweens, no squash).
- Palette: #1ff2d9 #ff3d9e #ff2a08 #3d75ff #0a1626 #2a0b0d #1a0a24
- Tech: Canvas, shader
- Camera: Whip pan along the facade → distance, desire, "over there"; Lateral truck with a hanging sign in front → a street, a route, a sequence; Locked medium → cause and effect, reading time; Slow push on one figure → attention, guilt, decision; Crane down to puddle level (eye 0.3 m) → the city doubled, urgency
- Native moves: Strike in sequence. (fits: a route; a list of places; members of a team; steps of a timeline.) | Frame-switched character. (fits: a mascot's journey; a gesture; a chase; a small fable.) | Strike = life. (fits: a revival; a launch; a yes.) | Crack and drain. (fits: a mistake; damage; loss; a running-out countdown.) | Alternate circuits. (fits: before/after; two states; a heartbeat.) | Chaser. (fits: direction; progress; flow from A to B.) | Puddle-level chase. (fits: urgency; a return; a race.) | One sign left. (fits: closing time; what remains; a single message.)
- Sound: The medium's own sounds: transformer hum at 100/120 Hz with buzzy harmonics, the click of each flash, relay clacks for chasers and switched frames, crackle fo
- Pitfalls: Flat glowing strokes; Wrong gas colours; Hand-guessed hanzi; Tweened or morphing figures; Macro bloom

### 78 Brick Toy · `brick-toy` · 3D & Miniature
- Demo: *Rocket from Spare Parts* (54.0 s) — A brick astronaut builds a rocket from spare parts and flies to a brick moon.
- Uses: Toys & kids, Product builds, Space
- Look: Stop-motion toy-brick films shot like macro photography on a real desk: a world built from interlocking plastic bricks with round studs, animated a pose at a time. References (grammar only): brick-film stop-motion on a tabletop and the "brick movie" approach of stepping characters while the camera moves smoothly; macro toy photography (softboxes on glossy plastic, shallow focus, real objects as landscape). Copy none 
- Essence: 
- Not a low-poly isometric island (no flat-shaded facets, no floating diorama), not a clay or felt stop-motion (no deformation: bricks are rigid), not a clean product render of a toy (this world is played with, handled, knocked over).
- Palette: #c91a09 #0055bf #f2cd37 #237841 #f2f2ee #1b2a34
- Tech: 
- Type: Fredoka
- Camera: Low angle at minifig eye level → A tiny character made heroic; High wide over the whole surface → The scale reveal: it was a toy all along; Low, wide, lonely frame, character small in a corner → Smallness, failure; Frontal close-up, hands and brick in focus → Intimacy, decision; Handheld shake on impact → Physical shock
- Native moves: Snap-together building. (fits: a company assembling its first product; a neighbourhood rising street by street; a recipe put together ingredi) | Break without harm. (fits: a pivot after a failed plan; recycling; a team reshuffled into a better shape.) | Toy on a real desk. (fits: a laptop keyboard as a city grid; a houseplant as a jungle; a coffee spill as a flood.) | Hand-made stop-motion. (fits: a weather report; a kitchen explained with brick flames; a science demo of a volcano.) | Rebuild into something else. (fits: one career turning into another; a before/after renovation; a word re-spelled.) | The scale reveal. (fits: a big ambition that is still small; a year in review; a child's imagination.)
- Sound: **Instruments**: small, acoustic, playful (glockenspiel, toy piano, pizzicato, ukulele, whistling, claps, melodica); a brass or orchestral swell for scale; a 
- Pitfalls: Tungsten HDRI → orange whites. Use a neutral studio HDRI and a slightly cool grade.; Clearcoat on a large flat baseplate reflects softboxes as a coloured wash. Make it matte; Flat, slightly jagged first renders: even light, no AO, single-sample rendering, stepped; Too much aperture blurs the hero at mid distance. Scale aperture with shot size.

### 79 Paper Pop-up Book · `paper-popup` · 3D & Miniature
- Demo: *Pip's Paper Adventure* (133.0 s) — A pop-up book opens on a desk; a sprite named Pip adventures through paper worlds and jumps out into ours.
- Uses: Children's books, Game trailers, Story films
- Look: A pop-up book on a real desk becomes a stage: flat cut-paper actors with white borders perform in front of paper sets that spring up from the page, under real lamp light and a real macro lens. References (grammar only): the *Paper Mario* series (flat cut-paper actors with a white border in a 3D diorama, bubbles that type on with blips, action ratings); Robert Sabuda / Matthew Reinhart pop-up books (layered V-folds, p
- Essence: 
- Not a papercut silhouette film (no one-colour lace, no backlight), not a 3D cartoon (nothing modelled round), not claymation (paper hinges, folds, curls and slides; it never squishes).
- Tech: Canvas, WebGL, three.js
- Type: Fredoka, Lilita One, IM Fell English
- Camera: Pull up to a 3/4 view of the spread → the mechanism, the map; Descending dolly from human height → entering the book's scale; Push-in on a face → feeling; Reverse shot from inside the book to the blurred room → the world beyond the page is huge; Rack focus paper ↔ real object → paper and reality touch
- Native moves: The book opens (fits: a project launch; a first school day; a recipe book.) | Page turn = scene change (fits: stages of a process; a farm's seasons; chapters of a biography.) | Pull-tab mechanisms (fits: a forecast; old way/new way; a lock opening.) | Paper as character (fits: a mistake becoming a lesson; recycling; a rejected draft becoming the design.) | The edge of the page (fits: a character stepping into a phone on the desk; a real object entering the story; a drawing coming true.) | The real object plays a part (fits: a product at home; the reader's presence; real clock time.) | Typed bubbles and ratings (fits: a tutorial; a quiz; a small victory.)
- Sound: **Paper foley is the signature**: page swish, cardboard thump, pop-up snap (short sine sweep + crinkle), fold and crease, pull-tab slide, footsteps as tiny ta
- Pitfalls: `rotation.y` shows a card edge-on, then its blank back → `scale.x` flip. Negative scale; A one-plane container hides its contents → back card + front card, contents between.; Near-lens foreground pop-ups fill the frame with blur → move them or close the aperture.; Rectangle shadows kill the illusion → alpha-mapped depth material on every card; tight s

### 80 Tilt-Shift Miniature · `tilt-shift` · 3D & Miniature
- Demo: *Toy Town Rush Hour* (38.0 s) — Morning rush hour in a town that looks like a model: traffic, trains and tiny people.
- Uses: City promos, Real estate, Transport
- Look: A real-looking place photographed from high above with a tilted lens and a time-lapse camera, so the whole world reads as a tabletop model. References (grammar only): Sam O'Hare's *The Sandpit* (2010) and tilt-shift time-lapse photography in general: high vantage points, the blur band, time-lapse rhythm, cloud shadows sweeping over streets. Copy none of its places or music; show no real landmarks, brands or logos.
- Essence: 
- Not a toy or clay render (the world is photoreal, only the lens and the clock make it small), not a game's top-down view (no UI, no clean flat shading), not drone footage (the band, the saturation and the stutter are mandatory).
- Tech: footage, shader
- Type: `×24 TIME-LAPSE` / `×1 REAL TIME`
- Camera: Band follows one subject across a wide → "this one"; Rack of the band from one subject to another → attention changing hands; Slow push on an intersection, station or yard → a system heating up; Straight top-down, slowly rotating → the world as a board or machine; Continuous dive from high to actor height with a speed ramp → the one small thing that matters
- Native moves: The speed drop (×40 → ×1). (fits: one worker finishing a shift; a child dropping an ice cream; a proposal on a crowded pier.) | The band as pointer. (fits: a courier through a market; a single wrong-way skier; one boat leaving port.) | God's-eye system. (fits: a port unloading ships; an airport's turnaround; a farm harvest.) | Long-exposure light. (fits: ferries crossing a bay; runners with headlamps; lanterns along a river.) | The scale reveal. (fits: a festival from setup to crowd; a school at recess; a city grid at night.) | Cloud shadows sweeping. (fits: a season turning; a mood change; a news cycle.)
- Sound: **Ensemble**: tuned percussion carries the style (marimba, glockenspiel, vibraphone, woodblocks, kalimba, celesta), pulse-based and minimalist (Reich grammar:
- Pitfalls: Tall buildings plus shallow pitch hide the ground → low to mid-rise buildings, pitch 45°; The subject hides in a canyon or behind a facade → route it on the camera side and let t; Instance caps silently drop actors → cull by distance from the camera (≈ 4× camera heigh; Simulated vehicles stop short of lines (the jam gap) → subtract it where the story needs

### 81 Low-poly Isometric Island · `lowpoly-island` · 3D & Miniature
- Demo: *The Island That Grew* (53.0 s) — An island and its village grow tile by tile from an empty sea, each tile a note, into a starry night.
- Uses: Game trailers, World building, Calm content
- Look: A tiny faceted world seen through an orthographic isometric lens: everything is a geometric block, and everything that appears arrives with a bounce and a note. References (grammar only): *Townscaper* (building is the performance; every piece lands with a springy bounce and a sound; pieces sprout small details by themselves); *Monument Valley* (isometric geometry, soft pastel palettes, gradient skies, calm pacing, lo
- Essence: 
- Not a voxel game (no cubes-of-cubes, no pixel texture), not a tilt-shift photograph of a real place (no perspective, no photo detail), not a smooth-shaded 3D cartoon (no rounded normals, no subsurface).
- Tech: shader, three.js
- Type: Quicksand 600, Josefin Sans
- Camera: Pure orthographic zoom (frustum change) → scale without perspective; Elevation change → low (≈20–25°) widens the sky band; high (≈50°) reads as a map; Locked 3/4 wide → the world lives on its own; Tight close-up on one arrival → the bounce and the splash; Side angle trailing a mover → travel across the frame, never at the lens
- Native moves: Building is composing (fits: a skyline whose floors are notes; a team assembling a product; a garden whose flowers form a chord.) | Procedural growth (fits: a startup's first year; a coral reef recovering; a neighbourhood being planned.) | Scale by pure zoom (fits: one user among millions; a village on a continent; a data centre inside a network.) | Turntable (fits: a machine being assembled; a museum object; a house renovation.) | Light as clock (fits: a day of a shop; a year of a farm; a shift at a hospital.) | Emissive blocks in the dark (fits: a network going live; a town at nightfall; volunteers joining a cause.)
- Sound: **Music can be event-driven**: growth events carry a note, and the score synthesizes each one at its exact time, so the picture writes the tune. Pitched percu
- Pitfalls: `perspectiveDepthToViewZ` in shared post code is wrong for an orthographic camera → `ort; GTAO renders sprites and transparent objects as solid quads → hide them during the AO pa; Side column and top cap sharing one plane → z-fighting → sink the column.; A double-sided additive cone reads as two white lines → a camera-facing Gaussian ribbon

### 82 Glass Product Render · `glass-product` · 3D & Miniature
- Demo: *Aura — Hear the Light* (32.0 s) — Unboxing and close-ups of Aura, fictional glass earbuds, in strip-light sweeps and caustics.
- Uses: Product launches, Consumer tech, Beauty
- Look: Launch-film product rendering in transparent and frosted glass: a dark-field studio, strip-light sweeps, dispersion, caustics, light travelling inside the object, slow exploded views that snap shut on a downbeat. References (grammar only): premium launch films (a sweep drawing a contour in the dark, slow orbits, macro rack focus, cuts on the beat, ultra-thin wide type); transparent-hardware adverts (internals as orna
- Essence: 
- Not a white-cyclorama catalogue shot, not a wireframe HUD, not a keynote slide: material and light are the subject.
- Tech: Canvas, WebGL, shader
- Type: Inter Tight
- Camera: Slow high 3/4 orbit → The whole object in one move; Macro, rack focus surface → part inside → Nothing to hide; Side macro orbit → Material contrast; Exploded view, axis ~40° to view, orbit → Technical beauty, suspension; Straight-on front, slight push → Declaration
- Native moves: Transparency. (fits: a juicer's blades; a watch movement; a supplement capsule's layers.) | Lensing. (fits: a camera module; a magnifying tool; a water filter.) | Dispersion. (fits: a prism lamp; a display's colour range; a skincare bottle.) | Light that travels inside. (fits: a battery filling; a router's data threads; a kettle heating.) | Caustics. (fits: a speaker's range; a perfume's trail; a wireless charger's field.) | Exploded view and snap. (fits: a modular backpack; a pen's refill system; a repairable phone.) | Frost to clear. (fits: a privacy feature; a fridge's contents; an honest price breakdown.)
- Sound: **Minimal electronic, never piano-and-strings.** Timbres, as options: bowed-glass or wet-finger tones, granular crystal clouds, glass bells and FM glass pluck
- Pitfalls: A manually updated mirror uses last frame's camera → call `scene.updateMatrixWorld(); ca; A coloured emitter inside frosted glass tints the whole object; idle glow under a lens d; An exploded view seen perpendicular to its axis is edge-on lines → axis ~40° to camera.; Pure profiles read as simple shapes (mushrooms, pot lids) → 3/4 views, lids upright behi

### 83 Memphis Diorama · `memphis-diorama` · 3D & Miniature
- Demo: *Four Seasons in Pomelo Town* (45.0 s) — One river bend, four seasons, one take; each turns when the big tree squats and springs back.
- Uses: Web heroes, Ambient loops, Seasons
- Look: A place built as a tabletop model: on warm white paper an organic, grainy frame grows open, and inside it a small world in flat Memphis colours, ink outlines, hard purple shadows and tiny patterns, full of small motions under a slow camera. Calm, bright and warm; a place you watch, not a story you follow. References (grammar only): the Memphis Group, Ettore Sottsass, Nathalie Du Pasquier (saturated primaries next to 
- Essence: Paper and a grainy frame. / Memphis flat colour. / The eye of a model-maker. / Small motions everywhere. / Three lines of type under the frame
- Not character animation: nobody acts. Code-made faces, gestures, getting in and out of cars always look stiff, so this style never shows them. Not an isometric infographic (that one is cool and diagrammatic; this one has weather, seasons and sound). Not tilt-shift (no photograph, no depth of field: 
- Palette: #FFFCF6 #25214A #FFD36E #FF9E7A #FFD234 #FF7EB3 #5CC8FF #5EDFB0 #B9A0FF
- Tech: Canvas, shader, three.js
- Camera: Straight-down, slowly turning → a map; order; Locked three-quarter frame → calm; comparable; Lateral move along a cutaway → above and inside at once; Slow push to one detail → something is happening here; Following one vehicle → flow; a route
- Native moves: Wave. (fits: night falling street by street; a change of season; a delivery or signal coverage map; power coming back after) | Squash and spring. (fits: a fountain that starts the morning; a factory chimney that starts a shift; a station clock that starts the rus) | Cutaway. (fits: how a metro and its pipes work; a tree's roots; what each floor of a building is doing; fish under a pond. Wha) | Grow the frame. (fits: an opening; a change of chapter; an ending.) | Living loop. (fits: a website hero; a screensaver; a livestream background; a live wallpaper.) | Callout. (fits: explaining a mechanism; labelling data; naming places.)
- Sound: **Warm, gentle and continuous**: piano, Rhodes-like electric piano, marimba, celesta, music box, soft synth bass, a warm pad, brushes and shaker. A quiet stre

### 84 Isometric People Scene · `isometric-picture-book` · 3D & Miniature
- Demo: *Seventy-Two Seats* (59.8 s) — Travellers board an isometric plane, and the order shows why one way is nearly twice as fast.
- Uses: Everyday rules, Queues, Comparisons
- Look: A calm explainer of an everyday rule, set in one real place drawn in true isometric with flat colour: small faceless people seen from behind do the thing in order, while serif type lands on the ground, character by character, as if painted there. Whatever hides the action (a roof, a wall) is cut away or lifts off like a paper flap. The order of movement is the explanation. References (grammar only): isometric explain
- Essence: One real place, full bleed. / People are the diagram. / Type lies on the ground. / The cut-away. / Clean, always.
- Not **Isometric Infographic**: that style builds a model on a floating board over a dot lattice and labels it with sans-serif pins, icon statistics and inset bubbles to trace a process; here there is no board edge, no pins and no icons: the place is real and full bleed, the labels are serif words ly
- Palette: #F1E8D8 #EAE2D3 #F2E5CE #2A2E29 #D0573A #3D6B59 #A7C2B2 #E2AE3A
- Tech: Canvas
- Camera: follow the head of a line → the order of things; travel along the ground at the subject's pace → one place after another on the same road; rise to wide while a lid opens → revealing a space whole; locked frame → judging, reading; step back to frame one whole incident → cause and effect in one view
- Native moves: Floor type. (fits: a hospital triage rule; a polling-station step; a library's quiet zone.) | Domino stand-up. (fits: an exam hall emptying by row; a ferry deck released lane by lane; a classroom drill.) | Lid off. (fits: a bus at a depot; a lecture hall; a container being packed.) | Order lighting. (fits: seat assignments; a parking plan; a vaccination queue by number.) | Order arrows. (fits: escalator lanes; recycling bins by type; a one-way museum route.) | Weave fill. (fits: a stadium by sections; a cinema with assigned seats; a car park by level.) | Bars on the ground. (fits: two queue times; two routes' lengths; before and after a change.) | People as the sample. (fits: a 72-person boarding test; a class of 30 in their desk plan; a jury in their box.) | Stand here. (fits: where to wait for a lift; the jammed stretch of an aisle; the right queue at a counter.)
- Pitfalls: Anything raised by H metres hides what lies behind it (toward −x behind a face that look; A path that zigzags (turning at every vehicle or doorway) reads as noise; routes run alo; A crowd folded into a serpentine reads as a solid block; one straight line reads as orde; People walking toward the camera show a back view that looks wrong; route walks up-left,

### 85 Crayon World 3D · `crayon-world` · 3D & Miniature
- Demo: *The Butterfly* (64.5 s) — A first-person flight over a crayon village to one flower in an old man's garden; then his eyes, and what he says.
- Uses: Short stories, Tributes, Journeys
- Look: A whole world built in 3D and redrawn in wax crayon, by a child's hand, twelve times a second, while a camera moves through it: real depth and parallax, a flight or a walk in first person, and every frame still a crayon drawing on the same sheet of paper. References (grammar only): first-person walking films and long takes (the camera is someone, their gaze is the cut); children's drawings of a village (houses with a
- Essence: A real 3D place, drawn. / The paper never moves. / 12 drawings a second. / Hatching sticks to things. / A camera that is someone.
- Not **Crayon Picture Book**: that style is a flat page drawn while you watch, the camera moving over the paper, a watercolour wash, narration printed as the book's words. Here the camera moves *inside* a world, the page is only the surface it is drawn on, and there is no wash. Not a toon shader or c
- Tech: Canvas, WebGL, shader
- Camera: Gaze follows a moving person with a lag → Watching, not tracking; A low skim over a surface (wheat, water, roofs) → Speed and freedom; Rising over a place → Leaving, or seeing it whole; Riding something that sways (a flower, a boat, a branch) → Being small and alive in the wind; Hard cut to another person's eyes → The other side of the same moment
- Native moves: The camera is someone, never shown. (fits: a pet coming home; a returning soldier's walk through a town; a seed carried by the wind.) | Cut to the other's eyes. (fits: a parent seeing their child leave; a lighthouse keeper seeing the boat; a teacher seeing a former pupil.) | Passing, not pointing. (fits: a house's history in its objects; a company's first office; an old route to school.) | Blank paper for words. (fits: a dedication; a line of a letter; the name of a place.) | Wind. (fits: a field at dawn; a waiting room by an open window; a harbour.)
- Sound: Small wooden and metal-toothed instruments, no strings or grand piano: music box, nylon guitar picking, clarinet or bassoon long notes, recorder or flute as t
- Pitfalls: The camera passes inside a solid (a hill, a roof) → clamp its height above the terrain a; A pop where two camera phases meet (waking, take-off, landing) → derive each phase's pos; Smoothing a look-at point near the camera whips the view → smooth the direction.; State carried between frames breaks parallel rendering → recompute smoothed values from

### 86 Satellite Briefing · `satellite-briefing` · Instruments & Evidence
- Demo: *The Map Still Says Sea* (37.8 s) — A satellite follows the map to the Aral Sea and finds a desert; only the part someone dammed came back.
- Uses: Climate, News explainers, Geography
- Look: Real satellite imagery of a real place, graded down to an analyst's grey, with thin white measurement lines drawn on the ground: a lock-on reticle, outlines, a range line, one reading. One continuous zoom built from stacked imagery plates carries the viewer from orbit to the ground and back, and time can run inside one locked frame. References (grammar only): open-source investigation films that annotate satellite pi
- Essence: The ground is a photograph / Two layers, two truths / The grade moves with the story / Scale is the camera / One finding per screen
- Not Data Storytelling (a chart on paper), not Sci-fi Hologram HUD (no glowing wireframes or invented chrome), not Blueprint, not Isometric Infographic (real nadir or oblique views, no diorama), not a keynote (no slides, header bars or chapter numbers).
- Palette: #070B0E #A1A7A9 #F2F5F6 #FFBE55
- Tech: WebGL, ffmpeg, shader
- Type: Barlow Condensed, IBM Plex Mono
- Camera: Dive (log zoom, tilt to nadir) → going to look for yourself; Locked nadir frame, slow creep → evidence, comparison; Push-in on a point → singling out; Track along a line → travelling a distance; Whip pan with blur → a new subject at the same altitude
- Native moves: The map against the photograph. (fits: a lake still on maps but gone; a cleared concession forest; a planned city never built.) | Time rings in a locked frame. (fits: a glacier's retreat; a city's sprawl; a fire scar season after season.) | The range line. (fits: how far a shore moved; a village to its well; a camp to the border.) | The dive and the climb. (fits: locating anything; a scale reveal; an ending that returns one place to the planet.) | Colour returns where the story turns. (fits: an irrigated field; a refilled reservoir; a regrown forest.)
- Sound: **Telemetry**: FM pings (a lock-on ping worth bringing back), dry ticks on the grid that divide to accelerate, noise scans (rising for a rewind, falling forwa
- Pitfalls: Licences; Finding imagery for a new place; Seams; Old sensors; Plumes and haze

### 87 Engineering Briefing Board · `briefing-board` · Instruments & Evidence
- Demo: *The Ship Decides* (40.0 s) — Four bridge types are tested on one briefing wall, and the ship that must pass under picks the winner.
- Uses: Engineering, Option comparisons, Briefings
- Look: One real whiteboard wall, filmed: window light on enamel, ghosts of erased marker, frame and tray. Cut-out photographs of real things land on it with weight; tags, magnets, a ruler and stamps are pinned to it; marker ink draws itself in three colours with fixed meanings. The camera rides the lines from fact to fact and only at the end pulls back to show the whole briefing. References (grammar only): explainers filmed
- Essence: 
- Not **Whiteboard Explainer** (a hand drawing line art on a flat page): the board is a filmed object, subjects are photographs. Not **Data Storytelling**: comparisons are dimension lines in real units beside real objects. Not a keynote: no headers, centred bullets, page turns.
- Tech: 
- Camera: Tilt along projection lines → the same quantity in another view; Slow push-in, slight Dutch tilt → tension, an approaching problem; Pull back and sideways → stepping back to state a rule; Whip with the line, overshoot, settle → a result that exceeds; Rise along a leader line → from evidence to verdict
- Sound: Room: an air-conditioning bed and traffic through the window, about 20 dB under the voice — audible, not a hiss; silences keep only this.
- Pitfalls: Text glimpsed in passing; Only close-ups.; Photos that don't belong together.; Thin parts lost or stair-stepped; Upsampled photos

### 88 LiDAR Survey · `lidar-survey` · Instruments & Evidence
- Demo: *The Fields Under the Forest* (40.0 s) — A laser survey strips the canopy off a Connecticut forest and finds 3.4 km of old farm walls.
- Uses: Heritage, Environment, Site surveys
- Look: Real airborne laser points of a real place, floating in the dark as a measured cloud; a scan line or a cutting plane passes through them and the points condense into a solid, raking-lit surface, which is then measured with hairline instruments. One designed camera move carries the whole film: the cloud is something you fly through, not a picture you look at. References (grammar only): survey and archaeology lidar vis
- Essence: The cloud is the data / Points become a surface / Classification is a lever / Measurement in hairlines / Dark, quiet, exact
- Not Sci-fi Hologram HUD (no invented interface: the points are real, sparse where the survey was), not Satellite Briefing (photographs from above; here a 3D cloud flown through), not Blueprint, not Low-poly Isometric, not Glass Product Render.
- Palette: #05080A #1F3F35 #5C9A7A #E2F3DC #C8B38C #BDB5A6 #D4FFF0 #FFB347 #83C495
- Tech: shader
- Type: Barlow Condensed 300, IBM Plex Mono, Noto Sans SC 500
- Camera: Crane down with tilt to oblique → entering the data; the place has height; Low oblique close to the cloud (10–20° pitch, 90–150 m) → volume; things standing up; Slow orbit → studying, the plane doing the work; Rising pull-back → scale reveal of what was found; Lateral track → travelling a feature
- Native moves: Photo to points. (fits: a site visit before a design; what the satellite misses; a quarry's real volume.) | The canopy peel. (fits: archaeology under forest; a hidden trail; flood channels; landslide scars.) | Points condense. (fits: a building scan to a BIM shell; a cliff to a hazard model; a street to a vehicle clearance model.) | The section. (fits: a levee's height; a bridge's clearance; a road cut.) | The window. (fits: a parcel; a corridor; a site boundary.) | The regrowth. (fits: an ending; a clearing before/after; a buried pipe under a street.)
- Sound: **Instrument sounds**: FM pings, fine crackle as points arrive, noise sweeps tied to a front, ticks that divide (8ths → 16ths → 32nds) to accelerate, a descen
- Pitfalls: Finding data for a new place; Licences; Facts; Coordinates; Leaf-off vs leaf-on

### 89 Under the Microscope · `microscope` · Instruments & Evidence
- Demo: *Measured Blue* (39.5 s) — One continuous move from a liver slide to a single nucleus; two circles, counted pixel by pixel, differ 2.4 times in blue.
- Uses: Biomedicine, Materials science, Skincare science
- Look: Real, licence-clean microscopy of a real specimen, seen as it is, and one continuous change of scale that carries the viewer from the glass slide in the hand to a single cell. Focus breathes when the magnification changes, a focal plane sweeps when the camera lands, and every scale bar, field of view and reading comes from the image's own metadata. References (grammar only): Charles and Ray Eames' *Powers of Ten* (on
- Essence: The specimen is a photograph / Scale is the camera / Focus has a grammar / Readings are measured / One reading per screen
- Not Satellite Briefing (no grey grade; the stain keeps its colour), not Sci-fi HUD (no glowing wireframes or crosshairs), not Data Storytelling (no chart paper), not a keynote (no slides or header bars).
- Palette: #F4F1EC #0B0D0F #2A3036 #181B1F
- Tech: 
- Type: Barlow Condensed, IBM Plex Mono, Noto Sans SC
- Camera: Locked frame, slow creep → evidence, a measurement; Truck at one magnification → a second sample of the same thing; Pull back to frame two marks → comparison; Focal-plane sweep → arriving; depth; The climb (reverse dive, scale bar jumping back) → consequence, scale
- Native moves: The dive. (fits: a biopsy to its cells; a coated surface to its crystals; a hair or skin section to its layers.) | Counting the colour. (fits: collagen in tissue; porosity in a ceramic; coverage of a coating; pigment in a sample.) | Two circles, one verdict. (fits: treated against untreated; edge against centre; before against after.) | The focal sweep and the ring. (fits: a nucleus; a grain; a fibre's diameter.)
- Sound: **Instrument foley**: the objective turret (a click, a detent, a small metal ring), a focus servo, pen on glass for each line drawn, a band-passed scan travel
- Pitfalls: Licences; Finding material for a new topic; Different samples never zoom into each other; Pixel size; Upsampling

### 90 Archive Light Table · `archive-lighttable` · Instruments & Evidence
- Demo: *Two Seconds Short* (40.0 s) — The telegram said 57 seconds; under a loupe, the Wrights' glass negatives and the archive say 59.
- Uses: Brand history, Archive stories, Museums
- Look: Real archive objects (glass negatives, slides, letters, telegrams, clippings, drawings) lie on a cool, backlit light table. A loupe comes down on one of them, and inside the glass the object comes alive: a negative turns positive, a line of type lights up, a number lifts off the page, a photograph opens into depth. Precise catalogue numbers, dates and readings are pinned to the objects. Clean, modern and quiet, with 
- Essence: The objects are real / Light comes from below / The loupe is the camera's door / Catalogue truth / One signal colour
- Not Halftone Dossier (no newsprint dots, no aged-paper grade), not Satellite Briefing (objects on a table, not the ground from orbit), not Data Storytelling (no charts; the numbers live on the objects), not a keynote (no slides or header bars).
- Palette: #F7F9FB #15171A #FF5A1F
- Tech: Canvas, shader
- Type: IBM Plex Mono, Noto Sans SC or Inter
- Camera: loupe landing + push into the lens → choosing one object; "look closer"; inside the lens: tracking along a line → reading; photograph space: dolly + parallax → being there; rise out of the lens → stepping back, the evidence noted; pull back to the whole table → scale; everything at once
- Native moves: Negative to positive under the loupe. (fits: a founder's portrait plate; a factory on a lantern slide; an X-ray film becoming the product inside.) | The line lights up. (fits: a ledger entry; a patent claim; the first order on an invoice.) | Into the photograph. (fits: the first shop front; a launch day crowd; an expedition camp.) | Measuring on the photograph. (fits: a race distance; a bridge span; a building's height.) | Two records, held side by side. (fits: a misprinted date; two versions of a founding story; specification against delivery.) | The table becomes the index. (fits: a company timeline; a collection catalogue; a product family.)
- Sound: **Ambience**: the light table's ballast hum (100 Hz and harmonics), starter clicks, room tone. Inside a photograph the hum gives way to that place's air.
- Pitfalls: Over-magnifying a weak scan; The loupe sweeping over empty table; Shear in the photograph space; Labels that scroll away; Vintage creep

### 91 Security X-ray · `security-xray` · Instruments & Evidence
- Demo: *Night Shift at Lane 3* (51.9 s) — One night at an airport screening console: a power bank, a bottle of water, and six live crabs that move in the CT.
- Uses: Airport and customs screening, Parcel and cargo inspection, Product internals
- Look: The film is seen through a baggage-screening console: objects are never shown, only their dual-energy X-ray image, where every material has its colour (organic orange, mixed green, metal blue, impenetrable black) and every outline comes from thickness, not from a drawing. The operator exists only as actions on the screen: a box dragged around an object, a zoom, a measurement, a material filter, a verdict. References 
- Essence: Transmission, not rendering. / The colour code is the language. / A machine with a person behind it. / Things are understood by their insides / Real rules.
- Not Sci-fi Hologram HUD (no invented glowing chrome: the console is plain, functional, dark), not Exploded Teardown (objects are never taken apart or lit as solids), not Under the Microscope, not a medical scan film (luggage, belts, trays, a checkpoint), not a keynote (no slides, no centred title pa
- Palette: #080F1A
- Tech: shader, three.js
- Type: IBM Plex Mono, Noto Sans SC
- Camera: Push from booth into the screen → attention narrowing; Tight crop on part of the console → one object, one reading; Operator zoom inside the image → suspicion; Locked frame with a panel → judging; CT orbit with push → seeing in 3D what the flat image hid
- Native moves: The scan curtain. (fits: revealing the contents of anything sealed; a product's insides at launch; a parcel at a sorting hub.) | Box, zoom, read. (fits: a compliance rule; a defect found on an assembly line; a counterfeit check.) | Measure against a rule. (fits: cabin-bag sizes; a part tolerance; a dose or volume.) | Material filter. (fits: finding the battery in a toy; wiring inside a wall; the metal frame of a shoe.) | Into CT. (fits: an animal hidden in a box; the mechanism of a watch; a component stack in a phone.) | Rescan. (fits: before/after; a fix verified; a recall.) | The shift. (fits: a night at a sorting centre; a year of shipments; a launch day.)
- Sound: **One family of console tones** (sine with a little second harmonic, soft edges): scan chirp, two-tone alarm, single clear tone, low buzzing refusal, rising b
- Pitfalls: Wrong colours for the material.; Clutter.; Thin things vanish; Open meshes and mirrored meshes; Text over the image.

### 92 Radar Sweep Documentary · `dark-documentary` · Instruments & Evidence
- Demo: *Catching the Moon* (52.0 s) — A storm at Parkes, 21 July 1969: a 64-metre dish tipped to its limit holds on and catches the moonwalk for the world.
- Uses: History of science and engineering, Archaeology, sites and reconstructions, Astronomy, deep space and survey
- Look: The world is black until a scan passes. A plane of light sweeps across terrain, machines and rooms; what it has touched lights up, then settles into echoes (contour lines, range rings, wireframe edges) that slowly fade. Facts arrive as instrument readings: thin titles, small monospaced type, gauges and timelines written on by the same scan, placed beside the thing they describe. References (grammar only): radar and s
- Essence: Existence is scanned. / Echoes are the material. / The subject keeps a cold rim. / Instrument reading, not presentation. / One warm accent
- Not LiDAR Survey (no point clouds, no measured scan data; the scan is a light, the echoes are line geometry), not Sci-fi Hologram HUD (no glowing chrome, no floating panels, no invented interfaces), not Satellite Briefing (not a map or overhead imagery), not a keynote (no slides, no centred title pa
- Palette: #B3DBFF #F2C48D #FF8C78 #EEF2F6 #C4CED8 #96A2B0 #3B3F44
- Tech: Canvas, WebGL, three.js
- Camera: Low camera near the ground, slow push → weight, presence of a machine or a vehicle; Side medium with a slow orbit → mechanism, an angle changing; Handheld close-up → stress, a part under load; Overhead or space view drifting around a globe → distance, connection between places; Interior hold, then a fast lateral track → attention snapping to the next thing
- Sound: Ambience first: wind (low, slow gusts), rain hiss, room tone; it drops away in space.
- Pitfalls: Night everywhere: a day scene left as black as night tells the wrong time. Lift the sky; Too dark to read: subject and labels sinking into black. Give the subject a rim and lift; A scan front passing right in front of the lens blows out the frame; fade the front near; Star flicker: sub-pixel stars and a rotating camera. Keep stars ≥ ~1.5 output px, below

### 93 Thermal Camera · `thermal-camera` · Instruments & Evidence
- Demo: *A Building on a Winter Night* (49.0 s) — A thermal camera circles an old apartment block on a snowy night: a leaking window, pipes inside the walls, a cat asleep on a warm bonnet, and the same block a year after its retrofit.
- Uses: Building and energy inspection, Wildlife at night, Machines and electrics
- Look: The film is seen through a radiometric thermal camera: a low-resolution, slightly noisy picture in an iron palette where brightness means temperature, with the camera's own instruments on screen (colour scale, spot meters, area boxes, isotherm, hot-spot tracker). A scan line or a split turns the ordinary night picture into heat, and every number on screen is read off the temperature image itself. References (grammar 
- Essence: Temperature is the picture. / It looks like a sensor. / Physics decides what glows. / The instruments are diegetic. / Two eyes, one place.
- Not Sci-fi Hologram HUD (no glowing wireframes, no invented sci-fi chrome), not Data Storytelling (no charts on paper), not a neon colour grade (no false colour without a scale), not Under the Microscope (no lab optics).
- Palette: #000008 #120554 #4D0894 #991294 #DB3352 #FA7812 #FFBF21 #FFFADB #2BD14A
- Tech: footage
- Camera: Fixed split with the camera trucking past → what the eye sees vs what the camera sees, side by side; Zoom / push onto one reading → inspection, suspicion; Crane or tilt over an edge → survey, extent; Low push onto a living thing → warmth, life; Locked twin frame (same scale) → judgement
- Native moves: The scan line. (fits: a server room at night; a kitchen before service; a forest edge at dusk.) | The split that travels. (fits: pipes in a floor; wiring behind a panel; blood flow under skin after exercise.) | Level and span. (fits: underfloor heating; moisture in a ceiling; a cooling solder joint.) | Isotherm alarm. (fits: overheating breakers; fever screening of a crowd of animals; leaking seals on a cold-store door.) | The hot-spot tracker jumps. (fits: a phone charger on a desk; an eye opening; a bearing starting to fail.) | Same scale, two times. (fits: a repaired roof; a fever going down; a machine after maintenance.) | Ghosts. (fits: a crime-free mystery; who sat where; how long ago.)
- Sound: **The instrument**: a faint fan hum whenever the camera is on; scan = electric hum + filtered noise sweep; lock-on beep with a quick roll of ticks; a two-tone
- Pitfalls: Glass is not transparent.; Reflections lie.; Too clean reads as CG.; Moiré from fine geometry; Numbers must match colours.

### 94 Data Storytelling · `dataviz` · Data & Maps
- Demo: *A Hundred Summers* (50.0 s) — A hundred years of summer temperatures, where the chart itself tells the story.
- Uses: Data journalism, Reports, Climate & science
- Look: A chart that tells a story: real data, drawn mark by mark on cream paper by a red–blue pencil, with handwritten notes pinned to the numbers. The chart itself is the camera, the rhythm and the plot. References (grammar only): Hans Rosling's *200 Countries, 200 Years, 4 Minutes* (one dot is a character), Ed Hawkins' warming stripes (a diverging ramp on a reference mean, no axes), The Pudding / NYT scrollytelling (one i
- Essence: 
- Not a dashboard (one idea at a time), not a keynote with charts (no slides), never decoration.
- Tech: Canvas
- Camera: Full view first, then dive to one mark → The pattern before the case; Pull back as axes grow out of the marks → The frame arrives with the unit; Track the pencil, newest mark at ~60 % of width → Progress: the past behind, the future ahead; Pedestal with rising data, a Dutch angle creeping in → Escalation, unease; Punch-in over 2 frames, decaying shake, jolt on rescale → Surprise, a broken frame
- Native moves: One mark = one fact. (fits: the first store a chain opened; the first patient of a trial; the first satellite launched.) | Axes grow with the story. (fits: revenue; a city's population; vaccination rates.) | Pinned annotations. (fits: an athlete's season; a family's migrations; releases on a usage curve.) | Breaking the frame. (fits: a viral spike; a price bubble; a record-breaking flood.) | Encoding morph. (fits: a budget as units of people; countries as a ranking; daily steps as a year strip.) | Scale switch. (fits: one day's energy use → a year; one species count → a region.) | The empty next cell. (fits: next year's election; the next launch; tomorrow's reading.)
- Sound: **Ambience** follows the places the notes evoke (J-cuts in, L-cuts out). **Foley** is graphite, paper and wood: tick-and-paper taps, scratches for handwriting
- Pitfalls: Select data columns by header name, never by index; print every fact the narration claim; Notes collide with later data → data-space pins, a memory zone.; A frame break rescaled too fast is invisible → hold the pierced state ≥ half a beat.; Right-aligned notes are still written left to right → the pencil hops to the first lette

### 95 Projection-Mapped Model · `white-model` · Data & Maps
- Demo: *How a Flattened City Grew Back* (40.0 s) — A projector paints Rotterdam's white model layer by layer, from the 1940 gap to today's towers.
- Uses: Urban planning, Exhibitions, City data
- Look: A pure white massing model of a real place stands on a plinth in a dark room, and a projector paints data onto it as light: one layer at a time, falling on the surfaces that face it, spilling a little past the plate. The model never changes; only the light on it does. References (grammar only): projection-mapped planning models in city galleries (the dark room, the soft throw, colour only on white surfaces); macro mo
- Essence: The model is real geometry of a real place / The model is white; data is light. / Layers arrive one at a time / A physical room / Every number on screen is computed from the same buildings
- Not Isometric Infographic (no diorama or icons), not Low-poly Island (no invented terrain), not Sci-fi Hologram HUD (no wireframes; light lands on matter), not Satellite Briefing (no imagery), not a laser-scan or point-cloud film (no scan lines; light is projected, not measured).
- Tech: ffmpeg, shader
- Camera: Crane up and back → the whole pattern only seen from above; Slow orbit with a rise → the city as a whole, layers accumulating; Boom down to a low angle against black → height, skyline; Side-on track along a line → a measured distance on the model; Pull back as the house lights return → the data stops; the object remains
- Native moves: Lights out, lamp on. (fits: a site before and after; a district before a plan is shown; any "now look closer".) | The hole. (fits: a war-damaged centre; a flood plain with no housing; land a company owns; a protected zone.) | Layers by time. (fits: a new town's growth; a campus master plan by phase; a port's expansion; a developer's portfolio by year.) | The rising level. (fits: building heights; sea-level or flood depth; floor counts; a height limit being tested.) | The sun clock. (fits: a new tower's shadow on a park; winter light in a courtyard; solar panels' best roofs; a street's daylight hou) | The pick-out. (fits: a listed building; the plot for sale; the hospital in an evacuation plan.)
- Sound: **The room**: room tone, the projector fan (hum + filtered air) rising when the lamp strikes, relays for the house lights, a lamp strike (zap + thump), the ai
- Pitfalls: Wall normals; Warm HDRIs turn the white model beige; GTAO on wide grazing views; A low sun lights facades, not roofs; Hairline scan lines read as laser scanning

### 96 Data Physicalization · `data-physical` · Data & Maps
- Demo: *Two Spirals* (39.4 s) — Twelve years of wind and solar stacked as real plates, spiralling round a walnut dial until solar overtakes.
- Uses: Annual reports, Investor decks, Energy data
- Look: Real statistics built as real objects: every unit is a countable piece of material (a plate, a block, a coin, a bar) stacked to exact scale on a crafted base, shot like a product in a studio — soft key, long shadows, shallow depth of field, physically based materials. The camera reads a number at the edge of one plate, follows the data as it grows, and pulls back until the chart is an installation. References (gramma
- Essence: The unit is an object. / Scale is exact. / Studio light, real matter. / Growth is assembly. / The pull-back. / Every number has a source on screen
- Not Isometric Infographic (no icons, no flat colour coding), not Glass Product Render (the object is data), not Data Storytelling (no paper chart or inked axes), not Dark Tech Keynote (no black stage or neon), not Brick Toy (no toy proportions, no characters).
- Palette: #C4BEB4 #C8CCD1 #9FD3D6 #D2B07A #1C1D20 #D4521C
- Tech: Canvas
- Type: Inter 200–300, Noto Sans SC 500, "数据：IRENA (2026
- Camera: Low lateral track along the series → time passing; growth; Locked three-quarter frame on two subjects → comparison; Crane with the rising top → accumulation; Pull-back to near top view → the whole as an object; Slow orbit around the base → the installation as sculpture
- Native moves: The unit close-up. (fits: tonnes of CO₂ as steel plates; a budget as banknote bricks; a population as wooden discs.) | The paired climb. (fits: imports vs exports; renewables vs fossil capacity; two companies' revenue.) | The feed. (fits: this year's new hires on last year's team; a quarter's sales; a record harvest.) | Chart to installation. (fits: twelve months as a clock; regions as a map-shaped base; product lines as a city.) | The last object. (fits: a total; a ratio; a target met.)
- Sound: **The material's own sound** is the foley: metal plates tick bright and short (inharmonic partials 3–8 kHz), acrylic toks duller (1–3 kHz), wood knocks, coins
- Pitfalls: Two materials too alike (bright aluminium vs clear acrylic) read as one series: give one; Long shadows and warm reflections turn metal brown at distance: add a cool rim light and; Thin pieces moiré at 2–3 px per layer: random per-piece value and offset, 2× supersampli; A reading pinned to a moving object can leave the frame: clamp it to a safe box.

### 97 Transit Map · `transit-map` · Data & Maps
- Demo: *6 Kilometres* (47.0 s) — A printed metro map grows from one 6 km line in 1993 to 21 lines and 906 km.
- Uses: Transport, Growth over time, Networks
- Look: A metro schematic printed on a physical sheet: lines held to eight directions, white stops, black-outlined interchange capsules, water as a flat blue band. The network is drawn on by glowing pen tips while a real perspective camera moves over the paper: it rides a tip, drops low where a line dives under water, pulls back through levels of detail and sweeps across the densest knot at a low angle with a shallow focus. 
- Essence: Eight directions only. / Growth is drawing. / Ink on a sheet. / Words are printed. / One map, many scales.
- Not Data Storytelling (even a time chart is drawn as two lines with stops), not Blueprint (no white-on-blue linework), not Isometric Infographic (the map is flat; depth comes from the camera), not a 3D city map (no extruded buildings, no terrain), not a keynote (no slides, header bars, centred title
- Palette: #F2EEE5 #1B1C1E #4A4740 #BCD6EA #8FB5D6 #5F88AD #E3002B #24346E
- Tech: Canvas, WebGL
- Camera: drop low where a line meets water → tilt ~60°, 185 px/G, aperture 26, eased in and out over ~0.5 s; continuous pull-back with level-of-detail changes → tilt 12° → 0°, 80 → 50 px/G, aperture 6 → 0; low oblique sweep with shallow focus → tilt 57–62°, heading swinging about 40°, ~100 px/G, aperture 24, inked depth extended; glide across the sheet to another panel → tilt rises to ~25° mid-move and back to 0°, aperture up to 8; rise until the sheet edge and the table show → tilt ~30°, ~40 px/G
- Native moves: The pen tip. (fits: a product roadmap; a migration route; a career, job by job.) | The interchange that falls. (fits: two teams merging; a treaty; two rivers joining.) | The tunnel under the water. (fits: a cable under the sea; a deadline crossed; going public.) | Time lines. (fits: two companies' growth; two countries' rollouts; a project against its plan.) | Levels of detail. (fits: zooming from a street to a city; from a team to a company; from a gene to a genome map.) | You are here. (fits: an origin story; a recap; a call to visit.) | The odometer. (fits: kilometres, users, stores, sensors.) | The plate by the lens. (fits: a place that matters; a stop someone uses every day; a product's home.)
- Sound: **Tuned percussion** for drawing and stops: glockenspiel, marimba, vibraphone; a stop is a pluck, an interchange a pop with a low thump.
- Pitfalls: Off-grid geometry; Labels over lines, or labels that jump; Parallel lines sharing a corridor; Too much text in wide shots; A flat map

### 98 3D Map Explainer · `map-explainer` · Data & Maps
- Demo: *Strait of Hormuz* (52.0 s) — From the globe down into the strait a fifth of the world's oil squeezes through: two lanes, a cut through the sea floor, and pipelines that can carry only a fraction of it around.
- Uses: News and geopolitics, Energy, trade and shipping, Rivers, borders and terrain
- Look: Real elevation and real imagery built into a three-dimensional map with the vertical exaggerated, lit by one warm, low sun; a sea coloured by its real depth; and over it a layer of data that glows, flows and lights up along true geography: routes, lanes, measurements, pillars. One camera falls from space into the place, flies over it, cuts it open, and climbs back out. References (grammar only): news organisations' 3
- Essence: The ground is real data. / Two layers. / Relief stands up. / The data layer advances. / One camera, one world.
- Not Satellite Briefing (grey analyst imagery seen straight down, hairline measurements), not Transit Map (an abstract diagram), not Isometric Infographic or Low-poly Island (no stylised diorama), not Sci-fi Hologram HUD (no invented chrome, no wireframe terrain), not a slide deck over a map (no head
- Palette: #0E2230 #1F5A5C #E8D2A6 #FFA63D #FFC36B #D9E6EE #F4E6CF #F6EEE0 #2B2119
- Tech: shader
- Type: Barlow Condensed, Noto Sans SC
- Camera: Dive and level out (log distance, pitch from ~80° to ~45°) → arriving; Near-locked oblique → reading a measurement; Orbit + crane down to the cut → looking under the surface; Low tracking shot along a line → travelling it; Crane up around a quantity → weight, scale
- Native moves: The dive from orbit. (fits: any place that matters to the world; a city in a country; a reef in an ocean.) | Flows converge. (fits: commuters into a city centre; tributaries into a river; roads into a pass.) | A line ignites along its true course. (fits: a rail line; a border; a pipeline; a migration route.) | Cut the map open. (fits: the depth of a lake; a river valley; a tunnel under a mountain; an aquifer.) | Fly the line. (fits: a bridge's span; a canal; a runway; a front line.) | Quantities on the ground. (fits: a river's yearly discharge; a dam's output; harvests by region.) | Back to the world. (fits: where things go next; who depends on this place.)
- Sound: **Score**: low plucked strings for a pulse, cello spiccato when things move, bowed vibraphone and harp for light and air, hand chimes or glockenspiel for each
- Pitfalls: Licences; Facts; Resolution; Mercator vs sphere; Shimmer

### 99 Blob Simulation · `pip-simulation` · Data & Maps
- Demo: *Is Faster Better?* (52.0 s) — 160 flocked Pips race for beans: the fast ones eat first and run dry first, and after 20 generations the board turns blue.
- Uses: Evolution and natural selection, Game theory and agent-based models, Epidemics, queues and markets
- Look: A crowd of small flocked characters, the Pips, runs a real simulation on a warm paper lab board: evolution, games, epidemics, queues, markets. The rules are written in code, the outcome is computed, and the result is shown with the Pips themselves: they are the data points, and at the end they line up into the chart. References (grammar only): agent-based simulation explainers on video (one character = one individual
- Essence: The simulation is real. / One Pip = one individual. / A character you can follow. / A lab bench, not a screen.
- Not Isometric Infographic (no icon people, no isometric diagram, real perspective and depth of field), not Data Storytelling (charts are never floating panels), not Brick Toy or Low-poly Island (soft flocked bodies, not plastic or facets), not a game HUD.
- Palette: #4A6FE3 #8B67D6 #E0607E #F2604A #F6BE45 #4FBF8F #262A3B #ECE6DA #E0D7C7
- Tech: Canvas, shader, three.js
- Sound: Warm mallets and plucks: marimba, kalimba, hang, glockenspiel, xylophone, vibraphone (struck and bowed), harp, pizzicato and sustained cellos, woodblock; a sy
- Pitfalls: Translucent, jelly, glass or clear-coated Pips look cheap and refract each other; keep t; Fibre normals shimmer in motion without mipmaps and anisotropy; supersample.; Shadow cameras that follow the camera make shadows swim; fix the sun.; Screen-space AO on hundreds of small bodies flickers and halos; use contact blobs.

