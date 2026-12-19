#!/usr/bin/env bash
# The elder's lines, from words to picked takes: voice.sh [design] [takes] [pick]   (default: takes pick)
# Runs VoxCPM2 on this Mac through ~/projects/localai (its memory gate and model lock). Seeds are fixed, so the
# same words give the same takes. Output: tmp/mmo-trailer/mt4/voice/{a,b}/line-N.wav, which cut.mjs reads.
set -euo pipefail
HERE=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
OUT=$(cd "$HERE/../../../../.." && pwd)/tmp/mmo-trailer/mt4/voice
PY="$HOME/ml/speech/drama-3/.venv/bin/python"
SAY=("$HOME/projects/localai/bin/speech/run.sh" --model "$HOME/projects/weights/store/voxcpm2-mlx")
mkdir -p "$OUT"
STEPS=" ${*:-takes pick} "
if [[ $STEPS == *" design "* ]]; then
  "${SAY[@]}" --jobs "$HERE/design.json" --out "$OUT/design" --takes 5 | grep -c "'file'"
  "$PY" "$HERE/voice.py" measure "$OUT/design"
fi
for who in a b; do
  if [[ $STEPS == *" takes "* ]]; then
    "$PY" "$HERE/voice.py" jobs "$who" "$OUT/jobs-$who.json"
    "${SAY[@]}" --jobs "$OUT/jobs-$who.json" --out "$OUT/takes-$who" --takes 6 --seed 11 | tail -2
  fi
  if [[ $STEPS == *" pick "* ]]; then
    "$PY" "$HERE/voice.py" pick "$who" "$OUT/takes-$who" "$OUT/$who"
  fi
done
