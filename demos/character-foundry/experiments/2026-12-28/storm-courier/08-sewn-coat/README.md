# 08: six-panel coat on the exact #03 Studio Courier, V2

Private technical fit proof, not visual approval. Only the coat and its trim were authored here: six torso pattern panels in one shared mesh, two inset sleeves, 72 welded armhole edges, continuous exact-rig skinning, fitted facing, cuffs and closures. The #03 body, face, 54 facial morphs, hair, pants, boots and original rust sash are retained. Bone count stayed 67. No new imported geometry.

## Reproduce

Keep this folder beside the existing 03-vrm source and retain the same private capture-runtime dependencies. Run OMP_NUM_THREADS=2 OPENBLAS_NUM_THREADS=2 blender -b -t 2 --factory-startup --python-exit-code 4 --python fit.py. This verifies source Body and Face position/morph digests, builds and tests the main shell, preserves the existing armature and renders the same three poses under the new PBR shader. Run node capture.cjs for the two pairs of 1200×1540 SwiftShader captures. The browser route is private and intercepted locally, with no server or publication.

## Known bounds

- Three sampled poses only. Zero BVH triangle overlaps between main shell and retained visible body skin or original sash pieces. 03's body had already hidden much of the covered skin, so no full-body or clinical cloth clearance claim.
- Runtime ordinary glTF via GLTFLoader, not a VRM/MToon round-trip. Both source and altered GLBs retained 54 face morph targets and 67 bones. Custom tile normal is applied to five cloth materials at runtime; the Blender procedural weave is not baked into this GLB.
- The reach pose moved sampled actual coat vertices up to 0.358 m. It is a rig/deformation check, not a motion retargeting demo.
- Neckline still shows jagged liner points, reaching cuff flares and waist/neck needs visual polish. The sash still has browser surface artifacts visible on both 03 and 08 even when the two cloth meshes no longer cross; likely legacy material/aliasing or sash self-overlap, not a claim of fully fixed sash rendering.

Source is the private #03 storm-courier-neutral.blend and storm-courier.glb. See 03-vrm/LICENSE-PROVENANCE.txt for that source's bases. No later technique changes or public deployment.
