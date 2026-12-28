# Storm Courier / 01 Topology-first prototype
Private independently authored original adult male stylized hero, no existing Alphen, game meshes, Humanoit bodies, or downloaded asset materials. Build is a set of Blender Python-authored cages and hand-defined sections with articulated cheek/eye planes, 15+ independent layered tapered hair masses, one pale lock, a split lapel and indigo outfit with continuous welded trouser crotch. Eyelids/iris are built surfaces/separate shader parts, not a generated face card. Skin face planes use a vertex color attribute rather than a baked camera shadow.

- `blender -b -t 2 -P build.py` makes the blend and static native GLB.
- `COURIER_PCT=100 COURIER_SAMPLES=104 blender -b storm-courier-cage.blend -t 2 -P capture.py -- all` makes matched orbit/full reference renders on the same generic studio stage (not gameplay). This Blender build lacks OIDN, so it accumulates samples without denoise.
- `python check.py storm-courier-clay.glb` checks header, index range, finite positions/normals and counts. This is not a Khronos/browser compatibility run; no rig or animation yet, static only.
- Editable stage; not AAA-approved. Focus next on connected shoulder/sleeve and collar seams, more expressive lower face/mouth corners, finer hair cap transitions, fewer primitives and deformation tests.
- Inspiration for process, no copying: Arc System Works GDC 2015 by Junya C. Motomura, https://media.gdcvault.com/gdc2015/presentations/Motomura_Junya_GuiltyGearXrd.pdf
