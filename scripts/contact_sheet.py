"""Contact sheets you actually look at before choosing or shipping.

usage:
  python -I contact_sheet.py candidates "<film>/4 assets/stock" [shot ids ...]   -> candidates.jpg (3 picks per shot, size, length, query)
  python -I contact_sheet.py photos "<film>/4 assets/img" [beat ids ...]         -> photo_candidates.jpg
  python -I contact_sheet.py stills "<film>/6 checks/stills-vN"                    -> sheet.jpg (every t*.png from stills.mjs, labelled)
"""
import glob, json, os, sys
from PIL import Image, ImageDraw

mode, d = sys.argv[1], sys.argv[2]
if mode in ("candidates", "photos"):
    c = json.load(open(os.path.join(d, "credits.json" if mode == "candidates" else "photo_credits.json"), encoding="utf-8"))
    ids = sys.argv[3:] or [k for k in c if not k.startswith("_")]
    TW, TH = 300, 200
    sheet = Image.new("RGB", (TW * 3 + 160, TH * len(ids)), (20, 20, 20)); g = ImageDraw.Draw(sheet)
    for r, sid in enumerate(ids):
        g.text((4, r * TH + 90), sid, fill=(255, 255, 255))
        for i, cl in enumerate(c[sid]):
            im = Image.open(os.path.join(d, cl["file"][:-4] + ".jpg")).convert("RGB"); im.thumbnail((TW - 6, TH - 24))
            x = 160 + i * TW; sheet.paste(im, (x, r * TH + 2))
            g.text((x, r * TH + TH - 20), f"{i + 1} {cl['w']}x{cl['h']} {cl.get('dur', '')} {cl['query']}", fill=(200, 200, 200))
    out = os.path.join(d, "candidates.jpg" if mode == "candidates" else "photo_candidates.jpg")
else:
    fs = sorted(glob.glob(os.path.join(d, "t*.png"))); W, H, cols = 216, 384, 7
    sheet = Image.new("RGB", (W * cols, (H + 22) * ((len(fs) + cols - 1) // cols)), (30, 30, 30)); g = ImageDraw.Draw(sheet)
    for i, f in enumerate(fs):
        x, y = (i % cols) * W, (i // cols) * (H + 22)
        sheet.paste(Image.open(f).convert("RGB").resize((W, H)), (x, y)); g.text((x + 4, y + H + 4), os.path.basename(f)[1:-4], fill=(230, 230, 230))
    out = os.path.join(d, "sheet.jpg")
sheet.save(out, quality=88); print(out)
