# Foundry Executioner: cut the hood as canvas

The back was a smooth upright dome from the gameplay side. This version
pulls the crown back into a shallow seam, gives the mid-panel broad cloth
folds, and changes the opening to a weathered binding rather than another
metal piece. These are edits to the existing weighted cloth and point
colors. No new textures, bones, clips, or UV dependency.

The first shape depressed the crown far enough for the inner helmet to
show through. The checked shape removes that depression; the visible
metal patch is gone in the matched profile capture. The existing inner
helmet and lower garment overlaps are not zero; this is not an
interpenetration-free character.

## Reproduce

Use [the exact local build steps](2026-11-28-executioner-complete-loop.md).
The former form is still available with `?study=executioner&hood=base`.

The optional source directory below must be new; if it already exists with
the current build, reuse it and skip regenerating the comparison files.

```sh
art/actors/foundry-executioner/build_local_profile.sh --comparisons --save-sources /tmp/executioner-build
A=art/actors/foundry-executioner
D=demos/executioner-look
for variant in closed-guard seamed-hood; do
  blender -b "/tmp/executioner-build/$variant.blend" --python-exit-code 1 \
    --python "$A/sample_hood_contacts.py"
done
node "$D/verify-tailored-exports.mjs" "$D/closed-guard-study.glb" "$D/hoodfold-study.glb"
node "$D/seamed-hood-smoke.mjs" http://127.0.0.1:5355/demos/executioner-look/ /tmp/hood
node demos/forge-yard/executioner-profile-smoke.mjs
```

Across 358 integer poses, the hood introduced no new affected frames in the
eight named pairs. Brow, jaw and the checked shoulder cap surfaces remain
clear; the internal helmet's peak candidate triangle-pair count decreased from
94 to 70. Counts describe evaluated surface pairs, not penetration depth.
All eight exported animation tracks are bit-identical. The revised mesh and
dye add 19,308 bytes to the ignored runtime export.
