# Foundry Executioner: five paths, one editable actor

**Keep hand-authored Blender topology and the final rig.** Use the reconstruction as a proportion reference, and selectively add material texture in the runtime. Do not merge any reconstructed surface into the final character or move the entire asset to an image atlas or a generated Three.js shape. The asset is an in-progress local spar, not a production quality sign-off.

| Path | What the comparison showed | Decision |
| --- | --- | --- |
| Authored sculpt | Gray matched study: 243 px tall at desktop distance. Cloth, boots and visor stayed separate. The first pose and rigid contours still read as a mannequin. | Keep independent geometry and edit the forms. |
| Local image-to-mesh | Same light, camera and clay, 241.1 px tall. Shoulder mass and relaxed adult proportions were useful; skirt, fingers and mask fused. Poses weren't identical. | Reference only. |
| Hybrid fit | Fits landmarks to the authored mesh and rig. Same distance at 243 px; fuller upper back visible in profile without replacing the clean shapes. | Keep measured proportion guidance, not a mesh union. |
| 1024² PBR atlas | Same hybrid pose and stage, three real texture maps, ~3.36 MB static GLB versus ~1.15 MB static vertex/procedural. Better broad breakup than plain vertex color but no animated or device result from that bake. | Reserve selective baked textures for high-value surfaces rather than globally changing the format. |
| Three.js procedural finish | Same mesh and cameras for dense versus localized wear. Dense pitting exaggerated the whole plate. The localized method keeps cloth and steel distinct without stocking a new texture atlas. | Use restrained material accents on the authored asset; don't procedurally build the character. |

Proofs: [shape](../../demos/executioner-look/compare-proof.json), [hybrid](../../demos/executioner-look/hybrid-proof.json), [maps](../../demos/executioner-look/material-proof.json) and [wear](../../demos/executioner-look/wear-proof.json). These were static comparisons, not validation of the finished rig. The current [editable rig and weighted combat comparison](2026-11-28-executioner-weighted-bellows.md) are separate evidence.

The actual local spar exposes the remaining problems: cloth-to-armor junctions and hand poses read more cleanly in an inspection render than at the gameplay distance; the prototype yard and rival framing still flatten the silhouette. Spend the next polish time on strong forms and readable transitions in motion. Compare at the same camera and pose where possible. Do not substitute a studio render or concept for the playable view. Keep timed touch distinct from physical phone performance and keep source files editable.
