# Foundry Executioner

## Current playable procedural model

Open `/demos/forge-yard/?study=executioner&attempt=featured&skin=furnace` after running the local build below. This route draws the current armor, cloth, mask and moving relief plates in Three.js. The generated GLB supplies the animated rig; its older visible meshes are hidden. The route without `skin=furnace` remains useful for inspecting the legacy model and the original rig tests.

For the current playable model on keyboard and emulated touch, run these separately:

```sh
for device in desktop portrait; do
  CLEANROOM_DEVICE="$device" CLEANROOM_HERO=default CLEANROOM_SKIN=furnace \
    CLEANROOM_BELLOWS_RECOVERY=1 node demos/forge-yard/cleanroom-smoke.mjs \
    http://127.0.0.1:5355/demos/forge-yard/ "/tmp/furnace-$device" featured
done
```

### Current shape and attack warning

The visible body and its finishes are defined in `demos/forge-yard/executioner-furnace-body.mjs`. The editable pursuit and defeat animation sources are `rig.py` and `featured/build.py` under `demos/executioner-cleanrooms/`. The pale enamel brow sits over three cut-through vents. The short rust-red mantle, leather cross harness, tempered furnace shoulder and fitted rear steel are parts of the procedural body, not textures on the legacy shell.

During Bellows, the dark chest plates lift in sequence to show the recessed heat before the large shoulder shutters throw open. Both close on reset and defeat. This is a visual cue on the existing Bellows clock; it does not change the damage tick, ring, hitbox or dodge timing. Inspect it at normal fight distance and from the left flank. The smoke test samples the peak rendered opening during the attack, since the first read after a successful dodge may see the already-closed shutters on a slow GPU.

### Rigid draw batching
The current Three.js route groups rigid pieces by their immediate bone or pivot and material. The cape, apron, sleeve-clearance surface and live shutters remain independently animated. The inner material coordinates used for forge wear do not change. Use `&batch=none` to inspect constituent meshes, or `CLEANROOM_BATCH=forge` to explicitly assert batching in the smoke test. The group count measures submitted meshes, not hardware frame rate.

### Optional portrait clarity
On the current Three.js route, add `&portrait=clear` for a small, low drift that separates stacked fighters during the heat-pulse windup and dodge. The desktop and normal portrait routes remain unchanged. To exercise the option with real emulated touch, set `CLEANROOM_PORTRAIT=clear CLEANROOM_DEVICE=portrait` in the smoke command above.

## Original rig and construction notes

One character, not a new roster. The pale, damaged enamel masks the face; the weighted, bias-cut red mantle wraps across one shoulder, then gathers into a diagonal tail with a short edge on the exposed steel side. The pressed enamel brow and cheek plates close around an open, sloping eye slot. The raised nose keel and subtly offset cheek cuts make the ivory face read from the side-on fight camera as well as head-on. Forged shell plates use a neutral rubbed-steel finish with darker, warmer scale in the recesses and a narrow burnished edge. They stay separate from the charcoal hood and rust-red wool at the normal fight camera, without a lighting change or a visor glow. The breast shell overlaps at a lightly angled, burnished fold; it no longer leaves a wide open channel down the sternum. The raised brow creates a dark eye slit in profile. The upper pauldron hooks inward over the deltoid instead of floating out as a wide slab; the two shorter lames still articulate below it. The larger forearm guard is forged as a broad tapered shield and two short wrist lames. Rolled calf shells and rounded knee edges continue those shapes into the boot. Slim leather ties hold the open-backed shells to the gaiters, visible as the Executioner turns. The mantle is cut short over the forward shoulder instead of billowing over the arm. The split front drape is tucked under the belt, and its long pleat follows the knees during the stalk, ordinary strike return, and hit reaction instead of cutting through the greaves. The stalk now rolls the sole from heel to toe and maps the flat plant exactly to the Forge Yard stride distance, so the shoe stays put as the pelvis advances. A warm, broad fiber rim picks out the red weave at grazing angles while leaving the folds matte and dark head-on. A small collar fold lifts during the normal crossing strike only; it is held down during Bellows and in defeat. After the Bellows release, the iron bracer brakes below the chest and the mask dips before the guard returns. The cloth-side arm keeps its earlier path, and the feet and release timing are unchanged. The mantle, turned hem and stitches share an authored drag morph. The copper stitches are one draw part on the same chest binding rather than 37 separate parts. The shoulder yoke stays pinned while the loose hem trails steps, the flank turn and the Bellows release, then settles back. The morph returns to neutral in defeat so the floor-fitted fall stays intact. All finishes, including the albedo and tangent-space normal maps, are generated by the editable source.

In the original visible GLB (not the procedural body above), the exposed rear is a soot-dark, diamond-quilted linen jack rather than a rigid backplate. The pattern follows the cut of the original shell; seams, worn satin peaks and rougher valleys are baked at a compact 160 × 160. The belt reads separately as oiled auburn leather. Both use the existing meshes and draw submissions under the red mantle. The lower cloth gusset is tapered at the back under the belt, replacing the raised grey hip roll without changing pelvis or leg motion.

The original Visual Hull body proportions and 18 rest joints are retained. The featured guard plants staggered feet, tucks both fists around the head and chest, and lowers the hips before each advance. Closed Guard, Stalk and the two attack clips are reauthored. The strikes retain their original durations and gameplay hit timing. Bellows has a distinct high steel bracer and low red-side arm during the windup instead of raising both fists together. The longer shoulder windup and follow-through give them weight, and the apron swings around its belt to clear the lead knee. When hit, the near shoulder gives and the hips catch the weight before the guard closes again. On defeat the knees stall before the armor tips. Each boot drops at its own angle, and the bracing elbows and fists settle after the torso lands. The fall is fitted to the actual exported surface of the model, not a guessed box. Only this rival uses a soft ground projection that follows the boot and body joints instead of staying at the spawn root. In either step-turn the visor spots the flank first, then the heavier steel shoulder catches up. The original hip turn, footfalls, and turn timing are unchanged. One tapered, ridged steel thigh plate ties the exposed side to its greave while leaving the red apron unobstructed on the other side. The steel uses the existing baked finish and follows the original thigh joint. The equipment and garments are actual mesh geometry, not a composited render.

Build the source and open its opt-in Forge Yard fight:

```sh
BLENDER_THREADS=4 bash demos/executioner-cleanrooms/build-all.sh featured
npm --prefix demos/forge-yard ci
npm --prefix demos/forge-yard run build
python -m http.server 5355
```

Open `/demos/forge-yard/?study=executioner&attempt=featured&hero=base`. Verify movement, the telegraph, the timed dodge, defeat and restart against the playable camera:

```sh
CLEANROOM_HERO=base CLEANROOM_MANTLE=1 node demos/forge-yard/cleanroom-smoke.mjs \
  http://127.0.0.1:5355/demos/forge-yard/ /tmp/featured-executioner featured
```

To check rig and unchanged action parity, also build `visual-hull`, then run `node demos/executioner-cleanrooms/featured/check-glb.mjs demos/executioner-cleanrooms/visual-hull/attempt.glb demos/executioner-cleanrooms/featured/attempt.glb --featured-all`. Use separate desktop and portrait runs (`CLEANROOM_DEVICE`) on single-process Chromium.

Verify the actual 90° turn after stepping around the enemy during its attack telegraph:

```sh
node demos/executioner-cleanrooms/featured/turn-proof.mjs \
  http://127.0.0.1:5355/demos/forge-yard/ /tmp/featured-executioner-turn
```

Set `CLEANROOM_FLANK=left` to circle the other shoulder and reproduce the rear view.

To compare two builds against the armour-side upper-arm and forearm motion envelope, run `node demos/forge-yard/executioner-mantle-clearance.mjs earlier.glb candidate.glb`. This rough diagnostic uses arm capsules, not a substitute for checking the garment during the actual spar.

To verify the moving collar in the playable spar, add `CLEANROOM_TUCK=1` to the smoke test. The static GLB should stay under 6 MB; the builder automatically compacts only the localized collar mesh-normal deltas (per-component tolerance 0.0001). The dense-to-sparse conversion has a small separate test in `pack_tuck_normals_test.py`.

To verify Bellows recovery in the native spar, add `CLEANROOM_BELLOWS_RECOVERY=1` to the smoke test. When comparing staged exports, `node demos/forge-yard/executioner-bellows-return-proof.mjs earlier.glb candidate.glb` checks identical release poses and planted feet.

To check that batching preserves both poses of the moving seam, run `node demos/forge-yard/executioner-seam-batch.mjs earlier.glb batched.glb`.

To compare clearance of the waist cloth over the animated thighs and shins, run `node demos/forge-yard/executioner-apron-clearance.mjs earlier.glb candidate.glb`. The report is a sampled capsule diagnostic, not mesh-level collision.

To audit stalk sole contact against the room stride, run `node demos/forge-yard/executioner-stalk-plant-proof.mjs earlier.glb candidate.glb`.

For the lowered hands and open elbows during the featured approach, compare the previous featured GLB with the new one using `node demos/executioner-cleanrooms/featured/check-glb.mjs previous.glb candidate.glb --stalk-carry-only`. This checks that the rig, geometry, textures, feet, clip timestamps and every non-pursuit action remain unchanged.

For the taller approach pose, run `node demos/executioner-cleanrooms/featured/check-glb.mjs previous.glb candidate.glb --stalk-posture-only` and `node demos/forge-yard/executioner-upright-plant-proof.mjs previous.glb candidate.glb`. These verify unchanged game clip timing and flat-foot travel while the hip rises in the approach.

When changing the procedural boots, pass the earlier and candidate GLBs and body module paths to `node demos/forge-yard/executioner-pursuit-surface-proof.mjs earlier.glb earlier-body.mjs candidate.glb candidate-body.mjs`. This checks the actual visible sole surfaces over each planted step, separately from the skeleton proof.

Keep the generated GLB and review captures out of Git. The same builder reproduces them without proprietary dependencies other than the existing project rig and standard creative tooling.

## Procedural furnace body (opt-in)

The original rig and clip timings still drive the fight; the optional Three.js body generates all visible model geometry and materials at runtime. No Dunes assets are used. Open the same playable yard with `&skin=furnace` to compare from the normal fight camera. The three iron shoulder shutters physically rotate during Bellows and expose warmer insets; damage, movement, windows and inputs are unchanged. Without the skin query, the original appearance still loads.

```sh
CLEANROOM_SKIN=furnace CLEANROOM_BELLOWS_RECOVERY=1 CLEANROOM_HERO=base \
node demos/forge-yard/cleanroom-smoke.mjs http://127.0.0.1:5355/demos/forge-yard/ /tmp/furnace-spar featured
```

The staged Three.js encounter adds clerestory lighting and weathered flooring only to the opt-in route. The linked mail, rolled knee plates, cloth and worn surface response are generated in the browser from source. The original model stays available without the skin switch; the same spar timings and round reset are used for both. Use `hero=base` for local review without optional Walker costume exports.

The split crest, recessed enamel visor and exposed lead hand are part of the same replacement model. Pursuit carries the high lead hand and low furnace arm, with the same planted trajectory. Use `node demos/forge-yard/verify-open-advance.mjs previous.glb candidate.glb` to check the old plant paths and seven unchanged fight actions against the new export.

For A/B review, append `&angle=crest&light=skylight` to try the lower, more frontal desktop lens and cooler clerestory lighting. Only the skylight flag affects the portrait view. To reproduce those conditions in the native smoke test, set `CLEANROOM_ANGLE=crest CLEANROOM_LIGHT=skylight` on desktop or `CLEANROOM_PORTRAIT=clear CLEANROOM_LIGHT=skylight` on touch. Omit the flags for the default view.
