# Copper Watch · E5b
East North Alarm Gate art study. Copper Watch is a clinker-brick maintenance gatehouse with asymmetric standing-seam copper roof and separately reusable Greyglass Watch Lantern. The house sits beside the full swept zone of the exact E5b moving leaves, not in the opening. The original animated donor is not modified; this demo presents sampled poses. Yard perimeter dressing and lighting are illustrative.

* WSC-MODULE-081: rebakeable gatehouse, including recessed masonry, vent, roof pans, and doors.
* WSC-PROP-138: wall-local lantern (negative Z faces out), emission baked into the GLB; browser illumination is staged.
* Tests: verify archival donor hash, check clearance against sampled moving leaves and aperture sample rays. No interlock, native collision, lock/alarm changes, stealth or deployment.
* Reproduce: Serve the repo root, install Three.js and Playwright (import map uses `/__brasswick_deps__/`), then run `node bake.mjs URL` followed by `node capture.mjs URL OUTPUT_DIR` on `/demos/copper-watch/`. Use `CHROMIUM_BINARY` for alternate Chromium installs.
