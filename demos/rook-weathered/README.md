# Rook Weathered · West W1a finish study

This layer changes materials, not positions or meshes. It uses separate repeatable
data textures for limewash, limestone and wood. Each holds color breakup, roughness
and relief. A world-space damp mask darkens the foot of vertical surfaces without
a sticker plane or a draw. The inherited geometry gives the main mortar seams;
the micro-relief does not replace them. Existing lighting and camera are untouched.

The WebGL shader hooks target Three.js 0.187. Use the same dependencies and serving
instructions as `demos/rook-sluice`, then run `python prepare.py` in this directory.
The script verifies the exact parent generator, its pins and the inherited landmark
source from art commit `7f3978fc55f56eecfcc65002e6ee8d932c05b2e4`. It writes two
disposable browser modules in this directory, without modifying the donor. No
external bitmaps or custom exporter are needed.

Open the study normally for the new finish or use `?mode=v500` for the exact older
look. `t=0..1` retains the same original route. With the local server and Playwright
available, run `node capture.mjs <local-url> <output-directory>`. The screenshots use
the full capture size. Internal raster scale is reduced only for draw-count checks,
which use the same camera/frustum and do not benchmark shader cost or native FPS.
