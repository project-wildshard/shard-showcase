# Gorse Hoist · W6a Movers

Static scene connecting the visual spinner/lip, lower cage and upper
landing. The two cage positions, receiver and raised beam derive from the
W6a station-5 receipt. Deck skins, guides, ridge and trail are editorial
visuals. The gap between cage and receiver is deliberately not filled; it
belongs to the archived test configuration. The browser does not run its
motor, animate a stop, compute a fall or install a winch.

`kit.mjs` owns both standalone editable assets: WSC-MODULE-054, the geared
split-drum winding head with separate wraps, and WSC-PROP-103, the
double-sided folded wind pennant. Both are static. `scene.mjs` owns dressing,
cliff and trail, transforms and preset views. Donor GLBs stay untouched.

Serve the branch root over HTTP; link `__brasswick_deps__` to a node_modules
folder with Three.js 0.187.0, and make Playwright available to this demo.
Set `CHROMIUM_BINARY` and optionally `CHROMIUM_EXTRA_ARGS` as JSON.
Run `node demos/gorse-hoist/bake.mjs <demo-url>` for exact GLB reimports,
then `node demos/gorse-hoist/capture.mjs <demo-url> /tmp/gorse` for views and
geometry checks. The 390 floor rays check deck meshes, not a continuous
traversal. The 75 rays check the new fixtures against the upper transfer
band only. No game deploy or physical phone qualification.
