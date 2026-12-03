# Dock Register · E11c C1 Loading Yard

Two original reusable pieces: a formed, louvered side-bay air vent and a pair of enameled D1/D2 identifiers. The labels match existing dock names and do not indicate door state. Both pieces sit above or beside the existing openings; neither is a working mechanism.

`kit.mjs` is the full editable model and procedural texture source. The placard GLB contains both individually named signs, 2.35 m apart for selection; use one per dock with the measured placement in `proof.json`. The vent GLB is centered on its mounting plane. `study.mjs` loads the pinned original C1 host, both shutter poses, both relay strips, and eight apron pieces without copying any of those donor meshes into the commit. The three small pinned JSON files are unchanged archive receipts.

With Three.js 0.187.0 served at `/__brasswick_deps__/three/`, put the five pinned donor GLBs in `public/assets/wildshard-art/` and serve the repo root over HTTP. Run `capture.mjs <demo URL> <output directory>` using Playwright. Capture compares the same D1 camera with and without the additions, gives a separate D2 closed-pose view, checks both previous poses and the middle apron, and exports/reimports both standalone GLBs. This is a static art proof, not a native door or collision test, and does not change play or waves.
