# Breakwater Harpoon and Bell Foundry Hammer

Two original Forge Yard tools, not skins: WSC-WPN-028 is a narrow swept harpoon with a trailing barb, off-center bronze runner and sea-glass fuller. WSC-WPN-029 is a short offset hammer with a turned bell die, recessed strike face and forged counterweight. Their readability depends on outline and exposed negative space, not emissive color.

Editable source: `scripts/blender/forge-roster/build.py`; to rebuild just this pair, run `blender -b -t 4 --python-exit-code 1 --python scripts/blender/forge-roster/build.py -- /tmp/forge-pair 028 029`. The two-joint weapon rigs export grip/tip sockets and Ready/attack clips. The yard equips both on Walker’s existing grip and uses the shared Thrust and Chop hero actions, not new character animations.

Local tuning: a 21-damage, 2.93 m thrust versus a 29-damage, 2.13 m chop. Those are arena rules, not measured collision geometry. Structural checks: 2,000 and 2,204 triangles, two clips each, all roster bounds unique. The 43-check local suite includes all 16 entries scoring exactly one hit per swing in its close-range scenario. No production playable deployment.

The exact exported pair was selected and fired using trusted touch in portrait Chromium (402 × 874). The harpoon's Thrust landed for 21; the hammer's Chop landed for 29. Both loaded the grip and tip sockets with no page errors. This is one close-range hit test each, not a full fight or a measure of contact/reach. See `art/weapons/forge-roster/bell-harpoon-proof.json`. The separate studio image uses the exact meshes under controlled Blender lighting.
