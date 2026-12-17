# Sky Reach V2: re-shoot, R2, BORROW-R2 (A51, ZR28)

> Written by: Claude

Jake asked me to pull the nine clean rooms because he thought Sky
Reach had a V2. He was right, and it's the only room that moved: 620
commits since its last brief, up to `1d674b3`. This is a full remake,
not a remaster. In the new pitch you learn to fly a paper kite and
then fly the town itself, Kitewick. The game itself last changed at
`d5d15e8`, and the commits after that only touch NEXT.md.

One caveat. The room's own handover says the run stopped at the
weekly reserve, not at the finish: 31 of its 35 checklist items are
done. Final graphics and sound in ordinary play (7C) and the frozen
release with independent review (8A–8C) are still open, and a save
can roll back after a full browser restart. It does play to the
ending, though, and Jake called it V2, so it gets the same pipeline
as Nalati and Signal Dunes did on the 15th.

The pipeline runs in four steps:
1. Re-shoot the media library, which still shows V1 (shot 12-01).
2. Run a blind R2 triple: an Opus and a Codex reviewer, then an Opus
   merger.
3. Rebuild the catalogue, the board and the scores page.
4. Run two brief triples: BORROW-R2 for Sky Reach, and BORROW-R1 again
   for Nine Dragon. Nine Dragon is now the last room still on V1, and
   its brief should borrow from the new Sky Reach.

Ports run from 5450 to 5454.

The media lane has more to do this time. V1's shot lists aim at a
hoverboard zone with a sky whale. V2 reworked the town, flight and
fights, so expect a lot of re-aiming and some dropped shots. The room
also keeps its own V2 photos and film under `docs/look/`, which the
lane leaves alone.

## The re-shoot

The lane took 1 h 14 min, and only 18 minutes of that was shooting:
13.5 for the stills and clips, 4.7 for the trailers. It pushed nine
commits to the room (`384704f..e932bcd`):

| Section | Shots | Takes |
|---|---|---|
| zone | 55 | 165 |
| golden | 20 | 60 |
| hud | 20 | 60 |
| combat | 32 | 96 |
| features | 24 | 72 |
| clips | 20 | 22 |
| trailers | 4 | 4 |

That's 151 stills and 128 MB. The library is now over its 120 MB
soft line, because V2's islands cost about half as much again per
JPEG. The library check is green. Nothing is stretched in landscape
or desktop.

More of V1 survives in V2 than the plan made it sound: Mossback, the
Cinder Gull and Vane all still exist. So every V1 shot found a V2
subject and nothing was dropped. The lane added six new shots: Oda's
kite, Kitewick under sail (twice), casting off, the ram and the Reach
panel.

Fourteen captions are marked "Weak:". Most are combat, where V2's
bosses throw the hero out of frame. The Keelwarden's slam beats any
lens.

The lane's lessons for the kit: the touch stick steers relative to the
camera, and a lens built for two aspects needs checking in both.

The two blind reviewers started at `e932bcd`: Opus on port 5452, Codex
on 5453.

## The blind drafts

Opus scored V2 6.71 and Codex 7.12. That's a big jump from R1's 5.84,
where both reviewers stalled in the first fifteen minutes, short of
the board. This time both reached the end. Both loved the flying, and
both called it the game. Codex gave the town banking on its line a 9
for signature moment. Opus found the look (gold against plum) and
Kitewick as a hub near shipping quality.

The gaps Opus found are what keeps polish lowest, at 5.83:
- edges that drop you, and two places to get stuck, one under the
  Orchard bridge;
- a camera that buries itself in walls and in Harrow;
- light melee against an 8,712 HP boss;
- an ending that is only a toast, and no day, night or weather.

Neither reviewer could make the restart bug from NEXT.md happen: the
save held through a hard kill and through an ordinary restart.

One slip of mine: I told reviewers to read NEXT.md for what to check.
It has one line quoting the room's own score of an earlier V2 build
(7.24), and Codex saw it. The merger was told so, and checks that
Codex's high scores rest on play.

## The merge: 6.82, from last to fourth

The merge landed at 6.82, up 0.98 from R1's 5.84. That takes Sky
Reach from last of nine to fourth, level with Brasscap.

| Category | Merged |
|---|---|
| Graphics | 7.17 |
| World | 7.25 |
| MMO | 6.75 |
| Animation | 6.88 |
| UI | 6.90 |
| Polish | 6.00 |

No criterion split by 3. Four split by 2, and the merger settled each
from the captures.

One thing was settled by play. Opus said the ending is only a toast.
Codex had seen an end card, but only in the room's debug build. So the
merger played the last quest in the story build. The card does come,
2.6 s after the toast. Then it vanishes the moment you press Space:
its button takes the focus, and Space is also jump. That's now on the
fix-first list.

On Codex seeing the earlier 7.24: the merger found no sign it pulled
the scores. Every 8 and 9 Codex gave cites its own play. The merger
still lowered W12 from 9 to 8, because Codex flew the town only from
a workshop start.

What's in the room and what changed here:
- The room has `docs/REVIEW-R2.md` (`5082b75`), with its evidence key
  rewritten for this merge's prefixes (`CX/`, `M/` for the merger,
  `media/`, `room/`).
- The catalogue and board are rebuilt. G4, W10, U4, P4 and P6 still
  have no room at 7.
- The scores page has a new Sky Reach paragraph and a dek that leads
  with it. Nine Dragon is now the only room still at V1.

The four brief writers started as soon as the catalogue was in:
- Opus and Codex for Sky Reach BORROW-R2;
- Opus and Codex for Nine Dragon BORROW-R1, told to borrow from Sky
  Reach first, then Dunes and Nalati.
