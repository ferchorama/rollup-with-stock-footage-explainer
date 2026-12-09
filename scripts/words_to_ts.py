"""words.json (from words.py) -> remotion/src/words.ts
usage: python -I words_to_ts.py <words.json> <remotion/src/words.ts>"""
import json, sys
d = json.load(open(sys.argv[1], encoding="utf-8"))
words = [{"w": w["w"], "s": w["s"], "e": w["e"], "para": w["para"]} for w in d["words"]]
open(sys.argv[2], "w", encoding="utf-8").write(
    "export const WORDS: {w: string; s: number; e: number; para: number}[] = " + json.dumps(words, ensure_ascii=False)
    + ";\nexport const SPEECH_END = " + str(d["speech_end"]) + ";\n")
print(f"{len(words)} words, speech ends {d['speech_end']} s -> {sys.argv[2]}")
