# Broadside Press · Brasswick Commons

A hand press with a threaded screw and type bed, beside a rack of drying notices. It answers where the crowded Quest Board gets its paper. The Quest Board still uses the original model and the prior Commons layout anchor (world X −36, Z +17 in this art coordinate system). The three other fixtures retain their anchors and all twelve trophy frames remain empty. Local paving and street-front detail are for this art scene only.

- WSC-PROP-121: 2.41 m oak-and-iron screw press. The handle, screw and platen are static.
- WSC-MODULE-071: 2.36 m drying rack, reusable apart from the press.
- Source `kit.mjs`; look development and placement `scene.mjs`. Each standalone GLB has reimport proof.
- The proof samples the original forecourt approach and checks new mesh intersections. No quest interaction, working press, native traversal or real phone test.

Install Three.js 0.187 and Playwright 1.65 in scratch; expose its node_modules from this folder and `__brasswick_deps__`, and serve the repo root. Open `demos/broadside-press/?view=court`; other views are `workshop` and `detail`. Run `node demos/broadside-press/bake.mjs <demo-url>` for editable exports and `node demos/broadside-press/capture.mjs <demo-url> <scratch-output>` for six browser screenshots and approach checks. Set `CHROMIUM_BINARY` and optional `CHROMIUM_EXTRA_ARGS` if not using Playwright's browser.
