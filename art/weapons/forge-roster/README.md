# Wildshard Forge Roster · first-pass animated geometry

Eleven new silhouette-authored weapons (WSC-WPN-015 through WSC-WPN-025). With Signal Shear, this makes twelve. Each GLB is isolated at the grip, has grip/tip sockets and a two-bone rigid rig, and carries a Ready clip and an attack in one of three motion families (chop, sweep or thrust). The motion families are shared, not eleven bespoke combat animations. Game equip, collision, balance and damage are not wired in yet.

Read `verification.json` for the exact clip names, triangles, byte counts, and head dimensions. The Blender file is the editable roster board. The Python builder reproduces every mesh, joint and action.

```sh
blender -b -t 8 --factory-startup --python-exit-code 1 --python scripts/blender/forge-roster/build.py -- /tmp/forge-roster
python scripts/blender/forge-roster/verify.py art/weapons/forge-roster
```

## Dock Cleaver and Rivet Maul facelift

The historical Blender roster board and its preview show the first-pass meshes.
The current editable source for 015 and 017 is the Python builder. It rebuilds
the remastered pair with their original animated grip/head rig and sockets:

```sh
blender -b -t 4 --python-exit-code 1 --python scripts/blender/forge-roster/build.py -- /tmp/forge-pair 015 017
```

This selected export writes only the two GLBs to the given scratch directory.
Dock Cleaver has an exposed nickel edge, raised spine and copper heel shoe.
Rivet Maul has turned striking dies, a forged cheek and a brass service plate.
