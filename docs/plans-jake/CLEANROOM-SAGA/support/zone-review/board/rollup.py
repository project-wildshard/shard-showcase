"""Generate ZR6 pair pages and the ZR7 catalogue from the merged reviews.

Hand-written parts (TAKES, OUTSIDE, ENGINE) live in rollup_hand.py. Run after build.py.
"""
import json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from rollup_hand import TAKES, OUTSIDE, ENGINE, CAT_NOTES

ZR = pathlib.Path('/Users/raynos/projects/games/wildshard/shard-showcase/docs/plans-jake/CLEANROOM-SAGA/support/zone-review')
d = json.loads((ZR / 'board/data.json').read_text())


def base(folder):
    """'cleanroom-cratefall-r3' -> ('cleanroom-cratefall', 3); no suffix is round 1."""
    m = re.match(r'^(.*?)(?:-r(\d+))?$', folder)
    return m.group(1), int(m.group(2) or 1)


# ZR14: the catalogue and pairs count one review per zone, its newest round;
# the board keeps every round as its own row
_latest = {}
for _z in d['zones']:
    _b, _r = base(_z['folder'])
    if _b not in _latest or _r > base(_latest[_b]['folder'])[1]:
        _latest[_b] = _z
SUPERSEDED = sorted(z['folder'] for z in d['zones'] if _latest[base(z['folder'])[0]] is not z)
d['zones'] = list(_latest.values())
Z = {z['folder']: z for z in d['zones']}
NAME = {'cratefall': 'Cratefall', 'nalati': 'Nalati', 'nine-dragon': 'Nine Dragon',
        'signal-dunes': 'Signal Dunes', 'sky-reach': 'Sky Reach', 'driftwood': 'Driftwood',
        'mossgate': 'Mossgate', 'pine-hollow': 'Pine Hollow', 'brasscap': 'Brasscap'}


def label(folder):
    b, r = base(folder)
    side, slug = b.split('-', 1)
    n = NAME[slug] + (f' R{r}' if r > 1 else '')
    if slug in ('nalati', 'nine-dragon', 'driftwood', 'pine-hollow'):
        return n + (' (engine)' if side == 'wildshard' else ' (clean room)')
    return n


def short(name, n):
    return name if len(name) <= n else name[:n - 1].rstrip() + '…'


def cat_scores(z):
    out = {}
    for c in d['categories']:
        v = [z['scores'][k] for k in c['criteria'] if z['scores'][k] is not None]
        out[c['id']] = sum(v) / len(v)
    out['all'] = sum(out[c['id']] for c in d['categories']) / 6
    return out


def crit_name(k):
    return d['criteria'][k].split(':')[0]


def first_sentences(s, n=2):
    parts = s.replace('e.g. ', 'e.g. ').split('. ')
    out = '. '.join(parts[:n]).strip()
    if not out.endswith('.'):
        out += '.'
    return out.replace(' ', ' ')


HEAD = '> Written by: Claude\n\n'

# ---------- ZR6 pairs ----------
pairs_dir = ZR / 'pairs'
pairs_dir.mkdir(exist_ok=True)
for slug in ['pine-hollow', 'driftwood', 'nalati', 'nine-dragon']:
    cr, ws = _latest['cleanroom-' + slug], _latest['wildshard-' + slug]
    cc, wc = cat_scores(cr), cat_scores(ws)
    n = NAME[slug]
    lines = [f'# {n}: engine zone against clean room', '', HEAD.rstrip(), '',
             f'ZR6 of the [zone review plan](../../../2026-11-30-opus-zone-review-PLAN.md).',
             f'Both sides from their merged reviews: the clean room at `{cr["sha"][:7]}`',
             f'([review](../{cr["folder"]}/REVIEW.md)), the engine zone at `{ws["sha"][:7]}`',
             f'([review](../wildshard-{slug}/REVIEW.md)). A lead is a gap of 1 or more.',
             '', TAKES[slug].strip(), '',
             '## By category', '',
             '| Category                       | Clean | Engine | Lead   |',
             '|--------------------------------|------:|-------:|--------|']
    for c in d['categories']:
        a, b = cc[c['id']], wc[c['id']]
        lead = 'clean' if a - b >= 0.5 else 'engine' if b - a >= 0.5 else 'level'
        lines.append(f"| {c['id']} {short(c['name'], 28):28} | {a:5.2f} | {b:6.2f} | {lead:6} |")
    lines.append(f"| {'Overall':30} | {cc['all']:5.2f} | {wc['all']:6.2f} | {'clean' if cc['all'] > wc['all'] else 'engine':6} |")
    wins_ws, wins_cr, ties = [], [], []
    rows = []
    for c in d['categories']:
        for k in c['criteria']:
            a, b = cr['scores'][k], ws['scores'][k]
            if a is None or b is None:
                lead = '?'
            elif b - a >= 1:
                lead = 'engine'; wins_ws.append(k)
            elif a - b >= 1:
                lead = 'clean'; wins_cr.append(k)
            else:
                lead = '='; ties.append(k)
            rows.append(f"| {k:4} | {short(crit_name(k), 38):38} | {'?' if a is None else a:>5} | {'?' if b is None else b:>6} | {lead:6} |")
    lines += ['', '## Where the engine zone wins', '']
    if wins_ws:
        for k in wins_ws:
            lines.append(f"- **{k} {crit_name(k)}** ({ws['scores'][k]} against {cr['scores'][k]}): "
                         f"{first_sentences(ws['notes'][k]['s'])}")
    else:
        lines.append('Nowhere by a point or more.')
    lines += ['', '## Where the clean room wins', '',
              f'{len(wins_cr)} criteria by a point or more. The widest gaps:', '']
    widest = sorted(wins_cr, key=lambda k: cr['scores'][k] - ws['scores'][k], reverse=True)[:8]
    for k in widest:
        lines.append(f"- **{k} {crit_name(k)}** ({cr['scores'][k]} against {ws['scores'][k]}): "
                     f"{first_sentences(cr['notes'][k]['s'])}")
    lines += ['', '## Every criterion', '',
              '| Id   | Criterion                              | Clean | Engine | Lead   |',
              '|------|----------------------------------------|------:|-------:|--------|'] + rows
    lines += ['', f'Totals: the clean room leads on {len(wins_cr)}, the engine zone on {len(wins_ws)}, '
              f'and {len(ties)} are level (within a point).', '']
    (pairs_dir / f'{slug}.md').write_text('\n'.join(lines))

# ---------- ZR7 catalogue ----------
order = sorted(Z.values(), key=lambda z: -cat_scores(z)['all'])
L = ['# The strengths catalogue', '', HEAD.rstrip(), '',
     'ZR7 of the [zone review plan](../../2026-11-30-opus-zone-review-PLAN.md):',
     'for each of the 56 criteria, the zone that does it best and why, from',
     f'the newest merged review of each of the {len(d["zones"])} zones (rebuilt by ZR14;',
     'superseded rounds left out: ' + ', '.join(SUPERSEDED) + ').',
     'The briefs borrow from here. Borrow the shape and the amount, never',
     'the content: a room takes how Cratefall paces its happenings, not its',
     'supply drop.', '',
     f'- **Best** is the highest merged score across all {len(d["zones"])} zones; ties are',
     '  listed, and the "why" quotes the merged review of the first one or two',
     '  (ordered by the two reviewers\' raw scores).',
     '- **No room does this well** marks a criterion where no zone reaches 7.',
     '  Its **outside bar** comes from Jake\'s own references in',
     '  [WHAT-GOOD-LOOKS-LIKE.md](WHAT-GOOD-LOOKS-LIKE.md).',
     '- **Engine candidate** marks a technique every zone rebuilds that the',
     '  engine should own one day.', '',
     '## The zones, by overall score', '',
     '| Zone                        |  All |    G |    W |    M |    A |    U |    P |',
     '|-----------------------------|-----:|-----:|-----:|-----:|-----:|-----:|-----:|']
for z in order:
    c = cat_scores(z)
    L.append(f"| {label(z['folder']):27} | {c['all']:4.2f} | " + ' | '.join(f"{c[x]:4.1f}" for x in 'GWMAUP') + ' |')
L += ['', 'No zone reaches 7 in every category. Cratefall leads or shares the',
      'lead on most criteria, so the catalogue names a second zone wherever',
      'one is level with it, to spread the borrowing.', '']
nobody = []
for c in d['categories']:
    L += [f"## {c['id']} {c['name']}", '', CAT_NOTES[c['id']].strip(), '']
    for k in c['criteria']:
        vals = [(z, z['scores'][k]) for z in d['zones'] if z['scores'][k] is not None]
        L.append(f"### {k} {crit_name(k)}")
        L.append('')
        if not vals:
            L += ['**Unscored in every zone.** ' + OUTSIDE[k].strip(), '']
            if k in ENGINE:
                L += [f"**Engine candidate:** {ENGINE[k].strip()}", '']
            nobody.append(k)
            continue
        mx = max(v for _, v in vals)
        best = [z for z, v in vals if v == mx]
        best.sort(key=lambda z: -((z['opus'].get(k) or 0) + (z['codex'].get(k) or 0)))
        names = ', '.join(label(z['folder']) for z in best)
        if mx < 7:
            nobody.append(k)
            L.append(f"**No room does this well.** Best {mx}: {names}.")
            L.append('')
            L.append(f"**Outside bar:** {OUTSIDE[k].strip()}")
            L.append('')
            L.append(f"Closest today ({label(best[0]['folder'])}): {first_sentences(best[0]['notes'][k]['s'])}")
        else:
            L.append(f"**Best {mx}:** {names}.")
            L.append('')
            for z in best[:2]:
                L.append(f"- *{label(z['folder'])}:* {first_sentences(z['notes'][k]['s'], 3)}")
        L.append('')
        if k in ENGINE:
            L += [f"**Engine candidate:** {ENGINE[k].strip()}", '']
L += ['## No room does this well, in one list', '',
      ', '.join(nobody) + '. These are where a round-1 brief borrows from the',
      'outside bar rather than from another room.', '']
(ZR / 'CATALOGUE.md').write_text('\n'.join(L))

# a compact text the board can show
cat_json = {}
for c in d['categories']:
    for k in c['criteria']:
        vals = [(z, z['scores'][k]) for z in d['zones'] if z['scores'][k] is not None]
        mx = max((v for _, v in vals), default=None)
        best = [label(z['folder']) for z, v in vals if v == mx]
        cat_json[k] = {'best': best, 'max': mx, 'nobody': mx is None or mx < 7,
                       'outside': OUTSIDE.get(k, '').strip() if (mx is None or mx < 7) else '',
                       'engine': ENGINE.get(k, '').strip()}
(ZR / 'board/catalogue.json').write_text(json.dumps(cat_json, indent=1))
print('pairs:', sorted(p.name for p in pairs_dir.iterdir()), 'catalogue criteria:', len(cat_json), 'nobody:', nobody)
