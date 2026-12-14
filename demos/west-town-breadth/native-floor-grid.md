# Exact broad phase for the art preview floor

The same downward 1 m ray at the same height intersects the original GLB triangles. The grid only rejects meshes whose world bounds can't hit that ray, and preserves the original mesh order where hits tie. No navigation surfaces are replaced or moved. This is a local art preview optimization, not a change to the published game.

Run the included original-GLB check to compare legacy and indexed floor readings. In the measured run, 826 probes matched bit for bit, including 794 hits and original road, canal, courtyard and off-map controls. The query portion went from 633 ms to 83 ms on that run, plus 38 ms to build the index. This is a floor-query benchmark, not a rendered frame-rate claim. Add `&legacy-floor-review` to use the old full scan when comparing a native preview.
