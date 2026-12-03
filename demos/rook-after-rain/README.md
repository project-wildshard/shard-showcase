# Rook After Rain · West W1a

Dusk relight on the 18.07 m Rook Weathered route. The cool procedural sky bank
and warm shop lighting use the same camera and exposure as daylight. A material
layer on the existing pavement gives wetness a broken silhouette. Highlights
are analytic approximations from three source locations, not reflections of
visible meshes. No separate surface geometry, rain simulation or new collision.
One existing shop lamp moved to the Sluice Court threshold.

To rebuild, retain the exact parent from art commit
`2cf1a95e92f80c9ea1ff7610ed93a7ebe7e22b27`. Run `python prepare.py` here to
verify the generator chain and emit the two disposable browser modules. Use
the same local HTTP and Three.js 0.187 setup as `demos/rook-weathered`.
Open this folder normally or with `?mode=v501` for the unchanged daytime control.
`?play` walks the original route; `t=0..1` fixes a camera pose.
Run `node capture.mjs <local-url> <output-directory>` with Playwright to capture
matched desktop and portrait views, same-floor probes, route render samples and
a six-second portrait sequence. The lower raster scale is for measuring draw
counts only; this is not a device frame-time benchmark or native weather.
