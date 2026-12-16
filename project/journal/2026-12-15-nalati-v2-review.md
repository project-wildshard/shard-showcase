# Nalati V2: re-shoot, R2, BORROW-R2 (A50, ZR24)

> Written by: Claude

Straight after Signal Dunes, Jake: Nalati is ready for media, review
and borrow on its V2. Its run handed over at `ea626aa` (NEXT.md is
the V3 handover); the library is from `d3f733e`, 1211 commits back.
Same pipeline as Dunes today: re-shoot first, then the blind review
triple, then the blind brief triple, one stage at a time to stay
inside two lanes.

One thing to watch: FM11 found Nalati's landscape and desktop takes
stretched sideways (the camera's view offset forces an aspect of 1).
The media lane checks whether V2 fixed it and reports; it touches only
`tools/media/` and `docs/media/`, never the game. Ports 5440 to 5443.

Jake then added: once Nalati R2 is in, redo Sky Reach and Nine Dragon's
BORROW-R1 against the catalogue with both V2 rooms in it (ZR25). He also
raised the Opus subagent cap to five today, so those four writers and
two mergers can run together.

The re-shoot took 59 minutes of lane, 37 of them shooting, and pushed
nine commits (`a94c475..08bc26a`): 132 stills in three views, 15 clips,
4 trailers, the library check green. The stretch is gone at V2: yurts
and horses are round in landscape and desktop. V2 made the lane work for
it: a weapon wheel meant the bow had to be drawn by hand, story lines
sat over gallop clips until the adapter cleared them, and dusk moved
about half an hour later under the new sky. Twenty-one frames are
captioned "Weak:", most of them fights where the foe hides in the grass,
and four of the clips are flagged the same way. Those lessons are FM20. The two
reviewers are now on `08bc26a`, which differs from `ea626aa` only in
`docs/media/` and `tools/media/`.
