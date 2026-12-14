# Civic shade and water

This is the existing `civic-after-rain` art walk with denser civic plane
crowns and a connected mineral finish into Pump House. Review at
`?preset=civic-shade-and-water`. The original planters, walking path,
bridge, water, mechanics and physical collision are unchanged.

The two trees are variations on the original procedural plane: asymmetric
branches, exposed roots and several distinct tiers of small leaves.
`civic-court-planes.mjs` selects the original or mature crown at the same
surveyed centres. Stonework in `civic-pump-masonry.mjs` uses a single
waterline in world space across the canal and room; materials are
reversible and no extra meshes or render passes are needed for the finish.

`node capture-civic-shade-water.mjs "$URL" "$OUT"` compares matching camera
positions with the original trees and dry masonry, then with the new
shade and waterline. The 87.46 m native route still reaches the sluice.
