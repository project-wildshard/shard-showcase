# Rook Sluice Court · West W1a street-end study

This is an original procedural courtyard gatehouse and a recessed trade display for the
archived Rook Parade browser slice. No assets were copied from Cratefall. The gatehouse
is a visual destination beyond the tested camera segment; this does not extend the
native map or claim gameplay traversal through the gate.

## Reproduce

From the art branch, keep `demos/rook-parade`, the nine pinned GLBs under
`public/assets/wildshard-art/`, and the exact `demos/rook-approach/study.mjs`
from commit `1dc8de113917864b9da88773b4953ac66eb87c87`. From this directory
run `python prepare.py`. It checks the exact input hashes and writes two disposable
browser modules. `sluice.mjs` is the editable model source. No bakes are needed.
Serve the repository root over local HTTP with Three.js 0.187 at
`/__brasswick_deps__/three`.

Open this directory's URL normally for the expanded view, or add `?mode=v499` for
the exact prior look. `t=0..1` sets a position on the original 18.07 m route.
`?play&reverse` walks back from the street end. With Playwright installed:
`node capture.mjs <local-url> <output-directory>`. Optional variables
`CHROMIUM_BINARY` and `CHROMIUM_EXTRA_ARGS` select the browser in a cloud test.
The capture records 29 fixed frame positions on desktop and portrait, including
the three prior camera positions and the original 0.38 renderer snapshot. It also
records the unchanged 847 floor probes and exports a 24-frame reverse sequence.
Draw and triangle counts are rendered-frame statistics, not phone frame rates.

Batching the curb, sharing the eight paver shades as vertex colors and instancing two
existing barrels pay for the added meshes.
The lamp glass uses emissive materials rather than additional point lights. The display uses the same original window opening and
does not intrude into the street.
