# Debug Diaries #041 "Just Waiting" — treatment (style: pip-simulation · Blob Simulation)

Incident: Slack, Monday 4 Jan 2021 (first working day after the holidays). Source: Slack Engineering,
"Slack's Outage on January 4th 2021" (Laura Nolan). Facts used: traffic was low over the holidays; on the first
Monday cold client caches meant bigger data pulls; an AWS Transit Gateway (TGW: the hub joining Slack's VPCs) did
not scale fast enough → packet loss. Slack first rolled back changes pushed that day ("weren't the issue"). Web
servers' threads waited on the network, CPU utilisation dropped → automated downscaling, then big upscaling.
Slack tried to add 1,200 servers (7:01–7:15 AM PST); provision-service hit the Linux open-files limit (and an AWS
quota). ~6:57 AM only 99% of messages sent OK (normal > 99.999%). AWS raised TGW capacity manually; by 10:40 AM PST
network, error rates and latency were normal. Dashboards also broke (they crossed the same TGW) — on screen only if
room. Hook message "Happy New Year team" is illustrative (the viewer's own message).

## Why this style
Tier: FAMOUS. The past 7 days' big outages (Apple services 9 Dec, ChatGPT 10 Dec, Claude 7 Dec, GitHub 2 Dec,
Standard Chartered, Principal Financial) have no stated root cause yet or are already-covered companies / security
cases. Slack Jan 2021 has an official post-mortem and the channel has never covered Slack.
Story shape = many actors at once + a queue at one narrow hub + a rule (autoscaler) that misreads a number
(STYLE-REF §4 "many actors at once, queues, retry storm"). Candidates:
- pip-simulation 16: the native move IS the clue — a crowd of messages actually queues at a gate whose rate is
  fixed, the servers' CPU is COMPUTED from the run (threads held while waiting → low CPU), and the autoscaler rule
  removes servers because of that number (verdict sweep). Data & Maps station after #039 Light & Lines.
- precise-mechanism 13: "follow the force" for backpressure, but the autoscaler misread is less native.
- dark-documentary 11: dashboards-went-dark is a nice twist but the misread CPU is the real twist; cost higher.
Chosen: pip-simulation.

Budget deviation (2 cores, late run): the board, Pips and printed matter are drawn in Canvas 2D through a real
pinhole camera (perspective board, projected Pip heights, contact shadows, fog by depth) instead of three.js flock
materials; palette, type, motion rules, camera grammar and sound palette are kept.

## Three candidate structures
1. Two boards side by side (a normal Monday vs 4 Jan). Clear, but halves the portrait frame.
2. Start on the autoscaler and rewind. Loses the "you" hook.
3. Chosen: low close-up on YOUR message Pip (butter) stalling with a "sending…" ring (hook) → crane up to the whole
   board, 99% vs 99.999% printed (stakes) → follow the Pip laptop → web server → hub → database, each printed
   station lights as it passes (journey) → holiday crowd surges, hub's rate stays fixed, queue builds, Pips run dry
   and go grey (packet loss); suspect card "today's code change" → rollback → NOT IT stamp (wrong guess) → servers'
   computed CPU bars sink while threads stay full; autoscaler verdict sweep removes servers; +1,200 ghost pads stuck
   on the open-files limit; mint morning wave = AWS widens the hub by hand, queue drains, 10:40 AM normal (cause,
   twist, fix) → board held still: "Low CPU ≠ healthy" and the follow card (takeaway).

## Simulation (real, seeded)
Messages spawn at the users' strip at rate R(t), take a thread on the least-loaded web server, process 0.35 s,
then wait at the hub gate, which passes C(t) per second. CPU = share of a server's held threads doing work (not
waiting); autoscaler: from the moment the voice names it, every 0.8 s remove a server if mean CPU < 35 %. Messages
waiting longer than ~4 s are dropped (grey). Fix: C raised.

## Identity
Top tag "DEBUG DIARIES · #041"; progress IMPACT · INVESTIGATE · CLUE · ROOT CAUSE · FIX printed as stamps in the top
margin (ink when done, tomato while broken, mint at FIX). Failure = tomato, fix = mint. English subtitles on a board
plate at the bottom. Follow card printed on the board at the end.

## Sound
Warm mallets (marimba/kalimba-like synthesis), felt steps for the hero, pitched pops, a falling sigh for drops,
a soft poof for removed servers, mint bells on the fix; bed ~15 dB under the voice, ducked.
