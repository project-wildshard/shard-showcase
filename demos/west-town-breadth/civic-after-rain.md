# Civic Market after rain

Open the existing art review with `?preset=civic-after-rain`. The comparison
is `?preset=civic-market-reveal`. Both stage the same native 87.46 m walk
from Main Street, past the Civic armillary, to the original pump room.

- `civic-dyers-vaults.mjs` builds three fabric drying vaults from the six
  measured wall seats per vault. The centre slot leaves the civic skyline
  visible. The existing lanterns and timber arches stay. To vary the canopy,
  change the three run definitions; the fit must still find masonry and
  leave at least 5.7 m headroom on the original walkway.
- `civic-stone-rainline.mjs` applies a continuous wetness and roughness field
  to the original surface meshes. Adjust the channel, wear and catchment
  in world space; do not add a second pavement mesh.
- `civic-reveal-directional-light.mjs` places the original directional light
  against a fixed plaza datum, rather than following the review camera.

Run the vault and stone tests with Node from this demo; the paired native
capture takes the local preview URL and an output directory:
`node capture-civic-stone-rainline.mjs "$URL" "$OUT"`.
It runs the original movement solver and records the precise distances,
floor probes and footage positions. Keep all native routes and physics
unchanged. This is the art review, not the public playable build.
