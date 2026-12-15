# Signal Dunes V2: re-shoot, then R2 (A49, ZR22)

> Written by: Claude

Jake: update the Dunes media, then the full V2 review. The room
finished its V2 run (`b5521f8`, now `6c24d35` with NEXT.md tidied)
and went live as V2 on the showcase site today. Its media library is
from `b970912` on 2026-12-01, 1149 commits back, so every frame a
reviewer would cite shows a game that no longer exists. Same call as
Mossgate R3: re-shoot first, review after.

The room's `tools/media/` has drifted from the kit (its own
`shoot.mjs`, `init.js`, `cut.mjs` and a `bake-arrival.mjs`), so the
media lane uses the room's tools as they are. Lanes run one after
another to stay inside the two-lane MacBook rule: media alone (3
browsers), then the Opus and Codex reviewers side by side, then the
merger. Ports 5430 (media), 5431 (its audio render), 5432 (Opus),
5433 (Codex).

## The re-shoot

The lane re-shot everything in about 33 minutes of shooting (51 for
the whole lane): 153 stills in three views, 16 clips (whip-pull
dropped, the lancer never stayed in the whip's reach), both trailers
in both aspects. Room `48d3b80f..2cbb10ae`, check passes, ~110 MB.

The find worth keeping: V2 added a weather pin for media, and it
silently beat the adapter, so the seven-moods clip sat on one sky and
the sandstorm never came. The adapter now keeps the pin in step and
hands the weather back for happenings. qa flagged every take as
"changed" (true after a remaster) and caught none of the real faults;
the lane found them by looking at frame strips. Those lessons are
FM19. Two old "not yet" entries are gone: a lightning still now
catches a bolt, and the boss dusk shows the mountain breaking up.

The reviewers then started side by side on `2cbb10ae`: Opus as a
subagent, Codex (GPT 6.2 sol, high) as `codex exec` under hc.

## The drafts

Both landed about an hour in, and closer than any pair so far: Opus
7.24, Codex 7.17 (R1 merged 5.94). No criterion differs by 3 or
more; both left only U4 and P6 at `?` (no phone, shared machine). They
agree on the shape: the Singer, whip climbs and Uzur-Tor carry it;
loose slopes, a camera that buries itself in rock and golems, and
early fights against over-level foes hold polish back (6.67 and
6.50). Both needed the room's debug and bots to reach the ending.

## Merged: 7.10, first of nine

The merger didn't need to play: nothing split by 3, and the one
2-point gap (W8, exploring pays) went to 7 on Codex's captures of a
cache, a shard and a rubbing paying out. It took polish to 6.50 and
P7 to 6, because neither run reached the ending on its own: Opus used
the room's debug jump and bots, Codex its Chapter 9 save, staged
travel, two debug heals and a debug turn for the crown prompt. That
is the headline for the next run, more than any score.

At 7.10 Dunes edges Cratefall R3 (7.02) for first, from eighth. It
leads graphics, animation, and ties UI and polish; world and MMO are
third. In the room as `docs/REVIEW-R2.md` (`37bab67`); `review_copy`
needed the merged header's SHA in backticks, and its "BORROW beside
this file" line was softened since no R2 brief exists yet. The pairs
only rewrapped (no Dunes pair), so they were restored. The scores
page got a new Dunes paragraph, Mossgate's "best-animated" line
corrected, and the intro; republished at the same link (it is public)
and sent as a file. The board took the new data and catalogue.

Scratch: the Codex build copy (477 MB) is gone; the ~150 MB of O/ and
C/ captures the review cites stay in `tmp/zone-review/` until Jake
has read it (its `.owner` says so).

## BORROW-R2

Jake said yes to the brief. Same triple as Mossgate R3's: two blind
writers (Opus subagent, Codex under hc), read-only, so no browser
load, each allowed the room's BORROW-R1 to mark what is still open.
Dunes is now the catalogue's best on several criteria itself, so the
writers are told to borrow only where someone else, or the outside
bar, beats it. Polish first: the brief has to make the ending
reachable on an ordinary run.

Both writers agreed on the shape (Opus 7.45, Codex 7.37): the
camera, footing, the first road, phone givers and a quiet fight HUD.
Three of R1's five borrows are still open (camera, fair fights, the
fight HUD); the desert folk and a working Lastwater landed. The
merger folded Codex's "earn the last signal" into fix one, so the
first thing V3 does is prove a person and a bot can finish without
debug help. 7.44 projected, every category 7.25 or more; polish only
clears 7 if those two runs to the credits really happen. ROOM.md is
400 words, clean, in the room as `docs/BORROW-R2.md` (`65b4827`).
