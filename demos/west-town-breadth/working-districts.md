# Wildshard regional art previews

Open `demos/west-town-breadth/` through the repository's local preview server.
Choose one of these queries. These are authoring previews, not releases.

| Query | View |
| --- | --- |
| `?preset=civic-market-reveal` | Continuous staged walk from Main Street to the Pump House, with synchronized awnings and water. Add `&autoplay-reveal` for a 19-second replay. |
| `?preset=west-junction` | Camera inspection of the reservoir, filtration courts and lift. |
| `?preset=park-nursery-walk` | Staged Park Road walk through the growing area and planted conservatory. |
| `?preset=north-stable-workgrounds` | Playable original path beside the paddock and renovated Stable Road frontage. |
| `?preset=north-oval-workgrounds` | Original signed riding oval and restored infield meadows. |
| `?preset=range-exercise-grounds` | Staged 98 m walk from Range Gate past the planted commons, original paving, and exercise fields. |
| `?preset=shardbreak-watershed` | Staged East Road approach through the forest floor, wooded cliffs and animated spillways and ponds to the closed pass. |
| `?preset=shardbreak-ironwash-reveal` | Native 87.23 m staged walk from East Gate to the closed pass, with rooted trees, the worn roadbed, weathered aqueduct and animated spillways. |

To capture evidence against your own local server, run
`node demos/west-town-breadth/capture-wildshard-working-districts.mjs URL OUTPUT`.
The script checks the district entries, their original route samples, and
the stable preview controls. It does not deploy or modify a saved game.

Add `&watercourse-hanging-gardens` to the Civic preview to see the wall-seated
ceramic troughs without changing the native route.

Add `&civic-reveal-directional-light` to try the fixed afternoon direction
instead of the tracking review light. This is opt-in; frame rate and mobile
GPU cost are not validated.

Add `&east-road-coppice-canopy` to the Shardbreak preview for the near-road
tree groves. The original road, terrain and collision layout stay unchanged.

Add `&east-road-shoulder-stonework` for the Shardbreak road dressing. It
keeps the signed road mesh and grade, mixing washed clay, driven shale,
and exposed gravel across the original surface. The irregular roadside
setts are placed against the native terrain, away from the route.

Add `&braided-weir-weathered-masonry` to compare water-stained and dry
stone on the existing Braided Weir aqueduct. The masonry courses and
original crossing remain unchanged.

For a reproducible native East recording, pass the local named URL and an
output directory to `capture-shardbreak-continuous-walk.mjs`. It records 128
real 800×450 canvas samples across the original camera route. This is a
scenery preview, not a device performance test or a playable release.

Add `&shardbreak-gallery-weather-hoods` for the four sheltered cliff
galleries. These fitted copper-and-chestnut hoods are scenery above the
road; the original rock openings and both spillways remain visible.

Add `&shardbreak-long-shadow-hour` for a lower side sun on the named East
reveal. The regular scene stays unchanged. Browser comparison uses one
existing directional light, no added effects pass, and the same native path.

Add `&east-road-watercatch-runnels` to see moving runoff in three fitted,
off-road stone catchways. Native grade, road, and collision remain untouched.

`?preset=shardbreak-ironwash-sidelight` combines the named East route,
cliff gallery roofs, and the lower side sun. Pass this URL with the
additional flag `&shardbreak-fixed-proof-shadow` to
`capture-shardbreak-side-lit-walk.mjs` for the reproducible route capture.
The fixed shadow flag stays opt-in and does not change gameplay by default.

Add `&park-nursery-shelter-courts` to compare the two new shade courts
beyond the Park greenhouse. Their planters and roofs sit around the native
route; they do not change the glass or block the original doorways.

Add `&park-nursery-back-garden-woods` for four low terraces and 12 grounded
broadleaf silhouettes beyond the new shade courts. The glasshouse,
existing foreground orchard, and original native Park path stay intact.

Add `&stable-saddle-gate-arch` to the North Stable preview for the curved
wooden roof spanning the existing paddock threshold. The two stock
limestone piers, native track, rails, and 5.627 m of measured visual headroom
are retained. No new gameplay collider is installed.

`?preset=park-growing-court-reveal` frames the existing greenhouse walk
with the two shade courts, 12 native-grounded broadleaf trees, and four
garden banks. The staged film starts one camera sample inside the route
to avoid the legacy bank filling its opening frame. The original Park
walk layout and gameplay are unchanged.

With the North Stable gate enabled, add `&stable-north-field-service-houses`
for two off-road work shelters with visible forage and tack. They keep the
existing training lanes and both original piers intact.
