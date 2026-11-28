# Recessed open visor

The original mask had a dark seam between two thick plates; it read like
a blank wedge from the play camera. The alternative replaces those
surfaces with two shaped shells around an actual hole. The inner fabric
liner is visible through it. The opening pinches toward the temples.
The new hood hem pulls back from the jaw and follows the ceramic profile.
A vertex patina and a shallow scored line are baked into the asset, not
painted onto the review image. Nothing glows.

```sh
A=art/actors/foundry-executioner
D=demos/executioner-look
blender -b "$A/executioner-reaction-study.blend" --python-exit-code 1 \
  --python "$A/visor_recess.py" -- /tmp/executioner-visor-study.blend
blender -b /tmp/executioner-visor-study.blend --python-exit-code 1 --python "$A/verify_visor.py"
blender -b "$A/executioner-visor-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- "$D/visor-finish.glb"
```

Four straight rays spaced across the rest face sample
15–18 consecutive millimetres of exposed liner between the two ceramic
parts, versus 5–7 before. The test measures vertical samples, not
player visibility or a head-on imaging score. The matched browser
comparison uses the same head anchors, material mode, pose and lighting.
The opening reads best up close and is still small at combat distance.
No motion, attack or damage changed.

Use the local opt-in
`?opponent=executioner&recovery=step&costume=glove&gait=stalk&reaction=play&face=recessed`.
Previous looks remain unchanged. Nothing playable is deployed.
