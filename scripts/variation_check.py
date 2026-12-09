"""Check a new Style A film against registry/films.json (references/variation.md).
usage: python -I variation_check.py "<film>/1 script and facts/variation.json" [--register]"""
import colorsys, json, os, sys

REG = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "registry", "films.json")
new = json.load(open(sys.argv[1], encoding="utf-8"))
reg = json.load(open(REG, encoding="utf-8")) if os.path.exists(REG) else []
reg = [f for f in reg if f["title"] != new["title"]]

def hue(h):
    h = h.lstrip("#"); r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    return colorsys.rgb_to_hls(r, g, b)[0] * 360

fails = []
for k in ("accent", "object", "hook", "closer"):
    if not new.get(k): fails.append(f"{k}: empty")
if reg and new.get("accent"):
    d = abs(hue(new["accent"]) - hue(reg[-1]["accent"])); d = min(d, 360 - d)
    if d < 40: fails.append(f"accent hue only {d:.0f}° from '{reg[-1]['title']}' ({reg[-1]['accent']})")
for f in reg:
    if new.get("object", "").lower() == f["object"].lower(): fails.append(f"recurring object reused from '{f['title']}'")
    shared = set(new.get("stock_ids", [])) & set(f.get("stock_ids", []))
    if shared: fails.append(f"stock reused from '{f['title']}': {sorted(shared)}")
    # Envato clips have no numeric id: compare their file-name stems (list them under "envato" in variation.json; 2026-12-09)
    env = set(new.get("envato", [])) & set(f.get("envato", []))
    if env: fails.append(f"Envato clip reused from '{f['title']}': {sorted(env)}")
if reg:
    for k in ("hook", "closer"):
        if new.get(k, "").lower() == reg[-1][k].lower(): fails.append(f"{k} same as previous film '{reg[-1]['title']}'")

print("\n".join(fails) if fails else f"PASS against {len(reg)} film(s)")
if not fails and "--register" in sys.argv:
    json.dump(reg + [new], open(REG, "w", encoding="utf-8"), indent=2, ensure_ascii=False); print("registered")
sys.exit(1 if fails else 0)
