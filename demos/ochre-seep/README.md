# Ochre Seep · E04

An off-route wet mineral verge beside the E04 cover bay in the original Slag Causeway study. Reuses the exact archived cover bay and furnace donors, route transform, base route dressing, and both landmark anchors. Fractured basalt and iron-colored rushes soften the point where the paving meets the verge. Reflective puddle marks are static shader dressing, not fluids or collision.

- **WSC-MODULE-070:** 5.47 m layered basalt bank, 3,948 triangles.
- **WSC-PROP-120:** 0.95 m ironlace rush clump with curved modeled blades, 1,212 triangles.
- The editable procedural recipes and reimported separate GLBs are in this folder. The exact local route was sampled at 81 stations and the new dressing was checked independently for coverage. No game install, traversal cert, or device performance test.

Install Three.js 0.187 and Playwright 1.65 in scratch; expose the package node_modules from both this demo and `__brasswick_deps__`, then serve the art root. Open `demos/ochre-seep/?view=arrival`; other cameras are `waterline` and `detail`. Run `node demos/ochre-seep/bake.mjs <demo-url>` to export and validate the GLBs, and `node demos/ochre-seep/capture.mjs <demo-url> <scratch-output>` for the six browser views and proof. Set `CHROMIUM_BINARY` and optional `CHROMIUM_EXTRA_ARGS` if not using Playwright's browser.
