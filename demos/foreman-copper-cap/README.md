# Foreman Copper Cap · C3 roof

Static East district catalogue study. Archive references: `project/layouts/c3-office-sector.json` and `project/layouts/foreman-roof-gold.json`. The original 8.5 m C3 roof, orientation, Gold placement and locator trim are preserved. This local Three.js view adds procedural weathering on the donor surface, service piping and an editorial industrial skyline. No native route, pickup, collision, or combat changes.

- WSC-MODULE-057: arched copper condensate hood with rolled seams and louvers.
- WSC-PROP-106: turned ceramic drip separator with bands, inlet and steel supports.

Both fixtures are editable in `kit.mjs` and exported as standalone GLBs. `finishes.mjs` and `scene.mjs` are separate scene treatments, not edits to the pinned donors. Proof covers two archived eye points against five centerline samples each and an 81-point sample grid under each fixture. It does not establish visibility from every court location or validate traversal.

Serve the repository with Three.js 0.187.0 under `__brasswick_deps__` and Playwright available. Set `CHROMIUM_BINARY` and optional JSON `CHROMIUM_EXTRA_ARGS` for standalone Chromium.

```sh
node demos/foreman-copper-cap/bake.mjs http://127.0.0.1:5357/demos/foreman-copper-cap/
node demos/foreman-copper-cap/capture.mjs http://127.0.0.1:5357/demos/foreman-copper-cap/ /tmp/copper-cap
```
