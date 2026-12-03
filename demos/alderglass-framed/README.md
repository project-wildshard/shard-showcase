# Alderglass Framed · East Band 3

This is a matched camera study of the Alderglass west bank, not a change to
native terrain, combat encounters, or movement. Both cuts retain the original
14.8 × 16.4 m basin and its plants, world origin (180, 0, −187), camera,
exposure, terrain height along the 20 m walk and archived screen layout.
The framed cut changes the distant hills, outer ground color, sky and fog,
and places irregular mixed-height stands away from protected areas.

Edit the silhouettes and planting in `framing.mjs`; tune the near-bank
tints, camera and sky in `study.mjs`. `kit.mjs` is the unchanged basin source
from the earlier study. The shared screen JSON and GLB are not vendored;
use exactly `project/layouts/e3-screen-grid-proof.json` and
`project/layouts/e3-suspended-pillar-screen.glb` from art checkpoint
`9218f09f04ac599c5aa60ac9c65e4d6f2d512311`.
Check both against `pins.json` with `python demos/alderglass-framed/verify-pins.py`.

Serve the repository root, exposing Three.js 0.187.0 at
`/__brasswick_deps__/three`. Install Playwright in the local node resolution
path and run `node demos/alderglass-framed/capture.mjs
http://127.0.0.1:8073/demos/alderglass-framed/ /absolute/output`.
Pass the appropriate Chromium executable and Chromium argument JSON through
`CHROMIUM_BINARY` and `CHROMIUM_EXTRA_ARGS` if needed. The output has 12 screen
captures, 24 portrait film frames, and matched clearance/render counts.
The counts measure browser workload, not FPS. Keep generated captures and
duplicate fixture assets out of the art branch.
