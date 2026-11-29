# East Gate · Stone Apron to Iron Road

A local W0a / M07 material and landscape study of the one East Gate
boundary in the showcase plan. Existing gate and industrial seam donor
meshes keep their staging scale and 8 m offset. A world X east coordinate
is translated to scene −Z for the review camera. This is not new native
layout, native collision, a combat encounter, or a public playable build.

- Original warm ashlar apron with off-center terracotta ribbons and no
  developer grid. Gritty asphalt and faded lane marks break beyond it.
- Original high and low shoulders with rough stone retention, curbs,
  metal drains and a two-layer ridgeline. Tracked shed, furnace, trees,
  lantern, banners and planter geometry provide context.
- Preserves a flat 12.5 m road terrain datum from z=28 to z=−110.
  The masonry jamb is narrower: the browser reads ~12.057 m between
  the actual staged tower bounds, with crown datum 6.245 m. Neither
  number certifies complete native path clearance.

Use the same external Three.js and Chromium setup as
[Brasswick](../brasswick-plaza/README.md). Also link
`demos/east-gate-verge/node_modules` to the external dependency directory:

```sh
node --test demos/east-gate-verge/terrain.test.mjs
python -m http.server 5356 --bind 127.0.0.1
# Separate terminal with CHROMIUM_BINARY set:
node demos/east-gate-verge/capture.mjs \
  http://127.0.0.1:5356/demos/east-gate-verge/ /tmp/east-gate
```

`?view=west` faces through the opening from the stone apron.
`?view=east` faces the road from beyond the seam. Both angles
are reproduced in desktop and portrait Chromium. All new shapes
and surface treatments are editable in the two source modules;
no new baked mesh or texture assets are required.
