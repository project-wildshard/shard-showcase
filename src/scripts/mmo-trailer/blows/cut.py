#!/usr/bin/env python3
"""blows (frames 1962-2322 of the trailer, 360 frames): five fights, each a small scene.

  python3 src/scripts/mmo-trailer/blows/cut.py [--table]   (--table: print the frames, draw nothing)

reads the takes (record.mjs) and writes the shot's frames, the silent clip and
the board. A fight has four beats (72 frames) and is one play seen by three or
four cameras, cut on the half beats named in edit.json (the takes hold the
lenses themselves). The blow lands on the last beat line inside it and is held
for one frame more, the picture knocked a little; a beat of what it did follows.
At the change of fights the old hero goes out, and the new one comes in, as the
spirit's light (the same play's own light layer).
"""
import argparse, json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../..'))
MT = os.path.join(ROOT, 'tmp/mmo-trailer')
TAKES, OUT, WORK = os.path.join(MT, 'mt14/takes'), os.path.join(MT, 'shots/blows'), os.path.join(MT, 'mt14')
EDIT = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'edit.json')))
LEAD, FIGHT, CONTACT, HOLD = 6, 72, 54, 1  # recorded frames before a fight; its length; where the blow lands; how long it is held (kit.js)
FRAMES = FIGHT * len(EDIT['fights'])


def plan():
    """[(shot frame, zone, take frame, light 0..1, held)]"""
    out, into, left = [], EDIT['in'], EDIT['out']
    for i, w in enumerate(EDIT['fights']):
        for f in range(FIGHT):
            k = into[f] if i and f < len(into) else 0
            if i + 1 < len(EDIT['fights']) and f >= FIGHT - len(left): k = left[f - FIGHT]
            held = CONTACT < f <= CONTACT + HOLD
            out.append((i * FIGHT + f, w['zone'], LEAD + (CONTACT if held else f if f <= CONTACT else f - HOLD), k, held))
    return out


def draw(row):
    f, zone, t, k, held = row
    im = Image.open(f'{TAKES}/{zone}/played/{t:05d}.jpg').convert('RGB')
    if k > 0:
        light = Image.open(f'{TAKES}/{zone}/light/{t:05d}.png').convert('RGBA')
        a = light.getchannel('A').point(lambda v: round(v * k))
        im.paste(light.convert('RGB'), (0, 0), a)
    if held:  # the same picture, struck: a thirtieth larger and thrown up and back
        w, h = im.size
        im = im.transform(im.size, Image.AFFINE, (0.965, 0, 0.026 * w, 0, 0.965, 0.006 * h), Image.BICUBIC)
    im.save(f'{OUT}/{f:05d}.jpg', quality=95, subsampling=0)


def stills(x):
    """a picture from each camera, the contact and the end"""
    c = [0] + x['cuts'] + [FIGHT]
    return [c[1] - 5, c[2] - 8, CONTACT, CONTACT + 4, FIGHT - 4]


def board():
    w, h, b = 768, 432, EDIT['fights']
    im = Image.new('RGB', (w * 5, (h + 30) * len(b)), (16, 16, 18)); d = ImageDraw.Draw(im)
    for i, x in enumerate(b):
        for j, f in enumerate(stills(x)):
            X, Y, g = j * w, i * (h + 30), i * FIGHT + f
            im.paste(Image.open(f'{OUT}/{g:05d}.jpg').resize((w, h), Image.LANCZOS), (X, Y + 30))
            d.text((X + 10, Y + 6), (x['name'] + '  ' if j == 0 else '') + f'frame {g}' + (' contact' if f == CONTACT else ''), fill=(235, 235, 235), font_size=16)
    im.save(f'{WORK}/board.jpg', quality=88)


def table():
    print('fight         in   cameras cut at      contact  hero lands  boss down  out')
    for i, x in enumerate(EDIT['fights']):
        o = i * FIGHT; at = lambda v: '-' if v is None else str(o + v)
        print(f"{x['zone']:12s} {o:3d}   {' '.join(at(c) for c in x['cuts']):18s}  {at(CONTACT):7s}  {at(x['lands']):10s}  {at(x['down']):9s}  {o + FIGHT - 1}")


def main():
    ap = argparse.ArgumentParser(description='Draws the 360 frames, blows.mp4 and board.jpg over the old ones.')
    ap.add_argument('--table', action='store_true', help='print the frames of each fight and draw nothing')
    args = ap.parse_args()
    rows = plan()
    if args.table: return table()
    missing = [f'{z}/{t:05d}' for _, z, t, _, _ in rows if not os.path.exists(f'{TAKES}/{z}/played/{t:05d}.jpg')]
    if missing: sys.exit(f'{len(missing)} recorded frames are missing, first {missing[0]}: run record.mjs; nothing drawn')
    os.makedirs(OUT, exist_ok=True)
    with ThreadPoolExecutor(6) as pool: list(pool.map(draw, rows))
    for n in os.listdir(OUT):
        if n.endswith('.jpg') and int(n[:5]) >= FRAMES: os.remove(os.path.join(OUT, n))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{OUT}/%05d.jpg', '-c:v', 'libx264', '-crf', '15', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', f'{WORK}/blows.mp4'], check=True)
    board(); table()


if __name__ == '__main__':
    sys.exit(main())
