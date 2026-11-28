# Foundry Executioner: fitted undersuit and chest hardware

The plain blue-grey padded sleeve read as an inflated mannequin elbow in
side light. The tailored version reshapes the original rings around the two
weighted elbows. Sewn channels are geometry and point color, without another
skeleton or material texture. The torso and trousers share the smoked canvas
so the steel and the asymmetric shoulder drape read as separate layers.

A narrow curved leather suspension strap follows rays fit to the existing
breastplate. Low-profile end fittings, a waxed binding and local stitches are
small mesh features, not a painted-on strap. The strap stays chest-parented.
This is a small visible improvement, not an overhaul of the character or yard.

## Reproduce and review

Follow [the complete local setup](2026-11-28-executioner-complete-loop.md).
For a matched comparison, also export the intermediate lead-turn Blender file:

The optional source directory below must be new; if it already exists with
the current build, reuse it and skip regenerating the comparison files.

```sh
art/actors/foundry-executioner/build_local_profile.sh --comparisons --save-sources /tmp/executioner-build
A=art/actors/foundry-executioner
D=demos/executioner-look
blender -b /tmp/executioner-build/lead-turn.blend --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- "$D/lead-turn-study.glb"
blender -b /tmp/executioner-build/tailored.blend --python-exit-code 1 \
  --python "$A/verify_tailored_harness.py"
node "$D/verify-tailored-exports.mjs" "$D/lead-turn-study.glb" "$D/quilt-study.glb"
node "$D/tailored-smoke.mjs" http://127.0.0.1:5355/demos/executioner-look/ /tmp/tailored
```

The real WebGL captures use matched camera and animation samples, not
concept art. The exported seven animations have bit-identical key times
and key values. The rig has the same 34 bones and 12 skinned meshes. The
added mesh and point colors cost 40,500 bytes in the ignored runtime GLB.
The harness had no intersections with the named hood, shoulder, cuff,
sleeve or drape geometry in 285 integer poses; this is not a continuous
collision or complete body-fit guarantee. Existing overlapping sleeve-to-armor
junctions are not classified as new harness intersections. The chosen
option is on the local `?study=executioner` profile, with `&cloth=base`
available for comparison. No production playable deploy.
