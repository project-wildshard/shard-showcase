#!/usr/bin/env bash
set -euo pipefail
source=$(cd -- "$(dirname -- "$0")" && pwd)
root=$(cd -- "$source/../../.." && pwd)
body="$root/art/actors/forge-walker"
preset=${WALKER_PRESET:-work-armor}
case "$preset" in
  work-armor) opts=() ;;
  floodline|kiln-surveyor|tidemark-salvager|estuary-courier) opts=("$preset") ;;
  *) printf 'Unknown Walker preset: %s\n' "$preset" >&2; exit 1 ;;
esac
tmp=$(mktemp -d "${TMPDIR:-/tmp}/forge-walker-work.XXXXXX")
trap 'rm -rf -- "$tmp"' EXIT
bpy=${BLENDER_BIN:-blender}
"$bpy" -b "$body/walker.blend" --python-exit-code 1 --python "$source/refit_work_armor.py" -- "$tmp/walker-$preset.blend" "${opts[@]}"
"$bpy" -b "$tmp/walker-$preset.blend" --python-exit-code 1 --python "$source/export_work_armor.py" -- "$body/walker-$preset.glb"
if (($#));then
  test ! -e "$1" || { printf 'Refusing to replace %s\n' "$1" >&2;exit 1; }
  cp -- "$tmp/walker-$preset.blend" "$1"
fi
