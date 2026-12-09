"""Write the post-description credits file from the clips actually used (never on screen).

usage: python -I credits.py "<film>/4 assets/stock" cuts.json "<film>/Photo credits for post description.txt" ["sources line" ...]
Reads credits.json (written by stock_fetch.py) and keeps only files named in cuts.json (shots + montage).
Envato clips licensed by hand: add them to credits.json under "_envato" as [{"file", "page", "creator", "licence"}].
"""
import json, os, sys

d, cuts, out = sys.argv[1:4]
extra = sys.argv[4:]
cred = json.load(open(os.path.join(d, "credits.json"), encoding="utf-8"))
c = json.load(open(cuts, encoding="utf-8"))
used = {s["file"] for s in c.get("shots", [])} | {f for f, _ in c.get("montage", {}).get("flashes", [])}
rows, seen = [], set()
for k, clips in cred.items():
    if k == "_rejected": continue
    for cl in clips:
        if cl["file"] in used and cl["page"] not in seen:
            seen.add(cl["page"]); rows.append(f"- {cl['creator']} ({cl.get('licence', 'Pixabay Content License')}): {cl['page']}")
lines = ["Stock footage (credited in the description, never on screen):", *rows]
pc = os.path.join(os.path.dirname(d), "img", "photo_credits.json")   # background photos picked in photos.json
pj = os.path.join(os.path.dirname(os.path.dirname(d)), "5 build", "photos.json")
if os.path.exists(pc) and os.path.exists(pj):
    picks = {p.get("pick") for p in json.load(open(pj, encoding="utf-8"))["photos"]}
    prow = [f"- {x['creator']} ({x['licence']}): {x['page']}" for k, v in json.load(open(pc, encoding="utf-8")).items() if k != "_rejected" for x in v if x["file"] in picks]
    if prow: lines += ["", "Background photos:", *prow]
if extra: lines += ["", *extra]
open(out, "w", encoding="utf-8").write("\n".join(lines) + "\n")
print("\n".join(lines))
