# Foxglove Hollow · W5a Park Gate to Juniper Verge

An original, sloping meadow off the existing 122.684 m Park Gate walk, on the side opposite the near rest bench. The trail apron, old paving and curb, 12 m gate, both benches and three downstream run-ups stay as they were. Only seeded foliage and stone instances inside the new composition are exchanged. The bank rises about 1.42 m above the previous grade at its highest measured point; the outer landform feathers to the existing slope in the connected art view.

- **WSC-MODULE-093 Limestone bank:** two named meshes, a dressed loam/moss sheet and exposed limestone shelves. The pivot is at fraction 0.384 on the existing spline. In the Park Gate art coordinate system that's approximately (-43.909, 0, -27.753). The match is study-specific; do not treat it as a replacement for a native terrain collider. The standalone GLB has no plants or cameras.
- **WSC-PROP-152 Foxglove clump:** four stems with lance-shaped leaves, outward and downward bell flowers, colored throats and unopened buds, all modeled. The reusable GLB has centered local X/Z placement and a near-zero root. The same small clump is placed 56 times on the bank at seeded scales; a finer grass pass and five catalogue trees are editorial scene dressing.
- **Editable source:** `hollow.mjs` constructs each asset and arrangement. `gate-walk.mjs` still owns the exact donor curve; `scene.mjs` adds an opt-in preview and leaves other views in place. No movement, native collision or iPhone hardware claim.

Serve this repository root with Three.js 0.187.0 mapped at `/__brasswick_deps__/` and Playwright 1.65.0 available to the demo. Open `/demos/park-gate-verge/?hollow=1&view=bank`; other views are `spires` and `trail`. Use `hollow=before` for the same camera and lighting without the additions. The capture script bakes and reimports both GLBs and checks 1,674 unchanged trail support heights, 744 unblocked bank clearance rays, 564 terrain samples and all 56 plant roots. It compares the existing 1,267 path support and 543 clearance checks and old ride geometry witnesses against baseline.

```sh
node demos/foxglove-hollow/capture.mjs http://127.0.0.1:5357/demos/park-gate-verge/ /tmp/foxglove-hollow
```
