# Selvedge Window · West W1a Outfitter

An outdoor textile display for the West Outfitter, alongside its original oak counter. The seller can show hanging fabrics above eye-height details and keep small bolts close at hand on a low cart. The wood, brass collars, fabric patterns, fringes, spoked wheels and bolt windings are geometry or glTF materials, not external textures.

- **WSC-MODULE-103**: arched ash display with three independently modeled textile hangs.
- **WSC-PROP-162**: oxblood-stained ash handcart with spoked wheels, swan-neck pull, and six tied textile bolts.
- **Editable**: `build.py` constructs and exports the meshes in Blender; `study.mjs` fits them to the browser scene. This scoped commit adds no generated scene, temporary files, or original donor assets.

The pinned Rook Parade scene and kit are from art commit `5a0c37ecdda79b60b48501430566b54f895632ce`. See `pins.json` for nine archived asset hashes and two original source hashes. Run from the repository root, with those files at their normal paths. The checked-in art files do not change the donor. `prepare.py` recreates the derived preview entry and hides weapon stock from both comparison views. The original wall, oak counter, storefront, flowers and keeper anchors stay at their recorded placements. No player, doors, shopping, live layout, or real phone QA.

```sh
blender -b -t 4 -P demos/selvedge-window/build.py -- demos/selvedge-window/assets
python demos/selvedge-window/prepare.py
python -m http.server 5487 --bind 127.0.0.1
# In a second terminal, after linking Three.js 0.187.0 and Playwright 1.65.0:
node demos/selvedge-window/capture.mjs http://127.0.0.1:5487/demos/selvedge-window/ /tmp/selvedge-views
```

Link the dependency installation's node_modules at the repo root as `__brasswick_deps__` and in the demo as `node_modules`. Playwright can use an installed Chromium via `CHROMIUM_BINARY`; otherwise use its bundled browser. The three views use independent desktop and portrait compositions. The baseline uses the same arrival camera and hides only the two new assemblies. Exported Blender GLBs are independently loaded for the preview and the bounds/triangle counts. Fit checks compare floor hits through the original paving, test the reserved curbside aisle, and compare the first intersections on lines to the original stock wall.
