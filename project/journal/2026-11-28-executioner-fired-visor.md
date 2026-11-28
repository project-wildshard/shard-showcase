# Foundry Executioner: fired enamel and a quiet helmet

In the close view, the old reflective helmet bowl read as a second cap above
the bone-colored brow. The existing helmet shell now has its own rough,
blackened material. Nothing on the rest of the body inherits that finish.
The fired brow has a warmer center and darker outer burn. Small bare steel
catches trace the physical openings in the lower face rather than brightening
the black backing or adding glow.

This is paint and finish on the original actor. The geometry, normal,
index and skin data of all 69 primitives remain byte-identical. Only two
paint streams and three material assignments or settings changed. The
prior eight animations and existing vent apertures are unchanged.

[Build the local profile](2026-11-28-executioner-complete-loop.md), then
compare `?study=executioner` and `?study=executioner&enamel=base`.

```sh
A=art/actors/foundry-executioner
D=demos/executioner-look
python "$A/verify_fired_visor.py" "$D/authored-rim-study.glb" "$D/enamel-study.glb"
node "$D/verify-tailored-exports.mjs" "$D/authored-rim-study.glb" "$D/enamel-study.glb"
node "$D/fired-visor-smoke.mjs" http://127.0.0.1:5355/demos/executioner-look/ /tmp/visor
node demos/forge-yard/executioner-profile-smoke.mjs
```

The WebGL compare fixes camera, forge lights and pose at close and wide
distances. The actual spar is local and separately checked on desktop and
portrayed in phone-sized Chromium, not a physical iPhone or release build.
