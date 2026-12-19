#!/usr/bin/env bash
# The whole test, from committed files: every room's take six times on one seed,
# the first with all layers, once more without its hero, the fly-over still, then the numbers
# (compare.py) and the contact sheet (sheet.py). About 30 minutes, one browser.
#   src/scripts/mmo-trailer/layers/check.sh [zone ...]
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
out="$(cd "$here/../../../.." && pwd)/tmp/mmo-trailer/mt1"
node "$here/build-rooms.mjs"
for zone in ${*:-pine-hollow cratefall signal-dunes brasscap sky-reach driftwood nalati mossgate}; do
  secs=1
  case $zone in
    pine-hollow) take=sprint secs=6 ;; cratefall) take=zip ;; signal-dunes) take=slide ;; brasscap) take=gallop ;;
    sky-reach) take=dive ;; driftwood) take=manta ;; nalati) take=herd ;; mossgate) take=boar ;;
  esac
  node "$here/record.mjs" "$zone" "$take" --secs $secs --runs 6
  node "$here/record.mjs" "$zone" "$take" --secs 1 --layers bare
  node "$here/record.mjs" "$zone" fly --secs 0.1 --layers played,mask
  python3 "$here/compare.py" "$out/$zone/$take"
done
python3 "$here/sheet.py"
