#!/bin/bash
# Makes the 25 s flight over the whole world from committed files: records each
# real game along the path (kept, and flown again only when the path or a
# room's light has changed), draws the picture, plays the sound, cuts the video.
#
#   flyover/make.sh            tmp/mmo-trailer/flyover/wildshard-flyover.mp4, and -master.mov beside it
#   flyover/make.sh draft      960x540, quick, into draft.mp4
#
# Needs the built games in tmp/mmo-trailer/rooms, the top views (grid/make.sh
# top) and the games' effects (tmp/mmo-trailer/mt15/work/kit, cut/sound.mjs).
set -euo pipefail
cd "$(dirname "$0")/../../../.."
code=src/scripts/mmo-trailer; tmp=tmp/mmo-trailer/flyover; kit=tmp/mmo-trailer/mt15/work/kit
py=${FLYOVER_PYTHON:-$HOME/ml/speech/drama-3/.venv/bin/python}; size=1920x1080; name=final; samples=32
if [ "${1:-}" = draft ]; then size=960x540; name=draft; samples=8; fi
mkdir -p "$tmp"
node $code/flyover/camera.mjs "$tmp/camera.json"
node $code/flyover/record.mjs fly all
"$py" -B $code/flyover/sound.py "$tmp/camera.json" "$kit" "$tmp/sound.wav"
# in pieces: a browser that has drawn for long grows slow
for part in 0-149 150-299 300-449 450-599 600-749; do
  node $code/hub/render.mjs flyover --frames $part --size $size --samples $samples --out "$tmp/$name" --session flyover-hub --quiet
done
$code/flyover/encode.sh "$name"
