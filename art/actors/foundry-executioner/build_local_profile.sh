#!/usr/bin/env bash
# Rebuild the local Executioner from the editable source and small fit scripts.
set -euo pipefail
source_dir=$(cd -- "$(dirname -- "$0")" && pwd)
repo=$(cd -- "$source_dir/../../.." && pwd)
views="$repo/demos/executioner-look"
blender_bin=${BLENDER_BIN:-blender}
compare=0
dest=''
while (($#)); do
    case "$1" in
        --comparisons) compare=1; shift ;;
        --save-sources)
            if (($# < 2)); then printf '%s\n' 'Missing folder after --save-sources.' >&2; exit 2; fi
            dest=$2; shift 2 ;;
        *)
            printf '%s\n' 'Usage: build_local_profile.sh [--comparisons] [--save-sources TEMP_FOLDER]' >&2
            exit 2 ;;
    esac
done
work=$(mktemp -d "${TMPDIR:-/tmp}/executioner-profile.XXXXXX")
trap 'rm -rf -- "$work"' EXIT
run()   { "$blender_bin" -b "$1" --python-exit-code 1 --python "$source_dir/$2" -- "$3"; }
glb()   { run "$work/$1.blend" export_motion_study.py "$views/$2.glb"; }
maybe() { if ((compare)); then glb "$1" "$2"; fi; }
run "$source_dir/executioner-draped-mantle-study.blend" lead_step_turns.py "$work/lead-turn.blend"
maybe lead-turn lead-turn-study
run "$work/lead-turn.blend" tailor_undersuit.py "$work/undersuit.blend"
run "$work/undersuit.blend" fit_chest_harness.py "$work/tailored.blend"
maybe tailored quilt-study
run "$work/tailored.blend" author_closed_guard.py "$work/closed-guard.blend"
maybe closed-guard closed-guard-study
run "$work/closed-guard.blend" shape_seamed_hood.py "$work/seamed-hood.blend"
maybe seamed-hood hoodfold-study
run "$work/seamed-hood.blend" fit_forged_tassets.py "$work/forged-hip.blend"
run "$work/forged-hip.blend" author_guarded_stalk.py "$work/forged-stalk.blend"
maybe forged-stalk forged-hip-study
run "$work/forged-stalk.blend" fit_settled_apron.py "$work/settled-apron.blend"
glb settled-apron settled-apron-study
run "$work/settled-apron.blend" author_pauldron_wear.py "$work/authored-rim.blend"
glb authored-rim authored-rim-study
run "$work/authored-rim.blend" fire_visor_finish.py "$work/fired-visor.blend"
glb fired-visor enamel-study
run "$work/fired-visor.blend" build_full_mail.py "$work/full-mail.blend"
glb full-mail full-mail-study
if [[ -n $dest ]]; then
    mkdir -p -- "$dest"
    # Never replace an existing editable scene at the requested destination.
    for f in "$work"/*.blend; do
        if [[ -e "$dest/${f##*/}" ]]; then printf 'Existing source: %s\n' "$dest/${f##*/}" >&2; exit 1; fi
    done
    cp -- "$work"/*.blend "$dest/"
fi
