"""Build the zone review board's data from every merged REVIEW.md.

Usage: python3 build.py   (run from anywhere)
Writes board/data.json next to this file. index.html reads it.
"""
import json
import pathlib
import re

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parent  # support/zone-review
RUBRIC = ROOT / 'RUBRIC.md'

CATS = [
    ('G', 'Graphics'),
    ('W', 'Good zone, content, world'),
    ('M', 'Good and fun MMO'),
    ('A', 'Well animated, well detailed'),
    ('U', 'UI and HUD'),
    ('P', 'Polished, no slop'),
]


def criteria():
    """Criterion id -> text, from RUBRIC.md's tables (joining wrapped rows)."""
    out, last = {}, None
    for line in RUBRIC.read_text().splitlines():
        m = re.match(r'^\|\s*([GWMAUP]\d+)\s*\|\s*(.*?)\s*\|', line)
        if m:
            last = m.group(1)
            out[last] = m.group(2)
            continue
        m = re.match(r'^\|\s*\|\s*(.*?)\s*\|', line)
        if m and last and m.group(1):
            out[last] += ' ' + m.group(1)
            continue
        if not line.startswith('|'):
            last = None
    return out


def last_json(text):
    blocks = re.findall(r'```json\s*(\{.*?\})\s*```', text, re.S)
    return json.loads(blocks[-1]) if blocks else None


def main():
    crit = criteria()
    zones = []
    for review in sorted(ROOT.glob('*/REVIEW.md')):
        data = last_json(review.read_text())
        if not data:
            print('no JSON block in', review)
            continue
        data['folder'] = review.parent.name
        zones.append(data)
    out = {
        'categories': [{'id': c, 'name': n,
                        'criteria': [k for k in crit if k.startswith(c)]}
                       for c, n in CATS],
        'criteria': crit,
        'zones': zones,
    }
    (HERE / 'data.json').write_text(json.dumps(out, indent=1))
    print(f'{len(zones)} zones, {len(crit)} criteria -> board/data.json')


if __name__ == '__main__':
    main()
