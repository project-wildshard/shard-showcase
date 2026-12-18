### Sera / Lark: selectable head study
Choose Lark in the face control, or Sera · Lark study in the featured buttons. Ember remains a separate preset. No concept pictures are part of the mesh or pigment.

The existing cranial case, ears, orbital aperture and bound neck remain compatible. The visible central cheeks, nose, lips and chin are a new continuous 6,340-triangle sheet with original positions coming from `larkSurface`, not a donor face texture. The 62 boundary indices stitch into the rig shell; the newly generated middle samples and winding are checked by `sera-lark-patch.test.mjs`. The iris focus, live head, neck, blink and expression hooks are retained. Upper lash strokes are bound to the deformed aperture. Hair and robes in the proof are existing equipment, not part of this face candidate.

Edit `sera-lark.mjs` for facial proportions and depth, `sera-lark-skin.mjs` for the local tissue and pigment, `sera-lark-eye.mjs` for lashes. Depth/pigment edits take effect directly. Only if changing XY/perimeter, run from this directory:

    node export-lark-boundary.mjs /tmp/lark-perimeter.json
    python rebuild-lark-face.py /tmp/lark-perimeter.json sera-lark-sheet.mjs
    node --test sera-lark*.test.mjs

Python regeneration requires numpy, scipy, matplotlib; the game needs only JavaScript and Three.js.
