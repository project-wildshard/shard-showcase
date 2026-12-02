# Aldersill First Light

A non-combat atmosphere pass for the Aldersill Creek bridge between The Rock and W5a Hover Park. The archived launch walls, original Aldersill trail, bridge, milepost, channel and travel surface stay in place. The base browser study now exposes an opt-in scene hook; its original entrypoint still runs without the new effects.

- **WSC-PROP-144: Alder flag iris** – a 1.44 m editable clump with 31 folded leaves and four six-petal yellow flowers. Each flower combines three drooping falls, three upright standards and fine throat veins. The standalone GLB is 141,016 bytes and 4,956 triangles. Thirty-two instances dress the creek margins, not the deck.
- **WSC-VFX-002: Aldersill dawn drift** – six translucent, terrain-shaped layers of world-space fog noise, plus 100 backlit drifting seed motes in one point draw. This runs only as a browser art demonstration. It has no native gameplay, weather or physics integration.

The exact existing bridge/support files are pinned by SHA-256. Original geometry still returns 1,890 floor samples and 63 seam pairs. The nearest sampled iris bounding-box corner is 2.752 m from the sampled path centerline, and all 360 new low clearance rays miss the iris meshes.

To reproduce, use the Three, Playwright, Chromium and local HTTP setup documented in [Siltlock Bend](../siltlock-bend/README.md). Run `bake.mjs` before `capture.mjs`. The demo accepts `?view=stream|deck|park`; use `&t=1.56` for a frozen screenshot. Without explicit time the effect advances unless the browser prefers reduced motion. The renderer proves different times produce different image bytes and repeating a time gives identical bytes. `capture-motion.mjs` writes 48 real browser frames at 12 fps, which can be encoded into a four-second preview with:

```sh
ffmpeg -framerate 12 -i /tmp/first-light-frames/%03d.png -c:v libx264 -crf 21 -pix_fmt yuv420p -movflags +faststart -an /tmp/aldersill-first-light.mp4
```
