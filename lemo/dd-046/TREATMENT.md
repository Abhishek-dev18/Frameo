# Debug Diaries #046 "The Missing Filter" — treatment (style: precise-mechanism)

Incident: Rogers Communications (Canada), 8 Jul 2022, 04:58 EDT → services restored gradually until 07:00 EDT 9 Jul
(~26 h). 12 million+ wireless and wireline customers; 9-1-1 calling stopped; Interac/electronic payments affected.
Phase 6 of a 7-phase IP-core upgrade (risk re-rated "Low" by an algorithm, so no lab test). While cleaning up configs,
staff removed the ACL policy filter on a distribution router → instead of ~10,000 routes, over 900,000 route entries
flooded the core routers, which had no overload protection and crashed within minutes. Management network ran over the
same core; staff phones were Rogers' own → SIM cards from other operators sent; ~14 h to find the root cause; physical
visits to routers. Source: CRTC / Xona Partners "Assessment of Rogers Networks… Following the 8 July 2022 Outage"
(exec summary, 2024); CBC (Rogers: update error; not a cyberattack).

## Three structures → choice
1. Fault hunt: outputs die, open the machine, remove the one layer that was holding the flood. ← chosen
2. Comparison: same machine with / without filter side by side (too static for 76 s).
3. Parameter sweep: route count dragged 10k → 900k (kept as the peak move inside structure 1).

## Logline
The network is a machine that carries routes from a hopper through a filtered valve to a gear-train core that turns
phones, cards and 9-1-1. Cleanup pulls the filter plate out; the core chokes on 900,000 routes.

## Colour roles
ground #F3F0EA · neutral #DDD8CF · ink #25282D · energy (route hopper, route chips) #E6B94F · transmission (core gear
train, pipes) #79B09F = also the "good"/fix colour · control/measurement (gauge, output dials) #8A97D4 · accent
#E8472A only for the filter plate at its moments and for failure (gauge in the red, dead dials).

## Shot list / cue map (voice times from tighten.py)
| t | beat | shot |
|---|---|---|
| 0.06 | hook: PHONE / CARD / 9-1-1 dials, needles fall at 1.2 / 3.3 / 4.6 | locked push-in on the output dials |
| 6.0 | "WHOLE COUNTRY OFFLINE — HOW?" | hold |
| 8.3 | stakes: fast pull-back to whole machine; title block ROGERS · 8 JUL 2022 | pull-back |
| 12.2 / 14.1 | 12M+ customers, ~26 h (primary numbers) | locked overhead |
| 18.8 | follow one route chip out of the hopper | low track down |
| 23.0 / 25.4 | distribution router, section with hatching → filter plate in accent | crane into the cut |
| 26.9 | ~10,000 routes pass | push-in |
| 29.3 / 32.5 | core router gear train dyes green, outputs dye violet | track to core, pull to whole |
| 34.6 | 04:58 · PHASE 6/7 title block | whole |
| 38.1 | core crash: gears stop, gauge red, dials dead | push to core |
| 40.7 / 42.5 | "CYBER ATTACK?" label, struck through grey: "NO — FROM INSIDE" | whole |
| 46.1 | PEAK: explode, remove one layer — filter plate lifts out | side push on the valve |
| 48.8 | flood: counter 10,000 → 900,000+ chips pour | follow the force down |
| 52.7 | NO OVERLOAD LIMIT: empty governor slot | push to core gauge |
| 55.2 / 59.2 / 61.6 | twist: ENGINEERS' PHONES dial on same core dies; SIM cards from other operators; ~14 h | whole |
| 64.2 / 65.6 | fix: change rolled back, filter back (green), cores restarted one by one | whole, gears restart |
| 67.8 | takeaway: A SMALL PIECE OF CONFIG · IT WAS THE DAM | whole object still cut open |
| 75.9 | Follow card in a title block | rise |

Sound: marimba/glock plucks + soft bass at 100 bpm on the gear tick grid; gear buzz follows the speed curve; metallic
swish on the section cut; brass clack when the filter lifts; flood rush; silence before the crash; tremolo only in the
break; fix: notes per restarted router. Voice on top, bed ~15 dB under and ducked.

Departures from the demo: Canvas 2D flat cel drawing (no three.js; time budget), portrait, opens on outputs not a part,
ends on the takeaway frame + title-block follow card.
