# Hazel Steps · spectator canopy

An open canopy over the original spectator terrace of the archived W4b Millstone Run study. Laminated ribs, muted standing-seam roof, iron joinery and four stone shoes are built from source in `canopy.mjs`; no vendor geometry, duplicate baked source or texture bundle. Seats, stairs, promenade, ramp, gate and pin anchors are all unchanged. Shadow samples use the original sun; the road and sightline checks apply to the preview only.

## Reproduce
Stage exact `demos/hazel-steps/{prepare.py,study.mjs,kit.mjs}` from art `8e1e9aeb29220f8da387c831d47a84db1cea2b02` and its original donors from `adee35c81625ef41f6910fb7f086fb71f363f18c`, as described in the Hazel Steps README and pinned in its prepare script. Preserve relative paths and run `python demos/hazel-canopy/prepare.py` in a disposable preview. The generated modules are not tracked. Use Three.js 0.187.0, Playwright 1.65.0 and Chromium with WebGL2. Add dev-only links at preview root `__brasswick_deps__` and this demo's `node_modules` pointing to the dependency directory.

Serve the preview root. Compare `?mode=original` and `?mode=yard`; `node demos/hazel-canopy/capture.mjs URL OUTPUT_DIR` records the two layouts and a short film with a spectator cut. Renderer figures are view-specific, not native physics, collision or real-device FPS. Edit the structure, panel palette and supports in `canopy.mjs`.
