# Executioner sculpted hands

The old model built each palm, thumb and finger as a separately attached
mesh. The alternate builds an anatomical section volume for each hand,
fuses the surfaces, and skins the result over the same palm and five digit
bones. Root-band weights are smoothed along mesh edges, rather than across
a nearby gap between fingers. A vertex dye layer shapes the faint darker
palm pad and seam; the two cuffs remain separate. No strike keys, bone
paths or damage timing changed.

```sh
A=art/actors/foundry-executioner
D=demos/executioner-look
blender -b "$A/executioner-forge-plate-study.blend" --python-exit-code 1 \
  --python "$A/glove_sculpt.py" -- /tmp/executioner-glove-study.blend
blender -b /tmp/executioner-glove-study.blend --python-exit-code 1 \
  --python "$A/verify_gloves.py"
blender -b "$A/executioner-glove-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- "$D/glove-finish.glb"
```

Use `?mesh=./glove-finish.glb&motion=return&inspect=glove&tone=localized`
in the look viewer. Use `glove-smoke.mjs` for matched wrist-centered
rest and strike views, and fixed Forge camera framing. The alternate
local spar is `?opponent=executioner&recovery=step&costume=glove`; the
prior looks and default encounter remain available. No playable
production deployment.

Each glove is one closed component, 3,600 triangles. All 91 sampled
Blender frames stay on the existing hand rig. The Blender proof reports
edge-length changes, not a full self-intersection test. Seam and anatomy
read better in close-up; the hands are still small at normal play distance.
