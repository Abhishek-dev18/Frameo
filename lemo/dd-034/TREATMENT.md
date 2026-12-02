# Debug Diaries #034 "43 Seconds" — treatment (style: circuit-board)

Incident: GitHub, 21–22 Oct 2018. 43 s loss of connectivity (optical equipment replacement) between the US East Coast
network hub and the primary East Coast data centre → Orchestrator promoted West Coast primaries → a few seconds of East
writes never replicated → no safe failback; cross-country latency → 24 h 11 min degraded; restore from backups,
reconcile writes; follow-up: stop cross-region promotion. Source: GitHub "October 21 post-incident analysis".

## Why this style
Story shape = data travelling between places + a cut link + two copies diverging (STYLE-REF §4 "request travelling /
routing"). Circuit Board's grammar: places are pads, links are traces, flow is light. Native moves used:
the pulse-path explainer (writes as amber pulses East → West), a trace that breaks (the 43 s cut, the one red fault),
nested boards (zoom from the US map-board into the DB pad), timestamp tags (22:52 UTC, +24 h 11 min).

## Three candidate structures
1. Countdown: a 43 s timer drives the whole film. Too thin for the system explanation.
2. Before/after: the healthy board, then the broken board side by side. Loses the "why" open loop.
3. Open loop on one board (chosen): hook asks "43 s → a whole day, how?", the board is drawn, the cut happens, pulses
   pile up on the wrong side, the answer (two diverging copies) lands at the peak, the fix re-routes.

## Logline / arc
A 43-second cut on one trace splits one database into two truths; engineers pick truth over speed.
Setup (one primary, copies, a referee) → turn (the trace breaks, referee promotes West, stranded East writes) → ending
(the cross-region trace gets a gate; the timer reads 43 s next to 24 h).

## Beats (voice phrase times, s)
- P1 0.06–5.4 HOOK: crash zoom onto a trace that breaks with a red spark; silkscreen "43 SEC" then "24 H"; "?" pad.
- P2 5.6–14.5 IMPACT: pull out to a status board: three pads WEBHOOKS / PAGES / DATA go dark one by one (7.2, 8.7, 10.1);
  timestamp "OCT 21 2018 22:52 UTC"; "24H 11M DEGRADED" plotted at 12.1.
- P3 14.7–25.0 SYSTEM: the US board: EAST pad "PRIMARY" (15.8), amber writes stream into it; cyan replication along
  the long trace to WEST "REPLICAS" (19.6); a referee chip "ORCHESTRATOR" between them (22.9).
- P4 25.3–34.7 INVESTIGATE + CLUE: the hub→EAST trace breaks (27.9, red fault, held 43 s counter fast-forwarded);
  WEST lights as PRIMARY (29.9); 3 amber pulses stranded at EAST, never reaching WEST (32.1) = the clue.
- P5 34.9–44.4 ROOT CAUSE + FIX: two copies diverge (36.6: "EAST ≠ WEST"); failback blocked; DATA INTEGRITY > SPEED
  (38.3); restore from backups (40.9) and reconcile writes (42.5) → pads relight green-amber.
- P6 44.6–52.6 LESSON: a gate symbol on the cross-region trace "NO CROSS-REGION PROMOTION"; "43 SEC → 24 H" echo of
  the hook; follow card plotted in silkscreen.

## Camera
crash zoom (P1), pull-out to whole board (P2→P3), ride the pulse East→West (P3), locked macro hold on the cut (P4),
whip along the trace to WEST (P4), pull-out to whole board for the ending (P6).

## Sound
synth drone tuned to mains (G1), relay clicks on pad flashes, filtered-noise burst on the cut, rhythm drops out before
the verdict at 36.6, FM bell on the fix; Sarvam voice on top, bed ~15 dB under.
