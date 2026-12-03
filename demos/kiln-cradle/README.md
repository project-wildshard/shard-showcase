# Kiln Cradle · East E02 Copperline Yard

A ceramic dispatch load set off the East service lanes. Three ribbed, glazed ceramic forms sit in a steel cradle on timber blocks with capped fittings and sling webbing. Beside it is a low transfer trolley with cast handwheel, axle details and a forged U-grip. These are original static art props; the freight does not move and the fittings have no gameplay interactions.

- **WSC-MODULE-104**: reusable freight cradle with glazed cargo.
- **WSC-PROP-163**: low transfer trolley.
- **Editable**: `kit.mjs` builds both meshes and their embedded texture maps; `study.mjs` places them and measures the clearances. Both GLBs ship under `assets/`.

The scene adapter uses the original Copperline Yard `scene.mjs`, `kit.mjs` and six donor GLBs at art commit `91a7c64ecc0a1d11f0ab96692d47fc535de5bbca`. `pins.json` records their exact hashes. No edits or duplicate copies of the original scene or donors ship in this commit. These are local study coordinates, not canonical East Band 2 placement.

```sh
python demos/kiln-cradle/prepare.py
python -m http.server 5492 --bind 127.0.0.1
# In a second terminal, after linking Three.js 0.187.0 and Playwright 1.65.0:
node demos/kiln-cradle/capture.mjs http://127.0.0.1:5492/demos/kiln-cradle/ /tmp/kiln-cradle
```

Link the dependency installation's node_modules at the repository root as `__brasswick_deps__` and in the demo as `node_modules`. Playwright can use an installed Chromium via `CHROMIUM_BINARY`. Capture independently reimports the GLBs and compares their local bounds. Both original 40 m floor strips, the marked edge drain corridor and the original fixture footprints are checked. Three desktop and three portrait views, with arrival baseline. No runtime collision, challenge, mechanical test or physical phone playtest.
