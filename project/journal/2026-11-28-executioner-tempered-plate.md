# Foundry Executioner: worn highlights on forged steel

The concept's steel reads as curved plates, not uniformly speckled gray.
The old procedural finish put too much similar variation across the plate
faces. This pass narrows the rubbed surface to shaped bands on the shoulder,
cuirass, forearm, thigh and lower leg. Recesses stay dull. The plate
centers still carry cool furnace steel, not the same bright treatment as the edges.

The new finish applies only to 12 named meshes from the existing local
Executioner export. Cloth, copper, visor, lighting, rig and geometry are
unchanged. There are no image maps or new binary assets. Add `&finish=base`
to `?study=executioner` to return to the previous material.

[Build the local profile](2026-11-28-executioner-complete-loop.md), then run:

```sh
node demos/executioner-look/tempered-smoke.mjs http://127.0.0.1:5355/demos/executioner-look/ /tmp/tempered
node demos/forge-yard/executioner-profile-smoke.mjs
```

The comparison uses the same GLB, stage lights, camera, and pose in WebGL
at two distances. The game check uses the local playable prototype on desktop
and Chromium portrait touch. Nothing in the proof is a concept illustration.
There is no physical-phone performance check or playable production deployment.
