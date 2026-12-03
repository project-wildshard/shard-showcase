#!/usr/bin/env python3
"""RA3 of the remaster audit: what the overnight commits did, and how far
each room got along the remaster manual's own finish line.

Run:  python3 -I progress.py            (prints every count in progress.md)
      python3 -I progress.py --grid     (also prints the 92-row grid)

Reads the two clean rooms with git only (log, grep, ls-tree, show,
cat-file); it never checks out, writes or builds anything there. The
hand classification of each commit is progress-commits.csv next to this
file; the script checks it against `git log` (same SHAs, same order,
same local times) before counting anything. The technique grid below is
a hand judgement; the script checks every cited location exists at the
head SHA and that every base->head change is backed by a run commit
tagged with that technique.
"""
import collections
import csv
import os
import re
import subprocess
import sys

HOME = os.path.expanduser('~')
ROOMS = {
    'brasscap': dict(
        path=HOME + '/projects/game-demos/brasscap-clean-room',
        base='390b2ef', head='55cc218',
        manual='38960f5',   # the manual's first landing in the room
        before_media='68fa9c3',  # what NEXT.md's board calls "before"
    ),
    'cratefall': dict(
        path=HOME + '/projects/game-demos/showcase-zone-clean-room',
        base='0386cf2', head='f565b75',
        manual='a62e5f6',
        side_branch='c9ebd81',  # renderer-webgpu, never merged
    ),
}
HERE = os.path.dirname(os.path.abspath(__file__))
CSV = os.path.join(HERE, 'progress-commits.csv')

CATS = ['stage0', 'made-in-code', 'technique', 'critic-loop', 'media',
        'non-graphics', 'docs', 'revert-churn', 'merge']
WEAKEST = {'brasscap': 'DEF', 'cratefall': 'ACEGIF'}  # manual §10 (F "in code" for Cratefall)
SHORT = dict(zip(CATS, ['S0', 'S5', 'tech', 'crit', 'media', 'NG', 'docs',
                        'rev', 'mrg']))


def git(room, *args):
    r = subprocess.run(['git', '-C', ROOMS[room]['path'], *args],
                       capture_output=True, text=True)
    return r.stdout


def grep_files(room, sha, pattern, paths=('src',), fixed=False, icase=False):
    """{file: matching line count} for a pattern at a SHA."""
    args = ['grep', '-c']
    args.append('-F' if fixed else '-E')
    if icase:
        args.append('-i')
    out = git(room, *args, pattern, sha, '--', *paths)
    res = {}
    for line in out.splitlines():  # "<sha>:<path>:<count>"
        f, n = line.split(':', 1)[1].rsplit(':', 1)
        res[f] = int(n)
    return res


def tree(room, sha, path=''):
    out = git(room, 'ls-tree', '-r', '--name-only', sha, *([path] if path else []))
    return out.split()


def exists(room, sha, path):
    r = subprocess.run(['git', '-C', ROOMS[room]['path'], 'cat-file', '-e',
                        f'{sha}:{path}'], capture_output=True)
    return r.returncode == 0


def blob(room, sha, path):
    return git(room, 'rev-parse', f'{sha}:{path}').strip()


def show(room, sha, path):
    return git(room, 'show', f'{sha}:{path}')


def hdr(t):
    print()
    print('=' * 72)
    print(t)
    print('=' * 72)


# ---------------------------------------------------------------- census

def load_csv():
    rows = list(csv.DictReader(open(CSV, newline='')))
    for r in rows:
        assert r['category'] in CATS, r
    return rows


def git_range(room):
    R = ROOMS[room]
    out = git(room, 'log', '--reverse', '--date=format:%Y-%m-%d %H:%M',
              '--format=%h\x1f%ad\x1f%P', f"{R['base']}..{R['head']}")
    return [l.split('\x1f') for l in out.splitlines()]


def census(rows):
    hdr('A. COMMIT CENSUS')
    by_room = collections.defaultdict(list)
    for r in rows:
        by_room[r['room']].append(r)
    for room in ROOMS:
        R = ROOMS[room]
        g = git_range(room)
        mine = by_room[room]
        assert [x[0] for x in g] == [r['sha'] for r in mine], f'{room}: csv != git log'
        assert [x[1] for x in g] == [r['local_time'] for r in mine], f'{room}: times'
        merges = sum(1 for x in g if len(x[2].split()) > 1)
        pre = git(room, 'rev-list', '--count', f"{R['manual']}..{R['base']}").strip()
        print(f"\n{room}: {len(g)} commits {R['base']}..{R['head']}, "
              f"{merges} merges; {pre} commits between the manual's landing "
              f"{R['manual']} and base")
        print(f"  first {mine[0]['local_time']}  last {mine[-1]['local_time']} (local, -0500)")
        c = collections.Counter(r['category'] for r in mine)
        for k in CATS:
            print(f'  {k:14s} {c[k]:4d}  {100 * c[k] / len(mine):5.1f}%')
        gfx = c['stage0'] + c['made-in-code'] + c['technique']
        print(f'  graphics code (stage0+made-in-code+technique): {gfx} '
              f'({100 * gfx / len(mine):.1f}%)')
        # technique groups (every tag counted, primary tag separately)
        prim = collections.Counter()
        alltags = collections.Counter()
        for r in mine:
            tags = [t for t in r['manual_ref'].split(',') if re.match(r'^[A-L]\d+$', t)]
            if tags and r['category'] in ('technique', 'made-in-code', 'revert-churn'):
                prim[tags[0][0]] += 1
            for t in tags:
                alltags[t] += 1
        print('  primary §7 group of technique/made-in-code/revert commits:')
        print('   ', ' '.join(f'{k}:{prim[k]}' for k in 'ABCDEFGHIJKL'))
        weak = WEAKEST[room]
        print(f"  manual §10 weakest groups {weak}: primary commits "
              + ' '.join(f'{k}:{prim[k]}' for k in weak)
              + f" = {sum(prim[k] for k in weak)} of {sum(prim.values())}")
        print(f'  distinct §7 ids tagged by any commit: {len(alltags)} of 92')
        top = alltags.most_common(12)
        print('  most-tagged ids:', ' '.join(f'{k}:{v}' for k, v in top))
        s0 = [r for r in mine if r['category'] == 'stage0']
        print('  stage0 commits:', ' '.join(f"{r['sha']}({r['manual_ref']}, {r['local_time'][11:]})" for r in s0))
        # hours by local time
        print('  hour  ' + ' '.join(f'{SHORT[k]:>5s}' for k in CATS) + '   all')
        hours = collections.OrderedDict()
        for r in mine:
            h = r['local_time'][5:13]
            hours.setdefault(h, collections.Counter())[r['category']] += 1
        for h, cc in hours.items():
            print(f"  {h[6:8]}h{h[3:5]} " + ' '.join(f'{cc[k]:5d}' for k in CATS)
                  + f'  {sum(cc.values()):4d}')
        # git-derived flags
        crit = 0
        art = []
        media_files = 0
        for r in mine:
            files = git(room, 'show', '--name-only', '--format=', r['sha']).split()
            if room == 'brasscap':
                if any(f.startswith('docs/look/critic/') for f in files):
                    crit += 1
            else:
                d = git(room, 'show', '--format=', r['sha'], '--', 'docs/LOOK.md')
                if re.search(r'^\+### Blind critic, round', d, re.M):
                    crit += 1
            if any(f.startswith('art/') or (f.startswith('public/models/') and f.endswith('.glb'))
                   for f in files):
                art.append(r['sha'])
            media_files += sum(1 for f in files if f.startswith('docs/media/'))
        how = ('touching docs/look/critic/' if room == 'brasscap'
               else "adding a '### Blind critic, round' heading to docs/LOOK.md")
        print(f'  commits {how}: {crit}')
        print(f'  commits touching art/ or public/models/*.glb (Blender output): {len(art)}'
              + (f"  [{' '.join(art)}]" if art else ''))
        print(f'  docs/media file changes across the range: {media_files}')
    if 'side_branch' in ROOMS['cratefall']:
        R = ROOMS['cratefall']
        n = git('cratefall', 'rev-list', '--count', f"{R['head']}..{R['side_branch']}").strip()
        st = git('cratefall', 'diff', '--shortstat',
                 git('cratefall', 'merge-base', R['side_branch'], R['head']).strip(),
                 R['side_branch']).strip()
        print(f"\ncratefall side branch renderer-webgpu ({R['side_branch']}): {n} commits "
              f"not on main; {st}")


# ---------------------------------------------------------------- finish line

W = r'(^|[^A-Za-z0-9_.])'  # git grep -E here has no \\b; a word start instead
PIECES = [  # manual §4.1's table: row, left column (WebGPU), right column (WebGL)
    ('Cascaded sun', W + r'SunLight[^A-Za-z]|CSMShadowNode', W + r'SunLight[^A-Za-z]|csm/CSM'),
    ('Bounce grid', r'LightProbeGrid', r'LightProbeGridWebGL'),
    ('Baked lightmaps', r'LightMapper|unwrapUVs', r'ProgressiveLightMap'),
    ('Stable AA', W + r'(traa|taau)\(|TRAANode', r'TRAANode'),
    ('Occlusion', W + r'ao\(|GTAONode', r'GTAOPass|N8AO'),
    ('Screen-space bounce', W + r'ssgi\(|SSGINode', r'SSGINode'),
    ('Reflections', W + r'ssr\(|SSRNode', r'SSRNode|Reflector[^A-Za-z]'),
    ('Contact shadows', W + r'sss\(|SSSNode', r'SSSNode'),
    ('Many lights', r'ClusteredLighting', r'ClusteredLighting'),
    ('Fog volumes', r'VolumeNodeMaterial', r'VolumeNodeMaterial'),
    ('Depth of field, blur', W + r'(dof|motionBlur)\(', r'BokehPass'),
    ('Particles', r'softParticles|computeAsync|\.compute\(', r'GPUComputationRenderer'),
    ('Dense geometry', r'[Mm]eshlet', r'BatchedMesh'),
    ('Effects chain', r'RenderPipeline|PostProcessing\(', r'setEffects'),
]
MODEL_EXT = r'\.(glb|gltf|fbx|obj)$'
S5_EXT = ('.glb', '.gltf', '.fbx', '.png', '.jpg', '.jpeg', '.webp', '.hdr', '.exr',
          '.ktx2', '.mp3', '.ogg')


def total(d):
    return sum(d.values()), len(d)


def finish_line():
    hdr('B. THE FINISH LINE AT BASE AND HEAD')
    for room in ROOMS:
        R = ROOMS[room]
        for label in ('base', 'head'):
            sha = R[label]
            print(f'\n{room} {label} {sha}')
            ren = git(room, 'grep', '-n', '-E',
                      r'new (THREE\.)?(WebGPURenderer|WebGLRenderer)\(', sha, '--', 'src')
            for l in ren.splitlines():
                print('  renderer:', l.split(':', 1)[1][:110])
            fw = git(room, 'grep', '-n', '-F', 'forceWebGL', sha, '--', 'src')
            for l in fw.splitlines():
                print('  backend switch:', l.split(':', 1)[1][:110])
            n, f = total(grep_files(room, sha, 'ShaderMaterial', fixed=True))
            print(f'  ShaderMaterial tokens in src (the briefs\' count): {n} in {f} files')
            sm = grep_files(room, sha, r'new (THREE\.)?(Raw)?ShaderMaterial\(')
            n, f = total(sm)
            print(f'  new (Raw)ShaderMaterial( constructions: {n} in {f} files')
            if label == 'head':
                print('    in:', ' '.join(sorted(x.replace('src/', '') for x in sm)))
                a = grep_files(room, R['base'], 'ShaderMaterial', fixed=True)
                b = grep_files(room, sha, 'ShaderMaterial', fixed=True)
                d = [f"{x.replace('src/', '')} {a.get(x, 0)}>{b.get(x, 0)}"
                     for x in sorted(set(a) | set(b)) if a.get(x, 0) != b.get(x, 0)]
                print('    token count changes by file:', ', '.join(d) or 'none')
                addons = git(room, 'grep', '-h', '-o', '-E', r"from 'three/(addons|examples)[^']*'",
                             sha, '--', 'src').split('\n')
                print('    three/addons imports:', ', '.join(sorted({x.split('/')[-1].rstrip("'")
                                                                  for x in addons if x})))
            n, f = total(grep_files(room, sha, 'fragmentShader', fixed=True))
            print(f'  fragmentShader occurrences: {n} in {f} files')
            n, f = total(grep_files(room, sha, 'onBeforeCompile', fixed=True))
            print(f'  onBeforeCompile occurrences: {n} in {f} files')
            tsl = grep_files(room, sha, r"from 'three/(tsl|webgpu)'")
            print(f'  files importing three/tsl or three/webgpu: {len(tsl)}')
            for name in ('MeshStandardNodeMaterial', 'MeshPhysicalNodeMaterial',
                         'MeshBasicNodeMaterial', 'new THREE.NodeMaterial(',
                         'MeshStandardMaterial', 'MeshPhysicalMaterial'):
                n, f = total(grep_files(room, sha, name, fixed=True))
                if n:
                    print(f'  {name}: {n} in {f} files')
            if exists(room, sha, 'src/base/ports.ts'):
                src = show(room, sha, 'src/base/ports.ts')
                block = src.split('const PORTS', 1)[1].split('];', 1)[0]
                ports = re.findall(r"^\s*\['", block, re.M)
                print(f'  ShaderPort: {len(ports)} source phrases mapped to node ports '
                      '(the GLSL stays in the game files, dead on WebGPU)')
            base_files = [p for p in tree(room, sha, 'src/base') if p.endswith('.ts')]
            if base_files:
                out_imports = collections.Counter()
                for p in base_files:
                    for m in re.findall(r"from '(\.\./[^']+)'", show(room, sha, p)):
                        out_imports[m] += 1
                print(f'  §4.4 src/base: {len(base_files)} files; imports from outside it: '
                      f'{sum(out_imports.values())} ({", ".join(sorted(out_imports))})')
            if exists(room, sha, 'src/base/gfx.ts'):
                g = show(room, sha, 'src/base/gfx.ts')
                ph = g.split('if (phone)', 1)[1].split('};', 1)[0]
                keep = [l.strip() for l in ph.splitlines()
                        if re.match(r'\s*(screen|samples|lamps|clustered|maxDpr|\{ radius)', l)]
                print('  phone tier (src/base/gfx.ts pickTier):', ' | '.join(x[:60] for x in keep))
            hits = []
            right = []
            for name, rx, rx_gl in PIECES:
                if grep_files(room, sha, rx):
                    hits.append(name)
                if grep_files(room, sha, rx_gl):
                    right.append(name)
            print(f'  manual §4.1 rows with the WebGPU piece in use: {len(hits)} of {len(PIECES)}: '
                  + ', '.join(hits))
            print(f'  manual §4.1 rows with the WebGL piece in use: {len(right)} of {len(PIECES)}: '
                  + ', '.join(right))
            files = tree(room, sha)
            models = [p for p in files if re.search(MODEL_EXT, p, re.I)]
            pub_models = [p for p in models if p.startswith('public/')]
            print(f'  model files tracked: {len(models)} (public/, shipped: {len(pub_models)})')
            refs = git(room, 'grep', '-n', '-E', r"\.(glb|gltf|fbx|obj)['\"`]", sha, '--', 'src')
            print(f'  src lines naming a model file: {len(refs.splitlines())}')
            loaders = grep_files(room, sha, r'GLTFLoader|FBXLoader|OBJLoader|DRACOLoader')
            print(f'  src files using a model loader: {len(loaders)} {sorted(loaders)}')
            pub = collections.Counter()
            for p in files:
                if p.startswith('public/'):
                    ext = os.path.splitext(p)[1].lower()
                    if ext in S5_EXT:
                        pub[ext] += 1
            print(f"  public/ files the build copies with §5's extensions: "
                  f"{sum(pub.values())}  {dict(sorted(pub.items()))}")
            art = [p for p in files if p.startswith('art/')]
            py = [p for p in art if p.endswith('.py')]
            print(f'  art/ pipeline files: {len(art)} ({len(py)} Blender .py scripts)')
        # in-range changes to the shipped model set
        d = git(room, 'diff', '--name-status', R['base'], R['head'], '--', 'public/models', 'art')
        ch = collections.Counter(l.split()[0] for l in d.splitlines())
        print(f'  base->head changes under public/models and art/: {dict(ch)}')
    numbers()


def numbers():
    print('\nRecorded frame numbers (desktop browser unless named):')
    room = 'brasscap'
    R = ROOMS[room]
    nx = show(room, R['base'], 'NEXT.md')
    for l in nx.splitlines():
        if re.search(r'\d+ draws', l) and 'triangles' in l:
            print('  brasscap base NEXT.md:', l.strip()[:100])
    for f in ('docs/look/budget-base.tsv', 'docs/look/budget-after.tsv'):
        if not exists(room, R['head'], f):
            continue
        t = show(room, R['head'], f)
        tag = t.splitlines()[0]
        for tier in ('p', 'd'):
            rows = [l.split('\t') for l in t.splitlines() if l.startswith(tier + '\t')]
            mx_d = max(int(r[2]) for r in rows)
            mx_t = max(int(r[4]) for r in rows)
            p95 = max(float(r[6]) for r in rows)
            print(f'  brasscap {f.split("/")[-1]} ({tag[2:]}), tier {tier}: '
                  f'{len(rows)} lenses, max {mx_d} draws, max {mx_t / 1e6:.2f}M tris, '
                  f'worst p95 {p95} ms')
    for l in show(room, R['head'], 'docs/look/budget.md').splitlines():
        if re.match(r'\| (phone|desktop) ', l):
            print('  brasscap ceiling:', re.sub(r'\s+', ' ', l))
    room = 'cratefall'
    R = ROOMS[room]
    look = show(room, R['head'], 'docs/LOOK.md')
    sec = look.split('### Draw cost against the baseline', 1)[1].split('\n## ', 1)[0]
    tables = re.split(r'\*\*Measured again', sec)
    for name, t in zip(('first (vs cc07981)', 'again (after b267ce8)'), tables):
        rows = re.findall(r'^\| ([^|]+) \| (\d+) → (\d+) \| ([\d,]+)k → ([\d,]+)k \|', t, re.M)
        if rows:
            dd = max(int(r[2]) - int(r[1]) for r in rows)
            tr = [(int(r[4].replace(',', '')) / int(r[3].replace(',', '')) - 1) * 100 for r in rows]
            mx = max(int(r[2]) for r in rows)
            mxt = max(int(r[4].replace(',', '')) for r in rows)
            print(f'  cratefall draw cost {name}: {len(rows)} frames, max {mx} calls, '
                  f'max {mxt}k tris, worst call change +{dd}, tris change '
                  f'{min(tr):+.1f}% to {max(tr):+.1f}%')
    phone = [l for l in look.splitlines() if l.startswith('| 7. Fit the phone')]
    print('  cratefall step 7:', phone[0][:100] if phone else 'n/a')
    for room in ROOMS:
        R = ROOMS[room]
        n = len(git(room, 'log', '--format=%h', '-G', 'phone-queue',
                    f"{R['base']}..{R['head']}", '--', 'docs', 'tools', 'src', 'NEXT.md').split())
        print(f'  {room}: commits in range whose diff names the phone queue: {n}')


# ---------------------------------------------------------------- critic

def critic():
    hdr('B2. REFERENCES AND THE BLIND CRITIC (manual §6 steps 3 and 6)')
    for room, d in (('brasscap', 'docs/look/target'), ('cratefall', 'docs/highland/targets')):
        R = ROOMS[room]
        n = [len([p for p in tree(room, R[k], d) if p.endswith(('.jpg', '.png', '.webp'))])
             for k in ('base', 'head')]
        print(f'{room}: reference images in {d}: base {n[0]}, head {n[1]}')
    tgt = show('brasscap', ROOMS['brasscap']['head'], 'docs/LOOK.md')
    m = re.search(r'Painted by codex[^\n]*', tgt)
    print('  brasscap LOOK.md says:', m.group(0) if m else '-')
    room = 'brasscap'
    R = ROOMS[room]
    look = show(room, R['head'], 'docs/LOOK.md')
    r1 = re.search(r'Round 1: ([\d.]+) of 10', look)
    print('brasscap golden round 1 (loop table):', r1.group(1) if r1 else '-')
    means = re.findall(r"^### After the critic's round (\d+) \(mean ([\d.]+) of 10\)", look, re.M)
    print('brasscap golden rounds, mean (LOOK.md headings):',
          ' '.join(f'r{a}={b}' for a, b in means))
    subj = git(room, 'log', '--format=%h %s', f"{R['base']}..{R['head']}")
    for l in subj.splitlines():
        m = re.search(r'([\d.]+) of 10, (\d+) broken|([\d.]+) on the desktop, ([\d.]+) on the phone, (\d+) broken', l)
        if m:
            print('  ', l[:100])
    crit_dirs = sorted({p.split('/')[3] for p in tree(room, R['head'], 'docs/look/critic')
                        if p.count('/') >= 4})
    print(f'  docs/look/critic round folders at head: {len(crit_dirs)} {crit_dirs}')
    nx = show(room, R['head'], 'NEXT.md')
    for l in nx.splitlines():
        if re.match(r'\| (Golden|Play)', l):
            print('  NEXT.md:', l)
    room = 'cratefall'
    R = ROOMS[room]
    look = show(room, R['head'], 'docs/LOOK.md')
    rounds = re.split(r'^### Blind critic, round ', look, flags=re.M)[1:]
    counts = []
    for rd in rounds:
        num = int(re.match(r'(\d+)', rd).group(1))
        body = rd.split('\n### ', 1)[0]
        tab = [l for l in body.splitlines() if re.match(r'\| \d+ \|', l)]
        if 'On the list' not in body:  # rounds 1-5 mark the read, not the list
            counts.append((num, len(tab), None))
            continue
        on = sum(1 for l in tab if re.match(r'\s*Yes\b', l.split('|')[-2]))
        counts.append((num, len(tab), on))
    print(f'cratefall rounds in LOOK.md: {len(counts)}, '
          f'last {counts[-1][0] if counts else "-"}')
    print('  round:items_on_hunt_list/items (- = not marked)  ' +
          ' '.join(f'r{n}:{"-" if o is None else o}/{t}' for n, t, o in counts))
    marked = [o for n, t, o in counts if o is not None]
    print(f'  marked rounds {len(marked)}, min {min(marked)}, max {max(marked)}, '
          f'mean {sum(marked) / len(marked):.2f} of 5')
    zero = [n for n, t, o in counts if t and o == 0]
    print(f'  rounds naming nothing from §8: {zero or "none"} '
          '(done test: two in a row)')
    m = re.search(r'The count from round 20 to\s+38: ([\d, ]+)\.', look)
    if m:
        print('  LOOK.md own count, rounds 20-38:', m.group(1))


# ---------------------------------------------------------------- technique grid

NAMES = """Style commitment|Hero frames|Time-of-day keys|Colour script|Reference numbers|
Linear wide-range|Sun shadows|Contact|Occlusion on indirect|Bounce light|Tinted shadows|
Local lights|Reflections|Light through thin|Cloud shadows|One atmosphere model|
Aerial perspective|Directed fog|Clouds|Night sky|Light in the air|Weather table|
Rain, snow, drying|Three scales|No repeat|Wear with a cause|Material identity|Relief|
Edges catch light|Ground blends by cause|Wet surfaces|Decals and signs|Windows with rooms|
Silhouette first|World laid out|Buildings by grammar|Props from profiles|Density|
Terrain with history|Ground takes a mark|Grass lit field|Ecosystem|Trees with volume|
Wind with weight|Water|Far distance|Interiors|Bodies in code|People as numbers|
Head for close-up|Eyes|Face that acts|Skin hair cloth metal|Character light|
Cloth and hair move|Enemies designed|Townsfolk|Crowds|Walk by distance|Weight|
Feet hands eyes on target|Blends never pop|Attack anatomy|Hit chain|Mass sets timing|
Nothing idles frozen|Response|Telegraph grammar|Effects with a shape|Particles|
Heat glass shock|World answers|Sound follows picture|Spring arm|Composed follow|
Shake as trauma|A real lens|Directed moments|Quiet HUD|HUD in world's language|
Interface in motion|Feedback hierarchy|First ten seconds|Stable and sharp|
Exposure adapts|Tone map and grade|Bloom as a lens|Budget first|One draw per kind|
Half-res and history|Governors and warm-up|Measure on the phone""".replace('\n', '').split('|')
assert len(NAMES) == 92
IDS = []
for g, (a, b) in zip('ABCDEFGHIJKL', [(1, 5), (6, 15), (16, 23), (24, 33), (34, 47), (48, 58),
                                       (59, 67), (68, 73), (74, 78), (79, 83), (84, 87), (88, 92)]):
    IDS += [f'{g}{i}' for i in range(a, b + 1)]
assert len(IDS) == 92

# id: brasscap base, head, location at head | cratefall base, head, location at head
# P present (the phone rung or better, in use), p partial, - absent,
# n not for this room (its declared look has no use for it), ? not judged.
GRID = """
A1  - P docs/LOOK.md                 | P P docs/LOOK.md
A2  p p tools/media/shots.js         | P P docs/golden/target
A3  n n docs/LOOK.md                 | p p src/world/environment.ts
A4  - p docs/LOOK.md                 | p p docs/LOOK.md
A5  - p docs/look/target             | p p docs/highland/targets
B6  P P src/base/gfx.ts              | P P src/gfx/renderer.ts
B7  p P src/base/light.ts            | p p src/gfx/renderer.ts
B8  - p src/base/gfx.ts              | p p src/gfx/contact.ts
B9  - p src/base/gfx.ts              | p p src/gfx/obscurance.ts
B10 p p src/base/light.ts            | p p src/gfx/lighting.ts
B11 P P src/base/light.ts            | P P src/gfx/lighting.ts
B12 p p src/base/light.ts            | P P src/gfx/lighting.ts
B13 - - -                            | p p src/gfx/mirror.ts
B14 - p src/base/mat.ts              | p p src/gfx/foliage.ts
B15 - P src/base/light.ts            | P P src/gfx/lighting.ts
C16 p p src/base/air.ts              | p p src/gfx/sky.ts
C17 P P src/base/air.ts              | p p src/gfx/sky.ts
C18 P P src/base/air.ts              | p p src/gfx/sky.ts
C19 p p src/base/air.ts              | p p src/gfx/sky.ts
C20 n n -                            | P P src/gfx/sky.ts
C21 p p src/base/gfx.ts              | p p src/gfx/renderer.ts
C22 p p src/base/air.ts              | p p src/world/vista/weather.ts
C23 n n -                            | P P src/gfx/rain.ts
D24 - p src/base/detail.ts           | P P src/gfx/surface.ts
D25 - p src/base/mat.ts              | p p src/gfx/surface.ts
D26 - p src/base/mat.ts              | p p src/gfx/surface.ts
D27 - p src/base/mat.ts              | p p src/gfx/material.ts
D28 - p src/base/mat.ts              | p p src/gfx/textures.ts
D29 - p src/world/props/joinery.ts   | p p src/gfx/geo.ts
D30 - p src/base/mat.ts              | p p src/world/dressing/ground.ts
D31 n n -                            | P P src/gfx/rain-cover.ts
D32 p p src/world/props/town.ts      | P P src/gfx/decals.ts
D33 - p src/world/props/town.ts      | ? ? -
E34 p p src/world                    | p p src/world
E35 p p src/world/layout.ts          | p p src/world/layout.ts
E36 p P src/world/props/town.ts      | p p src/world/town.ts
E37 p p src/world/props/joinery.ts   | p p src/world/pieces.ts
E38 p p src/world                    | p p src/world/dressing.ts
E39 p p src/world/terrain.ts         | p p src/world/terrain.ts
E40 - - -                            | - - -
E41 p p src/world                    | p p src/world/grass.ts
E42 p P src/world                    | p p src/world/flora.ts
E43 p p src/world                    | p p src/world/trees.ts
E44 p p src/base/mat.ts              | p p src/gfx/foliage.ts
E45 p p src/base/ports.ts            | p p src/gfx/vat-water.ts
E46 p p src/world/blocks.ts          | p p src/world/vista/ranges.ts
E47 p p src/base/light.ts            | p p src/gfx/interior-reflections.ts
F48 P P src/chars/humanoid.ts        | - - src/gfx/models.ts
F49 - p src/chars/face.ts            | - - -
F50 - p src/chars/head.ts            | p p art/people/head.py
F51 - p src/chars/head.ts            | p p src/gfx/models.ts
F52 - - -                            | - p src/entities
F53 - p src/chars/garb.ts            | p p src/gfx/modelgrain.ts
F54 p p src/base/mat.ts              | P P src/gfx/material.ts
F55 p p src/chars/humanAnim.ts       | ? ? -
F56 p p src/chars/tin.ts             | p p public/models
F57 p p src/game                     | ? ? -
F58 n n -                            | - - -
G59 p P src/chars/stride.ts          | ? ? -
G60 p p src/chars/humanAnim.ts       | ? ? -
G61 - p src/game                     | ? ? -
G62 p p src/chars/humanAnim.ts       | ? ? -
G63 p p src/game                     | ? ? -
G64 p p src/game/combat.ts           | ? ? -
G65 p p src/game                     | ? ? -
G66 p p src/chars/humanAnim.ts       | ? ? -
G67 ? ? -                            | ? ? -
H68 p p src/game                     | p p src/gfx/vfx/tells.ts
H69 p p src/game/vfx.ts              | p p src/gfx/fx.ts
H70 p p src/base/ports.ts            | p p src/gfx/fx.ts
H71 - - -                            | ? ? -
H72 - p src/game/vfx.ts              | p p src/gfx/vfx/debris.ts
H73 p p src/audio                    | p p src/core/audio
I74 p P src/game/camera.ts           | p p src/core/camocc.ts
I75 p p src/game/camera.ts           | p p src/core/camera.ts
I76 p p src/game/camera.ts           | p p src/core/camera.ts
I77 - - -                            | ? ? -
I78 p p src/game                     | p p src/world/vista/cinematics.ts
J79 p p src/ui                       | p p src/ui
J80 - p src/ui                       | p p src/ui/tokens.css
J81 ? ? -                            | ? ? -
J82 p p src/ui                       | ? ? -
J83 p P src/ui                       | p P src/ui/loading.css
K84 p P src/base/gfx.ts              | p p src/gfx/renderer.ts
K85 - p src/base/gfx.ts              | p p src/gfx/renderer.ts
K86 P P src/base/gfx.ts              | P P src/gfx/renderer.ts
K87 p p src/base/gfx.ts              | p p src/gfx/renderer.ts
L88 - p docs/look/budget.md          | - p docs/LOOK.md
L89 p p src/world                    | p p src/world/chunks.ts
L90 - p src/base/gfx.ts              | p p src/gfx/obscurance.ts
L91 p p src/base/gfx.ts              | p p src/gfx/renderer.ts
L92 - - -                            | - - -
"""


def parse_grid():
    g = {}
    for line in GRID.strip().splitlines():
        left, right = line.split('|')
        a = left.split()
        b = right.split()
        g[a[0]] = dict(brasscap=(a[1], a[2], a[3]), cratefall=(b[0], b[1], b[2]))
    assert list(g) == IDS, 'grid ids out of order'
    return g


def grid(rows, show_grid):
    hdr('B3. THE 92 TECHNIQUES, BASE -> HEAD (hand judgement, checked)')
    g = parse_grid()
    tagged = {room: collections.Counter() for room in ROOMS}
    for r in rows:
        for t in r['manual_ref'].split(','):
            if t in g:
                tagged[r['room']][t] += 1
    for room in ROOMS:
        R = ROOMS[room]
        bad_loc, unbacked = [], []
        for i in IDS:
            b, h, loc = g[i][room]
            if loc != '-' and not exists(room, R['head'], loc.rstrip('/')):
                bad_loc.append((i, loc))
            if b != h and tagged[room][i] == 0:
                unbacked.append(i)
        print(f'\n{room}:')
        for label, idx in (('base', 0), ('head', 1)):
            c = collections.Counter(g[i][room][idx] for i in IDS)
            print(f"  {label}: present {c['P']}, partial {c['p']}, absent {c['-']}, "
                  f"not for this room {c['n']}, not judged {c['?']}")
        up = [i for i in IDS if g[i][room][0] != g[i][room][1]]
        print(f'  moved base->head: {len(up)}  ' + ' '.join(
            f'{i}:{g[i][room][0]}>{g[i][room][1]}' for i in up))
        per = collections.Counter()
        for i in IDS:
            if g[i][room][1] == 'P':
                per[i[0]] += 1
        print('  present at head by group: ' + ' '.join(f'{k}:{per[k]}' for k in 'ABCDEFGHIJKL'))
        same = [i for i in IDS if tagged[room][i] and g[i][room][0] == g[i][room][1]]
        print(f'  ids tagged by run commits but not moved a step: {len(same)}')
        print(f'  location check: {len(bad_loc)} missing {bad_loc}; '
              f'changes with no tagged commit: {unbacked}')
    if show_grid:
        print('\n  id   name                       Bb Bh  Cb Ch  Bcommits Ccommits')
        for n, i in enumerate(IDS):
            b, c = g[i]['brasscap'], g[i]['cratefall']
            print(f'  {i:4s} {NAMES[n][:26]:26s} {b[0]:>2s} {b[1]:>2s}  {c[0]:>2s} {c[1]:>2s}  '
                  f'{tagged["brasscap"][i]:8d} {tagged["cratefall"][i]:8d}')
    if '--md-grid' in sys.argv:  # the tables in progress.md, one per room
        for room in ROOMS:
            print(f'\n{room}\n')
            print('| Id | Technique | Base | Head | Run | Where (head) |')
            print('|---|---|---|---|---|---|')
            for n, i in enumerate(IDS):
                b, h, loc = g[i][room]
                loc = '' if loc == '-' else '`' + loc.replace('src/', '') + '`'
                print(f'| {i} | {NAMES[n]} | {b} | {h} | {tagged[room][i]} | {loc} |')


# ---------------------------------------------------------------- churn

REVERT_RX = r'\brevert|\bput back\b|\btried and\b|\bboth no\b|\bis back\b|\babandon|\bundo\b'


GFX = ('stage0', 'made-in-code', 'technique', 'revert-churn')
# Back-and-forth chains: a subject regex, counted only over graphics commits
# (stage0, made-in-code, technique, revert-churn) so gameplay namesakes drop out.
CHAINS = {
    'brasscap': [
        ('clouds (sky shapes)', r'\b(evening |low |high )?cloud(s)? (is|are|lies|lit)|cloud is|cumulus|wisps'),
        ('shade/fill colour', r'(shade|fill)\b.*\b(violet|lavender|magenta|warm stone|red-brown|warmer)'),
        ('Mother Lode silver', r'silver|crystal|lode'),
        ('wheel ruts', r'\bruts\b'),
        ('loading pictures', r'loading picture|loading screen'),
        ('rock blocks/beds', r'^Base: (a |the )?(rock|cliff|blocks|joints)'),
    ],
    'cratefall': [
        ('faces (Odell, residents)', r'Odell|resident|\bfaces?\b|\beyes\b|brows?|smile|\blids?\b'
         r'|iris|mouth|cheek|gaze|teeth|head turns|shoulders|elbow|greeting|pauldron'),
        ('smile', r'smile'),
        ('cliffs, rock, far land', r'cliff|\brock\b|crag|\bbeds\b|ledges|outcrop|ridge|far land|far range'),
        ('board park lights', r'board park|park.s (floods|shed)|lanterns down'),
    ],
}


def churn(rows):
    hdr('C. CHURN AND REVERTS')
    for room in ROOMS:
        R = ROOMS[room]
        print(f'\n{room}:')
        raw = git(room, 'log', '--numstat', '--format=\x1e%h', f"{R['base']}..{R['head']}")
        touches = collections.Counter()
        gross = collections.Counter()
        for rec in raw.split('\x1e')[1:]:
            for l in rec.splitlines()[1:]:
                p = l.split('\t')
                if len(p) == 3 and p[0] != '-':
                    touches[p[2]] += 1
                    gross[p[2]] += int(p[0]) + int(p[1])
        net = {}
        for l in git(room, 'diff', '--numstat', R['base'], R['head']).splitlines():
            p = l.split('\t')
            if p[0] != '-':
                net[p[2]] = int(p[0]) + int(p[1])
        src = [f for f in touches if f.startswith('src/') or f.startswith('art/')]
        print(f'  source files touched: {len(src)}; touched 5+ times: '
              f'{sum(1 for f in src if touches[f] >= 5)}')
        print('  most-touched source files (commits, gross lines, net lines, gross/net):')
        for f in sorted(src, key=lambda f: -touches[f])[:10]:
            n = net.get(f, 0)
            print(f'    {touches[f]:3d} {gross[f]:6d} {n:6d} {gross[f] / max(n, 1):5.1f}  {f}')
        areas = collections.Counter()
        for f in touches:
            seg = f.split('/')
            areas['/'.join(seg[:2]) if len(seg) > 2 else seg[0]] += touches[f]
        print('  most-touched areas (file touches):',
              ', '.join(f'{a} {n}' for a, n in areas.most_common(8)))
        subj = git(room, 'log', '--format=%h\x1f%s\x1f%b\x1e', f"{R['base']}..{R['head']}")
        hits = []
        for rec in subj.split('\x1e'):
            rec = rec.strip()
            if not rec:
                continue
            h, s, b = rec.split('\x1f')
            if re.search(REVERT_RX, s, re.I):
                hits.append((h, s))
        print(f'  subjects that say revert/put back/tried/abandon: {len(hits)}')
        for h, s in hits:
            print(f'    {h} {s[:90]}')
        n = git(room, 'log', '--format=%h', '--grep=^Revert', f"{R['base']}..{R['head']}")
        print(f'  git-revert commits: {len(n.split())}')
        log = [(r['sha'], r['subject']) for r in rows if r['room'] == room and r['category'] in GFX]
        print('  back-and-forth chains (subject keyword over graphics commits, in order):')
        for name, rx in CHAINS[room]:
            hit = [h for h, s in log if re.search(rx, s, re.I)]
            print(f'    {name:22s} {len(hit):3d}  {" ".join(hit)}')
        mine = [r for r in rows if r['room'] == room]
        tagc = collections.Counter()
        for r in mine:
            for t in set(r['manual_ref'].split(',')):
                if re.match(r'^[A-L]\d+$', t):
                    tagc[t] += 1
        print('  ids with 6+ commits (repeated passes on one system):',
              ' '.join(f'{k}:{v}' for k, v in sorted(tagc.items(), key=lambda kv: -kv[1]) if v >= 6))
    # Cratefall's own experiment ledger
    room = 'cratefall'

    def experiments(sha):
        look = show(room, sha, 'docs/LOOK.md')
        sec = look.split('### Experiments, one line each', 1)[1].split('\n### ', 1)[0]
        out = []
        for l in sec.splitlines():
            m = re.match(r'^\| (\d+) \| (.*?) \| (.*?) \| (.*) \|\s*$', l)
            if m:
                out.append(m.groups())
        return out
    at_base = experiments(ROOMS[room]['base'])
    exp = experiments(ROOMS[room]['head'])
    print(f'\ncratefall experiments already in LOOK.md at base: {len(at_base)} '
          f'({[e[0] for e in at_base]})')
    verdict = collections.Counter()
    for e in exp:
        v = re.match(r'(Yes|No|Partly|Partly?)', e[3])
        verdict[v.group(1) if v else 'other'] += 1
    put_back = [e[0] for e in exp if re.search(r'Reverted|reverted|put back|All reverted', e[3])]
    face_rx = (r'\b(faces?|eyes?|brows?|smile|lids?|Odell|mouth|cheeks?|gaze|iris|teeth|'
               r'lips|heads?|shoulders|elbow|greeting|residents?|brim|hat)\b')
    rock_rx = (r'\b(rock|cliffs?|crags?|beds|ledges|outcrops|ridge|far land|far range|'
               r'peak|stone|blocks|spurs|survey|shelves|range)\b')
    face_rx = face_rx.replace('faces?|', '').replace('heads?|', '')

    def is_face(t):
        if re.search(face_rx, t, re.I):
            return True
        return bool(re.search(r'\b(faces?|head)\b', t, re.I)) and not re.search(rock_rx, t, re.I)
    face = [e[0] for e in exp if is_face(e[1])]
    rock = [e[0] for e in exp if re.search(rock_rx, e[1], re.I) and e[0] not in face]
    print(f'cratefall LOOK.md experiments at head: {len(exp)}; verdicts {dict(verdict)}')
    print(f'  verdict text says reverted/put back: {len(put_back)} {put_back}')
    print(f'  experiments on faces, eyes, heads (title): {len(face)} {face}')
    print(f'  experiments on rock, cliffs, far land (title): {len(rock)} {rock}')
    fv = collections.Counter(re.match(r'(\w+)', e[3]).group(1) for e in exp if e[0] in face)
    print(f'  face experiment verdicts: {dict(fv)}')
    first = [e for e in exp if int(e[0]) <= 10]
    print(f'  experiments 1-10 vs 11+: yes {sum(1 for e in first if e[3].startswith("Yes"))}/10, '
          f'yes {sum(1 for e in exp if int(e[0]) > 10 and e[3].startswith("Yes"))}/{len(exp) - 10}')


# ---------------------------------------------------------------- pairs

PAIRS = [
    # room, label, before path (at before sha), after path (at head)
    ('brasscap', 'main street', 'docs/media/golden/main-street-d.jpg', 'docs/media/golden/main-street-d.jpg'),
    ('brasscap', 'high rim', 'docs/media/golden/high-rim-d.jpg', 'docs/media/golden/high-rim-d.jpg'),
    ('brasscap', 'canyon', 'docs/media/golden/canyon-d.jpg', 'docs/media/golden/canyon-d.jpg'),
    ('brasscap', 'mission', 'docs/media/golden/mission-d.jpg', 'docs/media/golden/mission-d.jpg'),
    ('brasscap', 'lazy k', 'docs/media/golden/lazy-k-d.jpg', 'docs/media/golden/lazy-k-d.jpg'),
    ('brasscap', 'mother lode', 'docs/media/golden/mother-lode-d.jpg', 'docs/media/golden/mother-lode-d.jpg'),
    ('brasscap', 'storm', 'docs/media/golden/storm-d.jpg', 'docs/media/golden/storm-d.jpg'),
    ('brasscap', 'main street, phone', 'docs/media/golden/main-street-p.jpg', 'docs/media/golden/main-street-p.jpg'),
    # Cratefall never re-shot docs/media/golden, so its "after" is a composite the run
    # made per experiment (target | before | now, or before | after, one camera). Only
    # the first two have a golden frame of the same camera at base; the rest carry
    # their own before in the left panel (before path '').
    ('cratefall', 'arrival (golden 02)', 'docs/media/golden/now/02-first-frame-p.jpg', 'docs/media/remaster/arrival-target-before-now.jpg'),
    ('cratefall', 'town night (golden 06)', 'docs/media/golden/now/06-town-night-p.jpg', 'docs/media/remaster/town-night-target-before-now.jpg'),
    ('cratefall', 'skyline', '', 'docs/media/remaster/skyline-before-after.jpg'),
    ('cratefall', 'residents\' faces', '', 'docs/media/remaster/cast-faces-before-after.jpg'),
    ('cratefall', 'Odell close-up', '', 'docs/media/remaster/odell-head-before-after.jpg'),
    ('cratefall', 'Slagworks ridge', '', 'docs/media/remaster/ridge-end-before-after.jpg'),
    ('cratefall', 'vault rooms', '', 'docs/media/remaster/vault-rooms-before-after.jpg'),
    ('cratefall', 'fight warning', '', 'docs/media/remaster/attacker-marked-before-after.jpg'),
]


def pairs():
    hdr('D. BEFORE/AFTER PAIRS (existing files only)')
    for room in ROOMS:
        R = ROOMS[room]
        rem = git(room, 'diff', '--name-status', '--diff-filter=A', R['base'], R['head'], '--',
                  'docs/media/remaster')
        print(f"{room}: files added under docs/media/remaster: {len(rem.splitlines())}")
        gold = git(room, 'diff', '--name-only', R['base'], R['head'], '--', 'docs/media/golden')
        print(f"{room}: docs/media/golden files changed base->head: {len(gold.split())}")
    for room, label, b, a in PAIRS:
        R = ROOMS[room]
        ok_b = exists(room, R['base'], b) if b else True
        ok_a = exists(room, R['head'], a)
        new_a = not exists(room, R['base'], a)
        same = b and ok_b and ok_a and blob(room, R['base'], b) == blob(room, R['head'], a)
        state = 'SAME BLOB' if same else ('ok' if ok_b and ok_a else 'MISSING')
        if not b:
            state += ', composite' + (' new in run' if new_a else '')
        print(f"  {room:9s} {label:22s} {state}")
        print(f"      before {R['base']}:{b or '(left panel of the after file)'}")
        print(f"      after  {R['head']}:{a}")
        if room == 'brasscap':
            t = 'docs/look/target/' + a.rsplit('/', 1)[1]
            print(f"      target {R['head']}:{t} ({'ok' if exists(room, R['head'], t) else 'MISSING'}, "
                  'an image-generator painting, board only)')
    for room in ROOMS:
        R = ROOMS[room]
        if 'before_media' in R:
            d = git(room, 'diff', '--name-only', R['before_media'], R['base'], '--', 'docs/media/golden')
            print(f"{room}: golden files differing {R['before_media']} (board's before) vs "
                  f"base: {len(d.split())}")


def main():
    rows = load_csv()
    census(rows)
    finish_line()
    critic()
    grid(rows, '--grid' in sys.argv)
    churn(rows)
    pairs()


if __name__ == '__main__':
    main()
