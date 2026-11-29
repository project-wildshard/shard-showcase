# Cinder Loom (WSC-ENM-022)

New selectable Forge Yard enemy, not a variant of Lantern Relay. An amber
kiln floats inside a rotating bronze wheel with three independently hinged
porcelain shrouds. The load-bearing arms and vent bands are curved editable
surfaces; the renderer groups components per joint at export. The GLB
includes seven rigid joints, ground/weak/attack sockets, and distinct Idle,
Move, Turn, Windup, Attack, Special, Recover, Hit and Defeat clips.

Normal ring: damage occupies 1.34–2.81 m around the Loom; the center and
outside are safe. One special below half health reverses that cue, filling a
1.69 m center disc. Both shapes use the simulation's actual radii. The attack
checks a zone rather than mesh contact. Static cover and dodge immunity still
apply. Five existing variant rules can be selected; they are not five new
enemy models.

```sh
blender -b -t 4 --python-exit-code 1 --python scripts/blender/dock-loom/build.py
npm --prefix demos/forge-yard ci
npm --prefix demos/forge-yard run build
npm --prefix demos/forge-yard test
python -m http.server 5356 --bind 127.0.0.1
# Chromium available to Playwright, in a second shell:
node demos/forge-yard/loom-smoke.mjs http://127.0.0.1:5356/demos/forge-yard/
```

A scratch output directory can be passed to the Blender builder after
`--`. The portrait smoke confirms the hazard, safe center, reversed
special, and normal-input fight and reset. See `loom-proof.json` next to the
model. No physical-device or native shard proof.
