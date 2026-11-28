# Foundry Executioner: gilled furnace visor

The early mask looked like two pale chunks under a pointed hood, and the first angular prototype broke through the cloth. This option has a shallower hood peak, a formed enamel brow and a slate steel respirator with six real cut-outs and a separate recessed backing. The lower panel's openings are mesh topology rather than a texture. Same 34-bone rig and seven actions.

```sh
A=art/actors/foundry-executioner
blender -b "$A/executioner-oxide-coat-study.blend" --python-exit-code 1 \
  --python "$A/forge_gill_visor.py" -- /tmp/gill-raw.blend
blender -b /tmp/gill-raw.blend --python-exit-code 1 \
  --python "$A/fit_gill_visor.py" -- /tmp/gill-fitted.blend
blender -b "$A/executioner-gill-visor-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- demos/executioner-look/gill-visor-study.glb
blender -b "$A/executioner-gill-visor-study.blend" --python-exit-code 1 \
  --python "$A/verify_gill_visor.py"
```

The rebuild first fits the brow to the hood on the static frame, then checks the three upper/lower/hood pairs across 285 sampled poses from all seven actions, with no overlap in those pairs. Half-millimetre rest rays find three backed openings on either side. The renderer test compares the same face framing in two poses and the regular Forge Yard camera; it doesn't claim all-angles swept contact, physical phone, or production performance. The ignored GLB is 1,488,340 bytes. Browser scripts under `demos/executioner-look` and `demos/forge-yard` reproduce the comparison and optional encounter.

Local spar: `?opponent=executioner&recovery=step&costume=glove&gait=stalk&reaction=play&face=cowl&turn=step&special=bellows&boots=forge&coat=oxide&visor=gill`. Default game unchanged. No playable deployment.
