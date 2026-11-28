# Foundry Executioner · silhouette checkpoint

One humanoid enemy, not a new roster. Design target: adult proportions and textile drape; curved, asymmetric forged plates; dark cloth and oxblood leather; a narrow refractory mask beneath the hood. The concept is a generated design reference, not a screenshot or 3D model. Compare the actual gray mesh against it from front, three-quarter, and profile before trying to sell detail with lighting. Prior robot yard designs are not the visual target.

`executioner-study.blend` is the live, editable Blender source for this checkpoint. `build.py` reconstructs the study from quad ring profiles, shell surfaces, cloth folds, and material node graphs. Body proportions, lead foot placement, drape anchor and helmet shaping are editable independently. There are no external textures or copied game assets. Filenames with “clay” and “steel” are actual Blender renders of the same study, not generated concept art.

```sh
blender -b -t 8 --python-exit-code 1 --python art/actors/foundry-executioner/build.py -- /tmp/executioner
```

**Not yet a game asset.** This checkpoint has no runtime export, rig, weighted joints or gameplay. Current gaps before a candidate review: face opening and mask shape, more asymmetric pauldron silhouette, garment continuity at elbows and knees, hands, fewer exposed mannequin-like transitions and readable material contrast at desktop camera distance. Material graph detail must survive baking and a real Three.js view; studio highlights are not the target. Validate motion with the gameplay camera, not just the studio orbit. No private reference screenshots included.

Second pass: the sleeves and trousers now use single connected mesh loops across each elbow and knee, the helmet has two fitted ceramic panels with a real slit, and the forged shoulder has three shaped plates instead of one bulb. Review the front three-quarter, a gray profile, and the smaller desktop-distance studio render. The latter is not Three.js or gameplay. Run `blender -b art/actors/foundry-executioner/executioner-study.blend --python-exit-code 1 --python art/actors/foundry-executioner/verify.py` to check the saved source. The raw procedural study still falls short of the target's textile/armor interaction, pose and material specificity.

The same fitted model now has an editable posing skeleton in `executioner-pose-study.blend`. The builder is `pose_study.py`. It binds five clothing surfaces with weighted deformation, while forging, boots and hardware follow individual bones. Frame 1 is rest; frame 25 is a single step/guard diagnostic with one sole touching the stage after alignment. It is **not** an attack, locomotion clip, foot-lock implementation or runtime export. The separate locally reconstructed underlay remains a sculpt reference only; it is not part of the animation scene. Both versions still need silhouette and material work to match concept.

Third fitting pass: wider stance based on the sculpt underlay, rolled plate hems, narrower apron tails, and revised boot soles and glove room. The local Three.js look viewer under `demos/executioner-look` tests the static posing source from different distances. Its regenerated GLB is 43,570 triangles, down from 137,648 at the same layout, and ~1.14 MB. The editable Blender skeleton remains separate; this export is a lightweight visual inspection only, not an animated import or final PBR atlas.

### Mantle cut candidate

`executioner-mantle-study.blend` is the editable fitted mesh and pose test for an alternate asymmetric silhouette. Rebuild through the same material and garment source with `blender -b --python-exit-code 1 --python build.py -- /tmp/mantle mantle`, then run `pose_study.py` on the resulting `executioner-study.blend`. It retains the steel pauldron, replaces the small opposite cap with two cloth pattern pieces, and binds the wrap across the chest and upper arm. The left sleeve intersects neither panel at the 25 sampled rest-to-guard frames following a conservative sleeve clearance pass. The initial uncorrected wrap intersected that sleeve. Check with `verify_mantle.py`. This is not a swept cloth solve, skin export, full outfit collision check, or combat proof.

### Planted step and strike diagnostic

`executioner-step-study.blend` retains the exact authored pose and keyed control bones for a single non-looping 61-frame action at 30 fps. Rebuild with `step_strike.py` on the mantle study, then use `export_motion_study.py` to export the sampled rig. Editable markers: rest, lift, plant, windup, strike and recovery. Behind the model, the two-link IK keeps the rear foot fixed, gives the right boot clearance while it swings, and holds the new front placement through the strike. See `step-contact-proof.json`. No target model, hit test, damage, AI, navigation, cloth solver, or full body collision.

### Return step alternative

`executioner-return-study.blend` keeps the same 61-frame planted strike, then
adds 30 frames: weight shifts back over the rear boot, the forward boot
lifts and returns, and the body and wrists settle back to their starting pose.
Rebuild using `step_strike.py` with `-- OUTPUT_DIR --return-step` from
`executioner-mantle-study.blend`. Use the same export script on the return
scene for the second GLB. This is one transition, not walk or turn locomotion.

### Split ceramic and darted leather alternative

`executioner-costume-study.blend` is a second cut of the same editable
weighted return scene, not a new actor. Run `costume_cut.py` on the return
scene to reconstruct it. The old shape remains in the original return
source. The alternate has a bent hood, an offset ceramic face, a reshaped
forged crest, and two separate apron pieces bound partly to the existing
thigh bones. No keys changed. The shortest cut sacrifices some apron length
to keep the material clear of the knees. It is a fit and silhouette study,
not a final material or full-body interpenetration check.

### Forged plate alternative

`executioner-forge-plate-study.blend` is the optional charcoal steel,
shoulder harness and throat mail shape experiment on the split costume.
Build the variant with `forge_plate.py`; use `verify_forge_plate.py` for
the sampled hood/plate clearance. All earlier keyframes remain unchanged.
This source is for the matched look test, not the current local combat
costume. See the [rebuild notes](../../../project/journal/2026-11-28-executioner-forge-plate.md).

### Connected glove alternative

`executioner-glove-study.blend` is the latest editable look on the forged
costume. Lower-finger lengths and taper can be changed in `glove_sculpt.py`;
the script fuses smooth volumes and normalizes the original digit weights
over the connected palm. The cuffs are unchanged. See [glove fit and browser
proof](../../../project/journal/2026-11-28-executioner-glove.md) for build
and opt-in local spar instructions.

### Stalk cycle and local chase

`executioner-stalk-study.blend` saves the rigid and skinned asset with
both the original planted strike and a distance-driven stalk action.
`stalk_action.py` returns to the same authored pose after one 1.152 m
cycle. See the [stalk test and rebuild notes](../../../project/journal/2026-11-28-executioner-stalk.md).

### Hit and defeat test

`executioner-reaction-study.blend` keeps the artist-editable stalk and
planted strike and adds a keyed recoil and one-knee defeat on the same rig.
The defeat variant is opt-in in the local Forge Yard. See
[the test and build instructions](../../../project/journal/2026-11-28-executioner-reactions.md).

### Recessed visor

`executioner-visor-study.blend` retains the same four actions and
rebuilds the two ceramic shells around a real opening. See the
[visor rebuild and sampling notes](../../../project/journal/2026-11-28-executioner-visor.md).

### Weighted cowl

`executioner-cowl-study.blend` binds the shaped hood to the existing head,
neck and chest joints. All earlier clips remain editable. See
[the cowl rebuild and anchor check](../../../project/journal/2026-11-28-executioner-cowl.md).

### Flank turn alternative

`executioner-turn-study.blend` keeps the same rig and adds two planted
90° turns. Use the [local flank test and rebuild instructions](../../../project/journal/2026-11-28-executioner-turn.md).

### Bellows Break

`executioner-bellows-study.blend` adds a seventh action on the same rig.
The alternate spar uses a fixed, readable heat ring and a single release.
See [the local build and measurement notes](../../../project/journal/2026-11-28-executioner-bellows.md).

### Formed boots

`executioner-forge-boots-study.blend` gives the same rig a reinforced toe
and fitted sole. See [the floor and material export checks](../../../project/journal/2026-11-28-executioner-boots.md).

### Oxide firecoat

`executioner-oxide-coat-study.blend` flares the front and rear woven
panels without changing the skeleton. See [the garment comparison and local
test](../../../project/journal/2026-11-28-executioner-coat.md).

### Gilled furnace visor

`executioner-gill-visor-study.blend` uses a fitted enamel brow, a physically
pierced slate-steel lower mask, and recessed dark backing; the original
eye slit remains open. See [the rebuild and clearance test](../../../project/journal/2026-11-28-executioner-gill-visor.md).

### Weighted Bellows animation

`executioner-weighted-bellows-study.blend` lowers the hips earlier and
braces one hand while the other gives a clearer cue. See [the matched
animation and local spar](../../../project/journal/2026-11-28-executioner-weighted-bellows.md).

### Draped shoulder

`executioner-draped-mantle-study.blend` changes the high front lap to a
diagonal cut and extends the cloth-side back shoulder. See [the matched
front/rear views and rebuild](../../../project/journal/2026-11-28-executioner-draped-mantle.md)
and [the five-method decision](../../../project/journal/2026-11-28-executioner-technique-decision.md).

### Head-led turn

`lead_step_turns.py` derives the two revised upper-body turns from the
editable draped-shoulder scene, leaving the seven-action setup and both
foot key tracks unchanged. See [the local turn build and proof](../../../project/journal/2026-11-28-executioner-leading-turn.md).
