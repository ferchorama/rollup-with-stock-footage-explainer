# Review before shipping

Look, don't assume. Every item is checked on the stills sheet or the QC output.

## Stills sheet (one still per scene, before the full render)
- Frame 0 shows the hook headline; it is readable without sound.
- Each stock still shows the noun of its sentence, checked on a full-length 9:16 strip (vinyl records once passed as "files"). Each chip says something the voice does not.
- No caption collides with a chip or with the recurring object; captions over stock sit in the dark band.
- The recurring object reads as the same object each time it returns.
- Accent appears once per scene at most.
- Read the sheet at phone size: every word readable (nothing under 40 px), no scene mostly empty.
- Every chip and graphic scene has a Lucide icon; no icon appears twice.
- No two scenes share a device (no graphic repeats); the hook stock fills the whole frame.
- Counters land on the right final value (check a still taken after the count ends).
- No closing screen: the last frame is the CTA with the button on Following.

- Every company is shown with its official downloaded logo (SOURCES.txt lists the URL); no X avatar stands in for a company.
- Every background photo depicts its whole sentence; every text over a photo is readable at phone size (panel behind it).
- Every icon is Lucide; every voiced scene has captions and nothing overlaps them.
- Highlight boxes on screenshots sit exactly on the phrase (check at full size after the box finishes drawing).
- Charts and counters move every frame (scrub 0.2 s apart: no jumps); highlighted grid cells stay in their cells.
- The hook has the logos, link arrow, BREAKING chip and ticker, and shows no stranger's face.

## QC (`master.sh` → `qc.sh`)
| Line | Pass |
|---|---|
| Input Integrated | −14 ±0.5 LUFS |
| True Peak | ≤ −1.0 dBTP |
| freeze_start | none mid-film. Hits that sit on a black text card or a hold are acceptable only if the card animates; otherwise add motion |
| silence_start | only in the voice's natural pauses and the end card tail |
| mean luma | informational; a film of light cards reads brighter than the reference. Never add dark beats to fix it (user 2026-12-09) |
| side-by-side strip | look at it: same density, same caption size, same rhythm |

## Before calling it done
- Final named `<date> - <Title> - FINAL vN - <Narrator>.mp4` at the date root; never overwrite an older version.
- `Photo credits for post description.txt` written.
- Film added to `registry/films.json`; `variation_check.py` passes.
