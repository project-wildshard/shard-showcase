# 2026-11-28: Foundry Executioner, first local spar

The weighted humanoid can now be selected by opening Forge Yard with
`?opponent=executioner`. This is an isolated, source-only combat study. It
leaves the regular roster and Breakwater unchanged. Generate the GLB from
the tracked Blender scene before opening the demo:

```sh
A=art/actors/foundry-executioner
blender -b -t 8 "$A/executioner-step-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- demos/executioner-look/strike-study.glb
(cd demos/forge-yard && npm ci && npm run build && npm test)
python -m http.server 5254 --bind 127.0.0.1
```

Open `http://127.0.0.1:5254/demos/forge-yard/?opponent=executioner`.
Move toward the opponent, let the glove land, then restart and dodge it.
The authored step winds up, hits at clip frame 41 and has one recovery.
The impact is a one-time gameplay disc calibrated around the posed glove
in horizontal space, not triangle contact. No hit damage occurs during the
windup, and a target can step out of the disc or dodge. The existing Forge
Walker and weapon controls are used to test attacking back.

The rival pivots but stays planted between attacks. Pursuit, a return step,
dedicated hit and defeat animation, special attack, and a physical phone
pass are outstanding. Do not use this pass alone as an art quality sign-off.

The normal Forge camera hid much of the rival behind Walker at this range.
The opt-in study uses a 63° side bias and the same camera fitter and field of
view. The default Forge and Breakwater cameras keep their earlier axis.
The browser check drives desktop keys and portrait Chrome touch events.

Proof on the same gameplay build shows one 18 HP hit, a separate successful
dodge with 120 HP remaining, and a victory by attacking back, at both
1280 × 720 and 402 × 874. The portrait run used Chromium stick input and
direct trusted touch taps at the visible buttons. Replay the scenarios
with `node demos/forge-yard/executioner-spar-smoke.mjs` and see
`demos/forge-yard/executioner-spar-proof.json` for scope.

### Optional weighted recovery

Export the new editable scene to a different file; leave the original spar
available for comparison:

```sh
A=art/actors/foundry-executioner
blender -b -t 8 "$A/executioner-return-study.blend" --python-exit-code 1 \
  --python "$A/export_motion_study.py" -- demos/executioner-look/return-study.glb
```

Add `&recovery=step` to the local spar URL. It does not affect the base
Forge Yard, and the strike tick and damage stay the same. The opponent gets
an extra second to shift weight and replant the front boot. An interrupted
recovery can still snap; authored hit reactions and locomotion are separate.
