# Rock Lookout · valley approach

This midground study dresses the archived W9b Rock Lookout. Four differently oriented fields, fitted boundary stones and a dirt lane lead the eye toward the existing town. The terrain treatment is draped over the original rendered valley triangles, not over a separate stand-in height function. The original W9b bench, belvedere, plants, sky, terrain and path remain in both cuts. This is not a change to gameplay or native terrain.

## Reproduce
Restore the exact scripts from `demos/cairnlight-belvedere` at art `f6260b908da039c60d08a3829b8ede9a6a9938fb`, the three original `demos/rock-lookout` modules and the exact 11 GLBs at art `08d8760f881a7bcb5445299d1b472c2b8cbdc676` as listed in the Belvedere donor's `pins.json`. Copy those inputs into a disposable preview, maintaining repository-relative paths. Run `python demos/lookout-valley/prepare.py` to authenticate the donors and regenerate the module entry. Generated code and copies of inherited assets are intentionally not tracked.

With Three.js 0.187.0, Playwright 1.65.0 and WebGL2 Chromium, link the preview's `__brasswick_deps__` and the demo's `node_modules` to the installed dependencies. Serve the preview and use `demos/lookout-valley/?mode=original` or `?mode=yard`; run `node demos/lookout-valley/capture.mjs URL OUTPUT_DIR` for the four matched cuts and 24 portrait frames. Supply `CHROMIUM_BINARY` if required. The tested camera steps and geometry counts do not establish interactive speed or physical-device FPS. Edit field shapes, palettes, path and stone boundaries in `valley.mjs`.
