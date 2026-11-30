# W4a Three-Weight Commons
An editorial West Physics Yard slice around the existing three pressure plates. Two crates load the first and second treads, the third is vacant, and the grate stays down. The brass relay presents this frozen two-of-three state (not wired to game logic). The runnel is a repeatable ashlar border module, placed outside the puzzle apron. No native code, layout, gate mechanics, or player collision was changed. The original stock re-arm concern remains open.

- WSC-MODULE-060: Commons ashlar runnel. Edit stone profiles, grate bars and material recipes in `kit.mjs`.
- WSC-PROP-109: Three-weight brass relay. Edit cast housing, signal glass and fasteners in `kit.mjs`.
- Authored dressing, cameras and exact donor transforms: `scene.mjs`. The closed grate donor is local to its insertion anchor (−52, .06, 192); the mesh center is offset from that anchor.
- Serve the repo root over HTTP with Three.js available at `/__brasswick_deps__/three`. Run `node demos/three-weight-commons/bake.mjs <scene-url>` then `node demos/three-weight-commons/capture.mjs <scene-url> <output-folder>` with Playwright and Chromium. Receipts cover donor hashes, exported bounds, render layout and static probes, not a runtime puzzle pass.
