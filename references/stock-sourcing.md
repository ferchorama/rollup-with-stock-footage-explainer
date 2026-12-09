# Stock sourcing

## Sources
| Source | Access | Licence | Use |
|---|---|---|---|
| **Pixabay** (default) | REST API `https://pixabay.com/api/videos/`, key in env `PIXABAY_API_KEY` (never print it) | Pixabay Content License: free, no attribution required (we credit anyway, in the description) | every shot |
| **Envato Elements** | **manual only.** Its terms forbid automated downloading; the official MCP (`mcp.envato.com`) can search but not license | subscription licence, register each item to the project | 1-3 hero shots per film when Pixabay has only 1080p or weak picks; the user downloads them |
| Coverr | MCP, free tier | free with attribution | fallback |
| Pexels | API key issuance was paused (2026-12) | free | when keys reopen |

`stock_fetch.py` sends the honest User-Agent `TheRollup-stock-fetch/1.0` (Pixabay rejects Python's default
UA). Do not spoof a browser UA.

## shots.json
```json
{"shots": [
  {"id": "b02-court", "need": 3.0, "queries": ["courthouse", "court building", "law court"]},
  {"id": "b07-iphone", "need": 2.5, "queries": ["iphone desk", "smartphone desk"]}
]}
```
- `need`: seconds the scene lasts; the fetcher requires clip duration ≥ need + 1.
- `queries`: most literal first. Every term of a query must appear in the clip's tags.
- Ranking: query order, then Pixabay's order; vertical clips win only ties. Min side ≥ 1080.
- 3 candidates per shot, no clip reused across shots. `--redo id1,id2` re-fetches and keeps old picks under `_rejected`.

## Reject a candidate when
- it is not the noun being said (castle for "courthouse", bacon for "iPhone");
- it shows a recognisable real person, brand logo or product that the chip would then imply is the subject;
- it is AI-generated (tags or look);
- the subject sits outside the centre 56 % of a landscape frame (the 9:16 crop loses it) and `x` cannot save it;
- it has burnt-in text or a watermark.

## Photo queries that return faces (photos.json, 2026-12-09)
Pixabay's literal term often means a person: "smoke" / "white smoke" gave smokers' portraits and a volcano, "tug of war"
gave children's faces. Ask for the object part from the start: hands-only ("rope hands", "hands pulling rope") or
abstract ("smoke background", "incense smoke"). A redo keeps the bad picks under `_rejected`.

## Fetch robustness
`stock_fetch.py` streams each clip to `.part` with 3 tries and a 300 s timeout (2026-12-09: a 4K hook clip stalled past
the old 120 s single read and left a 0-byte .mp4). If it still fails, re-run: shots already in credits.json are skipped.

## Envato hero-shot shortlist (hand to the user)
For each 1080p or weak shot, list: shot id, what it must show, 2-3 search phrases, the seconds needed.
The user downloads, drops the file in `4 assets/stock`, and adds it to `credits.json` under `_envato`.
