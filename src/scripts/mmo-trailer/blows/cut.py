#!/usr/bin/env python3
"""blows (frames 1962-2322 of the trailer, 360 frames): one attack through eight bodies.

  python3 src/scripts/mmo-trailer/blows/cut.py [--table]   (--table: print the frames, draw nothing)

reads the takes (record.mjs) and writes the shot's frames, the silent clip and
the board of the eight contacts. A blow has three beats of 18 frames or two, and
lands on the last beat line inside it; the body changes a little before its first
beat, in the air with the weapon raised: the one who springs up is cut to the
next, who comes down. For a few frames round the change the body is the spirit's light (the same play's own light layer).
"""
import argparse, json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../..'))
MT = os.path.join(ROOT, 'tmp/mmo-trailer')
TAKES, OUT, WORK = os.path.join(MT, 'mt14/takes'), os.path.join(MT, 'shots/blows'), os.path.join(MT, 'mt14')
EDIT = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'edit.json')))
HIT = 44  # the recorded frame a blow lands on (kit.js)
CONTACT = [sum(x['frames'] for x in EDIT['blows'][:i + 1]) - 18 for i in range(len(EDIT['blows']))]
FRAMES = sum(x['frames'] for x in EDIT['blows'])


def plan():
    """[(shot frame, zone, take frame, light 0..1, blow number)]"""
    b = EDIT['blows']
    cuts = [0] + [CONTACT[i] - b[i]['lead'] for i in range(1, len(b))] + [FRAMES]
    out = []
    for i, w in enumerate(b):
        for f in range(cuts[i], cuts[i + 1]):
            into, left = f - cuts[i], cuts[i + 1] - 1 - f
            k = 0
            if i and into < len(EDIT['in']): k = EDIT['in'][into]
            if i + 1 < len(b) and left < len(EDIT['out']): k = max(k, EDIT['out'][-1 - left])
            out.append((f, w['zone'], HIT + w.get('slip', 0) + f - CONTACT[i], k, i))
    return out, cuts


def draw(row):
    f, zone, t, k, _ = row
    im = Image.open(f'{TAKES}/{zone}/played/{t:05d}.jpg').convert('RGB')
    if k > 0:
        light = Image.open(f'{TAKES}/{zone}/light/{t:05d}.png').convert('RGBA')
        a = light.getchannel('A').point(lambda v: round(v * k))
        im.paste(light.convert('RGB'), (0, 0), a)
    im.save(f'{OUT}/{f:05d}.jpg', quality=95, subsampling=0)


def board(rows):
    """the frame of each contact, and six frames on: the blow and what it did"""
    b = EDIT['blows']; w, h = 960, 540
    im = Image.new('RGB', (w * 4, (h + 34) * 4), (16, 16, 18)); d = ImageDraw.Draw(im)
    for i, x in enumerate(b):
        c = CONTACT[i]
        for j, f in enumerate((c, c + 6)):
            X, Y = (i % 2 * 2 + j) * w, i // 2 * (h + 34)
            im.paste(Image.open(f'{OUT}/{f:05d}.jpg').resize((w, h), Image.LANCZOS), (X, Y + 34))
            d.text((X + 10, Y + 8), f"{i + 1}. {x['name']}  " + (f'contact, frame {f}' if j == 0 else f'frame {f}'), fill=(235, 235, 235), font_size=18)
    im.save(f'{WORK}/board.jpg', quality=90)


def table(cuts):
    for i, b in enumerate(EDIT['blows']):
        c = CONTACT[i]
        print(f"{i + 1} {b['zone']:13s} in {cuts[i]:3d}  swing {c - b['swing']:3d}  contact {c:3d}  out {cuts[i + 1] - 1:3d}")


def main():
    ap = argparse.ArgumentParser(description='Draws the 360 frames, blows.mp4 and board.jpg over the old ones.')
    ap.add_argument('--table', action='store_true', help='print the frames of each blow and draw nothing')
    args = ap.parse_args()
    rows, cuts = plan()
    if args.table: return table(cuts)
    missing = [f'{z}/{t:05d}' for _, z, t, _, _ in rows if not os.path.exists(f'{TAKES}/{z}/played/{t:05d}.jpg')]
    if missing: sys.exit(f'{len(missing)} recorded frames are missing, first {missing[0]}: run record.mjs; nothing drawn')
    os.makedirs(OUT, exist_ok=True)
    with ThreadPoolExecutor(6) as pool: list(pool.map(draw, rows))
    for n in os.listdir(OUT):
        if n.endswith('.jpg') and int(n[:5]) >= FRAMES: os.remove(os.path.join(OUT, n))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', f'{OUT}/%05d.jpg', '-c:v', 'libx264', '-crf', '15', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', f'{WORK}/blows.mp4'], check=True)
    board(rows); table(cuts)


if __name__ == '__main__':
    sys.exit(main())
