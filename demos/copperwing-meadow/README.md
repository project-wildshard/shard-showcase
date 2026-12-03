# Copperwing Meadow · W5a

An original slate shelf cluster and three reusable seed-cluster variants (short fescue, tall straw heads, and silver-green verge grass). The composition puts layered patches on the existing Copperwing Overlook west berm while leaving the spectator steps and three Hover Park run-ups visible. This is an art preview, not a native map or physics change.

`kit.mjs` holds the editable mesh and vertex-color recipes. `study.mjs` seats and batches the individual plants on the original modeled terrain, assembles the four slate groups, and leaves the original canopy, terrace, pavers and ramps unchanged. The seed-cluster GLB keeps three individually named choices 1.28 m apart for selection; the slate GLB is local and reusable. The entire patch is shown via the source, not baked into a single level mesh.

Use the exact four source modules in `demos/park-gate-verge/` and nine donor GLBs in `public/assets/wildshard-art/` from art commit `10db18c265310b1c6e0ff1b8d4764de5db9c4ce5`. They are hashed in `pins.json`, not duplicated in this commit. Run `python demos/copperwing-meadow/prepare.py` to hash-check the inputs and write two generated, untracked review modules. With Three.js 0.187.0 at `/__brasswick_deps__/three/`, serve the repository root and run `capture.mjs <demo URL> <output dir>` to reproduce the seven views, fit proof and model exports.
