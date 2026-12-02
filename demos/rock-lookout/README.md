# Rock Lookout · Heather Shelf

Local art interpretation of the first W9b vista and the W12 rock
composition. The bench origin maps to the recorded W9b world pose
(−210, 16, 40), but the trail, cliff, foreground foliage, scaled distant
town, and both review cameras are staged art, not native placements.
No bench interaction, FINDS state, cave interior, or playable release.

The shelf joins a winding top mesh to shared rim vertices and
eighteen height tiers. Stepped fracture ribs add an uneven cliff face.
A separate lightweight fir shape has 80 triangles, with a small number
of existing higher-detail trees left closer to the camera. Plant
centres are set on measured top hits, not projected through the cliff.
The palette and noise are authored in `rock.mjs`, without baked textures.

With the same external Three.js and Chromium setup as
[Brasswick](../brasswick-plaza/README.md), also link
`demos/rock-lookout/node_modules` to the external dependency directory:

```sh
node --test demos/rock-lookout/rock.test.mjs
python -m http.server 5356 --bind 127.0.0.1
# Separate terminal, with CHROMIUM_BINARY set:
node demos/rock-lookout/capture.mjs \
  http://127.0.0.1:5356/demos/rock-lookout/ /tmp/rock-lookout
```

`?view=vista` faces town from the local path; `?view=shelf` shows
the cliff from outside. Both views are rendered at desktop and portrait
widths. The trail's 123 sampled rock-surface ray hits are not a native
collision test or a check of every prop's clearance.

### Windward Shelf foliage study

Use `?windward&view=path`, `vista`, or `sprays` for the W9b overlay.
Six golden gorse clumps and nine copperhead fescue clumps are placed on
the existing shelf. Their swept branch and folded blade meshes are
editable in `windward.mjs`; the two standalone GLBs use the root at ground
height. The existing shelf, bench and terrain are unmodified. Rebuild
with `bake-windward.mjs` and run `capture-windward.mjs URL OUTPUT_DIR`.
No native collision, procedural world generation, or physical device test.
