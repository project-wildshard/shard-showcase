#!/usr/bin/env python3
"""The contact sheet: a still of every layer of every room, and the fly-over stills.

  python3 sheet.py        reads and writes tmp/mmo-trailer/mt1
"""
from pathlib import Path

from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parents[4] / 'tmp/mmo-trailer/mt1'
TAKES = [('pine-hollow', 'sprint', 60), ('cratefall', 'zip', 20), ('signal-dunes', 'slide', 20), ('brasscap', 'gallop', 20),
         ('sky-reach', 'dive', 20), ('driftwood', 'manta', 15), ('nalati', 'herd', 20), ('mossgate', 'boar', 20)]
COLS = [('played', 'jpg'), ('light', 'png'), ('mask', 'png'), ('seen', 'png'), ('fly', 'jpg'), ('fly mask', 'png')]
W, H = 480, 270

sheet = Image.new('RGB', (W * len(COLS), (H + 18) * len(TAKES)))
pen = ImageDraw.Draw(sheet)
(OUT / 'fly').mkdir(exist_ok=True)
for y, (zone, take, n) in enumerate(TAKES):
    for x, (col, ext) in enumerate(COLS):
        f = OUT / zone / (f"fly/{'mask' if 'mask' in col else 'played'}/00002.{ext}" if col.startswith('fly') else f'{take}/{col}/{n:05d}.{ext}')
        pen.text((x * W + 6, y * (H + 18) + 3), f'{zone} {take}: {col}' if not col.startswith('fly') else f'{zone}: {col}', fill=(230, 230, 230))
        if not f.exists():
            continue
        im = Image.open(f).convert('RGB')
        sheet.paste(im.resize((W, H), Image.LANCZOS), (x * W, y * (H + 18) + 18))
        if col.startswith('fly'):
            name = OUT / 'fly' / (f'{zone}-mask.png' if 'mask' in col else f'{zone}.jpg')
            name.write_bytes(f.read_bytes())
sheet.save(OUT / 'sheet.jpg', quality=92)
print(OUT / 'sheet.jpg')
