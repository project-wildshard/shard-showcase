"""Build board/briefs.json from every merged brief (briefs/<slug>-r<n>/BRIEF.md).

Usage: python3 briefs_json.py   (run from anywhere)
Keys each brief by the review row it answers: <slug>-r1 -> cleanroom-<slug>,
<slug>-r<n> -> cleanroom-<slug>-r<n>. index.html shows it in that row's panel.
"""
import json
import pathlib
import re

ZR = pathlib.Path(__file__).resolve().parent.parent
out = {}
for f in sorted((ZR / 'briefs').glob('*/BRIEF.md')):
    m = re.match(r'^(.*)-r(\d+)$', f.parent.name)
    slug, n = m.group(1), int(m.group(2))
    j = json.loads(re.findall(r'```json\s*(\{.*?\})\s*```', f.read_text(), re.S)[-1])
    key = f'cleanroom-{slug}' + (f'-r{n}' if n > 1 else '')
    out[key] = {'round': n, 'fix_first': j.get('fix_first', []),
                'borrows': j.get('borrows', []), 'projected': j.get('projected', {})}
(ZR / 'board' / 'briefs.json').write_text(json.dumps(out, indent=1) + '\n')
print(f'{len(out)} briefs -> board/briefs.json: {", ".join(out)}')
