---
name: rollup-with-stock-footage-explainer
description: Build a Rollup vertical news short (1080x1920, 45-75 s) in "Style A": hard cuts on spoken words between near-black / off-white flat graphic cards that fill the frame and literal full-screen stock footage with frosted-glass chips, big phone-readable Inter captions, one accent colour, voice plus a few accents and no music. Reverse-engineered from the Plasma One "$100 bill" reel. Use this whenever the user asks for a Style A short, a "stock video" or "Plasma style" explainer, a news short that mixes stock footage with clean graphics, or hands over a voice-over for an AI/tech/markets news story and wants the vertical film, even if they don't name the style. Not for the 3D museum format (rollup-3d-museum-explainer).
---

# Rollup Stock Explainer (Style A)

A voice-over news short where **every cut lands on a spoken word** and the screen alternates between three
things: a flat graphic card (dark `#090909` or light `#E6E6E6`), a literal stock shot (1-5 s, one slow move,
glass chip on top), and a black text card for the turn lines. One accent colour carries the whole film.
The source teardown is `references/source-teardown.md`; the measured spec is `references/style-bible.md`.

Worked example (shipped 2026-12-08): *481 Secrets* (Apple v. OpenAI), `template/remotion/src/Film.tsx`.

**Setup on any computer.** From the folder you work in, run `setup.ps1` (Windows) or `bash setup.sh`
(macOS, Linux, Git Bash); add `-Gpu` / `--gpu` for torch (`words.py` forced alignment). It builds `.venv` in that folder from `requirements.txt` (Earshot is installed
from GitHub at a pinned commit) and runs `scripts/doctor.py`, which lists anything missing with its fix.
Per-machine values (Earshot, and `vertical_root` for `new_project.py`) come from environment variables or `~/.rollup-local.json`; nothing in the
skill names a path on any particular computer.

## Where your files go

Never inside this skill's folder. Pick the project folder in this order:
1. **A folder the user names** for this job: use it.
2. **Otherwise `vertical_root`** in `~/.rollup-local.json`, the one per-machine settings file every Rollup
   skill reads (also `ROLLUP_VERTICAL_ROOT` as an environment variable).
3. **Still unknown:** ask the user once where vertical films should live, then save the answer so no
   later session asks again:
   `python -c "import json,os,sys;p=os.path.expanduser('~/.rollup-local.json');d=json.load(open(p)) if os.path.exists(p) else {};d['vertical_root']=sys.argv[1];json.dump(d,open(p,'w'),indent=2)" "<their folder>"`

Inside it `new_project.py` creates `<vertical root>/<date>/<Title>/` with the numbered folders
(`1 script and facts` to `6 checks`); finals go at the date root as
`<date> - <Title> - FINAL vN - <Narrator>.mp4`, and a new cut is always a new, higher `vN`.
Venvs, model caches and toolchains go in the project folder too, never in the skill or the user profile.
Say the folder you used in your reply.

## Pipeline (folder layout: `vertical/<date>/<Title>/1…6`, finals at the date root)

1. **Script + facts** → `1 script and facts/` (`script.txt`, `facts.md` with a source per claim,
   `spoken.json` for pronunciations). Hook ≤ 8 words. Allegations stay allegations on screen ("Apple says",
   "Apple claims"). The user records the voice; you never synthesise it.
   **VO handed over with no script** (Who Blinked, 2026-12-09): transcribe it (faster-whisper large-v3, VAD on) into
   `script.txt`; for any doubtful words, above all numbers (Whisper wrote "Down 6%. 1,000" for "down six thousand"),
   score the candidate wordings with `scripts/ctc_pick.py` and confirm against a data source before trusting them.
   **Second narrator**: after `words.py` on the first take, `python -I scripts/breaks_script.py words_<n1>.json
   script_breaks.txt` gives the ElevenLabs script with `<break time>` tags copied from the first take's pauses; hand it
   to the user, and list any word the user should check.
   **Numbers from the raw series** (FRED `fredgraph.csv?id=<SERIES>`, no key; CoinGecko; DefiLlama): pull them into
   `4 assets/data/`, check every VO number against them in `facts.md`, and draw charts from them. If the VO disagrees with
   the data, never change what is said: keep the disputed detail off screen and tell the user (Who Blinked: the FRED
   target shows the quarter-point hike on Sept 17, so no date was put on screen).
2. **Project**: `python -I scripts/new_project.py "<Title>" <voice> [--modules <existing node_modules>]`.
3. **Word timing**: `python -I scripts/words.py …` (MMS forced alignment, cross-checked with faster-whisper)
   → `python -I scripts/words_to_ts.py words.json remotion/src/words.ts`. Every scene boundary comes from
   `at('word', afterSeconds)`, never from a typed number.
   For repeated words chain from the previous anchor, `at(w, prev + 0.06)` (at() tolerates -0.01 s, so `prev + 0.01`
   finds the same word again; The Challenger lost a scene to this). Chained anchors also let one Film.tsx time two
   narrators: align each take, swap `words.ts` + `public/vo.mp3`, render each (The Challenger: Robbie + Andy).
4. **Shot plan**: keep dark photo beats few (user 2026-12-09, Who Blinked: "I want less dark scenes"; 10 photo-backed dark
   scenes cut to 5). Data cards (charts, counters, posts, comparisons) are LIGHT cards. A dark photo beat is only for a line
   the photo itself carries (an idiom, a turn line, the closer); aim for ~5 per 85 s film, ~10-15 % of runtime. Never darken a
   scene just to pull mean luma toward the reference: the QC luma line is informational, the user's preference wins.
   Split the script into beats; ~35 % become stock (concrete nouns: a courthouse, a handshake,
   a circuit board), the rest graphic cards; the 3-5 turn lines become black text cards. Write `shots.json`
   (`references/stock-sourcing.md`).
5. **Stock**: `python -I scripts/stock_fetch.py shots.json "<film>/4 assets/stock"` (Pixabay API, key in env
   `PIXABAY_API_KEY`, honest UA) → `python -I scripts/contact_sheet.py candidates …` → **look at the sheet**,
   pick, re-fetch weak shots with `--redo`. Hero shots from Envato are downloaded by the user by hand
   (its licence forbids bots); drop them in `4 assets/stock` and record them in `credits.json` under `_envato`.
   **When Pixabay has no proper clip, ask the user for an Envato download** (user 2026-12-09: "if at any point you do
   not find a proper stock footage, you can ask me to manually download from my envato account"). Never settle for a
   near-miss and never turn a stock beat into a graphic just because the search was thin: hand over the shortlist
   (`references/stock-sourcing.md`) as soon as the redo fails, and keep building the other scenes meanwhile.
   **The first segment is always stock footage** (user 2026-12-09), full screen, the most literal shot in the film.
   **Gate: ask for the stock BEFORE rendering** (user 2026-12-09: "as a rule from now on, ask me to get the stock videos
   before rendering so I can download them"). Once the shot plan exists, send the Envato shortlist for every shot that
   matters (the hook always, plus every weak or missing Pixabay pick): shot id, what it must show, 2-3 search phrases,
   seconds needed. Stills may be made meanwhile, but no `render.mjs` until the user's downloads are in (or the user says
   to go without). When several versions come back, choose by full-length 9:16 strips for impact AND fit: legible signs,
   a reaction beat over static hands, tone matching the line (no giddy crypto-ad faces under a cautious sentence).
   **Action clips land on their word**: when a clip holds one action (a blink, a plug pulled, a stamp), find its frame with
   a 10 fps tile (`ffmpeg -ss A -t 2 -vf "fps=10,crop=...,tile=6x4"`) and set the cuts.json in-point so the action hits the
   spoken word (Who Blinked v6: eye closes on "blinked?" = in-point 1.72 s). Verify it in EACH narrator's final with a
   15 fps tile across the word (`ffmpeg -ss W-0.3 -t 1 -vf "fps=15,crop=...,tile=15x1"`): one frame at word+0.25 s showed
   Andy's eye open and looked like a miss, but the 0.3 s blink had landed 0.1-0.2 s in. Short actions need the tile, not a sample. **Moving beats over stills**: once the user
   offers more footage, turn the photo-backed dark beats into clips (eye blink, flames, smoke, glowing year) and keep their
   overlays; a still stays only where no clip says the line better (the forked road for "split").
   **Chip position per shot**: `Chip y` must clear the clip's subject (a face, the hero object, a sign); default 700 sat
   on faces and the detector in Who Blinked, so check each stock still and move the chip (e.g. 340 or 1400).
   The fetcher skips every id in `registry/films.json` (no clip reused across films).
5b. **Photos for every dark/black beat** (user 2026-12-08: no plain black backgrounds): write `photos.json`
   (id, the spoken `topic`, queries) → `python -I scripts/photo_fetch.py photos.json "<film>/4 assets/img"` →
   `python -I scripts/contact_sheet.py photos …` → look, pick, record `pick`, copy to `public/img/`.
6. **Cut**: write `cuts.json` (file, in-point, length, crop shift) → `python -I scripts/proxies.py …`.
7. **No music bed** (user 2026-12-08): voice + 9-12 accents only (3-4 in the hook). `scripts/make_bed.sh` stays for a film the user asks to score.
8. **Film**: edit `src/Film.tsx` only (T, SCENES, Headline, RECAP, SFX, `setAccent`); the kit
   (`src/kit.tsx`) holds Chip, Stock, Counter, Doc, Wordmark, Captions, EndCard, FilmShell.
   Patterns for each beat type: `references/components.md`.
9. **Stills before render**: `node stills.mjs "<film>/6 checks/stills-v1" 0.5,2.6,…` (one per scene) →
   `python -I scripts/contact_sheet.py stills …` → read the sheet. Fix, re-still, then
   `node render.mjs Film ../renders/<title>-v1-raw.mp4`.
10. **Master + QC**: `bash scripts/master.sh <raw> "<date root>/<date> - <Title> - FINAL v1 - <Narrator>.mp4" <reference.mp4> "<film>/6 checks"`
    (two-pass loudnorm −14 LUFS / −1.5 dBTP, video copied, then `qc.sh`). Read `references/review.md`.
11. **Credits** (never on screen): `python -I scripts/credits.py … "Photo credits for post description.txt" "<sources line>"`.
12. **Register** the film in `registry/films.json` and run `python -I scripts/variation_check.py <variation.json>`.

## Rules that make it this style (and why)

- **Cut on the word, not on the sentence.** The reference averages 2.4 s per shot; a scene that outlives
  its sentence reads as a slideshow. Scenes start at a word onset (`at()`), never mid-word.
- **Stock is literal and moving.** The clip shows the noun being said. One slow move per clip (push-in
  1.00→1.08 or a pull-out), nothing else. No AI-generated stock (the fetcher drops those tags).
  Check relevance on the contact sheet: the ranking once picked bacon for "iPhone".
  Then confirm every pick on frames across its full length, cropped to 9:16 (`ffmpeg -vf "fps=8/<dur>,crop=ih*9/16:ih,tile=8x1"`),
  never from tags or a single thumbnail: a "files" pick turned out to be someone flipping through vinyl records
  (user 2026-12-08). If the tag filter finds nothing usable, search broader terms and pick by eye from a grid.
- **Graphics never freeze.** Non-stock scenes get a 3 % push-in from the shell, and every card has a
  per-word reveal. `qc.sh` freezedetect hits mid-film are bugs.
- **Phone-size type (user 2026-12-08: v2 captions and labels were too small).** Captions Inter Bold: one
  word 84 px at y≈230 over graphic cards; a clause building word by word, 76 px at y≈1180 over stock
  (dark band under it). No on-screen text below 40 px; chip label 56 / sub 42; headline 96; text cards
  150-240 px. No karaoke box, no yellow.
- **Icons: Lucide only, always** (user 2026-12-08, repeated on The Challenger): https://github.com/lucide-icons/lucide,
  used through its official `lucide-react` package (browse names at lucide.dev; check a name exists with
  `node -e "console.log(typeof require('lucide-react').Name)"`). No other icon set, no emoji, no hand-drawn SVG icons.
  Every glass chip carries an icon, every graphic scene has at least one, no icon twice in a film. Stroke 1.2-1.6, ≥ 56 px.
  Icons are for things and actions; companies are shown with their logos (next rule), never with an icon.
- **Company logos: the real downloaded logo files, always** (user 2026-12-08: "You HAVE to use real downloaded logos for
  companies"). Get them from the company's own site: `curl` the logo/brand-kit SVG the page links (e.g.
  ethena.fi/shared/ethena.svg), or, when the header logo is inline SVG, open the page with
  `opencli --profile eugnectm browser <s> open <url>` and save `svg.outerHTML` via `eval`. Keep originals in
  `4 assets/logos/` with `SOURCES.txt` (URL per file), copy to `public/img/logos/`, crop a mark out of a lockup by keeping
  its own paths (Tether: first path of tether.to's header SVG = the ₮ diamond), and show it with `LogoBadge` (kit).
  Size logo `<img>`s with explicit `width/height: 100%` + `objectFit: contain`, never only `max-width` (2026-12-09: goldman
  .svg declares width="63" and rendered as a speck). Pick the file variant for the plate: a light/white logo made for a
  dark header (federalreserve.gov, moodys.com) needs its dark variant on a white plate. `LogoBadge`:
  a white plate for marks with cut-outs, the file as-is for badge-shaped logos. Never an X avatar for a company (Tether's
  has a page-curl), never a redraw, never a third-party logo site; if the company publishes no logo file, ask the user.
  Product/token logos the company publishes (USDe, ENA coins) replace drawn coins. Assets get their official marks too
  (user 2026-12-08: "you did not use bitcoin, ethereum nor gold logos"): Bitcoin = bitcoin.org/img/icons/logotop.svg
  cropped to the coin (viewBox "0 -0.5 41 41"), Ether = ethereum.org/en/assets (eth-glyph-colored.svg), tokenised gold
  = the issuer's mark (XAU₮: gold.tether.to/favicon.svg). Never a Lucide icon or a typed symbol (₿, Ξ, Au) for an asset. X avatars stay only for people, for
  a rebuilt post of that account (the post shows its avatar), and for the CTA (it recreates the @therollupco profile).
- **Real material first** (user 2026-12-08: "use pictures, real handles, background images"). A named person's post is
  rebuilt word for word (avatar, name, handle, date) with the key phrase boxed; user screenshots are shown flat-on at full
  width with a measured box and the phrase repeated large under them (screenshot text is too small alone); an official
  16:9 video goes uncropped inside its post card (a 9:16 crop cut the Ethena | tether lockup); numbers are drawn from the
  raw series (DefiLlama, CoinGecko) with the source on screen.
- **No plain black or dark backgrounds.** Every dark/black scene sets `photo`: a real, downloaded photo of
  what is being said in that beat (newspapers under "rumor", a courtroom under "sued back", a light bulb under
  "idea"), 2 px blur, a LIGHT tint: ~40 % black mid-frame, ~62 % at top and bottom (user 2026-12-08: the old 70-88 %
  overlay was "too harsh"; the photo must read clearly), faint 120 px drifting grid.
  With the light tint, big text over a bright photo sits on a dark frosted panel (rgba(8,12,14,0.62), 14 px backdrop
  blur, radius 48, text-shadow) sized to its longest word (user 2026-12-08: "Why fund a rival" on the white fencer was
  "barely visible"). The photo matches the SENTENCE, not one word in it (a microphone under "Tether announced a strategic
  investment" was "nothing to do with the narration": use a signed agreement), and prefer photos with light grounds
  over black studio shots (user: "the catch" hook on black → a lure against sky). For an idiom, show the idiom's literal image or
  the real parties, never a second-hand metaphor (user 2026-12-09: hands pulling a rope under "Who blinked?" "makes no
  sense"; fixed with a staring eye photo + the two sides of the standoff, Trump vs the Fed seal, facing off). Same for a
  metaphor the VO set up: stay inside it ("the alarm has a reason" = fire under the alarm, not supermarket price tags,
  which the user also flagged). Test each photo by asking: would a viewer with the sound off connect it to the line? Only the photo
  moves (1.04→1.14 + 30 px drift); the content on it stays still. No stock faces; the photo never shows the
  same thing as that scene's icon; no photo twice. Treatment borrowed from rollup-faceless-vertical's rule 2.
- **Concrete, never abstract.** Every graphic depicts something real from the sentence (a case-status card
  with "Ruling: none yet / Pending" for "Nothing is proven yet"), never a decorative shape.
- **Named people: their real picture.** A named person's card uses their own X profile picture (fxtwitter
  `avatar_url` → `_400x400`, `public/img/av_<handle>.jpg`) or a licensed photo, with the source in the credits file;
  never a stock look-alike. Only if neither exists: initials, and ask the user for one.
  Put the photo on graphics (a large photo card with the name on it, a portrait badge on the object that is
  theirs), never on a chip over stock footage of someone else: that reads as "this stock person is them".
- **The hook is loud (user 2026-12-08, The Challenger v4: "the first screen looks really plain").** Over the one stock
  clip (no stranger's face: the boxer hook was replaced by chess kings): the companies' official logo files slam
  in on their spoken names with a pulse ring, an arrow/link drawn on the verb, a frosted BREAKING/date chip with a pulsing
  dot, one data ticker (sourced, e.g. CoinGecko 24h), a light sweep, a faster push, 3-4 accents (whoosh_big on frame 0,
  whoosh on the verb, tick_glass + tick on the landing). Logos are allowed here and wherever the story names the brand;
  labels stay accurate ("plans to invest", not "invests").
- **Every voiced scene shows captions** (user 2026-12-08: a scene with cap 'none' read as "no captions"). Scenes that draw
  their own text still get `cap: 'build'` with a `capY` clear of the graphic; move the graphic, never drop the caption.
  Only the hook headline and black text cards that ARE the spoken words may skip it.
- **Fill the frame.** Every graphic occupies roughly y 370-1700 edge to edge (x 40-1040). A small object in an
  empty card is a defect. The hook is ONE literal stock clip, full screen, with the hook layers above. No flash montage or collage of clips (user 2026-12-08).
- **One accent per film**, used for the counter, the active tile, the stamp, the arrow. It must differ from
  the last film's (`variation_check.py`). Never yellow (#FEEB02 belongs to the caption style of other formats).
- **No graphic repeats (user 2026-12-08).** Every scene uses its own device. A number said twice is drawn
  two different ways (481 Secrets: a counter under a document stack, later a wall of 481 squares). Text cards
  each get their own treatment (strike-through, icon + giant word, left stack, empty verdict box, giant ?).
- **Sound = voice + accents.** No background music or pad bed. 9-12 accents (3-4 of them in the hook) on section turns and counter
  landings (whoosh, glass tick, stamp, click, whoosh-clean into the end card). No impact hits.
- **Accuracy on screen.** Chips carry the qualifier ("Apple claims", "allegation, not a finding",
  "illustration of the allegation") and never imply the stock is the real place or person.
  No faces of real people from stock standing in for named people: use their real picture (rule above).
- **The CTA uses The Rollup's real profile picture** (`public/img/therollupco.jpg`, the @therollupco X avatar).
  Refresh it before each film: `curl -A "TheRollup-stock-fetch/1.0" https://api.fxtwitter.com/therollupco` →
  `user.avatar_url` with `_normal` → `_400x400`. Never a letter placeholder.
- **No closing screen (user 2026-12-08).** The film ends on its CTA scene (Rollup avatar, name, handle, the
  Follow button flipping to Following, the sign-off line as caption), 0.6 s after the last word. `EndCard.tsx`
  (The Crack v3 card) stays in the template only for a film where the user asks for it (`recap` prop).
- **Boxes on real screenshots are measured, never eyeballed** (user 2026-12-08, The Challenger v1: the box started one letter
  late). Find the line's y from the dark-pixel row profile and the phrase's first/last x from the blank-column word split,
  then pad ~10 px. Check the box on a still at full size.
- **Motion is continuous** (user 2026-12-08, The Challenger): data curves are revealed by a clip rect that moves every frame
  over a dense smoothed sample, with the dot and counter read from it (one point per step read as "not smooth");
  highlighted grid cells light up and pulse inside their own cell, never lifted out of the grid ("offset squares").
- **No edits during a render** (Who Blinked v6): render_both.sh bundles once per narrator, so editing Film.tsx/cuts while it
  runs gives narrator 1 the old cut and narrator 2 a mixed one. Stop the task, finish the edit, re-render both; an
  undelivered version keeps its number.
- **Glass fades on the glass** (user 2026-12-09: "a small delay in the blur effect"). Never put `opacity`/`pop()` on a parent
  of a `backdropFilter` element: in Chromium a parent with opacity < 1 becomes the backdrop root, so the chip shows the
  video UNblurred for the whole fade and the blur pops in at the end. Slide the wrapper (`transform`), fade the glass
  element itself (kit `Chip` does this). Check with stills 0.15 s apart inside a fade.
- **Credits only in the description file**, never on screen.

## Files

| Path | What |
|---|---|
| `template/remotion/src/kit.tsx` | film-agnostic components + `FilmShell` (scene switch, captions, end card, audio) |
| `template/remotion/src/EndCard.tsx` | the Rollup closing screen (The Crack v3), shared by every film |
| `template/remotion/src/Film.tsx` | the worked example; the only file a new film edits |
| `template/remotion/{render,stills}.mjs` | full render (h264 crf 14) and PNG stills at chosen seconds |
| `template/remotion/public/{fonts,sfx}` | Inter 400-700 + Barlow Condensed ExtraBold (end card); Earshot SFX whoosh_a/b, whoosh_big, whoosh-clean, tick, tick_glass, stamp, click (`scripts/earshot_sfx.py`; `verify` re-creates each byte for byte) |
| `scripts/earshot_sfx.py` | the shared sound generator (same file in every Rollup vertical skill): `list`, `make OUT --set NAME`, `verify OUT`, `sheet OUT x.jpg` |
| `scripts/` | new_project, words, words_to_ts, ctc_pick (settle doubtful VO words), breaks_script (ElevenLabs script for narrator 2), stock_fetch, contact_sheet, proxies, make_bed, master, qc, credits, variation_check |
| `<film>/4 assets/logos/` | the official logo files + `SOURCES.txt` (one URL per file); copies in `public/img/logos/` |
| `references/style-bible.md` | measured numbers: timing, type, colour, layout, sound |
| `references/components.md` | beat type → component pattern, with the 481 Secrets scene as code |
| `references/stock-sourcing.md` | Pixabay / Envato / Coverr: access, licence, query writing, rejection reasons |
| `references/review.md` | what to look at before shipping and what each QC line means |
| `references/variation.md` + `registry/films.json` | how two films in this style are kept from looking alike |
| `references/source-teardown.md` | the original frame-by-frame teardown of the reference reel |
