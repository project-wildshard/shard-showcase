# Cinder Rowan · Heather Shelf

A wind-shaped, warm-colored rowan for the W9b Rock Lookout. The procedural form uses tapered swept bark, modeled pinnate leaves and small clustered berries. Both exports share WSC-PROP-117: the near mesh is intended for the path edge, the far mesh for instanced slope silhouettes. The lean is modeled, not animated; this study does not include automatic LOD switching.

This composition reuses the exact Heather Shelf mesh recipe and original bench pose. The proof measures the new trees' projected vertices against a sampled centerline corridor, and ray-samples the donor floor across a 2.28 m tread. This is static art verification, not collision, a release build, or a physical iPhone test.

From the art root install Three.js 0.187 and Playwright 1.65 in a scratch package, expose its node_modules from the demo and from `__brasswick_deps__`, then serve the root. Open `demos/cinder-rowan/?view=trail`; other views are `rim` and `leaves`. Run `node demos/cinder-rowan/bake.mjs <demo-url>` for the export and reimport proof, and `node demos/cinder-rowan/capture.mjs <demo-url> <scratch-output>` for the six render and fit checks. Set `CHROMIUM_BINARY` and optional `CHROMIUM_EXTRA_ARGS` if not using Playwright's browser.
