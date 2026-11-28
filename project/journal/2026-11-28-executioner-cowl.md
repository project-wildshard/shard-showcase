# Fitted and weighted hood

The visor cut opened the face. The old hood still came along with the
skull as one rigid shell. The new cloth has a longer split on the mantle
side and a short cut against the shoulder steel. Skull, neck, and chest
drive different parts of one garment; crown follows the head, while the
collar stays supported by the chest. The shaped cloth surface and edging
are baked before skinning to retain the smooth hood in the browser.

```sh
A=art/actors/foundry-executioner
D=demos/executioner-look
blender -b "$A/executioner-visor-study.blend" --python-exit-code 1 \
  --python "$A/weight_cowl.py" -- /tmp/executioner-cowl-study.blend
blender -b /tmp/executioner-cowl-study.blend --python-exit-code 1 --python "$A/verify_weighted_cowl.py"
blender -b "$A/executioner-cowl-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- "$D/cowl-finish.glb"
```

A sampled patch at the hem follows the chest. Had that same geometry
kept moving with the head, it would differ by a mean 4.7 cm at the biggest
sampled wind-up. This is an anchor test on the existing action; it is not
a full cloth simulation. The close browser comparisons use the exact same
head anchors and lighting. The effect is subtle in the full scene.

Local spar opt-in:
`?opponent=executioner&recovery=step&costume=glove&gait=stalk&reaction=play&face=cowl`.
The previous visor and all prior variants remain available. No production
game deployment.
