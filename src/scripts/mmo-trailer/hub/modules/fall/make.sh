#!/usr/bin/env bash
# The fall, from nothing: fly the eight rooms with the fall's lenses, photograph
# the land from them, then render the shot over it, and the two
# before it: the same land shows through the hole, and they share the puddle. Needs the grid's own view from
# above (grid/make.sh top). A room whose lens has not changed is not flown again.
set -euo pipefail
cd "$(dirname "$0")/../../../../../.."
code=src/scripts/mmo-trailer tmp=tmp/mmo-trailer/mt8 session=${SESSION:-mt8}
node $code/hub/modules/fall/camera.mjs $tmp/lens
for lens in "$tmp"/lens/*.json; do node $code/grid/record.mjs "$lens" "$(basename "$lens" .json)" --out $tmp/layers/fall --session "$session"; done
# the land as the puddle shows it, for the first second; from then on the land with roads, as the shot `grid` has it
node $code/hub/render.mjs fall-land --frames 0-24 --size 2560x1440 --out $tmp/land --session "$session"
node $code/hub/render.mjs fall-roads --frames 1-143 --size 2560x1440 --out $tmp/roads --session "$session"
node $code/hub/render.mjs fall --out tmp/mmo-trailer/shots/fall --session "$session"
node $code/hub/render.mjs puddle --out tmp/mmo-trailer/shots/puddle --session "$session"
node $code/hub/render.mjs earth --out tmp/mmo-trailer/shots/earth --session "$session"
