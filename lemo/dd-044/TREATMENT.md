# Debug Diaries #044 "Someone Else's Page" — treatment (style: pixel-rpg)

Incident: Steam Store, Christmas Day 2015 (25 Dec, 11:50–13:20 PST). During a DoS (traffic ~2000% over average) a
second caching configuration was deployed with Valve's caching partner; it wrongly cached web traffic for logged-in
users, so ~34,000 users' store/account pages were served to other people. Not a database breach. Fix: Store shut down,
all caching configurations reviewed, cached data purged. No full card numbers or passwords exposed (Valve, 29 Dec 2015).

Shape: one request travelling through a cache that hands out saved copies → "state / session / cache" → pixel-rpg.
Native moves used: game UI as narration (account window, battle messages, quest log = 5-step progress), save files as
memory (the cache clerk's shelf of saved page-scrolls keyed by ADDRESS), encounter swirl (the wrong page appears),
palette flash to red at the break, level up / mint dither wave when the shelf is purged.

Portrait 180×320 native framebuffer ×6 = 1080×1920. Top: "DEBUG DIARIES · #044" + quest log (5 pips, current step
name). Middle: game screen. Bottom: dialog box = English subtitle per phrase, with a portrait.
Warning colour = ENDESGA red; good colour = lime green. Characters (YOU, USER A, USER B, the COPY CLERK) are original.
Names/addresses on screen are invented; config text illustrative. No logos; "STEAM STORE" only as text on a banner.

Beats (voice phrase times): 0 hook at a PC under a Christmas tree → account window opens with a stranger's name (5.8 swirl)
· 8.1 castle STEAM STORE besieged by a swarm (TRAFFIC +2000%) · 15.1 counters 34,000 USERS / ~90 MIN
· 20.3 side-scroll: YOU carry a request scroll → COPY CLERK (cache) → castle (server) · 29.1 HOME copy = SAFE
· 32.3 /account bypasses the clerk · 40.7 WAVE 2: NEW CONFIG item · 47.7 USER A's page copied · 50.7 USER B gets A's
copy (red flash) · 53.7 "HACKED?" suspect window → DATABASE intact, NOT IT · 59.3 rule card: key = ADDRESS only (red)
· 64.1 twist: config was a SHIELD · 67.5 STORE CLOSED, configs ticked, shelf purged (mint wave) · 73.5 card no +
password NOT exposed · 76.1 fixed rule: key = ADDRESS + WHO / private = never copy · 81.4 save-screen end card.
Sound: chiptune pulse/triangle bed with echo, text blips, select blips, encounter swirl, buzz on fail, item-get on fix.
