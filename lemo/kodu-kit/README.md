# Kodu & Abhi kit

Assets for the daily "Kodu & Abhi" Debug Diaries reel (2D compositing of PNG sprites).
`compose_ref.py` is a tested reference for head swap, Kodu's procedural face and placement.

## Backgrounds — `assets/bg/` (1080x1920, empty studio, no people)
| file | angle | use |
|---|---|---|
| bg_wide | front, whole studio: armchair left, desk right, wall screen | establishing / reaction (often punch in 1.3–1.6x) |
| bg_ots_abhi | behind Abhi's armchair (chair back bottom-left), desk + screen ahead | OTS on Kodu: put abhi_back over the chair back (blurred), Kodu on desk |
| bg_ots_kodu | from Kodu's spot (desk edge bottom-right) toward the armchair | reverse: Abhi (front) in armchair, kodu_back blurred in foreground |
| bg_side | side view: armchair left facing right, desk right | dialogue in profile / reactions |
| bg_desk_close | close on the desk top | Kodu close-ups |
| bg_screen | wall screen straight on | hologram / diagram inserts (draw content inside the screen) |

## Abhi — `assets/abhi/` (transparent, seated, black suit, curly hair, glasses, beard)
Angles (1086x1448): abhi_front, abhi_34_right (three-quarter, facing image RIGHT), abhi_profile_right (facing right), abhi_back (rear three-quarter).
Reactions (800x1024, soles ~y=978, centred ~x=400): abhi_shocked, abhi_facepalm, abhi_phone, abhi_laugh, abhi_point (points image right).
Mirror horizontally when he must face left.

Lip sync — `assets/abhi/heads/`: full heads (512x512) with 5 mouths for two angles:
front_{closed,slightly_open,open,o_shape,smile}, 34_{…same}. Paste the head over abhi_front / abhi_34_right,
scaled so hair width matches (see swap_head in compose_ref.py); pick the mouth from voice loudness
(silence→closed, low→slightly_open, high→open, rounded vowels→o_shape, end of joke→smile).
Reaction poses keep their own face (use them on short reaction beats, not long talking lines).

Eyes — `assets/abhi/eyes/`: abhi_blink_1x3 (open, half, closed) and abhi_eye_gaze_3x3 (9 gaze directions),
front head only. Use for blinks and to make him look toward Kodu in front close-ups.

## Kodu — `assets/kodu/` (blank visors: draw eyes + mouth in code)
Angles (1254x1254): kodu_front, kodu_34_left (facing image LEFT), kodu_profile_left (facing left), kodu_back (rear 3/4).
Reactions (724x724, soles ~y=640, centred ~x=362): kodu_panic (tilted, arms up), kodu_point (points image left), kodu_wave.
Face: draw on the visor (LED eyes as rounded bars, cyan mouth; panic = red round eyes; talking = mouth opens with
voice loudness; blink = bars squash). The visor overlay must follow each sprite's visor position/tilt.
`kodu/faced/` = the original versions with the default face (reference only).

## Layout rules
- Wide/side shots: Abhi left (facing right), Kodu right on the desk (facing left) — they face each other.
- Characters sit on furniture: match Abhi's seat to the armchair cushion and Kodu's soles to the desk top; add soft contact shadows.
- Never put explanation text over a character; use the hologram from Kodu's head or bg_screen.
