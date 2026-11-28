# Clean-room 05: Ruled steel / runtime authoring

The silhouette and rigid armature anchor coordinates are independently authored. Geometry is built with Three.js indexed BufferGeometry from hand-shaped rings, ruled body shells and draped cloth functions. The Blender bridge only assigns disconnected plate pieces to the common animation harness, exports glTF and lights the studio. There are no external geometry or texture inputs.

From this directory with workspace dependencies installed:

```sh
mkdir -p /tmp/wild-runtime
node geometry.mjs /tmp/wild-runtime/geometry.json
blender -b -t 3 -P bridge.py -- /tmp/wild-runtime/geometry.json /tmp/wild-runtime/executioner.glb /tmp/wild-runtime/executioner.jpg
```

Study output is not a native-game placement or a mobile benchmark.

Inspect the exported clips with the actual Three.js loader:

```sh
node verify.mjs /tmp/wild-runtime/executioner.glb
```
