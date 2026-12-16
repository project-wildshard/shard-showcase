#!/usr/bin/env bash
set -euo pipefail
here=$(cd -- "$(dirname -- "$0")" && pwd)
tmp=$(mktemp -d "${TMPDIR:-/tmp}/executioner-rooms.XXXXXX")
trap 'rm -rf -- "$tmp"' EXIT
blender=${BLENDER_BIN:-blender}
threads=${BLENDER_THREADS:-4}
run(){ "$blender" -b -t "$threads" --python-exit-code 1 --python "$@"; }
if ((!$#)); then set -- panel sculpt pattern visual-hull runtime; fi
for id in "$@"; do
    case "$id" in
        panel) run "$here/panel/build.py" -- --out "$here/panel" ;;
        sculpt) run "$here/sculpt/build.py" -- --out "$here/sculpt/attempt.glb" ;;
        pattern) run "$here/pattern/build.py" ;;
        featured) run "$here/featured/build.py" -- "$here/featured/attempt.glb" ;;
        visual-hull) run "$here/visual-hull/build.py" -- "$here/visual-hull/attempt.glb" ;;
        runtime)
            node "$here/runtime/geometry.mjs" "$tmp/geometry.json"
            run "$here/runtime/bridge.py" -- "$tmp/geometry.json" "$here/runtime/attempt.glb" ;;
        *) printf 'Unknown cleanroom: %s\n' "$id" >&2; exit 2 ;;
    esac
done

