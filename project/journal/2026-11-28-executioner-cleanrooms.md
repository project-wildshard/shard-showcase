# Executioner: five separate builds, one combat comparison

The previous technique grid was one enemy and does not count here. The
five new models are independently authored. The common arena, action
timing and combat rules are comparison controls, not five original sets
of combat mechanics. Each separate rest rig has eight exported action
clips. No meshes or animations are imported from the previous enemy.

See [editable sources and local run commands](../../demos/executioner-cleanrooms/README.md).
The Walker refit is separate: a rounded indigo work suit, brass pack and
rust scarf, preserving all 12 clips, 18 rest joints and the three sockets.
Readback compares raw animation and rest transforms, not only clip labels.

These are functional art studies, not the approved concept achieved or
a production build. The camera, simple material response and primitive
surface break-up still leave the scene below the target. Improve the
silhouette and cloth/steel layering at gameplay distance before marking
any attempt as final. Use the shared camera for comparisons, not a more
flattering free camera.

## Replayed in Chromium

All five independent enemies completed the same combat loop at 1024×650
and emulated 402×874 portrait touch: chase, normal hit, player cut,
Bellows dodge without extra damage, defeat with the head pose falling,
and reset to the starting HP. The Walker baseline and refit each landed
a cut in both viewports without losing the weapon socket. See
[recorded browser results](../../demos/executioner-cleanrooms/gameplay-proof.json)
and [mesh, rest rig and action verification](../../demos/executioner-cleanrooms/model-contract-proof.json).
These are software Chromium runs, not normal-device performance tests.

## Cut-and-sewn follow-up

The first five-way comparison is pinned to art commit
`f160de051795255b29703876619f70bb69da7602`. Afterwards #3 received one
continuous open hood, genuine recesses between the steel gills, a
separate pale enamel brow, and slimmer articulated-looking glove
geometry. The glove fingers follow the existing hand bone; they are
not new independently animated joints. The rest rig stayed exact,
and the same full spar passed in desktop and portrait Chromium.
[See the second pass proof](../../demos/executioner-cleanrooms/pattern/hood-rebuild-proof.json).
