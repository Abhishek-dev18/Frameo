# Debug Diaries #047 "Five Empty Cells" — treatment (style: spreadsheet)

Incident: Intel Pentium FDIV bug, 1994. The Pentium's floating-point divider used radix-4 SRT division: each step
produces 2 quotient bits by looking up the next quotient digit (−2…+2) in a table (2,048 cells, 1,066 populated).
Five cells that should hold +2 held 0 (Intel: an error in the script that loaded the table into the PLA). Example
(Tim Coe): 4,195,835 / 3,145,727 = 1.33382044… correct, Pentium 1.33373906… (wrong from the 4th significant digit).
Prof. Thomas Nicely (Lynchburg College) saw inconsistencies from 13 Jun 1994 while computing reciprocals of twin primes,
ruled out his code / motherboard etc. by 19 Oct, emailed 30 Oct. Intel's whitepaper: typical user once in 27,000
years. Intel's own testing had found it earlier in 1994 (May/June). 20 Dec 1994 (announced 19 Dec): replace on request
for everyone. 17 Jan 1995: $475 M pre-tax charge. Fix: the table's entries filled (Shirriff 2024: all unused filled with 2).

## Shape → style
A wrong number in a cell, a calculation walked step by step, a lookup TABLE with five empty cells. Candidates (§3):
spreadsheet 17 (native: conditional-format sweep / reference boxes = the lookup; five red cells = the root cause; ####),
oscilloscope-math 14 (readouts diverging at digit 4), hardcore-info 11 (chip cutaway; shader cost). → spreadsheet.
Fresh: last 4 dailies = halftone-dossier, transit-map, pixel-rpg, precise-mechanism; station Screens ≠ Line Diagrams.

## Three structures → choice
A) running total building a picture; B) two sheets that disagree until one formula is fixed; C) open on the wrong
answer, follow one division through the sheet that IS the chip, end filtered to the one cell. → B+C: two columns
"486 (old)" vs "PENTIUM" disagree; the turn is a hidden column/table reveal; ending: the five cells filled with +2
in lime, and the two columns agree.

## Opening / ending (differs from the demo)
Opening: a blinking caret, the formula =4195835/3145727 typed, Enter → 1.33373906 pops with the 4th digit red.
Ending: the five holes fill (lime 2s), the result cell recomputes to 1.33382044, then a merged end card.

## Shot list (times from voice cues)
1 Hook 0–10.5: formula typed, result pops; digits after "1.333" flash red; push into the cell. Name box "DIV".
2 Stakes 10.7–21.7: pull out; merged title "PENTIUM FDIV BUG · 1994"; cell "1 in 27,000 YEARS" (Intel's claim);
  `####` gag widening to "$475,000,000".
3 Follow 21.9–38.3: sheet tab "FPU"; the division as a row: step 1, 2, 3… each step a cell producing "2 bits";
  reference box from the step cell to a lookup table (colour-scale grid of −2…+2) — the selected cell hops.
4 Break 38.5–51.2: column "486" vs "PENTIUM" for a list of reciprocals; mismatches go red; suspects as rows
  "his code ✗", "motherboard ✗" struck (status bar "ruled out"); old 486 row lime.
5 Cause 51.4–72.0: push into the table: five cells flash red "0" where "2" should be (whip to headers). Formula bar
  "=LOAD_TABLE(script)" with an error. Twist cell "Intel testing: found earlier in 1994". Fix: the five cells fill lime
  "2", result recomputes to 1.33382044 lime; cell "DEC 1994: replace for everyone".
6 Takeaway 72.2–80.7: Pull out: the sheet's thousands of "rows = users"; one red row. End card merged: FOLLOW DEBUG DIARIES.

Progress element: five cells in row 1 header area "IMPACT | INVESTIGATE | CLUE | ROOT CAUSE | FIX" filling amber/red/lime.
Code/data labelled "illustrative" except the quoted example division.

## Sound
Key clicks per typed char, Enter clack, tick per hop, sine blip per painted cell, error buzz on red, ding on fix.
Music: office-pop marimba/bass bed ~15 dB under voice, ducked; near-silence before the clue (≈50.9 s) and before the fix.
