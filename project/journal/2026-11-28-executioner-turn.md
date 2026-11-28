# The Executioner replants instead of swiveling

The optional flank response has two authored 90° turns, left and right.
When Walker gets far enough around the side, the Executioner pauses its
approach, steps one boot and then the other, and hands the finished
heading back to the arena. One boot stays planted during the other's
swing. The opponent's world root does not translate during the turn.
The body rotation is baked on the rig, not a tween of the entire model.

```sh
A=art/actors/foundry-executioner
D=demos/executioner-look
blender -b "$A/executioner-cowl-study.blend" --python-exit-code 1 \
  --python "$A/turn_actions.py" -- /tmp/executioner-turn-study.blend
blender -b /tmp/executioner-turn-study.blend --python-exit-code 1 --python "$A/verify_turn.py"
blender -b "$A/executioner-turn-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- "$D/turn-finish.glb"
(cd demos/forge-yard && npm run build && npm test)
```

Opt in at
`?opponent=executioner&recovery=step&costume=glove&gait=stalk&reaction=play&face=cowl&turn=step`.
Approach until the strike starts, then strafe around either flank. The
browser check uses normal controls. The 90° turn is an authored option;
other headings use the earlier tracking, and blends/interrupted foot
contacts are not claimed as fully locked. The default roster is unchanged
and nothing playable is deployed.
