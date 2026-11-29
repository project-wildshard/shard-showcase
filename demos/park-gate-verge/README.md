# Juniper Verge · Park Gate approach

A quiet W5a landscape slice, following the W07 mockup's sequence: warm paving and green verges open onto three cyan lanes, three orange kickers and the D7 walls. This is the approach and the three run-ups, not the whole park or a playable board demo.

- `kit.mjs` is the editable source for WSC-MODULE-041 (cast-stone rain garden, broken curb lip, gravel and curved sedges) and WSC-PROP-087 (cast stand with beveled enamel and brass direction inlays). Units are meters, +Y up; face of sign is +Z. `bake.mjs` produces their standalone GLBs and checks exact bounds after a browser reimport.
- `scene.mjs` pins the W5a lane layout from `scripts/blender/west-hover/assemble.py`: local X = world Z − 143 and local Z = −world X − 112. Existing 45 m strip meshes and 2.4 / 3.6 / 4.8 m kickers stay at archived offsets without rescaling; only the staging materials on the strips and walls change. D7 walls are staged at the two source offsets. The planted approach and tree positions are local art decisions, not canonical placement.
- `capture.mjs` checks six cameras, exact strip extents and kicker toes, and 865 downward paved-trail ray hits. The clearance measurement is against the new cell and wayfinder bounds only. No native collision, drainage simulation, hoverboard mechanics, or physical-device verification.

To rebuild, provide Three.js 0.187 at the root `__brasswick_deps__` alias and Playwright accessible to this directory. Serve the repo root over HTTP; then run `node demos/park-gate-verge/bake.mjs <study-url>` and `node demos/park-gate-verge/capture.mjs <study-url> <output-dir>`. Set `CHROMIUM_BINARY` and JSON `CHROMIUM_EXTRA_ARGS` to use a non-default Chromium build.
