# Debug Diaries #043 · "Two DVLs" · Treatment (style: transit-map)

Incident: NATS (UK air traffic control) flight-plan system failure, bank-holiday Monday 28 Aug 2023. A French Bee
flight plan (Los Angeles → Paris Orly) reached NATS at 08:32 BST; FPRSA-R (which extracts the UK part of each plan) met
two different waypoints sharing the designator "DVL" (Devils Lake, USA / Deauville, France), could not build a valid UK
segment, and put itself into fail-safe maintenance mode; the backup ran the same logic and stopped the same way.
Manual processing; ~1,500+ flights cancelled on the day, 700,000+ passengers affected (CAA independent review);
on-call engineer took ~1.5 h to reach site for the full restart; fix = plan removed, restart, Frequentis software change.

Story shape: one flight plan travelling a route + a pipeline; the bug is a NAME that appears twice on the map.
Candidates: transit-map 17 (two stations with the same name IS the root cause; pen tip = the plan's journey; fresh,
last used #037), blueprint 15, assembly-line-diagram 14 (used #038). Choice: transit-map.

Logline: two stations, one name — and a whole country's sky stopped.
Structure (of 3: chronological board → route; whodunit; follow-the-plan) → follow-the-plan.
Shots: 1 departure board printed on the sheet, CANCELLED stamps roll in (hook) · 2 pull back to the whole map, odometer
date / cancelled / passengers · 3 pen tip rides the flight route LAX → DVL → Atlantic → UK airspace → DVL → ORY ·
4 the plan's pipeline: Eurocontrol → FPRSA capsule falls (interchange move) → controllers · 5 break: capsule rims red,
PRIMARY then BACKUP dots die, controllers line drains · 6 wrong guesses struck out (cyber attack, hardware) ·
7 push in: both DVL stations ring; a red search tip from the UK exit runs to the WRONG DVL across the ocean (native move
at the peak) · 8 twist panel + odometer 90 MIN · 9 fix: plan stamped REMOVED, pipeline redrawn green · 10 lesson printed
on the sheet under a paper veil, end card.
Sound: marimba/glock ostinato gains a voice per line, two-note chime at turns, felt glide under tips, pluck per stop,
whistle + thump for the falling capsule, ratchet for the counter, near-silence before the break and the lesson.
Camera: top-view 2D (time budget) with pushes, rides and pull-backs; vertical layout.
