# Pressure Gallery · E10a Training Vault

The exterior Training Vault mockup sets the navy, copper and cyan material family. This local arrival-hall study uses the existing shell with its original 12 m envelope, the round bulkhead at local Z −5.62 m, and the side return pedestal at [−3.38, 0, 3.79] with quarter-turn yaw. The nominal world shell origin, if used in a later native installation, is [166, −38, −83]. This scene does not install anything in native rows.

- WSC-PROP-090 twin pressure station: static ceramic gauge faces with glass, curved copper pipes and handwheel on a cast service panel.
- WSC-PROP-091 amber inspection sconce: independent emissive but not a baked light source; the art scene places its warm lights explicitly.
- `kit.mjs` holds editable meshes and materials. `bake.mjs` exports standalone GLBs and checks their dimensions after reimport.
- `capture.mjs` verifies the six desktop/emulated portrait views and 637 floor rays in a 2.1 m sampled strip. The fixture envelope check is against the original 2.256 m nominal aisle, not an actor capsule sweep. No live portal, return, keycard, gameplay or native placement.

Serve the repository root over HTTP with Three 0.187 at `/__brasswick_deps__` and Playwright available to this folder. Run `node demos/pressure-gallery/bake.mjs <study-url>` and `node demos/pressure-gallery/capture.mjs <study-url> <output-dir>`. Optional `CHROMIUM_BINARY` and JSON `CHROMIUM_EXTRA_ARGS` select a compatible Chromium binary.
