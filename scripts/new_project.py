"""Create a Style A film project in the date-folder layout and copy the Remotion template into it.

usage: python -I new_project.py "<Title>" <voice.mp3|wav> [--root <vertical root>] [--date 2026-12-09]
                                [--modules <path to an existing node_modules to junction instead of npm install>]
Creates <root>/<date>/<Title>/{1 script and facts, 2 voice, 3 style research, 4 assets/{stock,img,docs,bed}, 5 build, 6 checks}
and 5 build/remotion (the template), puts the voice at 2 voice/vo.<ext> and public/vo.mp3, and writes a
1 script and facts/variation.json stub (accent, recurring object, hook device; see references/variation.md).
"""
import argparse, datetime, json, os, shutil, subprocess

SKILL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ap = argparse.ArgumentParser(); ap.add_argument("title"); ap.add_argument("voice")
ap.add_argument("--root", default=None, help="else $ROLLUP_VERTICAL_ROOT, else \"vertical_root\" in <skill>/.rollup-local.json or ~/.rollup-local.json"); ap.add_argument("--date", default=datetime.date.today().isoformat())
ap.add_argument("--modules", help="existing node_modules to link (Windows junction) instead of npm install")
a = ap.parse_args()


def _cfg(path):
    try:
        return json.load(open(path, encoding="utf-8")).get("vertical_root")
    except (FileNotFoundError, ValueError):
        return None


a.root = (a.root or os.environ.get("ROLLUP_VERTICAL_ROOT") or _cfg(os.path.join(SKILL, ".rollup-local.json"))
          or _cfg(os.path.join(os.path.expanduser("~"), ".rollup-local.json")))
if not a.root:
    raise SystemExit("no vertical root: pass --root, set ROLLUP_VERTICAL_ROOT, or put \"vertical_root\" in ~/.rollup-local.json")

film = os.path.join(a.root, a.date, a.title)
for d in ["1 script and facts", "2 voice", "3 style research", "4 assets/stock", "4 assets/img", "4 assets/docs", "4 assets/bed", "5 build", "6 checks"]:
    os.makedirs(os.path.join(film, d), exist_ok=True)
rem = os.path.join(film, "5 build", "remotion")
if os.path.exists(rem):
    raise SystemExit(f"{rem} already exists; not overwriting (versions are never replaced)")
shutil.copytree(os.path.join(SKILL, "template", "remotion"), rem, ignore=shutil.ignore_patterns("node_modules"))
ext = os.path.splitext(a.voice)[1].lower()
shutil.copy(a.voice, os.path.join(film, "2 voice", "vo" + ext))
dst = os.path.join(rem, "public", "vo.mp3")
if ext == ".mp3": shutil.copy(a.voice, dst)
else: subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", a.voice, "-c:a", "libmp3lame", "-q:a", "2", dst], check=True)
if a.modules:
    link, target = os.path.normpath(os.path.join(rem, "node_modules")), os.path.normpath(a.modules)
    if os.name == "nt":  # a junction needs no admin rights
        subprocess.run(["cmd", "/c", "mklink", "/J", link, target], check=True)
    else:
        os.symlink(target, link, target_is_directory=True)
stub = os.path.join(film, "1 script and facts", "variation.json")
if not os.path.exists(stub):
    json.dump({"title": a.title, "accent": "", "object": "", "hook": "", "stock_ids": []}, open(stub, "w", encoding="utf-8"), indent=2)
print(film)
print("next: script.txt + spoken.json in 2 voice -> scripts/words.py -> scripts/words_to_ts.py; shots.json -> stock_fetch.py")
if not a.modules: print(f"then: cd \"{rem}\" && npm install   (or re-run with --modules <existing node_modules>)")
