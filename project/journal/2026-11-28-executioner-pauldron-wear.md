# Foundry Executioner: wear along the actual shoulder edges

The shader's first pass used normalized height to decide where plates were
rubbed. That caught parts of the forged shape, but left a broad light patch
where this particular shoulder had no lip. The revised crest and flange carry
hand-selected boundary runs and a mask based on distance along the actual
surface. The brightest worn edge now follows the shaped steel instead of
an arbitrary height line.

Raised metal outlines looked like wire and introduced new cuff/glove contacts
during animated strikes, so they were discarded. This version adds only one
scalar point attribute to each of two existing pieces. The exported position,
normal, index and skin streams of all 69 primitives match the prior export
byte for byte. The same eight animation tracks remain bit-identical, and no
new geometry, image map, or lighting was added.

[Build the local profile](2026-11-28-executioner-complete-loop.md), then compare
`?study=executioner` with `?study=executioner&rim=base`. Both GLBs are built
by the same command. `&finish=base` still restores the previous steel finish.

```sh
A=art/actors/foundry-executioner
D=demos/executioner-look
python "$A/verify_pauldron_wear.py" "$D/settled-apron-study.glb" "$D/authored-rim-study.glb"
node "$D/verify-tailored-exports.mjs" "$D/settled-apron-study.glb" "$D/authored-rim-study.glb"
node "$D/authored-rim-smoke.mjs" http://127.0.0.1:5355/demos/executioner-look/ /tmp/pauldron-wear
node demos/forge-yard/executioner-profile-smoke.mjs
```

Matched WebGL inspection uses the same GLB, camera, lighting and pose for
both finishes. The local gameplay smoke covers the same fight on desktop
and portrait Chromium, not a physical phone or public playable deployment.
