# Clean room 05 · pattern-first storm courier

Original adult lean courier, source built independently and procedurally in Blender.
No downloaded art, imported base, textures, hair cards, body scans or existing Foundry mesh.

**Method:** normalized flat U/V cutting panels; front edges curve open toward the collar, six shell segments follow a shared dress-form cross-section, and adjoining edges meet at the same azimuth and shoulder/hem coordinates. Pattern draft samples are in `draft-panels.json`, and `build.py` contains editable piece, figure, seam/curvature and easing parameters. The sleeve volume is a graduated tapered tube with explicit exterior seam detailing; cuffs, trims, closures and hanging sash tails are distinct meshes. This is a pattern-mapped dress-form approximation, **not** solved cloth, a physically sewn or rigged garment, or UV maps for production.

Custom head is a continuous stacked-section loft with analytic cheek and nose profiles. Eyes are curved almond patches with flush amber iris surfaces. Hair is a cap and 14 individually shaped 3D locks; pale lock geometry is shared across all views. No skeletal articulation or facial controls.

Open `storm-courier-pattern.blend` and select one of the four named review cameras, or reproduce on a stock Blender installation:
```sh
OPENBLAS_NUM_THREADS=1 blender -b -t 2 -P build.py
python board.py
python verify-draft.py
python draft-sheet.py
python process-board.py
```

To see the input shapes independently of the finished character, open
`05-shell-draft.svg` or rerun `python draft-sheet.py`. This is an approximate
unwrapping, not a sewing pattern; no seam allowances, dart equivalence, or
production grading are implied.

V2 replaced protruding iris spheres with geometry seated against the eye
surface, rounded the hair sweep curves, muted their highlights, tapered
sleeve attachment points, rounded the trouser rise, and added a vertical
studio backdrop. Still a clean-room test, not production anime: no face
rig, cloth solve, sewn concept-to-pattern validation, fine hair breakup, or
joint-range testing. Current shape is intentionally a stylized neutral pose.

Visual review: the ivory standing collar/brass fasteners and sash read as
distinct costume pieces. The profile exposes the weakest part: circular
lock bases against a smooth cap look helmet-like; the visibly layered
sleeve attachment also needs a true shaped armhole. Before promotion,
blend hair roots into a shorter fitted scalp mass and replace the
graduated sleeve overlap with cut armholes and matching sleeve caps.
