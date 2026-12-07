# Debug Diaries #038 "One Blank Field" — treatment (Assembly-Line Diagram)

Incident: Google Cloud global outage, 12 Jun 2025 (~10:49–13:49 PDT, ~3 h; us-central1 up to ~2 h 40 m to recover).
A quota-policy check added to Service Control on 29 May had no blank-value handling and no feature flag; a policy with
blank fields, written to Spanner, replicated to every region in seconds, the null pointer crash-looped Service Control
everywhere. Red-button kill switch ready ~25 min / done ~40 min; restarting tasks herded onto Spanner (no randomized
exponential backoff). Knock-on: Cloudflare Workers KV 90.22 % of requests failed (2 h 28 m); Spotify, Discord, Snapchat
spikes on Downdetector.

## Story shape
One request followed through a line of departments (intake → guard → rulebook → regions → apps). The bug is a bad
"part" (a blank policy sheet) fed into the line that every station copies → the line stops everywhere.

## Three structures considered
1. Porthole hook (the outside world: your app fails) → pull back into the factory → ride one request crate through the
   stations → the blank sheet enters the copier and floods every region → crash/restart loop → zoom into the guard's
   machine (root cause) → kill switch + the herd twist → great pull-back lit teal. **Chosen**: opens on the porthole
   (not the demo's title-sign opening), ends on the line relit then the nameplate.
2. Two cargoes racing (good policy vs blank policy). Rejected: the voice follows one request.
3. Factory going dark station by station as the opening. Rejected: weaker "you" hook.

## Logline
The guard at Google Cloud's door read one rule sheet with a blank line, and the whole internet's queue stopped.

## Stations (metaphor said straight; plaque = machine | real thing)
1 INTAKE | API front door — belt + hatch, teal crates = requests.
2 GUARD | Service Control — worker with STOP/GO sign, stamp press (PERMISSION, QUOTA).
3 RULEBOOK | Spanner — shelves of ochre binders, a copier press that pipes copies to every region.
4 REGIONS — five small guard booths, one lamp each.
Outside (paper): app shops SPOTIFY, DISCORD, CLOUDFLARE, SNAPCHAT (names as text only).

Spot colours: teal = healthy requests / the fix, ochre = policy (rules) and numbers, vermilion = failure. Ground indigo.

## Beat sheet / cue map (voice times from tighten.py)
| t | beat | picture | camera |
|---|---|---|---|
| 0–7.0 | YOU hook | porthole POV: phone "SPOTIFY ▶" → "can't play"; 4.2 "DISCORD offline"; 5.9 "SAB EK SAATH?" | porthole (circular mask) |
| 7.2–19.8 | stakes | title sign drops on chains "GOOGLE CLOUD"; 8.3 clock spins "~3 HRS"; 9.4 every region lamp red; 13.6 gauge "KV 90% FAILED"; 17.8 a sheet with one blank line | pull back to the whole tower; push to the sheet |
| 20–36.8 | follow one request | crate rides belt (21.8), passes the hatch (23.3), guard (25.4/27) stamps PERMISSION ✓ QUOTA ✓ (28.1); guard reads a binder via the ochre pipe (31); copier pipes to every region (34.6) | truck with cargo → tilt down chute → pull back |
| 37–51.9 | break + wrong guess | blank sheet into the copier (37); close-up blank field (39.5); ochre pulses to 5 regions "SECONDS" (41.3); guard reads → CRASH (45.2), restart (46.1), crash (46.9); suspect signs CYBERATTACK? NETWORK? (47.8) stamped NOT IT (50.1) | push in, pull back, tilt up |
| 52–74.6 | cause + twist + fix | guard machine panel: illustrative code; "NO FEATURE FLAG" (59); "NEVER RAN" clock (60.6); "NULL POINTER" slam (62.9); KILL SWITCH pressed, ~40 MIN teal (63.8); TWIST herd of guards stampede the rulebook (66.7), overload gauge; "BIGGEST REGION ~2h40m" (70.7); fix plaque "RANDOM BACKOFF" | push into the machine, whip down, pull back |
| 74.8–85 | takeaway | great pull-back, line relit teal station by station; plaques "NEVER RAN = NOT TESTED", "FLAG IT · EXPECT BLANKS"; 82.3 end nameplate "FOLLOW DEBUG DIARIES" | the great pull-back |

Peak native move: *station starts* inverted — the copier sends the blank sheet and every station's lamp flips red in
sequence; then *light the whole line* in teal at the end.

Channel identity: gantry strip "DEBUG DIARIES · #038" + five numbered station circles (IMPACT, INVESTIGATE, CLUE,
ROOT CAUSE, FIX) that fill as reached; work-ticket subtitles bottom-left (English only: Chinese line of the style
replaced by romanised Hinglish on plaques).

## Sound table
March ~120 BPM (bassoon-ish bass, clarinet-ish line, woodblock, glock on lights); stops dead at the crash (45.2) and
near-silence before the root cause (51.9) and before the null pointer (62.8); foley: chain rattle on signs, stamp press,
belt rollers, alarm bell on crash, button clunk on kill switch, footstep patter for the herd, whoosh on tilts.
Voice on top, bed ~15 dB under and ducked.
