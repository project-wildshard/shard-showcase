"""Make a room's standalone copy of its merged round-1 review (ZR9).

Usage: python3 review_copy.py <slug> <out.md> [round]

Rewrites the header and evidence key to name only the room, swaps the
launch section for one that works from the room alone, replaces decision
ids with what they mean, then runs room_copy.check and exits 1 on any
leftover back-link.
"""
import pathlib
import re
import sys

from room_copy import NAMES, check

ZR = pathlib.Path(__file__).resolve().parent.parent
MEANS = {
    'D35': 'the camera rule (third person, first person while the bow is drawn)',
}


def scrub(slug, t, rnd=1):
    name = NAMES[slug]
    sha = re.search(r'SHA[^`]*`([0-9a-f]{7,40})`', t).group(1)
    dm = re.search(r'(\d{4}-\d{2}-\d{2})', t[:t.index('\n## ')])
    date = dm.group(1) if dm else '2026-12-01'
    body = t[t.index('\n## ') + 1:]
    head = f'''# Zone review, round {rnd}: {name}

> Written by: Claude (Opus 5.5 merger lane)

A review of this game as an MMO zone, made {date} at commit
`{sha[:7]}`. Two reviewers played it separately and scored 56 criteria
out of 10 in six groups (G graphics, W zone and content, M a good and
fun MMO, A animation and detail, U UI and HUD, P polish); a third
merged the two. A `?` means nobody had the evidence to score it. Read
"Top ten gaps" and "Fix-first" for what to do next; `BORROW-R{rnd}.md`
beside this file is the build brief that follows from it.

**Evidence paths.** `O/` and `C/` are the Opus reviewer's shots and
logs and the Codex reviewer's captures and logs; they are kept outside
this repo. `CS/` and `Z/` are this repo at the commit above, and `M/`
is its `docs/media/`.

'''
    # the launch section: keep the room-only commands
    if '## Launch' in body:
        a = body.index('## Launch')
        nb = body.find('\n## ', a + 5)
        b = len(body) if nb < 0 else nb + 1
        launch = f'''## Launch

The reviewers played a copy of this repo at `{sha[:7]}` (`git archive`
into a scratch folder, an install there, then `npx vite` on a free
port), at 402x874 portrait with touch and on desktop.

'''
        body = body[:a] + launch + body[b:]
    for k, v in MEANS.items():
        body = re.sub(r'\b' + k + r' camera rule', 'camera rule', body)
        body = re.sub(r'\b' + k + r' is met', v[0].upper() + v[1:] + ' is met', body)
        body = re.sub(r'\b' + k + r'\b', v, body)
    body = re.sub(r'`?(opus|codex)\.md`?', 'its draft', body)
    body = re.sub(r'tmp/zone-review/[a-z0-9-]+-opus/', 'O/', body)
    body = re.sub(r'tmp/zone-review/[a-z0-9-]+-codex/', 'C/', body)
    body = re.sub(r'the Cratefall anchor', 'the rubric anchor', body)
    return head + body


if __name__ == '__main__':
    slug, outp = sys.argv[1], sys.argv[2]
    rnd = int(sys.argv[3]) if len(sys.argv) > 3 else 1
    folder = f'cleanroom-{slug}' + (f'-r{rnd}' if rnd > 1 else '')
    t = scrub(slug, (ZR / folder / 'REVIEW.md').read_text(), rnd)
    pathlib.Path(outp).write_text(t)
    bad = check(slug, t)
    if bad:
        print(f'{slug}: {len(bad)} leftovers:', '; '.join(bad[:40]))
        sys.exit(1)
    print(f'{slug}: clean, {len(t.splitlines())} lines')
