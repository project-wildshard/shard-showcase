# Pattern cleanroom

Independent from-scratch costume/character study; no geometry or rig was copied from another Executioner attempt. Built by `python3` with Blender 4.3 via:

```sh
blender -b -t 8 --python build.py
```

The approved reference was treated as a silhouette/material brief: tall narrow hooded figure, pale slotted ceramic mask, rust-red split cloth, fine neck chain, and iron concentrated in breast, shoulder, forearm and shin pieces. The cloth is not a blockout: each mantle/apron/coat/hood panel is a parametric sewn surface with tapered rest geometry, directional fold curves, thickened selvages and double-stitched hems. The apron carries a repeating diamond seam motif. Metal plates are separate overlapping forged forms with hand-set rivets and brighter rolled edges. This attempt intentionally favors a textile-first, asymmetric silhouette.

`attempt.glb` is the playable export. It uses the shared clean-room humanoid binding helper with the exact eight Forge Yard clips: Executioner Closed Guard, Stalk, Planted Strike and Return, Bellows Break, Hit, Defeat, Step Turn L and Step Turn R. Geometry is original and independently built; garment panels and armor pieces are bone-bound. `pattern-beauty.png` is a real Blender render from the guarded pose for review. To adjust/export, rerun `build.py`. Render is intentionally modest resolution for headless software-render budget.

Assumptions: front is -Y; world-up Z; actor should stand on z=0 and be approximately 1.98m tall. Staging lights/camera/floor are excluded from the GLB.
