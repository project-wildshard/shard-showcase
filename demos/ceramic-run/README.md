# Ceramic Run · East E03 static art study

Two standalone procedural assets around the archived Band 3 suspended pillar frame:

- WSC-MODULE-098: segmented roadside service raceway, with concrete margins, galvanized grate panels and dark channel walls. Two panels are left open to show the copper and teal details.
- WSC-PROP-157: static junction sculpture with six porcelain collars on each of two terminals, copper loop and teal stripe. No functioning component.

`kit.mjs` is the editable geometry and material source. The browser captures and exports the two GLBs independently, at their local pivots, reimports them and rejects changed bounds. The original E03 frame is not included in either export, and the review apron and silhouettes are not native placement. No timing, encounter, electrical simulation, collision or game files changed.

Serve with Three.js 0.187 at `/__brasswick_deps__/three`, and the exact historical `e03-pillar-frame.glb` at `project/` relative to the preview root. The original is linked in the existing catalogue section “Paired pillars and suspended screen”; verify 119,388 bytes, SHA-256 `f1a533ecd4413258e67f9a0e387b41e007b462e7a3aa6a81c05ee57ce1a3ae44`. See `proof.json` for frame/map reference anchors and measurements. From the demo with Playwright available, run `node capture.mjs http://127.0.0.1:8051/demos/ceramic-run/ /absolute/output` with optional CHROMIUM_BINARY and CHROMIUM_EXTRA_ARGS.
