# The Unwritten Frontier

A clean-room open-world prototype for Wildshard. It does not load the
old showcase's scenes, meshes, assets, or layout. It is not a released
game or a finished art pass.

The seeded landscape samples world coordinates instead of a fixed map.
A 2,816 m × 2,816 m streaming window contains at most 121 terrain
chunks. Near/far tessellations agree on shared edges, the camera is
rebased to the current chunk, and traveled chunks are discarded. This
is an effectively unbounded prototype within tested numeric limits;
it is not an assertion of infinite authored content or a 100×
playable-content milestone. The first-person controls follow the sampled
ground. Rivers and vegetation use the same coordinate system.

Serve the repository over HTTP with Three.js installed in
`demos/node_modules` (use the same dependency/preview arrangement as
the repository's other demos). Open `demos/infinite-frontier/` locally.

```sh
node demos/infinite-frontier/world-test.mjs
node demos/infinite-frontier/capture-frontier.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

The native test applies real Shift+W input, records the initial and
final terrain origins, and checks that streamed chunks get created and
disposed while the resident count stays capped. It does not deploy a site.

## Wayfarer overlook

Add `?entry=wayfarer` to start at an authored view of the first
landmark. The Wayfarer arches are independently generated and seated to
the new heightfield. The five spans share a walkable deck. Add `?entry=bridge-west` to start
on the west approach and cross with the ordinary controls. There are no imported old town structures.

```sh
node demos/infinite-frontier/wayfarer-arches-test.mjs
node demos/infinite-frontier/capture-wayfarer-arches.mjs LOCAL_REVIEW_URL_WITH_QUERY OUTPUT_DIR
```

The deck height, both terrain-seated approaches and the rail boundary
are checked in `wayfarer-traversal-test.mjs`. `capture-wayfarer-crossing.mjs`
verifies the passage with real keyboard input in Chromium.

The nearby gorge grasses and slate fragments root against the actual
drawn terrain triangles, including at fine/coarse edges; the art-only
passes add no new ground collision surfaces. See
`gorge-ground-cover-test.mjs` for deterministic seating checks.

## Distant provinces

Use `?entry=rainwood`, `?entry=ochre`, or `?entry=whitecrown` to load
three different locations. They share the same streaming world and
have different landforms, not different meshes built into the camera
modes: wet karst, stratified mesas, and glacial uplift. These starting
locations are inspection shortcuts, not a claim of a documented
end-to-end walk between the provinces. The open-world gameplay today
is exploration and the tested Wayfarer crossing; the standalone
natural stone formations are environmental art, not physical barriers.

```sh
node demos/infinite-frontier/regional-relief-test.mjs
node demos/infinite-frontier/frontier-climate-test.mjs
node demos/infinite-frontier/capture-frontier-regions.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Bridgewatch Hollow

Add `?entry=bridgewatch` to start outside the first settled outpost. Walk
to the hearth and press **E** to record it. The marker survives reload in
the same browser. The three structures, seating, and approach are generated
from editable source, with collision at house walls and the hearth. This is
a local discovery interaction, not a server-side save or a quest system.

```sh
node demos/infinite-frontier/bridgewatch-outpost-test.mjs
node demos/infinite-frontier/capture-bridgewatch-discovery.mjs LOCAL_REVIEW_URL_WITH_QUERY OUTPUT_DIR
```

## Long-distance survey sail

Press G while exploring to raise or stow the survey sail. Use the same
steering, Space to climb, C to descend, and Shift to boost. This is an
explicit prototype travel mode, not a claim about final travel speed.
It moves the player and native camera continuously and streams the same
world underfoot. It does not warp between loading screens or override
the terrain to open a preset corridor.

## Rainwood cascades

Use `?entry=rainwood-falls` to enter opposite the cascades. Two moving water sheets descend
from the actual rendered limestone heightfield to the river, with
bounded local plunge mist. This is animated scenery. It does not create
a water simulation, modify the terrain, or define player damage.

```sh
node demos/infinite-frontier/rainwood-cascade-test.mjs
node demos/infinite-frontier/capture-rainwood-cascade.mjs LOCAL_REVIEW_URL_WITH_QUERY OUTPUT_DIR
```


## Rooted woodland and terrain material

Branch and leaf meshes are generated once per species and LOD, then
instanced in streamed tiles. Tree bases use the drawn terrain triangles,
not the continuous height function. Trees are currently scenery, not
collision meshes. The terrain material uses slope and world-space detail
to break up repetitive cliff banding; no terrain heights were changed.

```sh
node demos/infinite-frontier/frontier-woodlands-test.mjs
node demos/infinite-frontier/frontier-lithology-test.mjs
node demos/infinite-frontier/capture-frontier-woodlands.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Blackglass Coast

Add `?entry=blackglass-landing`, `?entry=blackglass-overlook`, or
`?entry=blackglass-rim` to inspect this province, about 13 km from the
oldest Frontier spawn. The Sunken Teeth and adjacent cliffs are part of
the sampled, mappable terrain. The sea material derives foam and shallow
colour from a fixed local depth texture. It does not change water
physics or add a sailing craft. The survey sail can cross the cove.

```sh
node demos/infinite-frontier/blackglass-coast-test.mjs
node demos/infinite-frontier/capture-blackglass-coast.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Blackglass signal

Follow the western headland to the tall copper-capped signal tower.
Use `?entry=blackglass-signal` to start on the approach. At the exterior
wheel, press **E** or select **Light the signal**. The light and rotating
beam are visible across the cove; the state is saved in that browser.
The tower has a blocking foundation and an exterior interaction, not an
enterable interior. Add `?entry=blackglass-signal-vista` for the wide view.

```sh
node demos/infinite-frontier/blackglass-signal-test.mjs
node demos/infinite-frontier/capture-blackglass-signal.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## The outer continents

Beyond the first landmarks, geology is generated by seeded 6.144 km
cells. Blended boundaries lead between alpine ridges, dunes, wetlands
and faulted mesas. The cell search and its local cache are bounded, as
are the resident terrain and the rolling diagnostic log. Rendered
triangle lookups let vegetation and small formations seat directly on
already generated meshes.

Starting diagnostics: `?entry=highfold`, `?entry=coralglass`,
`?entry=reedwater`, and `?entry=sable-rift`. These are seats for
review, not evidence of having walked between them. The broad scale is
procedural landform coverage, not a count of polished settlements.

```sh
node demos/infinite-frontier/continental-field-test.mjs
node demos/infinite-frontier/terrain-triangles-test.mjs
node demos/infinite-frontier/capture-outer-provinces.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## The first sea route

Open `?entry=blackglass-pier` to start on the quay. Walk toward the
mooring, then press **F** or select **Board the skiff**. W/S control
throttle and reverse; A/D steer. Shift raises full sail. To disembark,
return close to the mooring, slow down, and press **F**. The boat is
steered by the player, not an animation, and stops where its hull would
touch a shoal. The hull and quay are editable procedural source.

```sh
node demos/infinite-frontier/blackglass-skiff-test.mjs
node demos/infinite-frontier/capture-blackglass-skiff.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Salt meadow and coastal light

Sea oats, salt brush, thrift, and wrack stones are seeded and
rooted across the coastal terrain. The local light and water response
change on entering the coast; add `&light=day` for a high-day lighting
comparison at precisely the same player position. The skiff camera now
renders over the shoulder, and a local waterline cut clips water out of
the overlapping hull. Neither change alters the hull collision rules.

```sh
node demos/infinite-frontier/blackglass-saltmeadow-test.mjs
node demos/infinite-frontier/capture-blackglass-weather.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Survey map and compass

Press **M** to open the in-game survey. It shades the same elevation
field on a worker, at scales up to 160 km across. Pick a landmark or
click the terrain to put its bearing and distance on the compass.
Selecting a point does not move the player, set a course automatically,
or load the remote terrain. An arrow indicates the turn direction;
movement remains on the normal controls.

```sh
node demos/infinite-frontier/frontier-atlas-test.mjs
node demos/infinite-frontier/capture-frontier-atlas.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Fogroot woodland

Follow the trail east of Rainwood to see taller grove trees and a
separate fern understory. Start on the trail with
`?entry=fogroot-trail`, or inspect `?entry=fogroot-shoulder` and
`?entry=fogroot-high`. Trees and ferns are seeded, slope-filtered,
and seated against the drawn terrain. Trees of the mature grove have
blocking trunks; the ferns are foliage only. The trail uses the native
terrain, not an overlay collider.

```sh
node demos/infinite-frontier/fogroot-test.mjs
node demos/infinite-frontier/capture-fogroot.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


Fogroot canopy detail uses an original procedural needle texture with
alpha-tested, bent branch cards layered over the stem geometry. Bark
and forest floor are also generated. Lower-detail fern meshes keep the
rise in rendering cost bounded outside the immediate tile. The two
canopy photographs use existing terrain and player seats.

```sh
node demos/infinite-frontier/fogroot-needle-cards-test.mjs
node demos/infinite-frontier/capture-fogroot-canopy-study.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Wayfarer to Blackglass, without a jump cut

The reproducible desktop browser traversal starts at the ordinary
Frontier spawn, marks Blackglass on the survey, and then flies there
using standard keyboard and pointer inputs. It stops within 150 m
of the signal. On the recorded run, distance to the signal fell by
13.17 km, with 121 resident chunks and 920 distinct streamed terrain
cells across the trip. The latter is coverage loaded, not distance
walked or an amount of finished authored art.

```sh
node demos/infinite-frontier/capture-wayfarer-to-blackglass.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Reedwater Rookery and the outer landforms

Use `?entry=reedwater-rookery` to start on the bank. About 234 m of
walkable boardwalk crosses the shallows, with four roofed buildings and
local reed beds. The gate stops the player until they approach its
wheel, press **E**, and give the gate time to lift. That choice is
stored locally, not in a cloud save. The buildings are scenery with
blocking footprints; there is no operating water lock, shop or NPC
simulation yet.

Beyond the protected landmark sites, the macro-region lookup bends
the original cell borders into irregular belts. Additional physical
channels feed the outer fens. Established inspection seats are not
moved by that change.

```sh
node demos/infinite-frontier/continental-warp-test.mjs
node demos/infinite-frontier/reedwater-rookery-test.mjs
node demos/infinite-frontier/capture-reedwater-rookery.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Sable Meridian Court

Use `?entry=meridian-court` to approach the 77 m hilltop court, or
`?entry=meridian-vista` for the inner view. The outer wall has three
traversable gates. The handwheel at the central plinth turns the
astrarium rings, with alignment stored locally across reload. Both
Meridian Court and Reedwater Rookery are marked on the survey.

```sh
node demos/infinite-frontier/sable-meridian-test.mjs
node demos/infinite-frontier/capture-sable-meridian.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


Blackglass and Reedwater now share procedural timber grain, damp
weathering, and woven cloth instead of flat pigment alone. The
materials do not add texture downloads or change geometry, collision,
or travel. Capture the same local viewpoints to inspect the change.

```sh
node demos/infinite-frontier/frontier-surface-craft-test.mjs
node demos/infinite-frontier/capture-frontier-surface-craft.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Across the cove to Cairn Watch

The skiff now has two berths. Follow the marked route out of Blackglass,
slow within reach of the far landing, and press **F**. The far shore
has a walkable ramp up the bluff and a small watch house. Record Cairn
Watch with **E** at its marker, then return to the skiff for a reverse
crossing. The discovered marker and moored boat position persist in
that browser. The new map icon is a bearing, not a travel shortcut.

```sh
node demos/infinite-frontier/blackglass-cairn-watch-test.mjs
node demos/infinite-frontier/capture-blackglass-cairn-watch.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Reedwater's wading cranes

A flock of nine procedural cranes roosts just off the rookery
boardwalk. Approaching on foot sets off a staggered takeoff; the
birds use a continuous path and independently articulated wings,
necks and legs. Use `?entry=reedwater-birdwatch` to start on the
boardwalk just outside their flight radius. These are reactive
wildlife, not combat enemies or a recorded scene.

```sh
node demos/infinite-frontier/reedwater-flight-test.mjs
node demos/infinite-frontier/capture-reedwater-flock.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Through the Highfold Ice Gallery

The gallery is a 132 m through-tunnel beneath a Highfold ridge, with
a terrain-cut opening at each end. Foot height and wall collision
change only for a player on the covered route; the ridge above
remains walkable. Open `?entry=highfold-ice-entry` to approach on foot.
The survey includes the entrance, but it does not teleport you.
The natural shell, lamps and hanging ice are reproducible procedural
source rather than downloaded scenery.

```sh
node demos/infinite-frontier/highfold-ice-gallery-test.mjs
node demos/infinite-frontier/capture-highfold-ice-gallery.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


Both ends of the Ice Gallery now have rooted fractured ice towers,
snow blended into the passage surface, and bounded spindrift. The
wind effect stays outside. The center route is still open and uses
the same player controls.

```sh
node demos/infinite-frontier/highfold-spindrift-test.mjs
```


## The Coralglass Wind Garden

Use `?entry=coralglass-lift` to approach the Wind Garden from the
dunes. Step onto the lower deck's central carriage and press **E**.
The platform carries the player 17.8 m up to a walkable outer balcony.
The rotating canvas assembly, sandstone galleries and step-off are
all shown in the native run. The viewing shortcut
`?entry=coralglass-wind-vista` does not ride the lift.

```sh
node demos/infinite-frontier/coralglass-lift-test.mjs
node demos/infinite-frontier/capture-coralglass-lift.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Expeditions

Press **J** to track one of four local expeditions. Actual visits
and interactions mark its stages and update the compass. The first
Salt Road stage is Bridgewatch's hearth; this unlocks the next bearing
to Blackglass, not a warp. A far-shore skiff landing, a complete walk
under Highfold, passing the raised Reedwater gate, turning the Sable
rings, and riding to the Coralglass balcony are tracked separately.
Records and tracking settings save in the current browser.

```sh
node demos/infinite-frontier/frontier-expeditions-test.mjs
node demos/infinite-frontier/capture-frontier-expeditions.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Brasswater Oasis

Brasswater is a seeded oasis inset into Coralglass. Its shore,
shallows and palm belts are sampled in the same terrain coordinate
space as the dunes. The water's shallow colour comes from a local
depth texture, and the trees use curved, instanced trunks and
animated leaf geometry. Open `?entry=brasswater-bank` to walk the
western bank at ordinary terrain level; `?entry=brasswater-shore`
and `?entry=brasswater-ridge` are inspection seats.

```sh
node demos/infinite-frontier/brasswater-basin-test.mjs
node demos/infinite-frontier/capture-brasswater-oasis.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Brasswater Spring Court

Open `?entry=brasswater-spring` on the desert side of the four
suspended awnings. Walk through the court to the brass wheel and
press **E** to wake the fountain. This is an animated spring, not
a fluid simulation. The terraced path goes to the shoreline, and
the expedition journal recognizes using the wheel. The state is
stored in the current browser.

```sh
node demos/infinite-frontier/brasswater-spring-court-test.mjs
node demos/infinite-frontier/capture-brasswater-spring-court.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Narrow and touch screens

Detail offers Auto, High and Fast rendering modes. Auto can reduce
raster resolution when the renderer stays slow. Fast also uses the
smaller shadow map. No mode changes terrain geometry, movement,
or the resident chunk limit. The choice is retained in that browser.

The regression uses Chromium touch emulation at 390 × 844 CSS
pixels and DPR 3. It is not a physical iPhone performance benchmark.

```sh
node demos/infinite-frontier/frontier-render-budget-test.mjs
node demos/infinite-frontier/capture-frontier-phone-budget.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Regional atmosphere

The sky's animated cloud layers use world coordinates, so re-centering
the camera does not reset the weather. Haze, cloud light and water
reflection colours transition with the terrain. Add `&weather=legacy`
for a same-player-position comparison to the earlier lighting. Both
modes use the same world geometry, collisions and regions.

```sh
node demos/infinite-frontier/frontier-weather-test.mjs
node demos/infinite-frontier/capture-frontier-weather.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## Brasswater oryx

Six skinned oryx graze in the palm belt. They have an editable
17-bone rig, articulated gait, and a player-proximity reaction that
moves the herd across the dunes. The animals are neutral wildlife,
not combat characters. The live capture walks toward the herd with
normal input; its final portrait uses a nearby inspection seat.

```sh
node demos/infinite-frontier/brasswater-oryx-test.mjs
node demos/infinite-frontier/capture-brasswater-oryx.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```


## The Salt Surveyor

Press **V** to switch between first person and a following camera
with the rigged Salt Surveyor. The third-person avatar follows
actual walking and running input. The skiff, survey sail and
covered ice corridor retain first-person views while in use.
A native walk on the Brasswater shore verifies movement and
switching back. Add `&surveyor=portrait` to a scene for a static
in-engine look at the editable model.

```sh
node demos/infinite-frontier/frontier-surveyor-test.mjs
node demos/infinite-frontier/capture-frontier-surveyor.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Rainwood Threadbridge

A 128 m cedar-and-ironwood suspension crossing spans the Rainwood river
gorge. The ropes, deck, collision floor and edge restraints share one
time-varying sag model. Walk through from the west with
`?entry=rainwood-thread`; use `?entry=rainwood-thread-lookout` for a
static look down toward the original cascade. The trailhead is east of
the landing.

```sh
node demos/infinite-frontier/rainwood-threadbridge-test.mjs
node demos/infinite-frontier/capture-rainwood-threadbridge.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Rainwood to Fogroot contour trail

An 855 m signed foot route runs from the east bridge landing to
Fogroot. Its eight legs follow the native terrain, generated from an
A* grade search and retained as editable world-coordinate knots.
Trail colour goes into the native terrain material; it is not a
floating mesh, and there is no terrain-height or collision override.
Plant placement leaves the walking strip clear. Use the expeditions
ledger to track the start, then advance on foot through the trail.

```sh
node demos/infinite-frontier/rainwood-trail-test.mjs
node demos/infinite-frontier/capture-rainwood-contour-trail.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Skyshard Reach

Eight floating stone islands create an aerial destination beyond Sable.
Approach from below with the survey sail, climb above a grass shelf,
then descend and stow the sail to continue on foot. The landing floor
only applies near or above the shelf; travel underneath is not blocked
by invisible terrain. Record the marker at the first arch to finish
the expedition. The highest shelf is 442 m above the sea datum.

```sh
node demos/infinite-frontier/skyshard-reach-test.mjs
node demos/infinite-frontier/capture-skyshard-landing.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Coralglass and Brasswater surface pass

Wind-cut sand bands cross the dune field at three scales: broad dune
colour, lee-side mineral crust, and foot-level ripples. The fine layers
filter out as their projected footprint shrinks. Compare with
`?sand=legacy` at the same viewpoint. This is a material pass; neither
terrain heights nor walking collision are changed.

```sh
node demos/infinite-frontier/capture-desert-wind-pass.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Rainwood riparian canopy

Two ravine woodland belts continue into Fogroot. The trees, shaded
duff, bridge opening, and contour trail share exclusion distances so
the main crossing and wayfinding sightlines stay clear. The central
windbreak is open to the cascade; the side panels remain.

```sh
node demos/infinite-frontier/rainwood-gorge-canopy-test.mjs
node demos/infinite-frontier/capture-rainwood-gorge-canopy.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Whitecrown Steam Terraces

Three thermal pools are embedded in the native hillside at three
different elevations. The surrounding benches remain walkable.
Approach on the western bank and record the brass survey marker,
or inspect the basin from `?entry=whitecrown-steam-vista`.

```sh
node demos/infinite-frontier/whitecrown-thermal-test.mjs
node demos/infinite-frontier/capture-whitecrown-thermals.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Far-field surveys

Uncharted terrain can contain a survey site selected deterministically
within an 8 km cell. The site must be dry, moderately level, outside
authored landmarks, and suited to its climate. Four construction types
distinguish ice, sand, fens and rift. Survey markers can be approached
on foot and recorded; the most recent recorded sites appear on the
map. Only the nearest local structure is loaded. The tests use
separate inspection starts and do not imply that the routes between
these starts have all been walked or flown.

```sh
node demos/infinite-frontier/frontier-survey-cells-test.mjs
node demos/infinite-frontier/capture-frontier-field-surveys.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Far horizon while sighting from altitude

A lightweight continuation of the same geological field draws up to
24 km out from the live chunks in each cardinal direction. It matches
all 704 edge samples at the near seam. It is visual only: no extra
collision or resident world chunks. The far terrain activates during
high-altitude flight and from above high island shelves. For a matched
inspection, use `horizon=wide` and `horizon=legacy`.

```sh
node demos/infinite-frontier/frontier-horizon-test.mjs
node demos/infinite-frontier/capture-frontier-horizon-pass.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Skyshard rock families

The eight islands use different erosion profiles, including tabular
cliffs, long broken strata and hanging ribs. The erosion is below the
unchanged walking cap. Low drifting cloud patches show some of their
vertical scale without blocking the landing line.

```sh
node demos/infinite-frontier/skyshard-erosion-test.mjs
node demos/infinite-frontier/capture-skyshard-erosion.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Caravan Trace

The 812 m ridge path connects the Wind Garden approach to the
Brasswater Spring Court. Three broad shade sails and eleven coloured
wayposts distinguish the open route from the dunes. The ground follows
the native field, with the hard-packed tracks integrated into the sand
shader. Record the expedition by making the walk without leaving the
marked contour.

```sh
node demos/infinite-frontier/dune-caravan-test.mjs
node demos/infinite-frontier/capture-dune-caravan.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Skyshard meadow lighting

All eight grass caps now wind upward, so light and shadow offsets use
outward normals. The local grass and earth colour patterns stay fixed
through scene-origin rebases. The height, footprint, and collision
surface are unchanged.

```sh
node demos/infinite-frontier/skyshard-sun-facing-test.mjs
```

## Ochre Fold caldera

The Ochre province has a continuous basin carved into the native
heightfield. The western rim, eroded notch and mineral catchwater
frame one landform with more than 200 m of verified relief. Its exposed
slope faces use dipping ochre and ash layers, with separate matte silt
and mineral water in the basin.

```sh
node demos/infinite-frontier/ochre-fold-test.mjs
node demos/infinite-frontier/capture-ochre-fold.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Ochre Siltworks

Three carved terrace shells, two walk-through stone arches, and three
shade sails frame a route to the historic intake. At the brass lever,
press E to start or stop the flume and wheel. Its flow is a visual
effect; this is not a fluid simulation. The recorded expedition and
wheel switch survive a reload. Use the basin overview to find the
architecture in the larger caldera.

```sh
node demos/infinite-frontier/ochre-siltworks-test.mjs
node demos/infinite-frontier/capture-ochre-siltworks.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Siltworks worn lane

A hard-packed track ties both arches to the intake. Crushed stone shows
between two worn ruts, fading to the native mineral earth at the edges.
The material is band-limited in the distance and doesn't change
collision. Compare at the same vantage using `siltFloor=legacy`.

```sh
node demos/infinite-frontier/capture-siltworks-floor.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Atlas discovery

Nearby unsurveyed traces appear as blue diamonds inside the map's
visible footprint. Pick a trace to set a compass bearing, then reach
and read the marker on foot. Discovering it replaces the anonymous
trace with the landmark's permanent name. This records places; it
doesn't teleport or compute an automatic walking route.

```sh
node demos/infinite-frontier/frontier-atlas-traces-test.mjs
node demos/infinite-frontier/capture-atlas-traces.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Continuous Wayfarer-to-Ochre route verification

The browser harness starts at ordinary Wayfarer spawn, picks the
Siltworks bearing from the Atlas, uses real survey-sail input to
cross the streamed world, lands at Ochre, then walks to the intake
and opens it. No test-only movement or camera teleport is used.

```sh
node demos/infinite-frontier/capture-wayfarer-to-ochre.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Air travel detail budget

High survey-sail flight keeps the same 121 resident tiles and reduces
drawn tessellation and understory. Native collision heights do not
change; walking detail is restored during descent. Use
`aerial=legacy` for the previous flight draw budget.

```sh
node demos/infinite-frontier/frontier-air-travel-budget-test.mjs
node demos/infinite-frontier/capture-frontier-air-travel-budget.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Exact terrain lattice reuse

Height queries at the shared even-metre lattice reuse exact scalar
results in a bounded cache. Arbitrary off-grid queries still use
the original sampler. No terrain geometry or collision changes.

```sh
node demos/infinite-frontier/frontier-lattice-height-test.mjs
node demos/infinite-frontier/capture-frontier-lattice-height.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Reedwater Cypress Backwater

The lagoon now has two cypress forms with buttressed roots, layer-cut
crowns, and hanging moss. Sites follow the native bed and shoreline,
including submerged roots, while keeping the Rookery boardwalk open.

```sh
node demos/infinite-frontier/reedwater-cypress-test.mjs
node demos/infinite-frontier/capture-reedwater-cypress.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cypress observation walk

A curved 120 m extension leaves the original Reedwater Rookery walk
and crosses the cypress backwater. Its 267 grounded board profiles and
shore ramp share one walking surface, with rails around the elevated
sections. Press E by the brass handle to raise the woven observation
blind. The open state and expedition survive a reload.

```sh
node demos/infinite-frontier/reedwater-canopy-route-test.mjs
node demos/infinite-frontier/capture-reedwater-canopy-route.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Live water reflections

Reedwater, the Brasswater basin, and Ochre Fold have a rate-limited
planar reflection of the actual nearby scene at walking height.
High graphics enables it; Fast continues to use the lightweight
weather-and-wave reflections. It is a visual layer and does not
change the water height or navigation.

```sh
node demos/infinite-frontier/capture-frontier-water-mirrors.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Glacial powder beds

Highfold and Whitecrown have wind-shaped snow that thins on exposed
faces and around the heated mineral pools. The powder is shaded in
world coordinates, without a second terrain surface or collision change.
Compare the same view with `powder=legacy`.

```sh
node demos/infinite-frontier/capture-frontier-glacial-powder.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cypress fronds

Both cypress models use editable procedural branch cards. Each carries
an alternating, alpha-cut frond mask rather than a solid sheet.
The leaf change is visual; trunk locations and collision are unchanged.

```sh
node demos/infinite-frontier/reedwater-cypress-leaf-atlas-test.mjs
node demos/infinite-frontier/capture-cypress-leaf-atlas.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Blue hour

Press T or choose the sky button to switch between daylight and blue
hour. Cold regions show layered auroral curtains over the rendered
landscape. The setting is kept locally and does not move the player
or change physics.

```sh
node demos/infinite-frontier/frontier-blue-hour-test.mjs
node demos/infinite-frontier/capture-frontier-blue-hour.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Far-field wild herds

Uncharted terrain cells can host small herds with four regional body
proportions and coat tints on a shared ungulate rig. Six animals graze,
turn away when approached, and choose dry, walkable steps. Keep at most
one group loaded around the player. The older Brasswater herd remains
separate.

```sh
node demos/infinite-frontier/frontier-migration-test.mjs
node demos/infinite-frontier/capture-frontier-migration.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Open water crossing

Walking into deep terrain water switches to surface swimming. The
surveyor stays just above the surface, leaves a wake, and walks out at
a graded bank. Footing on elevated paths and boarded boats is unchanged.
The native keyboard test swims 150 m across Ochre’s catchwater without
relocating the player, then walks up the far shore.

```sh
node demos/infinite-frontier/frontier-surface-swim-test.mjs
node demos/infinite-frontier/capture-ochre-surface-swim.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Unbroken mountain silhouettes

Snow drift varies with elevation, terrain exposure, wind and interrupted
patches of rock. The old repeated bands remain available to the matched
research capture only; terrain geometry and collision are unchanged.

```sh
node demos/infinite-frontier/capture-frontier-snowdrifts.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Animated third-person swimming

V keeps the surveyor visible while crossing open water. The rig
blends into a swimming stroke, treads upright if you stop, and blends
back to walking on the bank. It shares the first-person swim
integrator. The wake uses short, interrupted ripples.

```sh
node demos/infinite-frontier/frontier-swimmer-rig-test.mjs
node demos/infinite-frontier/capture-ochre-swimmer-rig.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Outland exchanges

Selected 6.144 km world cells seat a small market against native grade
instead of flattening a pad. Four regional palettes use the same
fabric, cedar and pottery builders. Cross a gate on foot and the
exchange name is entered in the local atlas. Unloaded markets dispose
their four mesh buffers and regenerate from the world seed.

```sh
node demos/infinite-frontier/frontier-field-market-test.mjs
node demos/infinite-frontier/capture-frontier-field-market.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cairn roads

A route search picks a dry, grade-limited approach to each exchange
that has a feasible seat. It does not edit terrain. The Russet
approach runs 322 m with 10 stacked cairns; the native keyboard and
mouse test follows its final stretch and walks 107 m into the court.

```sh
node demos/infinite-frontier/frontier-market-road-test.mjs
node demos/infinite-frontier/capture-frontier-market-road.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Russet escarpment

A roughly 1.5 by 1.2 km terrain envelope behind Russet Exchange
introduces five weathered sandstone masses with irregular horizontal
beds and exposed runoff gullies. Up to ~303 m of native terrain
relief rises beyond the town. The exchange foundation and Cairn Road
are outside the edited envelope. Lookout and cliff-foot entries
verify the geometry at native terrain heights.

```sh
node demos/infinite-frontier/russet-escarpment-test.mjs
node demos/infinite-frontier/capture-russet-escarpment.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Far-country shadow centering

The shadow camera follows a snapped position near the player in the
outer world. It no longer stays over the original crossing when
walking tens of kilometres away. Russet’s own side lighting uses a
separate daylight palette. The exact camera comparison isolates the
shadow change before showing the local daylight grade.

```sh
node demos/infinite-frontier/frontier-shadow-centering-test.mjs
node demos/infinite-frontier/capture-frontier-outer-shadow.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Pack trains

A walking guide and three skinned cargo oryx follow the grade-limited
road into the exchange, with cloth, crates and jars attached to
moving spine bones. A player can step off the centerline to give them
room. Each exchange derives its own route and local ground contact.

```sh
node demos/infinite-frontier/frontier-pack-train-test.mjs
node demos/infinite-frontier/capture-frontier-pack-train.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Dry-country vegetation around exchanges

Seasonal clumps of blade plants and river stones root on the drawn
ground, outside the road and market walking lanes. The Russet site
has 390 placements in four instanced batches. The paired native
review compares the same gate and road views with scrub on and off.

```sh
node demos/infinite-frontier/frontier-exchange-botany-test.mjs
node demos/infinite-frontier/capture-frontier-exchange-botany.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Russet bluff trail

A contour route searches native slopes above Russet Exchange: about
562 m of walkable trail with 70 m of vertical gain. A texture mask
and 15 cairns mark it without changing collision. The native keyboard
and mouse playtest reaches the lookout from the market end and adds
the lookout to the local atlas.

```sh
node demos/infinite-frontier/russet-cliff-path-test.mjs
node demos/infinite-frontier/capture-russet-cliff-path.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Fitted street stone

The exchange builder seats an irregular fitted masonry grid against
the ground rather than scattering thick identical stones. The Russet
lane has 389 individual pieces in the same draw batch as the old lane.
Two matched camera pairs verify the street change without moving the
camera or changing collision.

```sh
node demos/infinite-frontier/frontier-street-setts-test.mjs
node demos/infinite-frontier/capture-frontier-street-setts.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Regional roof construction

The four outland climate archetypes have separate canopy forms:
Skyrime's laminated arch, Russet's shade sail, Stillreed's braided reed
hip, and Cinder's split cap. Native views load all four with the same
bounded streaming budget. The walkable market plans are unchanged.

```sh
node demos/infinite-frontier/frontier-regional-exchange-roofs-test.mjs
node demos/infinite-frontier/capture-frontier-regional-exchange-roofs.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Stillreed floodplain

Downstream of Stillreed Exchange, the original terrace descends into
a low floodplain with a meandering channel, two braided side channels,
and higher shoals. That water is part of the regular physics surface.
Terrain and the existing road are preserved at the exchange itself.
Three native camera positions verify the shoreline and the dry terrace.

```sh
node demos/infinite-frontier/stillreed-floodplain-test.mjs
node demos/infinite-frontier/capture-stillreed-floodplain.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Russet survey court

The bluff has a shelter with a brass survey scope. Press E near the
scope to aim toward Russet Exchange and switch from 62° view to 27°.
Press E again, move away, or change transport to restore the normal
view. Zoom never changes the player's location or walking collision.

```sh
node demos/infinite-frontier/capture-russet-survey-court.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Stillreed causeway

A 368 m timber causeway spans the floodplain with 69 ground-seated
piers, amber marker lamps and three open reed shelters, using three
mesh batches. Enter and leave from the original dry ground. Elevated
deck support does not fill the channel or raise swimmers underneath.
The native keyboard and mouse test walked about 392 m from bank to
bank and sampled water below the player's feet.

```sh
node demos/infinite-frontier/stillreed-causeway-test.mjs
node demos/infinite-frontier/capture-stillreed-causeway.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Soundings and shallows

Stillreed water is shaded from a signed depth map sampled against
the same terrain used for movement. Shoals catch brown-green sediment,
shallow ripples and a waterline tint while the deeper channel stays
cool. Two matched native views isolate the water shader from terrain,
bridge, and camera changes.

```sh
node demos/infinite-frontier/stillreed-water-look-test.mjs
node demos/infinite-frontier/capture-stillreed-soundings.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Stillreed bank vegetation

The marsh grows rooted colonies of blades and cattail-like seed heads
where the native lakebed is shallow enough. A shared breeze deforms
the upper blades while their roots stay fixed. About 764 placements
use two instanced batches. Dry walking surfaces and the water level
are unchanged.

```sh
node demos/infinite-frontier/stillreed-vegetation-test.mjs
node demos/infinite-frontier/capture-stillreed-vegetation.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Light after rain

Stillreed fades into its own break in the clouds above the wetland:
warmer side light, cooler cloud shadow and local haze. Unlike a
filter applied to a screenshot, it changes the rendered sky and
lighting in the running scene. The bridge and shoreline remain intact.

```sh
node demos/infinite-frontier/capture-stillreed-light-break.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Waterfowl flights

Fourteen original procedural bird meshes circle two watercourses.
Body and wings share three instanced draw batches, with individually
banking flight and phase-shifted wingbeats. Native camera input tracks
the flock while the untouched player stays at the wetland observation
point.

```sh
node demos/infinite-frontier/stillreed-waterfowl-test.mjs
node demos/infinite-frontier/capture-stillreed-waterfowl.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Discovering exchanges

The atlas background worker proposes nearby seeded markets and
highlights them as unvisited triangles. A player can select the
rumor as a waypoint. Walk into the market and the new known landmark
replaces the rumor without duplicate pins. The world is not enumerated
before drawing it.

```sh
node demos/infinite-frontier/frontier-atlas-exchange-rumors-test.mjs
node demos/infinite-frontier/capture-frontier-atlas-exchanges.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Floodwatch tower

At the eastern landing, an open cedar tower rises above a separate
tidal cut. An approach ramp leads to its raised watch deck and curved
laminated roof. The native input test walks 52.5 m from the original
bank, gains 9 m, and looks back across the causeway. The channel remains
under the deck.

```sh
node demos/infinite-frontier/stillreed-signal-tower-test.mjs
node demos/infinite-frontier/capture-stillreed-signal-tower.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Stillreed waterline reflections

On High, the Stillreed waterline can reflect actual terrain and
structure. The 448×252 reflection pass is bounded by the camera's
location and height and is disabled by Fast mode. Matched native
views isolate the change; terrain and player collision do not change.

```sh
node demos/infinite-frontier/capture-stillreed-waterline-mirror.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Wetland foliage drawing budget

Fast changes reed geometry detail, not the number or locations of
plants. In the native Stillreed test it uses 141,232 reed triangles
instead of 451,528 with the same 764 clumps in two batches. Switching
back restores the original geometry without player movement. Those
numbers describe geometry, not measured frame rates.

```sh
node demos/infinite-frontier/stillreed-vegetation-budget-test.mjs
node demos/infinite-frontier/capture-stillreed-vegetation-budget.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cinder fault country

A second far-country landform, distinct from the Stillreed delta and
the Russet escarpment. Cinder's native ground forms a bowl with dark
stepped rims and lower channels, about 20–232 m of measured terrain
heights in the surveyed rectangle. The original market and approach
route are outside the edited envelope. Three native vantage points
show the market, rim, and inner fault.

```sh
node demos/infinite-frontier/cinder-basin-test.mjs
node demos/infinite-frontier/capture-cinder-basin.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cinder’s basalt groups

The fault basin carries 78 native-ground basalt columns, split between
selected ledges rather than scattered over the road. The tallest rises
over 26 m from its own foundation. They use one baked mesh, with
collision limited to the column feet. Two matched native viewpoints
show the change.

```sh
node demos/infinite-frontier/cinder-basin-prisms-test.mjs
node demos/infinite-frontier/capture-cinder-basin-prisms.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cinder rim traverse

A grade-aware route leaves the market, runs along the basalt fault
rim and descends into the gallery. The 740 m trail is marked without
changing terrain or the columns. The controls-only native walk
covered 746 m over 20 turns and 54 m of actual elevation span, then
saved the gallery as an atlas destination.

```sh
node demos/infinite-frontier/cinder-basin-traverse-test.mjs
node demos/infinite-frontier/capture-cinder-rim-traverse.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cinder vapour

Ten ground-seated sources carry eighty layers of slowly drifting
vapour. The plumes are an atmospheric effect, not part of player
collision. Matching native views show the gallery with and without
the effect at the same camera location.

```sh
node demos/infinite-frontier/cinder-basin-vapour-test.mjs
node demos/infinite-frontier/capture-cinder-vapour.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Basalt arch on the Cinder trail

A 19.5 m clear arch spans the existing descent. The arch's feet are
seated independently on native terrain with smaller broken tors around
them. The controls-only test walks under the opening from two trail
bends, with no terrain replacement or scripted movement.

```sh
node demos/infinite-frontier/cinder-fault-arch-test.mjs
node demos/infinite-frontier/capture-cinder-fault-arch.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Ashlight over the fault

The Cinder Fault area has a local sky and distinct grazing warm light
against cool ash and basalt. The test compares the same native player
poses both at the arch approach and below the rim, with the previous
regional light as a control.

```sh
node demos/infinite-frontier/capture-cinder-ashlight.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Aerial detail at Stillreed

Above the existing aerial threshold, low-detail vegetation keeps the
wetland readable at distance. The native survey sail flight reduced
drawn reed triangles from 451,528 to 59,200 while keeping 121 live
terrain chunks. Descending restored the original scene geometry.
This measures geometry drawn, not frame rate.

```sh
node demos/infinite-frontier/stillreed-aerial-foliage-budget-test.mjs
node demos/infinite-frontier/capture-stillreed-aerial-budget.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Skyrime glacial trough

An alpine valley descends from Skyrime Exchange into a pale ice tongue. Moraine walls and shelves break up the terrain, with the market and road outside the changed ground. Three native views show the dry market, moraine and ice tongue.

```sh
node demos/infinite-frontier/capture-skyrime-glacial-trough.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Skyrime seracs

Fractured blue ice fins sit on actual shelf terrain. Frost and glancing light change the rock's appearance along the ice tongue. The formations are shown in a pair of identical native camera positions.

```sh
node demos/infinite-frontier/capture-skyrime-seracs.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Skyrime moraine traverse

A grade-limited route leaves Skyrime Exchange for the moraine shelf. Its pale trail and tall poles mark the path through the seracs without cutting or filling the terrain. Actual keyboard and pointer travel reaches the shelf and adds its atlas pin.

```sh
node demos/infinite-frontier/capture-skyrime-moraine-traverse.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Skyrime wind flurries

Light snow follows the wind across the camera neighbourhood in the Skyrime region. Flurries are an atmospheric draw and do not alter navigation.

```sh
node demos/infinite-frontier/capture-skyrime-wind-flurries.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Morainelight Refuge

A frost-roofed larch refuge sits beside the moraine trail. The front ramp and deck are physical, and the native test enters the amber-lit refuge entirely on foot.

```sh
node demos/infinite-frontier/capture-skyrime-refuge.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Far-country expeditions

The three new journeys cover the Stillreed crossing and tower, descent into Cinder Fault, and the search for Skyrime's refuge. Each supports persistent progress. The Stillreed bridge checks continuous on-foot travel from the west instead of accepting arrival at the east end.

```sh
node demos/infinite-frontier/capture-frontier-far-expeditions.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Stillreed lantern relay

Use E from the floodwatch deck to light the causeway. The warm light travels back across the wetlands, while the elevated glass signal stays lit until switched off. The decision survives a reload and completes the last expedition goal.

```sh
node demos/infinite-frontier/capture-stillreed-lamp-relay.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Snowline fir groves

Native-ground firs mark the higher banks above the glacier. The path is kept clear and flight uses the simpler branch geometry without altering the positions. Native matched images show the terrain before and after planting.

```sh
node demos/infinite-frontier/capture-skyrime-snowline-firs.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## From market to marsh

A dry, grade-limited path descends from Stillreed Exchange to the west causeway landing. The ochre-and-cedar stakes mark the bends across the original slope. Terrain, floodwater and the causeway are unaltered.

```sh
node demos/infinite-frontier/capture-stillreed-bank-route.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Paving that meets earth

The outer courses and ends of exchange paving now submerge unevenly into the surrounding terrain, without removing any native support or changing player collision.

```sh
node demos/infinite-frontier/capture-frontier-street-sett-wear.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Shading on natural forms

Smoothing is constrained by the angle between joined rock surfaces. It softens triangulation artifacts across the Cinder arch, basalt columns, and Skyrime ice fins while leaving the actual fractures, vertices, and collision positions intact.

```sh
node demos/infinite-frontier/capture-frontier-rock-normals.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cinder kiln quarter

Two open vaulted arcades and four clay kilns extend the Cinder settlement behind the original market. Timber supports and ledges match the native ground; the route through the central aisle remains walkable.

```sh
node demos/infinite-frontier/capture-cinder-kiln-quarter.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Ivory Gorge

A dry winding passage in the distant western dune belt, with ledged walls, mineral bands and sand drift on the floor. The 3.5 km surveyed bed is continuous and over 142 m below the shoulders in the tested cross sections. The terrain is the native streamed world, not backdrop scenery.

```sh
node demos/infinite-frontier/capture-ivory-gorge.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Ivory Gorge rim route

Indigo pennants on anchored stone posts mark a natural bypass to the high rim. The path follows existing terrain with no new paving, ramps, collision overrides or teleport segments. The expedition records the climb only after the ordered gates are reached on foot.

```sh
node demos/infinite-frontier/capture-ivory-rim-path.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The Sun Rooms

Banded dolomite arches embrace an open bronze instrument on the high rim. Each pier stands on the existing ridge. The west approach still connects directly from the indigo route and remains clear into the court.

```sh
node demos/infinite-frontier/capture-ivory-sun-rooms.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Crosswind cruise

Track an expedition or set a waypoint in the Atlas, raise the survey sail, then press B or choose Cruise to Atlas waypoint. The sail flies continuously across live streamed terrain, slows near the pin and stays in the air. Steering manually cancels cruise. This does not land, teleport, or complete foot challenges.

```sh
node demos/infinite-frontier/capture-frontier-crosswind-cruise.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Ivory Gorge tributaries

Two asymmetric gullies break the long, regular walls. The measured cuts are 46 m and 58 m below their flanks. Strata split through mottled rock and shaded clefts; the exact dry centerline and high rim trail are unchanged.

```sh
node demos/infinite-frontier/capture-ivory-gorge-tributaries.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Saltglass Archipelago

Twelve overlapping tidal banks form a playable littoral far to the southeast. Depth and shoal color come from the same seeded terrain, built off the render thread. The central 10.89 km² survey contains dry dunes, sandy collars and tidal channels; the other regions retain their terrain.

```sh
node demos/infinite-frontier/capture-saltglass-archipelago.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Saltglass tide trade pier

A 114 m timber route runs off the western island into the channel. The tide shelter, rail lines and braces are grounded to the original shoals. The center stays clear for walking; the pier does not provide a boat yet.

```sh
node demos/infinite-frontier/capture-saltglass-trade-pier.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Saltglass courier skiff

Board from the west trade pier with F, steer and throttle across the live shallows, then moor at East Spit and continue on foot. The skiff waits at its last berth. This uses the ordinary hull, depth and throttle model, not transport between loading points.

```sh
node demos/infinite-frontier/capture-saltglass-skiff-crossing.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Ivory Gorge stone light

Directional daylight grazes the exposed strata against a cooler sky and shadow fill. The regional shadow offset reduces ground self-shadow risk on the low-angle rock faces. Compare the unchanged camera with `ivoryLight=legacy`; this edit does not alter geometry or collision.

```sh
node demos/infinite-frontier/capture-ivory-gorge-stone-light.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Through the Saltglass Tides

The expedition journal tracks west-pier boarding, consecutive native travel across the channel, and landfall on foot. The pin progresses to the next objective in the same session. Starting a skiff on East Spit or moving instantly across the channel cannot complete the voyage.

```sh
node demos/infinite-frontier/capture-saltglass-transit-ledger.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Saltglass mangrove belts

Eighteen shoreline clusters contain 860 grounded red mangroves and 4,300 modelled roots. Detailed root fans and crowns stream in near the player; aerial survey retains silhouettes in the world. Ferry and trade-pier approaches are left clear.

```sh
node demos/infinite-frontier/capture-saltglass-mangrove-belt.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Saltglass water light

Wind ripples and uneven eelgrass patches replace the regular dotted pattern. Shore wash follows actual water depth, with directional reflection and camera-facing glint fading at grazing angles. This is a visual change only; bathymetry and boat physics remain exact.

```sh
node demos/infinite-frontier/capture-saltglass-water-light.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Broken dolomite shelves

Low wedges of pale rock follow the foot of the chalk walls. This replaces the generic red desert pillars inside the gorge, while leaving a seventy-metre center walking corridor and the tributary entrances open. Regional formations elsewhere are preserved.

```sh
node demos/infinite-frontier/capture-ivory-talus.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## East Spit beacon

A 28.78 m masonry tower marks the landing above the east ramp. Its bronze lantern rotates and lights the shoreline at blue hour. The skiff and walking routes remain open.

```sh
node demos/infinite-frontier/capture-saltglass-east-beacon.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Saltglass skiff wake

The skiff draws a tapered moving wake when under way. The two foam arms use the true boat bearing and blend into the depth-aware water. The wake dies as the skiff slows and is absent when docked.

```sh
node demos/infinite-frontier/capture-saltglass-skiff-wake.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## East Spit dune palms

Five groups of bent fan palms define the coast near the beacon. Each trunk is rooted in native ground and every path from the skiff landing remains open.

```sh
node demos/infinite-frontier/capture-saltglass-dune-palms.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Saltglass windward daylight

A cooler maritime sky and warmer shoreline sun replace the inland weather preset. The sea highlights follow the real sun direction; blue hour, terrain and skiff physics remain unchanged.

```sh
node demos/infinite-frontier/capture-saltglass-maritime-light.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## East Spit anchorage

A 32 m clinker-hulled cutter with two curved stitched lateen sails rocks at its mooring. The vessel occupies a genuine deep patch and stays clear of the normal courier crossing.

```sh
node demos/infinite-frontier/capture-saltglass-anchorage-cutter.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## East Spit wind houses

Four market arcades run along the rise behind the landing, with glazed ceramic bins and curved seamed roofs. The bays face the approach and the established ramp-to-shore route stays open.

```sh
node demos/infinite-frontier/capture-saltglass-east-arcades.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Fernreach fall line

This far-western watershed has an ascendant sequence of two shale ledges, a 3.96 km surveyed bed and green native banks. The lower dry channel is walkable. The boundary blends back into the seeded terrain; the other regions retain their tested ground.

```sh
node demos/infinite-frontier/capture-fernreach-watershed.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Fernreach silver-run

A four-kilometre physical water surface follows the two escarpment drops and the shallow channel. Native central water depths are about 0.26–0.57 m in the survey. Flow follows the long axis and grows to foam on the falls; the previous dry banks remain accessible.

```sh
node demos/infinite-frontier/capture-fernreach-whitewater.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Fernreach cedar banks

Twenty-four families of tiered cedar geometry follow the native benches around the whitewater. Detail changes by viewer distance and sail altitude; the creek and its dry-side foot corridor remain unobstructed.

```sh
node demos/infinite-frontier/capture-fernreach-cedar-banks.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Fernreach lower crossing

A 76 m bridge joins the banks below the lower drop. The cedar rail line follows the real deck and the stone feet seat to the native channel. The original bank path and waterfalls remain open.

```sh
node demos/infinite-frontier/capture-fernreach-stonebridge.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Saltglass palm bark

The shore palms keep their native anchors, collision and fronds. The trunks use rounded surfaces and narrow growth rings instead of harsh segmented faces.

```sh
node demos/infinite-frontier/capture-saltglass-palm-bark.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Wind house envelope

The rear wall now has a continuous plaster bed with real recessed shutter openings. Ceramic storage is grouped by bay and has curved, open rims. The ramp and original crossing stay clear.

```sh
node demos/infinite-frontier/capture-saltglass-east-arcades.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Bedded shale

Low interlocking slate beds follow the watershed shoulders. The central creek approach and bridge stay clear, and the generic ochre columns remain outside this region.

```sh
node demos/infinite-frontier/capture-fernreach-shale.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Fernreach fault terraces

Three discontinuously weathered shelves shape both sides of the valley. The original creek, lower bridge and main walking corridor are below the band affected by the added relief.

```sh
node demos/infinite-frontier/capture-fernreach-watershed.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Where the Green River Falls

Track Fernreach from the Atlas to chart the lower bridge, about 203 km from the original valley. Walking along the whole deck clears the expedition; flying or starting beyond the bridge does not.

```sh
node demos/infinite-frontier/capture-fernreach-expedition.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cedar Boughs

Trees use separate drooping leaf fans instead of stacked cones. There are still coarse foliage groups at sail distance and real trunks at walking distance.

```sh
node demos/infinite-frontier/capture-fernreach-boughs.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Spray Pools

Local mist sheets intersect at the foot of each waterfall. The mist rides the water animation clock and leaves the native riverbank crossing clear.

```sh
node demos/infinite-frontier/capture-fernreach-spray.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Bridge Vaults

Solid masonry spandrels now join the bridge deck to the arch rings and native banks. The original feet, stone paving, oak rails and player crossing stay seated at the same points.

```sh
node demos/infinite-frontier/capture-fernreach-bridge-spandrels.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Sedge banks

Wind-bent fresh-water sedge follows the whole creek. The bank vegetation is seated against the native waterline, and the stone crossing and open foot corridor remain clear.

```sh
node demos/infinite-frontier/capture-fernreach-sedge-lines.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The West Climb

The bridge’s west bank now links to the upper watershed with a graded 1.52 km rise. Loose shale and cedar turn clear of the footing. Thirty-three waystones mark the ascent above both waterfalls.

```sh
node demos/infinite-frontier/capture-fernreach-west-climb.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Fernreach sunlight after rain

A local cool sky and warm diagonal sunlight pull apart the valley slopes. Wet ground around the creek is separate from dry exposed shale, with scale-dependent surface breakup. Weather in the previous regions is unchanged.

```sh
node demos/infinite-frontier/capture-fernreach-sunbreak.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Glasscoil Caldera

Two intersecting basalt rims and low lake basins fold into the far eastern world more than 308 km from the original valley, in geometric distance. The larger rim reaches over 480 m above world datum. Native water and ground share the same world heightfield.

```sh
node demos/infinite-frontier/capture-glasscoil-rim.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Glasscoil lake shelf

Lakes use native water level and real bathymetry streamed into their mineral and shallow-water shading. The south shelf is an actual gradual shore, with no move-mode teleport or fixed encounter script.

```sh
node demos/infinite-frontier/capture-glasscoil-lakes.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The Two Glasscoil Lakes

The Atlas charts the western rim and then the south shelf. Walk on the high rim first, swim from real footing, then return to land. The game does not count a flown or fast-travelled pass as completed.

```sh
node demos/infinite-frontier/capture-glasscoil-expedition.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Organ Cliffs

Jointed basalt columns root into both crater lakes and break their long shoreline silhouettes. The existing rim route and the gradual south swimming shelf remain clear.

```sh
node demos/infinite-frontier/capture-glasscoil-cliffs.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Continental Atlas

The 720 km view shows the same seeded geography as the local survey. Ivory Gorge, Stillreed, Saltglass, Fernreach and Glasscoil are all charted and selectable without moving the player. Zoom farther out or return to footsteps at any time.

```sh
node demos/infinite-frontier/capture-frontier-continental-map.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Stable Far Terrain

Ground noise still uses absolute world coordinates, but geometric derivatives use camera-relative coordinates before large offsets are added. This preserves terrain relief without high-contrast quantization at far locations.

```sh
node demos/infinite-frontier/capture-frontier-rebased-normals.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Continental relief

The Atlas averages real elevation and wet-area fraction at continent scales. A north arrow and 100 km scale make the chart readable without inventing new terrain or altering the close-range survey.

```sh
node demos/infinite-frontier/capture-frontier-continental-map.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Joined Caldera Horizon

The caldera uses a denser same-field horizon with naturally submerged terrain and one continuous water plane. The active walking and shoreline chunks are unchanged.

```sh
node demos/infinite-frontier/capture-glasscoil-joined-horizon.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Eastern Volcanic Arc

Three peaks share a broad oblique ridge and split into a long drainage belt. The 64 km arc sits east of Glasscoil, without altering the original calderas or previously charted westward travel.

```sh
node demos/infinite-frontier/capture-glasscoil-arc-ridge.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Clear caldera air

Local clear sky, cool haze and warm diagonal sunlight reveal the valley relief that was obscured in the wider aerial view. The effect fades back to the common atmosphere beyond the crater.

```sh
node demos/infinite-frontier/capture-glasscoil-clear-basin.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Caldera terrain stitch

The middle terrain bands interpolate the exact far-chunk boundary instead of rounding to the nearest height, closing the thin light leaks seen in oblique flight.

```sh
node demos/infinite-frontier/capture-glasscoil-exact-edge.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The Cinderway

A continuous 2.77 km footpath climbs 164 m to the upper saddle. Filled terraces and an actual ground integration keep it walkable; Nearly fifty small basalt waystones mark the grades.

```sh
node demos/infinite-frontier/capture-arc-cinderway.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Wind Gate Saddle

Three differently proportioned arch vaults frame the path into the high saddle. Dressed basalt settles into the native ground and the louvres hang clear above the actual walking aisle.

```sh
node demos/infinite-frontier/capture-arc-windgate.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The Three Wind Gates

Track the saddle from the Atlas. The three arches count only when crossed continuously from their western entrance on foot.

```sh
node demos/infinite-frontier/capture-arc-windgate-expedition.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Ashwind Station

Six shaded canvas bays, dressed stone cisterns and low counters mark the start of the Cinderway. The existing footpath runs through the clear central aisle.

```sh
node demos/infinite-frontier/capture-arc-ashwind.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Ashwind colour and sky

Layered iron oxides, weathered scree and cool distant air give the Cinderway and the Eastern Arc a palette separate from the caldera and earlier regions.

```sh
node demos/infinite-frontier/capture-arc-basalt-livery.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Windward shrubs and masonry

Rough heather and broom root into the saddle shoulders and stream in small batches. Continuous mortar seats and dressed collars tie the basalt voussoirs into their piers. The through aisle stays clear. Four rooted shoulders rise about 70 m around the saddle, framing the pass without changing the actual central trail grade.

```sh
node demos/infinite-frontier/capture-arc-saddle-shrubland.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## First Arc Survey Sill

A native-seated survey circle and bronze instruments look over the first volcanic spine. A clear central walk crosses the slate court and stays outside the instrument base.

```sh
node demos/infinite-frontier/capture-arc-survey-sill.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## First Arc Airway

The Atlas can mark the Survey Sill from Ashwind. The player can raise the sail, follow the course across the ridge, and then descend and dismount on real terrain.

```sh
node demos/infinite-frontier/capture-arc-sill-airway.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Ashwind windcloth

Canopies move across the same timebase as the rest of the world. Fixed corners stay secured, and five independent cloth signals mark the road into the station.

```sh
node demos/infinite-frontier/capture-arc-ashwind-cloth.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Survey calibration

Approach the instrument from the slate court and press E. The three actual rings turn into alignment; a signal beam appears and the Atlas journal records the completed sightline.

```sh
node demos/infinite-frontier/capture-arc-sill-calibration.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Oxidized outcrops

The Eastern Arc uses weathered lava plates rather than the generic chalk and ochre spires. The generation remains tile-local and stays away from roads, the station, and the high survey court.

```sh
node demos/infinite-frontier/capture-arc-basalt-outcrops.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Walkable routes on the Atlas

Local survey zoom traces both graded routes from their real control points. Marking Ashwind or the Wind Gates changes the bearing, not the player position.

```sh
node demos/infinite-frontier/capture-arc-graded-route-map.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Marking the Glasscoil shelf

Copper-edged shore marks frame the clear landing and swimming lane. Native release review verifies 16 real shore markers and a player-controlled walk on the landing shelf. The longer continuous rim-to-sail-to-swim script is supplied separately as an extended review, not implied by this local receipt.

```sh
node demos/infinite-frontier/capture-native-local-w868.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## A living survey ridge

Eight wind-combed foothill plant communities break out of the basalt around the Survey Sill. Seeded plants keep their position, bow in phase across the ridge, and leave both the walking cut and the survey instrument clear.

The release review renders the wind-combed plant fields around the ridge and traverses its open cut by keyboard.

```sh
node demos/infinite-frontier/capture-native-local-w869.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The amber banks

Rushes follow the surveyed waterline across both crater lakes, bow in a shared wind field, and leave gaps between habitats and along the marked south shelf. Reed batches fade out of the draw set where players cannot see local detail.

The release review checks visible amber reedbanks across both lakes and real keyboard walking on the south shore. A longer swimming test is separate.

```sh
node demos/infinite-frontier/capture-native-local-w870.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Hearing the Frontier

Game Sound is off until selected. A stereo wind and water bed follows elevation, shelter, heading and travel. Footsteps depend on actual grounded movement, and swimming has its own splash cadence. All sound is synthesized locally; nothing is downloaded.

The release review explicitly enables sound using the game control and verifies triggered footsteps on real keyboard-controlled movement.

```sh
node demos/infinite-frontier/capture-native-local-w871.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Weathered survey stone

The windcut gates, survey terrace and shoreline marks share a spatially coherent finish rather than uniform vertex colors. Vertical rust and salt stains, patina, microrelief and distance-faded roughness stay fixed during streaming and origin changes.

The native release review renders the PBR finish and checks there are no WebGL errors while walking across the ridge.

```sh
node demos/infinite-frontier/capture-native-local-w872.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Crown Cirque

East of the First Arc survey ridge, the next volcano is a broken amphitheatre rather than another dome. The Atlas and walking surface share the same sculpted rim, deep floor and breached shoulder. It remains within the sail envelope from the western survey ridge.

Native verification covers walking into the cirque shoulder with the new terrain and region active. A separate deterministic simulator checks the sail envelope east from the First Arc.

```sh
node demos/infinite-frontier/capture-native-local-w873.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Mineral walls

Pale welded ash, black glass and red iron run through the same tilted world-space section on the cirque walls. The pattern softens into the surrounding Arc and does not restart at tile borders.

Native release review boots the mineral shader and walks its rim without WebGL or JavaScript errors.

```sh
node demos/infinite-frontier/capture-native-local-w874.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Crown Rim · Overlook

A 1.4 km survey footpath ties the broken shoulder to the open overlook. Quarried setts and small waymarks hug the actual terrain, and the Atlas locates the far end.

```sh
node demos/infinite-frontier/capture-crown-rim-trail.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Fault organs

Ten groups of tapered, jointed columns trace the broken edge of an older lava flow. Individual footprints block movement, and the mapped footpath stays clear.

```sh
node demos/infinite-frontier/capture-native-local-w876.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Shore profile and light

The amber reed banks use long, curved leaf blades and slender seed heads. Slow water bands vary the lake reflections without washing the near shore flat.

```sh
node demos/infinite-frontier/capture-native-local-w877.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Weathered lava organs

The fault exposures use shared elevations for subtle iron seams, accumulated ash at their feet, and a lighter upper crust. Pigment interpolates across each facet rather than outlining every ring.

```sh
node demos/infinite-frontier/capture-native-local-w878.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Crown North Lip

The Atlas now marks a high foothold on the north side of the broken volcano. This separate viewpoint looks down into the full collapse, without moving or resizing the terrain.

```sh
node demos/infinite-frontier/capture-native-local-w879.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Worn Crown trail

The mapped survey trail retains its real grade, but its four lanes use chipped and staggered blocks, changing margins, dirt cuts, and weathered stone rather than a regular square grid.

```sh
node demos/infinite-frontier/capture-native-local-w880.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Crown trail fescue

Wind-combed fescue softens the shoulders while its plants stay off the paving. The same update now advances the Glasscoil shore wind and culls the distant reed banks.

```sh
node demos/infinite-frontier/capture-native-local-w881.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Continuous distant lighting

The same far-field terrain geometry now lights with shared, smoothly interpolated vertex normals. The Eastern Arc keeps its basalt palette into the distance, instead of switching to grey triangulated facets. Review uses normal player sail controls from the Crown North Lip.

```sh
node demos/infinite-frontier/capture-crown-smooth-horizon.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## One session from rim to water and back

Native keyboard verification on the Glasscoil build at 2017236c3690e5fcb6ef6404513b893b52c594f9 walked the rim, flew 1,812.87 m, landed on the real shelf, swam the lake shallows, and returned to walking. All modes ran in the same loaded world with no JavaScript or WebGL errors. The runnable review records each phase and the expedition completion.

```sh
node demos/infinite-frontier/capture-glasscoil-complete-session.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Readable surface swimming

The first-person camera rises relative to the water plane when swimming, not relative to the submerged collision capsule. The native review walks into the lake, verifies the real eye clearance, switches to third person, and keeps swimming.

```sh
node demos/infinite-frontier/capture-glasscoil-swim-eye.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Expedition from First Arc to Crown

The native player test on the Crown build at fde256d4273b332a31f62cdcc284d2fae603c3aa travelled 14,486.52 m from First Arc, crossed 71 terrain centres, descended and stowed the sail on the Crown's walking surface without changing pages.

```sh
node demos/infinite-frontier/capture-arc-to-crown-native-flight.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Crown’s distant slopes

The enhanced distant bands wrap around the Crown as well as the two Glasscoil lakes. They join the real streamed triangle edges and preserve the local terrain material across the first several kilometres of the visible crater.

```sh
node demos/infinite-frontier/capture-crown-detail-airview.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Across the Eastern Arc

Players can track the crossing in Expeditions. The journal carries the survey-ring calibration over to a real Crown waypoint and only records arrival after walking on the Crown shoulder. The native grounding review seeds the independently verified calibration, then uses actual Crown foot controls and checks the persisted result.

```sh
node demos/infinite-frontier/capture-crown-arc-expedition.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Full Eastern Arc expedition review

This unseeded native review tracks the voyage in the game journal, walks to the First Arc rings, aligns them, follows the selected bearing in the real sail, lands on the Crown shoulder and records the player's grounded arrival without a reload.

```sh
node demos/infinite-frontier/capture-crown-complete-expedition.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Steam fault

A charted fault line in the Crown basin produces wind-bent columns of steam. The field stays visible from the rim, and the player can walk the actual floor beside it.

```sh
node demos/infinite-frontier/capture-native-local-w890.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Fumarole flats

Uneven sulphur and slate collars trace the ground around the active steam vents. A closer walk starts on the safe side of the basin to make the field apparent at eye level.

```sh
node demos/infinite-frontier/capture-native-local-w891.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cloudroot Vale

The map now leads east of the Crown into a long sheltered valley. Its open floor, winding benches and higher ridge slopes are one continuous terrain field, shared by walking, rendering and the Atlas.

```sh
node demos/infinite-frontier/capture-native-local-w892.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cloudroot canopy

Bent trunks and layered crowns follow the basin shelters. Trees grow from the real terrain, have solid trunks, and leave the walking shelf clear. Visible batches follow the player instead of loading the entire forest at full detail.

```sh
node demos/infinite-frontier/capture-native-local-w893.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Damp Cloudroot benches

Moss and damp leaf litter gather in the sheltered parts of the vale while the steeper cuts show stone. The palette follows the same drainage coordinates as the terrain and leaves a readable line for the path.

```sh
node demos/infinite-frontier/capture-native-local-w894.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Stonebrook

A shallow watercourse descends through Cloudroot. Its banks come from the same ground field used by walking and the Atlas, and the flowing surface is divided into sections that follow the player.

```sh
node demos/infinite-frontier/capture-native-local-w895.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## A bridge across Stonebrook

The central crossing has two barrel arches and stone-sett ramps. The player actually walks on the raised deck rather than on the water or the valley floor below it.

```sh
node demos/infinite-frontier/capture-native-local-w896.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cloudbreak over Cloudroot

The woodland has a cooler cloud layer, soft green valley fog and warm low sun entering the east-facing cuts. The light and atmosphere taper into the surrounding open Arc rather than changing at chunk borders.

```sh
node demos/infinite-frontier/capture-native-local-w898.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cloudroot Valley: banks and upper falls

Stonebrook now has rooted fern banks, irregular leaf silhouettes, folded schist, a working mill mechanism, and a marked approach from the double-arch bridge. The farther headwater shelves are part of the actual stream and terrain; steep rows carry animated whitewater. The native falls review enters on the real terrain, moves with player input and records the loaded stream. The headwater route and other scenes include separate review scripts; this checkpoint is not a claim that the complete valley was walked in one session.

```sh
node demos/infinite-frontier/capture-cloudroot-folded-falls.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Incremental terrain swaps

Stable sail travel queues near-first terrain changes instead of replacing an entire window in one render. The draw window keeps 121 live cells while old edge cells are replaced, with up to three rebuilds per frame. Existing walking and mode-change loading remain synchronous. This is a bounded-work change, not a benchmark of FPS.

```sh
node demos/infinite-frontier/capture-frontier-stream-swaps.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Stonebrook meadow beds

Dense, wind-reactive low vegetation animates the stream corridor. Seeds keep the bridge, mill and footpath clear, and the render only shows nearby terrain bands or hides the blades from a high sail.

```sh
node demos/infinite-frontier/capture-cloudroot-sedge.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The road to Folded Falls

A roughly 3.3 km terrain-backed path leads from the mill control to the lower falls viewpoint. Waystones and close-range ground meshes follow the physical bends. The review checks real walking at the mill-side entrance, not a claim that it traversed the whole road.

```sh
node demos/infinite-frontier/capture-cloudroot-falls-road.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The riverbed material

The wading banks darken along the actual Stonebrook curve, while narrow gravel beds, mossy slopes and drier uneven grass replace the uniform ground tint. Samples are anchored to the terrain and use derivative attenuation at distance.

```sh
node demos/infinite-frontier/capture-cloudroot-ground-look.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The Folded Falls rock cut

Both waterfall lips meet the valley through asymmetric schist walls. Stream foam breaks up along the cut, and local spray billows rise from the fall toes. The spray is culled away from the walkable approach.

```sh
node demos/infinite-frontier/capture-cloudroot-fallstone.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Kestrel Gates

Beyond Cloudroot lies a continuous slate cleft with three physical gates, extending the eastern map. Angular bands rise over 400 m above the local floor at the taller bends. Atlas and player collision use the same terrain as the visible cliffs. The entry review verifies movement in the western reach; the geometric test checks a roughly 6.56 km connected floor, not a completed foot traversal.

```sh
node demos/infinite-frontier/capture-kestrel-gates.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Sailing east from Cloudroot

Kestrel’s physical cut now has irregular cliff setbacks and an Atlas marker for the West Rim. The native travel review picks Kestrel Gates in the in-game Atlas, sails east through streamed terrain, descends onto the actual canyon floor, then resumes walking in one browser session. The rim has a separate comparison script; the native flight checkpoint is verified independently of that still-frame review.

```sh
node demos/infinite-frontier/capture-cloudroot-to-kestrel.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Kestrel runnel

Silver, shallow water follows the actual local grade beside gravel fans. Eleven or more small bands have independent culling, with no separate high swimming plane. The browser review walks the western reach and checks that nearby stream bands are live.

```sh
node demos/infinite-frontier/capture-kestrel-runnel.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Juniper on the gravel banks

Rooted trees lean with the exposed corridor. Their forked boughs carry close-range needle geometry; distant bands drop the more detailed needles to bound rendering costs. Water and the playable floor remain clear.

```sh
node demos/infinite-frontier/capture-kestrel-juniper.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The Mile Arch

The road passes through a freestanding slate opening, with a tablet beyond the arch. Its legs and tablet block footing but the passage stays clear. Trace the register to add the expedition goal to the saved travel journal.

```sh
node demos/infinite-frontier/capture-kestrel-mile-arch.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Kestrel from the sail

The distance rings follow the same Kestrel height field and slate palette. A close high-detail ring samples the actual outer walking triangles. A native launch checks that the detail band is active while the live 121-cell window stays resident.

```sh
node demos/infinite-frontier/capture-kestrel-horizon.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Kestrel’s low scree

A rooted side-band of irregular slate splinters follows the actual banks. Rock sizes and colour vary from the shallow gravel shelf to the higher escarpment. The wet channel and Mile Arch approach are kept open.

```sh
node demos/infinite-frontier/capture-kestrel-talus.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The East Gate road

A ground-level road leaves the Mile Arch register and follows the opposite stream bank to an Atlas-marked eastern pass. Its thirty rooted stakes and worn track use the actual height field; rocks and juniper trunks stay back from the road. The native entry review verifies the first walking section, not a full end-to-end hike.

```sh
node demos/infinite-frontier/capture-kestrel-east-road.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Kestrel dawn

Across the slate cut, warm low sunlight sits against a cool fill and longer-distance mist. The light fades into the continental atmosphere near the open ends. The real East Gate road entry is reviewed with this sky active and ordinary walking controls.

```sh
node demos/infinite-frontier/capture-kestrel-dawn.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Opal Terraces

Beyond Kestrel, seven actual travertine basins rise across a 6.38 km chain. Each lake has its own altitude and clear limestone rim. The real western dry-bank approach is walkable; this version does not add swimming in the elevated lakes.

```sh
node demos/infinite-frontier/capture-opal-terraces.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Travertine divides

Each pool keeps a different height and a distinct chalk lip. The terrain, material and water surface use the same analytic watershed shape. A deterministic test samples over 800 shoreline positions and checks that separate lakes do not overlap.

```sh
node demos/infinite-frontier/capture-opal-watershed.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Mile Arch to East Gate on foot

The travel review steers with the canvas and sprints with the ordinary movement keys. It follows the actual road to the East Gate marker without modifying player position or loading another scene and saves the last section as gameplay.

```sh
node demos/infinite-frontier/capture-kestrel-road-end-to-end.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Swimming on the high terraces

The seven authored pool levels feed the normal game’s swimming and camera logic rather than its sea-level plane. Local waves react to a passing swimmer, and the native review walks down the chalk shore, swims at 135 m elevation, then walks back onto dry land without reloading.

```sh
node demos/infinite-frontier/capture-opal-swim-and-shore.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Chalk at the water’s edge

The natural curves are lined with rooted, damp-to-dry calcite bands derived from the actual basin lips. Sinter is culled per lake, and the real dry-to-wet approach remains open.

```sh
node demos/infinite-frontier/capture-opal-sinter-verges.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Seven-rim trail

Between the first and last Opal pools, a marked footpath follows dry ground rather than crossing the separate high water planes. Twenty-nine cairns stand on real terrain, and the upper white rim is marked on the Atlas. The native check verifies the middle approach; the total distance is sampled terrain length.

```sh
node demos/infinite-frontier/capture-opal-rim-path.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Chalk Vista

The Opal slopes and lakes have a regional sun, cool horizon and directional water glints. The Atlas marks a native lookout about 216 m above sea level. The camera looks over the actual terrain rather than a pre-rendered view.

```sh
node demos/infinite-frontier/capture-opal-chalk-vista.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Slipstone Falls

Six connected whitewater channels follow carved outlets down the 137-m stepped watershed. Outside these intentional notches the seven pool lips stay intact. The new Atlas marker points to the real cascading cut.

```sh
node demos/infinite-frontier/capture-opal-spillways.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Opal’s northern reef

A connected limestone ridge rises across the north side of Opal in the same terrain that supports player footing and appears on the Atlas. It changes the living skyline across several pools without moving the dry path, swim entry, or seven physical shore heights.

```sh
node demos/infinite-frontier/capture-opal-northern-reef.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Atlas rendering

The map worker loads only shared geographic data, not the game’s rendering modules or browser-only import map. The native check waits for the real terrain chart, selects the Opal marker, closes the Atlas and verifies the new target.

```sh
node demos/infinite-frontier/capture-opal-atlas-target.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## From Kestrel to the high terraces

Select Opal Terraces in the in-game Atlas, raise the sail from Kestrel, travel continuously through the live bounded terrain window, and land on a dry Opal shelf. The review takes its final steps in the same session.

```sh
node demos/infinite-frontier/capture-kestrel-to-opal.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## White Reef Overlook

The Atlas now marks a walkable ledge high on the north reef. The native camera can look back across Opal’s real terrain and elevated pools from the ledge.

```sh
node demos/infinite-frontier/capture-opal-north-overlook.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Three Levels of Opal

Brass-topped gauges mark the low, middle and high terraces. Approach each from the dry rim path and record it in the expedition journal. The lower-gauge review uses the normal E action and verifies the journal survives reloading.

```sh
node demos/infinite-frontier/capture-opal-gauge.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Above the high pools

This review takes off from the playable dry Opal bank, gains altitude with the normal sail controls and looks down through the actual live game camera at the visible pools and cascading dividers.

```sh
node demos/infinite-frontier/capture-opal-sail-overview.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Wind on the high lakes

Interfering ripples scatter the highlights across each lake. The fine component fades at distance rather than repeating as a high-contrast pattern across the whole lake. The before/after review uses the ordinary sail launch from the same Opal bank.

```sh
node demos/infinite-frontier/capture-opal-wind-ruffle-review.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cypress on the dry lips

Wind-shaped trunks root onto the real limestone shore. The detailed leaf fans draw only within nearby basin groups. The swim opening, terrain-backed rim path and survey gauges are kept clear, and standing trunks block ground movement.

```sh
node demos/infinite-frontier/capture-opal-cypress.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Reed Pier

A walkway climbs from the rooted bank out above the 154 m lake where its footings reach the actual lake bed. Its side rails constrain movement while swimmers do not step magically through the deck. The native review walks from dry land to the sheltered platform over water.

```sh
node demos/infinite-frontier/capture-opal-reed-pier.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Ibises on the white banks

Ibises have articulated wing fans and legs and start at grounded positions above the pool lips. When a walker approaches a flock it takes off and settles back at the bay. The native review walks up to the bank and catches the actual flight response.

```sh
node demos/infinite-frontier/capture-opal-ibis-approach.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Travertine at walking height

A world-anchored procedural normal detail and irregular micro-colour break up the flat banks and dry rim paths. Fine detail fades by screen footprint rather than turning into distant noise.

```sh
node demos/infinite-frontier/capture-opal-microrelief.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Dry-footed terrain detail

Generic terrestrial tufts, trees and formations now check the local elevated lake footprint. Props remain rooted on dry banks instead of appearing as stray debris through the high water. The proper cypresses and ibises continue to use authored bank placement.

```sh
node demos/infinite-frontier/capture-opal-open-water.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Cypress needle silhouettes

The near groves generate a seeded, mipmapped twig and needle cutout instead of rendering their fan triangles as solid leaves. The atlas is synthesized in the game and does not add a texture download.

```sh
node demos/infinite-frontier/capture-opal-needle-cutouts.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## A punt on the high lake

At Reed Pier, F boards an articulated punt on the actual 154 m water surface. Movement and hull samples stay inside the live lake. The real game review boards, crosses open water, returns to the slip and steps back onto the pier.

```sh
node demos/infinite-frontier/capture-opal-punt-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Reedbanks

Rooted near-field blades and amber seed heads break up the chalk along all seven lakes. The reeds sway in world-space wind, and stay clear of the swim entrance, footpaths and working punt. High sail mode hides the more detailed blades.

```sh
node demos/infinite-frontier/capture-opal-reedbeds.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## A working pier

Two windcloth awnings shade hand-woven baskets, rolled tether lines and hanging brass lanterns. Gear sits to the sides, keeping the central approach to the punt clear. Build is procedural and the native review walks the existing deck over the lake.

```sh
node demos/infinite-frontier/capture-opal-pier-cargo.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Seven-Rim traverse

Start at the southern trailhead marked in the Atlas, or use `?entry=opal-rim-head`. The route follows dry chalk around the seven basins to the upper rim. The gameplay review traces the marked route through ordinary keyboard movement and mouse steering in one session, without warp, flight or resets.

```sh
node demos/infinite-frontier/capture-opal-seven-rim-full-walk.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Veilbreak Escarpment

The Atlas marks a new outer-continent valley, well beyond Opal. A graded dry road curves below ironstone buttresses and exposed ochre seams. The procedural relief and colour are tied to world coordinates, including through terrain chunk changes. Enter with `?entry=veilbreak` for local review.

```sh
node demos/infinite-frontier/capture-veilbreak-iron-valley.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The Rain Window

The main valley path runs below the eroded sandstone span. Four striated buttresses frame it; the rock feet block passage but leave the road open. Look back from the north side to see the opening against the opposite slope.

```sh
node demos/infinite-frontier/capture-veilbreak-rain-window.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Scree fans and weathered seams

Weathering breaks the cliff strata at different scales instead of laying uniform stripes across the walls. Each visible talus fan has rooted flakes and gravel on the same terrain mesh the player walks, with the road kept clear. Generic spires and grass do not appear in this part of the canyon.

```sh
node demos/infinite-frontier/capture-veilbreak-scree-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Raking light at Veilbreak

A separate local sky, sun direction and haze give the far cliffs depth without flattening the near wall. Ironstone grain changes surface normals in close view. The native review walks back from the Rain Window to frame the whole formation at eye level.

```sh
node demos/infinite-frontier/capture-veilbreak-morning.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## A continuous continent leg

Start in Opal, plot Veilbreak on the Continental Atlas, and engage the standard crosswind sail. The native review streams terrain continuously to aerial arrival. Touchdown is a separate optional check.

```sh
node demos/infinite-frontier/capture-opal-veilbreak-continuous.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Nacre Sound

A new outer-world sound consists of eight limestone islets, tidal shallows, graded coastal ledges, and a long mainland headland. Nacre's colour changes from deep blue to clear jade near the exposed rock. Actual height controls which ground is offshore and which route is dry. Enter at `?entry=nacre-sound` for local review.

```sh
node demos/infinite-frontier/capture-nacre-sound-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Pearl Grotto

A smooth implicit limestone surface encloses a winding, walk-through sea cave just off the Nacre coast road. The rendered shell and collision both use the same procedural volume. The native review enters from daylight, passes the inner chamber, and leaves by the far mouth without teleporting.

```sh
node demos/infinite-frontier/capture-nacre-grotto-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The Ladder to Ochre Skyledge

A cairned 1.91 km route follows switchbacks from the valley toward its eastern rim. The native review walks the upper 226 m in a continuous session and climbs nearly 90 metres to the Skyledge. The trail also connects to the Atlas slope and valley marks.

```sh
node demos/infinite-frontier/capture-veilbreak-upper-bench-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The 1,440 km Continental Atlas

The larger continental chart includes the outer-world provinces from default spawn. Its map still samples the live terrain field and selects a waypoint without moving the player; the 720 km intermediate zoom remains available.

```sh
node demos/infinite-frontier/capture-frontier-continental-map.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Pearl Narrows

A shingle bar leaves the mainland, dips below the tide through a swimmable channel, and climbs onto Shell Islet. The actual terrain and local water shading share the bar depth. The expedition note records only a real land–water–land crossing through the marked channel.

```sh
node demos/infinite-frontier/capture-nacre-narrows-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Pearl Lantern

A curved limestone beacon and bronze lens cage stand above the tidal channel. The door is an actual opening with collision on the stone walls. Walk up from the shore and press E within reach to light it and record the discovery.

```sh
node demos/infinite-frontier/capture-nacre-pearl-lantern.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Salt-carved coast

Separate rock profiles and erosional flutes shape Nacre's eight heads. Limestone flakes and thin salt-grass leaves root in the rendered shore, while the tide bar feathers smoothly into the mainland road.

```sh
node demos/infinite-frontier/capture-nacre-shingle-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Phone controls

On touch screens movement and actions are kept in reachable lower corners, separate from camera drag. Portrait uses a wider lens to keep landmarks in view. The browser review uses a 393 × 852 iPhone-style viewport and real touch events to walk and look.

```sh
node demos/infinite-frontier/capture-frontier-touch-portrait.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Pearl Grotto galleries

Three side chambers and six calcite pendants turn the passage into an irregular set of vaults. Damp rock changes its roughness and grain at the same world position. The visible shell and collision remain the same scalar field; the native review walks through the whole passage again.

```sh
node demos/infinite-frontier/capture-nacre-grotto-galleries-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Gannets above the Sound

Six resident flocks bank over the shore and plunge to feed over the water. White bodies, ink-tipped outer wing sections and separate hinge animation read at a distance. Flocks near the beach respond to a player's approach.

```sh
node demos/infinite-frontier/capture-nacre-gannets-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Full Ladder review

Walk the entire cairned route from valley to Skyledge using the same ordinary controls as a player. The native review checks position continuity, road clearance and elevation gain throughout the ascent.

```sh
node demos/infinite-frontier/capture-veilbreak-full-ladder-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Morrowpine Basin

Longwater meanders through an outer-continent basin. A dry shelf follows the river below shale ribs and an uneven pine canopy. Nearby pines use tapered branch geometry and needle sprays; distant trees become alpha-tested silhouettes. Walk the actual river shelf to review water, roots and sightlines together.

```sh
node demos/infinite-frontier/capture-morrowpine-longwater-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Rainsong Bridge

A 344 m cedar footbridge links both banks of Longwater. Sagging ropes, rooted supports and the plank deck share the actual walkable span. The native review walks from dry bank into the other forest without boarding a vessel or reloading.

```sh
node demos/infinite-frontier/capture-morrowpine-rainsong-bridge-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## From the Canyon to the Sound

Travel between Veilbreak and Nacre through the live terrain using the Continental Atlas, descend under the survey sail, then continue on foot. Aerial arrival and actual ground contact are distinct checks in the same native session.

```sh
node demos/infinite-frontier/capture-veilbreak-to-nacre-landing-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Beneath the Morrowpine canopy

Denser pine crowns vary by age and branch habit. Rooted multi-frond ferns fill the wet ground and leave the river, route and Rainsong Bridge clear. The image proof is native walking-height gameplay.

```sh
node demos/infinite-frontier/capture-morrowpine-fern-floor-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Feather Falls

A 1.17 km watercourse drops roughly 197 metres from the shale shelf into Longwater. The channel is part of the collision terrain; water ribbons and sparse spray follow the same downstream profile. The native view walks the actual river bank and looks back across the valley.

```sh
node demos/infinite-frontier/capture-morrowpine-feather-falls-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Canopy at walking height

Pine sprays now billow in several planes around a branch, not one horizontal sheet. The foliage leans gently with live wind, and its roots still belong to the original terrain.

```sh
node demos/infinite-frontier/capture-morrowpine-closed-canopy-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Calm approaches

Crosswind cruise sheds height progressively over the last 6.28 km rather than waiting until the player is above the waypoint. Terrain clearance is still sampled live. The Veilbreak flight verifies aerial approach, descent under sail, actual ground contact and resumed walking.

```sh
node demos/infinite-frontier/capture-veilbreak-calm-sail-landing.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Mist on Longwater

Low, independently moving haze follows the bend of the river and fades as the player climbs. It adds depth between close ferns, the water, the dark far bank and the shale skyline. Ground and bridge collision remain unchanged.

```sh
node demos/infinite-frontier/capture-morrowpine-low-mist-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Riverbank materials

Clusters of weathered slate and tapered fallen cedar are grounded on the sampled near terrain, with the bridge and shelf trail kept clear.

```sh
node demos/infinite-frontier/capture-morrowpine-bank-materials-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Wet loam and shale underfoot

Fine stones, curled litter and wetter mud follow the same river gradient as the actual terrain. The new short-range detail fades below the pixel footprint rather than shimmering during movement.

```sh
node demos/infinite-frontier/capture-morrowpine-leaf-litter-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Rainsong cables

Volumetric main cables, hangers, handrails and lashings sit against the same walkable deck. Their silhouette reads at crossing distance rather than relying on single-pixel lines.

```sh
node demos/infinite-frontier/capture-rainsong-woven-cables-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Fallbank Shelf

A graded, marked trail begins at the far end of Rainsong and continues up to an Atlas overlook above Feather Falls. Stone cairns mark the turns. Walk the whole shelf under native controls.

```sh
node demos/infinite-frontier/capture-morrowpine-fallbank-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Longwater current

Cross-current ripples, a darker channel and broken shore wash replace flat basin colour. Screen-space filtering keeps the smallest highlights from boiling at walking distance.

```sh
node demos/infinite-frontier/capture-morrowpine-longwater-current-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Pine canopy distance tiers

The middle ring uses fewer visible branch tiers while preserving each rooted trunk, canopy envelope, and walk collision. Full needle geometry remains nearest the player.

```sh
node demos/infinite-frontier/capture-morrowpine-canopy-lod-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Greyglass Tarn

A highland tarn feeds the upper Feather Falls channel. Its terrain bowl, shallow walking shore, and higher swim surface share the same shore profile. The Atlas charts the headwater without teleporting the player.

```sh
node demos/infinite-frontier/capture-morrowpine-headwater-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Watershed Trail

A foot trail connects Fallbank Shelf to the high tarn without a travel menu. It climbs 166 m through shaped switchbacks, with cedar trail stakes and a playable dry shoreline.

```sh
node demos/infinite-frontier/capture-morrowpine-headwater-trail-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## The Morrowpine walk

Eight planted stands, grounded glacial rock, open spruce foliage and warmer raking light define a connected walk by Longwater. The exact height cache keeps a full terrain window; the local Atlas traces the same watershed path. The browser review walks the scene with the same renderer and controls as the game.

```sh
node demos/infinite-frontier/capture-morrowpine-revamp-matching-view.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Dry planting at Greyglass

The high tarn excludes rooted plants from its real waterline in the close canopy, the distant tree tier, and the fern floor. Water height and walking/swimming behavior are unchanged.

```sh
node demos/infinite-frontier/capture-morrowpine-tarn-dry-planting-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Close leaves, lighter distance detail

The planted spruce stands use folded needle geometry at close range. Distant fern fronds are simplified without moving the plant placements. The tarn retains its clean waterline at every distance.

```sh
node demos/infinite-frontier/capture-morrowpine-physical-spruce-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Greyglass Water Survey

An open timber and slate pavilion gives the walk a destination. Approach the brass dial on foot and press E to record the water survey in Expeditions. The dial visibly turns and the journal keeps the result.

```sh
node demos/infinite-frontier/capture-morrowpine-water-survey-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Clean shallows

Generic terrain cover now follows the high tarn waterline too. Reeds and scree remain on the dry banks without peeking through open water.

```sh
node demos/infinite-frontier/capture-morrowpine-tarn-gorge-cover-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Nacre Salt Market

Seven wind-tensioned sails mark a habitable stretch of the coastal road. The open stalls preserve the walking corridor, and the blue-canopy tide ledger gives the player a reason to stop and record the shore.

```sh
node demos/infinite-frontier/capture-nacre-salt-market-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Nacre landing jetties

Salt Landing and Glass Beach gain real raised deck surfaces with anchored piles and distinct weathered timber. Their Atlas markers lead out over the ocean without teleporting.

```sh
node demos/infinite-frontier/capture-nacre-landing-jetty-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Fast terrain profile

Fast mode keeps all 121 terrain cells and the same navigation. It draws full grass and loose detail only in the player cell, and uses cheaper forest farther out. Switching to High fills the detail back in without moving the player.

```sh
node demos/infinite-frontier/capture-frontier-fast-world-profile-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Nacre Sound: copper landing roofs and breaking shallows

At Salt Landing and Glass Beach, curved copper standing seams, exposed ribs, and low gutters replace flat plank roofs. Water has feathered lines of shore break and broader wind-driven dark and light bands outside the shoal. The 149 m and 143 m decks retain their previous traversal and collision. The native review makes a continuous walk down Salt Landing and turns into the roof and then out over the sea.

```sh
node demos/infinite-frontier/capture-nacre-copper-canopy-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

## Nacre coast skiff

Board at Salt Landing, steer the spritsail through the real depth channel, and stop at Glass Beach to moor. The expedition verifies movement through the narrows and records the landfall. Under straight full sail, the skiff uses bounded extra motion substeps on slow foreground frames. Turns and docking keep the normal conservative cap. The plotted eastern approach stays outside the jetty supports before turning toward the slip.

```sh
node demos/infinite-frontier/capture-nacre-coast-skiff-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Morrowpine: a connected glacial headwall

A continuous escarpment now rises behind Feather Falls. Broad buttresses form distinct noses and three scoured gullies break their face. The terrain profile leaves the riverbanks untouched. The game review walks the Feather Falls trail to turn back toward the headwall.

```sh
node demos/infinite-frontier/capture-morrowpine-cirque-ridge-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Morrowpine: a forest that holds up from shore to trail

Three asymmetrical fir silhouettes hold more canopy at distance, from the same tree seeds and four triangles per tree. At walking height, ridged bark, mottled moss, and root flares continue the same forest. The native review walks the basin trail and looks into the stand.

```sh
node demos/infinite-frontier/capture-morrowpine-aged-bark-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Nacre: visible marks for the real fairway

Two different buoy silhouettes identify the Inner Narrows. The diamond on the outer side of Glass Beach marks the roomier approach before turning toward the pier. All stand clear of the charted sailing line and bob with the local water.

```sh
node demos/infinite-frontier/capture-nacre-fairway-buoys-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Salt Market: people who know the coast

Six differently equipped people occupy the road and market. Three walk independently; all use the existing rig. Approach a local and press E for a route or landmark tip. The tide ledger keeps priority at the reading station.

```sh
node demos/infinite-frontier/capture-nacre-road-travellers-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Atlas: route key and a useful scale

Scale and north appear at every zoom level. Local trails and sail routes have a solid or dashed key. The route position and target keep the first labels, dense areas reserve label space, and the landmark list scrolls without squeezing rows. Marking a landmark sets a compass target and leaves the player in place.

```sh
node demos/infinite-frontier/capture-nacre-atlas-clear-labels-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Morrowpine: walk the watershed end to end

Leave the near bridgehead at Rainsong, cross on foot, find the Fallbank shelf, follow the upper trail and record the waterline at Greyglass. The expedition checks progress through each place and only records the journey after the last dial. No air travel, swimming, or skipped passes count.

```sh
node demos/infinite-frontier/capture-morrowpine-watershed-journey-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Nacre: Outer Harp sea arch

A broad weather-cut arch and five stacks mark the outer side of the Sound, visible from the Shell Islet hillside. Rock feet have real shoal footprints and clear water stays open under the span. The Inner Narrows route is unchanged.

```sh
node demos/infinite-frontier/capture-nacre-outer-harp-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Morrowpine: a sheltered rest on the watershed

Crown Rest sits beside the trail. The gradual wooden ramp leads under a layered timber roof, onto an elevated lookout with actual walkable flooring and protective rails. The existing main trail grade is unchanged.

```sh
node demos/infinite-frontier/capture-morrowpine-ridge-rest-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Longwater: reflected cliffs and woods

On the bridge and low banks, High draws live terrain and tree reflections with a broken ripple mask confined to the river. Fast skips the extra render pass. Reflection rendering does not affect walking, swimming or trail heights.

```sh
node demos/infinite-frontier/capture-morrowpine-longwater-reflection-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Nacre: wave-cut Outer Harp

The arch now rises from an uneven buttress to a visibly off-centre crown, with dipping strata and a slender sea leg. Shoal footprints and the low water passage stay as charted.

```sh
node demos/infinite-frontier/capture-nacre-outer-harp-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Greyglass: far-shore woodland

Forest stands fill the far shore in deliberate groups, leaving the outlet and trails clear. The mid-distance sculpted spruce crowns keep their uneven silhouettes across the lake; distant stands retain the cheaper crossed-card representation. Living stems stay above the water and off the walking trail.

```sh
node demos/infinite-frontier/capture-morrowpine-tarn-woodland-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Nacre: broken surf around the Outer Harp

Surf follows the mapped shoal feet, then breaks into soft patches and short strips instead of bright bands across the channel. Darker water widens the visual separation between the islets. Physical water, shoal and travel routes are unchanged.

```sh
node demos/infinite-frontier/capture-nacre-broken-surf-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Nacre: beneath the Outer Harp

A new Atlas line joins Salt Landing, the west side of Shell Islet and the open strait below the arch. The expedition requires a continuous skiff passage through the approach, under the span and out to the seaward side. The Inner Narrows route remains independent.

```sh
node demos/infinite-frontier/capture-nacre-harp-voyage-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Outer Nacre: Stavehaven and the Copper Rim

This outlying limestone island rises from a wet cove to folded bluffs. A graded 569 m switchback gains 104 m from the landing shelf to the Copper Rim, with a carved trail surface, cliff bedding, and surf drawn from its own shelf. The original Shell Islet shore is unchanged.

```sh
node demos/infinite-frontier/capture-nacre-stavehaven-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Outer Nacre: make landfall at Stavehaven

Sail through the Outer Harp, then steer through open water to the island’s north-facing 75 m timber landing. Slow at the covered mooring and step onto the dock; the landward end joins the Copper Rim trail. The western and eastern Nacre docks retain their original layout.

```sh
node demos/infinite-frontier/capture-nacre-stavehaven-landfall-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Stavehaven: exposed copper ribs

Low, undercut folds stand beside the Copper Rim path, with angled bedding, dark roots and tight silhouettes. Ribs are one local mesh and the main trail keeps its prior grades and clearance. The native review lifts the survey sail from the island and uses player controls for the offshore view.

```sh
node demos/infinite-frontier/capture-nacre-stavehaven-air-survey-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Stavehaven: the working shore

A repair shed, net loft, store and smokehouse face the first turn on the inland trail. The timber is weathered, rooftops are individually lapped and the drying racks are open. Building collision stays outside the walkable trail.

```sh
node demos/infinite-frontier/capture-nacre-stavehaven-fishery-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Outer Nacre: warm west light

A low local sun, copper light and blue haze reveal the dock timbers and limestone layers. The change fades across the Sound while mainland regions and blue-hour mode retain their own lighting.

```sh
node demos/infinite-frontier/capture-nacre-stavehaven-west-light-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Outer Nacre: continuous sea to the horizon

The dense distance mesh joins the streamed shore at shared samples and keeps the actual bed below the water. One larger sea surface extends beyond the square walking window while outside regions keep the original render budget.

```sh
node demos/infinite-frontier/capture-nacre-joined-ocean-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid Fan

Far beyond Ivory Gorge, three rivers split around pale bars inside a rust-red sediment fan. The channel has 20 km of sampled wet bed and a 9.27 km mapped rim. The near approach uses the same terrain for actual walking, streaming and the Atlas, with a separate folded-rock palette.

```sh
node demos/infinite-frontier/capture-emberbraid-rim-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: down to Saffron Bar

A 1.41 km dry switchback drops from the high trail into a braided river bar. The graded earth path stays above the water and the Atlas marks the dry landing.

```sh
node demos/infinite-frontier/capture-emberbraid-saffron-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: reed fans and willow benches

Reeds found above the waterline form dense fans on the silt bars; open willow crowns lean out over the channel. The bank life has a light moving wind and clear space for the existing dry foot route.

```sh
node demos/infinite-frontier/capture-emberbraid-willow-banks-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: Red Ramparts

A 4 km belt of fluted west-bank rock rises into twelve broken summits. Talus and bands track the same terrain rendered in the distance. The flood channels, rim road and descent grades remain intact. The native review walks the rim and raises the survey sail above the basin.

```sh
node demos/infinite-frontier/capture-emberbraid-red-ramparts-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: to the Reed Gate

The dry descent continues directly onto a 247 m towpath. It reaches a sheltered low bank among willow roots and taller reeds. Both trails have physical clearance and are marked in the Atlas.

```sh
node demos/infinite-frontier/capture-emberbraid-reed-gate-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: joined channel horizon

The detailed horizon keeps Emberbraid’s bed submerged and its distant rust colour intact. The river uses one surface across the streamed boundary instead of disappearing at the edge of the active walking tiles.

```sh
node demos/infinite-frontier/capture-emberbraid-continuous-channel-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: a reading at Reed Gate

A real shaded survey station lies beyond the towpath. A bronze 52-mark dial stands underneath a bowed cloth canopy. You can approach on foot and record the river reading with E; it remains in the expedition journal.

```sh
node demos/infinite-frontier/capture-emberbraid-sluice-gauge-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: willow leaflets

Cut foliage cards come from small individually generated lance-shaped leaves and veins, not a solid diamond. The same wind moves the open willow foliage; stems and trails are unchanged.

```sh
node demos/infinite-frontier/capture-emberbraid-willow-leaflets-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: crossing Rustspan

A 198 m, five-bay stone bridge joins the eastern towpath bank to the lower west terraces. The deck slopes from dry ground over a real submerged bed, with guard rails and independent arch voussoirs. The native review walks across before taking the survey sail for the bridge view.

```sh
node demos/infinite-frontier/capture-emberbraid-rustspan-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: the working waterline dial

The old flat face is now a brushed and lettered instrument with a turned metal rim. The pointer settles to a reading when the player presses E and returns to that reading when the state is restored. Low curved masonry replaces the larger blank stones around the shelter.

```sh
node demos/infinite-frontier/capture-emberbraid-brushed-waterline-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: from Rustspan to Copper Quarry

A 2.32 km graded shelf road leads from the west bridgehead up the Red Ramparts. The expedition records only a continuous walk from the opposite bank across Rustspan and past both quarry benches. The trail reaches 205 m above sea level.

```sh
node demos/infinite-frontier/capture-emberbraid-quarry-expedition-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: rockfall benches

Detached shale shards collect on the lower sides of the Red Ramparts, and smaller chips appear in the near ground. Four shape families sit on the actual slopes; the full Copper Quarry path stays open.

```sh
node demos/infinite-frontier/capture-emberbraid-quarry-talus-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: the Copper Quarry works

A carrier runs along a 51 m sagging cable between two grounded timber towers. The wheels turn with the carrier, clear of the high rock, and the quarry foot trail remains open. Verify the upper route on foot and use the survey sail for the workings overview.

```sh
node demos/infinite-frontier/capture-emberbraid-quarry-hoist-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: quarry to Chalk Reach

The far gypsum shelves sit beyond a new 8.6 km Atlas-guided survey flight from Copper Quarry. The chalk bench rises above the same continuous river bed. Follow the marker, descend with the sail under control, and explore the bench on foot.

```sh
node demos/infinite-frontier/capture-emberbraid-chalk-reach-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Chalk Reach: the Chalk Window

A continuous stone arch straddles the bench trail. Ribbed, layered chalk geometry converges on two buried feet, with over nine metres of clearance inside the trail corridor. Walk through the window to follow both sides of the shelf.

```sh
node demos/infinite-frontier/capture-emberbraid-chalk-window-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: channels across both horizon bands

Both the textured inner horizon and the cheaper outer rings now share the same analytic wet-channel cuts. Only the horizon materials change; the ground and close-water interaction remain intact.

```sh
node demos/infinite-frontier/capture-emberbraid-exact-channel-seams-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Emberbraid: the Gypsum Saddle foot trail

Rim and chalk shelf now connect on foot, not only through the air. The Atlas traces the 4.78 km track through a 73 m saddle and into the chalk bench, with both joins physically continuous. The inland trail stays above the wet river bed. The native reviewer can also start on the upper leg (pass `north` after the output directory) to validate the final approach and chalk-shelf arrival separately.

```sh
node demos/infinite-frontier/capture-emberbraid-gypsum-saddle-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Gypsum Saddle: two caprock crowns

Above the saddle, runoff carves two asymmetrical sandstone masses out of the same continuous terrain as the trail. The off-white gypsum caps mark the approach on foot; weathered red beds and erosion flutes orient the player around the saddle. The Atlas marker sits on the route below.

```sh
node demos/infinite-frontier/capture-emberbraid-gypsum-crowns-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Gypsum Saddle: rooted scrub along the footpath

Two layered shrub profiles root in the slope along the saddle. Three local strips are drawn in two batches; the route lane remains clear.

```sh
node demos/infinite-frontier/capture-emberbraid-gypsum-scrub-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Chalk Reach: Windway House

A roofed shelter marks the arrival on the chalk bench. Enter by the shallow timber step, walk across the raised floor, and look down-valley beneath the canopy. The overland route stays open past the house.

```sh
node demos/infinite-frontier/capture-emberbraid-chalk-wayhouse-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Thunderglass Basin

Beyond Chalk Reach, a long Atlas-guided flight crosses into new slate country. Follow the graded Slate Lip above a dry basin, under linked weathered ridges and mineral seams. The coarse horizon uses the same height field all the way out.

```sh
node demos/infinite-frontier/capture-thunderglass-basin-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Thunderglass: Blue Fault descent

Peel off the Slate Lip onto a 1.66 km graded path from the bench into Blue Fault. The route drops around 81 m between eroded blue-grey slate walls without blocking the lip. The Atlas lists the full footpath and its lower landmark.

```sh
node demos/infinite-frontier/capture-thunderglass-blue-fault-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Thunderglass: fractured slate along the footpaths

Low layered slate replaces the unrelated orange hoodoos. Fault-scattered pieces are grouped into the terrain draw, follow the actual terrain triangles, and stay back from both graded footpaths.

```sh
node demos/infinite-frontier/capture-thunderglass-fault-rocks-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Thunderglass: wind-combed pines

Asymmetrical pines establish a wind direction and eye-level scale in the fault. Three instanced profiles are stitched across the walk, with trunks placed on actual terrain and off the route lane.

```sh
node demos/infinite-frontier/capture-thunderglass-wind-pines-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Thunderglass: Faultspan

A 67 m timber-decked bridge crosses the lower rift continuation, supported by two stone arches with rooted piers. Walk from the Blue Fault descent across the deck and onto the far bank. The Atlas marks the same physical span.

```sh
node demos/infinite-frontier/capture-thunderglass-blue-span-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Thunderglass: Windcrest switchbacks

A 1.47 km climb starts at the Faultspan’s far bank and gains nearly 198 m to a named crest. The path is graded into the same height field, while material and Atlas marks trace the switchbacks.

```sh
node demos/infinite-frontier/capture-thunderglass-windcrest-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass Inlet

Continue from the Windcrest lookout into a glacial inlet with nine asymmetrical sea stacks and a 1.76 km graded shoreline. The swept waterway is connected, and the same procedural height field drives the local and distant coast.

```sh
node demos/infinite-frontier/capture-frostglass-inlet-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the Coldwater Slip descent

A shaped 576 m footpath leaves the western shelf and descends about 41 m to a bank a little above the actual inlet waterline. The route is marked in the Atlas and stays continuously walkable onto the shingle.

```sh
node demos/infinite-frontier/capture-frostglass-coldwater-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Thunderglass: gravel and fractured stone at walking distance

Physical-scale flakes and fissures tint the trail and neighbouring shale, with filtered high-frequency detail fading by pixel footprint instead of crawling in the distance. Walking collision and grades are unchanged.

```sh
node demos/infinite-frontier/capture-thunderglass-ground-detail-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: twin quays

Coldwater and Needle Island now have walkable timber landings with pile supports, rails and graded shore connections. The first quay is a physical continuation of the Coldwater trail above the connected inlet; the Atlas identifies both approaches.

```sh
node demos/infinite-frontier/capture-frostglass-twin-quays-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: cross to Needle Quay by skiff

Board the Splitter at Coldwater with F, steer across the inlet, slow beside Needle Quay, then press F to moor. Landing on the opposite walkway registers the crossing in the expedition journal.

```sh
node demos/infinite-frontier/capture-frostglass-inlet-skiff-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: Coldwater visual rebuild

The existing route now leads into a shore composition with distinct rock silhouettes, two nearer headlands and a red timber lockhouse. Low warm light separates the near shore from blue distance. High graphics can reflect the actual landscape and buildings in moving teal water. The graded paths, quays and skiff connection retain their existing links.

```sh
node demos/infinite-frontier/capture-frostglass-coldwater-reflections-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the Coldwater tidal market

Three timber shops with separate roof profiles, verandas and working waterfront details give Coldwater an inhabited shoreline. The old trail connects to walkable rooted boardwalks; shop walls are real obstacles and the existing quay and skiff lane stay open.

```sh
node demos/infinite-frontier/capture-frostglass-tidal-market-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: wood and lime plaster

The walkable market now uses separate metre-space wood and plaster. Wear and fine grain influence colour, roughness and the apparent surface normal together, with pixel-footprint filtering at walking distances.

```sh
node demos/infinite-frontier/capture-frostglass-tidal-market-materials-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: Lantern Arch

A single asymmetrical 224 m stone arch gives the inlet a recognizable skyline. The stone column bases are part of the actual basin terrain, and open water remains underneath. It can be seen from the approach and now has an Atlas marker.

```sh
node demos/infinite-frontier/capture-frostglass-lantern-arch-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: salt cedar on the Coldwater approach

Wind-trained cedars frame the existing approach. Their crooked trunks, swept branches and layered needles are physical Three.js geometry in two draw calls, rooted in dry terrain and clear of the graded route.

```sh
node demos/infinite-frontier/capture-frostglass-cedar-bank-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the near shore

Coldwater now has a patchwork of cold moss, low scrub and water-sorted shale instead of an unbroken gray slope. The close ground has real rooted geometry and metre-scale material detail but keeps the actual footpath and market clear.

```sh
node demos/infinite-frontier/capture-frostglass-coldwater-shingle-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: a clearing coastal sky

Frostglass now uses a moving, lower sea-cloud deck with a broken sunlit rim and deeper blue clear air. It blends into surrounding regions and appears in actual high-quality water reflections.

```sh
node demos/infinite-frontier/capture-frostglass-clearing-coastal-sky-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: broken coastal rock faces

Geometric gullies and asymmetrical fractures break up the exposed sea-stack faces. Their mineral seams vary with the surroundings instead of running as evenly spaced painted stripes. The navigable water and the connected shoreline routes are unchanged.

```sh
node demos/infinite-frontier/capture-frostglass-fractured-sea-cliffs-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: more geometry where the cliffs need it

On high graphics settings, the shoreline streaming plan now gives up to twelve authored rock cells higher mesh resolution while keeping the terrain window at 121 cells. It preserves shared-edge interpolation and leaves normal and flight budgets unchanged.

```sh
node demos/infinite-frontier/capture-frostglass-shore-detail-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the inhabited upper harbor route

A sheltered red timber threshold and three staggered plaster-and-timber roof masses follow the existing downhill player route. Eighty-four metres of irregular flagstone, low verge grass and rooted foundations connect this opening to the hillside. It remains a continuous walk toward the harbor reveal.

```sh
node demos/infinite-frontier/capture-frostglass-threshold-setts-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: a shared harbor mark

An original hand-laid crystal seal and woven banners now connect the upper gate to the market. The same world palette identifies the harbor from the route, and the threshold remains passable.

```sh
node demos/infinite-frontier/capture-frostglass-port-sigil-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: roofs below the harbor gate

Seven separate roofs follow the existing hillside levels, with three profiles, recessed windows and grounded stone foundations. They flank rather than block the downhill view or the existing native pedestrian route.

```sh
node demos/infinite-frontier/capture-frostglass-coldwater-hillside-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the lantern overlook

A retaining apron with course-laid masonry, a roofed timber gallery, small lights and slope plants now frames the existing cliff and arch vista. The existing six-metre walking lane through the gate and onward is unchanged.

```sh
node demos/infinite-frontier/capture-frostglass-coldwater-overlook-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: sailmakers along the harbor descent

Three shops face the existing walk opposite the harbor gallery. They have inset and occupied-looking timber openings, individual upper windows, ledges, awnings and tiled roof profiles grounded in the existing slope.

```sh
node demos/infinite-frontier/capture-frostglass-sailmakers-row-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: harbor daylight and ground material

A stroke of directional sea light and increased reflected fill are centred on the harbor street. Limestone, slate and patchy moss share physically scaled colour, roughness and microheight; the existing harbor view and native route remain unchanged.

```sh
node demos/infinite-frontier/capture-frostglass-harbor-daylight-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: a continuous harbor street

Irregular stonework with dark inset drain slots connects the existing upper flagstones to the shipyard descent. The route, lighter roofs and continuous walking controls are unchanged.

```sh
node demos/infinite-frontier/capture-frostglass-sailmakers-street-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the Chart Relay

The downhill route now looks toward a distinct tiered harbor tower that sits on a stone socket outside the walking line. A lit octagonal chamber sits under copper-trimmed, glazed eaves.

```sh
node demos/infinite-frontier/capture-frostglass-chart-relay-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: courtyard trees and street depth

Seven rooted trees follow the contours of the harbor descent. Seeded tapering branches and individual curved leaves break up the roofline without narrowing the existing route.

```sh
node demos/infinite-frontier/capture-frostglass-quince-courts-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: finite-depth coastal clouds

The region’s ray-marched coastal cloud slab shades its own base and tracks viewpoint and weather time. The old planar deck remains available via frost-sky=flat for comparison.

```sh
node demos/infinite-frontier/capture-frostglass-chart-street-clouds-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the sailmakers at work

Three storefronts use individually shaped paper lamps, diffuse window paper, ceramic vessels, tied rolls of cloth and harbour signal flags. The unchanged descent remains open between the workshops and sea gallery.

```sh
node demos/infinite-frontier/capture-frostglass-sailmakers-paper-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the Chart Court terrace

The walk bends onto a genuine stone terrace near the Chart Relay. Compass-shaped stone courses, a shallow charting basin and a sea-facing retaining edge follow the original heightfield while leaving the through route open. Continuous tree rings and a continuous relay fascia close two visible geometry seams at player height.

```sh
node demos/infinite-frontier/capture-frostglass-chart-court-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: light inside the workshops

Two reusable near-field light sources illuminate the actual counter stock and timber reveals. They fade with approach, only shade nearby work surfaces, and do not add permanent lights for every shop.

```sh
node demos/infinite-frontier/capture-frostglass-sailmakers-lit-interiors-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: wind swell on the harbor glass

Metre-scale swell feeds analytic water normals, controlled glint and real scene reflection distortion in the existing inlet. The frost-water=flat review switch preserves the earlier surface for comparison.

```sh
node demos/infinite-frontier/capture-frostglass-chart-court-swell-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: Needle Island’s folded benches

Cut real asymmetric sediment benches into the existing island profile, with an oblique fault and broad rock layers. The original shoreline skirt and Needle Quay approach remain intact.

```sh
node demos/infinite-frontier/capture-frostglass-needle-fold-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: air between the harbor and the cliffs

Depth is integrated through a local marine layer in world coordinates. Near buildings keep their contrast, while the farther cliffs and water draw the same coastal air from playing viewpoints; frost-mist=off allows a direct comparison.

```sh
node demos/infinite-frontier/capture-frostglass-marine-layer-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: layered limestone over Lantern Arch

A lower, offset crown and exposed sediment wedges replace the round arch exterior. The opening and seabed remain passable; the material follows the folds in warm and cool limestone layers.

```sh
node demos/infinite-frontier/capture-frostglass-folded-arch-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: scale on the limestone tops

Wind-shaped scrub is planted only on flatter existing shelves. A small flock crosses the open water and sandstone arch while the harbor trail, island silhouettes and skiff course remain clear.

```sh
node demos/infinite-frontier/capture-frostglass-cliff-scrub-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the basalt rift headland

A deep, oblique geological split separates the broad outer shelf from its higher spur. Cool wet faces and dry upper beds build a distinct second silhouette, without filling the existing water or boat course.

```sh
node demos/infinite-frontier/capture-frostglass-basalt-rift-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: bands of shoal water and wash

The harbor water samples a 160-by-160 bathymetry map computed from its existing terrain. Real submerged shelf depth drives pale wash, green shallows and softened local reflections; frost-wash=off isolates the change.

```sh
node demos/infinite-frontier/capture-frostglass-shoal-tide-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Needle Island: the arrival beyond the dock

A sheltered red gate and two timber coast houses give the old pier a true destination. More than 350 stones follow the land grade and leave a five-metre walking lane from deck to court.

```sh
node demos/infinite-frontier/capture-frostglass-needle-arrival-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Needle Island: switchbacks to a waterfront lookout

A 119 m coast path rises 31 m from the court around the existing cliff. A small shelter and rails frame the view back across the path, rather than leaving the pier as a dead end.

```sh
node demos/infinite-frontier/capture-frostglass-needle-climb-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Needle Island: timber from the skiff to the gate

Clear the original terrain lip from the deck approach and retain the old landward grade. Planks use a local wood-grain shader and the same established movement floor.

```sh
node demos/infinite-frontier/capture-frostglass-needle-planks-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the slate backwall above town

A coastal fault links several stepped rock faces in the existing hinterland. The original harbor trail remains unchanged. The nearby geometry budget is shared with the sea stacks rather than adding terrain cells.

```sh
node demos/infinite-frontier/capture-frostglass-backwall-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Needle Island: the belvedere above the quay

A paved apron, sheltered side planters and low red sea-facing rail give the lookout a real foreground. The west entrance stays open to the switchback and the cliff-side rail is solid to walking controls.

```sh
node demos/infinite-frontier/capture-frostglass-needle-belvedere-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: cedar stands below the slate backwall

Seven slope-aware groves break the bare hillside behind the harbor. Bent trunks and asymmetric crowns provide a midground between the town and the fault ridge, without blocking the established walking route.

```sh
node demos/infinite-frontier/capture-frostglass-hinterland-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Needle Island: exposed limestone beside the switchback

The close cliff flanks have actual shallow bedding displacement and metre-scale material grain; the dock, paved tread and its shoulders remain protected. The camera checks the exposure from the first switchback rather than an off-map viewpoint.

```sh
node demos/infinite-frontier/capture-frostglass-needle-exposure-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Needle Island: a working shore rather than closed façades

The two coast houses have deep open bays, stone thresholds, individually shaped rope baskets and soft warm work lights. They flank the original clear gate and landing route.

```sh
node demos/infinite-frontier/capture-frostglass-needle-working-wharf-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Needle Island: foliage suited to the overlook

The terrace beds grow curved, layered salt-tolerant leaflets with separate lacquered and diffuse surface response, rather than the earlier silhouette spikes. The route and side openings are unchanged.

```sh
node demos/infinite-frontier/capture-frostglass-needle-salt-planters-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the lower harbor street

Eight staggered houses fill the established descent between the main shops and the quay. Recessed working fronts, slit-lit lofts, varied roof forms and a continuous slate lane give both sides of the descent a town-scale composition.

```sh
node demos/infinite-frontier/capture-frostglass-lower-harbor-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the Weavers’ Gallery over the lower street

A covered timber gallery ties the two rooflines together overhead. Sheltered lanterns frame the street below, with six metres of clearance and a tested path through the pillars. The native route goes under, not across, the deck.

```sh
node demos/infinite-frontier/capture-frostglass-lower-harbor-gallery-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: shale strata and shore gravel behind Needle Wharf

Break up the smooth rock shader with bedding, fractures and lichen. Keep the cliff face itself clear of pasted-on stones; small gravel bands are limited to stable lower ground beside the quay. The house access and climb corridor remain unchanged.

```sh
node demos/infinite-frontier/capture-frostglass-needle-shale-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: founded retaining terraces seen from the sound

The lower harbor stands above five continuous masonry stretches across two tiers. Broad battered faces connect buried toes to backed crowns with a few inset salt drains. The retaining structures remain off the walking and skiff routes.

```sh
node demos/infinite-frontier/capture-frostglass-harbor-seawalls-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: rebuild the flat end walls

All eight houses now have projecting glazed end bays, boarding, proud roof drainage ribs and bay lighting. The edges of the same route are set with stone, and at most four point lights are active around the player. The gallery roof uses adjacent tile rows, and its eaves have a continuous fascia, rather than overlapping pages of mesh.

```sh
node demos/infinite-frontier/capture-frostglass-lower-harbor-facades-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the fault behind the harbor

Tilted fault blocks, deep saddles and layered hard-rock towers reshape the skyline behind the existing town. No new world area, no change to the harbor path or skiff channel.

```sh
node demos/infinite-frontier/capture-frostglass-cathedral-ridge-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: shelterbelts at the foot of the ridge

Dense cedar bands establish a middle distance between the lower harbor and the high exposed rock. The crowns use individually shaped radial foliage, not stacked cone shells, and placement is slope-aware and off existing roads.

```sh
node demos/infinite-frontier/capture-frostglass-harbor-cedar-belt-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: snowmelt below the cathedral saddles

Two animated mountain channels meet above the cedar belt. Geometry samples the existing ridgeline, and the cascade shares the water clock. It does not change ground heights, collisions, the harbor route or map bounds.

```sh
node demos/infinite-frontier/capture-frostglass-ridge-cascade-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: foothill ground cover

Between the cedar grove and exposed cliff, the material now blends warm heather, shaded soil and scattered gravel. The mask leaves the high rock, walkable harbor and shoreline untouched.

```sh
node demos/infinite-frontier/capture-frostglass-foothill-cover-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: working harbor frontage

Six off-lane staging bays give the lower harbor a working rhythm. Woven baskets, coiled ropes, and wooden carts sit clear of the street and respect on-foot clearance.

```sh
node demos/infinite-frontier/capture-frostglass-lower-harbor-loading-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the view from the skiff deck

On high graphics, the skiff’s above-water camera now qualifies for the same planar mirror as the shore. This is a rendering change, not a navigation or handling change.

```sh
node demos/infinite-frontier/capture-frostglass-harbor-skiff-reflection-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the copper belvedere

Turned cedar spindles, capped posts, and tiered stone planters frame the view without changing the path or adding collision in the lookout.

```sh
node demos/infinite-frontier/capture-frostglass-needle-copper-belvedere-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: optional last-light grade

Use `?frost-light=last-light` to compare warmer oblique key light, softer filled shadows and a finer cloud sample. The standard lighting is unchanged.

```sh
node demos/infinite-frontier/capture-frostglass-lower-harbor-last-light-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the tide line below the seawalls

Local depth samples guide the foam over the harbor shelves. Dark damp shale, mossy drainage seams and a salt wrack line break up the bare ground beneath the terraces. Offshore waves and skiff navigation are unchanged.

```sh
node demos/infinite-frontier/capture-frostglass-harbor-tide-rims-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: worn stone underfoot

Over 1,800 beveled stone setts replace the perfectly flat paving quads. Two low slate gutters follow the existing lane; porch access, path heights and clearance remain the same.

```sh
node demos/infinite-frontier/capture-frostglass-harbor-worn-setts-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: woven signs in the harbor wind

Seven signs hang from off-lane cedar and iron fittings. The upper edge stays fixed while the cloth moves on the scene clock; the street layout and collision stay unchanged.

```sh
node demos/infinite-frontier/capture-frostglass-harbor-wind-cloth-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: the working buildings seen from the sea

The workshop backs now have recessed service openings, braced decks, rain strips, and shutters. The route still follows the same ground, and the seawall/sounding geometry is unchanged.

```sh
node demos/infinite-frontier/capture-frostglass-sea-facing-workshops-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: built edges on the harbor terraces

Four dry-ground masonry ribs and continuous raised coping give the retaining terraces an actual face and top edge. The skiff route, shore heights, and playable walk are unchanged.

```sh
node demos/infinite-frontier/capture-frostglass-battered-terraces-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: nets laid out by the tide

Four timber drying racks give the waterfront a working shoreline. The woven nets, floats, and braced frames are real geometry anchored beyond the walking lanes, not surface decals.

```sh
node demos/infinite-frontier/capture-frostglass-harbor-net-racks-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: working flues above the harbor roofs

Five roof-mounted workshop pots carry small, clock-driven smoke plumes into the sea breeze. The source is lightweight non-colliding scenery, and the native harbor route is unchanged.

```sh
node demos/infinite-frontier/capture-frostglass-harbor-roof-flues-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: broken strata on the outer harbor shoulder

Four weathered coastal shoulders replace a smooth crescent beyond the old harbor. Height and color changes stay on dry land above the quay; the street, low waterline and offshore hull route retain their grades.

```sh
node demos/infinite-frontier/capture-frostglass-battered-headlands-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```

### Frostglass: water outside the skiff

The water shader respects the moving skiff’s pitched and rolled hull, preventing the sea surface and reflections from rendering through the deck. Navigation and visible water outside the hull are unchanged.

```sh
node demos/infinite-frontier/capture-frostglass-skiff-dry-deck-native.mjs LOCAL_REVIEW_URL OUTPUT_DIR
```
