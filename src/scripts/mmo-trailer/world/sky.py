#!/usr/bin/env python3
"""Lays a room's sky out flat: twelve pictures from record.mjs <sheet> sky become
sky.png, 4096 x 1024: across, the compass from north by east; up, from 6 degrees
under the horizon (bottom) to straight overhead.   python3 sky.py <folder>"""
import json, sys
import numpy as np
from PIL import Image

dir = sys.argv[1]; W, H, LOW = 4096, 1024, -6.0
cams = json.load(open(f'{dir}/camera.json'))['frames']
az = (np.arange(W) + .5) / W * 2 * np.pi; el = np.radians(LOW + (90 - LOW) * (1 - (np.arange(H) + .5) / H))
A, E = np.meshgrid(az, el); D = np.stack([np.sin(A) * np.cos(E), np.sin(E), -np.cos(A) * np.cos(E)], -1)
out = np.zeros((H, W, 3)); weight = np.zeros((H, W, 1))
for i, c in enumerate(cams):
    pic = np.asarray(Image.open(f'{dir}/played/{i:05d}.jpg').convert('RGB')).astype(float); h, w = pic.shape[:2]
    x, y, z, s = c['q']; R = np.array([[1-2*(y*y+z*z), 2*(x*y-z*s), 2*(x*z+y*s)], [2*(x*y+z*s), 1-2*(x*x+z*z), 2*(y*z-x*s)], [2*(x*z-y*s), 2*(y*z+x*s), 1-2*(x*x+y*y)]])
    v = D @ R; t = np.tan(np.radians(c['fov'] / 2)); d = np.maximum(-v[..., 2], 1e-6); u = v[..., 0] / d / (t * w / h); k = v[..., 1] / d / t
    on = (v[..., 2] < 0) & (abs(u) < .99) & (abs(k) < .99); m = np.where(on, (1 - abs(u)) * (1 - abs(k)), 0)[..., None] ** 1.5
    px = np.clip((u * .5 + .5) * w - .5, 0, w - 1.001); py = np.clip((.5 - k * .5) * h - .5, 0, h - 1.001); a, b = px.astype(int), py.astype(int); fx, fy = (px - a)[..., None], (py - b)[..., None]
    q = (pic[b, a] * (1 - fx) + pic[b, a + 1] * fx) * (1 - fy) + (pic[b + 1, a] * (1 - fx) + pic[b + 1, a + 1] * fx) * fy
    out += q * m; weight += m
Image.fromarray(np.clip(out / np.maximum(weight, 1e-6) + .5, 0, 255).astype(np.uint8)).save(f'{dir}/sky.png'); print(f'{dir}/sky.png')
