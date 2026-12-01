# Verdigris Inspection · C1
A static art fit-up on the original Gauntlet C1 entry terrace: a standing-seam shelter and a mechanical tally station, positioned outside the right ramp approach. The exact archived 88-mesh C1 yard is loaded at its supplied origin [55, 0, 163]. Canopy and console are at local [17, 3.012, -18.41] and [17.62, 3.012, -19.10]; the world-space right ramp is still X=80. Lighting, grain, skyline and bay markings are study dressing. The tally is not interactive.

- WSC-MODULE-067: 6 m shelter, 2,284 triangles.
- WSC-PROP-116: 1.768 m dial console, 1,552 triangles.
- `kit.mjs` is the editable procedural source; standard GLBs can also be imported into Blender. Neither includes site dressing.
- The proof checks the existing terrace/ramp floor and proposed geometry separately. It does not prove game physics, mobile performance or acceptance on an actual iPhone.

From the art root install Three.js 0.187 and Playwright 1.65 in a scratch package, expose its node_modules to this demo and at `__brasswick_deps__`, then serve the repo root. Open `demos/verdigris-inspection/?view=terrace`; other views are `ramp` and `detail`. Run `node demos/verdigris-inspection/bake.mjs <demo-url>` for export and reimport checks or `node demos/verdigris-inspection/capture.mjs <demo-url> <scratch-output>` to render and check six views. Set `CHROMIUM_BINARY` and optional `CHROMIUM_EXTRA_ARGS` if not using Playwright's browser.
