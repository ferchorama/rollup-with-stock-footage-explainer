#!/usr/bin/env bash
# A non-repeating ambient bed for one film: five Earshot pad chords (seeded, so every film can get its own
# progression) crossfaded over a quiet dark drone, band-limited, loudness-normalised to about -26 dB mean.
# The reference reel's bed sits about 11 dB under the voice; in kit.tsx bedVolume 0.7 gives about 12 dB.
# usage: make_bed.sh "<film>/4 assets/bed" [seed base, default 1]   -> bed.wav (~80 s), copy to remotion/public/sfx/bed.wav
set -euo pipefail
D="$1"; B="${2:-1}"
# Earshot: $EARSHOT, else the same lookup as earshot_sfx.py (EARSHOT_BIN, .rollup-local.json, PATH, the setup venv)
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
E="${EARSHOT:-$(command -v earshot || python -c 'import sys; sys.path.insert(0, sys.argv[1]); import earshot_sfx; print(earshot_sfx.earshot_bin())' "$HERE")}"
export EARSHOT_OFFLINE=1 HF_HUB_DISABLE_TELEMETRY=1 PYTHONUTF8=1   # offline, no telemetry
mkdir -p "$D"; cd "$D"
i=0
for s in pad/warm pad/warm pad/glass pad/strings drone/dark pad/warm; do
  "$E" make --sound "$s" --seed $((B + i)) --dur 18 -o "chord_$i.wav" >/dev/null   # --pitch is Hz, not semitones: leave it out
  i=$((i + 1))
done
ffmpeg -v error -y -i chord_0.wav -i chord_1.wav -i chord_2.wav -i chord_3.wav -i chord_4.wav -i chord_5.wav -filter_complex \
 "[0][1]acrossfade=d=5:c1=tri:c2=tri[a];[a][2]acrossfade=d=5:c1=tri:c2=tri[b];[b][3]acrossfade=d=5:c1=tri:c2=tri[c];[c][5]acrossfade=d=5:c1=tri:c2=tri[c2];[4]volume=0.35,aloop=loop=4:size=2e6[dr];[c2][dr]amix=inputs=2:duration=first:normalize=0,lowpass=f=5500,highpass=f=60,afade=t=in:d=1.5,aresample=48000,loudnorm=I=-24:TP=-6:LRA=7[o]" \
 -map "[o]" -ac 2 bed.wav
echo "bed.wav $(ffprobe -v error -show_entries format=duration -of csv=p=0 bed.wav) s (must exceed the film's TOTAL)"
