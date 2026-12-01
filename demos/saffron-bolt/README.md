# Saffron Bolt · Brasswick plaza counter study

A dry-goods alternative to orchard, bread and herb trays. WSC-PROP-131 and WSC-PROP-132 are independent static props with procedural fabric geometry, handwoven pattern maps and shaped roll edges. No vendor, inventory or native level placement.

`kit.mjs` is the editable original. Yarn palettes, woven motifs, spindle profiles, hems and cloth deformation reproduce from it with no source textures. Use Three.js 0.187 and Playwright Chromium. Serve the art root over HTTP with Three.js reachable at `/__brasswick_deps__/three`; run `node demos/saffron-bolt/bake.mjs http://127.0.0.1:5357/demos/saffron-bolt/`. Then run capture from the repo root. The composition retains the actual Brasswick Plaza study shell, fountain and archived WSC-PROP-005 stall, including its original counter. It uses a single opt-in variant; existing scenes and products stay unchanged.

For the fit check and six native-size captures, run `node demos/saffron-bolt/capture.mjs http://127.0.0.1:5357/demos/brasswick-plaza/ /tmp/saffron-bolt`. For manual viewing, open `demos/brasswick-plaza/?textile=counter&t=1.85` (alternates: `court`, `weave`).

The fit test checks the exact counter donor SHA and 117 underside-to-plank samples per pad. Intentional gaps between the plank faces account for the unmatched samples. The rack and frame meet the donor with a 2 mm tolerance and occupy only the counter. It also checks 190 front apron segments for interference by the new art and confirms the no-variant URL still uses the unchanged stock. The 3D render is a browser art stage only.
