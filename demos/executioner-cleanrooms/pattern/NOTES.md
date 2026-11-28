# Pattern cleanroom

Independent from-scratch costume/character study; no geometry or rig was copied from another Executioner attempt. Run in this directory with Blender 4.3:

```sh
blender -b -t 4 --python-exit-code 1 --python build.py
```

The approved reference was treated as a silhouette/material brief: tall narrow hooded figure, pale slotted ceramic mask, rust-red split cloth, fine neck chain, and iron concentrated in breast, shoulder, forearm and shin pieces. The cloth is not a blockout: each mantle/apron/coat/hood panel is a parametric sewn surface with tapered rest geometry, directional fold curves, thickened selvages and double-stitched hems. The apron carries a repeating diamond seam motif. Metal plates are separate overlapping forged forms with hand-set rivets and brighter rolled edges. This attempt intentionally favors a textile-first, asymmetric silhouette.

`attempt.glb` is the playable export. It uses the shared clean-room humanoid binding helper with the exact eight Forge Yard clips: Executioner Closed Guard, Stalk, Planted Strike and Return, Bellows Break, Hit, Defeat, Step Turn L and Step Turn R. Geometry is original and independently built; garment panels and armor pieces are bone-bound. Pass `-- --preview` to also render `pattern-beauty.png` in Blender. The default only writes the playable GLB. Use `-- --out /path/attempt.glb` to produce an isolated output for comparison.

Assumptions: front is -Y; world-up Z; actor should stand on z=0 and be approximately 1.98m tall. Staging lights/camera/floor are excluded from the GLB.

The second pass replaced separate hood pieces with one hanging textile shell, laid the pale brow above actual gaps between dark formed steel slats, and replaced each mitten with a palm, four tucked fingers and a thumb. The rest rig did not change.

The lower-leg pass drafts a narrow asymmetric boot from a series of cross sections instead of overlapping spheres. The greave is an open-back shaped plate with a separate raised edge. Run `node sole-sample.mjs attempt.glb` after the Forge Yard dependencies have been installed to measure the lowest oriented sole vertex through the six standing actions. It checks mesh geometry in exported bone poses; it is not a physics collision test.

A budget pass preserves the cut pattern sample grid and relaxes it instead of subdividing the whole tunic, mantle and skirt. The ignored GLB drops from 4,729,448 to 2,962,408 bytes and 96,664 to 64,096 triangles. All 432 animation channels retain identical time and value bytes; the rest rig, sampled sole clearances and local fight checks are unchanged. Run `node compare-clip-keys.mjs before.glb attempt.glb` to reproduce the animation comparison. These numbers describe exported geometry, not measured FPS.

The worn finish is baked as glTF vertex color in the undeformed costume coordinates. Rust wool varies in dye and darkens toward the hem; metal has restrained warm/cool variation and coarser roughness; the pale enamel and chain no longer use the polished prototype factors. This travels with the GLB rather than depending on Forge Yard shader code or external textures. The finish changes no position, rig, animation keys, or measured sole clearance. The reference image still has finer material breakup and more natural proportions.

In the formed-armor pass the little breast pieces were replaced by a continuous curved front shell and the metal shoulder by three distinct overlapping lames. The other shoulder has a capped felt sleeve and a short rust flap; the strap follows the breastplate in front, rather than cutting through its old surface. Vertex color still travels with the GLB. All 432 animation channels and the six sampled upright sole minima remain exact; desktop and emulated-touch local spar passed.
