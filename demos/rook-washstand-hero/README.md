# Rook Washstand · hero candidate 01

Work-in-progress procedural Three.js rebuild. This candidate is not a review pass, a catalogue promotion, a native-game change, or a replacement for the existing WSC IDs. It pits the archived washstand and its original flow against a new cut on the same dated Rook street and Sluice Court background. Lighting, camera rail and original datum are shared. The K2 comparison also shares the two recessed storefront panes. `&context=legacy` restores the opaque storefront and disables the damp-paving decal; this query does not revert the hero geometry or stone materials. The browser effect is authored motion, not fluid simulation.

## Reproduce from Git
1. In a disposable preview root restore `demos/rook-after-rain` at `ec595165edeef9ccf84dd9a84cfdcb751241f56b` and its exact nested pinned donors and dependencies under their existing paths. Restore only the old `demos/rook-washstand/{kit,water}.mjs` at `d6bc4facdc0a3dec64236a002dbafbdde5aeaf64`; those are the unchanged historical control. Keep the original readme and source on their branches.
2. Run `python demos/rook-washstand-hero/prepare.py`. It verifies `pins.sha256` and generates only local bridge files. Use Three.js 0.187.0 and Playwright 1.65.0. Link external node_modules at `__brasswick_deps__` under the preview root and in this demo. Serve over HTTP and open this directory with `?take=original` or `?take=hero`. A shared daylight comparison is the default; `&dusk` is an optional scene check, not the scoring reference. `&ground=legacy` restores the K2 paving, plaster and light while preserving your fixture selection.
3. Run `node demos/rook-washstand-hero/capture.mjs URL OUTPUT` under Chromium/WebGL2 (set `CHROMIUM_BINARY` and `CHROMIUM_EXTRA_ARGS` when required). Captures both original and candidate motion in portrait, paired walk frames in both layouts, and an inspection cut. `t=0..1` selects fixed camera position. Captures use synthetic perspective review cameras, not native movement, and render counts are not physical-device FPS.

`hero.mjs` owns geometry, wall-mounted pipe and drain; `materials.mjs` owns stone and patina; `flow.mjs` owns animated jet, impact and drain. `court.mjs` owns the view-dependent storefront window interiors (box and cylinder intersections, not a texture pretending to move), and a shallow optical-only pavement contact/water mark for the candidate; neither alters the pinned floors or collisions. K2 adds sill attachment, recut fluted feet, forged repair staples and height-aware tool and mineral traces. `study.mjs` verifies envelope, original footprint support and route margins. Don't commit copied donors, renders, compiled modules or Cratefall reference photos. Preserve the actual archived geometry and existing catalogue IDs. Do not promote until the quality gate passes.


## K3 context study

`setts.mjs` builds the original seeded paving courses in the browser. Street and sidewalk aggregates have separate tile scales; the coping uses its own narrower masonry courses, retains the archived breaks over the drain grilles and softens the seam against the walk. Color, height and surface marks are authored separately; these textures are visual relief, not tessellated geometry. `limewash.mjs` is the Rook frontage's wall finish. A more oblique key light tightens shadows from actual scene geometry. Both fixture cuts share the lighting and these materials. The 18.07 m path, floors, archived building, mounts, grille openings, fixture placement and dress geometry stay in their original areas. Compare K2 versus K3 at the same pose with the legacy query above, rather than treating both changes as the new fixture alone.

If a cold software renderer needs time to compile, wait for document readiness (the capture allows up to 100 seconds after navigation). Run hardware and native traversal checks separately. This is still a draft, not part of the ten-piece total.

## K5 basin and water

The candidate's apron has been reprofiled as a dressed stone surface with a continuous rolled lip, small chipped breaks and a more legible wall mount. Broad mineral bedding, asymmetric iron staining and a localized wet tide line replace uniform stippling. The same water volume and fixed inlet, impact and drain now use a local two-dimensional sill-and-mullion reflection proxy, disturbed by animated ripples. It's an authored optical approximation; it does not render a second scene or assert true fluid dynamics. Existing cloth, shop, lights, paving, archive controls and review camera are unchanged from K4. This is still a procedural candidate, not a published gameplay asset or a quality-gate pass.

## K6 stonework and local light

The two shop foundation courses use 48 irregular stone faces with slightly chipped edges, face relief and damp joints, staying inside their archived placement. The original wall remains available with `&footing=legacy`. A small caged municipal lamp is fixed to the existing bay. Its daylight fill is deliberately faint; `&light=rain` selects the blue-hour lighting study and anchors the brightest pool near the washstand rather than the neighbouring counter. `&light=legacy` restores K5 lighting; combine with `&footing=legacy` for the exact K5 daytime context. The new light has a visible screen and bulb, no halo sprite. No change to navigation, grading or collision.

Run `node --preserve-symlinks demos/rook-washstand-hero/proof-geometry.mjs` (Three.js installed in the preview root) to verify the narrow service-lamp bounding box and all 48 stone faces. Captures default to 4 fps for small hourly progress clips; set `ROOK_FILM_FPS=12` or `24` for fixed, usable portrait comparison footage with longer timeouts. These are rendered comparison settings, not measured runtime FPS.

### K7: localized wet pavement and planted tubs

`?light=rain&herbs=study` is the K7 study. Add `&runoff=legacy` for the same
lighting and foliage but the older broad dusk ground treatment. K7 changes the
south pavement shader in place: no decal planes, moved floors, new occluders or
reflection camera. Four damp areas and broken curb runoff use a tinted projection
of the nearby windows and lantern rather than a scene reflection. The two existing
tubs can use original Three.js foliage/stems in place of their old filler;
`&herbs=legacy` retains the old planting. Interior paving, structures and route
are still pinned.

### K8: daylight stone, clerestory, and recessed work bay

Use `?take=hero&herbs=study&quarry=beds&frontage=clerestory&workshop=depth`.
Remove any one of the last three switches for its same-lighting control.

- `quarry=beds` adds procedurally tilted limestone bedding through the carved
  washstand, with matching colour, grain relief, and roughness.
- `frontage=clerestory` adds two unequal upstairs openings, shaped sills and
  brackets above the existing sign and route.
- `workshop=depth` replaces the flat backing behind the counter with a local
  cut in the visual shell. The bay includes real opaque rear and side walls,
  an anvil and tool silhouettes, a banked rivet forge, and one warm interior
  light. The existing front counter stays fixed and the opening is not walkable.

These are original procedural studies in the same street. The default archive,
building exterior bounds, collision and navigation are not widened or rerouted.
They are not a public release or an independent quality pass.

### K9: small stone courses and internal bellows

Add `&courses=worn` to the K8 daylight URL for authored pedestrian setts
(~17×15 cm) and wider street setts (~20×19 cm). Separate color and relief maps
follow the offset beds, broken corners and narrow joints rather than scaling
the old polygons. The same mesh heights, drainage, corridor and archived
fixtures remain in use. Removing the switch restores K8 paving.

Add `&bellows=motion` with `&workshop=depth` for a small hinged oak-and-leather
bellows on the inner side of the bay. It operates on a fixed 2.65-second loop
linked to a modest rise and fall in the forge bed light. The player cannot use
it, and no new gameplay state, access, collision or flame particles are added.
Add `&play` for the guided walk and motion, or use the deterministic capture script.
The whole 32-pose sweep is checked within its internal rack. Either feature
can be disabled independently to isolate the visual change.

### K10: fitted, worn oak workshop counter

Add `&counter=joinery` to the full K9 daylight URL with
`&frontage=clerestory&quarry=beds&workshop=depth&courses=worn&bellows=motion`.
Seven hand-fit boards, a three-plank top, rails and tapered iron straps sit
inside the original counter's visual footprint. Grain follows each board;
knots bend the grain, the foot has a dampening band, and small bevels catch the
light. The original backing, counter center, room access and collision remain
fixed. Omit the option or use `&counter=legacy` for the exact K9 face.

The original procedural source is `counter.mjs`, installed in the archived
street only by `prepare.py`. No texture files, external models or generated
bridge files are needed for this overlay. It adds two batched visual meshes;
standalone geometry is 2,608 triangles. This is an unpublished prototype,
not a quality pass or a native phone performance result.

### K11: recessed western display

Add `&recess=trade` to the full K10 daylight URL. One flat placeholder pane
becomes a non-walkable, 1.35 m-deep trade recess. Its segmented stone arch,
beveled cut returns, parked green shutter, cloth and lathed ceramics are
procedural Three.js source. Original casing/sill datum, shop extremities,
exposure, camera, adjacent panes and the route stay fixed. An open serving
recess replaces one of the four decorative panes; it does not add gameplay.
Remove the option or use `&recess=legacy` to recover the old window.
No borrowed assets or baked textures are required for this module.

### K12: a smaller hand-painted shop sign

Add `&sign=handpainted` to the full K11 daylight URL. The large fascia is
replaced by three fitted painted boards, a hook-and-feather trade mark and
plank-mounted rivets. The visible face is roughly 3.54 × 0.76 m rather than
5.92 × 1.16 m. The three existing sign-wash fixtures above it have lower
intensity in this case, so the warm workshop opening and washstand hold
attention. Their positions, street and workshop lighting, camera and route
are unchanged. The switch is visual only. Omit it or use `&sign=legacy` to
recover the K11 sign and its lamp setting. No external fonts or graphics.

### K13: plaster and a fitted upper-storey frame

Add `&upper=frame` to the K12 daylight scene. The upper storey gets a
less saturated mineral plaster finish, eight fitted oak uprights, diagonals
with non-repeating joints, two rails and peened fixings. Grain follows the
direction of each beam. The two archived clerestory windows, smaller fascia,
lower storefront, route and scene light are not moved or relit. This switch
replaces the old decorative diagonals only in the proof scene. Omit it or use
`&upper=legacy` for the K12 finish. No downloaded textures or mesh imports.

### After-rain reflection trial (K14)

Extend the K13 query with `&light=rain&pool=planar`. Use the same query without
`pool=planar` for the old painted reflection, or omit both flags for the dry
K13 route. This is an opt-in study, not a change to the catalogue or traversal.

`planar-puddles.mjs` renders the reflected world once into a clipped 512×320
target, only when the southern puddle bounds are in the camera frustum. The
reflected camera excludes distant geometry and keeps nearby lights and meshes
which overlap the shop frontage. No
decorative reflection plane is added to the scene. The standard pavement
material samples the reflection inside four irregular, shallow depressions;
animated ripple distortion breaks up the image near the drain.
The real pavement is hidden from the reflection pass to avoid feedback.
`rendererStats()` reports the main and reflected draw counts separately; those
counts and the captured phone layout are not measurements on a physical iPhone.

Recorded in `rain-proof.json`: 29 poses per layout, 847 unobstructed clearance
rays each, and pixel-identical dry and legacy-rain opt-outs at four desktop
camera poses each. Against the full reflected pass, all four checked desktop
views are pixel-identical with the local cull, while peak reflected calls
drop from 332 to 246. Portrait adds up to 212 reflected calls. Keep this
off by default; the visual and runtime tests do not clear the release gate.

### Masonry wash niche (K15)

Add `&washbay=arch` to the K13 query. The absent window pane and two
rectangular cutouts leave a measured recess behind the existing basin;
this is a closed public wash bay, not a walk-through door. The adjacent
forge, clearance route, washstand, footprints, flow and surrounding fixtures
remain unchanged. The source module makes the cut stone, inlet seat,
backing courses, local iron fitting and masonry transition procedurally.
This is an optional in-game art study, not a catalogue publication.

`niche-proof.json` records the 29 poses per layout and the four exact
off-state render matches. The original route passed all 847 clearance
rays in both layouts with the niche on. The physical rear seat is
approximately one metre behind the front jamb by the included rays.

### Hand-laid courtyard pavement (K16)

Add `&courtstone=flags` to the K15 daylight query for an original, physically
beveled flagstone apron below the basin and forge. The stones are procedurally
clipped to a 14.03 m by 2.36 m region, with uneven faces, mitred edges and a
separate lime grit bed. The new dry gutter material uses the original mesh
cuts, leaving its grille openings. The apron stops at the existing gutter.
It is visual-only; no route or collision surface is changed. Dusk and rain
keep their previous pavement and reflection options.

`flags-proof.json` records the geometry bounds, original route and 29 poses
per layout. The apron and new gutter add three peak draws. Only the old
collision mesh is used by the walker. The optional pavement is not part of
the public catalogue.

### Slate roof and deep eaves (K17)

Add `&roof=slate` to the dry K16 query. This swaps the old trim strip for a
pitched roof with individually cut slates, fitted lead caps, deeper oak eaves
and two differently sized front dormers. The offset chimney connects the
silhouette to the working forge below. No camera, collision, door or fixture
moves. The existing roof remains when the query is off; the new one is a
preview study, not a catalogue or scene release.

`roof-proof.json` records the roof envelope, 29 view poses in both Chrome
layouts, 847 unchanged route checks in each, unchanged existing placements,
and four pixel-identical desktop views with the study off. Thin slates
do not cast a duplicate shadow over the underlying roof. The full cut
profile remains visible from the walking route.

### Clear daylight and hand-troweled lime (K18)

Add `&grade=clear&plaster=lime` to the K17 outdoor route. This uses a new
sun position, cooler sky fill, lower daytime sign lamps, and more legible
plaster without changing the scene layout. Plaster wear follows the oak
joints and places water would run. Existing flagstone and lime-grit
materials receive mapped contact shading under the basin feet and pots;
it adds no geometry or draw passes. This is an optional proof, not a
public release. In dusk and rain the daylight flag has no effect.

`daylight-proof.json` records preserved route placement, the 29 poses
per Chrome layout, 847 checks in each, and the four pixel-exact
default renders. The lighting and contact shader changes add no draw
calls or triangles in those samples.

### Working textile recess (K19, opt-in)

Add `outfit=cloth` to the K18 daylight query. The western faux pane gives way to a closed-back stock recess: woven runner on a round rail, irregular knotted fringe, five rolled bolts, and a half-unfurled remnant. Pattern and folds are procedural Three.js geometry and vertex colors; no image textures or borrowed assets. All cloth, frame and shelf parameters live in `cloth-stores.mjs`. `prepare.py` cuts the render shell; `court.mjs` omits the redundant pane only in this mode. The original exterior collision, 18.073 m route and washstand fixtures stay in place. This is a recessed serving/display window, not a new walkable room.

`cloth-proof.json` records the identical walking route and clearance checks, the one-pane visual removal and desktop/portrait draw-count samples, plus pixel-matched frames with the option off. The portrait capture is software Chrome, not a performance measurement on an iPhone. This is not a catalogue qualification or a deployment.

### Stone-floored forge threshold (K20, opt-in)

Add `forgeRoom=threshold` to the existing `workshop=depth` route (the K19 textile recess is independent). The original specimen counter becomes a working forge room with a fitted stone floor, oak rafters, a quarry-stone rear wall about 3.2 m inside the façade, a stave quench tub, and deeper stations. The rail signals that the public route remains on the street. The old tray remains in the exterior clearance bookkeeping but is not rendered in this variant. No walk-in interaction, traversal edit, or game deployment is implied.

Run `node workroom-geometry.mjs` after dependency setup for the floor, rear closure and relocated bellows checks. The associated Chrome proof measures the same 18.073 m street-height camera route in desktop and portrait; it is not a mobile performance benchmark or a catalogue approval.

### Planted street return (K21, opt-in)

Add `vista=terrace` to the Rook walk. An angled stone terrace, shallow drying arcade and tapered garden tree separate the near shopfront from the distant gate. Plant bases sample the actual terrace soil; the crown uses individual leaf surfaces and casts shade without drawing all the planting a second time. All six existing route controls are unchanged, and the feature is outside the tested 18.073 m walk. It is an environment visibility experiment, not a walkable extension to the town or a replacement for the gate.

`sluice-terrace.mjs` is the editable source; run `node terrace-geometry.mjs` to check its bounds and shadow batching. `terrace-proof.json` compares the exact route and the render counts across both Chrome layouts; disabled desktop images are pixel-matched to K20. This is not a native phone test, catalogue release or an art-score qualification.

### Fitted stone road (K22, opt-in)

Add `street=fitted` to the dry walk. The existing street plane receives non-repeating stone courses with uneven widths, chipped edges, softened wheel wear, and earth accumulating at the verge. The road and existing south drain course share a silt transition near the terrace. It's a matched visual option, not a change to paving height, grille openings, lane width, camera path, or collision. Rain and dusk keep their existing surfaces.

`sluice-road.mjs` is the editable source for the generated 2,048 × 1,024 colour and relief maps. Both replace existing maps; no source texture is checked into Git. The shader adds local mineral variation. `fitted-road-proof.json` records set counts, desktop and portrait samples, and the exact disabled view comparison. Chrome results establish route and render-count invariance, not runtime or memory performance on a physical phone.

### K23: whole-street lighting comparison

Keep the K22 fixture and street options. With `&grade=clear`, add
`&daylight=lane` for the lower cross-street key and a procedural exterior
reflection probe. It replaces the indoor reflection setup with soft sky and
warm stone-ground bounce. The prefiltered probe is built at page load; there is
no extra per-frame view, texture download, or geometric change. Source lighting
keeps one shadow-casting key, reduces decorative daylight fixture glare, and
leaves the forge fire, water motion, floor, and route in place.

`&daylight=cross` and `&daylight=shade` reproduce the two direction-only
alternatives. The first gives the basin a brighter edge but reveals more
flatness on the surrounding set; the second moves the direct sun to the far
side and flattens the main frontage. The lane profile is the stronger test:
it separates the sunlit paving and basin lip from the shaded storefront.
Omit `daylight` for the exact K22 visual control. None of these profiles is
an independent quality pass or a catalogue change.

### K24: working service arcade

Add `&forgeside=arcade` to the K23 lane daylight setup. It requires
`&workshop=depth&forgeRoom=threshold`. The former display to the right of the
forge instead opens onto a 3.54 m deep repair bay. Thirteen cut sandstone arch
blocks sit on uneven jamb courses. Under the opening are fitted flags, a
recessed fence, working depth, shelves and a backed repair bench. Material
relief and grain are generated from model space; no new textures or external
asset files are required.

This is a visual-only opening: it does not create a walkable interior. Keep
the existing collision and route, exterior washstand, flow, and left forge.
Omit `forgeside` for the exact K23 control. Run
`node demos/rook-washstand-hero/service-arcade-test.mjs` in the preview root
with Three.js linked to check the arch depth, jamb occlusion and bounds.

### K25: shared forge and repair room

Add `&shopLink=passage` to the fully enabled K24 arcade and lane study. Both
interior wall liners now share one 1.70 m wide opening beneath a timber head,
with the stone piers, outer arches and street barriers intact. A low stone
sill connects the room floors. A small warm bounce near the passage reads
as light from the adjacent forge. The service bench holds a hand-shaped
copper wash pan on a repair stake, a separate peened patch and repair tools.
The existing forge and bellows animation are preserved.

The connection is visual only and adds no navigable interior. Omit
`shopLink` for K24. `node demos/rook-washstand-hero/shop-link-test.mjs`
checks the clear opening, intact piers and shared bellows motion data.

### K26: dressed, weathered sandstone

Add `&masonry=quarried` to the full K25 study. Rather than tinting a wall
uniformly, each stone carries its own mineral phase, bedding direction and
distance to the dressed edges. The washstand niche, forge stone and repair
arcade use this shared original procedural shader; the wet stones at the
niche and forge get a darker finish. Coarse mineral tone is visible at
walking distance and high-frequency chisel relief tapers as it shrinks
on screen. This changes no triangles, normals in the source meshes,
collision or fixture positions. It adds per-vertex material attributes
and shader work, so matched render counts are not an FPS claim.

Omit `masonry` for the K25 control. The geometry and tag check is
`node demos/rook-washstand-hero/quarried-stone-test.mjs`.

### K27: clear approach to the repair bay

Add `&composition=open` to the K26 setup. The two large barrels in front of
the repair bay are re-sited to the opposite stock frontage, with their tracked
fixture bounds moving with them. The old baked contact under the two barrels
is gone. A missing end course right of the arch is fitted into the gap the
barrels formerly hid. The hanging guild sign sits higher, closer to the
timbers, and at two thirds of its original scale. The shop fascia, washstand,
lighting and matched review camera remain pinned.

Omit `composition` for K26. The active preview verifies the two actual asset
boxes, their support rays, and separation from the camera route and nearby
stock. This is a visual study, not a deployed navigation edit.
`node demos/rook-washstand-hero/street-composition-test.mjs` also exercises the
reversible stock placement and fixture checks in isolation.

### K28: washstand water to the street grate

With `&take=hero&courtstone=flags` on the K27 setup, add
`&washRunoff=grate`. A small low scupper continues from the basin's existing
drain side. Its visible drop feeds a 2.65 m wet course across the stone apron
and header stones into the existing south grate. The two floor materials
share one time-driven reflection pattern. The effect is authored on the
original surfaces: no playable grade cut, excavated channel, floor
replacement, second reflection camera, or fluid simulation. The original
grate slots, nav footprint, route and lighting are kept.

The preview checks 49 floor-height samples and conservative clearance to
the original review rail. Run
`node demos/rook-washstand-hero/wash-runoff-test.mjs` to check the channel
endpoints and animated scupper envelope independently. Omit `washRunoff`
for the K27 context.

### K29: fitted stone rill

On the K28 route, add `&rill=stone` to compare seven chisel-dressed
drain stones with the previous wet trace. The new surface has a real
concave cross-section and catches highlights at the rounded shoulders,
not from increased water brightness. The hand-cut pieces follow the
original flow and stop short of the original grate. Their edges disappear
into the apron. This is visual geometry only: the baseline ground, 49
floor rays, 847 clearance checks and camera path remain unchanged.
Omit the flag to return to K28. Run
`node demos/rook-washstand-hero/stone-rill-test.mjs` to test the geometry
and measure both shoulders at seven points.

### K30: recessed forge firebox

Add `&hearth=vault` to the K29 route with its threshold workshop.
The old sheet-iron canopy gives way to a thirteen-stone arch around
a real chamber roughly 65 cm deep. A visible bank of warm coals and
localized flicker give the room a reason to be lit from within.
The existing bellows, washstand, drain, gallery rail, facade and
walkability are not changed. The study is visual only.
Omit `hearth` to return to the K29 render. Run
`node demos/rook-washstand-hero/forge-vault-test.mjs` to check the
actual front and rear surfaces, old interior bounds and bellows sweep.

### K31: daylight through the workshop opening

With K30 active, add `&shopLight=aperture` to compare the same workshop at
the same exposure and camera. The visible size of the street opening
gives the near working surfaces a cool-neutral daylight bounce that
falls off toward the back. Two local fill fixtures and Rook's decorative
glass are toned down; the hearth's own warm coals and animation stay
unchanged. The effect is a local indirect-light approximation rather
than a new shadow map or additional geometry.
Omit the option for K30. Run
`node demos/rook-washstand-hero/shop-daylight-test.mjs` to verify falloff,
local fixture selection, and the untouched coal rig.

### K32: bench in the threshold light

On the K31 route, add `&workBench=threshold` to bring the existing bench
and its anvil 1.32 m forward inside the workshop. Four iron-shod legs
plant it on the original paving, with copper water fittings in progress
on the top. The quench tub shifts back within the same room. The shop
rail, lighting, forge, bellows, camera rail and collision do not move.
Omit the option for K31. Run
`node demos/rook-washstand-hero/repair-bench-test.mjs` to verify sightlines
from ten street positions, the old workshop footprint, and four leg seats.

### K33: cut-stone forge frame

On the K32 route, add `&forgeFront=quoin` to replace the forge opening's
straight timber trim with two battered stone jambs and a shaped oak
lintel. The cooler, heavier stone holds the shape of the doorway while
the wood and iron straps stay closer in value to the roof structure.
The view into the forge and the existing rail stay open and unmoved.
No walkability change. Omit the option for K32.
Run `node demos/rook-washstand-hero/forge-portal-test.mjs` for jamb
surface and opening rays, original room-space checks, and anvil
sightlines through the new frame.

### K34: shared canopy over the working bays

On the K33 route, add `&shopCanopy=shared` to replace the short forge
awning with a continuous 7.04 m oilcloth roof over the forge and repair
bay. Eleven shallow sags share a continuous sewn hem; four metal stays
rise from the masonry rather than dangling over the openings. The hanging
sign, shop rail, interior, camera rail and collision remain in place.
Omit the option for K33.
Run `node demos/rook-washstand-hero/joined-canopy-test.mjs` to check 72
coverage rays, roof clearances, and the 111 common cloth/hem vertices.

### K35: open oak crowns on the street approach

On the K34 route, add `&streetTrees=leaves` to leave out the opaque crown
fill on two existing oaks, keeping their original limbs and folded
leaves and all tree transforms. The closest terrace tree uses individual
rounded leaves with a curved keel instead of the former angular sprays.
It keeps its old trunk, branches, planters, hillside and stonework.
No changes to the walking route. Omit the option to reproduce K34.
Run `node demos/rook-washstand-hero/oak-leaf-test.mjs` to test leaf geometry,
the unchanged terrace shell, and stripping only crown fill from the
actual original oak GLB.

### K36: planted footing at the street bend

On the K35 route add `&treeSeat=rooted`. Six tapered surface
roots intersect the existing trunk and follow sampled bed elevations.
Their far ends disappear back into the same bed. The original ground
vertices take a loam and moss finish with localized darkening around
the roots. Leaves, trunks, retaining wall, planter limits, collision
and walking route are unchanged. Omit the option for K35.
Run `node demos/rook-washstand-hero/oak-footing-test.mjs` to verify the
root skin, taper, buried tips and the untouched old ground geometry.

### K37: coursed wall at the garden return

On the K36 route add `&terraceWall=coursed`. The four-leg retaining
wall now uses staggered courses of cut stone, recessed mortar and a
shallower weathered coping. Faces, core, and coping turn at bisected
corners. The rebuilt wall fits within the previous terrace envelope;
planting, tree footing, drying arcade, route and collision did not move.
Omit the option for the unchanged K36 version. Run
`node demos/rook-washstand-hero/terrace-coursing-test.mjs` for the
mesh and clearance checks. See `terrace-coursing-proof.json` for
the desktop and phone-layout traversal comparisons.

### K38: meadow outlook beyond the sluice gate

On the K37 route add `&outlook=hills`. The empty lot beyond the
gate now has two uneven meadow shoulders, a recessed dirt cart lane,
and a grove with seventeen rooted trees continuing up a rounded headland. Existing cottage pads stay
flat. Distant donor trees in the new lot are replaced by this original
procedural grove; the close oaks remain. The outlook is visual-only
and starts past the original landmark, not on the tested route.
Omit the option for K37. Run
`node demos/rook-washstand-hero/sluice-outlook-test.mjs`; see
`sluice-outlook-proof.json` for layout and traversal checks.

### K39: slate and recessed timber at the sluice gate

On the K38 route add `&gatehouse=slate`. The gate gets weathered stone,
two recessed timber louver openings and 152 lapped slate panels and a timber soffit on the
existing octagonal roof. Neither the landmark bounds nor the arch
and tested walking route change. The original pinned gate donor remains
untouched. Omit the option for K38. After running `prepare.py`, run
`node demos/rook-washstand-hero/sluice-dressing-test.mjs`. See
`sluice-dressing-proof.json` for geometry and layout checks.
