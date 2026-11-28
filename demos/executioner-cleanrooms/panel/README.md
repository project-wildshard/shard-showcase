# Panel Executioner cleanroom

This branch is an independent hand-authored character attempt from the approved Executioner concept. It uses the concept and the shared rig/animation harness only. Every visible part is created in `build.py` as a locally defined ring cage, quad cage, plate, or tube. It does not import or reference another cleanroom's model, rig, or mesh.

## Build

From this directory, with Blender 4.3+ and the sibling shared harness in place:

```sh
blender -b --python build.py -- --out .
```

Outputs are `panel-source.blend` (editable scene with harness rig), `panel-still.png` (Blender-rendered portrait), and `attempt.glb` (skinned actor with the shared eight-clip contract). The character faces -Y and uses meters. The authored silhouette is a heavy foreman: offset three-lame pauldron, broad keel cuirass, diagonal riveted harness, fitted dark hood and slotted visor, brass fittings, split oxblood apron, tool pouch, independent forearm guards, thigh plates, greaves, and boots.

The build script itself is the source of truth. A re-run clears the scene and recreates the geometry before handing its objects, bone bindings, and anchor positions to `../rig.py`.

## Review note

The first rendered silhouette was reviewed against the supplied concept. The next pass darkens the hood and oxblood cloth and reduces silver edge brightness to keep the palette closer to the reference. It is a deliberately authored stylized game model rather than a photoreal sculpt; examine the still and GLB in the shared playable harness before rating motion or final game readability.
