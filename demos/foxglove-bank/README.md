# Foxglove Bank · W10b
A proposed meadow shoulder outside the West Riding Course, using the pinned W10b layout coordinates in Blender metres (X,Y,Z), converted to three.js as (X,Z,-Y). The original oval follows the r02 assembly script. The surrounding landscape outside the immediate project limits is illustrative, not surveyed.

- **WSC-MODULE-080**: editable 58 × 27 m meadow shoulder, low rounded landform with shallow swale and vertex-colored grass/soil transitions. Local southwest origin; placement in `kit.mjs`.
- **WSC-PROP-137**: five deterministic flowering stalks with modeled bells and leaf veins. Clump GLB; insert ground-locally, not in the ring lane.
- **Reproduce:** Serve the repository root over HTTP; make Three.js accessible at `/__brasswick_deps__/` and install Playwright for the scripts. Run `node bake.mjs URL` then `node capture.mjs URL OUTPUT_DIR` with URL ending in `/demos/foxglove-bank/`. Use `CHROMIUM_BINARY` if your browser is not in Playwright's cache.
- Art staging only. The design adds no horse, interactive gate, scoring, collision or playable deployment.
