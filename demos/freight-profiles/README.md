# Freight Profiles · two alternatives to repeated cargo

The clean-room Highland Foundry review identifies repeated rectangular cargo profiles at long distance in Pallet Docks. These two original alternatives are modeled and compared in like-for-like cargo bays in the archived Copperline review slice. The clean-room game is a visual reference only; no model, image, shader, source, sentinel position, or gameplay was imported. No native integration is claimed.

- **WSC-MODULE-116:** rounded tank saddle and rail skid, deliberately lower than a square container.
- **WSC-PROP-175:** open sloped salvage pan, with irregular limestone rubble and strengthening ribs.
- Both origins are centred at grade, Y up in metres. Full editable Three.js source is in `kit.mjs`, fitted positions and tests in `study.mjs`; geometry exports in `assets/`.

Restore the pinned Copperline kit, scene and six donor GLBs at art commit `91a7c64ecc0a1d11f0ab96692d47fc535de5bbca`. No duplicate hosts or dependencies ship. Install Three 0.187.0 and Playwright 1.65.0, link external node_modules at repo root as `__brasswick_deps__` and from the demo as `node_modules`.

```sh
python demos/freight-profiles/prepare.py
python -m http.server 5498 --bind 127.0.0.1
# run in another shell
node demos/freight-profiles/capture.mjs http://127.0.0.1:5498/demos/freight-profiles/ /tmp/freight-profiles
```
