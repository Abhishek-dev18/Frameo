# Debug Diaries #036 · "Empty Address" — TREATMENT

Status (3 Dec 2026): script written, style chosen, treatment done. **Voice blocked**: Sarvam API returned 402
"No credits available", so p*.mp3, the page, mix and render were not made. Re-run: voice script.txt → tighten.py →
map phrase times onto the cue map below → build the page in halftone-dossier.

## Incident (facts, all from AWS's own summary unless noted)
- AWS US-EAST-1 (N. Virginia), 19–20 Oct 2025. DynamoDB DNS failure 11:48 PM PDT 19 Oct → DynamoDB recovered
  2:40 AM PDT 20 Oct; knock-on: EC2 launches impaired until 1:50 PM (~14 h), NLB 5:30 AM–2:09 PM.
- DNS management: a **DNS Planner** (watches load-balancer health, periodically makes a new DNS plan per endpoint) and
  **three DNS Enactors**, one per Availability Zone, each independently applying plans to Route 53.
- Race: one Enactor was unusually delayed; the Planner kept making newer plans; a second Enactor applied the newest plan
  and ran clean-up (deletes plans much older than the one it just applied); the delayed Enactor then applied its
  **old plan over the newer one**. Its "is my plan newer?" check had been done at the start, so it was stale; clean-up
  then **deleted that old plan, which was now the active one** → "all IP addresses for the regional endpoint were
  immediately removed" → empty DNS record for dynamodb.us-east-1.amazonaws.com, left in an inconsistent state
  automation couldn't repair.
- Fix: manual operator intervention (identified 12:38 AM, DNS info restored 2:25 AM); AWS disabled DynamoDB DNS
  Planner + Enactor automation worldwide until the race is fixed and protections against applying incorrect plans exist.
- Scale: "over 17 million Downdetector reports" (Ookla, via FoneArena). Apps named in press: Snapchat, Fortnite,
  Alexa/Ring (Al Jazeera, TechRadar, OPB/AP).

## Story shape → style
Shape: a whodunit with a wrong suspect (the database "crashed") and two culprits whose timing overlapped (a slow writer
+ a clean-up), around one object (the address record).
Candidates (STYLE-REF §3 scoring a×2, b, c, d, e):
- **halftone-dossier** — stamp = NOT GUILTY on the database, ROOT CAUSE on the race; evidence board = the timeline of
  plans; mugshot = the slow Enactor. a 3×2, b 3, c 2, d 3, e 3 (Print station; last two were Light & Lines, Screens) = 17
- precise-mechanism — "true slow motion of one contact" = the race window. a 2×2, b 2, c 2, d 2, e 3 = 13
- pip-simulation — race between actors. a 2×2, b 2, c 1, d 2, e 3 = 12
**Pick: Halftone Dossier (halftone-dossier)** — the stamp slams NOT GUILTY on the database (the wrong guess) and
ROOT CAUSE on the stale plan; the evidence board carries the race timeline.

Palette (within the style's logic, away from 035's spreadsheet greens): cream paper · navy ink · cobalt (overprint
shadow) · mustard (highlight / keywords) · vermilion (stamps, alarms = failure) · teal (the fix = good colour).
Fonts self-hosted: a black slab serif (headlines), Bagel Fat One (numerals), JetBrains Mono 800 (HUD/records), a
black sans for captions + stamps.

## Structures considered
1. Case file read exhibit by exhibit (impact → suspect → board → verdict) — **chosen**.
2. Declassified report unredacted line by line (redaction lifts on the empty record).
3. Missing-person file working backwards from "address last seen 11:48 PM".

## Logline
"The case of the missing address": half the internet stops, everyone accuses the database, but the database was alive;
its address was erased by two honest workers whose timing crossed.

## Shot list / beat sheet (times to be set from tighten.py phrase starts)
1. HOOK — evidence-bag opening: a phone (generic, no logos) on dark navy ground; three app chips (text names
   Snapchat / Fortnite / Alexa) pop and get a vermilion "DOWN" each; caption "Sab ek saath band? Kaise?". Shake on 3rd.
2. STAKES — accusation frame: folder slides in, "CASE #036 · US-EAST-1 · 20 OCT 2025"; giant halftone numeral
   "17M+" bleeds off frame (Downdetector reports, Ookla); headline "THE MISSING ADDRESS". Progress: IMPACT.
3. FOLLOW ONE REQUEST — Exhibit A, pan across the board: an envelope "GET /orders" travels app → DNS address book
   ("dynamodb.us-east-1 → ?") → DynamoDB. The Planner (clerk) writes plan cards; three Enactor rubber-stamp clerks
   (AZ-a, AZ-b, AZ-c) carry them to the book. Progress: INVESTIGATE.
4. BREAK + WRONG GUESS — 11:48 PM clock; the address book line prints EMPTY (redaction bar with nothing under it);
   mugshot of "DATABASE" with height chart, flash… dots swell; it's healthy (pulse line) → stamp **NOT GUILTY**
   (silence before it). Caption "Database zinda tha, bas pata gayab." Progress: CLUE.
5. ROOT CAUSE + TWIST + FIX — Exhibit B, snap zoom into the timeline: Enactor #1 checks "plan 101 newer? YES" at the
   start, gets stuck (clock spins); Enactor #2 applies plan 145 and starts clean-up; #1 finally writes plan 101 OVER
   145; clean-up shreds plan 101 ("old!") — but it was live → record blank. Stamp **ROOT CAUSE: RACE**. Twist line:
   "the check happened at the start, not at write time". Fix: hand-written address back in teal ink; stamp
   "AUTOMATION PAUSED · WORLDWIDE". Illustrative plan numbers labelled "plan numbers illustrative". Progress: ROOT CAUSE
   → FIX.
6. TAKEAWAY — file goes into a drawer full of files; headline "Check at write time, not just at the start."; closing
   card "Follow Debug Diaries" + @debugdiaries.io.
Channel identity: HUD "DEBUG DIARIES · #036" top-left chip; 5 rubber-stamp boxes (IMPACT · INVESTIGATE · CLUE ·
ROOT CAUSE · FIX) along the bottom margin above the caption bar, inked one by one.

## Sound table
Bed: synth pop-print kit (kick/snare/hat, square bass, marimba pluck), ~15 dB under voice, sidechain-ducked.
Foley: paper slide on folder, shutter + flash on mugshot, stamp boom+click on every stamp, typewriter on the record,
clock tick during the stuck Enactor, shredder on clean-up, pops on glyphs. Near-silence before NOT GUILTY and before
ROOT CAUSE; whoosh into each dot wipe (J-cut the next voice part under it twice).

## Sources
- AWS, "Summary of the Amazon DynamoDB Service Disruption in the Northern Virginia (US-EAST-1) Region": https://aws.amazon.com/message/101925
- Ookla via FoneArena, largest outages of 2025: https://www.fonearena.com/blog/471254/largest-outages-2025-ookla.html
- The Register, "A single DNS race condition brought Amazon's cloud empire to its knees": https://www.theregister.com/2025/10/23/amazon_outage_postmortem/
- Al Jazeera live blog (Snapchat and other apps down): https://www.aljazeera.com/amp/news/liveblog/2025/10/20/live-snapchat-other-apps-sites-down-as-outage-hits-amazon-web-services
