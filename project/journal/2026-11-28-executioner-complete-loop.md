# Foundry Executioner: opening the complete local study

`?study=executioner` activates the current opt-in local build. It does not change default Forge Yard; explicit feature flags can still be used for individual comparisons. The viewer is local only. With the comparison exports, add `&apron=base`, `&legs=base`, `&hood=base`, `&guard=base` or `&cloth=base` to step back through those fits. The Art Catalog shows evidence, not a hosted playable build.

From the repository root, regenerate the latest model and clip exports from
the editable Blender source:

```sh
art/actors/foundry-executioner/build_local_profile.sh
npm --prefix demos/forge-yard ci
npm --prefix demos/forge-yard run build
python -m http.server 5355
```

For the same-camera comparison GLBs and editable intermediate Blender files:

```sh
art/actors/foundry-executioner/build_local_profile.sh --comparisons --save-sources /tmp/executioner-build
```

Open `http://127.0.0.1:5355/demos/forge-yard/?study=executioner`. The proof runs `node demos/forge-yard/executioner-profile-smoke.mjs` against a local HTTP server with the Playwright Chromium environment. The model, scripts and animation files are editable in Blender; the exported GLB is ignored.

### Verified route

The Executioner approached naturally and landed the normal strike, reducing Walker from 120 to 102 HP. The player struck once, dodged the single Bellows Break pulse at 102 HP, then attacked through hit reaction and animated defeat. Reset restored both initial health values (120 and 57) and hid the win panel. The same end-to-end input route passed in desktop Chromium and in portrait Chromium with trusted touch. This is not physical-phone performance, a shipping game deploy, or a quality sign-off.
