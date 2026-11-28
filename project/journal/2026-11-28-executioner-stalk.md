# Executioner distance-keyed stalk

The lead foot in the strike had a real plant, but the sparring opponent
used to wait for the player to walk up. The optional stalk variant can
now approach at 0.96 m/s. It uses the existing wardrobe and one authored
1.2-second gait on the same 34-bone rig, then blends into the planted
strike. The gait phase advances by actual simulated travel, not simply
the passage of time. In straight movement, the planted foot's backward
offset cancels travel until that foot lifts. The walk moves no world
position itself. A small keyed lift keeps the left apron off its knee.
Turning and cover slip are not validated.

```sh
A=art/actors/foundry-executioner
D=demos/executioner-look
blender -b "$A/executioner-glove-study.blend" --python-exit-code 1 \
  --python "$A/stalk_action.py" -- /tmp/executioner-stalk-study.blend
blender -b /tmp/executioner-stalk-study.blend --python-exit-code 1 \
  --python "$A/verify_stalk.py"
blender -b "$A/executioner-stalk-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- "$D/stalk-finish.glb"
(cd demos/forge-yard && npm run build && npm test)
```

Open the local Forge Yard with
`?opponent=executioner&recovery=step&costume=glove&gait=stalk`. It is an
opt-in and does not change the default roster or earlier local opponents.
The same bundle exports the gait and strike in one GLB. Visual sampling
now accounts for Blender's one-frame GLB start offset. Damage timing
and the gameplay disc are unchanged. This is not a full actor suite:
no authored hit, defeat, special or dedicated turning clips.

To repeat the local browser runs, use `executioner-stalk-smoke.mjs`.
The browser check only samples the fully blended stance region of
straight movement toward a stationary player, not an arbitrary chase
or every movement transition.
