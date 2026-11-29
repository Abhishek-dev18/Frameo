# One Page — how to make one reel (used by the daily scheduled tasks)

Each scheduled task owns ONE slot (A–E in `PLAN.md`) and makes that slot's next episode, unattended.
Visuals are built with the **Lemo-Opuscar engine** (HTML/JS films rendered by its core/render tools), the same
way as the Roz Ka Bug / Access Granted series in this repo — not in Remotion.

## 0. Setup (fresh workspace)
1. add_repo owner `Abhishek-dev18` repo `Frameo` access `push`; clone to /home/claude/frameo as it instructs; register_repo_root.
2. `cd /home/claude/frameo && npm ci ; pip install --break-system-packages sarvamai numpy`
3. Write `/home/claude/frameo/.env` with exactly one line `SARVAM_API_KEY=<key from the task prompt>` (gitignored; never print, echo or commit it).
4. Lemo-Opuscar: `git clone --depth 1 https://github.com/lemomo-ai/lemo-opuscar /home/claude/ext/lemo-opuscar ; cd there ; npm install ; python3 -m venv .venv && .venv/bin/pip install -q -r requirements.txt`. Read AGENTS.md, core/README.md, and the slot style's `styles/<slug>/STYLE.md` + `DEMO.md` fully (the style's rules are fixed; story and shots are ours). Its demo code (MIT) may be adapted; never copy a demo's story, shots, characters or texts. Never draw Clawd or any real logo or real book cover. Render with `PLAYWRIGHT_CHROME=/usr/bin/google-chrome`. Its mux.sh needs ffmpeg 7 (machine has 6) → mux yourself.
5. Technique reference in this repo: `lemo/rozkabug-01/` (index.html = a style rig adapted to 1080×1920 portrait, film.js, mix.py). Technique only.

## 1. Pick the episode
- `content/books/PROGRESS.md`: next EP for the slot = last + 1. If the slot's book is finished, take the next unused queue book in `PLAN.md`, write its episode list there and switch the slot in PROGRESS.md.
- **Slot kit:** `lemo/books/kit-<slot-dir>/` holds the book's look (index.html rig, fonts/, LOOK.md with colours, type, layout, recurring motifs, sound). If it doesn't exist (first episode), create it from STYLE.md; afterwards reuse it unchanged so every episode of a book looks identical. Improve LOOK.md only for real fixes.
- Slot dirs: A `atomic`, B `money`, C `ikigai`, D `thinking`, E `richdad`. Project folder `lemo/books/<slot-dir>-NN/`, audio `content/books/<slot-dir>-NN/`.

## 2. Script (Hinglish: Devanagari + English words, spoken to "tum")
- One idea per reel, 6 voice parts, 50–70 s: 1) hook — a relatable desi moment or a surprising claim, ending in a question; 2) the idea, naming the book and author; 3) a desi everyday example; 4) why it works / the catch; 5) one action to try today; 6) a one-line callback + "Comment mein batao: <a short A-or-B question>". No spoken "follow" line (it's on screen).
- Our own words only. **Never read or show the book's text**; at most one short quote under 10 words, attributed. No page-by-page retelling.
- Verify every fact/number/claim attributed to the book with WebSearch (author/publisher site, major newspapers, studies). Where a popular claim isn't from the book (e.g. the ikigai Venn diagram), say so. Slot B and E: concept only, on-screen "Not financial advice"; slot E ep 7 must say India's tax rules differ.
- Numbers as Hindi words in the voice; digits on screen. English subtitle per phrase on screen.

## 3. Voice and timing
- `content/books/<slot-dir>-NN/script.txt`, parts separated by a line containing only `---`.
- `python3 scripts/audio/sarvam_tts.py <dir>/script.txt <dir>` (repo defaults: shubh_enhi_ads, bulbul:v4-flash, calm pace 0.95 — never pass a faster SARVAM_PACE, never atempo). Then `python3 scripts/audio/tighten.py p1.mp3 … p6.mp3 voice.wav > cues.txt` in that folder. If the reel runs long, cut words, don't speed up. Use the phrase times for every cue.

## 4. Build (Lemo-Opuscar engine)
- Copy the kit's index.html + fonts/ into the project, write a new `film.js` (header comment: book, EP, topic) and `mix.py`.
- Persistent overlay on every reel: top header `ONE PAGE · <BOOK> · EP NN/<total>` (English on screen; if any Devanagari is needed use Noto Sans Devanagari or Kalam, both OFL, in fonts/), one English subtitle per phrase near the bottom (keep everything above y≈1720), and a tiny "Follow @onepagebytes" pill in the last part.
- Loop (from the lemo-opuscar root): `node core/render/still.mjs <project> <midpoint of every beat…> --size 1080x1920 --out <project>/stills` → `.venv/bin/python core/render/sheet.py <project>/stills/sheet.jpg <project>/stills/t_*.jpg --cols 5 --w 300` → Read it, fix anything cut off, overlapping, hard to read or off-style → `node core/render/events.mjs <project> --size 1080x1920` → `.venv/bin/python <project>/mix.py` (numpy; music that fits the style's sound section, voice on top, music ducked, ~1 s fade) → `node core/render/video.mjs <project> --size 1080x1920 --fps 30 --workers 4` (Bash run_in_background, poll) → `ffmpeg -i out/video.mp4 -i mix.wav -map 0:v:0 -map 1:a:0 -c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart OnePage-<Book>-EPNN.mp4`. Verify with ffprobe (video + audio, 1080×1920) and look at 3–4 decoded frames.

## 5. Cover (never a plain frame)
`cover.json` + `NODE_PATH=$(npm root -g) node scripts/cover/cover.mjs cover.json` (schema in its header): bg = the most striking frame, bg_crop to cut header/subtitles; hook 2 lines ≤14 chars that create curiosity; one highlighted word in the book's accent colour (PLAN.md); teaser line; kicker `<BOOK SHORT> · EP NN`; brand `ONE PAGE`; optional sticker. Read the JPG, fix anything cramped at thumbnail size. Don't commit covers.

## 6. Deliver and record
- SendUserFile (status proactive): MP4 + cover JPG.
- One SendUserMessage: **Caption** in a code block (Hinglish, emoji-light: hook line, the idea in 3 short points, the A-or-B question + "Comment karo 👇", "Save karo, kaam aayega", "Follow @onepagebytes", then **exactly 5 hashtags**: #OnePageBytes + the book's tag + 3 high-intent ones); **YouTube title** ending `#shorts` in a code block (no angle brackets); `Highlight: <name from PLAN.md>`; Sources.
- Update PROGRESS.md (table + log line). Commit `lemo/books/<slot-dir>-NN/` (index.html, film.js, mix.py, fonts/ — never out/, stills/, events.json, mp4, wav), the kit if created/changed, `content/books/<slot-dir>-NN/script.txt` + p*.mp3, PROGRESS.md (and PLAN.md if a queue book started). Commit as `git -c user.name="Abhishek" -c user.email="abhishekkumar200218@gmail.com"`, then `git fetch --depth=1 origin main && git rebase origin/main && git -c push.negotiate=true push origin HEAD:main` (other slots push the same day; on a PROGRESS.md conflict keep every line). Leave the tree clean; never commit .env.
