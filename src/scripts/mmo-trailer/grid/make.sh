#!/bin/bash
# Makes the grid shots from committed files. Recorded layers are kept and used
# again; give --record to fly the rooms afresh (after a change to path.js).
#
#   grid/make.sh grid            28.2-35.4 s, into tmp/mmo-trailer/shots/grid
#   grid/make.sh card            84.0-90.0 s, into tmp/mmo-trailer/shots/card
#   grid/make.sh top             all nine squares from straight above: mt3/top.png
#   grid/make.sh grid --record
set -euo pipefail
cd "$(dirname "$0")/../../../.."
shot=${1:?grid, card or top}; again=${2:-}
code=src/scripts/mmo-trailer; tmp=tmp/mmo-trailer/mt3; layers=$tmp/layers; session=${MT3_SESSION:-mt3-hub}
mkdir -p "$tmp"

node $code/grid/record.mjs top all
case $shot in grid|card|top) ;; *) echo "grid, card or top"; exit 1 ;; esac
if [ "$shot" = top ]; then
  node $code/hub/render.mjs grid-top --frames 0 --size 3840x2160 --png --out "$tmp/above" --session $session
  mv "$tmp/above/00000.png" "$tmp/top.png"; rmdir "$tmp/above"; exit
fi
node $code/grid/camera.mjs "$shot" "$tmp/$shot.json"
if [ "$again" = --record ]; then node $code/grid/record.mjs "$tmp/$shot.json" all --again; else node $code/grid/record.mjs "$tmp/$shot.json" all; fi
# the elder's table is seen by the same lens, so a new path needs new pictures of it too
if [ "$shot" = grid ] && { [ "$again" = --record ] || ! cmp -s "$tmp/grid.json" "$layers/grid/table.json"; }; then
  node $code/hub/render.mjs grid-table --frames 125-205 --out "$layers/grid/table" --session $session
  cp "$tmp/grid.json" "$layers/grid/table.json"
fi
node $code/hub/render.mjs "$shot" --out "tmp/mmo-trailer/shots/$shot" --session $session
ffmpeg -v error -y -framerate 30 -i "tmp/mmo-trailer/shots/$shot/%05d.jpg" -c:v libx264 -crf 14 -preset slow -pix_fmt yuv420p -movflags +faststart "$tmp/$shot.mp4"
echo "$tmp/$shot.mp4"
