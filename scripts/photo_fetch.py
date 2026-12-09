"""Background photos for non-stock beats (one real photo of what is being said behind every dark/black beat).

usage: python -I photo_fetch.py photos.json "<film>/4 assets/img" [--redo id1,id2]
photos.json: {"photos": [{"id": "p03-hiring", "topic": "hiring", "queries": ["now hiring sign", "job interview office"]}]}
  topic = the spoken words the photo depicts (must be said in that beat).
Pixabay image API (key: env PIXABAY_API_KEY), honest UA, AI-generated tags dropped, photos only, every query term
must be in the tags, vertical preferred on ties, 3 candidates per beat, never the same image twice in a film.
Writes <id>_<n>_px<pixabay id>.jpg (largeImageURL, 1280 px) + photo_credits.json. Look at
`contact_sheet.py photos` before choosing; the picks go in photos.json as "pick": "<file>".
"""
import json, os, sys, time, urllib.parse, urllib.request

KEY = os.environ.get("PIXABAY_API_KEY")
if not KEY and os.name == "nt":
    import winreg
    with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment") as k: KEY = winreg.QueryValueEx(k, "PIXABAY_API_KEY")[0]
UA = {"User-Agent": "TheRollup-stock-fetch/1.0"}
STOP = {"a", "an", "the", "of", "on", "in", "at", "with", "and", "close", "up"}
AI_TAGS = ("ai generated", "ai-generated", "generative", "midjourney", "ai art")


def shelve(out_dir, entries):
    """Move rejected files into <out>/_rejected/ so a later glob on "<id>_<n>_" never picks them
    (2026-12-09, Who Blinked: a redo left the dog/smoker photos and an old hook clip next to the new picks)."""
    os.makedirs(os.path.join(out_dir, "_rejected"), exist_ok=True)
    for e in entries:
        for ext in (".mp4", ".jpg"):
            f = os.path.join(out_dir, os.path.splitext(e["file"])[0] + ext)
            if os.path.exists(f): os.replace(f, os.path.join(out_dir, "_rejected", os.path.basename(f)))


def search(q):
    url = "https://pixabay.com/api/?" + urllib.parse.urlencode({"key": KEY, "q": q, "image_type": "photo", "per_page": 60, "safesearch": "true"})
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return json.load(r)["hits"]


def main(cfg_path, out):
    cfg = json.load(open(cfg_path, encoding="utf-8"))
    redo = set(sys.argv[sys.argv.index("--redo") + 1].split(",")) if "--redo" in sys.argv else set()
    os.makedirs(out, exist_ok=True)
    cpath = os.path.join(out, "photo_credits.json")
    cred = json.load(open(cpath, encoding="utf-8")) if os.path.exists(cpath) else {}
    used = {c["pid"] for k, v in cred.items() if k != "_rejected" and k not in redo for c in v}
    for p in cfg["photos"]:
        if p["id"] in cred and p["id"] not in redo: continue
        if p["id"] in redo:
            gone = cred.pop(p["id"], []); shelve(out, gone); cred.setdefault("_rejected", []).extend(gone)
        rejected = {c["pid"] for c in cred.get("_rejected", [])}
        picks = []
        for qi, q in enumerate(p["queries"]):
            terms = [t for t in q.lower().split() if t not in STOP]
            hits = search(q); time.sleep(0.4)
            ok = []
            for rank, h in enumerate(hits):
                tags = h["tags"].lower()
                if any(a in tags for a in AI_TAGS) or h["id"] in used or h["id"] in rejected: continue
                if not all(t in tags for t in terms): continue
                ok.append((rank - (3 if h["imageHeight"] > h["imageWidth"] else 0), h))
            for _, h in sorted(ok, key=lambda x: x[0]):
                if len(picks) == 3: break
                picks.append((q, h)); used.add(h["id"])
            if len(picks) == 3: break
        cred[p["id"]] = []
        for n, (q, h) in enumerate(picks, 1):
            f = f"{p['id']}_{n}_px{h['id']}.jpg"
            with urllib.request.urlopen(urllib.request.Request(h["largeImageURL"], headers=UA), timeout=60) as r:
                open(os.path.join(out, f), "wb").write(r.read())
            cred[p["id"]].append({"file": f, "pid": h["id"], "page": h["pageURL"], "creator": h["user"], "query": q,
                                  "w": h["imageWidth"], "h": h["imageHeight"], "licence": "Pixabay Content License"})
        print(p["id"], len(picks), "candidates")
    json.dump(cred, open(cpath, "w", encoding="utf-8"), indent=1)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
