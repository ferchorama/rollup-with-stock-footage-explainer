"""Pixabay stock fetcher for Style A shorts: one literal clip per beat.

usage: python -I stock_fetch.py shots.json "<film>/4 assets/stock"
shots.json: [{"id": "b02-court", "need": 3.8, "queries": ["courthouse exterior", "court building columns"]}, ...]

For each shot: search Pixabay (API key from env PIXABAY_API_KEY), drop clips tagged as AI-generated,
drop clips shorter than need + 1 s, prefer native vertical, then the largest file, never reuse a clip id
across shots, download the top 3 candidates, grab a mid-frame JPG of each, and log everything to
credits.json (id, page URL, creator, tags, licence) for the post description. Pixabay content licence:
free for commercial use, no attribution required (credit is given anyway in the description).
Polite use: a handful of searches per film, results not stored beyond the project.
"""
import json, os, subprocess, sys, time, urllib.parse, urllib.request

KEY = os.environ.get("PIXABAY_API_KEY")
if not KEY:
    import winreg  # set at User scope after this shell started
    with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment") as k: KEY = winreg.QueryValueEx(k, "PIXABAY_API_KEY")[0]
UA = {"User-Agent": "TheRollup-stock-fetch/1.0"}  # honest client name; Pixabay rejects urllib's default agent
STOP = {"a", "an", "the", "of", "on", "in", "at", "with", "and", "close", "up"}
AI_TAGS = ("ai generated", "ai-generated", "generative", "midjourney", "ai art")

def search(q):
    url = "https://pixabay.com/api/videos/?" + urllib.parse.urlencode({"key": KEY, "q": q, "per_page": 50, "safesearch": "true", "order": "popular"})
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r: return json.load(r)["hits"]

def best_file(h):
    fs = [v for v in h["videos"].values() if v.get("url") and v.get("width")]
    return max(fs, key=lambda v: v["width"] * v["height"]) if fs else None

def shelve(out_dir, entries):
    """Move rejected files into <out>/_rejected/ so a later glob on "<id>_<n>_" never picks them
    (2026-12-09, Who Blinked: a redo left the dog/smoker photos and an old hook clip next to the new picks)."""
    os.makedirs(os.path.join(out_dir, "_rejected"), exist_ok=True)
    for e in entries:
        for ext in (".mp4", ".jpg"):
            f = os.path.join(out_dir, os.path.splitext(e["file"])[0] + ext)
            if os.path.exists(f): os.replace(f, os.path.join(out_dir, "_rejected", os.path.basename(f)))


def download(url, path, tries=3):
    """4K clips can stall past a short read timeout (2026-12-09): stream to .part, retry, rename only when complete."""
    for k in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=300) as r, open(path + ".part", "wb") as o:
                while chunk := r.read(1 << 20): o.write(chunk)
            os.replace(path + ".part", path); return
        except (TimeoutError, OSError) as e:
            print(f"  download retry {k + 1}/{tries}: {e}"); time.sleep(3)
    raise SystemExit(f"download failed: {url}")


def main(shots_path, out_dir):
    shots = json.load(open(shots_path, encoding="utf-8"))
    if isinstance(shots, dict): shots = shots["shots"]  # both the documented {"shots": [...]} and a bare list
    os.makedirs(out_dir, exist_ok=True)
    cred_path = os.path.join(out_dir, "credits.json")
    credits = json.load(open(cred_path, encoding="utf-8")) if os.path.exists(cred_path) else {}
    used = {c["pixabay_id"] for k, v in credits.items() if k != "_rejected" for c in v}
    # never offer a clip an earlier Style A film used (2026-12-09: Who Blinked was offered px175 + px130584 from The Challenger)
    reg = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "registry", "films.json")
    if os.path.exists(reg):
        used |= {i for f in json.load(open(reg, encoding="utf-8")) for i in f.get("stock_ids", [])}
    for s in shots:
        if s["id"] in credits and s["id"] not in REDO: print(f"{s['id']}: already fetched"); continue
        if s["id"] in credits:
            shelve(out_dir, credits[s["id"]]); credits.setdefault("_rejected", {}).setdefault(s["id"], []).extend(credits.pop(s["id"]))  # append: a 2nd redo must not erase the 1st
        cands = []
        for q in s["queries"]:
            terms = [t for t in q.lower().split() if t not in STOP]
            for rank, h in enumerate(search(q)):
                tags = h["tags"].lower()
                if any(a in tags for a in AI_TAGS) or h["id"] in used or h["duration"] < s["need"] + 1: continue
                if not all(t in tags for t in terms): continue          # relevance first: every query term must be a tag
                f = best_file(h)
                if not f or min(f["width"], f["height"]) < 1080: continue
                vertical = f["height"] > f["width"]
                # earlier query = more literal; within a query keep Pixabay's order; vertical only breaks near-ties
                cands.append(((s["queries"].index(q), rank - (3 if vertical else 0)), vertical, h, f, q))
            time.sleep(0.4)
        seen, picked = set(), []
        for c in sorted(cands, key=lambda c: c[0]):
            if c[2]["id"] in seen: continue
            seen.add(c[2]["id"]); picked.append(c)
            if len(picked) == 3: break
        credits[s["id"]] = []
        for i, (_, vert, h, f, q) in enumerate(picked):
            base = os.path.join(out_dir, f"{s['id']}_{i + 1}_px{h['id']}")
            download(f["url"], base + ".mp4")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(h["duration"] / 2), "-i", base + ".mp4", "-frames:v", "1", "-vf", "scale=-2:480", base + ".jpg"])
            credits[s["id"]].append({"file": os.path.basename(base) + ".mp4", "pixabay_id": h["id"], "page": h["pageURL"], "creator": h["user"],
                                     "query": q, "tags": h["tags"], "w": f["width"], "h": f["height"], "dur": h["duration"], "vertical": vert,
                                     "licence": "Pixabay Content License"})
            used.add(h["id"])
        print(f"{s['id']}: {len(picked)} clips ({sum(c[1] for c in picked)} vertical) from {len(cands)} candidates")
        json.dump(credits, open(cred_path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

REDO = {x for a in sys.argv[sys.argv.index("--redo") + 1:] for x in a.split(",") if x} if "--redo" in sys.argv else set()  # comma or space separated

if __name__ == "__main__":
    main(*sys.argv[1:3])
