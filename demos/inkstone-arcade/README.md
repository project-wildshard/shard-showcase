# Inkstone Arcade

A new three-bay civic shelter on the south flank of Brasswick Square, between the market lane and the existing Trophy Wall. The surrounding 120 m W0b West Town shell is regenerated from its original Blender recipe. The 40 m plaza and 72 m Main Street layout are unchanged; the shelter, enamel directory and the 7 mm raised paver inset are staged additions. The original stands, obelisk and gate meshes retain their archived positions. The scene changes the donor's finish only for this browser study.

- **WSC-MODULE-089**: 15.41 m limestone arcade with six segmented stone arches on twin pier rows, cedar roof framing, standing-seam copper and suspended bronze lanterns. The two ends are also open. The editable kit is in `kit.mjs`. Export: 1,019,516 bytes.
- **WSC-PROP-145**: bronze-rimmed teal enamel directory with three square destinations. No triggers, tracking or clickable UI. Export: 40,728 bytes.

The court test checks 1,600 points on the original square paving, 132 rays through the new arcade's three passages, 42 along the existing obelisk bypass, and 57 in the Trophy Wall approach. These are static art checks, not navigation or native collision guarantees. Six Chromium art frames use three camera positions; portrait frames are emulated rather than physical phone captures.

Serve the repository root over a local HTTP server. Use the scratch Three.js, Playwright and Chromium setup in [Siltlock Bend](../siltlock-bend/README.md), with a symlink to the dependencies in this demo. Rebuild the contextual donor outside the checkout:

```sh
blender -b -t 6 --python-exit-code 1 --python scripts/blender/west-town/build.py -- --output /tmp/inkstone-town
ln -s /tmp/inkstone-town/whole-town-WIP.glb demos/inkstone-arcade/town-source.glb
node demos/inkstone-arcade/bake.mjs http://127.0.0.1:5359/demos/inkstone-arcade/
node demos/inkstone-arcade/capture.mjs http://127.0.0.1:5359/demos/inkstone-arcade/ /tmp/inkstone-views
```

The rebuilt donor matched the prior normalized signature with 2,692 primitives and zero inherited arm UV writes. The source and measured artifact hash are recorded in the proof. Blender outputs can differ bytewise across versions; if so, run the source validator, then review the generated parity receipt before using it in the demo. The 14.6 MB town GLB and temporary native scene are not committed.
