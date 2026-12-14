# Park orchard rainfolds

Open `?preset=park-orchard-rainfolds` to see the existing 51.44 m native
walk beside the new planted terraces, or compare with
`?preset=park-growing-court-reveal`. The original paving, grade,
glasshouse and playable collision remain unchanged.

`park-orchard-terrain-folds.mjs` builds five irregular rows of broken
stone, recessed soil and small groundcovers on surveyed native grade.
Its positions follow the existing camera path but leave a measured buffer
along the original footway. Unsafe seats are omitted rather than moving
the path or masking the native terrain.

Run `node park-orchard-terrain-folds-test.mjs` for the original-source
geometry check, and `node capture-park-orchard-terrain-folds.mjs "$URL" "$OUT"`
for six before/after scene views from the running Three.js preview.
