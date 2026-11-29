# Ek Panna — how to make one reel (used by the daily scheduled tasks)

Each scheduled task owns ONE slot (A–E in `PLAN.md`) and makes that slot's next episode.

## 0. Setup (fresh workspace)
- Clone: `git clone --depth 1 https://github.com/Abhishek-dev18/Frameo /home/claude/frameo` (add_repo `Abhishek-dev18/Frameo` with push first), then `npm ci`.
- Style library: `GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 https://github.com/lemomo-ai/lemo-opuscar /home/claude/lemo-opuscar`.
- Voice: `pip install --break-system-packages sarvamai`; write the Sarvam key given in the task prompt to `/home/claude/frameo/.env` as `SARVAM_API_KEY=...` (gitignored; never print, echo or commit it).
- Fonts: Archivo + JetBrains Mono come from `src/Promo.tsx`; for Devanagari import `@fontsource/noto-sans-devanagari/{400,700,900}.css` or `@fontsource/kalam/{400,700}.css` (handwritten, good for sketchnote/chalk/whiteboard).

## 1. Pick the episode
- `content/books/PROGRESS.md` holds the last finished episode per slot. Next = last + 1. If the book is finished, take the next unused queue book from `PLAN.md`, write its episode list there first, and record the switch in PROGRESS.md.
- Read `styles/<slug>/STYLE.md` and `DEMO.md` in lemo-opuscar for the slot's style. Follow its grammar (materials, motion, colour logic, sound). Its demo code is MIT and may be adapted; never copy a demo's story, shots, or characters. Never draw Clawd (Anthropic's mascot) or any real logo or real book cover.

## 2. Script (Hinglish, Devanagari + English words)
- One idea per reel, 6 voice parts, 45–60 s total: **hook → the idea → a desi everyday example → why it works / the catch → one action to try today → "ऐसी और book ideas के लिए, follow करो एक पन्ना।"**
- Name the book and author once (part 2). Explain in our own words. **Never read or show the book's text**; at most one short quote under 10 words, attributed. No chapter-by-chapter reconstruction.
- Check every fact/number with WebSearch against a reputable source (author's site, publisher, a major newspaper or study). Where a popular claim isn't from the book (e.g. the ikigai Venn diagram), say so. Money/health topics: concept only, "not financial advice" on screen for slot B/E.
- Numbers and version strings stay on screen, not in the voice (write numbers as Hindi words in the voice).

## 3. Voice and timing (same as Debug Diaries)
- `content/books/<slot-dir>/<NN>/script.txt`, parts separated by a line `---` (slot dirs: `atomic`, `money`, `ikigai`, `thinking`, `richdad`).
- `python3 scripts/audio/sarvam_tts.py <dir>/script.txt <dir>` → `p1..p6.mp3` (speaker shubh_enhi_ads, bulbul:v4-flash, pace 1.1).
- `python3 scripts/audio/tighten.py p1.mp3 … p6.mp3 voice.wav > cues.txt` (pauses ≤0.18 s). If total > 62 s, atempo 1.08 as in the Debug Diaries skill.
- Scene cuts ~0.04 s before each part start; land key words/drawings on the phrase starts in cues.txt.

## 4. Build
- File `src/books/<Slot><NN>.tsx` (e.g. `Atomic02.tsx`), composition id `EkPanna-<Slot>-<NN>`, 1080×1920, 30 fps, registered in `src/Root.tsx`. Shared bits for a slot go in `src/books/kit-<slug>.tsx` — build the kit once, reuse it every episode so the book's look stays identical.
- Header on every reel: `एक पन्ना · <BOOK> · EP NN` and a thin progress bar; bottom strip (top≈1670): the 6 beats (Hook › Idea › Example › Why › Try › Follow) advancing per scene.
- Use the full 1080×1920; nothing important under y≈1780 (Instagram UI).
- `npx tsc --noEmit -p .`

## 5. Check, render, mix
- Browser: `/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell` (`--gl=angle` if WebGL).
- Render 6 stills (one per scene, at its busiest moment), tile with ffmpeg hstack, LOOK at them, fix overlaps/cut-off text, re-check.
- Full render with Bash `run_in_background: true`, `--concurrency=2`, wait with an `until …; do sleep 10; done` loop (never nohup &).
- Mix: `scripts/audio/music.py` bed (or the style's own music if its STYLE.md asks for e.g. jazz/chip — synthesize originally), voice loudnorm I=-15, sidechain duck, mux with `-map 0:v:0 -map 1:a:0`. Verify video+audio streams, mean ≈ −17/−18 dB.
- Cover: one strong frame → `cover.jpg`.

## 6. Deliver and record
- SendUserFile: the MP4 (`EkPanna-<Book>-EP<NN>.mp4`) + cover.jpg.
- Message: one line on what's in it, then **Caption** (Hinglish, the idea in 3–4 lines, one action, "Follow @ekpanna.reels", ~15 hashtags incl. book + author tags), **YouTube title** ending `#shorts` (no angle brackets), highlight name (from PLAN.md), Sources.
- Append to PROGRESS.md: slot, EP, topic, date. Commit (`git -c user.name="Abhishek" -c user.email="abhishekkumar200218@gmail.com"`, attribution lines from the session) the .tsx, kit, Root.tsx, script.txt, p*.mp3, PROGRESS.md. Then `git fetch --depth=1 origin main && git rebase origin/main && git -c push.negotiate=true push origin HEAD:main` (other slots push the same day — on conflict in Root.tsx/PROGRESS.md keep both sides).
- Keep mp4/jpg/wav out of the repo.
