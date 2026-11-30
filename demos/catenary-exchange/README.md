# Catenary Exchange · East Band 6

A static electrical-service yard using the Round 5 sight screen and
low cover meshes at their original archived centroids and yaws
(`project/layouts/e6-duel-cover.json`). The floor, nearby architecture,
cable bridge and static reels are local visual dressing. No new enemies,
collision, electrocution, gate logic, or native level placement.

WSC-MODULE-059 (Catenary cable bridge) and WSC-PROP-108 (insulated cable
reel) are editable in `kit.mjs` and exported as standalone GLBs.
The browser proof rechecks the archived pair line at 1.7 m and 3.1 m,
coverage and clear space at sampled aisle points, and crossarm headroom.

Serve the repository with Three.js 0.187.0 under `__brasswick_deps__`
and Playwright available. Set `CHROMIUM_BINARY` for local standalone
Chromium and optionally provide JSON `CHROMIUM_EXTRA_ARGS`.

```sh
node demos/catenary-exchange/bake.mjs http://127.0.0.1:5357/demos/catenary-exchange/
node demos/catenary-exchange/capture.mjs http://127.0.0.1:5357/demos/catenary-exchange/ /tmp/catenary-captures
```
