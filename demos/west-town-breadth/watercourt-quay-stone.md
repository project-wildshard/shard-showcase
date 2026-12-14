# Watercourt after rain

The `wildshard-after-rain-watercourt` review stages the same scenery from
the canal to Range Gate with a continuous mineral finish on the walkable
quay. Large warm flags sit beside damp narrow courses. Darker moisture
gathers along the canal edge while worn cart lanes pick up fines. The
material shares world-space coordinates across the existing paving seams.

Edit `watercourt-quay-stone.mjs` to change stone sizes, color and weather.
No new road meshes, terrain, water physics or colliders are added. The
bridge, canal and above-grade details keep their materials.

```sh
node watercourt-quay-stone-test.mjs
node capture-watercourt-quay-stone.mjs REVIEW_URL OUT_DIRECTORY
```
