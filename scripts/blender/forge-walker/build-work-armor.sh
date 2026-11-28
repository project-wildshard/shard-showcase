#!/usr/bin/env bash
set -euo pipefail
source=$(cd -- "$(dirname -- "$0")" && pwd)
root=$(cd -- "$source/../../.." && pwd)
body="$root/art/actors/forge-walker"
tmp=$(mktemp -d "${TMPDIR:-/tmp}/forge-walker-work.XXXXXX")
trap 'rm -rf -- "$tmp"' EXIT
bpy=${BLENDER_BIN:-blender}
"$bpy" -b "$body/walker.blend" --python-exit-code 1 --python "$source/refit_work_armor.py" -- "$tmp/walker-work-armor.blend"
"$bpy" -b "$tmp/walker-work-armor.blend" --python-exit-code 1 --python "$source/export_work_armor.py" -- "$body/walker-work-armor.glb"
if (($#));then
  test ! -e "$1" || { printf 'Refusing to replace %s\n' "$1" >&2;exit 1; }
  cp -- "$tmp/walker-work-armor.blend" "$1"
fi
