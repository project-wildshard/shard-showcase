# Alderglass Basin · East Band 3

A 14.8 by 16.4 m shaped reclamation basin out of the original screen openings, existing entry strip and reserved circles in the Band 3 layout. Its clay bank, shallow water mesh, shale and three independent seed-grown riparian plants are editable in `kit.mjs`. Water geometry is static. This is a catalogue review fixture, not a native terrain or encounter change.

The local origin is world (180, 0, −187). The exact originals are the `project/layouts/e3-screen-grid-proof.json` fixture (Git blob `80f1c3a10c0372e63f2a8552a4920ea7e89c26d9`) and adjacent `e3-suspended-pillar-screen.glb`, both from verified art checkpoint `9218f09f04ac599c5aa60ac9c65e4d6f2d512311`. Put those files at those relative paths beside the served root's `demos/` folder; SHA-256 pins in `pins.json`. The unchanged originals and renderer dependencies are not bundled.

Serve the repository root using Three.js 0.187.0 at `/__brasswick_deps__/three`; with Playwright run `node capture.mjs http://127.0.0.1:8060/demos/alderglass-basin/ /absolute/output`. The program writes original GLBs, seven screenshots, reimport measurements and geometry samples. Distant land, ground outside the cut and lighting are just review staging. No physical traversal or water simulation is implied.
