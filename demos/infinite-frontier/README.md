# The Unwritten Frontier

A clean-room open-world prototype for Wildshard. It does not load the
old showcase's scenes, meshes, assets, or layout. It is not a released
game or a finished art pass.

The seeded landscape samples world coordinates instead of a fixed map.
A 2,816 m × 2,816 m streaming window contains at most 121 terrain
chunks. Near/far tessellations agree on shared edges, the camera is
rebased to the current chunk, and traveled chunks are discarded. This
is an effectively unbounded prototype within tested numeric limits;
it is not an assertion of infinite authored content or a 100×
playable-content milestone. The first-person controls follow the sampled
ground. Rivers and vegetation use the same coordinate system.

Serve the repository over HTTP with Three.js installed in
`demos/node_modules` (use the same dependency/preview arrangement as
the repository's other demos). Open `demos/infinite-frontier/` locally.

```sh
node demos/infinite-frontier/world-test.mjs
node demos/infinite-frontier/capture-frontier.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

The native test applies real Shift+W input, records the initial and
final terrain origins, and checks that streamed chunks get created and
disposed while the resident count stays capped. It does not deploy a site.
