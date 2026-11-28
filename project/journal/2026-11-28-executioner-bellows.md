# Bellows Break

The optional full Executioner spar has a special attack distinct from
its planted strike. At 38 HP or below it can commit to Bellows Break
once. It lifts its hands, drops its weight, and casts a heat pulse into
a fixed amber ring. The ring previews the actual 1.36 m test radius
and stays fixed when Walker leaves. Standing inside the clear ring
costs 26 HP; walking out or timing a dodge avoids damage. The release
uses the same timed gameplay update as the authored pose.
A successful interruption before release cancels the move and still
spends its one attempt. Default Forge Yard is unchanged.

```sh
A=art/actors/foundry-executioner
D=demos/executioner-look
blender -b "$A/executioner-turn-study.blend" --python-exit-code 1 \
  --python "$A/bellows_action.py" -- /tmp/executioner-bellows-study.blend
blender -b /tmp/executioner-bellows-study.blend --python-exit-code 1 \
  --python "$A/verify_bellows.py"
blender -b "$A/executioner-bellows-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- "$D/bellows-finish.glb"
(cd demos/forge-yard && npm run build && npm test)
```

Open the local Forge Yard using
`?opponent=executioner&recovery=step&costume=glove&gait=stalk&reaction=play&face=cowl&turn=step&special=bellows`.
Serve the repo and run `executioner-bellows-smoke.mjs` to repeat hit,
out-of-area and touch dodge. The head, boots, armature and material
sources stay editable, and the generated seven-action GLB stays ignored.
The Blender test samples eight named garment pairs, not continuous
contacts or all materials. Digital touch testing is not a physical
iPhone pass. Not a production game deployment.
