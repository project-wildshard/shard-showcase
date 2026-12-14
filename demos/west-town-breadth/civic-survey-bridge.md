# Guild Survey Bridge

Use `?preset=wildshard-main-street-survey-bridge` to show this optional
art study. The covered survey gallery spans the road between the
existing Mercer and Joiners' buildings. Its shallow upswept copper
roof and timber braces frame the original road without altering the
building wall meshes, signed pavement, or collisions. It is scenery
only; the gallery is not an enterable upper route.

The source searches the original facade meshes for eight usable
bearings, then builds the span, framing, tiles and bronze fasteners
into four merged render groups.

```sh
node civic-survey-bridge-test.mjs
node capture-civic-survey-bridge.mjs REVIEW_URL OUT_DIRECTORY
```
