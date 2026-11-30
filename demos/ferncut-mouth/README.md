# Ferncut Mouth · West W9a

A local Hover Park-facing south cave approach at the archived W9a mouth
`[-200,0,74]`. Three.js regenerates the four original liner rings from
stations 43 through 60, using the cross-section from the tracked Blender
recipe. The outer cliff, ground, plants and water are editorial art, not
an extraction of the whole crag or an installed terrain cut.

WSC-MODULE-058 (Ferncut sandstone runnel) and WSC-PROP-107 (Ferncut trail
marker) are authored in `kit.mjs` and have standalone GLBs. The water is
a scene dressing layer, not part of the exported runnel.

Serve the repository with Three.js 0.187.0 available under
`__brasswick_deps__`, and install Playwright for the scripts. Set
`CHROMIUM_BINARY` for standalone Chromium and optional JSON
`CHROMIUM_EXTRA_ARGS`.

```sh
node demos/ferncut-mouth/bake.mjs http://127.0.0.1:5357/demos/ferncut-mouth/
node demos/ferncut-mouth/capture.mjs http://127.0.0.1:5357/demos/ferncut-mouth/ /tmp/ferncut-captures
```

Proof covers apron support and fixture clearance, liner floor height,
and sampled clear sightlines through the facade. It does not test the
mid-cave squeeze, physics, touch controls or a physical phone.
