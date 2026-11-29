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

## Flux Lantern and Tide Key

Two new selectable Forge Yard weapons, not skins of existing geometry.
Flux Lantern uses the Sweep stance: rotating-gimbal styling around a captive
glaze light. Tide Key uses Chop: an open crescent yoke with copper cheek
plates. Both have hand and tip sockets, two rigid joints, Ready and attack
clips. Each uses the existing Walker animation family, not a new body clip.

```sh
blender -b -t 4 --python-exit-code 1 --python scripts/blender/forge-roster/build.py -- /tmp/forge-new-pair 026 027
FORGE_FRESH_PAIR=1 node demos/forge-yard/forged-pair-smoke.mjs http://127.0.0.1:5356/demos/forge-yard/ /tmp/forge-new-pair
```

## Open-frame refits: Beacon Lance and Glassbreaker Fan

The lance has a nickel point between open bronze runners. The fan uses
spring-steel ribs, a nickel rim and a bronze pivot instead of a filled plate.
Their existing two-joint rigs, mount nodes, clips and combat settings are
preserved. The editable source is the same build script, selected by ID:

```sh
blender -b -t 4 --python-exit-code 1 --python scripts/blender/forge-roster/build.py -- /tmp/refit 021 024
FORGE_OPEN_FRAME_PAIR=1 node demos/forge-yard/forged-pair-smoke.mjs http://127.0.0.1:5356/demos/forge-yard/ /tmp/refit-touch /tmp/refit-before
```

The third browser argument is an optional directory with the earlier 021 and
024 GLBs. In matched mode only those mesh responses are swapped. To check
asset contracts, run `scripts/blender/forge-roster/compare-mounts.py` and
`demos/executioner-cleanrooms/pattern/compare-clip-keys.mjs` on each old/new
pair. The browser check measures registered close hits, not visible tip
collision or absolute reach.
