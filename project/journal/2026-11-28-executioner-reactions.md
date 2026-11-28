# Executioner hit and defeat reactions

The opt-in stalk opponent no longer freezes or snaps directly to idle on
a successful interrupted hit. It changes weight through a short chest
recoil. At zero HP the authored defeat action lowers its head and brings
the left knee close to the floor. The win panel waits for the pose to
finish. Health and damage rules are unchanged.

```sh
A=art/actors/foundry-executioner
D=demos/executioner-look
blender -b "$A/executioner-stalk-study.blend" --python-exit-code 1 \
  --python "$A/reaction_actions.py" -- /tmp/executioner-reaction-study.blend
blender -b /tmp/executioner-reaction-study.blend --python-exit-code 1 \
  --python "$A/verify_reactions.py"
blender -b "$A/executioner-reaction-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- "$D/reaction-finish.glb"
(cd demos/forge-yard && npm run build && npm test)
```

Open Forge Yard locally with
`?opponent=executioner&recovery=step&costume=glove&gait=stalk&reaction=play`.
The ordinary Forge Yard and all other choices stay available. The optional
GLB packs the same rig and clothing with four clips: strike and return,
stalk, recoil, and defeat.

The right apron still touches its trouser in eight sampled integer poses
during defeat, down from 21 in the first version. Other named test pairs
stayed clear. This is not a continuous or full-body collision check; the
knee near the floor is an authored pose, not a physical collision.
