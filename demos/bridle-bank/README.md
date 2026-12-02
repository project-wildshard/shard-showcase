# Bridle Bank · West W10b riding oval

Two original independently reusable elements: a low limestone flax border and an ash tack rack with three draped saddlecloths and hanging leather. The sowing is seeded, and the drapes, materials and brass details are editable in `kit.mjs`. These are static meshes; they do not alter the course, scoring, timing, riding rules, start direction or the blank personal-best board.

The fixture uses exact original GLBs positioned according to `project/layouts/w10b-riding-start-cues.json` and `project/layouts/w10b-riding-course-study.json` at `9e7359d1d640306e2d81f81949b606fb6232fda4`. The local origin is (-80,0,-148). Track surface, open masonry and distant screen of trees are preview staging, not a redevelopment of the whole oval. Only new parts are exported. Each is reimported to check its bounds. See `proof.json` for route and board checks.

Serve with Three.js 0.187 at `/__brasswick_deps__/three` and five source cue/route GLBs and two tree prototypes in `project/` relative to the preview root. The two ring placements are clones of the same ring source. The exact seven file identities are below. From this folder run `node capture.mjs http://127.0.0.1:8058/demos/bridle-bank/ /absolute/output` with Playwright and optional CHROMIUM_BINARY and CHROMIUM_EXTRA_ARGS.

```
09433657315b4ea83550751d8769db15273a3be037ecd8e7fa3e1f71b3fdfd5a  w10b-first-ring-ahead.glb
7ecf9a3fb54edc8102e70cc31b8a9dd0a29b258ad1b7f6179f2f9d42c102b1ea  w10b-riding-lap-board.glb
784738b070cdf0d5b400355249d0b3f12697369064274433857b9793b5786774  wsc-module-010-riding-start-gantry.glb
33f381e232b215c9fa21e81ceb020212f092b8ca669b2fe76d9f1627a910ada9  wsc-prop-012-deciduous-tree-far.glb
d2cb7dd20b0ece91c20c08bf2ac735a0400ac7fffc985a479181e3f65accd5f9  wsc-prop-042-riding-timer-display.glb
55b6d449492bcdff75631b7c55e8b6a8211986552dd050e37c4a147758668813  wsc-prop-043-riding-ring.glb
43362bfe9c1673367c0065eef2eb88759564a69df379feb2f27dc140e9a699a6  wsc-prop-046-conifer-tree-far.glb
```
