# Executioner experiment: stamped plate, weighted layers, fitted shoulder

The earlier mirror-blue rounded plate read as plastic in the yard. This
alternate changes the cast shape as well as finish: a raised oblique fold
and scalloped hem across the breastplate, dark charcoal steel, a higher
forged shoulder lip, and one closed-link mail insert at the neck. A harness
carries the main upper plate and crest on the chest, while the lower
articulated lame still follows the arm. These are editable meshes on the
same actor; the activity and default costume have not changed.

```sh
A=art/actors/foundry-executioner
D=demos/executioner-look
blender -b "$A/executioner-costume-study.blend" --python-exit-code 1 \
  --python "$A/forge_plate.py" -- /tmp/forge-plate.blend
blender -b /tmp/forge-plate.blend --python-exit-code 1 --python "$A/verify_forge_plate.py"
blender -b "$A/executioner-forge-plate-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- "$D/forge-finish.glb"
node "$D/costume-smoke.mjs" http://127.0.0.1:5250/demos/executioner-look/ /tmp/forge-comparison finish
```

The base flange touched the moving hood in 86 Blender sample frames and
its crest in 78. The harness treatment clears both in all 91 sampled
integer frames. Six other named pairs stay clear; all garment and subframe
contacts were not tested. The browser comparison preserves camera, lights,
animation and pose landmarks; 41,558 triangles, 973,236-byte ignored GLB.
This is darker and less uniform close up, but the mail is subtle at the
fixed gameplay distance and does not solve the current mannequin-like
gloves, legs or movement.
