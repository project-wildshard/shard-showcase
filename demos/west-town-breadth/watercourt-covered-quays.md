# Watercourt covered quays

Open the existing west-town-breadth review with
`?preset=wildshard-watercourt-covered-quays`. This stages the original
canal, sluice and paired crossings with the planted banks and both ceramic
records, then gives the two quay fronts their own copper rain hoods. It
is an art preview, not a change to the published game.

Edit the plans in `watercourt-covered-quays.mjs`. Each hood's oak brackets
seek intact plaster/stone bearings on the original Watercourt facade; a
shorter bay is allowed when a full width doesn't fit. The roof is a series
of cambered standing-seam trays with an eave bead. Both hoods are
cantilevered: no posts or alterations to the bank, bridge, floor, route,
original wall meshes or gameplay colliders.

```sh
node watercourt-covered-quays-test.mjs
node working-watercourt-test.mjs --civic-joinery
node capture-watercourt-covered-quays.mjs REVIEW_URL OUT_DIRECTORY
```
