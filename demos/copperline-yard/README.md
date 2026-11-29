# Copperline Yard · Band 2 art study

The E02 mockup and the E2 plan call for clear lanes between stacks and 3 m separation walls. This local study puts two open service lanes around a corrugated center divider, with side bays, service reels, old floor markings and shallow edge drains. It reuses the E02 dock face, yard shed, containers, pallets, cable spool and distant fir. Donor positions and footprint are study coordinates, not canonical Band 2 layout.

- WSC-MODULE-042: 3.8 m repeatable corrugated divider bay with concrete foot, folded skins, rust tones and striped post bases.
- WSC-PROP-088: fixed washdown rack with modeled reel, wound rubber hose, brass nozzle and hand crank. It does not turn or spray.
- `kit.mjs` contains editable procedural geometry. `bake.mjs` creates both standalone GLBs and verifies exact dimensions after browser reimport.
- `capture.mjs` tests six desktop/emulated portrait views, 810 floor samples across the two 40 m segments and planar clearance only to the new bay/reel bounds. No game placement, visit/quest, AI, aggro, colliders, damage or physical phone tests.

Serve the repo root over HTTP, alias Three 0.187 under `/__brasswick_deps__`, and make Playwright available to this directory. Run `node demos/copperline-yard/bake.mjs <study-url>` and `node demos/copperline-yard/capture.mjs <study-url> <output-dir>`. Optional `CHROMIUM_BINARY` and JSON `CHROMIUM_EXTRA_ARGS` select the Chromium build.
