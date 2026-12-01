"""Make a room's standalone copy of its round-1 brief (ZR9).

Usage: python3 room_copy.py <slug> <out.md>

Drops every **Source** paragraph, the "Where the drafts differed"
section and the JSON block, then refuses (exit 1) if anything left
names another room, an engine zone, this repo or a plan or ask id.
"""
import pathlib
import re
import sys

ZR = pathlib.Path(__file__).resolve().parent.parent
ROOMS = ['Cratefall', 'Signal Dunes', 'Nalati', 'Sky Reach', 'Driftwood',
         'Pine Hollow', 'Nine Dragon', 'Mossgate', 'Brasscap']
NAMES = {'cratefall': 'Cratefall', 'signal-dunes': 'Signal Dunes', 'nalati': 'Nalati',
         'sky-reach': 'Sky Reach', 'driftwood': 'Driftwood', 'pine-hollow': 'Pine Hollow',
         'nine-dragon': 'Nine Dragon', 'mossgate': 'Mossgate', 'brasscap': 'Brasscap'}


def strip(text):
    out, skip = [], False
    lines = text.splitlines()
    i = 0
    while i < len(lines):
        ln = lines[i]
        if re.match(r'^## (\d+\.\s*)?Where the drafts differed', ln):
            # drop to the next level-2 heading or the end
            i += 1
            while i < len(lines) and not lines[i].startswith('## '):
                i += 1
            continue
        if ln.startswith('```json'):
            i += 1
            while i < len(lines) and not lines[i].startswith('```'):
                i += 1
            i += 1
            continue
        if re.match(r'^\s*(- )?\*\*Source', ln):
            # a Source paragraph runs to the next blank line followed by a
            # heading, a **Build or another bold lead, or a new list item
            i += 1
            while i < len(lines):
                nxt = lines[i]
                if nxt.startswith('#') or re.match(r'^\s*(- )?\*\*(Build|Check|Source)', nxt):
                    break
                if nxt.strip() == '' and i + 1 < len(lines) and (
                        lines[i + 1].startswith('#') or lines[i + 1].startswith('**')
                        or lines[i + 1].startswith('- ') or re.match(r'^\d+\. ', lines[i + 1])):
                    break
                i += 1
            continue
        out.append(ln)
        i += 1
    t = '\n'.join(out)
    # paths into the review's home become the room's own copy
    t = re.sub(r'`?(cleanroom|wildshard)-[a-z-]+/REVIEW\.md`?', '`REVIEW-R1.md`', t)
    t = re.sub(r'\s*\(from `?opus\.md`? and `?codex\.md`?\)', '', t)
    t = re.sub(r'`?(opus|codex)\.md`?', 'its draft', t)
    t = re.sub(r'\n{3,}', '\n\n', t).rstrip() + '\n'
    return t


def check(slug, t):
    own = NAMES[slug]
    bad = []
    for r in ROOMS:
        if r != own and re.search(re.escape(r), t, re.I):
            bad.append(r)
    for pat in [r'wildshard', r'shard-showcase', r'kitchen sink', r'\(engine\)',
                r'catalogue', r'\bZR\d+', r'\bA2[0-9]\b', r'\bD\d{2}\b', r'tmp/zone-review',
                r'docs/plans', r'support/', r'(?<!-R1)\bREVIEW\.md', r'\b(opus|codex)\.md',
                r'game-demos/(?!' + slug + r')']:
        for m in re.finditer(pat, t, re.I):
            line = t[:m.start()].count('\n') + 1
            bad.append(f'{m.group(0)} (line {line})')
    return bad


if __name__ == '__main__':
    slug, outp = sys.argv[1], sys.argv[2]
    src = (ZR / 'briefs' / f'{slug}-r1' / 'BRIEF.md').read_text()
    t = strip(src)
    bad = check(slug, t)
    pathlib.Path(outp).write_text(t)
    if bad:
        print(f'{slug}: {len(bad)} leftovers:', '; '.join(bad[:40]))
        sys.exit(1)
    print(f'{slug}: clean, {len(t.splitlines())} lines')
