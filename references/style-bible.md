# Style A bible (measured)

Measured from the reference reel (Plasma One, "$100 bill", by 0x100x; teardown in `source-teardown.md`) and
tuned on *481 Secrets*. Numbers are targets, not decoration: QC and review compare against them.

## Timing
| | Reference | Target |
|---|---|---|
| average shot | 2.4 s | 2.0-2.8 s |
| longest graphic scene | 5.5 s | ≤ 6 s, and only if 3+ reveals happen inside it |
| stock share of runtime | ~35 % | 30-40 % |
| stock clip length | 1-5 s | 1.3-4.5 s |
| cut point | on a word onset | `at('word', after)` minus 0 ms; captions lead by 20 ms |
| hook | headline on screen from frame 0 | ≤ 8 spoken words as a headline over ONE full-screen stock clip (no montage), plus brand marks, link arrow, BREAKING chip, ticker (SKILL.md) |
| ending | ~2 s | no closing screen: the CTA scene holds 0.6 s past the last word |

## Colour
- Cards: dark `#090909`, light `#E6E6E6`, paper `#FBFBF8`, ink `#111111`, secondary grey `#8A8A8A`.
- One accent per film (481 Secrets: red `#E5484D`). Plasma used green. Never yellow.
- Follow button blue `#1D9BF0` is the only other colour, and only in the CTA.
- Stock: untouched except a top/bottom gradient and a darker band behind the caption (y 48-66 %).
- Dark photo beats are few (~5 per film, user 2026-12-09); data cards stay light. Background photos (dark beats): 2 px blur, tint 0.62 / 0.40 / 0.38 / 0.64 black (top, 22 %, 60 %, bottom). Lighter than before by user request.

## Type (Inter only, sized for a phone; user 2026-12-08)
Floor: nothing on screen under 40 px (1080-wide frame). The reference's 50 px captions were too small.
| Use | Weight | Size | Position |
|---|---|---|---|
| one-word caption (graphic cards) | 700 | 84 px | top 230 |
| clause build caption (stock) | 700 | 76 px, lh 1.12 | top 1180 (per-scene `capY`), strong shadow |
| hook headline over full-screen montage | 700 | 96 px | top 300 |
| text cards (black) | 700 | 150-240 px | own treatment each |
| big numbers | 700 | 230-330 px | |
| chip label / sub | 600 56 / 500 42 | | glass `rgba(30,30,30,.62)`, blur 24, radius 34, max width 980 |
| secondary lines inside graphics | 500-600 | 44-60 px | |

## Layout
- Safe area: x 90-990; nothing important above y 330 (Instagram top bar) or below y 1600 (caption/UI).
- Chips sit at y≈700 over stock, so the caption band (1180) stays clear.
- Every graphic fills the frame (about x 40-1040, y 370-1700). No small object floating in an empty card.
- Every scene uses a device no other scene uses (no graphic repeats).

## Motion
- Hard cuts only. No transitions between scenes.
- Inside a scene: reveal on the word (`r(t, at, at+0.3)` with ease `bezier(.22,1,.36,1)`), counters ease out cubic over 1.0-1.4 s.
- Graphic scenes get a 3 % push-in from the shell. Stock gets one move (push 1.00→1.08 or pull 1.10→1.00, optional slow pan).
- Hook: one stock clip, full screen, a 6 % push-in, headline over it. Never a flash montage/collage (user 2026-12-08).

## Sound
- Voice at full level; mastered −14 LUFS integrated, −1.5 dBTP.
- No music bed (user 2026-12-08). Voice + accents only.
- 9-12 accents total (3-4 in the hook: whoosh_big on frame 0, whoosh on the verb, tick_glass + tick on the logo landing); whoosh on section turns (soft a/b), glass tick when a counter lands, stamp on a redaction, click on the Follow button. No music, no impacts, no risers.
