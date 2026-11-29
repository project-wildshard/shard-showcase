# Slipwake Ray

WSC-ENM-023 is an original low-hover enemy. The jade body and indigo fin tips are closed, shaped hydrofoil sections rather than stacked props. Copper spars carry the leading silhouette, ceramic fairing protects the belly, and mint lenses separate the nose from the tail. Two wings, independently hinged tips and a spade rudder bank in movement; the defeat action drops the chassis and folds the fins. Seven joints, three sockets and nine distinct authored actions.

Normal Wing Wake locks to the first angle and marks two parallel lanes, leaving the center safe. The first attack at half health or below swaps to a central Keel Wake, shown in orange. The visual strips and damage bounds use the same dimensions. A wing hit costs 17 HP; the keel costs 25 in simulation.

Rebuild with `blender -b -t 4 --python-exit-code 1 --python scripts/blender/dock-ray/build.py` and validate with `python scripts/blender/dock-ray/verify.py art/actors/dock-ray/ray.glb`. The exact GLB is 197,672 B and 6,336 triangles. Tests cover safe and damaging positions, one-time Keel Wake, and 115 shared behavior combinations across 23 base enemies. This is a local Forge Yard addition, not a production playable release.

At 402 × 874 portrait in Chromium, normal touch input first stepped into a green lane for 17 damage. A separate run stayed inside the safe lane, sidestepped the low-health keel, defeated the Ray with 120 HP and reset the encounter. The geometry, rig and fight checks are in `art/actors/dock-ray/ray-proof.json`. This does not establish physical-phone performance.
