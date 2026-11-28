# Foundry Executioner: a closer-hanging leather apron

The long front flap kicked out nearly 41 cm in front of the Blender
rig's origin. This cut brings the farthest point back to about 34 cm without
moving the attachment band. The short panel is also tucked in at the free edge.
They retain asymmetry, use quieter worn leather colors, and no longer make
such a large orange wedge in profile. Potential glove and outer plate contacts
near the right flank constrained which vertices moved.

The flatter first attempt touched the gloves in the right step-turn and
Bellows Break. The final fit introduces no new affected frames at 358
integer poses in the named contacts; the preexisting contact frames
still exist. It retains the original weights and eight exact exported
animation tracks. This is an authored fit, not live cloth simulation.

Run the [complete local setup](2026-11-28-executioner-complete-loop.md).
Add `&apron=base` after generating the comparison stages to see the old cut.
The one-command build recreates the latest character from the existing
editable source. To compare different checkpoints or open up the latest project
in Blender, add the `--comparisons` and `--save-sources` arguments.

The optional source directory below must be new; if it already exists with
the current build, reuse it and skip regenerating the comparison files.

```sh
A=art/actors/foundry-executioner
D=demos/executioner-look
art/actors/foundry-executioner/build_local_profile.sh --comparisons --save-sources /tmp/executioner-build
for variant in forged-stalk settled-apron; do
    blender -b "/tmp/executioner-build/$variant.blend" --python-exit-code 1 \
        --python "$A/sample_apron_contacts.py"
    blender -b "/tmp/executioner-build/$variant.blend" --python-exit-code 1 \
        --python "$A/sample_apron_rest.py"
done
node "$D/verify-tailored-exports.mjs" "$D/forged-hip-study.glb" "$D/settled-apron-study.glb"
node "$D/settled-apron-smoke.mjs" http://127.0.0.1:5355/demos/executioner-look/ /tmp/apron
node demos/forge-yard/executioner-profile-smoke.mjs
```

Captures show the exported model, not a concept render. The integrated arena
check is local desktop and portrait Chromium, not physical iPhone performance
or a public playable release.
