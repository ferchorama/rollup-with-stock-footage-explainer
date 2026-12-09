"""Settle an ambiguous stretch of a VO by acoustics, not by guessing (added 2026-12-09, Who Blinked).

Whisper wrote "Down 6%. 1,000 in November"; candidate wordings were scored against the audio with the MMS
acoustic model (CTC loss, lower = better fit): "down six thousand in november" 12.3 vs "sixty thousand" 22.0,
"sixty one thousand" 44.8. The winner then matched FRED (payrolls -6K). Write numbers as words.

usage: python -I ctc_pick.py <voice.mp3> <start_s> <end_s> "candidate one" "candidate two" ...
Cut the window tight around the doubtful words (±0.3 s); every candidate must cover the same words.
A margin under ~5 between the top two is not a decision: check a data source or ask the user.
"""
import subprocess, sys
import numpy as np, torch, torchaudio

audio, a, b, cands = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4:]
bundle = torchaudio.pipelines.MMS_FA
model, tok = bundle.get_model(with_star=False), bundle.get_tokenizer()
raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(a), "-t", str(b - a), "-i", audio, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout
wav = torch.from_numpy(np.frombuffer(raw, dtype=np.float32).copy()).unsqueeze(0)
with torch.inference_mode():
    lp = model(wav)[0].log_softmax(-1)
scores = []
for c in cands:
    words = [w for w in "".join(ch if ch.isalpha() or ch in " '" else " " for ch in c.lower()).replace("'", "").split()]
    t = torch.tensor([i for w in tok(words) for i in w])
    loss = torch.nn.functional.ctc_loss(lp[0], t, torch.tensor([lp.shape[1]]), torch.tensor([len(t)]), blank=0, reduction="sum").item()
    scores.append((loss, c))
for loss, c in sorted(scores):
    print(f"{loss:8.2f}  {c}")
