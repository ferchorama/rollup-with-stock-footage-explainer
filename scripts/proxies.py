"""Cut the chosen stock clips into 1080x1920 30 fps shots (centre crop of landscape, optional x shift) and build
an optional flash montage (NOT for the hook: user 2026-12-08 wants one clip). Everything is driven by cuts.json, so a film's picks are recorded and repeatable.

usage: python -I proxies.py cuts.json "<film>/4 assets/stock" "<film>/5 build/remotion/public/stock"
cuts.json:
{
  "shots":   [{"name": "court", "file": "b02-court_2_px72883.mp4", "start": 6, "len": 4.2, "x": 0}],
  "montage": {"frames": 5, "flashes": [["b00-montage_3_px349087.mp4", 1.0], ["b05-parts_3_px336224.mp4", 1.9]]}
}
x: -1..1 shifts the crop window across the spare width (0 = centre). len: the scene length + ~0.3 s.
montage: each flash is <frames> frames (5 = 12 fps feel, as in the reference) taken at the given second.
"""
import json, os, subprocess, sys, tempfile

cfg, src, out = sys.argv[1:4]
c = json.load(open(cfg, encoding="utf-8"))
os.makedirs(out, exist_ok=True)
VF = "crop='min(iw,ih*9/16)':ih:'(iw-min(iw,ih*9/16))/2*(1+{x})':0,scale=1080:1920:flags=lanczos,setsar=1,fps=30,format=yuv420p"

for s in c.get("shots", []):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(s["start"]), "-t", str(s["len"]), "-i", os.path.join(src, s["file"]), "-an",
                    "-vf", VF.format(x=s.get("x", 0)), "-c:v", "libx264", "-crf", "16", "-preset", "fast", os.path.join(out, s["name"] + ".mp4")], check=True)
    print("shot", s["name"])

m = c.get("montage")
if m:
    tmp = tempfile.mkdtemp()
    parts = []
    for i, (f, t) in enumerate(m["flashes"]):
        p = os.path.join(tmp, f"m{i:03d}.mp4")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", os.path.join(src, f), "-frames:v", str(m.get("frames", 5)), "-an",
                        "-vf", VF.format(x=0), "-c:v", "libx264", "-crf", "16", p], check=True)
        parts.append(p)
    lst = os.path.join(tmp, "list.txt")
    open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", os.path.join(out, "montage.mp4")], check=True)
    print("montage", len(parts), "flashes")
