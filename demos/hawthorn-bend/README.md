# Hawthorn Bend
A West W7a meadow study from the start pad to the first grapple pole. The original pole and hook are extracted from the W08 Blender rebuild. The previous candidate landing bench remains at its archived center and height. The new stone boundaries and wind-shaped tree are editorial dressing, outside the tested approach. This is not a native grapple test or a production shard update.

- WSC-MODULE-062: four-metre dry-stone boundary, tapered top, variable ashlar courses.
- WSC-PROP-111: Windthorn, a leaning trunk with roots, forked branches, red fruit, and folded leaf geometry. No external textures.
- Both models can be edited in `kit.mjs` and validated through `bake.mjs`. Placement and screenshots: `scene.mjs`, `capture.mjs`. Serve from repo root, with Three.js mounted at `/__brasswick_deps__/three`, and run with local Chromium and Playwright.

To regenerate the static pole context, rebuild W08 with `scripts/blender/west-zip/build.py` and then open its `west-zip-route-editable.blend` in Blender and run `extract-pole.py -- demos/hawthorn-bend/w08-hook-one-pinned.glb`. The preset Blender scene is not retained; the repo build plus extraction script is the editable source. The static bench and the exact hook and starting positions come from the existing W7a files. Do not infer that this trial deck is installed natively.
