# Teardown: Plasma One "$100 bill" reel (stock footage + flat motion graphics)

**Reel:** https://www.instagram.com/p/DgaQHz-BpbQ/
**Account:** `@joinplasma` (Plasma One; 924 followers, 14 posts on the day we fetched it). It is a **collab post with `@0x100x`**: the IG embed header reads "joinplasma and 0x100x". 0x100x is the same studio that made reel 2 (DUEmp0Ck0j7), and that explains the shared design language.
**Posted:** 2026-12-01 · 1,757 likes · 23 comments · "Original audio"
**Caption (full text in `reel.description`):** "Get your invite to Plasma. Link in bio." Then three short prose paragraphs, a **sources block** (Federal Reserve currency budget, Currency in Circulation, Judson IFDP 1387, BCRA Comunicación A 8079/8352, DefiLlama), a legal disclaimer, and `#Stablecoins #PlasmaOne`.
**Tool credits:** none in the caption. The 0x100x website, YouTube channel descriptions and X profile list no toolchain either (details under "Could not get").

## Files in this folder

| File | What |
|---|---|
| `reel.mp4` | IG 1080×1920, VP9 60 fps, 2.0 Mb/s, AAC 44.1 kHz stereo, **101.6 s** |
| `reel.description`, `reel.info.json`, `ig_embed_captioned.html` | caption, yt-dlp metadata, public embed page (shows the collab header) |
| `transcript.json` / `.txt` | faster-whisper large-v3, word level |
| `scene_cuts_0.3.txt`, `scene_cuts_0.15.txt` | raw ffmpeg `select=gt(scene,X)` output |
| `shot_list.csv` | eye-verified shot list with per-shot luma, saturation and R−B (warmth) |
| `shot_frames/` | one full-res frame per shot · `contact_sheet.jpg` = all 43 shots |
| `frames_1s/` | one frame per second · `spectrogram.png` = full audio spectrogram |

## 1. Measured facts

| Property | Value |
|---|---|
| Duration | 101.6 s (VO runs 0.0–98.9 s) |
| Shots (eye-verified) | **43**, plus a 1.67 s flash montage of about 20 micro-cuts |
| Average shot length | **2.36 s** (montage counted as one shot). ffmpeg at 0.3 finds 41 cuts, but 15 of them are inside the montage and it misses most graphic→graphic changes. |
| Shot types by screen time | stock video 16 shots / 35.1 s (35%) · flat graphics, light bg 10 / 24.6 s · graphics, dark bg 6 / 18.1 s · product UI 4 / 9.3 s · brand cards 3 / 7.4 s · black text cards 2 / 3.4 s · montage 1.7 s · legal 2.1 s |
| VO pace | 325 words over 98.9 s = **197 wpm** (fast), only 3 pauses longer than 0.35 s (max 1.2 s, before the CTA) |
| Loudness | **−14.2 LUFS integrated**, −1.6 dBTP, LRA 2.8 LU (heavily controlled, at IG/TikTok norm) |

## 2. Hook (0–3 s)

- **Spoken:** "The most wanted thing on earth is this piece of paper." That is 11 words, ending at 2.78 s. It is a riddle hook: the noun ("paper") is withheld until the last word.
- **On screen:** the same sentence as a **static two-line headline** at the top, white on #090909, Inter Medium about 58 px line height, y ≈ 434–563 px (23–29%). Under it runs a **12 fps flash montage (0–1.67 s)**: macro crops of real US notes ($1, $2, $5, $10, $20, $50, $500, $10,000), each 5 frames (83 ms) long, centred, bleeding off the right edge. At 1.67 s the background snaps to light grey #E6E6E6 and a clean cut-out $100 scales up. Around 2.5–3.0 s it fades to dark grey for the first "fact" card.
- **Frame 0** is a banknote plus headline. There is no person.

## 3. Typography

| Element | Font (best guess) | Size @1080×1920 | Case | Colour | Treatment | Position |
|---|---|---|---|---|---|---|
| **Kinetic word caption** (over graphics) | **Inter Medium**, tracking about −1% | x-height-plus-ascender row ≈ 50 px, so roughly 48–52 px type (**about 2.6% of frame height**, small) | sentence case | #FFFFFF on dark / near-black on light | no stroke, no box, no shadow | centred, **y ≈ 420–470 px (22–24%)**, right above the graphic |
| Caption over **stock** | Inter Regular/Medium | same, about 48 px | sentence | white | very soft drop shadow only | either a single centred word mid-frame (y ≈ 50%) or a **build-on phrase** in the lower-middle (y ≈ 58–62%) that grows word by word up to 2 lines |
| Black text cards | Inter Medium, about 48 px | | sentence | white on #090909 | none | centred, y ≈ 50% |
| Big numbers (counters) | Inter SemiBold/Bold, very tight | 11¢ about 120 px; $60 about 150 px; $300B about 190 px | | **green #5BBD9E** (dark bg) / #111 (light bg) / white over stock | counters roll up (4¢→11¢, $0→$100, $141B→$300B) | y ≈ 25–35% |
| Small labels ("Cost to own one", "Notes in circulation", sources) | Inter Regular, about 28–32 px | | sentence | #8A8A8A grey | | above or below the number |
| Glass chips / UI cards | Inter | 28–36 px | | white on rgba(40,40,40,0.55) | 20–24 px radius, **backdrop blur**, flag emoji + label + grey secondary label | mid-frame, y ≈ 45–50% |

- **Words per caption:** **1** over graphics (each word replaces the last, timed to the word). Over stock and black cards the phrase builds up to the end of the clause (2–9 words) and then clears.
- **Highlight method:** none. The caption is deliberately quiet and the graphic carries the emphasis.
- **Font evidence:** plasma.to CSS declares `--font-sans: inter` (Inter Variable 300–700), `--font-display: ABC Arizona Flare`, `--font-utility: Perfektta`. We rendered "The most wanted thing on earth" in Inter and in Perfektta (`font_match_inter_vs_perfektta.png`): the line width matches Inter Medium (≈ 855 px vs 861 px measured), while Perfektta is about 20% narrower.

**Palette (sampled hex):** dark bg **#090909** · light bg **#E6E6E6** (graphics), **#FDFDFA / #F1F1EE** (brand/UI) · accent green **#5BBD9E / #59BE9C** (bars, counters, $ icon) with a darker green #3E694D (map lines, checkmarks) · loss price in muted red · IG-blue Follow button (≈ #1DA1F2). The only saturated colour in the graphics is the green, and the photos supply the rest.

## 4. Graphics and overlays (by type, with timestamps)

| Type | Where | Notes |
|---|---|---|
| **Counter + cut-out banknote** | 3–6 s (4¢→11¢), 6–10.5 s ($0→$100), 74.9–78.4 s ($141B→$300B over stock) | the number rolls while the narration says it |
| **Profession tile carousel** | 6–10.5 s | square rounded tiles with Lucide-style line icons (scale, org chart, bank, scalpel, gavel, pill, compass, pipette, chart). The active tile fills green #5BBD9E and the others are white or ghosted. The carousel scrolls left per word. |
| **Bar chart** | 12.6–16.1 s | 2 bars with fake-3D side face (front #5BBD9E, side darker), value labels above, banknote thumbnails as x-axis labels, bars grow from 0 |
| **Halftone dot world map** | 18.3–21 (dark), 22.1–24.1, 25.0–26.5, 57.1–59.6, 72.8–74.9 (light) | dotted continents; destination country dots tinted green; pin + "City **Country**" label (country in grey) + flag emoji; route line (solid green or dotted black); a banknote or a green $ coin travels the line; camera pans between pins |
| **Location / fact chip** (glass) | 16.1–18.3 (Fed), 33.8–37 (vault, with counter $77→$100), 42.6–43.8 (Argentina), 50.7–55.6 (AR flag → US flag flow), 65.8–72.8 (Digital dollars $100.00 / "Yours" / "Like new" / "Accepted") | on top of stock video. This is the main stock + graphics glue. |
| **Banknote comparison** | 43.8–50.7 s | old Series 1990 vs new $100, red "up to −10%" price vs green "New" price, "=" in a green circle |
| **Safe / torn bills / bill shuffle** | 21–22, 40.9–42.6, 55.6–57.1 | flat 2D illustration with soft shadow |
| **Product UI** | 81.3–90.5 s | iPhone frame mock (dark bronze bezel) with the real Plasma One app screens: balance, Face ID, check; "Add from your bank" card; "Accepted" Paris/Tokyo/Dubai card; send flow |
| **Logo + Follow end card** | 78.4–81 (logo spin-in), 96.5–99.5 (logo + blue Follow + "Follow Plasma One."), 99.5–101.6 (black legal card) | |
| **Transitions** | | mostly **hard cuts on the word**. Other transitions: light↔dark background swaps as punctuation, short crossfades into stock (50.5 s), blur-out (10.3 s), fade to black (28.5 s), and graphic elements that persist across cuts (the bill carries from shot to shot) |
| Progress bar / lower third / logo bug | none | |

## 5. Footage

**16 stock clips, 35.1 s total (35% of runtime), 0.9–4.9 s each, mean 2.2 s.** All are vertical crops of horizontal stock (soft and slightly upscaled). Every clip carries **one slow camera move** (push-in, slide or rack focus) and no fast motion.

| # | t (s) | Subject / framing / look (search terms) | Luma | Sat | R−B |
|---|---|---|---|---|---|
| 5 | 10.5–11.6 | **aerial top-down zebra crossing, crowd walking** (Shibuya-style), cool, desaturated | 68 | .13 | −3 |
| 6 | 11.6–12.6 | night street, **low angle feet crossing zebra**, teal shadows, motion blur | 27 | .31 | −7 |
| 8 | 16.1–18.3 | **Federal Reserve Eccles Building**, symmetric wide, blue sky, slow push-in | 110 | .37 | −31 (cool) |
| 12 | 24.1–25.0 | **hand stuffing banded $100s into kraft envelope**, wood table, shallow DOF | 139 | .36 | +47 (warm) |
| 14 | 26.5–29.0 | **hands holding gilt-framed family photo**, dim tungsten interior | 51 | .43 | +30 |
| 16 | 30.5–31.9 | extreme **macro $100**, rack focus, handheld | 71 | .28 | +18 |
| 18 | 33.8–37.0 | **bank vault room with safe-deposit boxes**, ceiling domes, central desk, olive/yellow cast, slow push | 77 | .53 | +39 |
| 19 | 37.0–38.2 | **macro stack of $100 bills**, slow lateral slide | 94 | .15 | +3 |
| 20 | 38.2–40.9 | **macro push-in on Franklin portrait**, teal/cyan, shallow DOF | 152 | .26 | −27 |
| 22 | 42.6–43.8 | **aerial of a dense crowd with Argentine flags** (protest/celebration) | 83 | .26 | −18 |
| 24 | 50.7–55.6 | **jet engine (yellow cowl) + air-cargo pallets on loader**, overcast daylight (Icelandair dolly visible) | 126 | .16 | +7 |
| 27 | 59.6–62.0 | **black suitcase on airport baggage carousel**, blurred travellers | 95 | .22 | −10 |
| 30 | 65.8–69.2 | **young woman smiling at phone at night**, warm bokeh, face lit by screen | 51 | .49 | +25 |
| 31 | 69.2–70.8 | macro **"IN GOD WE TRUST"** on a bill, slow slide, beige | 149 | .25 | +36 |
| 32 | 70.8–72.8 | **hand passing cash across a counter**, dark teal | 71 | .35 | +18 |
| 34 | 74.9–78.4 | **aerial top-down night city avenue**, sodium-orange lights | 38 | .42 | +15 |

- **Grade:** no unifying LUT. Each clip keeps its own look, either cool/teal (crowds, Fed, Franklin macro) or warm/tungsten (envelope, family, vault, woman, city). Mean luma is mid-low (≈ 85/255). The graphics, not the grade, give the film its consistency.
- **Possibly AI-generated:** the **family-photo** faces look soft and slightly smeared, and the **vault room** is suspiciously perfect and symmetrical. They could be Veo/Kling-type generations or just heavily compressed stock. **Unverified.** The jet-engine, woman-with-phone, Fed and crowd clips read as conventional licensed stock (Artgrid/Envato/Storyblocks look).
- **Screen recordings:** the product UI (81–90.5 s) is a designed mock of the app inside an iPhone frame, probably built in Figma or After Effects rather than screen-captured.
- **Real assets:** cut-out scans of real banknotes are everywhere. The **Federal Reserve, 2025** source line appears under the 11¢ counter.

## 6. Audio

- **VO:** male, mid-low, calm and warm, "premium brand film" read. The articulation is very even at 197 wpm with almost no breaths left in. Probably a professional VO or a high-quality clone (unknown).
- **Music:** continuous bed under the whole film, sitting **about 11 dB under the voice** (median −22.8 dBFS with speech vs −33.6 dBFS in gaps). There is little room for ducking because gaps are so short. The spectrum shows soft low end, no strong transients and sustained tonal pads/keys that become audible in the outro (92–101 s, harmonic lines at about 1 kHz). Our read: **minimal corporate/cinematic ambient with a soft pulse**. Tempo is not reliably measurable: autocorrelation gives 172/86 BPM (kick band) vs 117 BPM (hat band). **Low confidence.**
- **SFX (spectrogram):** subtle and few. A broadband whoosh at 3.0–3.5 s (hook → first fact) and at 10.6–10.9 s (graphic → first stock clip), and a soft high tonal tick at about 15 s (chart value) and at 84 s (UI). That is about 4–6 accents in 100 s, only on section turns. No hits on every cut.
- **Loudness:** −14.2 LUFS, −1.6 dBTP, LRA 2.8.

## 7. Story beats

| t (s) | Beat | Visual mode |
|---|---|---|
| 0–3 | **Riddle hook**: most wanted thing = this paper | flash montage → clean $100 |
| 3–10.5 | **Asymmetry**: 11¢ to print vs $100 of real work to own | counter cards, profession tiles |
| 10.5–20.7 | **Scale**: more $100s than $1s, most left America | stock crowds → bar chart → Fed stock → dot map |
| 21–38 | **Human proof**: safes in Buenos Aires/Istanbul, envelopes in Cairo/Lagos, families; Fed vaults abroad | alternating map ↔ stock ↔ black text cards |
| 38–62 | **Problem**: paper has limits (10% discount on small-face notes, shipped back, must physically travel) | macro money stock, torn-bill graphic, comparison card, jet/cargo + chip, suitcase |
| 62–78.4 | **Turn**: "So the hundred got an upgrade", the stablecoin, ~$300B | black card + $ icon, woman/phone + UI chip, map with $ coin, $300B over aerial city |
| 78.4–90.5 | **Product**: Plasma One account, add from bank, spend on Visa, send | white UI cards and iPhone mock |
| 90.5–101.6 | **Close and CTA**: the world never stopped wanting the dollar · "Ask more of your money" · Follow · legal | banknote sequence on black → white tagline → Follow → legal |

Structure: a myth/history explainer for about 60% of the runtime, then a product pivot. The CTA is an on-screen Follow button **plus** the spoken "Follow Plasma One."

## 8. Recipe to rebuild (for The Rollup)

1. **Script:** one concrete object as protagonist (here a $100 bill), a riddle hook of 11 words or fewer, and 4–6 hard numbers each sourced in the post caption. Aim for 180–200 wpm, and remove pauses from our VO (we supply the voice).
2. **Word timing:** faster-whisper (or ElevenLabs alignment) → word JSON → drives both the caption swap and the counter/graphic triggers.
3. **Graphics:** **Remotion** is the natural fit (React components for counter, chip, bar chart, tile carousel, phone mock). A reusable `<KineticWord>` (Inter 500, 50 px, y = 22%) and `<GlassChip>` (backdrop-filter blur, rgba(40,40,40,.55), radius 22, flag + label + grey sublabel) cover about 70% of frames.
4. **Dot maps:** pre-render a halftone world from Natural Earth shapes (d3-geo + a dot grid, or three.js instanced points for camera pans). Animate a pin, label and route line, and move a token along the path.
5. **Stock:** about 15 clips per 100 s, each 1–5 s with one slow move, vertical crop from 4K horizontal. Add chips on top of them.
6. **Assembly:** hard cuts on word onsets. Use light #E6E6E6 ↔ dark #090909 swaps as section punctuation, and fade to black only before reflective lines.
7. **Audio:** soft ambient bed at about −11 dB under VO. Place 4–6 subtle whooshes/ticks (Earshot / real-sfx) only on section turns. Master to −14 LUFS / −1.5 dBTP (`ffmpeg loudnorm`).
8. **End:** our @therollupco end card per house rule (instead of their logo + Follow).

**Hardest parts to replicate:**
- (a) **Stock selection discipline.** Every clip is literally the noun being said (envelope on "envelopes", suitcase on "physically travel"). That needs a shot list written from the script before searching.
- (b) **Typographic restraint.** The captions are tiny, and that only works because the visuals carry the meaning. Our louder caption house style would change the feel.
- (c) **Polish of the counters, maps and UI cards**: easing, blur and soft shadows done well.
- (d) **Real product UI.** We have no product, so swap in token prices, wallets or X posts as the "UI" layer.

## 9. Uncertainty notes

- Font = Inter Medium: high confidence (brand CSS plus width match), but the exact weight and tracking are estimated.
- Music genre and tempo: low confidence (no source separation was available; demucs and librosa are not installed).
- Whether the family-photo and vault clips are AI-generated: unverified.
- Which software was used: unknown. The flat-vector look with glass chips and rolling counters is typical of After Effects or Figma→AE. A code renderer (Remotion/HyperFrames) could produce identical output, so nothing in the pixels proves either.
- Shot boundaries inside continuous graphic sequences (map pans, carousel) are editorial judgement calls (±0.3 s).
