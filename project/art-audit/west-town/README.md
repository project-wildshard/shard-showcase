# West Town breadth audit

Start from main's W0b town plan and the exact seed-31 lot placements
on art, not the separate Rook walking study. There is one planned West
Town in this shard. Named studies around the west yards and gates are
districts or approaches, not proof of separate towns. Keep the six
combat bands and unrelated shards out of this renovation.

Use the reconstructed west-town shell on art, with the native six-gate
predecessor for route comparisons. Main currently has a flat
terrain/spawn scaffold. The historical native run passed 18 gate-route
probes on its fixture, not the release build or an art-quality audit.

## First sweep: 5/10

Eight archived views provide triage only. Scores apply to those
images, not the newest state of every separate study.

| Area / view | Baseline | Weakness to correct in the assembled town |
|---|---:|---|
| West Gate, outward | 2.5 | Frame opens onto featureless ground. Reuse the Mossline footpath language and connect it to the street. |
| Movers Gate, outward | 2.5 | Abrupt street cutoff and blank facades. Continue its curb, service path and roof/trim language into the verge. |
| Range Gate, inward | 2.5 | Flat run through repeated walls. Connect established garden approach to a fully resolved town-side street. |
| Main Street, toward plaza | 3.0 | Broad plain paving, mirrored shop bases. Use curb/drain rhythm and address the three vacant lots as a batch. |
| Civic plaza, eye height | 3.0 | Large bare slab and box booths. Integrate civic/market work while preserving obelisk and route. |
| Park Gate, outward | 4.5 | Stronger landscape beyond; posts, canopy and near threshold need cohesion. |
| Stable Gate, outward | 4.5 | Existing approach is legible, but the flat pad beyond and portal mass are weak. |
| East Gate, outward | 5.5 | Stronger landmark in this shot. Verify wall returns, inside approaches and roof view before it passes. |

Start with Range, Movers and West approaches, plus adjacent back
alleys, rather than further work on the Rook facade. Integrate existing
district work into the same shell instead of resetting quality. If
findings from matched walks disagree, update the order.

The CSV starts with nominal facade and corner targets for all 44
placements, six gates and six shared street/wall areas. Verify each
target against actual floor and occlusion, then store matched cameras.
A hidden party wall needs evidence for exclusion, not an automatic pass.
Revisit roofs that players can reach. Count an area at a tier only if
its lowest public-facing view meets it. Finish all 5s before the
6 sweep, and all 6s before the 7 sweep. An unreviewed angle does not
count. Test gate and alley clearances alongside the art.

## Reproduce the unreviewed target list without overwriting scores

```sh
node scripts/blender/west-town/town-plan.mjs > /tmp/w0b-town-lots.json
python3 project/art-audit/west-town/seed-audit.py /tmp/w0b-town-lots.json /tmp/w0b-new-audit
```

The baseline views used for triage are listed on the website branch:
nov27-west-town-plaza-05.webp, nov27-west-town-street-06.webp,
nov29-east-gate-verge-west-desktop.webp,
nov29-stable-route-threshold-desktop.webp, nov25-w0b-movers-gate.webp,
nov25-w0b-west-gate.webp, nov30-park-gate-crossing-gatewalk-desktop.webp,
and nov25-w12-range-gate-eye.webp.

## Wave 01: first connected route pass

The static Three.js study under demos/west-town-breadth uses the
verified full Range scenery predecessor, not a fresh blockout. The
setts, flagstone shoulders, damp masonry and verge planting improve
three gate approaches and two rear lanes. Desktop and phone-layout
views match before and after. The five sampled angles in the CSV
remain below 5/10: the exposed lower building faces and surrounding
plazas still read as broad blank planes. Other angles remain
unreviewed. No complete area passes the first tier.

Next, dress the ground floors and street-facing corners together;
carry the wider sidewalk/site approach into the civic plaza and
Main Street. Keep whole-lot checks and all gate apertures.

## Wave 02: doors, frames and masonry bases

Thirty exposed frontages on 27 lots now share fitted lower and
upper timber windows, dark doors, weathered masonry bases and
shutters on the three vacant fronts. Six separate street/approach
groups were treated from canonical placements without changing the
lots. Eight eye-level comparisons per layout, with visible changes
in all desktop views and seven portrait views. The outward Movers
phone framing misses the new frontages; it is not a false pass.
The ledger now records eight below-tier samples and no full area at 5.

Next: pave the joins, make the civic plaza read as a real destination,
and improve the flat verge outside Movers. Add physical corners and
detail on any ground-level fronts still blank; one polished facade
never stands for the building.

## Wave 03: civic square and approach joins

The second surface pass continues Main Street to the plaza and
connects the Range, Movers, Stable and East Gate approaches.
Three existing stalls gained canopies and stocked pottery counters,
and the four civic stands gained framing. No changes to the original
obelisk, twelve trophy slots or building and gate placements. Main
Street and civic corner photos are reading more coherently, but
flat exterior views and repetitive upper wall finishes remain.
Fourteen individual views are now recorded below tier; no full
area qualifies. Continue across the whole shell before embellishing
one plaza prop.

## Wave 04: roof and wall envelope sweep

Limewash and tile shading now target the visible original mesh
materials on 42 canonical building lots, plus the inherited Zip House
deck. The canopy lighting matches the town's weathering. There were
no shell moves or new landing collision. This is one shared change,
not 42 individual building passes.

The ledger adds two reachable Zip House roof views to the inventory,
for 401 candidate rows. The staged arrival has no ground probe; the
landed view uses original rooftop-plane height. Westbound north
and south alley shots now supplement the earlier eastbound views.
Nineteen sampled rows remain below 5/10, no full area passes. Keep
the blind-corner rows open until checked from a reachable camera.

## Wave 05: outside approaches

The outward views at Movers, West and Range now show continuous
paving against planted shoulders. The new tree clumps and distant
relief give the verges depth without moving the gates. Exposed
outer walls and long empty backgrounds still read as blockout.
The three verge shots in the proof are supplements to the outward
reviews, not new passes or duplicate coverage. Of 401 candidate
views, 21 are sampled and below 5/10. No complete area passes.

## Wave 06: Stable, Park, and East links

Stable and Park streets now reach their outside shoulders, with
different planting and stone treatments. The East threshold now
connects to the edge of the West Town donor. The East exterior
still needs its own scene donor and is not graded. Four Stable/Park
outward and inward views, plus the East westward return, add five
new scored rows: 26 of 401 sampled below 5/10. No complete area
passes. The arch close reads and reachable blind corners are open.

## Wave 07: direct building face sampling

Material-only glazing and plinth pass across the original mesh lots.
The camera tool makes 176 face proposals from the 44 lot envelopes.
Ground and clear centerline checks yield 95 candidate seats across
town, not 95 reviewed views or proof of a route to each seat.
Thirty-six face views were rendered in both layouts. The ledger
records separately which views were preliminarily graded, which
need review, and which had tight portrait framing. Thirty-two of
401 views have now been graded below 5/10. No complete area passes.
The new footage exposes blank lower walls, narrow slot views and
opaque shop windows. Several shop frontage silhouettes still read
as signs and panels; they need depth before passing.

## Wave 08: narrow links and corner looks

Eight bare gaps receive ground treatments without overlap of the
canonical building footprints. Thirty-one new corners have paired
captures, and six along-gap cameras show the edited ground. Reused
flat upper walls and incomplete street furniture remain. Six
preliminary corner grades bring the ledger to 38 of 401 views below
5/10. No complete area passes. The other corner pairs stay ungraded;
ray support and line of sight do not prove public access.

## Wave 09: rooflines and two East Gatehouse decks

Finish 42 lot coping primitives and 35 selected roof primitives
in building-specific materials, without moving the skyline or
adding route geometry. The gatehouse decks now use weathered
stone rather than cyan tile. Other roofs are skyline context,
not new walks. Four W9b roof views are added to the ledger, with
only staged support verified. There are 405 candidate views
and 42 preliminarily graded below 5/10. No complete area passes.

## Wave 10: inhabited street elevations

Add shallow structural detail to fifteen blank side elevations on
eleven lots. Rook and the weapons shop use timber workroom
surrounds, the closed western shop has a boarded return, the two
gatehouse returns are buttressed with a low ashlar band, and
selected housing alleys use smaller shutter and lintel combinations.
No new entrances. Twelve corners are paired in both layouts.
The scores remain preliminary; 48 of 405 marked below tier, no
complete area at 5/10.

## Wave 11: stable and arcade

Renovate the existing arcade, exterior walls and roof, not a new
stable. North, south, west and two west corners are recorded with
the arcade as one newly tracked view. The doorway is unchanged.
Rows now total 406; 54 staged views are graded below 5/10. The
other Stable angles remain open, including the exterior seam
side. No complete area passes.

## Wave 12: Park Gate outside promenade

The narrow garden pockets stay away from the original gate
opening, road centre and Range direction board. Four beds and a
paving link improve distinct side gardens and the walk back to
the gate. Three nearby staged looks enter the ledger, for 409
candidates and 57 preliminary grades below tier. None count as
a complete pass or a native traversal check.

## Wave 13: representative lot survey, no visual changes

The audits cover 44 lots. Forty-two have paired desktop and
portrait images for a representative angle; 38 are usable as
preliminary reviews. Lots 10, 17, 27 and 29 need reframing. Lots
16 and 31 have no supported candidate seat in this pass, so
manual camera paths are still open. Existing grades are retained
where the survey overlaps. There are now 84 separately graded
views of 409, all below 5/10. Prioritize Stable-adjacent houses,
the West-to-Park turn and Range corners. These staged looks do
not verify legal or gameplay access to an alley.

## Wave 14: low-scoring residential corners

The survey led to eight exterior corner treatments across three
approach groups. The audit pairs re-use the exact old eyes and
centerlines. These are shared street improvements, not a new
neighbourhood or a fresh count of surveyed views. The same 84
of 409 candidates remain graded below tier. No area passes 5.

## Wave 15: four curtain-wall runs

Move from flat perimeter slabs to weathered masonry across the
north, south, west and east wall surfaces. Wood gate signs and
layout are untouched. Lots 16 and 31 now have explicit partial
external roofline evidence, not a lower-face grade. Four wall runs
are graded. Ledger: 88 preliminary grades below 5/10 of 411 targets,
no complete area passes.

The public-footways checkpoint adds the north and south sides of Main
Street and both directions plus the junction of the Movers/Park cross
lane to the visual ledger. The six staged views remain below tier 5.
Coverage is now 94 of 411 scored angles; no complete area passes.

The second street survey paired 27 street-level poses in both layouts
after direct hit checks. Five views were too obstructed to grade;
two usable angles already had grades. The 20 new grades bring the
ledger to 114 of 411. Some full-height and rear views are still
occluded. The broad unfinished setbacks at Lots 13, 14, 20, 36 and 37
are more visible in these captures than finer facade details.

The street-fabric batch adds two Zip House flank views and updates
three housing views. No grade at tier 5. Other views of the renovated
walls are recorded as material comparisons only when the cameras
remain too tight to score. The ledger has 116 of 411 graded angles.

Interior court photos update six earlier grades, not six new
coverage entries. The floor finishes are more legible, with
facade massing and materials still below tier 5 in these views.

The corner survey checked 176 candidates, found 71 paired supported
seats, and held 16 obscured or crowded views ungraded. Of the 55
usable views, 31 already had a score. The 24 new grades are all
below tier 5. Coverage is now 140 of 411 views. The screenshot
basis is the inner-courts revision, with the roof preview disabled.

Service walls and closed entrances updated ten sampled angles,
without adding any new passing grades. Count remains 140 of 411.

The staged gate and alley survey records 14 new grades; 154 of
411 checked, all below tier 5. The separate East exterior is ungraded.

Three graded plaza edge views were updated within tier 4 after
adding shelters. No collision or native travel assertions.

Gate audit shots updated in place; no new grades or native clearance claims.

A second cardinal-face survey produced 25 additional usable grades.
179 of 411 angles are now reviewed, all below tier 5.

The East gate road-onward art angle is now graded in the joined
preview from the original W0a terrain. Native travel and combat
remain untested. 180 of 411 grades, all below 5.

Nine existing side grades refreshed after the recessed-bay preview;
total coverage remains 180 of 411.

The narrow-seat check adds four usable views and holds the other
angles. Lot 31 still lacks a usable full-face view. 184 of 411.

## Breadth priority after the exterior and service-return passes

The editable preview now grades 186 of 411 targets, all below the
first 5/10 floor. A partial exterior upper shot does not clear a
full elevation. Keep the occluded lower faces ungraded instead of
substituting a drone or roof view. Native access and player
clearance are a separate verification stage.

Of the nine least sampled lots, eight have a usable on-foot view
already, while lot 31 only has a graded exterior upper view.
Prioritize houses 10, 11, 17, 20, 21, 27, 29, 31 and 40 for
a 360-degree audit. This list is about missing evidence, not an
inference about unseen art. Movers Gate still has the lowest
graded approach (3/10); the staged threshold improved to 3.5/10.
Do not begin a tier-six pass or count any showcase-ready asset yet.
