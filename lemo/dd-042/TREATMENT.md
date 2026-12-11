# Debug Diaries #042 "Directory Down" — treatment (style: Halftone Dossier, halftone-dossier)

Incident: Roblox, 28–31 Oct 2021 (Halloween weekend), 73 hours. Consul (service discovery / KV, "the phone directory")
became the single point of failure: (1) Consul's relatively new streaming feature, enabled on a traffic-routing backend on
27 Oct 14:00, caused heavy contention on a single Go channel under unusually high read+write load; (2) BoltDB (Consul's
Raft log store) hit a pathological freelist case: each append (≤16 kB) wrote a ~7.8 MB freelist; 4.2 GB file, 489 MB data.
Wrong guess: degraded hardware → node swaps, then 128-core machines (made it worse). Twist: telemetry depended on Consul.
Fix: streaming disabled (30 Oct 15:51), BoltDB compacted, players let back via DNS steering in ~10 % steps, 100 % at
16:45 on 31 Oct. Source: Roblox, "Roblox Return to Service 10/28-10/31 2021" (Jan 2022).

Tier: FAMOUS (this week's big outages: Apple 8–9 Dec, Cloudflare 8 Dec Paris DO, Amadeus 9 Dec, have no stated cause;
GitHub/Cloudflare/Microsoft already covered). Gaming + Halloween + "3 days" = strong hook for a young Indian audience.

Story shape: a whodunit with a wrong suspect (hardware) and two real culprits + a blindfolded detective (monitoring on the
suspect). Candidates: halftone-dossier (accusation frame, numbered exhibits, NOT GUILTY / ROOT CAUSE stamps, redaction),
precise-mechanism (follow the force through one contended channel), circuit-board (pulse path; used #039, Light & Lines).
Scores (native×2, beats, code, cost, fresh): dossier 4+3+3+3+3 = 16; mechanism 6+2+2+2+3 = 15; circuit 4+2+3+3+1 = 13.
→ Halftone Dossier. Print station after #041 Data & Maps. Not used in the last 4 made episodes.

## Three structures → choice
1. Mugshot-first (open on the hardware suspect) — spoils the wrong guess. ✗
2. Declassified report, pages unredacted one by one — slow for a 3-s hook. ✗
3. **Evidence bag opening** (one phone on dark ink: LOADING… → OFFLINE stamp) → the case file assembles: accusation
   frame with counts → Exhibit A follows one join request → the queue + mugshot of the wrong suspect stamped NOT GUILTY →
   Exhibits B + C pinned, ROOT CAUSE stamp, redaction-style "BLIND" twist → fix sheet with teal ticks and a 10 % → 100 %
   bar, CASE CLOSED → the lesson card, the file goes into the drawer, Follow card. ✓

Logline: you pressed Play and waited three days; the file shows the phone directory everybody asks was choking on one
lane and a bloated diary, while the detectives' own eyes ran through that same directory.

## Inks (5 + paper)
manila paper #EFE2C4 · sepia-black ink #2A1E16 (outlines, text, caption bar) · teal #2C7C78 (overprint shadow + FIX/good) ·
mustard #E7A928 (highlight keyword/numerals) · vermilion #D8432B (stamps, alarms, failure). Scene 1 is a night scene: ink
ground with a lighter sepia dot layer.

## Shots / beat sheet (times from tighten.py)
| t | beat | shot | camera | tab |
|---|---|---|---|---|
| 0.0–7.5 | HOOK | evidence bag: phone on ink ground, spinner, "LOADING…"; 3.3 spinner stalls red; 5.6 OFFLINE stamp + "3 DAYS"; 6.5 "WHAT HAPPENED?" | slow push-in, shake on stamp | IMPACT |
| 7.5–18.2 | STAKES | accusation frame "THE CASE OF THE 73-HOUR OUTAGE", giant halftone 73, counts 1–3 slide in; 16.9 SERVERS UP stamp (teal) | locked with beat pulse | IMPACT |
| 18.2–34.6 | FOLLOW | Exhibit A: a JOIN REQUEST slip travels phone → CONSUL (phone directory) → BOLTDB (diary); bubble "where's my game server?" | pan following the slip | INVESTIGATE |
| 34.6–49.6 | BREAK + WRONG GUESS | queue of slips piling at the directory, dots crowd the edges; mugshot of HARDWARE w/ height chart + flash; 64→128 cores; NOT GUILTY stamp | push-in; flash; shake | INVESTIGATE |
| 49.6–68.1 | CAUSE + TWIST | evidence board: Exhibit B streaming switch + funnel into one lane; Exhibit C ledger 16 kB vs 7.8 MB (to scale); ROOT CAUSE stamp; "MONITORING → CONSUL" card with redaction bar BLIND | snap zoom into C | CLUE → ROOT CAUSE |
| 68.1–75.5 | FIX | fix sheet: teal ticks STREAMING OFF, BOLTDB COMPACTED, PLAYERS BACK bar in 10 % steps; CASE CLOSED (teal) | locked | FIX |
| 75.5–end | TAKEAWAY | headline card + file slides into a drawer of files → Follow card | pull back | FIX |

Signature native move: the stamp (NOT GUILTY on hardware → ROOT CAUSE on the real pair → CASE CLOSED). Transitions: dot
wipes at every part boundary (different wipe ink each), one hard cut at the fix sheet.

## Sound (mix.py)
Pop-print synth kit: kick/snare/hat at 100 BPM, square 8th bass, marimba-like pluck melody; foley from window.EV: glyph
pops, paper slides, typewriter ticks, camera shutter + flash, stamp = pitch-drop boom + click; music empties ~0.6 s
before NOT GUILTY and ROOT CAUSE (near-silences); bed bright major after the fix. Voice on top, bed ~15 dB under, ducked.

Channel identity: chip "DEBUG DIARIES · #042" top-left, REC dot + "CASE 28·10·21" top-right, 5 folder tabs
IMPACT · INVESTIGATE · CLUE · ROOT CAUSE · FIX under the HUD. Captions = the style's caption bar (English, keyword in mustard).
On-screen IP "10.0.4.12" and key names are illustrative.
