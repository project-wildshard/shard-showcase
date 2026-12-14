# Guild arrival trading courts

Open the signed town review with `?preset=wildshard-main-street-trading-courts`.
The approach to the survey gallery now passes a cloth exchange and a
weighing court at the joiners' side. The two roofs use different pitches,
colors and structures; tools and stock stay under the roofs rather than
on the main street. The courts use measured patches of original ground
with room to reach the original workfronts.

Edit `guild-arrival-courtyards.mjs` for both plans. The CPU checks support
and existing visible geometry before choosing each footprint. The
original road, walls and colliders are untouched. This is scenery, not a
new player interaction or public release.

```sh
node guild-arrival-courtyards-test.mjs
node capture-guild-arrival-courtyards.mjs REVIEW_URL OUT_DIRECTORY
```
