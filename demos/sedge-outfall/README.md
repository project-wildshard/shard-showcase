# Sedge Outfall · East E03

An editorial downstream concept for the tracked Plumb Intake study. It
carries forward the two side-channel centerlines at x = ±7.64 m, not a
surveyed connection to an installed or native zone. Two instances of the
original tank are contextual dressing. Water is a scene-only procedural
shader: add ?run=1 to animate or select ?view=outlet, bank, or crossing.
There are no water physics, enemies, navigation changes or live install.

`kit.mjs` contains the editable WSC-MODULE-055 twin-crown headwall and
WSC-PROP-104 sedge and bulrush clump. `reeds(variant)` gives deterministic
silhouette variation; the standalone GLB is variant 0. The source keeps
reeds as tapered, shaped geometry rather than texture billboards.
`scene.mjs` owns placement, shading, paving and bridge.

Serve the art branch root over HTTP and link `__brasswick_deps__` to Three
0.187.0. Make Playwright available to this demo and set `CHROMIUM_BINARY`
plus optional JSON `CHROMIUM_EXTRA_ARGS`. Run `node demos/sedge-outfall/bake.mjs
<demo-url>` to generate and check standalone GLBs and `node demos/sedge-outfall/capture.mjs
<demo-url> /tmp/sedge` for six previews and an animation frame comparison.
Downward ray checks only cover the two dry paths and crossing geometry.
