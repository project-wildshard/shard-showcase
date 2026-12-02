# Movers Verge · W6d static art study

Original Wildshard world art for the West course start. The dry-stacked stone bed and planted sedum border are WSC-MODULE-097. The separate metal-and-enamel gimbal sculpture is WSC-PROP-156; it's a course landmark, not an active record or timing fixture. Both use editable Three.js geometry, seeded plants, material batches and separate GLBs.

The preview frame is metres, Y up; (0,0,0) maps to (-74,0,-90) in zone coordinates. The pad and board are the two exact catalogue GLBs from the earlier W6d study at their archived map positions, with the board ten metres away and facing the pad. The launch strip and background are reference-based preview geometry, not an import of the full station layout. No game geometry, timings, spawn state or collisions are edited. No claim about native traversal.

## Rebuild/check

From a served preview root expose Three.js 0.187 as `/__brasswick_deps__/three` and serve the exact original donors in `project/`:

- `w6d-movers-start-pad.glb`, SHA-256 `8407a0ba51d66b9395183902559bfd05f2a2a3da17bafbaec355229346b4b806`
- `w6d-movers-record-board.glb`, SHA-256 `b2f95b7f313e8be33e50898e5f2a739e2a5b8beed4fdaf04e37b01c6f5191097`

Both are obtainable from the earlier live catalogue's “Movers course: the start pad and records board” section. Match hashes before rendering. With Playwright available to this directory, run `node capture.mjs http://127.0.0.1:8050/demos/movers-verge/ /absolute/output` (optional CHROMIUM_BINARY and CHROMIUM_EXTRA_ARGS). Browser exports are reimported before the capture harness writes them. See proof.json for counts, anchors, distances, material triangle budgets and available views. Staged surroundings are not exported with the GLBs.
