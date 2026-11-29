# Main Street to the Paddock

A local eye-height art walkthrough from Main Street, across the Plaza, along Stable Lane and through Stable Gate to the existing paddock. The paved context includes the archival 72 m street and 40 × 40 m plaza; the camera takes a chosen 152.879 m route that starts partway along the street. Use **Walk / Pause** or the distance slider. No player simulation, native collisions, riding logic or deployment.

- `route.mjs` joins five archival circulation envelopes from the West Town and R02 source layouts. It tests a 0.9 m art-review corridor at 0.25 m stations; it is not a collision shape. Three actual vertical rays per station must hit one of the built road surfaces. Two lateral rays at the exact Stable Gate centre check the existing model's pier opening.
- `kit.mjs` adds WSC-MODULE-039, a chiseled roadside runnel with inset iron grate and wet basin, and WSC-PROP-085, a brass hoof-mark wayfinding medallion. Both parts are editable Three.js group factories and have exact browser-reimported standalone GLBs. The scene uses 36 runnels and five medallions.
- Tavern-scale merchant gables, market stalls, trees, tack porch, saddle stand, trough, feed bin, mounting block, rails and waymarkers reuse existing art. The R02 donor derives from the existing Blender recipe, and the lane uses its measured thresholds. Backdrop houses, pier surface courses and the exact walking line are this study's staging, not canonical placements. No Far East gameplay content is loaded.

## Rebuild and check

Run from repository root. Install Three.js 0.187.0 and Playwright 1.65.0 to a dependency directory, link it as `__brasswick_deps__` and `demos/stable-route/node_modules`, start a local static server, and run:

```sh
node demos/stable-route/capture.mjs http://127.0.0.1:5356/demos/stable-route/ /tmp/stable-route-proof
```

Set `CHROMIUM_BINARY` and optional JSON `CHROMIUM_EXTRA_ARGS` when using an external Chromium. The scripted desktop and emulated portrait passes check eight scene views plus Walk, Pause and the full-distance scrub. The 2 MB `r02-stable-frontage.glb` is the only copied donor; it is already in world space. Optional reconstruction with Blender 4.3.2:

```sh
mkdir -p /tmp/wildshard-r02-frontage
blender -b -t 4 --factory-startup --python-exit-code 1 --python-expr \
  "import runpy; from pathlib import Path; runpy.run_path('scripts/blender/west-scene-r02/stable.py', init_globals={'OUT':Path('/tmp/wildshard-r02-frontage')})"
```

Re-bake the two small original parts with `node demos/stable-route/bake.mjs http://127.0.0.1:5356/demos/stable-route/`. The script reimports each binary, checks bounds and writes `asset-proof.json`.

The expected source output is `stable-gate-frontage-art-WIP.glb`. Only the machine-readable export is tracked, not temporary .blend files.
