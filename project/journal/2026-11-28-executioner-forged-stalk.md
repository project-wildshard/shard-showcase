# Foundry Executioner: fitted thigh lames and guarded stalk

The old brown flat patches were the visible portions of two intersecting
overlays. The new tempered plates are fitted against the trousers' cross
sections and placed on the existing thigh bones. Each side has two overlapping
curved lames with folded edges. The side with the lower lead arm is shorter
and thinner across the outside. The existing left glove also brushed the
old plate during the stalk. The new stalk places that glove ahead of the
body in a loose, lower guard rather than next to the thigh.

Across 358 integer poses the checked thigh pieces no longer overlap each
other, the left trousers or the left glove. The right plate still has
small underlying trouser contacts and a few belt contacts; nothing here
asserts garment simulation. In the 37 checked stalk poses, the altered
glove and cuff did not introduce a new affected frame in the named upper
costume pairs. The original ankle, foot, hip and right-arm tracks are exact.
The only intended key changes are seven left rotations in the existing
stalk action; relative arm position/scale GLB roundoff was below 4e-7.

## Open and reproduce

Use [the complete local setup](2026-11-28-executioner-complete-loop.md) and
add `&legs=base` for the older plates and gait. No change to default Forge
Yard combat, no physical iPhone test, no playable deployment.

The optional source directory below must be new; if it already exists with
the current build, reuse it and skip regenerating the comparison files.

```sh
art/actors/foundry-executioner/build_local_profile.sh --comparisons --save-sources /tmp/executioner-build
A=art/actors/foundry-executioner
D=demos/executioner-look
for variant in seamed-hood forged-stalk; do
  blender -b "/tmp/executioner-build/$variant.blend" --python-exit-code 1 \
    --python "$A/sample_tasset_contacts.py"
  blender -b "/tmp/executioner-build/$variant.blend" --python-exit-code 1 \
    --python "$A/sample_stalk_clearance.py"
done
node "$D/verify-tailored-exports.mjs" "$D/hoodfold-study.glb" \
  "$D/forged-hip-study.glb" --stalk-hands
node "$D/forged-stalk-smoke.mjs" http://127.0.0.1:5355/demos/executioner-look/ /tmp/stalk
node demos/forge-yard/executioner-profile-smoke.mjs
```

Browser inspection captures hold the camera and locomotion key samples fixed.
The local gameplay captures use the real normal approach, not a posed substitute.
