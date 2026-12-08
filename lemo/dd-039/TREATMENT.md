# Debug Diaries #039 "Not in the Phone Book" — treatment (style: circuit-board)

Incident: Zoom, 16 Apr 2025, ~2:25–4:12 PM ET (18:25–20:12 UTC, about 2 h). zoom.us stopped resolving worldwide
(NXDOMAIN) because GoDaddy Registry (operator of .us) put a "server block" on the domain (WHOIS showed serverHold),
after a communication error between Zoom's registrar MarkMonitor and GoDaddy Registry. Zoom: no product, security,
network failure or DDoS. Zoom's status page (on the same domain) was also unreachable. Fix: block removed; users
flushed DNS caches. Sources: Zoom status incident pw9r9vnq5rvk; The Register (17 Apr 2025); Domain Incite; ICANN
ttf list (WHOIS snapshots).

## Why this style
Tier: FAMOUS (no fresh, big, cause-known incident in the past 7 days that wasn't a still-developing security case
or already covered). Story shape = one request travelling a path (laptop → DNS resolver → .us registry → Zoom) and
dying at one stop (STYLE-REF §4 row "a request travelling a path; DNS"). Candidates: circuit-board 13 (pulse-path
explainer IS the lookup; the one red fault = the registry hold; Canvas, proven portrait build), halftone-dossier 12
(stamps on wrong suspects; logged in #036's slot), dark-documentary 9 (sweep; three.js-ish cost). Circuit Board
wins; last used #034 (outside the last 4), Light & Lines after #038's Line Diagrams.

## Three candidate structures
1. Two lookups side by side (healthy vs 16 April) on parallel buses. Clear but halves the frame in portrait.
2. Start at the registry and work outward. Loses the "you" hook.
3. Chosen: macro on YOUR LAPTOP in a call → call drops → retry dies at the registry (hook); pull up to the healthy
   Zoom servers (stakes); ride one cyan DNS question stop by stop (follow); the same question dies with the one red
   fault (break) while three wrong suspects get struck out; locked macro on the registry for the cause, registrar
   chip and the instruction trace; whip to the status page LED dying (twist); hold removed, lookup flows, amber
   call returns; pull-out to the whole board (lesson).

## Flows
Cyan = DNS questions/answers (second flow). Amber = the call itself (current). Red once: the registry hold.

## Camera
crash macro on laptop (P1), whip up to the servers (P2), ride the pulse up the board (P3), locked macro hold on the
registry (P5), whip along the delegation trace to the status page (twist), continuous pull-out to the whole board (P6).

## Sound
G1 drone + tremolo pad (live traffic) that smooths to a steady tone at the fix, 16th ticks that drop out at the hook
drop, at the hold and before the verdict; relay clicks on plots/arrivals, a low thud on the dropped call, noise burst
on the hold, FM bells on connect, fix and echo. Voice on top, bed ~15 dB under, ducked.
