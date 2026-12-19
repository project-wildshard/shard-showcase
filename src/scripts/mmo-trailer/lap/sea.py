#!/usr/bin/env python3
"""From under the sea its skin is the furthest thing overhead. sea.py <take folder> [height of the sea]

The depth of a take has no clear things in it, so with the lens under water it
shows palms and hills that the picture does not, and a border would cut along
them. This brings everything above the sea in to the sea's skin. lap-b.mjs runs
it after the manta's take; a second run changes nothing.
"""
import json
import sys
from math import radians, tan
from pathlib import Path

import numpy as np
from PIL import Image

take, sea = Path(sys.argv[1]), float(sys.argv[2]) if len(sys.argv) > 2 else 0.1
done = 0
for i, c in enumerate(json.loads((take / 'camera.json').read_text())['frames']):
    if c['p'][1] > sea:
        continue
    file = take / 'depth' / f'{i:05d}.png'
    a = np.array(Image.open(file))
    v = a[..., 0] * 256.0 + a[..., 1]
    z = np.where(v < 0.5, 4000.0, 2 ** (v / 65535 * 12) - 1)
    up = (1 - 2 * (np.arange(a.shape[0]) + 0.5) / a.shape[0]) * tan(radians(c['fov']) / 2)  # the lens is level
    skin = np.where(up > 1e-4, (sea - c['p'][1]) / np.maximum(up, 1e-4), 1e9)[:, None]
    z = np.where(skin < z, np.minimum(skin, 4000), z)
    n = np.clip(np.round(np.log2(z + 1) / 12 * 65535), 1, 65535).astype(int)
    n[z >= 4000] = 0
    a[..., 0], a[..., 1] = n >> 8, n & 255
    Image.fromarray(a).save(file, compress_level=1)
    done += 1
print(f'{take.name}: the sea over {done} frames')
