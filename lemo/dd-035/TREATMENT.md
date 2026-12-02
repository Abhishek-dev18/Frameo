# Debug Diaries #035 "Wrong Column" — treatment (style: spreadsheet)

Incident: Atlassian, 5 Apr 2022, 07:38–08:01 UTC. A maintenance script meant to delete the legacy "Insight – Asset
Management" app was given the IDs of whole cloud sites instead of app IDs; the API accepted either without checking
which → 883 sites / 775 customers deleted (Jira, Confluence, Opsgenie, Statuspage, Access). Staging didn't contain the
IDs, so tests passed. Deleted customers couldn't even file a priority ticket (the form needs a valid site URL).
Restored from backups in multi-step batches; all back by 18 Apr ("up to 14 days" for some); no customer lost more than
5 minutes of data. Lesson in the PIR: deletion only as soft delete. Source: Atlassian Post-Incident Review, April 2022.

## Why this style (STYLE-REF §3)
Story shape = rows of data / a wrong value in a list. Spreadsheet Film: the deletion list IS a sheet. Native moves:
the selected cell follows ONE ID (v2 "follow one thing"), **hidden columns** = the root cause (the ID TYPE column
nobody looked at: SITE vs APP), conditional-format sweep = 883 rows turning red, a `#REF!` error as the twist (the
support form needs a site URL that no longer exists), merged cell as stage for the takeaway. Fresh: Screens station,
not Light & Lines (last episode).

## Three structures → choice
1. Countdown 07:38 → 08:01 down the list. Loses the "you" hook.
2. Before/after two sheets. Static.
3. (chosen) You open your site → `#REF!` → pull out: you are one row of 883 → follow one ID through SCRIPT → API →
   DELETE columns → the wrong guess cell "HACK?" struck out → unhide the ID TYPE column → red sweep → `#REF!` on
   SUPPORT → restore column fills green row by row → merged-cell takeaway "SOFT DELETE FIRST".

## Beats (voice phrase times, s)
P1 0–9 hook: a cell `your-team.atlassian.net` typed (0.1), Enter → `#REF!` (2.5); Confluence (3.5) and Tickets (4.5)
cells → `#REF!`; pull out (5.6): you are row 412 of many, all `#REF!`; "?" (8.0).
P2 9.2–19.4 stakes: big merged count 883 SITES (11.0) rolling up, 775 CUSTOMERS (16.7), "UP TO 14 DAYS" (17.5).
P3 19.6–33.4 follow one ID: the selected cell hops along row 412: ID (19.6) → APP: INSIGHT (22.6) → SCRIPT (25.4)
→ API (28.4) → DELETE (31.0), formula bar typing each step.
P4 33.6–45.5 break + wrong guess: the ID cell turns red (35.4) "SITE ID"; a cell "HACK?" (36.9) struck through (38.5);
column header skips C→E; unhide (39.0): ID TYPE column opens with ####, then SITE SITE SITE…; red sweep down the list;
STAGING row: empty (42.3) → TESTS PASS ✓ (44.3).
P5 45.7–57.5 twist + fix: SUPPORT column → `#REF!` (45.7–49.7); RESTORE column fills green row by row (52.0),
"DATA LOST ≤ 5 MIN" (55.0).
P6 57.7–66.7 takeaway: merged cell "SOFT DELETE FIRST" (58.4–60.0), "NOT A HACK · 1 WRONG COLUMN · 14 DAYS" (61.4–64.0),
end card (65.0).

## Sound
key clicks per typed char, Enter clack, ticks per hop, rising blips on the sweep, ratchet on the unhide, ding on fix;
office-pop bed (kit + bass + marimba) that cuts to silence before the unhide (38.4) and before the twist (45.6).
