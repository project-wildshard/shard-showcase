# The east orchard windbreak

Open `?preset=park-east-orchard` for the existing nursery walk, with
two irregular bands of procedural hardwoods outside its field edge.
Compare with `?preset=park-orchard-sunbreak` to isolate the grove.

The trunks, spreading limbs and reusable instanced leaf mesh live in
`park-east-orchard-windbreak.mjs`. Each crown is seeded separately; the
original signed ground and tree setbacks are checked before construction.
This is scenery only: no additional colliders and no changes to Park's
walkway, greenhouse, drainage or original player route.

`node park-east-orchard-windbreak-test.mjs` verifies the original floor
samples and tree seats. `capture-park-east-orchard-windbreak.mjs`
compares the six matched views from the native preview.
