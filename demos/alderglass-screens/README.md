# Alderglass Screens · East Band 3

This finish pass keeps the 19 original archived reclamation screens where they
were, including their exact mesh, collision-proxy clearance and passage
openings. It replaces the broad safety-yellow bands with weathered olive and
slate canvas, stitched repairs, faded depot lettering and a worn frame.
There is no new geometry or map/encounter change.

Edit the palette, canvas generator and shared material code in `patina.mjs`.
The cloth art is in metres in the screen's local frame, so this does not
require editing the original GLB or creating separate textures for all 19
screens. The source draws three shared 1024 × 512 cloth atlases in-browser and applies it without editing
vertex/index data. The comparison also takes one fixed-position close-up of
the same screen on each cut.

Use the four pinned `demos/alderglass-framed/` files from art checkpoint
`f7ab4a7ab35a10f69093c2586bcde0c51c6a74b4` and the two original, SHA-pinned
files in `project/layouts/`. Run `python demos/alderglass-screens/prepare.py`
from the checkout root to verify them and generate the disposable entry.
Serve the root, exposing Three.js 0.187.0 at `/__brasswick_deps__/three`.
Run `node demos/alderglass-screens/capture.mjs
http://127.0.0.1:8080/demos/alderglass-screens/ /absolute/output` with Playwright
and Chromium available. It checks matched layouts, shape/bounds, floor
sampling and render counts, and records the before/after evidence.
Equivalent draw counts do not establish equivalent render time or device FPS.
