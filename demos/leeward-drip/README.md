# Leeward Drip · E9 Stormglass Yard

The runoff lives at the north eave of the original Stormglass stage. Two copper cup chains, wind-drifting droplet trails, floor ripples and a thin mist sit outside the inspection route. The four control origins, original drain cassettes, wall openings and weather backdrop are unchanged. Nothing feeds weather gameplay, collisions, fluid dynamics or the beacon state.

- WSC-PROP-122: copper cup chain GLB, 4.194 m long, 5,892 triangles, origin at floor datum. The upper bracket sits at the modeled eave height.
- WSC-VFX-001: seeded runoff recipe in `runoff.mjs`. Update it with `at(seconds)`; the same time gives the same drop and ripple phase. No GLB for the effect itself.
- The study accepts `?still&t=0.73` and respects reduced-motion settings. The six view captures check coherent phase changes, deterministic staging, and clearance separate from motion.

Install Three.js 0.187 and Playwright 1.65 in scratch. Expose its node_modules from the demo folder and from `__brasswick_deps__` and serve the root checkout. Open `demos/leeward-drip/?view=eave` (also `approach` and `detail`), run `node demos/leeward-drip/bake.mjs <demo-url>` to export/reimport the chain, or run `node demos/leeward-drip/capture.mjs <demo-url> <scratch-output>` for six frames and time/fit verification. Set `CHROMIUM_BINARY` and optional `CHROMIUM_EXTRA_ARGS` if not using Playwright's browser.
