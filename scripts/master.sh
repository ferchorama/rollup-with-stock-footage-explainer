#!/usr/bin/env bash
# Two-pass loudnorm to -14 LUFS / -1.5 dBTP with the VIDEO STREAM COPIED (Remotion's H.264 is already delivery
# quality; re-encoding would only lose detail), then QC. Refuses to overwrite: every version is a new file.
# usage: master.sh <raw render.mp4> "<final.mp4>" ["<reference.mp4>" "<checks dir>"]
set -euo pipefail
IN="$1"; OUT="$2"; REF="${3:-}"; CK="${4:-$(dirname "$OUT")}"
[ -e "$OUT" ] && { echo "exists, not overwriting: $OUT (make a new version)"; exit 1; }
m=$(ffmpeg -hide_banner -i "$IN" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$m" | grep "\"$1\"" | sed -E 's/.*: "?([^"]*)"?,?/\1/'; }
ffmpeg -hide_banner -v error -y -i "$IN" -c:v copy \
  -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true" \
  -c:a aac -b:a 256k -ar 48000 -movflags +faststart "$OUT"
bash "$(dirname "$0")/qc.sh" "$OUT" "$REF" "$CK"
