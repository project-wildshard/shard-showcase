# Foundry Executioner: look, then turn

The two foot paths and rotation of the actor remain the same. The head starts to lead in each two-step turn and the neck and chest follow. With the same pose frame and camera, the difference is visible in the direction of the mask; it is not full live gaze tracking.

```sh
A=art/actors/foundry-executioner
blender -b "$A/executioner-draped-mantle-study.blend" --python-exit-code 1 \
  --python "$A/lead_step_turns.py" -- /tmp/lead-turn.blend
blender -b /tmp/lead-turn.blend --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- demos/executioner-look/lead-turn-study.glb
blender -b /tmp/lead-turn.blend --python-exit-code 1 --python "$A/verify_leading_turns.py"
```

The generation script and original editable Blender scene fully reproduce the derived clip; duplicating the Blender binary or GLB is unnecessary. Both clips finish at the same ±90° and have the exact same foot joint positions in all 50 integer pose comparisons. At authored frame 7 the right head faces about 42° from forward instead of 25°. Six named garment and armor pairs cleared those 50 samples; other blends/subframes remain untested.

The inspection viewer supports `motion=turn-left` and `motion=turn-right` for the original and new files. In the local drape spar, `&gaze=lead` selects the two changed clips, and `&lens=detail` can be used at the same time. No turn timing, AI, default or combat changes. No playable publication.
