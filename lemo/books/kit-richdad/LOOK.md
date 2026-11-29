# One Page · Rich Dad Poor Dad — slot E look (keep identical every episode)

Lemo-Opuscar **midcentury-toon** (1950s classroom-film look). `index.html` = the style's engine (toon.js, MIT, inlined
unchanged) + our portrait rig (1080x1920). Copy `index.html` + `fonts/` into `lemo/books/richdad-NN/` and write only
`film.js` (`const FILM = {ep, dur, ev, subs, followAt, money: true, draw(c, t)}`) and `mix.py`. Reference: `richdad-01/`.
`?clean=1` renders the picture without header/subtitles/pill (cover backgrounds).

## Colour
- Paper `#F4EAD5`, ink `#2B2420`. ONE accent, teal `#2E7D74` (light `#8ACFC6`): "you", the better question, sparkles,
  the follow pill, the cover highlight (`accent #2E7D74`, `accent_ink #FFFFFF`).
- Poor Dad = mustard cardigan, glasses, teal tie, carries a blue book. Rich Dad = coral jacket, mustard bow tie, dark
  bowler hat, a ₹ coin. Never change these designs. Other people (uncles, "you") get blue / olive / teal coats.
- One colour plane per scene + darker floor band + broken horizon at y≈1440. Grounds rotate: blue `#B5C8DE`, olive
  `#CBD08E`, oat `#EADBC0`, pink `#F0B4A8`. Never a dad on his own coat colour.

## Type
- Kicker: Oleo Script Bold 72 px teal (writes on left→right). Titles: Alfa Slab One 72–92 px ink on an offset colour plate.
- Body/cards/tags/subtitles: Jost 500/600 (Inter fallback for ₹ → ·).
- Header `ONE PAGE · RICH DAD POOR DAD · EP NN/12` 30 px, letter-spaced, on a paper band (0–150) with teal sparkles.
- `NOT FINANCIAL ADVICE` 22 px under the header on every reel.
- Subtitle: paper caption card, thin ink border, teal turning sparkles at the ends, 42 px (min 34), max 2 lines, bottom at y 1712.
- Follow pill (teal, "Follow @onepagebytes") at y 1500 from the start of part 6.

## Layout / grammar
- Title block y≈300; cards / tags y 560–1000; people stand on y 1440 (s 0.6–1.1). Keep everything above y≈1720.
- Speech = paper cards with back-ease pop; facts = star-bullet pill tags; a wrong belief gets a coral strike, an arrow
  leads to the better question on a teal card; medallions (ink disc + sunburst) stamp a key word (TODAY, ?).
- Transitions: bottom-up colour-block wipe (0.45 s) between voice parts; side wipe for "the other side". No dissolves.
- Bodies hold still; arms, eyes (blink), mouth (talk on twos) move. Controversial claims labelled "Kiyosaki's view" and
  followed by "the other side".

## Voice & sound
- Sarvam repo default (shubh_enhi_ads, bulbul:v4-flash, pace 0.95), tighten.py defaults, voice at 0.6 s.
- Original cool-jazz combo in `mix.py`: one vibraphone chord per scene, pizzicato walking bass at 112 bpm, brushes,
  a short soft flute phrase per scene; celesta pops for cards/tags, rubber-stamp thump for medallions, paper swish for
  wipes; music ducked ~8 dB under the voice, 1 s fade.
