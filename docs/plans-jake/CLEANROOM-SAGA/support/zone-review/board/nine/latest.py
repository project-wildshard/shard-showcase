"""The nine clean rooms at their newest round, with category and overall scores."""
import json
import pathlib

BOARD = pathlib.Path(__file__).resolve().parents[1]
D = json.loads((BOARD / 'data.json').read_text())
LATEST = ['cleanroom-cratefall-r4', 'cleanroom-mossgate-r3', 'cleanroom-brasscap-r3',
          'cleanroom-driftwood-r3', 'cleanroom-pine-hollow-r3', 'cleanroom-nalati-r2',
          'cleanroom-nine-dragon-r3', 'cleanroom-signal-dunes-r2', 'cleanroom-sky-reach-r2']
NAME = {'cleanroom-cratefall-r4': ('Cratefall', 'R4'), 'cleanroom-mossgate-r3': ('Mossgate Hollow', 'R3'),
        'cleanroom-brasscap-r3': ('Brasscap Mesa', 'R3'), 'cleanroom-driftwood-r3': ('Driftwood Isle', 'R3'),
        'cleanroom-pine-hollow-r3': ('Pine Hollow', 'R3'), 'cleanroom-nalati-r2': ('Nalati', 'R2'),
        'cleanroom-nine-dragon-r3': ('Nine Dragon', 'R3'), 'cleanroom-signal-dunes-r2': ('Signal Dunes', 'R2'),
        'cleanroom-sky-reach-r2': ('Sky Reach', 'R2')}
PREV = {'cleanroom-nine-dragon-r3': 6.79,
        'cleanroom-cratefall-r4': 7.02, 'cleanroom-mossgate-r3': 7.07, 'cleanroom-brasscap-r3': 6.82,
        'cleanroom-driftwood-r3': 6.68, 'cleanroom-pine-hollow-r3': 6.42,
        'cleanroom-signal-dunes-r2': 5.94, 'cleanroom-nalati-r2': 6.16,
        'cleanroom-sky-reach-r2': 5.84}


def rooms():
    out = []
    for f in LATEST:
        z = next(x for x in D['zones'] if x['folder'] == f)
        raw = {}
        for c in D['categories']:
            v = [z['scores'][k] for k in c['criteria'] if z['scores'].get(k) is not None]
            raw[c['id']] = sum(v) / len(v)
        cat = {k: round(v, 2) for k, v in raw.items()}
        name, rnd = NAME[f]
        out.append(dict(id=f, name=name, round=rnd, sha=z['sha'][:7], cat=cat,
                        overall=round(sum(raw.values()) / 6, 2), prev=PREV.get(f),
                        scores=z['scores'], opus=z['opus'], codex=z['codex'], notes=z['notes'],
                        verdict=z['verdict'], strengths=z['top_strengths'], gaps=z['top_gaps']))
    out.sort(key=lambda r: -r['overall'])
    return out


if __name__ == '__main__':
    for r in rooms():
        print(f"\n### {r['name']} {r['round']} {r['overall']} {r['cat']}")
        print('VERDICT:', r['verdict'])
        print('STRENGTHS:', ' | '.join(s[:160] for s in r['strengths'][:3]))
        print('GAPS:', ' | '.join(s[:160] for s in r['gaps'][:3]))
