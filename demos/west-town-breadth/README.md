# West Town breadth wave 01

A visual renovation of the Range, Movers and West Gate approaches and
the north and south back lanes. Seven continuous runs share the fitted
setts projected into the existing ground material, warmer flagstone shoulders and drain bands; the existing masonry
gets local, ground-level weathering. Small patches of sedge outside the
clear central lanes are drawn from the same scene floor. No second paving mesh is added. All of the
original buildings, roofs, walls, signs, gate apertures and collider
data are untouched.

The preview is not a native shard or a deployable game build. This is
the first breadth pass; it is not a 5/10 pass for every building face
or evidence of device performance.

## Rebuild

With Blender 4.3.2 and Node, start in the art checkout:

```sh
S="$(mktemp -d)"
blender -b -t 6 --python-exit-code 1 \
  --python scripts/blender/west-range-scenery/build.py -- --output "$S/baseline"
cp -R demos/west-town-breadth "$S/preview"
npm --prefix "$S" install --no-audit --no-fund three@0.187.0 playwright@1.65.0
cd "$S"
python3 -m http.server 8182 --bind 127.0.0.1
```

Open the local preview with no parameters to see the verified W0b
Range scenery predecessor; add `?batch=west-gates` for Wave 01.
The same browser cameras are in poses.mjs. Use capture.mjs from another
terminal to capture matching desktop and phone-layout PNGs. Set
CHROMIUM_BINARY to a working local Chromium or use Playwright's
Chromium installation.

```sh
node preview/capture.mjs http://127.0.0.1:8182/preview/ before desktop
node preview/capture.mjs 'http://127.0.0.1:8182/preview/?batch=west-gates' after desktop
node preview/capture.mjs http://127.0.0.1:8182/preview/ before portrait
node preview/capture.mjs 'http://127.0.0.1:8182/preview/?batch=west-gates' after portrait
```

The original static build recreates the tracked 3,025-part semantic
signature. Scope and geometry receipts are in proof.json. The native
18-route proof from November 27 remains separate; this art pass does
not change the source collision input or claim a new native test.

## Wave 02: connected building fronts

Run the exact seed-31 layout generator into the same baseline output:

```sh
node scripts/blender/west-town/town-plan.mjs > "$S/baseline/town-lots.json"
```

Compare `?batch=west-frontages` against `?batch=west-gates` at
the same pose, using the same camera and lighting. The new cut stone
bases, fitted doorway skins, glazed lower work windows, timber-framed
upper panes and vacant-shop shutters cover the Range and Movers
approaches, both back lanes, West entry and three existing closed
Main Street frontages. All visible geometry is inside the canonical
bounds of its lot. No new door, room, service or collider is added.

After staging, run `node preview/frontages-test.mjs`. The Chromium
comparison is in frontage-proof.json. Do not count one side of a house
or an unseen section as qualified for 5/10.

## Wave 03: civic square and continuous streets

Use `?batch=west-civic` against `?batch=west-frontages` with the
same camera and lighting. Main Street's nominal 72 m paving now
continues to the civic square. Range, Movers/cross-lane, Stable and
East Gate links connect visually to it without an added floor mesh.
Six new surface runs reuse the existing low ground material.
The plaza has a worn double stone ring around its original obelisk.

The three existing market stalls get a fitted draped canopy, timber
counters and small arrays of ceramics. The four original civic
stands retain their anchors, board positions, signs and all twelve
trophy recesses. Seven fixture footprints were checked with
`node preview/civic-test.mjs`. Scope and matched pose records are in
civic-proof.json. All route readings check original visible ground,
not new nav meshes, movement or a mobile device. The original town
still needs additional art passes before any complete area qualifies.

## Wave 04: town envelopes and reachable roof coverage

Compare `?batch=west-envelopes` against `?batch=west-civic`. The
existing roofs and wall faces on 42 canonical lots use authored
world-space tile/limewash shading under a warm directional day and
broken-cloud sky. The original Zip House deck gets fitted visual
setts; the original cable, pad and rail geometries are unchanged.
Treat this as visual source treatment, not a native engine shader
port or a released world.

The same audit now looks west through both alleys, toward the Zip
House roof along the documented arrival line, and from eye height
on its actual deck. The arrival is a staged midair camera rather
than a native traversal replay. The landed camera ray checks only
the original roof support, not the cable. The source route and deck
stay unchanged above the ground. Run `node preview/envelope-test.mjs` after staging;
envelope-proof.json records the matched mobile and desktop captures.

## Wave 05: three outside approaches

Compare `?batch=west-landscape` with `?batch=west-envelopes`.
Movers, West and Range get bounded plant clusters, local soil
variation and continuous paving on original support. Two visual
relief strips sit beyond the authored ground extents. They are not
new playable terrain. The existing gates and routes remain intact.
Run `node preview/outer-verges-test.mjs`. The paired captures and
all 1,584 original-ground ray checks are in outer-verges-proof.json;
they are not a native traversal or mobile performance result.

## Wave 06: Stable, Park, and East links

Compare `?batch=west-gate-links` with `?batch=west-landscape`.
The Stable approach gets riding-lane stone and low fieldstone
shoulders. Park gets a continuous promenade and verge planting.
East paving reaches the edge of this West donor at x=2.78; the
separate outdoor East scene is not included or graded. No route
or collider was moved. Nine before/after camera pairs in both
layouts and the original-ground checks are in gate-links-proof.json.

## Wave 07: street-level walls and repeatable face audit

Compare `?batch=west-street-walls` with `?batch=west-gate-links`.
Shared wall finishes add an ashlar plinth and change the opaque cyan
panes to muted, view-dependent glazing. This stays on the original
primitives. It does not open new rooms or move any buildings.
Append `&lot-audit` to calculate ground-supported eye points from
the town plan. `capture-lots.mjs URL OUT desktop sample` captures the
first inspected lot group; use `portrait` or explicit pose IDs to
repeat. A clear ray is not proof of public walkability. Failure to
find a pose is not proof of inaccessibility. Keep unsampled and
occluded facades open for on-foot and corner reviews.

## Wave 08: corner views and narrow alley surfaces

Compare `?batch=west-cross-passages` versus `?batch=west-street-walls`.
Eight small paving masks dress bare links at the north service cut,
west storefront returns, east gatehouse and Park rows. They respect
the lot envelopes and leave original geometry alone. The narrow
cuts are not asserted to be public traversal routes. Use
`&corner-audit` with `capture-lots.mjs URL OUT portrait corners`
for the corner pairs. This tests both adjacent wall rays at a
ground-supported staged eye. The six named down-lane poses can
also be captured with the original capture script.

## Wave 09: roofline material families and East Gatehouse views

Compare `?batch=west-roofline` with `?batch=west-cross-passages`.
Existing coping and selected roof primitives now distinguish the
stone gatehouse, tiled market and residential groups. The Zip House,
landings, town bounds and route geometry are unchanged. The two
W9b gatehouse decks are sampled from their original roof support:
looking back over the plaza and looking along each edge. These are
staged looks, not a native climb or proof of the outdoor East scene.
See roofline-proof.json for the eight matched poses in each layout.

## Wave 10: blank side-wall returns

Compare `?batch=west-street-returns` with `?batch=west-roofline`
using `&corner-audit` and the proof's 12 paired corners. Solid
workroom shutters, low fieldstone and timber surrounds dress 15
faces across 11 exact lots. Nothing projects past the lot lines
or highest lower-edge band. Existing window positions, doors,
collision and town geometry are retained. These are staged
views of closed shutters, not new playable shop interiors.

## Wave 11: Stable arcade and rear elevations

Compare `?batch=west-stable-court` with `?batch=west-street-returns`.
The three existing stall fronts, Stable Gate and riding routes
stay in place. Stone plinths, loft louvres, aged standing seams,
high amber lanterns and paving change how the court reads from
all sides without moving original supports. Six staged views in
both layouts and checks of the original ground are in the proof.

## Wave 12: Park Gate approach gardens

Compare `?batch=west-park-lawns` with `?batch=west-stable-court`.
Four garden pockets, six broadleaf trees, ground cover and low
stone edges frame the existing approach. The paving continues
over original supported ground. Beds keep a clear separation
from the centre run and the existing Range board. Geometry of
the gate, base ground and routes does not move. Six matched
views in each layout are in park-lawns-proof.json.

## Wave 13: representative town-wide lot survey

Use `?batch=west-park-lawns&lot-survey` and
`capture-lots.mjs URL OUT desktop survey` or the portrait form.
One staged representative seat is selected per lot from the
two original-ground audit modes. Preference goes to the known
shop front, then a public-side-looking corner with a longer
view. Clear center rays do not prove movement or permission
to access a gap. There are 44 expected lots: 42 pictured, of
which four need wider framing; two did not yield a usable seat
under the original audit constraints. The survey records grades
for individual views only, not whole areas. No visual change.

## Wave 14: residential wall corners

Turn eight surveyed blank corners, using separate north oak,
stable stone, Park muted timber and Range oak finishes. The
fitted corners and beam brackets stay in their existing lot
footprints and retain original window positions and ground.
Compare `?batch=west-housing-corners&corner-audit` against
the W13 survey poses listed in residential-corners-proof.json.
No new access, gameplay collision or native traversal is claimed.

## Wave 15: wall runs and occluded residential faces

Compare `?batch=west-curtain-walls` against `?batch=west-housing-corners`.
Ten original wall and trim primitives receive fitted ashlar and
coping. Gates, cut lines, collision and town extent remain unchanged.
The six paired views include two partial upper views of lots 16/31
from outside the curtain wall. The actual foreground hit was checked;
their obscured lower faces are not graded or assumed reachable.

## Continuous public footways

Use `?batch=west-public-footways` to compare both Main Street footways
and the two missing cross-lane links between Movers and Park. The four
runs extend the floor treatment, not the geometry. The central crossing
retains the Main Street road surface and the preceding alley treatments.
Compare against `?batch=west-curtain-walls` using the six fixed poses in
`public-footways-proof.json`. The source floor has no misses in the
3,267 probes; this is not native path or device-performance evidence.

## Street sightline audit

Add `&street-sightlines` to the public-footways preview and run
`capture-lots.mjs URL OUTPUT desktop sightlines` and again with portrait.
Both layouts test the same 80 candidate sides from original ground.
For each pose, direct first-hit rays to the named lot avoid mistaking
a foreground building for the target. The two image layouts still
need a visual review; supported camera position does not prove an
in-game route or that a whole facade is visible.

## Shared lower street elevations

Use `?batch=west-street-fabric` to see the eight-address batch.
The ground-level materials distinguish the north stone bases from
the south brick bases without moving any window or door. The Zip
House exterior uses the new stone only on its side and rear walls.
See `street-fabric-proof.json` for nine affected pairs in each layout
and one nearby control. Some tight sample views show the new finish
but cannot support whole-face scores.

## Interior courts

Use `?batch=west-inner-courts&street-sightlines`. Five blank
sets of open space get fitted paths and planting on existing
West Town floor. No new raised floor or wall, and the only new
geometry is a single batch of low planted shoulders. Matched
views of six routes into the courts are recorded in
`inner-courts-proof.json`; these checks do not test native gameplay.

## Varied residential skyline

Use `?batch=west-residential-roofs&street-sightlines` for the five
residence roof profiles. Two differing clay forms sit above the
original flat roof plates. All five have nine verified authored
support points. Zip House and both gatehouse decks are excluded.
Four street views and one exterior skyline partial demonstrate
the silhouettes. An exterior look across the curtain wall is
not a grade of Lot 10's hidden facade.

## Corners from supported street seats

Use `?batch=west-inner-courts&corner-sightlines` for the audited
snapshot. Run `capture-lots.mjs URL OUTPUT desktop corner-sightlines`
and again with portrait. The snapshot uses the courts stage so
corner evidence has a fixed source, independent of the optional
roof experiment. All 176 candidate corners are checked in the
script; only photos with usable visibility contribute new grades.

## Closed thresholds

Use `?batch=west-closed-thresholds` for fitted jambs and timber at seven
house doorways and three closed service shutters. Ten matched street
views preserve registered lot bounds and all original collision.

## Gate and blind-corner survey

Run the 14 fixed shade-compatible gate, alley and plaza views at
`?batch=west-residential-roofs`. The West sample contains the East gate
opening, not the outdoor East scene. Phone-sized shots can crop jambs.

## Civic shelters

Use `?batch=west-plaza-shelters` for three open shaded shelters at civic
plaza edges. The original floor, landmark, boards and central walking
bands stay intact. Six paired Chrome poses per layout include two
portrait control views in which canopies are outside the crop.

## Dressed gate silhouettes

Use `?batch=west-gate-jambs`. New outboard ashlar and weather caps
keep the original source beam heights and signage. The Movers gap
remains open, with only side markers. Matched fixed views disclose
when the gate dressing falls behind a cropped portrait frame.

## Remaining building faces audit

Use `?batch=west-plaza-shelters&street-sightlines=ungraded` to reproduce
the 138 candidate sweep with the exact checked-in manifest. Twenty-five
of the 50 paired shots are usable additional grades and 25 stay on hold.

## East outdoor visual join

Add `&east-outside` to the current preview. This clips the existing W0a
terrain to the part east of x=3, introduces a graded limestone-to-asphalt
finish, and reuses tracked scenery and the West Town gate. It is not a
native East combat scene or collision installation.

## Recessed street-facing bays

Use `?batch=west-recessed-bays&east-outside`. Nine selected blank
elevations gain shallow cut-back closed shutters and relief on the
original lot faces. These are not new entrances or collider changes.

## Narrow-alley audit

Use `?batch=west-gate-jambs&narrow-sightlines` and the `narrow-sightlines`
camera list with capture-lots.mjs to repeat the original audit. Four
usable new grades, fifteen paired holds, one missing suitable seat.
Roof-only or impossibly tight angles do not qualify.

## Service strips and backwalks

Use `?batch=west-service-links` for six repaired surface routes, with
original floor and geometry untouched. Six supported camera pairs in
each layout; this does not make the narrower passages navigable.

## Planted court pockets

Use `?batch=west-court-trees` for the stable service pear, north lime,
and south rowan. All three beds stay outside the measured visual floor
bands. Photos illustrate shadows and composition, not device speed or
changes to native gameplay.

## Four regional wall finishes

Use `?batch=west-district-plaster` for weathered limewash and subtle
exposed substrate on 40 original facade bodies, keeping source
geometry, doors, windows and roofs. Across both layouts, thirteen
photographs changed and three are controls, with
no additional geometry or draw calls in the preview.

## Continuous staged route review

Use `?batch=west-district-plaster&east-outside&route-review` for the
three source-supported review paths. The receipt separates floor probes
from visual horizontal ray checks and ignores instanced decoration.
It does not run the player, game collision, or a native route test.

## Rear and side-work yards

Use `?batch=west-yard-fronts` for a loading gallery at lot 2
and shallow closed stores at lots 17 and 19. All three were staged
at original service ground. These are not additional playable interiors.

## Planted gate approaches and curtain supports

Use `?batch=west-verge-terraces` for outboard beds by Movers, West,
and Range. Add `?batch=west-exterior-supports&east-outside` for the 34
stratified ashlar supports on all four curtain runs. The original
gate openings, source lanes, and gameplay shapes are unchanged.

## Upper exterior survey and ground aprons

Use `?batch=west-exterior-supports&east-outside&outer-skyline` to run
the exterior audit. It confirmed 23 partial sightlines; the candidate
east of lot 26 was not supported. Only the specific north upper frontage
of lot 16 and south upper frontage of lot 31 were graded. No occluded
lower face received a score. Use `?batch=west-exterior-aprons&east-outside`
for the verges. East is a cropped, unchanged portrait comparison; the
desktop view records its subtle change. No collisions or floor changes.

## Movers Gate side porches

Use `?batch=west-movers-porches&east-outside`. Two closed
4.55 m timber and canvas returns are attached to the original
side houses. Eight original wall hits and ten original ground
samples per wing; no lintel crosses the lane. The portrait view
from directly beside one return crops both edges, so it is
an unchanged control and does not raise the approach grade.

## Northwest and southwest lane houses

Use `?batch=west-perimeter-houses&east-outside` to review the five
reworked original house bodies: 10, 11, 29, 31 and 40. Painted
timber rhythm and mineral plinth shading change the shape read
without changing the authored windows, doors, roofs, wall limits
or walking surface. Lots 31 north/east remain too confined to
grade at full face; retain the earlier narrow-view evidence.

## Hand-laid service lane stones

Use `?batch=west-perimeter-setts&east-outside` for uneven setts in five
service routes, 195 original support samples. Only color, roughness
and shading normals change. There is no authored floor-height or collision
change. The lot 31 east camera sees none of the treated floor, a deliberate
control. The proof includes that control and four active matched pairs.

## Weak-lane sightline pass

Append `&weak-lanes` to `?batch=west-perimeter-setts&east-outside`.
The capture key `weak-lanes` attempts 27 ungraded faces and corners
from the nine least sampled houses. Uses original support rings and
direct low/mid/high geometry hits. Six matched captures were supported,
four graded as genuine site views. The nearly vertical 31 north and
the very oblique 40 north remain ungraded. An original floor hit at
a camera position does not establish a navigable route to that seat.

## Rebuilt South Ward pilot

This is a procedural clean rebuild of lots 27–30 as a single composition,
not another material overlay. It retains the eight original
north/south entrance axes and the original street outline. The
original geometry is still present for current game and route proof;
only the 27 corresponding render meshes are hidden in this opt-in
preview. No native movement, collision, yard access or deployment

was changed. The whole town and its 5/10 review are still open.

Open the original day comparison with
`?batch=west-envelopes&block-study=original&ward-morning`.
Compare the same lighting and eye height with
`?batch=west-envelopes&block-study=anchored&ward-morning`.
Add `&animate-ward` to either URL for a 6.5 second forward viewing
rail, or run `capture-ward-walk.mjs URL OUTPUT` with the installed
Playwright/Chromium setup. The rail follows previously supported
ground, not the native player controller. Camera previews use the
same source and footprint in each browser layout.

Editable shell geometry includes real window and door cuts,
constructed roofs and ledger-matched feet, 1,621 independent stone
shapes, two cantilevered window bays and a worked blind west wall.
There are no generated bitmap textures or baked model blobs. The
shared original GLB remains the read-only source for constraints
and unmodified scenery. The adjacent unsolved neighbourhood is
intentionally not hidden, and the default gallery remains unchanged.

For an additional like-for-like camera against the last West Town
renovation checkpoint, use
`?batch=west-perimeter-setts&block-study=current&ward-morning`.
These are receipts and camera comparisons, not a runtime performance
test or a new scored release.

### Clothworkers’ Court

Open `?batch=west-envelopes&block-study=cloth-court&ward-morning` to walk
the four-house dye court. Use `block-study=anchored` with the same batch
and light for the W50 comparison. Both modes use the five existing
`rebuild-ward-*` camera poses and the same `walkWard(u)` rail.

The street-facing walls open into four shallow workrooms. Jettied loom
lofts, drying lengths and a water bell mark the approach to the cistern.
The shop apertures are display bays. The eight original doorway lines
and the native floor still supply the comparison geometry.

## Park Gate loggias

The opt-in `?batch=west-envelopes&block-study=park-loggias&ward-morning`
rebuilds the Park Gate street ends of lots 32, 33, 35 and 39. Two
approach views and two cross-street views are available as
`park-loggias-{north,east,south,west}` on `capture-lots.mjs`.
Use `block-study=original` with the same batch, lights and poses for
the matched control.

This is a civic street, not a copy of Clothworkers' Court: shallow
arched stone loggias, a roofless-looking wall replaced by a roof
silhouette, a produce hall, a vaulted pottery counter, and a laid
cartway with larger shoulder slabs. The loggias are not entrances.
The original road supports and the eight north/south door axes are
unchanged. The camera comparison is not a native walkability or
iPhone performance test. This preview does not advance the coverage
ledger or replace the public catalogue.

### Joined Park Gate walk-up and orchard

Use `?batch=west-envelopes&block-study=linked-ward&park-threshold&ward-morning`.
This brings the Park loggias and Clothworkers’ Court into the same view,
adds a roofed cross-gable over the existing Park header, connects the
cartway across the threshold, and summons the tracked orchard plots
rather than duplicating their generator. Both gate faces stay open; the
original wall, sign and running surface stay visible, and collisions are
not changed. Seven measured header hits bound the new work overhead.
The occupied shoulder pieces sit completely outside the protected mouth.
The gate threshold has 75 original support probes, not a new nav test.

Use `block-study=park-loggias` without `park-threshold` as the control.
The `park-crown-{inward,outward,crossing,orchard}` capture poses are
matched views from the original ground in both variants. This work plays
only in the opt-in development preview, not the catalogue or native zone.

For the broader prior town dressing use
`?batch=west-perimeter-setts&block-study=current&ward-morning`.
The comparison includes the existing orchard in both captures; only the
control against Park loggias alone shows the orchard being enabled.

## Movers Gate trade yard

Use `?batch=west-envelopes&block-study=movers-yard&ward-morning`.
Four Movers-side lots (12, 14, 15, 19) are rebuilt as a rope loft,
wheelwright, caravan office and sailmaker. These are cut openings with
recessed counters, not decals; the lofts and cloth covers project from
their own buildings. The original open gate remains open to the sky.
The cartway is fitted to the original floor and uses larger shoulder
flags. The mode includes the existing verge planting used in the wider
town reference, not newly authored foliage.

For the wider prior dressing use
`?batch=west-perimeter-setts&block-study=current&ward-morning`.
The four matched Chrome poses are `movers-in`, `movers-out`,
`movers-threshold-arch`, and `movers-return-facing-town`.
The original floor and doors are still the reference; visual work
does not change collision or certify native navigation.

## Range Gate watercourt

Use `?batch=west-envelopes&block-study=range-watercourt&ward-morning`.
Five Range-side lots (34, 38, 41, 42 and 43) are rebuilt around a fitted
limestone wall fountain, with set-back shutters, a pump-house frontage and
opposing reservoir rooms. Add `&animate-watercourt` to run the fountain's
procedural reflection ripples. The original north/south door lines remain.
Curb flags and fitted paving follow the existing ground; colliders and
native movement are left unchanged.

Use `?batch=west-perimeter-setts&block-study=current&ward-morning` for
the prior wider town staging comparison. Captures use identical supported
seats in desktop and phone layout. Neither capture is an iPhone performance
test or confirmation of native traversal. `&street-sightlines` supplies
the original east and north facade audit views for lot 38.

## Stable Gate work yard

Use `?batch=west-envelopes&block-study=stable-yard&ward-morning`.
The original stable keeps its roof, arcade paving, stalls and open
entrance. Three original rear and west wall meshes give way to notched,
deep timber vents and a covered rear service window. Across the lane,
lots 18, 22 and 26 are rebuilt as a farrier, coach shed and hay scale
room, with a fitted worn cartway and a deliberately sparser rear walk.
The stable's original lighting dress remains; the former flat rear
shutters are omitted so they cannot overlap the new recesses.

The tracked artery is the render-only surface: original supports and
collision remain unchanged. Use the current broader staging control
`?batch=west-perimeter-setts&block-study=current&ward-morning` and the
same named `stable-*` cameras for review. A headless portrait capture
is not an iPhone benchmark or proof of player movement.

## Joined town street review

Use `?batch=west-envelopes&block-study=town-walk&ward-morning&review-controls`.
This stages the Stable and Movers yards, Range watercourt, Park Gate and
Clothworkers’ Court together. Untouched lot trims and existing gate trims
are retained where they do not overlap a rebuilt facade or the new Park
Gate crown. This is not the native game or a town release.

The lower-left panel selects a camera or lets you scrub a supported camera
rail. **Same camera** flips between the rebuild and the previous staging
at the selected stop or the same distance on the rail; it does not move
the player. The reference URL is
`?batch=west-perimeter-setts&block-study=current&ward-morning&town-walk-views&review-controls`.
Leave `review-controls` off for unobstructed screenshots. Camera keys
are `town-movers`, `town-stable`, `town-civic-west`, `town-civic-east`,
`town-range`, `town-park` and `town-cloth`. Four rails cover 395 m of
staged camera path and 1,929 original ground samples, not AI navigation
or an iPhone performance test.

### Main Street, west approach and vacant frontages

Use `?batch=west-envelopes&block-study=town-walk&ward-morning&main-street&review-controls`.
Remove `main-street` to compare against the preceding joined town study
without changing the cameras or lighting. The three vacant lots keep
their use as lease spaces; the images are art studies, not new vendors.
A mercers' arcade, a joinery with a timber jetty, and a roofed weigh
house are three different frontages rather than one building copied three
times. Closed bays have real wall cuts and deep reveals. Fitted edge stones
stay on the original curb-side support. The Tinker Rook, Weapons and Zip
House lots have no replacement geometry. All work is preview-only.
See `main-street-proof.json` for matched desktop/portrait views and
original-ground samples. Sampled floor support is not collision or
navigation certification.

### Civic square East Gate approach

Add `&civic-east` to the joined town preview, keeping other flags the
same for the comparison. Two former blank gatehouse shells are replaced
with cut ashlar, recessed openings, distinct aperture rhythms and
an articulated perimeter parapet. The original two roof surfaces and
their existing plaza/edge camera positions are kept; the new masonry
does not cross the East passage. The monument, the vendor stalls and
the East portal remain unchanged. See `civic-gatehouses-proof.json`
for the matched street and roof views and original floor probes. This
is an art preview, not native navigation certification.

### East Gate, limestone to valley road

Add `&east-outside&east-transition` to the joined town comparison.
Toggle only `east-transition` for identical lens, original road height,
sky and existing props. The road surface eases out of the city setts,
and both shoulders use fitted rock and plant groups matched to the
actual surface. The north bank is fern and scree; the south bank is
loam and grass. Eight uneven pine crowns sit off the open lane, not
on an invisible planar base. All meshes and overlays are review art.
The original terrain is unchanged, and this is not a native route test.
See `east-transition-proof.json` for matched desktop and phone-layout
captures and the source-floor checks.

### West Gate and Zip House frontage

Add `&west-arrival` to the joined town preview. Toggle it off for the
matched earlier town. The source West portal span and header remain,
with fitted split-stone cheeks and a slate roof above the original beam.
Zip House now has distinct street, side and rear elevations with real
cuts in the plaster and timber frame. Its original street door, roof
deck, landing pad and cable assembly remain in place. Three bands of
small stonework are sampled off the original ground along the street
and service walls. `west-arrival-proof.json` shows desktop and
phone-layout views and the unchanged roof seat. Preview only.

### Northwest residential lanes

Add `&northwest-lanes` to the joined review and keep the other flags
identical for the before image. Lots 10, 11 and 13 now have three roof
and frontage types, real window cuts, and dressed side and rear walls.
The existing south-facing street door of lot 13 is represented in the
review in addition to its north service face. The lane floor study
fits low stonework to original samples; there is no new above-ground
obstacle in its center. See `northwest-lanes-proof.json` for both
walking directions and staged side/rear views. Still visual-only.

### Whole-town contact-light comparison

Append `&contact-light` to the joined preview. Without the flag, the
renderer and preset are unchanged. This variation tests shorter
contact shadows under booths and door reveals, with a lower warm
directional source. It uses a denoised view-space pass; no baked
painting, altered object coordinates or asset imports. Seven areas
have matched walking-height desktop and portrait captures. The wide
Main Street views still read flat; no scoring or release promotion.
See `town-contact-light-proof.json`. This preview is not a phone
performance test or a gameplay lighting change.

### W64 civic square surfaces

On the joined town-walk review, add `&civic-square` to stage the new
square (leave `&contact-light` off for the matched comparison).
`civic-square.mjs` generates thirteen interlocking paving zones from
the original floor support. Long processional flags lead to tighter
setts around the board, waiting shelters, and vendor apron. The
monument's plain 5 × 5 m stone plinth becomes a chamfered foundation
with four ashlar sides, keeping the original plinth envelope and
the entire obelisk above it. Collision, stall and board positions,
and route checks remain on the original donor. The added meshes are
visual only; no environment or native gameplay settings are changed.

Compare the seven fixed camera keys in `civic-square-proof.json`
using `capture-lots.mjs` at desktop and phone portrait sizes. This
records actual staged Chromium views and bounded height/probe checks,
not real-device performance or a playable delivery. Other sections
of the square still have plain frontage and visually abrupt paving
joins; no view is treated as having passed the 5/10 tier.

### W65 west market shops

On the joined town-walk review, add `&market-roofs` for the shop
silhouette and frontage comparison. Tinker Rook gets two offset
clay gables; the shop opposite uses a lower hipped slate roof.
The two non-interactive show windows use recessed display backing
and fitted timber in place of bright blank cyan strips. Both shops
get stone skirting, shallower muted awnings, and visual-only closed
receiving doors at the back. The original labels and interactions
are not moved. Meshes remain within the canonical lot envelopes
(two decorative roof heights change); road and door collision are
not changed by this review overlay.

Use `market-roofs-proof.json` for the six fixed desktop and portrait
Chromium comparisons. Captures leave the civic square and alternate
lighting flags off so the framing and lighting match. Twelve original
ground support probes around both buildings and 1,929 existing route
samples still resolve. Still visibly unfinished: blank upper plaster,
repetitive shutters, and alley floor transitions. No 5/10 promotions
and no changes to the playable release or public catalogue.

### W66 Range Gate outer verges

On the joined town-walk review, add `&range-verge`. Replace the two
old sparse exterior Range pockets with individually shaped foliage,
fuller low tree crowns, softer ground colour and clustered sedges on
both sides of the road. The colour overlay ends before the far Range
meadow and does not paint over the stone route. Placement excludes
the original twelve-metre mouth, pedestrian crosswalk and east
return. Original signage, playable route and collision are unchanged.

See `range-verge-proof.json` for six matched player-height Chromium
views in desktop and phone portrait layouts, 150 original road
support checks and unchanged prior route samples. These are staged
art receipts, not a playable build or on-device check. The tall
teal signs, the distant flat embankment and asphalt-like crosswalk
edges remain obvious weaknesses. No view was promoted past 5/10.

### W67 North Court and the Stable Link

Add `&court-links` to the joined town-walk review. The North Court
turning pocket, its two threshold edges, the north-alley throat and
the passage behind the stables now use fitted stone geometry, not a
printed paving grid. The Stable Link has wider flag courses along
its edges. The original lime and pear planting pockets frame the new
paving and stay outside the protected route. A shallow arched service panel at the covered east end
sits only on an independently ray-checked original curtain-wall
surface; it is not a new entrance. Plan bounds and visible floor
support are kept; no original route or collider is changed.

The seven player-height Chromium pairs and original support receipts
are in `court-link-proof.json`. The image evidence is a staged review
with matching desktop and portrait framing, not a native phone test.

### W68 South Cross residential returns

Add `&south-cross` to the joined town-walk review. Lots 36 and 37 now
have different steep slate/low clay roofs, true window and doorway
recesses, and deliberately different timber and cut-stone façades.
All four visible elevations are authored within each original lot;
the original front and rear door axes and pedestrian lane remain.
New house meshes replace those two render envelopes only.

See `south-cross-proof.json` for the matched staged Chromium views.
The replacement is visual only. No passage, interaction, collider,
catalogue listing or native build was changed.

### W69 Movers Gate trade approach

Add `&movers-trade` to the joined town-walk review. The existing stone
throat now meets a worn gravel cartway that turns east toward the
original entry court. Three low dry-stone runs define the shoulders and
loading yard; planted clumps break up the seam to the original meadow.
A canvas weigh stand sits behind the west loading wall, away from the
course fixtures and cartway. It is visual only, not an interaction.

`movers-trade-proof.json` records matched desktop and portrait
Chromium, 265 additional checks on original local floor support, and
the protected town route. Existing course assets and navigation did
not move. The images are staged review evidence, not native gameplay.

### W70 East Gate parapets

On the joined `&civic-east` review, add `&civic-crowns` to compare the
two fitted gatehouse crowns. Rough-cut flagstones replace the uniform
roof finish. Battered courses replace the rectangular parapet walls,
with individually dressed caps. The work follows the original roofs
and retains the original deck meshes, camera seats, elevations and
gate passage. It does not certify native roof access.

`civic-crowns-proof.json` records the matched roof-edge, roof-to-plaza
and street views. Changes are procedural Three.js and visual only.

### W71 North and south curtain houses

Add `&curtain-houses` to the joined town-walk review. Lots 16 and 31
replace all four visible render shells within their original lots.
The exposed north loft and south linen house now have real window
recesses and distinct upper silhouettes. The west/south terrace
retains its original donor deck; original street approaches remain.

`curtain-houses-proof.json` records matched Chromium desktop and
portrait. Only two partial upper outside views improved enough to
rescore; foreground buildings still occlude parts of the street-side
test shots. No new collision surfaces, game interactions or native
device claims.

### W72 Chimney support across two districts

The four Clothworkers houses and four Park Gate houses had chimney
bases at a fixed ridge-relative height, leaving space above the
tiles. The generator now measures four points on each actual roof
slope, beds each affected stack below the low corner, and folds
lead flashing against the roof. Roof form, door axes and route
surfaces are unchanged. Already fitted roof variants retain their
previous chimney setup.

`flue-support-test.mjs` checks 72 vertical contacts against the
actual generated roof tile triangles. `flue-seats-proof.json`
captures these checks and matched Chromium desktop and portrait
views. Rebuild the baseline assets before running the test.

### W73 North and south wall drainage

Add `&wall-drains` to the joined town-walk review. Five strips outside
the North and South curtains now have low fitted stone drain edges,
local gravel and planted banks. The ground treatment stays outside
the gate mouths and uses the original floor. These are dry-weather
visuals, not gameplay ditches or collision changes.

See `wall-drains-proof.json` for 55 local support checks, matched
desktop and portrait views, and original joined route continuity.

### W74 East and west footways

Add `&wall-walk` in the joined town-walk review. Two visual footways
follow the outside of the west and east walls for 30.3 m and 23.3 m
on measured original ground, well clear of gate mouths. Fitted setts
and gravel feather into the existing terrain. No new navigation
or collision surfaces were authored.

See `wall-walk-proof.json` for the four matched camera pairs per layout
and the original route support checks.

### W75 Stable masonry courses on all four curtain walls

The previously blended arithmetic pitch stretched the lower brick
courses. Curtain wall materials now anchor two stone sizes to fixed
elevations, vary only the vertical joints and chips inside each
course, and shade shallow stone relief procedurally. Original donor
meshes, rooflines, openings, floor and collisions are unchanged.

See `curtain-masonry-proof.json` for four matched desktop and portrait
views and parity of the previously reviewed walk geometry.

### W76 North Yard service houses

Add `&north-service-houses` to the joined town-walk review. Lots 17 and
21 received new four-sided render shells, one with a steep timber
gable and shuttered bays, one with limestone arches and a flat
parapet. The existing roof deck on lot 21 stays. Neighboring farrier
and stable buildings were not changed. All rendered additions fit
their exact original parcels and original lanes retain support.
The build adds no gameplay functions or collision.

See `north-service-houses-proof.json` for four camera pairs per
layout, six local floor checks, and the unchanged overall town route.

### W77 North Yard floor

Add `&north-yard-floor` to the joined town-walk review. Place fitted stone setts and three small grated crossings on measured original ground between lots 17 and 18. The route and walls stay.

See `north-yard-floor-proof.json` for the matched desktop and portrait captures
and original walk support. No native collider changes.

### W78 Market house returns

Add `&market-house-returns` to the joined town-walk review. Replace visual envelopes of lots 23 and 25 only, with deep recessed openings and different slate and clay roof silhouettes; retain thresholds and all other plots.

See `market-house-returns-proof.json` for the matched desktop and portrait captures
and original walk support. No native collider changes.

### W79 Range Gate throat

Add `&range-gate-throat` to the joined town-walk review. Replace the Range-only decorative cap and facing with ashlar returns and a slate hood. Retain the original timber, sign, 12 m opening and original route.

See `range-gate-throat-proof.json` for the matched desktop and portrait captures
and original walk support. No native collider changes.

### W80 Market apron connectors

Add `&market-aprons` to the joined town-walk review. Replace two flat Market approaches with irregular fitted stone within the existing ground corridors. No objects or thresholds move.

See `market-aprons-proof.json` for the matched desktop and portrait captures
and original walk support. No native collider changes.

### W81 South Ward linen house

Add `&south-ward-houses` to the joined review in checkpoint order. Replace lot 40's visual shell inside its existing lot. Two deep timber ends, two lime returns and original ground approaches; no collision files changed.

Paired views and measurements: `south-ward-houses-proof.json`.

### W82 South Ward roof joins

Add `&south-ward-fitted-roofs` to the joined review in checkpoint order. Fit continuous tile courses and restrained cap tiles to four existing hip roofs around Park Gate and the Range-side garden loft. Roof peaks, deck planes, chimneys and old routes stay.

Paired views and measurements: `south-ward-fitted-roofs-proof.json`.

### W83 South Ward lane setts

Add `&south-ward-lane` to the joined review in checkpoint order. Fit worn irregular stone and a low slotted drain to the bare street between lots 40 and 41. All original ground samples and native collision are unchanged.

Paired views and measurements: `south-ward-lane-proof.json`.

### W84 Park side-court

Add `&park-side-court` to the joined review in checkpoint order. Join the uneven-looking paving shoulders beside the Park Gate loggias and the little public gap between the buildings. No original ground or route geometry changed.

Paired views and measurements: `park-side-court-proof.json`.

### W85 Range Yard cooperage

Add `&range-yard-house` in checkpoint order for the joined town review. Replace the placeholder visual envelope of lot 44 with lime, freestone, a closed west loading hatch, and a joined tiled roof. The original parcel and gameplay collision stay untouched.

Paired photos and measured original floor support are recorded in `range-yard-house-proof.json`.

### W86 East Ward roof joins

Add `&east-roof-joins` in checkpoint order for the joined town review. Close the hip tile seams, cap ends and soffits of lots 26, 34 and 43. Keep the existing roof deck silhouettes, original walls, chimneys and route geometry.

Paired photos and measured original floor support are recorded in `east-roof-joins-proof.json`.

### W87 Civic board backs

Add `&service-board-backs` in checkpoint order for the joined town review. Fit individual oak boards and attached braces to the four measured original rear planes. Existing posts, titles, displays and routes remain untouched.

Paired photos and measured original floor support are recorded in `service-board-backs-proof.json`.

### W88 East Gate shoulders

Add `&east-shoulders` in checkpoint order for the joined town review. Replace two uniform sidewalk strips with low fitted setts, mortar and discrete drain covers. Keep door, street, and native collider positions.

Paired photos and measured original floor support are recorded in `east-shoulders-proof.json`.

### W89 Movers supply returns

Add `&movers-supply-returns` in checkpoint order for the joined town review. Rebuild the north wheelwright and south sailmaker returns as inset supply bays, upper timber siding and deep central doors. Keep the current lot boundaries, service frontages and native collision.

Paired photos and measured original floor support are recorded in `movers-supply-returns-proof.json`.

### W90 Stable coach loft

Add `&stable-coach-loft` in checkpoint order for the joined town review. Bury a full-size hay-loading hatch into the original east coach shed, tie it to a boarded storage floor, and fit its hipped roof while preserving the lower carriage bay.

Paired photos and measured original floor support are recorded in `stable-coach-loft-proof.json`.

### W91 Movers passage and roof joins

Add `&movers-return-setts` in checkpoint order for the joined town review. Finish both supply passages with supported worn stone and two fitted shop roofs, with no changes to original terrain height, street collision or entrances.

Paired photos and measured original floor support are recorded in `movers-return-setts-proof.json`.

### W92 Movers passage mouths

Add `&movers-mouths` in checkpoint order for the joined town review. Join the two renovated passages to the rope loft, market wall and cartway. Keep surface changes low and within independently supported stone footprints.

Paired photos and measured original floor support are recorded in `movers-mouths-proof.json`.

### W93 Stable weighing room stone walls

Add &stable-trade-base in checkpoint order to the joined town review. Dress two weighing-room walls with inset arches and fitted masonry. Keep the north entrance, roof and original parcel.

Proof and matched photo hashes: stable-trade-base-proof.json.

### W94 Park lace and dye workrooms

Add &park-trade-base in checkpoint order to the joined town review. Rebuild four stone return faces across Lace and Dye Halls. Keep the west loggias, door axes and both roofs.

Proof and matched photo hashes: park-trade-base-proof.json.

### W95 Pump House masonry returns

Add &range-trade-base in checkpoint order to the joined town review. Build inset work bays in the two blank Pump House returns while keeping the east watercourt, entrances and roof.

Proof and matched photo hashes: range-trade-base-proof.json.

### W96 Pump, Lace and Dye yards

Add &ward-courts in checkpoint order to the joined town review. Replace the tan ground in three original workyards with worn aggregate, freestone footprints and fitted aprons. Every piece stays on original floor.

Proof and matched photo hashes: ward-courts-proof.json.

### W97 East Gate limestone segment

Add &east-gate-masonry to the joined review after the preceding checkpoints. Replace only the East timber header render triangles with a shallow voussoir arch, fitted pier faces and coping. The 12 m opening, original beam clearance minimum and native source stay unchanged.

Matched browser evidence: east-gate-masonry-proof.json.

### W98 Both East Gate walk-up shoulders

Add &east-threshold-setts to the joined review after the preceding checkpoints. Lay stone on both sand shoulders and fit heel stones and recessed channels beside the road. Preserve the original source surface, door axes and all measured route points.

Matched browser evidence: east-threshold-setts-proof.json.

### W99 East Gate threshold seam and outer verges

Add &east-gate-verges to the joined review after the preceding checkpoints. Bridge the visible source join with shallow dressed setts. Use feathered soil and grass colour on the original exterior banks, with grass and stones outside the public passage.

Matched browser evidence: east-gate-verges-proof.json.

### W100 Market west work returns

Add &market-lane-returns to the existing joined town checkpoint. Replace the blank west return of Tinker Rook and the lot 24 house with fitted stone bases, contrasting working shutters and genuinely inset bays. Keep front shop displays, roofs and rear public doors as they were.

Player-height matched evidence: market-lane-returns-proof.json.

### W101 Two Market work lane floors

Add &market-lane-floor to the existing joined town checkpoint. Lay ashlar setts and recessed drainage on both Market work lanes. Keep the native ground profile, entrances and service routes.

Player-height matched evidence: market-lane-floor-proof.json.

### W102 North Ward visible delivery lanes

Add &north-return-shoulders after the preceding joined review checkpoints. Lay fitted flags along the visible south delivery alley of North Ward lot 15. Retain both flanking buildings, the original door and existing ground profile.

Matched browser evidence: north-return-shoulders-proof.json.

### W103 East Road continuation over the outer join

Add &east-road-seam after the preceding joined review checkpoints. Join the outer East Gate road to its terrain continuation with fitted flint and a tapered verge. The source floor and native opening remain in place.

Matched browser evidence: east-road-seam-proof.json.

### W104 Two vacant Main Street trade returns

Add &lease-side-walls after the preceding joined review checkpoints. Give the mercers’ west return real stone-edged reveals and the joinery’s east return timber framing. Keep the two existing door axes, their principal storefronts and original roof profiles.

Matched browser evidence: lease-side-walls-proof.json.

### W105 Two old shop delivery courts

Add &lease-work-courts after the preceding joined review checkpoints. Lay fitted service-court stones by the old mercers’ and weigh-house side doors, with darker recessed drainage bands. Use the original floor profile and keep the entrances and roof lines in place.

Matched browser evidence: lease-work-courts-proof.json.

### W106 West Gate open pegged timber gallery

Add &west-gate-gallery after the preceding joined review checkpoints. Replace the West Gate slab render with an open pegged oak truss and dressed slate roof. The original pier, opening and source clear headroom stay unchanged.

Matched browser evidence: west-gate-gallery-proof.json.

### W107 Park Gate fitted limestone vault

Add &park-gate-vault after the preceding joined review checkpoints. Replace just the Park Gate timber render span with a shallow stone vault under the original staged slate gable. Preserve minimum clearance, source width and native floor.

Matched browser evidence: park-gate-vault-proof.json.

### W108 Stable Gate shaped oak and green slate

Add &stable-gate-canopy after the preceding joined review checkpoints. Replace the flat turquoise Stable Gate with cambered oak, a hipped slate canopy and a double-sided enamel trade sign. Keep the original piers, braces, road levels and 12 m opening.

Matched browser evidence: stable-gate-canopy-proof.json.

### W109 Range Gate footways and roadhead

Add &range-footways after the preceding joined review checkpoints. Join both Range Gate street shoulders with fitted limestone flags and a low stone gutter. No change to the existing canopy, road height or gate opening.

Matched browser evidence: range-footways-proof.json.

### W110 Wheelwright and farrier grounded frontage

Add &trade-plinths after the preceding joined review checkpoints. Replace scattered base stones with full fitted masonry on two priority workshop fronts. Tie the wheelwright eaves into a real frame and seat the farrier shop head on joined brackets. Keep both existing bay locations, roofs and road grades.

Matched browser evidence: trade-plinths-proof.json.

### W111 Movers Gate through-road and shoulders

Add &movers-roadmouth after the preceding joined review checkpoints. Join the visible Movers Gate cartway seam and walking shoulders with fitted stones, leaving the original open mouth and source ground in place.

Matched browser evidence: movers-roadmouth-proof.json.

### W112 Tinker Rook east workshop frontage

Add &tinker-east-return after the preceding joined review checkpoints. Replace the flat east-facing Tinker Rook shop wall and pasted-on panes with fitted stone, recessed sash windows and closed workshop shutters. Keep roof, neighboring faces, existing floor and native collision.

Matched browser evidence: tinker-east-return-proof.json.

### W113 Tinker footway and North cart lane sills

Add &service-sills after the preceding joined review checkpoints. Close the bare ground alongside the Tinker workshop and connect the two threshold edges in the North cart lane with fitted flags and flush runoff courses. Keep the source surface and collision.

Matched browser evidence: service-sills-proof.json.

### W114 Breadth audit

3 previously ungraded, plainly visible supported street faces recorded. See west-town-six-view-audit-proof.json. No change to scenery.

### W115 Two East and South Ward street contacts

Add &inner-fronts after the preceding joined review checkpoints. Rebuild the blank lower East Ward house return with recessed closed shutters and a masonry base, and join it and the South Ward arcade to their surrounding streets with ground-fitted flags.

Matched browser evidence: inner-fronts-proof.json.

### W116 Pump House north base and sidewalk

Add &pump-north-front after the preceding joined review checkpoints. Keep the Pump House north arch and window openings. Replace the detached lower blocks with a structured stone base, and tie it to original street grade with fitted flags.

Matched browser evidence: pump-north-front-proof.json.

### W117 lot 24 house east half-timbered return

Add &arms-east-return after the preceding joined review checkpoints. Replace the flat east lot 24 house face with a distinct pegged oak and lime upper room. Fit closed stock shutters into real recesses, keep the roof, neighboring faces, source route and native collision.

Matched browser evidence: arms-east-return-proof.json.

### W118 Original four notice-board fronts

Add &service-board-fronts after the preceding joined review checkpoints. Replace the bright flat gameplay boards with oak, brass plaques and fitted parchment. Preserve the exact four original labels, positions, posts and native collision.

Matched browser evidence: service-board-fronts-proof.json.

### W119 Four original plaza lanterns

Add &civic-lanterns after the preceding joined review checkpoints. Replace the four yellow cube lamps and square posts with cast iron, bronze caps and eight-sided lantern glass, within original footprint and height. No gameplay or light-rig change.

Matched browser evidence: civic-lanterns-proof.json.

### W120 Weigh, ZIP and Park ground junctions

Add &market-cross-courts after the preceding joined review checkpoints. Join three visible bare source areas to existing streets and thresholds with fitted flagstones and shallow stone drains. No change to any doorway, facade, native surface or collision.

Matched browser evidence: market-cross-courts-proof.json.

### W121 Two fitted Park lane house faces

Add &park-lane-houses after the preceding joined review checkpoints. Replace the blank east Park house with a two-level canted oriel set over stone arches; fit the adjoining loggia house’s north wall with masonry and arched openings, keeping its original door axis, east arcade and its roof. No gameplay or walk-surface edits.

Matched browser evidence: park-lane-houses-proof.json.

### W122 Carved Range measuring hall return

Add &range-hall-return after the preceding joined review checkpoints. Replace the Range measuring hall’s blank north return with coursed stone, fitted ribs and deep inspection-window reveals. Keep its original door and footprint, native collision, roof, and functional west front.

Matched browser evidence: range-hall-return-proof.json.

### W123 Projecting East Ward weaving-loft return

Add &east-weavers-jetty after the preceding joined review checkpoints. Replace the blank 23 east face with a fitted masonry storey below an oak jetty, closed service openings and recessed upper lights. The north door, roof, native floor and collision remain in place.

Matched browser evidence: east-weavers-jetty-proof.json.

### W124 Two grounded service frontages

Add &two-service-faces after the preceding joined review checkpoints. Replace two wide blank ground storeys with fitted masonry and recessed service shutters. Keep the wide Stable entry, the narrower Park arch, both roofs, and the native floor and collision.

Matched browser evidence: two-service-faces-proof.json.

### W125 Four fitted frontages and doorstep joins

Add &street-wall-footings after the preceding joined review checkpoints. Close four bare street-to-wall strips at the Stable weighing house, both Park lane edges, and the Range Hall with source-grounded fitted flags. Doorways, wall envelopes, and collision remain unchanged.

Matched browser evidence: street-wall-footings-proof.json.

### W126 Two original Range wayfinding signs

Add &range-wayfinding after the preceding joined review checkpoints. Replace two bright plastic-looking boards with framed two-sided oak panels. Reuse the source lettering, posts, footprints and anchor points.

Matched browser evidence: range-wayfinding-proof.json.

### W127 Eight branched Range approach hedges

Add &range-shrub-forms after the preceding joined review checkpoints. Replace eight faceted placeholder blobs with tapering stems and dense procedural foliage on their original surveyed bed footprints. No changes to native mesh collision, surrounding footpaths or ground heights.

Matched browser evidence: range-shrub-forms-proof.json.

### W128 Five original Range garden shade trees

Add &range-shade-grove after the preceding joined review checkpoints. Replace five faceted trees with branching trunks and individually shaped leaf clusters in their existing canopy envelope. Keep original benches, tree sites, source floor and collision. The review geometry is not native runtime integration.

Matched browser evidence: range-shade-grove-proof.json.

### W129 Range garden paths, islands and lawn

Add &range-garden-floor after the preceding joined review checkpoints. Use metre-scaled packed gravel for the existing garden loop and mottled turf for the three planted islands and adjoining lawn. Material changes only; keep the original path surface, bench positions and native collision.

Matched browser evidence: range-garden-floor-proof.json.

### W130 Stable weighing-house reconstructed hay loft

Add &stable-hay-loft after the preceding joined review checkpoints. Replace the flat north upper storey of Stable weighing house lot 26 with an oak hay-loft frame, two deep louvred vents and a central loading hatch. Keep the original 3.55 m cart entry and recessed shutters, roof, source floor and collision.

Matched browser evidence: stable-hay-loft-proof.json.

### W131 Continuous sky from every town camera

Add &town-infinite-sky after the preceding joined review checkpoints. Keep the procedural sky rotation-locked behind the far plane instead of placing a finite translated sphere in camera space. Fix the hard dome edge visible from outer approaches. Keep the atmosphere palette, fog, world geometry, original floor and collision.

Matched browser evidence: town-infinite-sky-proof.json.

### W132 Continuous Range sandstone berm

Add &range-berm after the preceding joined review checkpoints. Replace banded polygon patches on the 78 by 12 m Range berm with continuous sculpted terrain and embedded weathered shale. Lock the original ground edge and footprint, keep every path and native collider unchanged.

Matched browser evidence: range-berm-proof.json.

### W133 Park Gate grass verge and orchard approaches

Add &park-meadow-verges after the preceding joined review checkpoints. Replace the two flat Park Gate lawns with four meadow strips around existing footpaths and beds. Seat grass on original meadow, keep the 11.8 m through route and original ground heights.

Matched browser evidence: park-meadow-verges-proof.json.

### W134 Two fitted North Ward trade lofts

Add &north-trade-lofts after the preceding joined review checkpoints. Replace the flat lofts of the rope-maker and wheelwright with separate wall depths, pegged timber and recessed glazing or ventilation. Leave original cart bays, awnings, roofs, toe walls and native collision unchanged.

Matched browser evidence: north-trade-lofts-proof.json.

### W135 Replanted Range berm walk

Add &range-berm-footway after the preceding joined review checkpoints. Replace eight faceted shrubs across the Range berm walk with branching foliage and finish the existing south walkway as compressed gravel with fitted stone margins. Keep all existing walking heights and positions.

Matched browser evidence: range-berm-footway-proof.json.

### W136 Park pottery and South Ward market elevations

Add &civic-trade-elevations after the preceding joined review checkpoints. Rebuild two upper storeys: a canted pottery chamber above its open counters and an arched market exchange with a separate clerestory. Retain both lower arcades, roofs, adjoining faces, doors, road, and native collision.

Matched browser evidence: civic-trade-elevations-proof.json.

### W137 North Ward cooper’s drying and loading gallery

Add &cooper-drying-gallery after the preceding joined review checkpoints. Convert the south upper wall to a deep two-bay drying gallery and a taller closed hoist recess. Keep the central door and lower windows in place, and retain the roof, native floor and collision.

Matched browser evidence: cooper-drying-gallery-proof.json.

### W138 South Ward north exchange gallery

Add &south-exchange-gallery after the preceding joined review checkpoints. Rebuild the lot 33 north storey as a three-bay vaulted arcade above the original central door. Keep the other elevations, roofs, streets and native collision.

Matched browser evidence: south-exchange-gallery-proof.json.

### W139 Rebuilt North Lane blind corner

Add &north-lane-corner after the preceding joined review checkpoints. Replace the visually blank north end of lot 20 west with two carved inset openings and stonework. Keep the original west windows farther down the lane, roof, every other wall and the source collision mesh.

Matched browser evidence: north-lane-corner-proof.json.

### W140 South exchange lane and two road mouths

Add &south-exchange-footways after the preceding joined review checkpoints. Fit irregular warm limestone flags and two shallow runoff courses to the original South Ward cross lane and eastern mouth. Close the visible gaps in the blind gallery backs. Preserve the grades, doorways, roofs, and original collision.

Matched browser evidence: south-exchange-footways-proof.json.

### W141 Pump House and sawyer trade storeys

Add &south-trade-masses to the preceding joined review checkpoints. Replace generic upper walls with a high-window pump room and a stepped sawyer loading wing. Keep source grade, roofs, lower doors and original collision.

Matched scene evidence: south-trade-masses-proof.json.

### W142 Park south drying gallery

Add &park-drying-oriel to the preceding joined review checkpoints. Rebuild the upper Park south return as a two-storey canted drying bay with differently deep glazed and louvred slots. Keep the roof, masonry entrance, two service cuts, and native geometry.

Matched scene evidence: park-drying-oriel-proof.json.

### W143 South cross lane and West Gate shoulders

Add &town-street-links to the preceding joined review checkpoints. Join the pump-sawyer cross lane and both inner West Gate shoulders with stone fitted to original ground. Do not move the road, original piers, or collision.

Matched scene evidence: town-street-links-proof.json.

### W144 Range fountain and reservoir public elevations

Add &range-drinking-courts to the preceding joined review checkpoints. Rebuild the water houses' upper fronts with stepped masses and stone-lined recesses. Keep the original fountain and doors, roofs, grade and source collision.

Matched scene evidence: range-drinking-courts-proof.json.

### W145 West Gate wheel-worn limestone carriageway

Add &west-gate-carriageway to the preceding joined review checkpoints. Replace the West Gate central patterned road with worn fitted limestone, fading into the original road at both ends. Preserve the 12 m passage and established native grade and collision.

Matched scene evidence: west-gate-carriageway-proof.json.

### W146 Seat four public roofs onto their wall heads

Add &trade-eave-bearings to the preceding joined review checkpoints. Close the gaps between existing walls and roof decks with joined, stepped timber soffits, heel bearing and fascia for the sawyer, market exchange, fountain and reservoir. Remove the matching duplicate gable triangles that caused stipple on three roofs. Original roof ridge, playable floor, doors, walls and collision unchanged.

Matched evidence and geometry/material audit: trade-eave-bearings-proof.json.

### W147 Stratified stone and weathered track at the West outworks

Add &west-outworks-surface to the preceding joined review checkpoints. bankFinish

Matched evidence and geometry/material audit: west-outworks-surface-proof.json.

### W148 Dye-house drying galleries and kiln clerestory

Add &south-court-trade-faces to the preceding joined review checkpoints. Replace timid upper windows with three useful trade faces: two wraparound dye-galleries with a visible working rack and linen, and a deep kiln hall light. The existing lower door centers, road, support and roof profiles stay put.

Matched evidence and geometry/material audit: south-court-trade-faces-proof.json.

### W149 West quarry grass margins and softened rock joins

Add &west-quarry-regrowth to the preceding joined review checkpoints. Build three meadow margins on original supported ground, excluding the West approach and marked yard tracks. Blend only near-coplanar shading normals on five source rock meshes; ground, climb vertices, indices, hard ledges and collision stay untouched.

Matched evidence and geometry/material audit: west-quarry-regrowth-proof.json.

### W150 Turn the Stable apron and seat the Park court eave

Add &stable-corner-saddles to the preceding joined review checkpoints. Join the two pale strips that turn the Stable weighing-house corner with fitted flags and a flush channel on the measured ground. Seat the short Park court eave as part of the other streetscape. Original doors, playable grade, ridge and collision stay unchanged.

Matched evidence and geometry/material audit: stable-corner-saddles-proof.json.

### W151 Replace the stamped Range Gate carriage strip

Add &range-cart-saddle to the preceding joined review checkpoints. Join court to meadow with 433 worn hand-shaped setts across the original Range Gate carriageway. Fade the new stone into the existing path and retain the original 12 m gate mouth, floor, signs, roof and collision.

Matched evidence and geometry/material audit: range-cart-saddle-proof.json.

### W152 Fit the North Yard terminal and both alley foot bands

Add &north-drain-court to the preceding joined review checkpoints. Shape the North Yard retaining-wall terminal around a shallow blind iron grille and seated masonry, following the existing runnel, then close pale edge strips on the nearby East-West passage. Preserve the source wall, alleys, paths and collision.

Matched evidence and geometry/material audit: north-drain-court-proof.json.

### W153 Rebuild the rear of the Armory and its receiving court

Add &armory-loading-court to the preceding joined review checkpoints. Remove the flat rear render faces from the Armory only. The replacement uses deep working windows, a loading loft, irregular fitted stone, and two low rear court passages. The original receiving-door location, usable space and collider source stay fixed.

Matched evidence and geometry/material audit: armory-loading-court-proof.json.

### W154 Structural sailhouse attic and joined footsills

Add &sailhouse-attic to the preceding joined review checkpoints. Cut four new attic openings into the South Sailhouse face, two with splayed glazing and two with deep movable-looking wood screens, and seat the original loading walk with fitted stone. No change to native doors, roof, ground or collision.

Matched evidence and geometry/material audit: sailhouse-attic-proof.json.

### W155 Carry both Range footways through the original gate throat

Add &range-gate-shoulder-joins to the preceding joined review checkpoints. Fit short footways through both sides of the original twelve metre Range gate, then blend the meadow edge outside with grounded tapered soil. Preserve source gate, grade, centre path and opening.

Matched evidence and geometry/material audit: range-gate-shoulder-joins-proof.json.

### W156 Clear surplus donor surfaces and seal three trade openings

Add &sealed-trade-joins to the preceding joined review checkpoints. Cull the remaining native frame backs clipping the new Armory reveals. Put the existing Sailhouse panes in a low-glare material and seat a continuous opaque inner bearing behind the South Kiln clerestory. Native doors, geometry outside the three faces, paths and colliders remain unchanged.

Matched evidence and geometry/material audit: sealed-trade-joins-proof.json.

### W157 Seat the Park Loggia corner into its pedestrian routes

Add &park-loggia-apron to the preceding joined review checkpoints. Finish the pale Park Loggia perimeter with both fitted apron legs. Keep the existing stone fronts, doorways, sharp original road lip and source collision. Added paired square and alley evidence.

Matched evidence and geometry/material audit: park-loggia-apron-proof.json.

### W158 Join the Armory court paving into its original surrounds

Add &armory-court-links to the preceding joined review checkpoints. Continue the Armory approach through three visible strips of bare ground: the west heel, the turning yard and the light cart mouth. Original support and ground collision retained; all paving sits low above measured ground.

Matched evidence and geometry/material audit: armory-court-links-proof.json.

### W159 Build the south Dye-house circulation lantern

Add &dye-court-stair to the preceding joined review checkpoints. Replace the blank south-facing upper wall with three stepped masses and a taller glazed stair hall. The old closed ground-floor door, west loggia, roof, native ground and collision are kept.

Matched evidence and geometry/material audit: dye-court-stair-proof.json.

### W160 Give both Park upper walls a continuous attic rhythm

Add &park-corner-attic to the preceding joined review checkpoints. Rebuild the Park south and east attic zones above the original oriels. Fitted stone reveals and joined lead shoulders replace stock upper windows while keeping source roof profile, walls below, original lane and collision.

Matched evidence and geometry/material audit: park-corner-attic-proof.json.

### W161 Sculpt the West scramble ledges as stratified stone

Add &west-scramble-strata to the preceding joined review checkpoints. Replace only the five scramble ledges’ opaque vertical render faces with profiled rock strata. Keep all original horizontal faces and painted top markers; native footholds and collision data remain unchanged.

Matched evidence and geometry/material audit: west-scramble-strata-proof.json.

### W162 Supported corner reassessment

Fresh matched supported desktop and phone views for the current staged geometry. Reassess only visible subjects; keep occluded views ungraded. See supported-corner-recheck-proof.json. No art or route change.

### W163 Rebuild the civic obelisk in tapered ashlar and weathered bronze

Add &civic-obelisk-works to the preceding joined review checkpoints. Replace the two straight-sided obelisk shaft render meshes with tapered and banded stone faces, patinated inlaid rails and a retained original cyan landmark on its established plaza plinth. No interaction, source collision, or elevation datum change.

Matched evidence and geometry/material audit: civic-obelisk-works-proof.json.

### W164 Shelter the two civic boards that face the southern approach

Add &civic-board-shelters to the preceding joined review checkpoints. Give the two large plaza notice boards distinct fitted roofs, with slates, timber rafters and protected faces. Preserve old stand labels, posts, interaction surfaces and native collision.

Matched evidence and geometry/material audit: civic-board-shelters-proof.json.

### W165 Carve an elevated north gallery on Market House 25

Add &north-service-gallery to the preceding joined review checkpoints. Replace the flat stock upper bands of Market House 25’s north wall with a five-bay timber gallery, fitted stone brackets, a thin sloped metal canopy and three truly cut high arched vents. Keep the old entrance, other three walls, original roof and collision.

Matched evidence and geometry/material audit: north-service-gallery-proof.json.

### W166 Build the Kiln House east return around splayed vent bays

Add &kiln-east-buttresses to the preceding joined review checkpoints. Replace the flat east return of Kiln House 37 with three staggered wall planes, four sloping stone buttresses and five recessed kiln vents. Keep the native roof, north entrance, paths and collision.

Matched evidence and geometry/material audit: kiln-east-buttresses-proof.json.

### W167 Restore four pedestrian openings on the two Movers delivery alley façades

Add &delivery-alley-walls to the preceding joined review checkpoints. Rebuild two opposing ground-storey walls beside the delivery alley with true recessed shutters and louvers, a continuous foundation course and ashlar lintels. Preserve upper openings, existing door axes, original paving and the playable lane width.

Matched evidence and geometry/material audit: delivery-alley-walls-proof.json.

### W168 Weak street elevations rechecked

Refresh the supported street angles for Houses 11 and 27 south and the Range Loft east. Uses original collision support and independently repeated portrait captures. Updates the inspection record, not any scenery.

### W169 Rebuild Range Loft 41 around a recessed conservatory

Add &range-garden-loft to the preceding joined review checkpoints. Replace nine stock windows with a two-storey conservatory aperture, stepped stone wings, high arched vents, and an ashlar base. Preserve the two original loading door rectangles, old roof, source grade and collision.

Matched evidence and geometry/material audit: range-garden-loft-proof.json.

### W170 Carve an eye-height Cloth Court loading bay and seat its lane edge

Add &cloth-court-loading-bay to the preceding joined review checkpoints. Cut a shallow service bay beside the original cloth shop and door; fit shutters, supported stone landing and a continuous foundation. Keep the existing cloth shop, door, upper windows, route and collision.

Matched evidence and geometry/material audit: cloth-court-loading-bay-proof.json.

### W171 Rebuild the Northwest Flint stair tower and its lane contact

Add &northwest-flint-stair to the preceding joined review checkpoints. Replace the repeated Flint House windows with a stone stair bay, offset wings and fitted ground shoulder. Keep the original entrance, two lower openings, roof, route and collision.

Matched evidence and geometry/material audit: northwest-flint-stair-proof.json.

### W172 Previously ungraded West Town faces checked

Check five supported placements in the current West Town review. Grade only whole-enough visible façades on both layouts. Leave no-seat and heavily cropped faces ungraded; this changes the audit, not any scenery.

### W173 Broader supported West Town façades assessed

Review six broader supported placements after scanning 99 ungraded cardinal façades. Grade only whole-enough visible façades on both layouts. Leave no-seat and heavily cropped faces ungraded; this changes the audit, not any scenery.

### W174 Rebuild the Kiln House south loading elevation

Add &kiln-south-loading-screen to the preceding joined review checkpoints. Replace both stock window rows with an unequal pair of recessed drying bays, two attic vents and a continuous fired-clay spandrel. Retain the original door and threshold, eaves, original ground and collision.

Matched evidence and geometry/material audit: kiln-south-loading-screen-proof.json.

### W175 Replace the vacant Joinery’s rear wall with a timber work elevation

Add &joinery-yard-elevation to the preceding joined review checkpoints. Replace three stock sash windows with a load-bearing timber rail and asymmetrical recessed workshop windows over the unchanged arched door. Keep the east joinery side, the northern shopfront, the existing apron and collision.

Matched evidence and geometry/material audit: joinery-yard-elevation-proof.json.

### W176 Join the Exchange south approach and Park carriageway

Add &exchange-south-street-join to the preceding joined review checkpoints. Replace the exposed pale strip along the Exchange south corner with a supported stone seam joining the two existing pavement beds. Keep original floor, door access and collision.

Matched evidence and geometry/material audit: exchange-south-street-join-proof.json.

### W177 Rebuild the Rope Loft southern work wall

Add &rope-loft-south-works to the preceding joined review checkpoints. Replace the repeating upper stock windows with a recessed rope loft stocking hatch, visible loops of hemp behind the guard, and two high daylight slots. Keep the original arched ground door, roof, and street geometry.

Matched evidence and geometry/material audit: rope-loft-south-works-proof.json.

### W178 Rebuild the Exchange south workfloor and join its pitched roof

Add &exchange-workfloor-verges to the preceding joined review checkpoints. Replace the stock unconnected south windows with a shallow workfloor ribbon, true recessed glazing, a continuous lead hood and fitted stone bearings. Close all four exposed gable verge runs without raising the ridge. Keep lower arcade, doors and collision.

Matched evidence and geometry/material audit: exchange-workfloor-verges-proof.json.

### W179 Fit a continuous stone apron in the Joinery’s open courtyard

Add &joinery-work-apron to the preceding joined review checkpoints. Close the broad bare ground patch between the old paved runs with fitted flags and a drainage course seated on the original grade. Keep the original foundation and route untouched.

Matched evidence and geometry/material audit: joinery-work-apron-proof.json.

### W180 Seat the North Vat Shop loft in its roof and masonry

Add &seated-vats-work-loft to the preceding joined review checkpoints. Replace the bulky forward gable with a shallow fitted slate hood, recessed upper glazing and four tapered stone bearings. Keep the original shop, street doorway, existing roof below the hood and original floor.

Matched evidence and geometry/material audit: seated-vats-work-loft-proof.json.

### W181 Set a distant watershed silhouette behind the West Gate

Add &west-ridge-horizon to the preceding joined review checkpoints. Form two overlapping distant terrain folds, with procedural coppice in the near fold and a lowered saddle on the West road axis. Both mesh groups sit beyond the original west boundary and do not alter walkable terrain, climbing routes or collisions.

Matched evidence and geometry/material audit: west-ridge-horizon-proof.json.

### W182 Ground the West approach in two shallow planted banks

Add &west-road-shoulders to the preceding joined review checkpoints. Fit asymmetric feathered banks, weathered shale and low sedges into the two sides of the original West road. Native track masks keep the routes and their shoulders clear; source grade, floor, and climbing geometry are untouched.

Matched evidence and geometry/material audit: west-road-shoulders-proof.json.

### W183 Fit two drain and threshold runs in the Movers delivery lane

Add &movers-delivery-runoff to the preceding joined review checkpoints. Bring the pale wall-foot seams into the existing alley with narrow flush edge stones. Confirm support against the authored ground and present walking surface. Preserve the middle, original doors and collision.

Matched evidence and geometry/material audit: movers-delivery-runoff-proof.json.

### W184 Rebuild the Weigh House rear around a recessed receipt counter

Add &weigh-house-rear to the preceding joined review checkpoints. Replace small stock window openings with a deep receipt counter, timber loading shutter and working ventilation. Continue the stone perimeter while retaining the door, roof, original floor and collision.

Matched evidence and geometry/material audit: weigh-house-rear-proof.json.

### W185 Broader supported West Town corners assessed

Review ten broader player-height placements after scanning 109 ungraded corners. Grade only paired usable views, and keep blocked corners ungraded. No scenery or play changes.

### W186 Recessed service bays and walk edges

Append &outer-work-bays to W184+ joined review. At the two civic tower west flanks and Range Garden Loft north and west, cut shuttered work bays into actual render walls rather than applying dark decals. Low fitted stone runs join the visible bases to the existing town grade. No added entrances, collision, ground or landmark silhouette changed. See outer-work-bays-proof.json.

### W187 Park dye-workhouse side and street apron

Append &park-dyers-side to the preceding joined review. The east plaster slab is replaced at street level by a recessed sample bench and glazed shopfront, supported binding timber, and a fitted east apron with a rain line. The original upper rooms, access, route, collision and opposite lot 30 were retained. See park-dyers-side-proof.json for matched aspect tests.

### W188 Main Street roof seats

Append &main-street-roof-seats to the preceding joined review. Return and seat the mercers’, joinery, and weigh house eaves into the existing wall heads. Fit slate and caps to all four original slopes instead of leaving the hips bare, without moving the ridge, doors, roof framing silhouette, or playable geometry. See main-street-roof-seats-proof.json.

### W189 North coach yard and Range Hall work elevations

Append &yard-hall-masses to W188+. The coach bay keeps its original opening and loft, with load braces and heavier stone cheek walls. The Range Hall west workfloor reuses the existing door lines and upper rooms, replacing the first window row with two deeply framed ranges of leaded light and structural ribs. See yard-hall-masses-proof.json.

### W190 Four-sided ashlar and sloped caps at the Movers Gate

Append &movers-full-piers to the W189 joined review. Replace the old plain piers and their applied battens with full ashlar shafts, battered bases and seated stone caps within the same native envelopes. Crossing stays open with the exact same route and collision. See movers-full-piers-proof.json.

### W191 Range Watercourt roof seats

Append `&range-roof-seats` to the preceding joined review. The Hall and Garden Loft now have closed roof-to-wall returns with solid Hall gable sockets; the Hall no longer draws a second coplanar triangle on either gable. Existing fitted loft slates, chimneys, roof deck vertex positions and ground are retained. See range-roof-seats-proof.json.

### W192 Range and Movers ground joins

Append `&range-movers-ground` to the preceding joined review. Finish the visible pale Range court ground and the flat Movers training-yard verge with world-aligned limestone, worn gravel and pasture materials. Replace the seven Movers crowns with volumetric sprays, using the same limbs and tree centers and keeping all foliage at least 3.9 metres from the cartway axis. Nine original ground meshes are affected inside the two authoring masks; road and course width, station markers, transforms and collision are unchanged. See range-movers-ground-proof.json.

### W193 Stable coach and Park Hall working elevations

Append `&stable-park-workfloors` to the preceding joined review. Build the Stable coach south loft out of full-depth louvered recesses, and the Park north hall out of paired leaded work lights in tall masonry bays. Preserve the lower doors, roof decks, native lots and routes. New supported views cover the southeast coach and northwest hall corners. See stable-park-workfloors-proof.json.

### W194 Sailmaker canopy and Park approach footing

Append `&loading-saddles` to the preceding joined review. The sailmaker’s awning now takes tension from full rafters, a wall rail and a closed hem, with no street-side posts. The Park north front now has a stone plinth and shallow flags tied to native floor support, keeping the existing arch, threshold and walking lane. See loading-saddles-proof.json.

### W195 Movers and Park street junction finish

Append `&street-junction-ground` to the preceding joined review. Two local, world-space sett finishes replace the exposed pale carriageway strips. Four original mesh materials are wrapped; installed paving, terrain geometry, walk profiles, lots, doors and collision are retained. The stencil tapers into the old Movers alley and works only inside the two documented areas. Run `node demos/west-town-breadth/street-junction-ground-test.mjs` from a checkout with the demo's Three.js dependency installed. See street-junction-ground-proof.json for the independent original-floor hits and matched desktop / portrait captures.

### W196 North service lane working bearings

Append `&north-service-bearings` to the preceding joined review. The blind end of the lane now reads as a stock loft with two deep cambered openings, real closed shutters and lime-bearing masonry. At the rope loft a lapped slab shelter with independent rafters replaces the old cloth; neither working aperture or route is blocked. Below, exposed sand along the North service lane receives a worn mortar bedding finish on the source mesh. Native floor, collision, roof decks and other faces remain as before. `node demos/west-town-breadth/north-service-bearings-test.mjs` checks mounted geometry with the demo's Three.js dependency. See north-service-bearings-proof.json.

### W197 Southern approaches: Stable Gate and Park Gate

Append `&southern-gate-fabric` to the preceding joined review. The two Stable
Gate abutments now use flared limestone plinths, staggered coursing and a
cap that takes the existing oak canopy. Their inside faces preserve the
12 m source opening. Worn stone paving fades into packed paddock earth
with shallow color-only wheel wear. Park Gate's exterior drive transitions
from sandstone to gravel and a soft shoulder against a curved meadow
verge. Every floor treatment runs on original support triangles. Collision,
gate lintels, the landscape GLB and gameplay are unchanged above the ground. Run
`node demos/west-town-breadth/southern-gate-fabric-test.mjs` with the demo's
Three.js dependency for an independent original-floor and pier-envelope
check. Compare the matched desktop and portrait views in the proof.

### W198 Working lofts on the east market walk

Append `&market-working-lofts` to the preceding joined review. Two flat
upper shop walls now project off the service walk in visibly different
ways. At Tinker Rook, a faceted glazed instrument room sits on stepped
stone corbels beneath a five-sided slate hood. Across the way, the Arms
shop adds a covered stock gallery with full-depth joists, three bays,
louver screens and a visible storage recess. Both are built in Three.js,
not painted window outlines. Original roofs, collision, floor geometry and
ground-level fronts are unchanged. The volumes sit over the original
walk at more than 3.1 m clearance and stay within their lot frontages.
Run `node demos/west-town-breadth/market-working-lofts-test.mjs` with
the demo's Three.js dependency; see the proof for matched player-height
desktop and phone captures. This pass is staged architecture, not a
playable upper story.

### W199 South Cross working returns

Append `&south-cross-working-returns` to the preceding joined review.
The sawyer's south face now has a recessed open drying rack and a closed
plank bay with heavy shelves and swept rain hoods. The kiln's south face
now has unequal round-headed lower draft openings with splayed brickwork
and recessed iron grilles. Worn stone paving ties both yards together on
original ground triangles. Both retain the central arch and door, existing
upper openings, roof, original route and native collision. The edited
volumes sit inside the lot envelope. Only the two south elevations were
changed above the ground. Run `node demos/west-town-breadth/south-cross-working-returns-test.mjs`
against the demo's Three.js dependency for original floor and model
checks. The sawyer lane is tight; no crop by itself passes the full wall.

### W200 South Cross wash court

Append `&south-cross-wash-court` to the preceding joined review. Follow the
court between Linen Store and Garden Loft to the former blank curtain.
There is now a recessed stone wash basin with two bronze outlets, a
splayed reveal, and shaped limestone courses. Both pale, disconnected
lane edges transition into worn sett gutters on the original paving support.
This is a visual recess, deliberately not a door or traversal change.
The wall compartment is visually inset without deleting the shared GLB
wall or changing its outer face; the walk surfaces and collider are
unchanged. This is an original procedural Three.js study, not a live
deployment. Run `node demos/west-town-breadth/south-cross-wash-court-test.mjs`
with the demo dependency to verify the wall thickness and support seats.

### W201 Park Lane north workrooms

Append `&park-north-workrooms` to the preceding joined review. No source
GLB, lots, roofs or ground changes. Lot 28's north wall is cut for a
shallow canted timber weaving loft under a sloping hood; lot 30's north
wall has three genuinely recessed masonry work lights with a continuous
stone sill. Doors, the existing shop cut and fitted plinth stay in place.
No accessible upper floor or navigation change is implied. The opposite
sides retain their original meshes and tint seeds. Run
`node demos/west-town-breadth/park-north-workrooms-test.mjs` to check
unaffected material batches and original route support.

### W202 Rope Loft and Wheelwright street beds

Append `&rope-wheelwright-beds` to the preceding joined review. A shaped
stone plinth seats the Rope Loft against the street, replacing its
disconnected patches of low stone. Both original work openings remain
clear. Small staggered setts finish exposed bedding beside the Rope Loft,
at the crossing, and down the Wheelwright's east shoulder on the existing
surface. The center cartway, old raised stones, loaded geometry and
collision are not altered. Use
`node demos/west-town-breadth/rope-wheelwright-beds-test.mjs` to check
the new plinth, unaffected other batches, and original support.

### W203 North Yard work lights

Append `&north-yard-lights` to the preceding joined review. Lot 17's
east middle row now opens into a broad timber loading gallery, under a
swept slate hood with brackets and glazing set behind the loading rail.
Lot 21's south middle row instead uses four deep stone arches seated on
a shared ledge. Both replace actual wall polygons rather than drawing
over the existing windows. The original entries, lower windows, lots,
roofs, ground and collision remain. This is a render-only renovation.
Run `node demos/west-town-breadth/north-yard-lights-test.mjs` to check
unaffected triangles and the original yard support.

### Staged inherited material study

Add `&town-surface-fabric` to the joined West Town review to apply metre-scaled plaster runoff, stone chips and road grit to the named untextured W0b materials and matching visible procedural surfaces. Live game, geometry, route support, generated mesh topology and the baseline GLB remain unchanged. The flag is opt-in, independent of the existing light/occlusion study, and is not a substitute for rebuilding flat stock silhouettes. See `town-surface-fabric-proof.json` for matched desktop and portrait evidence. For filter/clone contract checks, run `node demos/west-town-breadth/town-surface-fabric-test.mjs` from the repository with Three.js installed in `demos/node_modules`.

### Market service elevations

Add `&market-service-elevations` to the joined West Town review with `&market-roofs`. This replaces the outer north face of Tinker Rook and the west face of the lot 24 house. The north hoist floor uses one broad recessed oak gallery; the facing house uses deep masonry arches and tapered piers. Both retain the street width, route support, original roofline and source GLB. This is staged art only, not a change to the game’s collision or runtime. All other elevations and the market-facing storefronts are outside this pass. See `market-service-elevations-proof.json` and run `node demos/west-town-breadth/market-service-elevations-test.mjs` with the demo dependencies installed to verify the geometry.

### Civic gatehouses: lane-facing bases

Use `&civic-lane-bases` with `&civic-east` in the joined West Town review. The inward-facing lower wall of each civic tower is rebuilt: gatehouse 08 has a splayed masonry entrance and gatehouse 09 has a broad, timber-headed receiving recess. The original door center is retained and both doors remain closed. New masonry stops short of the original travel lanes; upper openings, roofs, portal and collision remain in their original positions. See `civic-lane-bases-proof.json` for fixed-camera comparisons; run `node demos/west-town-breadth/civic-lane-bases-test.mjs` with the demo dependencies installed for independent geometry checks.

## W207: Park and Range workshop silhouettes

Append `&ward-cross-roofs` to the current joined West Town review. The
Dye Court at Park (lot 35) receives a broad south cross-gable in weathered
red slate and a recessed glazed attic. The Range Garden Loft (lot 41)
receives a narrower ventilated north cross-gable and a 3.56 m-wide
warehouse slot cut through two upper storeys on the west. Fit valleys
against the existing primary roof plane and keep every added element inside
its lot. The west slot has deep returns, a masonry arch, inset shutters,
and real timber floor edges; existing lower shutters and openings stay.
This does not add an accessible interior, change collision or certify play.

Verify geometry from source with `node demos/west-town-breadth/ward-cross-roofs-test.mjs`.
The paired before/after keys are `south-ward-parkside-roofs` and
`south-ward-meadow-roofs`; route supports and the independent portrait
render comparisons are recorded in `ward-cross-roofs-proof.json`.

## W208: Park Lane massing from street height

Append `&park-lane-massing` after the prior joined-town flags. Lot 28's
upper eastern frontage is now a 9.75 m recessed timber gallery with deep
look-in faces rather than two repeating rows of shutters. The original
shop bays still sit underneath it, joined to the existing footway with
a low supported stone footing. Lot 30's northeast faces are clipped back
onto a rising chamfer (24 cm at the foot, 1.50 m at the eave); an angled
masonry plane, a fitted soffit, and a new pipe route close this corner
below the existing hip. Both are render-only: no new playable interiors,
no changes to source GLB, native door anchors, or collision.

Geometry check: `node demos/west-town-breadth/park-lane-massing-test.mjs`.
Use the existing `park28-north-east-review`, `park-28-east-court`, and
`park30-north-east-review` views at the same camera heights with both
flags states. The original ground and staged Chromium results are
recorded in `park-lane-massing-proof.json`.

## W209: Stable receiving yard and West Arrival

Append `&arrival-workshop-masses` to the existing joined-town flags.
The Stable rear face replaces the straight fascia and shallow window row
with three deep masonry pockets, a broad closed hay-loading bay, and a
cambered rain hood. At West Arrival, Zip House has a deep, two-storey
street loading front between tapered limestone piers, replacing the four
central upper windows. Lower openings, the original door and deck, the
Stable roof, native copies, and the public route remain unchanged.

Run `node demos/west-town-breadth/arrival-workshop-masses-test.mjs`.
The source check measures each envelope against fixed access limits.
Matched staged views use `stable-rear-corner` and `west-zip-street`.
See `arrival-workshop-masses-proof.json` for the browser receipt under
the same flags and original player-height camera support.

### Working street joins (W210)
`&working-street-joins` replaces the Stable receiving yard's central field of
uniform setts with a rebuilt west door apron, thresholds, loaded and returning wheel courses, crown and
passing footway. North Yard lane mouths use broad sandstone threshold flags and dark
shoulder stone on the proven lane footprint. The original grates, floor
and collision are unchanged. The local
ground-ray checks and matched staged Chromium captures are recorded in
`working-street-joins-proof.json`; no native release or scoring change implied.

### Farrier and Zip House street fronts (W211)
`&farrier-and-zip` replaces the farrier's blank North Yard west face with a
two-storey forge frontage and five closed openings sunk behind their stone
reveals. It reframes Zip House's street entrance with stone jambs and a
timber lintel, and applies a local-coordinate oak and iron finish to the
same original door mesh. Neither changes the roof, source collision or
paths. See `farrier-and-zip-proof.json` for matched staged Chromium evidence.

### North Yard cistern and Park Hall west upper workrooms (W212)
`&ward-civic-masses` reworks the blind North Yard wall terminus as a closed
cistern face with a tall stone arch and tapered shoulders. Park Hall retains
its ground-floor loggia and roof but replaces the repetitive west upper
wall with deep workroom lights and a sheltered horizontal break. The
artwork preserves the native wall, doors, drainage and walking geometry.
The fixed player-height Park Hall capture is `park-hall-west-massing`.

### Reservoir gallery and Sailmaker loft (W213)
`&reservoir-and-sailworks` installs a deep, shaded reservoir gallery above
the original pair of lower closures on Range's west elevation. Movers gets
a canted sail-drying loft with recessed curved screens above the existing
supply door and two racks. Original roof, route and collision geometry are
untouched. The matched player-height views use the staged town review.

### Planted approach edges (W214)
`&planted-approach-edges` ties the Park orchard edges into the original
ground with low stone terraces and foliage drifts. Range's two separate
dry scrub banks taper into the original approach, clear of its transverse
stone crossing. All four shapes use sampled source ground, preserving the
original travel lanes, terrain and collision. The proof records both
protected routes and matched staged browser cameras.

### Market upper hall and Stable coach court (W215)
With `&market-service-elevations&market-coach-interfaces` enabled, the
four existing lower arches still frame the market lane. Above them a
recessed, timber-screened guild hall and two smaller side openings give
the upper story a clear hierarchy. Stable's coach court gets a narrow
drain and fitted unloading flags transitioning into larger turning flags.
The paving follows the original bearing surface; no source collision,
terrain, or carriage opening changes.

### Continuous footing at West Gate and South Cross (W216)
`&continuous-footing` traces the original terrain beneath four ribbons.
On West Gate's outside approach, gravel fades into dry verge along both
sides of the carriageway. In South Cross, damp edge staining fades into
the existing paving as it leads to the wash court. The original center
lines and collision remain intact. The comparison is a staged visual
review, not a playable terrain change.

### Sky-lit Market and North Yard glass (W217)
`&sky-lit-glazing` brings back a muted sky and warm ground reflection
in the rebuilt Market arcade and two North Yard shop elevations. The
reflection is evaluated against the existing pane normals and camera
angle, with slight hand-glass distortion. The actual window recesses,
lead grids, dark unglazed bays, doors, and original routes are unchanged.
This is a local visual treatment, not a baked or panoramic reflection map.

### Pump House hood and Cloth Yard loading sail (W218)
`&trade-weather-shelters` adds two distinct overhang silhouettes. A
ribbed rolled-copper hood bears on the stone Pump House storefront.
The Cloth Yard loading bay receives a hanging flax sail, tied back
above the existing arch. Neither cover lands on a ground post or
changes the door, terrain, or source collision.

### Distinct court tree crowns (W219)
`&court-crown-forms` keeps North Court's lime and Stable's pear in the
same existing beds but replaces their silhouettes. The lime sends broad
curving forks over the court; the pear has a narrower, more upright crown.
Tapered leaflets follow the shoots, leaving uneven lighting gaps instead
of forming disconnected balls. The bed, lane support and collision stay
unchanged.

### Stable terminal frame and corner audit (W220)
With `&stable-terminal-bearing`, tapered ashlar feet and a broader
outer arch frame the blind Stable service recess. The original door
and traversal asset stay unchanged. The corner audit separately
records current supported views in wards where visual assessment was
pending; a partly hidden face still does not count as graded.

### Joined Movers Gate exteriors (W221)
`&movers-joined-exteriors` returns the caravan office's west roof edge
into solid flashing, timber and a bearing heel. On both sides of the
gate, fitted stone at the curtain foot fades into gravel and grass
on the surveyed exterior ground. The rope loft's existing timber front,
roof ridge, doorways, cartway and collision do not change.

### Park Gate curtain landings (W222)
`&park-curtain-landings` ties the two exterior curtain feet into
their approach with splayed stone landings, fitted ledges, shaped banks and
small rooted grass drifts. The reviewed corridor stays clear for
6.24 m on either side of the center line. The source walk surface,
wall, bridge, and native collision are not edited.

### North Court granary elevation (W223)
`&north-court-granary` replaces the rectangular Lot 20 wall with a
courtyard elevation in bonded ashlar, deep shuttered openings and a
6.84 m recessed timber loading loft under a continuous slate brow.
The other three elevations and prior West Lane joinery stay in place. The visible pitched roof is retained from the source
mesh, and both door centerlines and the native floor and collision are
unchanged. The two reviewed seats face the courtyard, not the blind rear.

### Park Hall vaulted market counters (W224)
`&park-hall-vaults` works with `&ward-civic-masses`. It keeps Park Hall's
upper elevation and north workfloor, and replaces the three shallow
west loggias with bonded-ashlar vaults under a shared sill. Individual
counter layouts fit oil jars, a weighing station and grain sacks.
The chambers are closed at the back and at the counter line. Their
projections stay inside Lot 39; the original paving and parcel collision
are not modified. Compare `bay-39-west` and `cross-view-39-north-west`.

### Range Fountain north service face and gable (W225)
`&range-fountain-quarter` retains the drinking court and its pavement.
The north wall now has splayed workshop lights above the existing
central door. With `&trade-eave-bearings`, the east roof end uses a
fitted masonry gable, recessed louvre and slate verge over the
continuous eave. The roof pitch, original roof placements, drinking
fountain, door axes and route surfaces are unchanged. Compare
`fountain38-south-east` and `range-fountain-north-east`.

### W226 South back alley working bays
Append `&south-alley-workbays` to the preceding joined review with
`&park-north-workrooms`. Two opposing lower façades read as working
buildings rather than uninterrupted plaster: a segmented rinsing bay with
stone reveals and pottery on Lot 28's south face, and a timber louvred cloth
inspection bay on Lot 30's north face. The openings are cut into the staged
shells, end at recessed backings, and leave the original entrances, higher
windows and native walk surfaces in place. Both faces remain inside their lots.
The existing staged setts gain a shallow, darker center runoff course;
stone supports and overall street width are unchanged.

Run `node demos/west-town-breadth/south-alley-workbays-test.mjs` for the
ray and bounds checks. See `south-alley-workbays-proof.json` for matched
walking-height views and ledger changes. This does not replace a gameplay
or physical-device traversal check.

### W227 South Exchange east workwall
Append `&exchange-east-workwall` after the preceding joined review with
`&park-trade-base` and `&trade-eave-bearings`. Lot 33 east trades its
pale flat upper wall for a recessed, 4.38 m arched inspection window
and a masonry gable with a smaller ventilated upper opening. The lower
portals, stonework, original ridge, lot limits and original route
geometry are retained. `exchange-east-workwall` is a supported direct
east review pose. The matching proof is `exchange-east-workwall-proof.json`.
Run `node demos/west-town-breadth/exchange-east-workwall-test.mjs` for
mesh checks. Browser comparison is not a native traversal test.

### W228 Kiln House north working base
Append `&kiln-north-workbase` to the joined review with
`&south-court-trade-faces`. Lot 37's lower wall is bonded masonry around
a recessed cooling rack and a smaller grilled clay-sample bay. Both are
shallow closed stages, not additional doors. Keep the original center
entrance, kiln clerestory, upper wall, hip roof, lot, and original footway.
Run `node demos/west-town-breadth/kiln-north-workbase-test.mjs`; the matched
desktop and portrait records are in `kiln-north-workbase-proof.json`.

### W229 North Back Alley Joiners frontage
Append `&north-alley-joiners` to the joined review. Lot 24's street-facing
north rendering gets a canted timber working loft, short workshop screens,
recessed upper lights and a continuous fitted stone base. Retain the
native center door mesh and threshold, original footway and roof profile,
and the west arcade. `joiners-north-wall` is the matching oblique
player-height review pose. See `north-alley-joiners-proof.json`; run
`node demos/west-town-breadth/north-alley-joiners-test.mjs` for checks on
the actual donor GLB geometry. This is a visual staged option.

### W230 North Back Alley west cistern panel
Append `&north-alley-cistern` to the joined review. The previously blank
western terminal gains a closed cast-iron inspection panel and intake
beneath two battered stone piers. A short stone apron joins the original lane to the panel. The original curtain, wall top, ground,
and route remain unchanged. This is a shallow end-wall relief with a
0.202 m maximum projection, not a playable opening. Use
`north-alley-west-terminal` and `north-alley-west-return` for matched views.
Run `node demos/west-town-breadth/north-alley-cistern-wall-test.mjs` for
the native geometry and relief checks.

### W231 North Back Alley east curtain
Append `&north-alley-east-bearings` to the joined review. Splayed stone
wings and narrow paved returns flank the existing closed service arch,
leaving its central appearance and route alone. Retain the original
curtain, top line, native walking surface and collision. Run
`node demos/west-town-breadth/north-alley-east-bearings-test.mjs` to
check projected relief, source geometry and supported side paving.

### Stable west ventilation (W232)

Add `&stable-west-ventilation` to the current joined town-walk flags. This replaces both west upper wall panels with stone bases and recessed, louvered stalls beneath a continuous timber plate. The original passage between panels, north arcade, south wall, footings, native roof, and movement are not edited. Editable Three.js is in `stable-west-ventilation.mjs`; run `node demos/west-town-breadth/stable-west-ventilation-test.mjs` with the demo dependencies installed for cut, projection and footprint checks against the original GLB.

### Park workshop returns (W233)

Add `&park-workshop-returns` to the joined town-walk flags with `&park-north-workrooms`. Lot 28's former standard west elevation is replaced by a stone workfloor with inset drying vents; Lot 30's north upper shop windows are replaced by a closed, recessed cloth drying loft. Their existing roof and ground, door locations, and the Park Lane chamfer stay in place. Editable geometry is defined in `park-workshop-returns.mjs`. Run `node demos/west-town-breadth/park-workshop-returns-test.mjs` to verify its cutouts, original lower door and window ray hits, and clearance at the chamfer.

### Main Street upper fronts (W234)

Add `&market-upper-fronts` to the joined town-walk flags (requires `&market-roofs` for Tinker Rook). Lot 01 swaps its stock upper south panels for a joined recessed timber workshop gallery. Lot 03, the vacant Mercers Guild, swaps its upper windows for a broad, stone-backed hall band. Storefronts, the vacancy notice, lower wall UVs, doors, thresholds, roof geometry, lot bounds, and native movement are retained. Editable source is in `market-upper-fronts.mjs`. Run `node demos/west-town-breadth/market-upper-fronts-test.mjs` to validate original donor triangle bounds, preserved lower-wall ray hits, and recess depth through both new upper fronts.

### Civic watch chambers (W235)

Add `&civic-watch-chambers` to the joined town-walk flags. On the plaza-facing side, the north tower's two lower rows of small apertures are replaced by one deep three-light watch chamber; the south tower gets two lower arched chambers with distinct sizes. Both preserve the ground-level work bays, lane entrances, uppermost openings, parapets, roof decks, gate portal, original paving and collisions. Geometry is authored in `civic-watch-chambers.mjs`. Run `node demos/west-town-breadth/civic-watch-chambers-test.mjs` to verify depths, native geometry references, and unchanged lower-wall samples.

### East Gate ironwood valley skyline

Add `&east-ironwood-folds` to the joined Three.js art review with
`east-outside` on. This adds three off-map, procedurally folded ridges,
with asymmetrical wooded slopes behind a low saddle. The closest
mesh sits beyond the 110 m source terrain edge; road and collision
remain stock. See `east-ironwood-folds-proof.json` and run
`node demos/west-town-breadth/east-ironwood-folds-test.mjs`.

### Stable Gate paddock approach

Toggle `&stable-paddock-approach` in the joined town review. The existing
limestone-to-road transition continues into a hoof-worn track and damp
pasture shoulders. Irregular, ground-seated sedges sit well outside the
12 m gate opening and the existing paddock road. No fence, path width,
floor height, collision mesh or source GLB was changed. See
`stable-paddock-approach-proof.json` and run
`node demos/west-town-breadth/stable-paddock-approach-test.mjs` to check
the source ground and out-of-lane bounds.

### Curtain trade arcades

Use `&curtain-houses&curtain-trade-arcades` with the joined town review.
The Cooper Loft has three stepped timber-backed shutters on its north
face; the Linen Gallery has three wider recessed arcades on the south.
These are upper-exterior changes, not full-façade coverage. Existing
roofs, the flat Linen Gallery deck and the original floor are retained.
See `curtain-trade-arcades-proof.json` and run
`node demos/west-town-breadth/curtain-trade-arcades-test.mjs`.

### North and south curtain foundations

Add `&curtain-battered-toes` to the joined town preview. Three receding
stone courses connect the existing north Cooper and south Linen wall
sectors to their grades. They seat against measured limestone, follow
the original ground, and stop well away from the gates. Original walls
and all route, collision, floor and gate meshes are kept. See
`curtain-battered-toes-proof.json` and run
`node demos/west-town-breadth/curtain-battered-toes-test.mjs`.

### Civic lane gatehouse galleries

With the staged joined-town route and civic gatehouses enabled, add
`&civic-lane-loggias` to cut two structurally different middle-floor galleries
into the lane elevations. Lot 08 uses a pointed stone surround and three
recessed lights; lot 09 uses a canted timber surround and four lights.
The lower doors, outer elevations, original portal and roof walk are kept.
The stock GLB and route probes are untouched. Reproduce the browser check at
`civic-08-lane` and `civic-09-lane`; try the opposing corner controls
`cross-view-8-north-west` and `cross-view-9-south-west`. See
`civic-lane-loggias-proof.json` for matched desktop/portrait evidence and
`node demos/west-town-breadth/civic-lane-loggias-test.mjs` for the source check.

### Civic paving and bounced light

The staged joined-town route accepts `&civic-court-bounce` for a local
surface and lighting pass. Mineral fines soften the joints along the central
walking line; a fixed diffuse-bounce mask opens deep shade at the opposing
gatehouse fronts. Both grade smoothly to zero beyond the square.
No lights, meshes, post-processing pass or collision changes are added.
See `civic-court-bounce-proof.json` for matched evidence and run
`node demos/west-town-breadth/civic-court-bounce-test.mjs` for scope checks.

### Civic Square paving layout

Use `&civic-paving-layout` in the staged joined-town civic review. The west
and east procession runs have small cart setts between separate flagstone
paths; two monument landings fan outward in granite courses; the shelter
yards use finer irregular blocks. All six patterns are clipped to their old
rectangles, and the underlying route, plinth and original landscape stay put.
Run `node demos/west-town-breadth/civic-paving-layout-test.mjs` for geometry
checks. See `civic-paving-layout-proof.json` for paired route-level captures.

### Range waterworks weather hoods

Add `&range-waterwork-hoods` to the staged joined-town route. The wall
fountain gains a continuous shallow metal hood; the reservoir receiving
doors gain two separate folded hoods. Brackets return to the walls rather
than adding posts in the lane. Original doors, rooflines and ground remain.
Run `node demos/west-town-breadth/range-waterwork-hoods-test.mjs` for source
checks and see `range-waterwork-hoods-proof.json` for matched screenshots.

### W244 Range Gate chalk and coppice

Add `&range-chalk-coppice` alongside `&range-berm` after the preceding joined review checkpoints. Four low chalk exposures sit within the existing rounded Range berm, with alternating open bands and crooked coppice near the crest. The receding skyline is meant to read through the arch at walking height, not only in elevated shots. Nothing is added to the walkable verge. The original base, berm mesh, source route and collision stay in place.

Tune the scars and groves in `range-chalk-coppice.mjs`; the review samples heights from `range-berm.mjs`. Run `node range-chalk-coppice-test.mjs` from this directory with the demo dependencies to check rooted placement, deterministic buffers, envelope limits and native geometry. Matched staged browser evidence: `range-chalk-coppice-proof.json`.

### W245 Movers Gate earthworks

Add `&movers-yard-earthworks` alongside `&movers-trade` in the joined walking review. The new east shoulder replaces the exposed low wall with backed masonry, a graded earth return and a continuous toe. The west retaining heel is similarly seated, without a drainage channel; the loading apron fits irregular setts under the retained canopy and feathers out before the cartway. Neither edit changes the native floor, route, gate clearances, or canopy.

Tune the shoulder profile and loading area in `movers-yard-earthworks.mjs`. Run `node movers-yard-earthworks-test.mjs` from here with the demo dependencies. It checks the original GLB's source buffers, local floor rays, the no-build strip and mesh repeatability. Matched staged browser evidence: `movers-yard-earthworks-proof.json`.

### W246 Park workshop corners

Add `&park-workroom-corners` with the joined ward and earlier Park workroom flags. The northwest dye workshop returns onto a clipped masonry corner instead of a square seam. The northeast drying house preserves its previous cut, roof closure, and drainage pipe, but replaces its flat return with masonry and an inset timber vent. Both visible edits stay within the original lot footprints and keep the native routes, geometry, and doors.

The shared corner surfaces and cuts live in `park-workroom-corners.mjs`; `node park-workroom-corners-test.mjs` checks winding, closed panel coverage, the recessed vent, and deterministic geometry. Matched player-height browser evidence: `park-workroom-corners-proof.json`.

### W247 Main Street shop corner bearings

Add `&market-corner-bearings` with `&market-upper-fronts` in the staged
joined-town walk. Tinker Rook and the vacant mercers' hall now have
bonded masonry bases with alternating legs along both elevations.
Rook's timber posts carry the masonry up to the preserved gallery;
the mercers' corner courses terminate at the existing arcade belt.
The shop apertures, native ground and roof envelopes are retained.

For matched framing add `&market-corner-review`. This pins the archived
public camera seats for the four shop corners and checks their native
ground support. The Rook southeast seat is a supplemental angle.
Run `node market-corner-bearings-test.mjs` with the demo dependencies.
Scene and paired capture evidence: `market-corner-bearings-proof.json`.

### W248 Joinery and Weigh House west elevations

Add `&lease-west-elevations` to the staged Main Street study. The vacant
joinery uses a timber jetty and glazed bench bays; the former weigh house
uses a low structural stone arcade vocabulary with recessed shutter and
door reveals. The existing door axis, roof and native walk are unchanged.
The west face is replaced once per lot; every other facade keeps its
previous tint sequence. Pass `&lease-west-review` for the fixed archived
Weigh House test seat and use the existing `bay-04-west` view for Joinery.
Run `node lease-west-elevations-test.mjs` with the demo dependencies.
Paired staged evidence is in `lease-west-elevations-proof.json`.

### W249 Main Street worn paving

Use `&main-street-worn-paving` with the staged joined-town Main Street
review. The carriageway uses staggered small setts with tamped wheel runs.
The sides transition across two flush runoff seams to wider flags. The
finish uses world-space coordinates and wraps the existing ground and
paving materials without a new mesh, physics or height change. Coverage
fades at the outer edges; steep or elevated surfaces do not receive it.
Test with `node main-street-worn-paving-test.mjs` from this directory.
Paired staged walking-height evidence: `main-street-worn-paving-proof.json`.

### W250 Main Street workshop pockets

Use `&market-workshop-pockets` with the Main Street study. The Joinery
and Weigh House keep their original display apertures, thresholds and
closed entrance axes. The existing shallow-looking bays are filled with
inset millwork and distinct stationary counter contents. New millwork
stays behind the public walk, with a bounded indirect fill inside the
recesses. Native art, roof, floor, and gameplay buffers remain untouched.
Run `node market-workshop-pockets-test.mjs` from this directory.
Matched staged evidence: `market-workshop-pockets-proof.json`.

### W251 · Civic corner counterforts

Use `&civic-arris` with the joined town and Civic gatehouse study.
Four folded, tapered limestone bearings wrap the two lane-facing tower
corners on each lot, finishing inside the original footprint. The native
portal, doors, watch rooms, loggias, decks, and collision asset stay in
place. Use `&civic-arris-review` for the four previously surveyed walking
camera positions. Run `node civic-arris-test.mjs` from this directory.
Matched staged browser evidence: `civic-arris-proof.json`.

### W252 · Stable roof and gables

Use `&stable-roof-halls` with the joined town and Stable yard rebuild.
It replaces only the Stable roof skins and both end trusses, preserves
both original signs and the existing covered arcade, and keeps the
wall, cart routes, and collision assets unchanged. Use `&stable-roof-review`
for the two wider supported gable views. Run
`node stable-roof-halls-test.mjs` from this directory. Matched staged
walking-height evidence: `stable-roof-halls-proof.json`.

### W253 · Stable cartway and footways

Use `&stable-cartway-skin` in the joined-town Stable study. The stone
patterns and shallow drain shading follow the same street plan across
five original surfaces. The native curb, ground, props, and W239
paddock are unmodified. The facade materials and W252 roof are untouched.
Run `node stable-cartway-skin-test.mjs` from this directory. Compare
matched desktop and phone views in `stable-cartway-skin-proof.json`.

### W254 · Northwest workyard elevations

Use `&northwest-workyard` with the joined town to rebuild the lower
south elevation of Weavers 13 and Wheelwright 14. Timber infill and ashlar
are cut around the original apertures, and the caps stay inside each
lot. Use `&northwest-workyard-review` for the four archived camera
positions. The doors, other facades, roofs, route geometry and original
lot meshes are retained. From this directory, run
`node northwest-workyard-test.mjs`. Matched staged evidence is in
`northwest-workyard-proof.json`.

### W255 · Northwest shared cart court

With the joined town, combine `&northwest-court-floor` with
`&northwest-workyard&northwest-workyard-review`. The native sand mesh
south of Weavers 13 and Wheelwright 14 now carries a worn cart court:
weathered flags at the shop approaches and cross-lane join, compacted
aggregate in the center and softer edges along the south. Two shallow
wheel marks are rendered in the material; neither geometry nor path
collision is changed. From this directory run
`node northwest-court-floor-test.mjs`. Matched staged evidence is in
`northwest-court-floor-proof.json`.

### W256 · Zip House service elevations

Enable `&zip-service-returns` on the joined town. The north receiving face
now has a bearing plinth, braced timber infill, and a continuous drip
plate; the east alley face uses cut stone and tapered masonry piers.
The existing openings, roof, street entry and original gameplay mesh are
retained. From this directory run `node zip-service-returns-test.mjs`.
Matched browser evidence is in `zip-service-returns-proof.json`.

### W257 · Northwest cross-lane saddle

Enable `&cross-lane-saddle` in the joined town with the Market aprons
and Northwest court. A world-space stone treatment connects the old
north cross lane to the apron and adjoining courtyard. Weathered wheel
bands and a shallow drain are material effects, and the existing raised
setts keep their carved geometry. From this directory run
`node cross-lane-saddle-test.mjs`. Matched evidence is in
`cross-lane-saddle-proof.json`.

### W258 · Market Weavers northwest frontage

Enable `&market-weavers-corner` in the joined town. Lot 23 retains its
rebuilt limestone ground storey, framed lime infill and individual
slate drip caps wrapping visually from the west front to the north
return. The original fifteen apertures and roof remain; the new artwork
sits within the source parcel. From this directory run
`node market-weavers-corner-test.mjs`. Matched evidence is in
`market-weavers-corner-proof.json`.

### W259 · Sailmaker working frontage

Enable `&sailmaker-working-front` in the joined town. On the west
face of lot 19, the two retained recesses now contain working benches,
rolled canvas, and curved hanging sail samples behind dressed stone
piers. The existing canopy, roof, aperture extents, route surfaces and
gameplay collision remain unchanged. Run
`node sailmaker-working-front-test.mjs`; matched browser evidence is in
`sailmaker-working-front-proof.json`.

### W260: Shaped working canopies at Park

Use the existing joined town-walk browser preview flags plus
`&park-workshop-returns&park-workroom-corners&park-working-canopies`. Lots 28
and 30 have sloped canopies tied to the upper dye-house vents and drying
gallery. Their depth and pitch differ with the underlying elevation. Native
streets, collision, openings and roof masses are unchanged.

Run `node demos/west-town-breadth/park-working-canopies-test.mjs` with the
existing Three.js dependencies. The test checks deterministic geometry,
clearance, and a continuous descending profile across both canopies.

The north hood stops clear of the projecting Cloth Court gable instead of
covering it. The `park28-hood-street` comparison seat reuses the supported
northwest corner position but points into the west alley.

### W261: Range hall and reservoir workfronts

Add `&range-workfronts` to the joined town-walk flags. The measuring hall
(lot 42) now has tall recessed work lights with stone arches. The neighboring
reservoir (lot 43) instead has wide low louvred bays. A continuous stepped
stone base ties the elevations to the street. The original west door axes
and dimensions, native GLB, collision, roofs and street network are retained.

Run `node demos/west-town-breadth/range-workfronts-test.mjs` with the existing
Three.js dependencies. It checks both envelopes, doorway and upper recess
depth, wall closure and deterministic geometry. Three archived original
walking-height seats are pinned in poses.mjs for paired review.

### W262: Main Street northwest corner cuts

Add `&main-street-corner-cuts` to the joined town-walk flags (including
`market-lane-returns` and `lease-west-elevations`). Lots 02 and 04 replace
two square render corners with diagonally cut masonry and a recessed
worklight on each angled face. The original signs, door axes, ground,
roof source and collision asset remain intact. The footprint is visual only.

Run `node demos/west-town-breadth/main-street-corner-cuts-test.mjs` with the
existing Three.js dependencies. It checks the render-only replacement
against the native mesh and checks closure, opening depth and deterministic
geometry on both angled faces.

The lot 02 chamfer is deliberately asymmetrical. The cut is shallow on
the signed north frontage, preserving the stock north windows, and runs
deeper along the west service wall.

### W263: Stable rear and hay weigh-room bearings

Append `&stable-bearing-walls` to the joined town-walk review with the Stable yard renovation, arrival workshop bays and hay loft enabled. At lots 07 south and 26 north, eight raked masonry piers seat the rear weather roof and the weigh-room loft floor. The weigh-room joist ends and soffit are above the existing cart entrance, below the original recessed hatch. Both face origins, roofs, openings, and native movement geometry remain unchanged. Edit the two plans in `stable-bearing-walls.mjs`; use `stable-bearing-walls-test.mjs` to check projection and original aperture clearance. Compare `stable-rear-face` and `stable-hay-north-east` from the saved player-height cameras. The close rear portrait crops the changed piers, so that grade stays unchanged. The gate and outside north views are diagnostic only.

### W264: Projecting inner civic gatehouse galleries

With the paired town walk and `civic-lane-loggias` enabled, append `&civic-projected-galleries`. This moves the existing inward-facing gallery bays out into a stone oriel on the north tower (lot 08 south) and a timber tally gallery on the south tower (lot 09 north). Their real windows, mullions, and reveals move together; the new cheeks, bed, and covers tie each back into the wall. Doors, tower roofs and native passage are unchanged. Edit the projection plans in `civic-projected-galleries.mjs`; run `civic-projected-galleries-test.mjs` for glass alignment, native deck preservation, and clearance. The tracked proof compares the two established walking-height viewpoints on desktop and phone.

### W265: Main Street east workrooms

Append `&market-east-workrooms&market-corner-review` with market roofs and `market-upper-fronts` enabled. Lots 01 and 02 replace their earlier upper east render walls and clip-on lofts. In their place are a timber bench loft and a stone stockroom with deep, independently shaped reveals. The original shop fronts, signage, lower east walls, northwest corner cut, roofs and walkable layout are retained. Edit `market-east-workrooms.mjs`; run `market-east-workrooms-test.mjs` to verify the new reveals, preserved native faces, and compatibility with the northwest clip. Use `lot-01-south-east` and `corner-lot-02-north-east` for matching desktop and portrait.

### Market roof halls

Add `&market-roof-halls` to the joined town-walk review with
`&market-house-returns&market-service-elevations&market-coach-interfaces`.
Lot 24 replaces its stock flat lid and crown trim with a lengthwise slate hall.
Lot 25 replaces its legacy hip with a cross-axis clay hall and fitted eaves.
Both roofs have continuous underlay, separate courses and a seated chimney.
The west arcade, service entrances, house walls, lot boundaries and native
walkable geometry are unchanged. The optional `&market-roof-review` flag
pins the two historic survey cameras and checks their native ground support.

Run `node demos/west-town-breadth/market-roof-halls-test.mjs` with the demo
Three.js dependency installed to check original mesh scope, parcel bounds and
continuous roof coverage. See `market-roof-halls-proof.json` for captures and scores.

### Market street saddles

Add `&market-street-saddles` to the joined town-walk flags. Two bend
approaches share a staggered stone course, darker damp band and shallow visual
runoff along the guild hall and service house. The corners taper into the
original street rather than starting a fresh strip at each doorway.
Fitted stones and shading follow measured ground. Original geometry and collisions are
unaltered. Use `&market-roof-review` for the same supported player-height views.

Run `node demos/west-town-breadth/market-street-saddles-test.mjs` to check
material scope, measured supports and boundary controls. See
`market-street-saddles-proof.json` for paired desktop and phone evidence.

### Stable and Cloth Court rear elevations

Add `&two-trade-rear-walls` to the joined town-walk review alongside
`&stable-trade-base`. The south and west walls of lot 26 have a fitted
weighing loft instead of the row of small upper windows. The lot 27 north
wall gets two deep arched cloth bays, not a second copy of its shop front.
The original door, lower portals and roof geometry stay in place.

Use `&two-trade-rear-review` for the fixed Cloth Court north camera; the
Stable corner uses the existing `cross-view-26-south-west` view. Run
`node demos/west-town-breadth/two-trade-rear-walls-test.mjs` to verify aperture
depth, solid edges and unchanged lower entrances. See the paired captures in
`two-trade-rear-walls-proof.json`.

### Cloth Court ground join

Add `&cloth-court-ground-join` to the joined town-walk review. The north
Cloth and Dyers approaches use fitted stone, shallow runoff courses and
lower wall bases that turn the existing northwest chamfer. Thresholds,
walkable native geometry and collisions are unaltered. The route review
flag `&cloth-court-route-audit` opens two additional public-ground seats.

Run `node demos/west-town-breadth/cloth-court-ground-join-test.mjs` to verify
the original geometry references, new ground contact and original door
clearance. See `cloth-court-ground-join-proof.json` for the views and scores.

### Park Drying House weather arcades

Add `&park-drying-arcades` to the joined town-walk review. The south work
lane gets a clear-span roof, thick soffit and masonry brace seats without
adding posts in the lane. The northeast chamfer gets a short hood seated
on a splayed stone pier and connected lower base. Both keep the original
doors, vent, circulation and collision.

Run `node demos/west-town-breadth/park-drying-arcades-test.mjs` for roof
coverage, clearances and original geometry scope. The matched player-height
views and scores live in `park-drying-arcades-proof.json`.

### Caravan counting room and Dye Court loom hall

Enable `&merchant-workrooms` on the joined town-walk review (with
`&dye-court-stair`). The Caravan Office west wall trades a grid of
small upstairs openings for a single glazed room borne on stone and
timber. The Dye Court south wall has a deep arched loom hall, separate
stair light and woven cloth under the old eave. These are replacements of
the upper shells, not props pasted over the existing walls. The original
ground-floor frontages, review routes, and native collision are retained.

Run `node demos/west-town-breadth/merchant-workrooms-test.mjs` for the
reveal and doorway clearance probes. Matched desktop and phone views,
route coverage and ratings are in `merchant-workrooms-proof.json`.

### West and Range Gate approach fabric

Enable `&gate-approach-fabric` on the joined town-walk review. The West
Gate keeps its chipped slabs and gives the wheel runs and gutters
different wear. The Range Gate setts fan out toward the yard on a new
render-only road skin. Native geometry and collision are untouched. The treatment
feathers into adjoining ground and does not mark unrelated routes.

Run `node demos/west-town-breadth/gate-approach-fabric-test.mjs` for
support probes, mask bounds, and the native mesh identity check.
Matched walking views and coverage are in `gate-approach-fabric-proof.json`.

### Mercers’ Lane and Range waterworks shelters

Enable `&street-weather-rooms` in the joined town-walk review. Mercers’
Lane has two cloth shelters carried on five anchored timber knees each;
Range has a stone rain porch under the existing north windows, with
four stepped seats and a ribbed roof. Both are clear-span, with no
posts in the footways and no edits to the original doors or collision.

Run `node demos/west-town-breadth/street-weather-rooms-test.mjs` to check
roof coverage, native supports and door/lane clearances.
`street-weather-rooms-proof.json` records the walking comparisons.

### W274: two trade landmarks (`&trade-route-landmarks`)

This opt-in Three.js review adds a timber lifting bay with stepped stone piers on the Exchange's north face (lot 33) and a pair of deep kiln cells at the Movers Gate bend. The vault mouths are cut out of the stone mass rather than painted on; the chimney tops break the skyline. Neither generator alters terrain, the source GLB, navigation, or deployment. The lifting bay is visual only, not an interactable cargo lift.

Reproduce at the `exchange33-north-west` and `movers-trade-bend` cameras with identical preceding review flags. `town-park` is the unchanged control. Run `node demos/west-town-breadth/trade-route-landmarks-test.mjs` with the demo's pinned Three.js dependency installed. See `trade-route-landmarks-proof.json` for matched capture hashes, observed framing limits, and coverage.

### W275: open working elevations and a portrait preflight

`&two-open-workwalls` replaces the upper north elevation of lot 23 (Weavers) with a recessed drying room and the upper south elevation of lot 34 (Pump House) with two true arch inlets. The timber spans and masonry jambs are built into the wall. Existing roof and center doorway axes stay in place. These are review-only changes; floors, colliders, and the original GLB remain unchanged.

Use `&portrait-facade-preflight` on the joined walk to expose `window.preflightPortraitFacades([[23, "north"], [34, "south"]])`. For each surveyed cardinal face, the preflight tests a five-point walking-height support pad, then projects the center threshold, two midwall points, and the center eave into a fixed 390 × 760 camera at 64° vertical FOV. For seats that fit, it tests all four lines against the rendered town, ignoring only the last 0.72 m to accommodate the inset skin. Counts distinguish unsupported ground, blocked points, and crop failures; accepted seats are candidates, not visual ratings or proof of native player access. Corner views need a separate test of both faces. Use actual photos to decide what can be scored.

The W275 seat keys are in `poses.mjs`; matched desktop/portrait hashes, exact capture checks, and grades are in `two-open-workwalls-proof.json`. Run `node demos/west-town-breadth/portrait-facade-preflight-test.mjs` and `node demos/west-town-breadth/two-open-workwalls-test.mjs` with the review dependency installed.

### W276: workrooms on two service lanes

`&rook-and-linen-workrooms` replaces the upper street-facing shell on Rook west (lot 1) with two asymmetrical stone-framed workrooms. The Linen Store's north return (lot 40) has an actual cut loft opening with cloth behind the timber rail and a separate light bay. This review pass retains the ground-floor entries, native terrain, roof profiles, and colliders.

The `w276-` cameras reuse supported W275 candidate seats at the normal 64° vertical lens. A grade requires both real walking-height layouts, not a successful ray alone. See `rook-and-linen-workrooms-proof.json` for the kept and rejected grades. Run `node demos/west-town-breadth/rook-and-linen-workrooms-test.mjs` with Three.js installed for backing depths and native ground/entrance comparison.

### W277: North receiving hood and Mercers cut-through
Use `&north-receiving-hood` alongside `&northwest-lanes&northwest-workyard` in the joined review. The receiving-side hood on lot 13 has a staggered, cambered clay roof with a swept fascia and four curved wall braces. No posts are placed in the lane. The base roof, door aperture, and source ground are unchanged. Use `&mercers-cutthrough` to see the fitted flags and drain along the shared Mercers/Weavers passage. The render-only stones follow source terrain; foot clearance and collision do not change. Four formerly ungraded West Town views have reproducible walking-height poses. Run `node north-receiving-hood-test.mjs` with the established Three.js dependencies to verify ground levels, unchanged door depth, and the roof profile.

### W278: Work corners and portrait screening
Add `&corner-work-edges` to the joined Three.js town study to see the Sailmaker's splayed, alternately bonded masonry northwest corner and the fitted apron outside the South Cross workshops. Both additions are render-only; source thresholds, support and collision remain untouched. Run `node corner-work-edges-test.mjs` with the existing Three.js dependencies for source-ground, corner-boundary and screening fixtures.

For new corner views, add `&portrait-corner-preflight` and call `window.preflightPortraitCorners([[19,"north-west"], [28,"south-west"]])`. The 390 × 760 portrait check looks for supported walking-height poses with five projected samples across both walls. The report separates insufficient support, tight crop and visible occluders. A passing camera is only a candidate; inspect an actual matched desktop/portrait render before scoring the ledger.

### W279: Working corner bays
With the joined town review flags enabled, add `&working-corner-bays`. This replaces the two stock upper windows nearest the Mercers northeast corner with wider recessed glazing and cuts two new loading lofts into Zip's north and west walls. The openings, jambs, inner backing, and heads are procedural geometry, not projected decals. The original doors and player ground are unchanged. Run `node working-corner-bays-test.mjs` with the review's Three.js dependencies to probe the recesses and original door depths.

### W280: Seated work streets
With the joined town review flags enabled, add `&seated-work-streets`. This projects worn Market flags and a shallow runoff stain onto the existing Lot 25 apron and street corner. At Zip House, smaller setts break into dirt in the delivery turn and wheel paths, instead of using the same treatment as Market. The material crosses the original mesh seams in world space. It does not add collision, move a ground vertex or change the walk route. Run `node seated-work-streets-test.mjs` with the review's Three.js dependencies for the original ground, camera seats, mesh and transform checks.

### W281: Cross Lane and Park Gate stonework
With the joined town review flags enabled, add `&cross-and-park-stonework`. At Cross Lane, fitted stone flags follow a shallow central runoff joint. At Park Gate, the apron folds through the entrance and four battered stone footings tie into the curtain outside the 12.2-metre clear gateway. The source terrain and route are unchanged. Run `node cross-and-park-stonework-test.mjs` with the review's Three.js dependencies to check floor samples and the open gate span.

### W282: Park grove and Farrier weather roof
Add `&park-grove-farrier-roof` to the joined town review. Two Park garden beds exchange their original trees for a mix of fuller canopies, tapered branches and low planted banks. At Farrier, a shallow tiled shelter wraps the working corner on stone seats and timber brackets. The roof has no new ground posts. Run `node park-grove-farrier-roof-test.mjs` with the review's Three.js dependencies to verify scope, source terrain and unobstructed door rays. The archived Lot 18 corner pose is now directly available as `lot-18-south-east`.

### W283: West Gate and Movers rainbanks
Add `&gate-rain-banks` to the joined town review. Four tapered banks, curved sedges and irregular flint clusters bring depth to the existing meadow shoulders without occupying the West or Movers cartways. The West Gate entrance stone retains its relief: wheel wear and damp runoff are expressed solely by a localized world-space material. Original ground geometry and traversal remain unchanged. Run `node gate-rain-banks-test.mjs` with the review's Three.js dependencies for native surface support, camera seats and unobstructed travel strips.

### W284: Service vaults and Pump House pressure gallery
Add `&working-corner-vaults` to the joined town review. Lot 21’s west ground storey has three deep service vaults framed in ashlar, with the existing upper storeys preserved, plus a mineral-blue canopy and flush stone landing at the south entrance. Lot 34 has a stone-seated pressure drum and a copper pipe return near its southeast corner, with all three existing entrances clear. The archived survey seats `lot-21-south-west` and `lot-34-south-east` are available directly. Run `node working-corner-vaults-test.mjs` with the review’s Three.js dependencies to check the real reveal depths, door ray clearances and exact original native meshes.

### W285: Produce Hall counters and Garden Loft trellises
Add `&market-garden-corners` to the joined town review. The west vaults of Lot 35 have timber counters, woven produce baskets and terracotta-colored cloth. At Lot 41, four clay planters carry wood trellises with climbing branches and blossoms. All four existing door approaches remain clear. The archived survey seats `lot-35-north-west` and `lot-41-north-east` are directly available. Run `node market-garden-corners-test.mjs` with the review's Three.js dependencies for the supported camera seats, native mesh check and door clearances.

### W286: Weigh House gable and Dye Court footing
Add `&weigh-dye-returns` to the joined review. A front-facing timber hoist dormer fits into the existing Weigh House roof, including layered tile, a recessed shutter and a short cantilever. At the Dye Court southeast corner, a low battered limestone base and two fitted aprons wrap the render-only walls. Worn ground materials connect both building edges to the existing street. The native roof, floor and access geometry remain in place. The two archived corner seats can be used by name. Run `node weigh-dye-returns-test.mjs` with the review's Three.js dependencies for native seats, ground checks, geometry budget and door clearance.

### W287: North and South Alley working edges

In the existing West Town walk, add `&alley-work-edges` to the cumulative
W286 query. The matched review seats are `alley-n`, `alley-n-reverse`,
and `south-blind-turn`; `w278-25-south-east` is a remote control view.
The North Alley pass places small working shelters above the original
doorways and replaces the modern-looking native interlock pattern.
The South Alley pass works with the existing shop canopies and stonework
instead of adding another roof. Neither changes navigation or collision.

Editable geometry, material ranges, and color choices are in
`alley-work-edges.mjs`. With the demo's Three.js dependency installed, run
`node demos/west-town-breadth/alley-work-edges-test.mjs` from the repository
root to check support, standing-height clearance and the three native
floor donors. No generated images are required to reproduce the scene.

### W288: Park Gate shoulders and Stable Gate landing

Append `&gate-landing-silhouettes=grove` to the cumulative W287 review.
Use `park-out` and `stable-in` to compare the original walking-height views.
The `coppice` and `stone` values are the two original comparison studies.
All three use the same worn stable cart-track material, passed over the
existing road meshes. No GLB, terrain, collision, door, or camera changed.

The Three.js module contains the seed, measured layout, and material source.
`node demos/west-town-breadth/gate-landing-silhouettes-test.mjs` checks all
variants against the original GLB, asserts the 12.2 m Park Gate route is
unobstructed, and verifies the Stable Gate material donor boundaries.

### W289: Range Gate and civic stone finishes

Append `&range-civic-fabric&civic-arris-review` to the cumulative W288
query. Compare `range-in`, `lot-09-north-west`, and
`plaza-south-shelters`. The corner seat flag selects an existing supported
walking-height camera. The distant Market corner is the unchanged control.

The pass works on fitted surfaces, not props: worn wheel lanes and dirty
margins at Range Gate, a dark runoff seam and darker work-court stone in
the plaza, dark teal and ochre canvas on its south shelter, and weathered vertical limestone around the civic south tower.
The module works in world metres; it does not move meshes, routes, or
collision boundaries. Use `node demos/west-town-breadth/range-civic-fabric-test.mjs`
to recheck the native GLB, static camera supports, and material donor bounds.

### W290: Curtain-house service ends and sightline recovery

Add `&curtain-service-ends` to the cumulative W289 review. The survey
traces original GLB visibility and ground support, selecting `w290-31-east`,
`w290-31-north`, `w290-16-west`, and `w290-10-south`. An accepted ray
candidate is not a score: the proof and ledger record which photos show
enough of each face to review. Many corner candidates remain occluded.

The linen gallery east and cooper loft west now have distinct workroom
ends with deeper apertures and layered stone footing. Narrow fitted runnels
replace bare strips in the three measured passages. The linen inspection
bay is closed behind the reveal; no door, action, or collision changes were
added. Run `node demos/west-town-breadth/occluded-lot-seats-test.mjs`
to replay the 24 sightline searches and
`node demos/west-town-breadth/curtain-service-ends-test.mjs`
to confirm the existing parcels, doors and standing clearance.

### W291: Park Hall workbase and Range Yard work ends

Add `&range-park-workends` to the cumulative W290 review. At Park Hall,
two recessed workshop shutters and deep stone jambs replace the bare
ground storey around the existing entrance. Range Yard gains paired timber
vent openings on the east end. The west loading front gets a single wider
weather roof with laid slate courses and brackets, instead of a short thin
hood. The rebuilt loading roof remains inside the visual parcel. Native
ground, collision, main roofs, entry axes and gameplay stay unchanged.

Four fixed eye-height camera seats use source floor support (including
four short adjacent probes per seat). Working recess depths and the
scene's 1,929 original route checks are covered in
`range-park-workends-proof.json`.

```sh
node demos/west-town-breadth/range-park-workends-test.mjs
```

### W292: Park and West limestone cuttings

Add `&approach-cuttings` to the cumulative W291 review. Two offset rock
banks outside each gate replace part of the flat meadow silhouette. Each
cutting follows its own height profile and transitions from exposed stone
to turf in a contiguous Three.js mesh. Original terrain, threshold
elevations, road, and collision remain untouched. The art is a visual
background on the signed approaches, not new climbable ground.

The test samples the original GLB under the fixed walking cameras and
checks 1,833 cross-road rays against the new geometry. The comparison
keeps the separate joined-town 1,929 route probes and unchanged Movers
and Market control views. See `approach-cuttings-proof.json` for both layouts.

```sh
node demos/west-town-breadth/approach-cuttings-test.mjs
```

### W293: West Gate street and Dye Court working fronts

Add `&street-working-fronts` to the W292 review. Two arch-cut side
counters replace the rectangular display bays in the Weigh House: one
holds a beam balance, the other strapped measuring bins. Five courses of
slate sit on cantilevered eave bearings within the old approach envelope.
The centre access and vacancy notice stay intact. Farther down Main
Street, a seven-span linen canopy shades the joinery below its existing
timber jetty. The cloth has separate face normals for top and bottom.
At Dye Court, layered
cloth hangs behind the working vents and a recessed sample hatch replaces
part of the solid chamfer. These are closed visual set pieces, not new
shops or gameplay blockers.

Run `node demos/west-town-breadth/street-working-fronts-test.mjs` to check
the rebuilt recesses against the source GLB; see the JSON proof for the
matched browser and unchanged street-route checks.

### W294: Main Street sightline and civic compass

Add `&market-civic-axis` to the cumulative W293 review. Two tensioned
lines carry four dyed civic cloths between the existing buildings, with
clear headroom and no street posts. A worn carriage strip and cross-lane
band distinguish the centre route; a dark stone circle and directional
inlays ground the civic plinth without replacing the original paving.
The fabric has separate face normals so it lights from either direction.
The original obelisk collar keeps its exact shape with a cast-bronze finish
instead of the flat ochre stripe.

The source, street elevations and collisions are unmodified. Run
`node demos/west-town-breadth/market-civic-axis-test.mjs` for mounting and
450 route-clearance rays. The proof records matched walking-height browser
frames and the separate 1,929 joined-town route probes.

### W295: Range Gate and Pump House

Add `&range-landing-structures` to the cumulative W294 review. The four
battered limestone returns widen the visual footing of Range Gate
without entering its original twelve-metre clearance. Range Lane retains its
world-metre stone courses, with foot-worn edges and two darker
drain lines. The Pump House's north wall uses two cut arches with deep
wood shutters beneath a continuous slate hood. The original door, upper
wall and load-bearing footprint stay in place.

Run `node demos/west-town-breadth/range-landing-structures-test.mjs` for
the original parcel, seated foundations, and 1,147 aperture clearance
tests. All streets and collision stay unchanged. Compare the fixed
`range-in` and `range-threshold-arch` seats and the supported
`range-pump-north-square` and `range-new-pump-corner` seats at both viewport sizes.

### W296: Open civic market sightlines

Add `&civic-open-market` to the W295 review. The west pottery plot
loses its high canopy and retains a low trestle display of wheel-turned
vessels. The east plot has a teal sailcloth ridge, scalloped pitch
and fitted timber braces. The east waiting shelter now has a deep
hipped roof with a separate lining, octagonal feet and slatted seats.
The Trophies and Contracts boards are lower
within the same plan footprint; all existing notice, frame and title
triangles remain present. The original asset and gameplay source are
unchanged.

Run `node demos/west-town-breadth/civic-open-market-test.mjs` to recheck
the original footprints, titles, eight footings and 725 clear aisle rays.
Use the matched square and corner Pump House views to inspect what the
lower profiles expose, and the two civic approaches to check the change
in context.

### W297: Stable Lane and paddock approaches

Add `&stable-lane-pasture` to the W296 review. Two short fitted hay lofts
overhang the stable cartway on wall bearings, with deep inset louvers
and weathered hipped caps. The central slot preserves the view from
Stable Gate to the civic obelisk. Deeper outside, a pair of asymmetrical
pasture folds softens the flat roadside land without entering the
existing course or changing the original fencing.

Run `node demos/west-town-breadth/stable-lane-and-pasture-test.mjs` to
verify four wall bearings, 960 headroom rays, 1,482 paddock clearance
rays, and 21 uninterrupted landmark rays against the existing GLB.
Compare the actual matched phone and desktop frames before assigning
a whole-view grade; nothing changes gameplay collision.

### W298: Movers Gate dispatch approach

Add `&movers-dispatch-approach` to the W297 review. The loading shed
retains its parcel and four footings but has a tapered slate roof,
height-fitted braces, a closed roof lining and separate weigh counters.
Raked stone feet join the old piers to their road shoulders; paired
dispatch lanterns project above the original aperture. A
world-space material treatment continues worn stone and shallow damp
drain lines through the threshold and across the trade-road bend.
The original road geometry and collision remain untouched.

Run `node demos/west-town-breadth/movers-dispatch-approach-test.mjs` to
verify the shed footprint and supports, five supported camera views
and 1,196 original aperture clearance rays. The art ledger uses matched
desktop and phone Chromium views rather than a beauty render.

### W299: East Gate woodland road

Add `&east-woodland-verge` to the W298 review. Four asymmetric ironwoods
root in the existing outdoor ground. Their branches use curved
tubes that decrease in detail with diameter, and their foliage uses
ridged blades instead of crossed cards. Two tapering root banks blend
into the existing verges. Dark wheel wear and damp shoulder marks
follow the original road into the woodland. The lookout, shed,
foundries, far ridge geometry, combat transition and collision stay as
authored.

Run `node demos/west-town-breadth/east-woodland-verge-test.mjs` to verify
the original meshes, five eye-height seats and 2,376 clearance rays
across the protected road.

### W300: Two recessed workshop walls

Add `&lane-workwalls` to the cumulative W299 review. The north wall of
the weaver at lot 13 is recut around a broad blind inspection arch and
two upper shutters. The receiving hood and door stay in place. Two inset airing bays beside the original north
door give the narrow lot 31 alley a clearer connection to the linen
workshop. Both are original procedural Three.js, with full-depth
masonry cuts and retained backing; neither opens a new gameplay route.
The GLB, native collision, pavement and building envelopes are unchanged.

Capture `northwest-house13-end` and `w290-31-north` at player height;
`w278-25-south-east` is the distant unchanged control.
Run `node demos/west-town-breadth/lane-workwalls-test.mjs` with the demo
dependencies installed. The test checks native support below all three
cameras, hit depth through five apertures, bearing zones and 600 exterior
clearance rays. See `lane-workwalls-proof.json` for matched Chromium
receipts, the independent renderer comparison and the review grades.

### W301: Park trade-room fronts

Add `&park-trade-rooms` to the cumulative W300 review. The dyer on lot 28
gets a 2.7 m recessed parcel window on its north wall, facing the near
side of the alley, with dyed fabric, brush jars and a stone sill.
Lot 33's small west shop arch becomes a broad, shallow-sprung weigh
room with a timber counter, bronze beam scale and recessed stone soffit.
These are opaque-backed visual rooms, not new gameplay doorways.
The roofs, access paths, native GLB and collisions remain unchanged.

Capture `lot-28-north-west` and `audit-33-west` at player height;
`w278-25-south-east` is the distant unchanged control.
Run `node demos/west-town-breadth/park-trade-rooms-test.mjs` with demo
dependencies installed. This validates the three camera seats, ray depth
through each opening, 540 exterior clearance rays and 261 oblique rays
into the Exchange arch to check that it stays fully backed.
See `park-trade-rooms-proof.json` for paired Chromium and route receipts.

### W302: Mercer Hall street frontages

Add `&mercers-rainfronts&market-corner-review` to the cumulative W301 review. The hall's
east return gets two backed storage grilles recessed in the old lower
wall. The existing upstairs masonry and glazing remain. A slate and
lead rain hood hangs from the southwest arcade above the native street,
covering the edge bays without adding street posts or moving the entry.
These are visual changes; the hall stays vacant, the GLB and collisions
are unchanged, and no new gameplay path is added.

Player-height comparisons use `w275-mercers-east`,
`corner-lot-03-south-west`, and unchanged control `w278-25-south-east`.
Run `node demos/west-town-breadth/mercers-rainfronts-test.mjs` with the
demo dependencies installed. It checks six recess depths, 30 original
entrance rays, 203 pedestrian clearance rays and the native camera
support. See `mercers-rainfronts-proof.json` for the complete receipts.

### W303: Zip House roof and west loading room

Add `&zip-roof-works` to the cumulative W302 review URL. Compare
`zip-arrival` (the staged cable approach), `west-zip-west` and
`vacant6-corner` (street height). Two weathered lead roof courses and a
turned drip edge seat onto the existing roof, outside the central landing
strip. The west wall's recessed loading-room grille occupies the original
window opening. Doors, collision, cable, landing apparatus and roof support
remain native.

Run `node demos/west-town-breadth/zip-roof-works-test.mjs` from the
checkout with the review's Three.js dependency available. It checks the
unchanged native meshes, flight and landing clearance, held roof height,
and unchanged entrance rays. See `zip-roof-works-proof.json` for the
matched render receipts and scores.

### W304: Cross Lane junction and south work lane

Add `&town-street-stitches` to the cumulative W303 review. From
`cross-town-junction` compare the flared setts where Main Street joins
Cross Lane's spine, and from `south-blind-turn` compare the worn middle
and damp side run. This changes materials, not geometry. Existing cut
stone contours are retained, and the adjoining pavement fades across
irregular rows rather than ending at a hard outline.

Run `node demos/west-town-breadth/town-street-stitches-test.mjs` with
Three.js installed for the review. It checks that native and dressed
meshes retain their geometry and transforms, verifies the original
ground at both views and along the two routes, and checks that the
material hook composes with the earlier alley surface.

### W305: West and Park gate foothills

Add `&gate-foothill-folds` to the cumulative W304 review. The two views
`west-out` and `park-out` look outward from **inside** the respective
gates. Six off-road swells meet the native ground, with weathered slate
at West Gate and meadow relief at Park. The stems grow out of the new
faces. The older outward-onward catalogue entries need distinct cameras
actually seated beyond the arch.

Run `node demos/west-town-breadth/gate-foothill-folds-test.mjs` with
the review's Three.js dependency available. It verifies the native meshes,
7,106 clear approach rays, 22 rooted plant groups and no art in the
original central travel corridor. The browser proof records native
renderer parity and same-seat comparisons.

### W306: Quarry and meadow roads beyond the gates

Add `&gate-road-reaches` to the cumulative W305 review. The separate
`west-exterior-onward` and `park-exterior-onward` cameras sit at
walking height outside the gates and look along the existing roads.
This corrects the old catalogue pointers to inside-approach views.
Both baseline and candidate use these new seats; the old grades are
not treated as baseline scores.

Two terrain scars break the empty middle distance without crossing the
roads. The fitted road color composes with the retained West and Park
materials. Native positions, collision, structures, and travel paths are
unchanged. Run `node demos/west-town-breadth/gate-road-reaches-test.mjs`
to verify native geometry, the camera feet, actual route rays, and the
two render-only outcrops. See the browser receipt for matched evidence.

### W307: Zip House stair bay and Stable footing

Add `&service-frontage-joins` to the cumulative W306 review. The east
stair stack is built into the Zip House warehouse wall, replacing two
flush panes with a cut stair bay and sloped louvers. Corbels stop well
above the existing service alley. The Stable receives a fitted stone
footing at the rear shutters and on the west return; neither west
entrance pier moves. The four same-seat captures show the work from
both desktop and phone. This is a finish pass on these frontages, not
a redesign of the rest of either building.

Run `node demos/west-town-breadth/service-frontage-joins-test.mjs` with
the review's Three.js dependency. The test checks native meshes, original
route receipts, nearby door and stall clearance, camera seat heights,
and visible geometry at the intended depths. Browser evidence records
the change where it is actually visible. Nothing goes into collision.

### W308: Stable east passage and bonded footing

Add `&stable-east-passage` to the cumulative W307 review. The native
east wall and plinth provide the alignment and remain collision donors.
Three cut stall vents, a seated limestone base, and an overlapping
board loft replace the plain east-facing render panels without widening
the building into the narrow travel lane. The alley receives a damp sett
surface on its existing ground, with no geometry added. The southwest corner gets
alternating stone returns across the seam left by W307.

The three new player-height seats show the east lane from both ends and
from within. A corner is only graded if both adjacent faces can be read
from the matched captures. Run `node demos/west-town-breadth/stable-east-passage-test.mjs`
with the review's Three.js dependency to verify the original mesh
transforms, support and sightlines, clearance in both routes, and the
depth of the vent recesses and corner joints.

### W309: Market eaves and trading aprons

Add `&market-frontage-shelves` to the cumulative W308 review. Three
raftered weather eaves deepen Tinker Rook’s west wall and Mercer Hall’s
south and east elevations. They sit against the existing upper walls,
leave the established lower arcades alone, and project no more than
0.88 m on the high line of the façades. Two footways and the passage
mouth gain weathered apron stones divided at the native step changes,
rather than bridging the earlier paving on a flat floating layer.

The original meshes, walls, doors and collision remain unchanged.
Run `node demos/west-town-breadth/market-frontage-shelves-test.mjs`
with the local Three.js dependency to verify fitted stone depth,
eave support, native surfaces, and standing clearance on both sides.
The documented Chromium reviews use the existing walking-height seats.

### W310: West Market carriageway

Add `&west-market-carriageway` to the cumulative W309 review. A shared
world-space finish differentiates the worn carriage runs, shoulder
flagstones and damp channels from the adjoining footways. The finish
composes with the earlier material hooks and tapers into the existing
Cross Lane stitching instead of putting a new texture seam across it.
It does not displace vertices, add obstructions, or move any door.

Run `node demos/west-town-breadth/west-market-carriageway-test.mjs` with
the review's Three.js dependency. It verifies 781 native standing
samples, bounds and material selection, retained transforms and geometry,
composition with the previous paving hook, and the overlap mask.

### W311: Weigh House workfront and loading hoods

Add `&market-loading-fronts` to the cumulative W310 review. The east
Weigh House wall becomes a fitted workfront with two recessed counters,
a closed working shutter on the existing access axis, and two wide loft
lights. A short timber-and-tile hood dresses the southwest end without
adding posts, alternating masonry ties the corner at walking height,
and a larger roof shelters the Arms shop's existing rear
hoist bay. The Arms ground-level receiving shutter and all routes stay
at their original locations.

Run `node demos/west-town-breadth/market-loading-fronts-test.mjs` with
the review's Three.js dependency. It verifies the fitted geometry,
original floor support, recesses, three walking-height viewpoints, corner bonds, and
clearance along both established service walks. Source geometry remains
an art-review change only; none of it enters gameplay collision.

### W312 · Civic gatehouse corner watches

Add `&civic-corner-watches&civic-arris-review` to the cumulative W311
review. The shared stone corbel carries a dressed ashlar lantern on 08 or a
timber watch on 09. Each is tied into both adjoining walls with recessed
glazing and a folded cap. The additions start above the player envelope;
the native architectural shell, receiving doors, roof decks and route
stay in place. Run `node civic-corner-watch-test.mjs`; evidence and audit
camera details are in `civic-corner-watch-proof.json`.

### W313 · Projecting rooms on the northwest service lane

Add `&northwest-projecting-rooms` after W312. Lot 10 gets a timber-jettied
south storey and Lot 11 gets a projecting south flint stair tower. The
volumes are cut into the main shell and return to the original envelopes.
Roofs, native collision, low apertures and footway remain unchanged.
Run `node northwest-projecting-rooms-test.mjs`; the proof file identifies
the matched review seats.

### W314 · Northwest curtain and lane apron

Add `&northwest-curtain-apron` after W313. The inside of the terminal stone
wall gains battered end piers, a closed shallow relieving arch and an
apron tied to the old setts. The actual wall behind it remains uncut;
there is no door, threshold or new route. Use `w314-northwest-curtain-end`
for the head-on supported review, and run `node northwest-curtain-apron-test.mjs`
for source-wall, floor, reveal and lane-clearance checks.

### W315 · Park Court pottery fronts
Add `&park-pottery-fronts` to the joined Town Walk with `&park-lane-houses&civic-trade-elevations` enabled. Lot 32 now reads as a single masonry pottery house on both public sides: two shallow north pickup bays around its original door and two deeper east shop counters under the existing glazed chamber. Hollow lathed jars are in the wall recesses, not on the walk. The roof, building envelope, original terrain and colliders are unchanged. Run `node demos/west-town-breadth/park-pottery-fronts-test.mjs` with the demo's Three.js dependency installed to verify depth, backing, access clearance and camera support. See `park-pottery-fronts-proof.json` for matched render receipts.

### W316 · Cross Lane and Pump House works
Add `&cross-lane-pump-works` to the joined Town Walk. The fitted Cross Lane setts continue south past the old paving cutoff, with two tapered fans at the Main Street junction. This is a render-only skin sampled against the existing floor. Farther east, two recessed working lights replace the Pump House's blank upper west wall when `&range-trade-base` is enabled. The lower shutters, building envelope, route floor, roof and all native colliders remain in place. Run `node demos/west-town-breadth/cross-lane-pump-works-test.mjs` to recheck original support, closure and the walking-height camera seats.

### W317 · Park Gate rain gardens
Add `&park-gate-garden-banks` to the joined Town Walk. Two low curved masonry banks seat the Park Gate shoulders and a third winds into the outer west meadow. Cross section and stone heights vary; dry grasses follow the sloped backfill. The additions are outside the existing road and observation paths, and the original threshold and colliders are unchanged. Run `node demos/west-town-breadth/park-gate-garden-banks-test.mjs` to check support, clearance and the five recorded review seats.

### W318 · Sailmaker loft projections
Add `&sail-loft-projections` to the joined Town Walk with the Movers delivery-alley and Sailmaker workfront passes. Two canted working lofts replace the west wall's shallow oriel and flat windows. Three recessed bays continue the upper floor into the north lane, with shaped cloth in two and a shuttered store in the third. All cuts are closed at the back. The lower doors and work bays, roof, carts and collision stay where they were. Run `node demos/west-town-breadth/sail-loft-projections-test.mjs` for setback, lower-wall parity and safe player-height review seats.

## W319 · West Gate stone arch and watch turrets

Add `&west-gate-arcade` to the joined West Town walking review with the
preceding flags. It replaces the exposed timber span with a stone arcade,
covered slate roof, and two roofed watch turrets. The flag takes precedence
over `west-gate-gallery` and is off by default. The native gate, approaches,
and collider geometry are unchanged. The archived open timber gallery can
still be reviewed without the new flag.

Run `node demos/west-town-breadth/west-gate-arcade-test.mjs` with Three.js
available from `demos/node_modules` to check the authored pier caps,
source beam headroom, and new span clearances. Camera and comparison
evidence is in `west-gate-arcade-proof.json`.

## W320 · Range Gate and Watercourt stone route

Add `&range-court-stonework` to the joined West Town walking review after the
preceding flags. A shared procedural stone field layers the gate apron,
street setts, and Watercourt landing on their original surfaces. With
`&range-gate-throat` active it also replaces the low slate hood with a
recessed timber tally gallery on the retained original header. The existing
ground profile and collision remain unchanged. The new gutters and eroded
setts are surface shading, not a second layer of street geometry.

Run `node demos/west-town-breadth/range-court-stonework-test.mjs` with Three.js
available from `demos/node_modules` to validate surface bounds, gallery clearance and
native support for the review seats. Matched views and coverage changes are
recorded in `range-court-stonework-proof.json`.

## W321 · East Gate yard eaves

Add `&east-yard-eaves` to the joined West Town review. Lot 26 has a pair of
short slate shelters; Lot 42 has one standing-seam copper canopy. Both use
swept oak knees fitted to measured native wall faces. Slotted blind drains
and flush stone heels finish both ends without cutting the curtain wall.
The additions are visual
geometry, not new collision or walking surfaces; the original wall meshes,
ground and doorways remain intact.

Run `node demos/west-town-breadth/east-yard-eaves-test.mjs` with Three.js
available from `demos/node_modules`. The roof backs, bounds and original
supports are checked separately from the scene's whole-town route audit.
See `east-yard-eaves-proof.json` for the matched walking-height review.

### W322: Stable hay receiving and weighing loft

Enable `&stable-hay-receiving` on the West Town walkthrough with `&stable-trade-base&stable-hay-loft&arrival-workshop-masses&two-trade-rear-walls`. Compare `stable-rear-face`, `ward-26-west`, and `stable26-north-west-return` at supported eye height. The south Stable bay retains its original opening and becomes a two-leaf hay door with recessed vent bars. Three arched bays and a corbelled timber sill replace the upper west weighing-room face; both lower openings, the roof and the public cartway stay in place.

`stable-hay-receiving.mjs` is the editable geometry source. `node demos/west-town-breadth/stable-hay-receiving-test.mjs` uses the tracked baseline GLB and the repository's Three.js dependency to verify recess, corbel, clearance and native-ground evidence. The matched frame hashes and regrades are in `stable-hay-receiving-proof.json`. No scene exports, screenshots or asset binaries are required to reproduce the change.

### W323: South Cross craft fronts

Enable `&south-cross-craft-fronts` with `&south-cross&south-trade-masses&south-court-trade-faces&kiln-north-workbase&corner-work-edges`. The north entrances retain their measured opening, arch and sill. The sawyer has a timber grille above the split door; the kiln has an iron louvre head. The road surface uses worn setts that grade into larger work flags, with a shaded drainage course instead of another raised strip. The source ground and collision shapes are not changed.

Use `lot-36-north-east`, `lot-37-north-west`, `audit-kilnhouse-northeast` and the West Gate control. `node demos/west-town-breadth/south-cross-craft-fronts-test.mjs` tests fitted placement and preserved surrounds against the tracked GLB. `south-cross-craft-fronts-proof.json` contains the exact browser evidence and regrades.

### W324: Wheelwright works

Enable `&wheelwright-works` with `&movers-supply-returns&northwest-workyard`. On the north side the original loading door and wheel racks are now below a bank of cut stone and oak loft windows with a common corbelled deck. The south stone work apron has a cambered slate shelter and swept oak knees instead of the thin trim and the separate short handover roof. Its original heel stones and lamp remain. No new supports at walking level, no crossing over the cartway, and the original lower openings, roof and collision remain.

Compare `north14-ne-mouth` and `corner-lot-14-south-east` at their existing walking-height positions. `node demos/west-town-breadth/wheelwright-works-test.mjs` checks actual recess depth, roof continuity and preserved lower bays against the native GLB. `wheelwright-works-proof.json` records both layouts and the unchanged West Gate control.

### W325: Service house and dye-loft corners

Enable `&service-dye-corners` on the joined walk with `&north-service-houses&south-alley-workbays`. The southwest service-house corner now has a stepped ashlar pier joining its two wall planes. The south dye-house loft replaces its external cloth panel and projecting box with three recessed dye-window bays and two upper ventilation lights, leaving the native lower rooms, roof and route unchanged.

Compare `lot-21-south-west` and `corner-lot-28-south-east`; the older northwest dye view and West Gate are controls. Run `node demos/west-town-breadth/service-dye-corners-test.mjs` for fitted support and preserved aperture checks. The regrades and reproducible Chromium capture hashes are in `service-dye-corners-proof.json`.

### W326: Mercer and Zip House west workwalls

Add `&mercer-zip-workwalls` to the joined review. Lot 03's west wall keeps
the existing door axis and south arcade, but the lower stone workroom now
has wider recessed storage windows set under segmental arches. The new
upper openings give the west side a visible hierarchy. At Zip House a deep
first-floor hoist bay replaces the flat middle window on the warehouse's
west wall. The south entrance, west ground-floor openings, roof deck, and
original colliders are unchanged. The source and proof are procedural;
matched browser screenshots are not part of the repository.
Use `w326-mercer-west-store` and `w326-zip-west-hoist` to center the
new forms in portrait without moving either camera's player-height seat.
The original wider review views remain available for comparing coverage.

### W327: Exchange records loft and Waterworks apron

Add `&exchange-records-water-apron` to the joined town walk. On Exchange
lot 33's west face, two broad segmental records windows and a smaller
upper vent replace the undersized three lights. The deep public weighing
bay, counter and scale underneath remain as built. At Waterworks lot 38,
individually shaped flags lead from the street under the existing north
porch. A low iron slotted cap marks the discharge. The setts hug the
original walking surface; the model, collision and route stay unchanged.

Use `w327-waterworks-door-apron` for a supported view closer to the flags.

### W328: North and South back lanes

Add `&back-lane-works` to the joined town walk. The Coach House's south
face gains two recessed storage bays under shallow limestone arches on
the approach from North Alley. The central door and all upper work floors
stay as built. Nine fan-laid courses stitch the change in pavement widths
across the westbound approach. On the blind bend in South Alley, a low, bent drainage line
and staggered border stones follow the original floor, distinct from the
regular street paving. No doors, passage profiles, collision, or native
geometry change. The review also exposes two supported detail seats:
`w328-coach-store-approach` and `w328-south-turn-runnel`.

### W329: Park Hall and Range cooperage shelter roofs

Add `&gate-workyard-roofs` to the joined town walk. Park Hall (lot 39)
gets a shallow green shelter spanning its west-facing work counters.
The Range cooperage (lot 44) trades its narrow loading hood for a deeper
fired-clay roof over all three west bays. The roofs have shaped profiles,
undersides, brackets seated into measured walls and small hanging
lanterns. Nothing is placed on the walking surface. Doors, baseline
geometry and native collision are unchanged.

Compare `park-hall-west-massing` and `range-yard-west-approach` directly;
`park-in` and `range-in` show how much the same forms read from the gates.

### W330: Mercer crossing and Cross Lane market sails

Add `&market-street-sails` to the joined town walk. Two paired cloth sails
hang across Main Street outside Mercer and across the southern Cross Lane
junction. Each panel sags from four independent, surveyed wall anchors.
Open strips between the panels admit sun, and ropes and stripe borders
differentiate the two crossings. The lowest point is above 4.7 m; native
walking surfaces, walls, routes and collisions are unchanged.

Compare `main-north-footway` and `cross-town-junction` at player height.

### W331: Park orchard and West windbreak

Add `&gate-horizon-groves` to the joined town walk. Broad deciduous crowns
above Park Gate's outer gardens and narrower evergreens at West Gate's
quarry approach break the distant silhouettes. Each root is placed on a
surveyed verge or the existing shaped bank, with tapered branches and
separately modeled leaf clusters. Native paths, terrain and collision
remain unchanged.

Compare `park-out`, `park-exterior-onward` and `west-exterior-onward`
at the original walking height and framing.

### W332: Sailmaker dispatch and Dyer's corner shelter

Add `&working-front-hoods` to the joined town walk. The Sailmaker's
south face gets a standing-seam shelter for its entire dispatch bay,
below the old sail screen. At the Dyer's north-west corner, a shorter
weather hood shelters the swatch window and turns around the clipped
wall end. Both shelters are supported at the established façade, not by
new street posts. Stock doors, roof lines, walking surfaces and collision
are unchanged.

Compare `yard-workshop-19` and `lot-28-north-west` at player height.
Run `node demos/west-town-breadth/working-front-hoods-test.mjs` to check
the original player-height seats, architectural clearance and street rays.

### W333: Stable loft vents and Dyer rack rooms

Add `&stable-dyer-workwalls` to the joined town walk. Three inset louvers
replace the stable's continuous boarded loft band above the eastern stall
arches. On lot 35 the Dyer's east elevation gains three recessed, splayed
cloth rack rooms. Its blind south-east wall return contains a narrow
arched stair vent with a timber screen, separate from the large loom bay.
The lower openings, walk surface, roof profile, and original collision
are retained.

Compare `stable-east-north` and `audit-dyehouse-southeast` at player
height. Run `node demos/west-town-breadth/stable-dyer-workwalls-test.mjs`
to check recessed space, original camera support, and clear lane rays.

### W334: Zip flank store and Smith southeast dispatch counter

Add `&zip-smith-corners` to the joined town walk. On Zip House's east
face, three actual openings cut into the blank end of the workwall and
receive recessed storage and vents. The Smith's southeast corner gets
a low arched parcel counter cut into its south wall; the existing
stockroom, access door, hoist and paving stay in place. No public
surface, collision or gameplay interaction changes.

Compare `vacant6-corner` and the supported `w334-smith-southeast` seat.
Run `node demos/west-town-breadth/zip-smith-corners-test.mjs` for the
camera support, sightlines, recess depth and clear pavement checks.

### W335: Linen work lights and Weigh House tally room

Add `&cloth-tally-rooms` to the joined town walk. Lot 31's street face
gains two continuous bands of inset work lights, canted wood ends and
shelves above the existing cloth alcoves. At the Weigh House, a framed
tally room gives the south bay a visible interior, a folded metal top
and a projecting glass front on the existing stone bearing. No door,
street, original asset or collision data changes.

Compare `w290-31-north` and `w335-weigh-south`. Run
`node demos/west-town-breadth/cloth-tally-rooms-test.mjs` to test the
supported seats, recesses and clear path beside both walls.

### W336: West and Park Gate landing courses

Add `&gate-paved-landings` to the joined town walk. The West Gate gets
a distinct worn limestone carriageway with a dark wheelway and narrow
runoff channels. The Park Gate gets smaller, splayed setts that flare
into the town, with a softer olive shoulder. The finish crosses material
joins in world space and fades into the existing street rather than
ending on a transverse seam. No geometry or collision data change.

Compare the outside-in `west-in` and `park-in` seats. Use `range-in` as
the unmodified control. Run `node demos/west-town-breadth/gate-paved-landings-test.mjs`
to check native mesh and route support, and inspect the matched capture statistics
in the rendering proof.

### W337: Zip House weather wing and Exchange ledger gallery

Add `&arrival-exchange-canopies` to the joined town walk. Rebuild the
arrival silhouette with a curved copper weather wing seated along the
Zip House's north roof edge and an applied metal trim within the
existing landing-pad footprint. Thin drainage courses sit below the
existing lip. The cable, rail, pad top and clear deck
remain unchanged. The Exchange gets a braced timber gallery over the
northwest hoist, with inset lights and a bowed clay roof. No route,
original mesh, collision data, door or game interaction changes.

Compare the original `zip-arrival` and `exchange33-north-west` seats on
desktop and phone. Run `node demos/west-town-breadth/arrival-exchange-canopies-test.mjs`
to check cable and deck clearance, street clearance, source-wall bearings,
and overhead roof hits.

### W338: Market Basin art-direction pass

On the joined town walk add `&market-basin`. The same route now sits in
front of a real procedural rock escarpment, not a background picture.
Three high spans link the West Gate, Guild Street and Market mouth;
walk underneath them to the existing obelisk, now framed by the bronze
Beacon Dial. The late sun and haze share one palette through the route.
The render-only pass leaves all source routes, movement and collisions
alone. It does not change the published game or claim final visual parity.

Compare `zip-arrival`, `west-in`, `market-shared-axis` and `civic-entry`
at the same seats. Run `node demos/west-town-breadth/market-basin-test.mjs`
for source-wall bearings and native path clearances. For a continuous,
in-engine record, pass the full joined preview URL with `&market-basin`
to `capture-market-basin.mjs`. The four renders are a camera rail, not
proof of player-controlled traversal.

### W339: Working Watercourt prototype

On the Market Basin preview add `&working-watercourt`. A 36 m stone
cut follows the old Range approach on its west side. Two timber
crossings straddle reflective running water. The pump gallery is
visible from the central crossing and its handwheel can slow the flow.

Add `&watercourt-play` for the in-engine playtest. Click **Walk the
Watercourt**. Use WASD and arrow keys, or the on-screen directional
buttons. Drag to look, approach the handwheel on the west bank, and
press E or use the sluice button. Press Escape to return to authoring.
The controller admits the north/south street and both bridges, and
refuses to walk into water. This temporary controller is not the live
game. The native source geometry and its collision are untouched.

Compare `range-watercourt-eye`, `range-watercourt-gate` and
`range-watercourt-returns`. Run `node demos/west-town-breadth/working-watercourt-test.mjs`
for bridge traversal and return, bank rejection, original pavement
support, the reachable sluice, and the live flow-speed change.

With the source GLB in `demos/baseline` and the preview served from the
repository root over HTTP, use the exact staged query in
`working-watercourt-query.txt`. Append `&watercourt-play` to enable
movement and the working sluice. The renderer is still the normal
`demos/west-town-breadth/` entry point.

### W340: Shardbreak catchment

Add `&basin-catchment` to the full Market Basin or Watercourt preview
query. The light strip between the outdoor level and the cliff is
replaced by actual connected terrain: an underlap below the existing
East road mesh, broad drainage folds, wooded shoulders and a second
ridge behind the cliff. The terrain and roots are generated from
editable code. Native road geometry, collision and fog are not changed.

Run `node demos/west-town-breadth/basin-catchment-test.mjs` to check
native clearance, lateral continuity and tree-root support. For the
wide review, use the original `skyline` and `beacon` shot paths.

### W341: The Pump House machinery room

Use the Watercourt preview query plus
`&basin-catchment&pump-workroom&watercourt-play`. Choose **Walk the
Watercourt** and move through the arch. The chamber is a full stone
and timber interior with working benches, illuminated shelves, a running
shaft and a throttle tied to the same sluice. Approach its control and
press E. The west wall and machinery cannot be walked through. This is
the art branch's scoped preview, not a live-game release.

`pump-workroom-test.mjs` checks ingress, control reach, obstruction and
egress against the native floor. `capture-pump-workroom.mjs` captures
the doorway and inside from both directions, then uses desktop keyboard
input to enter the room in Chromium.

### W342: Guild Street's working fronts

Add `&guild-market-street` to the Market Basin preview. The five
weighing, metalwork, dye, joinery and shopfront setups give the long
street places to stop. The canopies, tools, trays, baskets and dye
racks use editable Three.js geometry and share the existing stone
and cloth palette. Stalls keep more than 4.27 m of lateral reserve
on each side of the original street center. Native routes stay intact.

Use `capture-guild-market-street.mjs` to compare the same two existing
camera seats with only this art group toggled. `guild-market-street-test.mjs`
checks all 75 floor contact samples and 35 full-length clearances.

### West Gate to Pump House (W343)
Open the working Watercourt preview with the W338–W342 flags and add
`&watercourt-play&arrival-play`. Walk opens at the outside of West Gate.
The player can cross Guild Street, go around the Beacon Dial, take the
Range footbridge, and enter the Pump House to operate the sluice. No
native meshes or shipped game collisions are changed. The control test
walks the full 145.6 m against native floor rays; the Chromium smoke test
checks starting, moving and turning at the West Gate only.

### W344 Build working stone galleries and spillways into Shardbreak
Add `&cliff-cistern` to the existing preview query. Four rock-bearing galleries and two visible spillways on the Shardbreak face. This is visual scenery, not a playable interior or a native collision edit.

### W345 Bring the Braided Weir aqueduct to the East road
Add `&east-water-arch` to the existing preview query. An 86 m stone aqueduct passes over the original East road; procedural voussoirs and metal lamp spires. The native floor remains intact and the road has at least 8.5 m overhead clearance.

### shardbreak-weather
Add `&shardbreak-weather` to the combined East preview. A broken-cloud after-rain look with light direction and sky that agree; can be switched off for a matching comparison.

### shardbreak-passage
Add `&shardbreak-passage` to the combined East preview. The previous road ended at a flat cliff. The East gate now frames a recessed 14.96 m rock mouth, with actual carved visual aperture; no original route or collision change.

### east-edge-planting
Add `&east-edge-planting` to the combined East preview. Seeded brake fern, rosebay and bluegrass along the measured East shoulders; each root is fitted to the actual surface, outside the playable road.

### Park orchard conservatory
Add `&park-conservatory` to the wider route preview. The detached
glasshouse sits west of the original Park route and preserves the
native meadow geometry. Source benches, seeded trays and the curved metal
frame are procedural. Use `capture-east-approach-pass.mjs` to reproduce its
two camera angles; the script also accepts the other route features.

### Park meadow basin
Add `&park-conservatory&park-meadow-basin` to the wider review query.
The original terrain visually reads as one continuous field on both sides
of the old hard boundary. An editable procedural overlay samples the
existing visible ground, retains the protected Park road and applies a
world-scale color transition with rooted grass. No native geometry,
collision, or published game changes.

### Park orchard windbreak
Add `&park-conservatory&park-meadow-basin&park-orchard-windbreak` to
test the orchard skyline. The pruned pear crowns and crooked scaffold
trunks are editable Three.js geometry. The meadow grass is seeded with
jitter and resampled against the existing ground and route exclusions.
This is a visual review, not a new route, collider, or deployment.

### East launch wall facing
Add `&park-launch-wall-facing` to the wider art preview. The original
45 m practice wall keeps its native geometry. Only the exposed east
face is covered by a reversible, inset sandstone facing. Fixture tests
check all added material against the native bounds. The original
collision, hover route and published game are unchanged.

### Hover yard ground finish
Add `&hover-yard-surface` to the wider art preview. It uses the original
hover-yard mesh, varying the open apron from dry verge through sandy
wear into stone beside the launch wall. No new varying, mesh, collider,
route or published build is introduced.

### Range Gate rain gardens
Add `&range-rain-gardens` to the wider art preview. Two shallow stone
collectors, wet surfaces and rooted rushes carry the Watercourt motif
out through the gate. Both footprints are tested beyond the full
native route. This is a visual study, not a new collider or deployment.

### South Range escarpment
Add `&range-south-escarpment` to the wider art preview. A continuous
weathered skyline and its wooded crown stand beyond the native ground
edge at z=248. The model, shade and seeded root placement can be edited
in the Three.js source. No original ground, route, collision or live
deployment is changed.

### Range landing stone
Add `&range-landing-stone-spread` to the wider art preview. Three native
Range materials now use a continuous terrain-matched stone and earth
palette with individual stone courses, compacted shoulders and a
quieter worn curb. Original geometry, paths and collision are unchanged.

### Eastern Range folds
Add `&range-eastern-folds` to the wider art preview. Rolling meadow, shaped earth and a planted coppice connect the
southern skyline to the east beyond the native x=3 edge. The original
ground, route and collision remain unchanged.

### Park orchard crowns
Add `&park-rounded-crowns` to the wider art preview. The five visible
Park roadside orchard trees use curved leaves with shorter blades,
not stacked foliage cards. Their branch and route geometry and the
separate West windbreak are unchanged.

### North pasture fabric
Add `&north-pasture-fabric` to the wider art preview. A shaded grazed
pasture, damp hollows and measured field-edge shelter belts continue
from Stable Gate into the northern paddock. All plant seats are
sampled on the original meadow; the original route and ground
geometry are unchanged.

### Range trial-yard fabric
Add `&range-trial-fabric` to the wider art preview. The exercise yard has
worked flagstones, iron and brass trim, oak ramps and reinforced sides.
Its original equipment and 24 m ramp retain their original collision
and geometry. The change is render-only.

### North paddock threshold
Add `&stable-paddock-threshold` to the wider art preview. Hand-set ashlar
piers mark the edge of the original stable-to-paddock lane. The native
wooden rail meshes retain their dimensions and use a weathered wood
surface. No original route or collision is changed.

### Zone morning air
Add `&zone-morning-air` for a softer town-wide crosslight with a low
aerial layer. The shot-independent height-density integration keeps
ridge tops more readable than the valley floor. No new varying,
screen pass, geometry, collision, or live deployment is added.

### Range trial-yard verge
Add `&range-trial-verge` to the wider art preview. Meadow shading and
120.5 m of discontinuous dry-laid stones and sedges tie the trial
yard’s two outer edges into the southern landscape. Native paths,
terrain geometry and yard equipment are unchanged.

### Northern riding start hall
Add `&north-course-start-hall` to the wider art preview. Staggered roof
slates, wrought edges and a green copper ridge crown tie the start
gantry to the Stable district's craft palette. All course timing,
markers, the original gate opening and gameplay geometry remain unchanged.

### Northern riding route surface
Add `&north-course-ground` for a continuous dressing between the paddock,
chute and original 479 m riding oval. Wheel wear and gravel follow the
existing track’s exact rounded-rectangle boundaries. Terrain, starting
marker, track width and all gameplay remain unchanged.

### Paddock oak crowns
Add `&paddock-oak-crowns` to replace the eight original solid
crown masses with individually folded lobed leaves. The crown is
grown from each original footprint; trees retain their original
trunks, roots and established route clearances.

### Movers course materials
Add `&movers-course-materials` to visually replace blank retaining
surfaces with block courses and give the equipment an aged metal finish.
Sixty-five native meshes keep their exact geometry, perimeter, safety
colors, markers and route behavior.

### North riding-course ridge
Add `&north-course-sawtooth` for the wooded limestone silhouette above
the outer oval. A shallow saddle separates the two ridges. The
extension begins below grade at the outer native edge and stays
outside the original playable terrain.

### Northern riding meadow
Add `&north-riding-meadow` to shade the original grass slab around the
oval with weathered bands, coarse straw and damp-looking edges. The
terrain vertices and all exact riding-course boundaries stay unchanged.

### West grapple-tower crown
Add `&west-tower-crown` for a slate cap, visible rafters and a more
weathered structural palette on the West skyline. The native grapple
tower, placement, route, teal cues and original pennant are unchanged.

### Junction reservoir fabric
Add `&junction-tank-fabric` for the original Junction tank shell with
weathered copper, layered iron hoops and brass brackets that remain
below the original roof crossing. Nothing on the playable deck moves.

### Junction bridge trusses
Add `&junction-bridge-trusses` for the 20.41 m under-deck timber span,
weathered original cedar planks and six stationary lanterns. All original
plank collision, crossing elevation and rope boundaries are unchanged.

### Junction reservoir apron
Add `&junction-reservoir-apron` for weathered masonry at the base
of the reservoir, curving catch drains and a moss-to-grass transition.
The original ground geometry and crossing route remain unchanged.

### Junction roof weatherdeck
Add `&junction-roof-weatherdeck` for patinated steel, pressed panel seams
and worn deck guides on the original playable Junction roof. No geometry,
surface height, guardrails or hook cues move.

### West reservoir footslopes
Add `&west-reservoir-footslopes` with `&west-ridge-horizon` for a shaped
valley toe beyond the original world edge. It joins the backdrop to the
ground without changing the native terrain or traversal.

### Northern limestone lithology
Add `&north-ridge-lithology` with `&north-course-sawtooth` for
continuous broken limestone and vegetated shelves on the northern ridge.
The ridge silhouette, tree roots, and playable ground remain unchanged.

### West reservoir ravine
Add `&west-reservoir-ravine` with `&west-ridge-horizon` for a deciduous
woodland rooted on the western scenic ridge. The original ground, tank
and crossing stay fixed; the canopy stays behind the original world edge.

### West Junction catchment
Add `&west-junction-catchment` for damp swales, broken grass and earthy
runoff tones from the arrival corridor into the Junction. It preserves
the original playable ground, path overlays and the stone apron.

### Junction lift headhouse
Add `&junction-lift-headhouse` to build an open-sided pulley house
above the existing Station 5 head beam. External guide cables frame
the old lift; the cage and bridge geometry, signs and markers stay put.

### Junction top-deck bearings
Add `&junction-deck-bearings` for worn deck boards and visibly
seated timber joists, iron bearing brackets, and working lamps.
The native deck at 18 m, safety rails and bridge stay untouched.

### Junction afternoon crosslight
Add `&junction-crosslight` for a reversible western light and haze study
in the existing renderer. No geometry, route, control or site changes.

### West Junction sedge beds
Add `&west-junction-sedges` beside `&west-junction-catchment` for two
drainage belts of tapered sedges. Instances are anchored to the native
grade and screened against nearby course structures and path overlays.

### Shardbreak spill aprons
Add `&shardbreak-spill-aprons` beside `&cliff-cistern` for dark wet rock,
textured spill flows, and translucent catch aprons beneath the two falls.
The cliff and all original route surfaces are unchanged.

### Braided Weir flume
Add `&braided-weir-channel` with `&east-water-arch` for a wet limestone
waterline and visible chalk ripples over the original 86 m water surface.
The seven arches, original road clearance and signal hoods do not move.

### Shardbreak escarpment relief
Add `&shardbreak-escarpment-relief` beside `&cliff-cistern` for wider
scenic recesses and a less repetitive cliff face. The East Road seam,
four galleries, two spillways and source cap remain fixed.

### Shardbreak runnel plants
Add `&shardbreak-runnel-plants` beside `&cliff-cistern` and optionally
`&shardbreak-escarpment-relief` to grow trailing, rooted vegetation in
nine runoff pockets without touching the gate, galleries or falls.

### Northern ridge fir sprays
Add `&northern-ridge-fir-sprays` with `&north-course-sawtooth` to
replace the rounded scenic crowns with individual fir sprays in three
batches. The original stems, rooted transforms and native grove stay fixed.

### Northern coppice bands
Add `&northern-coppice-bands` with `&north-course-sawtooth` for weathered
turf and grounded low shrubs beyond the original north edge. The existing
fir stems, ridge geometry and course remain fixed.

### Northern oval overlooks
Add `&northern-oval-overlooks` with `&north-course-sawtooth` for two
timber and stone overlooks beyond the original north edge. The riding
oval, timer, collision and native fir stems remain unchanged.

### Layered East Road scree
Add `&east-road-laminated-stone` for eroded limestone and lichen
on the outer shoulders. The original road, curb triangles and playable
clearance remain untouched.

### East furnace service courts
Add `&east-furnace-service-courts` for two new copper-roof support
courts around the original furnace assets, well outside the road.
Native footings, path widths, collision and original furnace meshes stay.

### Park propagation beds
Add `&park-propagation-beds` with `&park-conservatory`. The original
ninety pots are densely planted on the original raised benches.
The conservatory frame, doorways and native meadow remain fixed.

### Park outdoor nursery rows
Add `&park-nursery-garden-rows` with `&park-conservatory`.
Open raised furrows and dense cuttings fill the spare apron beside
the glasshouse without moving original paths, doors, or ground.

### Park fallow meadow
Add `&park-fallow-meadow` with `&park-conservatory`. Three terrain-rooted
meanders of wild oat and cream yarrow break up the broad empty outer
meadow, with the rectangular nursery and original native route left clear.

### Park conservatory working floor
Add `&park-conservatory-working-floor` with `&park-conservatory`. Offsets
and stonework are sampled from the original native ground. The entrance
width and all original collision meshes are unchanged.

### Range meadow islands
Add `&range-meadow-islands`. Lay varied ground cover within the three original meadow islands. Keep walking stone and original routes unchanged.

### Range berm erosion
Add `&range-berm-erosion`. Expose weathered limestone along the existing 78 m berm without changing the original terrain or traversal.

### Range garden seats
Add `&range-garden-seats`. Use the four original seating footprints for carved stone and cedar seating. The original collision and approach remain unchanged.

### Range trial observer gallery
Add `&range-trial-observer-gallery`. Five open timber bays and curved patinated roofing sit outside the preserved practice-yard footprint.

### Range trial rails
Add `&range-trial-rails`. Remake the six original rails on their existing lines; the yard openings, amber cues and collision remain unchanged.

### Civic canopy courts
Add `&civic-canopy-courts`. Rebuild the three plaza canopies as colored sailcloth roofs, keeping the native plaza path, original posts, and benches unchanged.

### Market working windows
Add `&market-working-windows`. Give eight original display bays a warm crafted interior edge while preserving original signs, frames, and the native road.

### Civic beacon cistern
Add `&civic-beacon-cistern`. Add moving sheets and reflective shallow water wholly within the original 5 by 5 m landmark base.

### Civic court planes
Add `&civic-court-planes`. Two planted stone courts frame the avenue from the sides, clear of the original walking route and monument.

### Civic court planes
Add `&civic-cloud-ceiling`. A layered cloud ceiling and separated aerial depth replace the original flat painted sky, without adding a draw call or changing native routes.

### Civic court planes
Add `&civic-gatehouse-lantern-roofs`. Two open copper roof lanterns rest on checked bearings without changing the original decks, doors or walking route.

### Civic meridian inlay
Add `&civic-meridian-inlay` to the existing civic-square review. A dark-limestone survey ring and bronze centerline are applied inside the original flagstone mesh shader, with no new geometry or draw calls.

### East Valley orchard terraces
Add `&east-valley-terrace-orchards`. Six planted drifts take their bearings from the original East terrain, with handmade compound-leaf sprites and matching ground color. The central approach and aqueduct stay clear.

### Watercourt bank gardens
Add `&watercourt-bank-gardens`. Reeds, iris flowers and seed heads follow the submerged edge of the original 36 m canal. Both bridges, the Pump House apron, and the native walker are unchanged.

### Shardbreak crest and saddle
Add `&shardbreak-crest-and-saddle`. Seven asymmetric crest profiles frame the waterworks and join the old cap exactly. Terrain below 41.2 m, the roads, gallery openings and water bearings remain in place. This option changes the preview rock after the individual escarpment and runnel review controls have been registered. Remove this option when comparing those older layers in isolation.

### Coherent basin weather
Add `&basin-wide-weather-sky`. Nine coherent weather masses form an asymmetric cloud bank with stronger volume. Use `&civic-cloud-ceiling` as the baseline for matched comparisons. It reuses the original sky geometry and render pass.

### Waterkeepers’ glazed charts
Add `&watercourt-keepers-ceramics`. Two inset hand-glazed charts sit on the existing fountain wall. A raycast grid seats each panel without covering the active fountain, doors, or waterway.

### Civic armillary Beacon
Add `&civic-armillary-beacon`. The open crown uses four nested bronze and patinated rings and curved mounting feet. The existing cyan lens, pole and fountain stay unchanged and the previous crown is restored during a matched comparison.

### Main Street to Pump House continuous review
Append `&pump-workroom&west-civic-watercourse-review&civic-meridian-inlay` to the working Watercourt query. For the complete Civic treatment append `&civic-canopy-courts&market-working-windows&civic-beacon-cistern&civic-court-planes&civic-cloud-ceiling&civic-gatehouse-lantern-roofs`. In the browser, `westCivicWatercourseReview(t)` draws the existing native controller's sampled camera at progress `t` in [0, 1], from the market canopy to a usable pump control position. The review does not open a new playable route or change the walk solver.
To reproduce the paced local film, pass that exact local preview URL and an output directory to `node capture-west-civic-watercourse.mjs`. It exports 135 actual Three.js frames at 960×540 for 9 fps review. Run `ffmpeg -framerate 9 -i <out>/frame-%03d.jpg -vf fps=18,format=yuv420p -c:v libx264 -movflags +faststart <out>/walk.mp4`. Generated frames and MP4 are not tracked.

### Play the upgraded Civic Watercourse preview
Open the same local review page with `?preset=civic-watercourse`, then choose **Walk from West Gate**. The preset joins the original arrival and Watercourt review with the verified market, plaza, canal, East Valley and skyline art. Use WASD or the visible touch buttons; look by dragging. Find the bronze throttle in the Pump House to control the existing sluice. This is the repository's native review walk, not the live shooter or a new combat mode.
The selected path was separately checked from Main Street into the Pump House. The browser preset was also verified at a 390×844 viewport with held touch input at West Gate. This does not claim full touch traversal on a physical iPhone.

### North Stable field commons
Add `&stable-field-commons`. A rounded limestone trough and open forage shelter give the North Stable field two distinct working bays. Both seat to original terrain, entirely outside the existing hoof track and fence runs.

### Stable commons ground
Add `&stable-paddock-groundcloth` with `&stable-field-commons`. The original field material now distinguishes pasture, damp verges, and the two lightly worn work approaches. The mesh, central route, and track remain unchanged.

### North Stable threshold masonry
Add `&stable-dressed-threshold-piers` alongside `&stable-paddock-threshold`. Two tapered bonded stone piers replace the stacked art stones while retaining all 350 source rail meshes and the 12 m hoof track.

### Curved verge foliage
Add `&rounded-verge-planting` with `&stable-paddock-approach`. Replaces the two planted overlay meshes on their original 3,139 blade seats rather than touching navigation or native terrain. The two batches model folded, curved blades rather than upright diamonds.

### Worked hay meadows
Add `&harvest-terraces` with the North Stable review. Eight curving field swaths and six seated haycocks sit beyond the active hoof track; all native surface and traversal remain in place.

### Shardbreak limestone
Add `&shardbreak-dolomite` alongside `&cliff-cistern`. Layered stone and two runoff stain systems use the original mesh and material cuts. Coarse bedding survives at the East Gate; close faces gain distance-faded relief.

### Shardbreak gallery connectors
Add `&shardbreak-keepers-stairs` alongside `&cliff-cistern`. Ninety-two treads join the two gallery pairs around the two spillways on their original rock bearings. This is scenery only; the upper stairs do not add a playable route.

### Range Common field elms
Add `&range-windbreak-elms` to the joined review. Three wind-split elms give the open common identifiable silhouettes beyond the arch. Ten bearing samples per tree, seven or eight formed roots, and unchanged native routes and gardening assets.

### North Stable walking sightlines
Add `&stable-pasture-sightlines` with `&stable-lane-pasture` and `&harvest-terraces`. Reprofiles the two cosmetic berms and wears the outer verge so the working paddocks are visible from the original hoof track; neither collision nor road geometry changes.

### Range Gate architectural and terrain finish
Add `&range-lantern-soffit` with `&range-gate-throat`. Reworks the signed beam underside without changing its 6.245 m headroom, lettering, supporting meshes, or clearance.

### Walk the rebuilt North Stable
Open this local preview with `?preset=north-stable`, then choose **Walk the North Stable**. Follow the original hoof track between the two rebuilt fields and drag to look left or right. Visible buttons work on touch screens; a keyboard can use WASD or arrows. The staging route and its 45.6 m of original footings were checked; real Chromium held-touch input was confirmed at a 390 × 844 viewport. This is a staged art review walk, not a new mode or an update to the live shooter.

### Range Gate architectural and terrain finish
Add `&range-coppice-skyline` with `&range-berm&range-chalk-coppice`. Reshapes the visible crown and re-seats the original coppice and rocks. The native 78 m ridge collision, low slopes, toes, and exact footprint remain in place.

### Park conservatory and working grounds
Add `&park-propagation-yards` together with `&park-conservatory&park-conservatory-working-floor`. Adds seated outdoor paving, potting benches, and irrigation basins at both ends, without adding collision or changing the original 2.6 m doors.

### Park conservatory and working grounds
Add `&park-rain-glass` together with `&park-conservatory`. Angled, pane-specific reflections, paired copper gutters and two seated outlets keep all 29 original panes and door geometry.

### Park Hover yard working courts
Add `&hover-yard-east-worklanes`. Replaces the eastern blank slab with packed ground, service setts and muted lane enamel. Existing geometry, run-up signs, positions and ride shapes are untouched.

### Park Hover yard working courts
Add `&hover-yard-spectator-courts`. Open registration, viewing and repair courts sit beyond the three original ride lanes. Each court rests on 25 sampled native seats, with no collision or riding geometry changes.

### Park nursery connected approach
Add &park-orchard-procession alongside the Park conservatory flags. The 27.38 m curved approach meets the existing potting court and retains the original grade, clearance, and riding routes. Plant shoulders stay outside the 1.6 m sampled walking corridor.

### Walk through Park’s working grounds
Open this local review with `?preset=park-grounds` and choose **Walk to the conservatory**. The preview combines the 27.38 m Orchard approach, both working courtyards, the glasshouse, the calmer eastern Hover course, and all three riding runups as scenery. Drag to look or use WASD and the visible touch controls. The route stops at the conservatory forecourt; it does not add a new riding or shooter mode.
The complete 1.6 m corridor was independently checked at 315 native footing points. Actual held-touch movement and exit were confirmed in a 390 × 844 Chrome viewport, not on a physical iPhone. The existing published shooter is unchanged.

### West Junction pressure and filtration yards
Add &west-junction-pressure-yards alongside &reservoir-and-sailworks. Two seated workyards frame the tower and original tank from the ground and bridge. Both valve headers and two filter tubs sit outside the original usable travel corridor; no collision, tank, deck, or path geometry changes.

The Park crossing removes only the overlapping decorative tufts from the original seeded verge. Stone paving and the 27.38 m route remain in their original positions.

### West Junction linked service ground
Add &west-junction-service-ground with &reservoir-and-sailworks and &west-junction-pressure-yards. The original native floor picks up connecting stone setts, a worn tank apron and drainage color where both working courts meet the bridge. No original route or support mesh changes.
