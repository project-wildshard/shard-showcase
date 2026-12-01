# Watermark Spur
A maintenance turnout off East Band 3, near the exact first E13 Scrip chest anchor in Round 5. Keep the existing chest GLB, animation and orientation. The nearby screen and crate are art assets dressed at the archive transforms; the two simple cover walls are visual proxies. Leave the pack markers inactive. The new stone headwall, water channel and float column are on the opposite side of the turnout from the original 0.9 m approach.

- WSC-MODULE-063: Culvert headwall. Segmental masonry arch with a fixed iron grille and a survey plaque.
- WSC-PROP-112: Watermark float column. Rusted iron jacket, brass scale and stationary indicator strip.
- Editable geometry in `kit.mjs`, scene and poses in `scene.mjs`. Export and Chromium proof scripts use Three.js under `/__brasswick_deps__/three` on localhost.
- The receipt checks the original animated lid against conservative bounds of the new dressing, samples the 0.9 m front strip, and checks static turnout floor/clearance. No native payout, counter, player collision or real mobile device test.
