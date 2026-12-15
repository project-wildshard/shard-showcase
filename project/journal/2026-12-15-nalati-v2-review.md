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
