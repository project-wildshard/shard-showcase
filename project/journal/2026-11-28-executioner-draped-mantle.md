# Foundry Executioner: a draped shoulder instead of a rolled pad

The front cloth is cut diagonally across the chest, and the original shoulder panel extends down its cloth side at the back. The hanging portion follows the chest, while the attachment follows the existing upper-arm blend. This is the same character and animation set. The first overlong drape caught the lower coat during some frames of the strike; the fitted profile is shorter, offset and tapered to clear it.

```sh
A=art/actors/foundry-executioner
blender -b "$A/executioner-weighted-bellows-study.blend" --python-exit-code 1 \
  --python "$A/fit_draped_mantle.py" -- /tmp/draped-mantle.blend
blender -b "$A/executioner-draped-mantle-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- demos/executioner-look/fitted-mantle-study.glb
blender -b "$A/executioner-draped-mantle-study.blend" --python-exit-code 1 \
  --python "$A/verify_draped_mantle.py"
```

Matched views from front, rear and local regular spar distance use the same scene, time, rig and camera. Across 285 integer frames spanning seven actions, eight selected clothing/armor pairs stayed clear. The hood and dorsal plate attachment contacts already existed and retained the same affected frames. This is not a cloth simulation, swept test, or proof of every possible blend.

Same local spar flags as the weighted Bellows journal, append `&shoulder=draped`. No combat rules or controls change. Default game untouched, no production playable deployment.
