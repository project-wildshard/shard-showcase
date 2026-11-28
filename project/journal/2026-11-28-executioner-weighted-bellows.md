# Foundry Executioner: weight before the Bellows release

This preserves the seven-action asset, mask and outfit. An early version kept both hands low and was harder to read. The selected option keeps the high hand silhouette and plants the other closer to the body. The knees coil earlier, the hips start 7.2 cm lower at authored frame 33 than in the upright version, and the body recovers from the release in a shorter settle. The pose reaches the unchanged release at frame 37. The two skinned feet keep their anchors within 0.01 mm in sampled Blender frames.

```sh
A=art/actors/foundry-executioner
blender -b "$A/executioner-gill-visor-study.blend" --python-exit-code 1 \
  --python "$A/weight_bellows.py" -- /tmp/weighted-bellows.blend
blender -b "$A/executioner-weighted-bellows-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- demos/executioner-look/heavy-bellows-study.glb
blender -b "$A/executioner-weighted-bellows-study.blend" --python-exit-code 1 \
  --python "$A/analyze_bellows.py" --python "$A/verify_bellows.py"
```

The matched WebGL viewer now supports `motion=bellows` including the previous version. Its duration, camera, rig and draw geometry are unchanged. Eight selected mesh pairs sampled through 58 Blender frames did not overlap; this does not certify swept collision, every pair, or a phone test. The generated GLB is ignored and weighs 1,488,352 bytes.

Local full spar with this option: `?opponent=executioner&recovery=step&costume=glove&gait=stalk&reaction=play&face=cowl&turn=step&special=bellows&boots=forge&coat=oxide&visor=gill&motion=weighted`. This swaps the motion, not the warning timing, damage or controls. Default game unchanged and no playable deployment.
