# Foundry Executioner: a planted closed guard

The old opening left both hands aside like a stand-in. This guard leads with
the cloth-side hand, keeps the armored arm nearer the body, and adds a
contained weight shift through the hips and chest. Both boot endpoints stay
planted in the source action. It is authored on the existing rig, without
deleting or modifying the other seven clips.

The local `?study=executioner` profile now uses it during true idle, at
the end of the normal step-back and during the first 0.20 seconds of normal
wind-up. It fades away in 0.13 seconds and does not drive hit timing or
special contact. The earlier pose is available with `&guard=base`.
No change to the default Forge Yard or attack simulation.

## Reproducible checks

Build both GLBs using [the complete local setup](2026-11-28-executioner-complete-loop.md).
The existing tailorable source builds into the former `quilt-study.glb` and
generates the new guard clip through the same Blender model and rig:

The optional source directory below must be new; if it already exists with
the current build, reuse it and skip regenerating the comparison files.

```sh
art/actors/foundry-executioner/build_local_profile.sh --comparisons --save-sources /tmp/executioner-build
A=art/actors/foundry-executioner
D=demos/executioner-look
blender -b /tmp/executioner-build/closed-guard.blend --python-exit-code 1 \
  --python "$A/verify_closed_guard.py"
node "$D/verify-tailored-exports.mjs" "$D/quilt-study.glb" \
  "$D/closed-guard-study.glb" 'Executioner Closed Guard'
node "$D/closed-guard-smoke.mjs" http://127.0.0.1:5355/demos/executioner-look/ /tmp/closed-guard
node demos/forge-yard/executioner-profile-smoke.mjs
```

The Blender verifier samples 73 integer poses: the 17 named
armor/glove/costume pairs are clear, both foot endpoints stay within 0.002 mm
of the start, and the head and palms return to the same positions at the
loop seam. This is not an assertion about every interpolated or mixed game
pose. The tested active guard is visible during the normal opening; the
normal strike, Bellows dodge and defeat/reset checks run with the normal
controls on desktop and portrait Chromium. The matched inspection
images are WebGL and the in-fight image is a separate local runtime capture.
No physical iPhone test or production playable release.
