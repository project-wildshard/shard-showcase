# Foundry Executioner: opening the complete local study

`?study=executioner` activates the current opt-in local build. It does not change default Forge Yard; explicit feature flags can still be used for individual comparisons. The viewer is local only. Add `&legs=base` to compare the earlier gait and thigh plates. Add `&hood=base` to compare the earlier fabric shape. Add `&guard=base` to compare the previous posture. To compare earlier cloth, also export the lead-turn Blender file to `demos/executioner-look/lead-turn-study.glb` and add `&cloth=base`. The Art Catalog shows evidence, not a hosted playable build.

From the repository root, build the selected actor from the existing editable source and matching turn script:

```sh
A=art/actors/foundry-executioner
blender -b "$A/executioner-draped-mantle-study.blend" --python-exit-code 1 \
  --python "$A/lead_step_turns.py" -- /tmp/lead-turn.blend
blender -b /tmp/lead-turn.blend --python-exit-code 1 \
  --python "$A/tailor_undersuit.py" -- /tmp/executioner-under.blend
blender -b /tmp/executioner-under.blend --python-exit-code 1 \
  --python "$A/fit_chest_harness.py" -- /tmp/executioner-tailored.blend
blender -b /tmp/executioner-tailored.blend --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- demos/executioner-look/quilt-study.glb
blender -b /tmp/executioner-tailored.blend --python-exit-code 1 \
  --python "$A/author_closed_guard.py" -- /tmp/executioner-closed-guard.blend
blender -b /tmp/executioner-closed-guard.blend --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- demos/executioner-look/closed-guard-study.glb
blender -b /tmp/executioner-closed-guard.blend --python-exit-code 1 \
  --python "$A/shape_seamed_hood.py" -- /tmp/executioner-seamed-hood.blend
blender -b /tmp/executioner-seamed-hood.blend --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- demos/executioner-look/hoodfold-study.glb
blender -b /tmp/executioner-seamed-hood.blend --python-exit-code 1 \
  --python "$A/fit_forged_tassets.py" -- /tmp/executioner-forged-hip.blend
blender -b /tmp/executioner-forged-hip.blend --python-exit-code 1 \
  --python "$A/author_guarded_stalk.py" -- /tmp/executioner-forged-stalk.blend
blender -b /tmp/executioner-forged-stalk.blend --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- demos/executioner-look/forged-hip-study.glb
npm --prefix demos/forge-yard ci
npm --prefix demos/forge-yard run build
python -m http.server 5355
```

Open `http://127.0.0.1:5355/demos/forge-yard/?study=executioner`. The proof runs `node demos/forge-yard/executioner-profile-smoke.mjs` against a local HTTP server with the Playwright Chromium environment. The model, scripts and animation files are editable in Blender; the exported GLB is ignored.

### Verified route

The Executioner approached naturally and landed the normal strike, reducing Walker from 120 to 102 HP. The player struck once, dodged the single Bellows Break pulse at 102 HP, then attacked through hit reaction and animated defeat. Reset restored both initial health values (120 and 57) and hid the win panel. The same end-to-end input route passed in desktop Chromium and in portrait Chromium with trusted touch. This is not physical-phone performance, a shipping game deploy, or a quality sign-off.
