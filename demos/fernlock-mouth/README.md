# Fernlock Mouth · W9a south exit

The W12 mockup shows a sunlit Rock, a warm cave opening and a small cache off the approach. This local art study uses the archived south mouth [−200, 0, 74] as its origin, faces the Hover Park side and borrows the approximately 15.255° descent from the W9a profile. The modeled tunnel stops before the squeeze; this is not the complete 60 m route or a native terrain cut. Existing lookout, conifers, rocks, wildflowers and cache are reused as visual context; only the cave-mouth position and lookout mount point are archival, not the new exterior shape or dressing.

- WSC-MODULE-044: a continuous irregular sandstone entrance liner and bore with vertex-colored strata. Local +Z faces out. Its last outer ring is the same vertex row used at the front of the scene's crag.
- WSC-PROP-092: a shield fern with arched fronds, individual folded leaflets and copper-olive tips, instanced 12 times.
- `kit.mjs` contains editable procedural meshes and materials. `bake.mjs` rebuilds the standalone models and checks exact GLB bounds on reimport. Scene-only procedural rock shading is not baked into the models; the colored strata are.
- `capture.mjs` checks three desktop and three emulated portrait views and 465 downward floor rays across the mouth and initial descent. Does not test ceiling clearance, crouching, collision, chest interactions, native terrain streaming or a physical phone.

Serve the repo root with Three.js 0.187 exposed at the `/__brasswick_deps__` alias and Playwright accessible to this folder. Run `node demos/fernlock-mouth/bake.mjs <study-url>` and `node demos/fernlock-mouth/capture.mjs <study-url> <output-dir>`. Optional `CHROMIUM_BINARY` and JSON `CHROMIUM_EXTRA_ARGS` select the browser.
