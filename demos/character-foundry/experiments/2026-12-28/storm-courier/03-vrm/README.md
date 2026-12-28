# Storm Courier — 03 VRM clean room

Original adult stylized courier design, separate from existing Foundry identities. Adapted from **Base_Male** by VRoid Project (pixiv Inc.), **CC0 1.0**, using Linux Blender without VRoid Studio. The base supplies anime topology, weights, facial shapes, trousers and shoes. Original authored changes: jaw/brow/nose sculpt across all morphs, warm amber eye texture, layered dark swept sculpted locks with one pale lock, fitted indigo weather shell and capped proximal arm blends, ivory fold collar, forged brass closures, rust waist sash and tails. Uniform shirt, tie and generic scalp removed; the base's remaining trousers and shoes are material changes, not new designs.

- License authority: https://vroid.pixiv.help/hc/en-us/articles/4402614652569 ; exact file metadata repeats CC0, author VRoid Project. Public mirror https://handy.moe/3d/files/base-male.vrm ; baseline SHA in `SHA256SUMS`.
- `storm-courier-neutral.blend` editable original construction and rig. `storm-courier.glb` preserves skin and facial morphs, conventional PBR. `storm-courier.vrm` adds VRM1 +Z orientation, native human-bone/face-expression mapping, source-specific restrictive study metadata (not applied to upstream CC0 base), separate MToon runtime materials. No audio.
- `vrm-*.png` are real local Chromium SwiftShader gameplay-client-type captures using pixiv Three VRM 3.4.5; dark polygon articulation is not final gameplay art. No claim these images are a game capture. `vrm-qa.log`: real local VRM parse, MToon attachment, one manual arm pose, one full blink morph. Not a walk/layering/physics or game-compatibility pass.
- Remaining quality issues: little texture variety across coat, stylized pencil-edge seams/light bore on collar and wrist in some views, stock lower garments and slab footwear; the dark close-tone lights flatten some hair locks. Rerun contact checks in reaching/walking before integrating. No cloth/spring solve.

## Reproduction
1. Download the CC0 baseline URL above as `base-male.vrm` after checking its digest, symlink it to `base-male.glb` for the native importer's filename check.
2. In the archive folder: `blender -b -t 2 -P courier.py`; `python export-vrm.py >validation.json`.
3. For preview confirmation, use local Three r187, pixiv three-vrm 3.4.5, Playwright and Chromium/SwiftShader. Serve `run-local.html`, the VRM, and pinned modules at loopback only. `capture.cjs` is the run script, with the environment-specific Chromium/Playwright paths configurable. Do not treat the Blender/Cycles screenshot as an exact MToon render.

References: https://github.com/pixiv/three-vrm ; https://vrm.dev/en/vrm/gltf/vrm10_details/
