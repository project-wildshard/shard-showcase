# Rook Parade · W1a Main Street shopfront study

The West street has two opposite open-front shop counters with different silhouettes: a tiled orange plaster front with a striped canopy, and a dark teal front with a green-copper soffit. This is a local exterior art slice, not the complete 72 m Main Street or native shop implementation.

The two frontage boxes follow the archived town plan in `scripts/blender/west-town/layout.mjs` (world X/Z; local X origin −64). Preserve the W1a keeper points at (−64, −3.5) and (−64, 3.5), with no spawned NPCs. The extracted original oak display counter retains the archived (−66.15, 0.056, 4.70) world anchor. Decorative stock, counter and forge tray are the existing tracked meshes. The additional nearby buildings and tree placements set context; they do not claim to reproduce the remaining town placement exactly.

- **WSC-MODULE-046**: 4.94 m ribbed cloth canopy with staggered scallops and curved wall brackets. The origin is the rear fascia, facing +Z.
- **WSC-PROP-094**: bronze rook relief, dark shield and chain loops. The origin is the plaque centre; the curved bracket is staged separately.

Both assets are rebuildable from `kit.mjs`. `scene.mjs` controls storefronts, textured paving, exterior dressing and instanced scenery. Serve repo root locally with Three 0.187.0 available under `__brasswick_deps__/three` and Playwright 1.65.0 as a package import. Optional `CHROMIUM_BINARY` names a standalone Chromium build.

```sh
node demos/rook-parade/bake.mjs http://127.0.0.1:5357/demos/rook-parade/
node demos/rook-parade/capture.mjs http://127.0.0.1:5357/demos/rook-parade/ /tmp/rook-captures
```

Six desktop and portrait Chromium views sample visual fit. The checker measures the reserved central ground ribbon and cabinet/fixture setback; it does not run native traversal, shop logic or iPhone Safari.

## Main Street to Brasswick Square

Add `?town` for the separate stitched view; the original three Rook Parade presets still work without it. The camera slider follows the central 25 m approach from the two shops to the square. Try `?town&view=square` and `?town&view=overview` for the other views.

The authored ground reconnects a nominal 72 × 12 m street and the archived 40 × 40 m plaza at world X −56. The obelisk uses the archived (−34, 0) position and the catalogue mesh; active shop lots and the stock counter keep their earlier placements. The basin offset, paving pattern, new market inlay, greenery and building backdrop are art direction, not additional archived positions. Animated-water source is reused from Brasswick Fountain Court; the captures hold its time fixed.

**WSC-MODULE-049** is a 1.56 × 1.07 m flush market threshold with copper double chevrons. Its origin is the top reference plane; inset the foundation instead of placing the whole asset on the walking surface. It has editable geometry in `west-stitch.mjs` and a standalone GLB.

```sh
node demos/rook-parade/bake-west.mjs http://127.0.0.1:5357/demos/rook-parade/
node demos/rook-parade/capture-west.mjs http://127.0.0.1:5357/demos/rook-parade/ /tmp/west-captures
```

The proof checks the camera route and visual frames in Chromium, not the full town plan, native collisions, physical iPhone, shops or gate traversal.
