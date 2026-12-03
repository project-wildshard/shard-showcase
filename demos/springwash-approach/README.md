# Springwash Approach · W10b West riding oval

The Springwash washbay now has a pedestrian approach and a small waiting
recess. The existing 12 m riding lane, timer, lap board, rings, canopy,
trough and runoff apron stay in place. The thin gravel dressing does not
constitute new terrain collision. The benchmark compares the same camera
walk and exposure in both cuts, without changing riding or timing code.

Edit path, curb, waiting recess, seating and foliage parameters in
`courtyard.mjs`. The seeded source merges the stone, timber and grasses
into shared meshes. A hollow wash pail and distant meadow forms are also editable. The original v493 washbay source and assets are
not repeated here.

Use the three exact `demos/springwash-bay/` inputs from art checkpoint
`7ec731742474946fe256e5cdb6fdf2b55626827a`. Put the seven original GLBs
at the paths in that study's `pins.json` relative to the original demo
directory. Run `python demos/springwash-approach/prepare.py` to verify
all dependencies and generate the disposable browser entry.

Serve the checkout with Three.js 0.187.0 at `/__brasswick_deps__/three`.
Run `node demos/springwash-approach/capture.mjs
http://127.0.0.1:8074/demos/springwash-approach/ /absolute/output`
with Playwright and Chromium available. It writes matched stills, a
sequence of film frames, geometry samples, and render counts. This is
not a device FPS benchmark or a native horse-handling test.
