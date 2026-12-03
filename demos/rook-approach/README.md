# Rook Approach · West W1a

A local, scripted 18 m journey east along Rook Parade. The before and after use the same
camera and the same pinned, archived Rook Parade lot. Gear display props are omitted in
both versions; this is neither a port from Cratefall nor a change to the playable zone.

## Rebuild

Use the parent repository's original `demos/rook-parade` and
`public/assets/wildshard-art/` at the hashes in `pins.json` (original art commit
`5a0c37ecdda79b60b48501430566b54f895632ce`). Run `python prepare.py` in this directory
to verify the inputs and derive the context. `context.generated.mjs` is generated;
do not save over the archived donor. Serve the repository root over local HTTP. Provide
Three.js 0.187's `three` package at `/__brasswick_deps__/three`, and install Playwright
to run the saved browser capture. No downloaded textures are required.

Open `demos/rook-approach/?play` for the scripted view, or set `?mode=before&play`
for the control. Remove `play` and use `t=0..1` for frame comparison.
`node capture.mjs <local-url> <output-directory>` reruns stills, a 24-frame
portrait sequence and clearance proof. `CHROMIUM_BINARY` and `CHROMIUM_EXTRA_ARGS`
are optional overrides for a cloud Chromium.

## What changed

Original procedural worn-sett and stone slab textures separate the carriageway and
walkway, with visual curb bands leaving the old drain grilles in place. A warmer low
sun, cooler sky fill, base-of-wall weathering and reused barrels and flower tub
add depth. No new catalogue IDs, GLBs, UV bakes or redundant copies of old props.
The pavement treatment is visual only. Its thin surface does not alter the old floor;
the seam between the pavers can still exist underneath the overlay. The geometry
check samples floor coverage and the footprint of new dressing in the camera corridor;
it is not a native player controller or a mobile GPU benchmark.
