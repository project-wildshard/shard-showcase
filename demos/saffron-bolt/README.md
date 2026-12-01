# Saffron Bolt · Brasswick plaza counter study

A dry-goods alternative to orchard, bread and herb trays. WSC-PROP-131 and WSC-PROP-132 are independent static props with procedural fabric geometry, handwoven pattern maps and shaped roll edges. No vendor, inventory or native level placement.

`kit.mjs` is the editable original. Yarn palettes, woven motifs, spindle profiles, hems and cloth deformation reproduce from it with no source textures. Use Three.js 0.187 and Playwright Chromium. Serve the art root over HTTP with Three.js reachable at `/__brasswick_deps__/three`; run `node demos/saffron-bolt/bake.mjs http://127.0.0.1:5357/demos/saffron-bolt/`. Then run capture from the repo root. The composition retains the actual Brasswick Plaza study shell, fountain and archived WSC-PROP-005 stall, including its original counter. It uses a single opt-in variant; existing scenes and products stay unchanged.
