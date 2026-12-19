#!/bin/bash
# Remakes everything the people are read from, about 15 minutes, nearly all of it cloth:
#   bash src/scripts/mmo-trailer/hub/modules/people/make/make.sh [villagers|elder|cloth]
# Needs python3 with numpy and Pillow, MPFB's data in Blender's user folder, and Blender 5.2.
# Change how the elder moves (score.js) and the cloth must be made again.
set -euo pipefail
cd "$(dirname "$0")"
blender=${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}
part=${1:-all}
if [[ $part == all || $part == villagers ]]; then python3 villagers.py; fi
if [[ $part == all || $part == elder ]]; then python3 elder.py; fi
if [[ $part == all || $part == cloth ]]; then
  scratch=$(mktemp -d); trap 'rm -r "$scratch"' EXIT
  node moves.mjs "$scratch/moves.json"
  "$blender" -b --factory-startup -P cloth.py -- "$scratch/moves.json" "$scratch/cloth.npz"
  python3 press.py "$scratch/cloth.npz" ../elder-cloth.bin
fi
