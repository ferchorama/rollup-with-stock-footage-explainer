"""ElevenLabs-ready script for a second narrator, with <break> tags measured from the first take (added 2026-12-09).

The user asked for "the elevenlabs compatible script with pauses tags" to generate Andy after Robbie. Breaks copied
from the first take keep both takes on a similar clock, so one Film.tsx (chained at() anchors) times both.

usage: python -I breaks_script.py <words.json from words.py> <out.txt> [--min 0.15]
Every gap after punctuation >= --min s (mid-phrase: >= 0.35 s) becomes <break time="X.Xs" /> (rounded to 0.1 s, clamped 0.2-0.7,
the Rollup VO range). Paragraph breaks from the script are kept. Numbers stay as written in script.txt
(ElevenLabs reads "3.8%" correctly); spell out anything the first take mispronounced.
"""
import json, sys

src, out = sys.argv[1], sys.argv[2]
mn = float(sys.argv[sys.argv.index("--min") + 1]) if "--min" in sys.argv else 0.15
W = json.load(open(src, encoding="utf-8"))["words"]
paras, cur = [], []
for i, w in enumerate(W):
    cur.append(w["w"])
    nxt = W[i + 1] if i + 1 < len(W) else None
    if nxt is None:
        paras.append(" ".join(cur)); break
    gap = nxt["s"] - w["e"]
    # mid-phrase micro-gaps are breaths, not pauses: tag them only when long (2026-12-09 test: "The Fed <0.2> is" sounded choppy)
    if gap >= (mn if w["w"][-1] in ".,?!;:" else 0.35):
        cur.append(f'<break time="{min(0.7, max(0.2, round(gap, 1))):.1f}s" />')
    if nxt["para"] != w["para"]:
        paras.append(" ".join(cur)); cur = []
open(out, "w", encoding="utf-8").write("\n\n".join(paras) + "\n")
print(f"{len(W)} words, {sum(p.count('<break') for p in paras)} breaks -> {out}")
