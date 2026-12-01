# Mica Fan
An original weathered schist outcrop and hardy spleenwort fronds at the foot of the Rock's W8b south approach, off the climb. Both standalone GLBs include editable Three.js recipes. The reviewed W8b geometry stays untouched.

Recreate the scene, from repository root:
```sh
t=/tmp/mica-fit
mkdir -p "$t"
blender -b -t 6 --factory-startup --python-exit-code 1 --python scripts/blender/west-climb-rock/build.py -- --output "$t/donor"
blender -b -t 6 --factory-startup --python-exit-code 1 --python demos/mica-fan/context.py -- "$t/donor/climb-rock-editable.blend" "$t/route" "$PWD/demos/mica-fan/w8b-context.glb"
```
The context runs the existing seven-node scramble builder, which removes old proxy steps only in memory, then crops the original shell, cave facades, lookout, south ground, north chimney, bridge and reviewed route. Don't commit the large donor scene or context cache. Run the standard local Three.js/Playwright server, then `node demos/mica-fan/bake.mjs URL` and `node demos/mica-fan/capture.mjs URL OUTPUT "$t/route/receipt.json"`.

Original three pitches, their grips, two cedar rests and summit sill are untouched. Three schist and seven fern placements sit on the retained ground outside the pitch envelope. The nearest bounding box to the sampled centerlines is 4.8378 m. 585 pitch samples and 42 rest samples exactly match their original hit, and 351 new transverse checks pass. No climb, mantle, collision installation or physical phone validation. The terrain coloring and distant hills are preview-only.
