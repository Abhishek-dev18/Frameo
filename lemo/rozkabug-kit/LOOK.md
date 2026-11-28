# Roz Ka Bug — series look (keep identical every episode)

Everyday Indian tech frustrations explained as bug stories. Built with the Lemo-Opuscar **stick-explainer** style
(engine: copy `lemo/rozkabug-01/index.html`, which carries the style's rig adapted to 1080x1920; write the film in `film.js`).
Reference episode: `lemo/rozkabug-01/` (UPI Pending). Reuse its technique, never its story or shots.

## Colour (the style's one-accent rule)
- Paper `#F3F0EA`, ink `#24242C`, mute `#9C978C`, tint `#E2DDD2`.
- ONE accent, coral `#EB4A2A`: "you" (always an accent figure on the left of the system line), the money/request
  running along joined hands, and the bug moment. Never a second highlight colour on screen.
- Cover accent: the same coral (`accent #EB4A2A`, `accent_ink #FFFFFF`).

## Type
- Jost (OFL) with Inter as fallback for ₹ ✓ ✗ → ↓ (`EN = 'Jost, InterX'`).
- Top-left header: `ROZ KA BUG` small caps mute + `· NN` in coral; `DEBUG DIARIES` top-right. Margin 84 px.
- Statements 78 px / 600, left-aligned from y ≈ 250; big numbers 150–170 px; small caps labels 22 px +3 tracking.
- English subtitles bottom-left: 4–5 px coral bar at the margin, 38 px ink, max 2 lines, last line baseline y ≈ 1712, no box.

## Layout (portrait)
- System line at y ≈ 1420; figures S ≈ 440 standing at gy 1380, chain spacing ≈ 0.57 × S (xs 170 / 420 / 670 / 920).
- Labels under each figure in two small-caps lines. Keep figures above y ≈ 1560, text blocks between y 200 and 820.

## Grammar
- Systems are people holding hands on the line (you → your bank → NPCI → other bank …).
- The bug is a native move: a hand **lets go**, something carried **drops and greys**, a **flood** of pings swamps one figure.
- The fix: the accent runs back along the joined hands. Ending: everyone turns to face you; a two-option dilemma card (A / B).

## Voice & sound
- Sarvam `shubh_hi_stories_mixed` (warm Hinglish storyteller), pace 0.95, tighten.py defaults. Voice starts at 0.6 s.
- Kalimba for pops/clasps, glockenspiel for money passing nodes, marimba ticks for countdowns, low soft hit for the bug,
  quiet vibraphone bed per shot, music ducked under the voice (`lemo/rozkabug-01/mix.py`).
