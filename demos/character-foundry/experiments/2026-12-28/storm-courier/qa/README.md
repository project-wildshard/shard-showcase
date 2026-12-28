# Five-way clean-room QA

Generate the sheet from five actual rendered files:

```sh
python qa/board.py qa/<comparison-data>.json qa/five-way.jpg
```

The JSON object contains `title`, optional `subtitle` and `footer`, and five objects in `renders`. Each object needs `path` (relative to the JSON directory or absolute) and a unique `label`. Optional `technique` and `caption` wrap automatically. Optional `crop: [left, top, right, bottom]` uses fractions, or set `crop_units: "px"` for source pixels. The cropped image is contained without stretching. Default 3+2 centered layout; `--columns 5` makes a single strip. Keep captions candid and omit views an experiment did not render.

Inspect one or more GLB assets:

```sh
python qa/inspect_glb.py */*.glb --output qa/geometry-inventory.json
```

This checks finite decoded accessor values (including sparse, interleaved, and padded matrices), basic skin/animation and primitive shape constraints, index bounds, and degenerate TRIANGLES. It reports vertices per primitive, known triangle counts, skin/joint counts, morph counts, and animation channels. Draco and meshopt streams are not decoded. Embedded GLBs only; external buffers are flagged. Supports Python 3 with NumPy and Pillow (board). Optional `--validator /path/to/gltf_validator` adds a separately installed Khronos validation run; no validator is downloaded. This is not a visual QA pass, materials, animation-playback, watertightness, or formal glTF-conformance certification.

If a final Blender source has no head-and-shoulders render, work from the released blend and write only to this QA folder. Example: `blender -b 03-vrm/storm-courier-studio.blend -t 2 -P qa/capture_close.py -- qa/vrm-quarter.png --forward 1 --target 1.57`. This does not alter the source.

For the actual storm courier captions use `comparison.py --face FILE1 FILE2 FILE3 FILE4 FILE5 --full FILE1 FILE2 FILE3 FILE4 FILE5`, with candidate order 01–05. Pass optional `--face-angles` and `--full-angles` with five labels each. This writes both portable manifests and contact sheets. No images are emitted when required source views are missing.
