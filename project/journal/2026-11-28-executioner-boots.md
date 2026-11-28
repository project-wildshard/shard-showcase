# Soled Executioner boots

The original feet looked like smooth leather slippers. The new boots
have a formed toe guard, a heavy sole, an exposed welt and a tighter
ankle. They are wearable sections on the same feet, not detached costume
or placement aids. The export now carries all material slots, including
the sole layers and toe guard, instead of simplifying just the active
slot. The existing seven actions are unchanged.

```sh
A=art/actors/foundry-executioner
D=demos/executioner-look
blender -b "$A/executioner-bellows-study.blend" --python-exit-code 1 \
  --python "$A/forge_boots.py" -- /tmp/executioner-forge-boots-study.blend
blender -b /tmp/executioner-forge-boots-study.blend --python-exit-code 1 \
  --python "$A/verify_forge_boots.py"
blender -b "$A/executioner-forge-boots-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- "$D/boots-finish.glb"
```

The same lens uses the original foot bone in both boots at rest and
strike. In Blender, 276 sampled frames across strike, stalk, turn
(left/right), defeat and Bellows Break keep the new sole minima around
9 mm in the rig's authored coordinates, about 0.08 mm lower than the
old sole. This is a mesh-height check, not physical ground collision.
The change is clearer near the feet than at gameplay distance.

For the latest optional local fight append `&boots=forge` to the Bellows
Break URL. Earlier variants, defaults and gameplay rules are unchanged.
The generated GLB is ignored; the mesh and build sources are tracked.
