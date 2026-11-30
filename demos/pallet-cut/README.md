# Pallet Cut
A static E8b world-art extension just beyond the +Z gap of the original round pit. The pit kit stays at its plan center (96, 0, −206), and all four original threshold lanterns stay put. A paver approach guides the eye toward the opening; the retired loading bay sits to one side with an iron hood, short parked chain and twin-roller guide. Two model recipes and reusable GLBs are supplied, not an operational crane or a production level change.

- **WSC-MODULE-061** Freight hood: curved corrugated roof panels, four posts, overhead running beam and fixed tackle.
- **WSC-PROP-110** Twin chain guide: low stone bed, bolted iron cheeks and machined rollers.
- Edit both in `kit.mjs`; scene placements, natural surroundings and shots are in `scene.mjs`. At the repo root serve HTTP with Three.js under `/__brasswick_deps__/three/`. From the root run `node demos/pallet-cut/bake.mjs <scene-url>` and `node demos/pallet-cut/capture.mjs <scene-url> <output-dir>` with Playwright/Chromium.
- The browser receipts check source hashes and positions, 5.6 m center-lane sample width, floor support, and two shoulder strips clear of the new assets. These are geometry checks, not measured character movement, native collision, or a phone run.
