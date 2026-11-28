# Forged Warden: orthogonal silhouette reconstruction

An independently drawn Executioner variant. The approved visual concept informs the pale brow, blackened plate, offset shoulder armor and russet split drape; no pixels from that concept are embedded. This build reads no old enemy, image-to-mesh result, or other cleanroom's assets.

`build.py` records two manually calibrated perpendicular silhouette polygons for each hard or padded form. It intersects the signed silhouettes, resolves unobserved corners with a rounded cross-section constraint, and triangulates the resulting implicit surface with marching tetrahedra. Smooth normals and silhouette-preserving triangle reduction remove the internal sample grid. Tailored cloth, grill, seams, and individual digits are separately authored. Joints and placements are specific to this build; animation clips use the shared action harness. This is a local visual/animation prototype, not production art or a published game.

From the repository root with Blender 4.3:

```sh
blender -b -t 6 --python-exit-code 7 --python demos/executioner-cleanrooms/visual-hull/build.py -- /absolute/path/attempt.glb --preview
```

Omit `--preview` to build only the skinned GLB. The optional JPG is a neutral rest-pose studio render of the same generated geometry and materials; it is not a runtime capture. For local sparring, generate at this directory's ignored `attempt.glb` and open the Forge Yard cleanroom selector `?study=executioner&attempt=visual-hull&hero=work-armor`.
