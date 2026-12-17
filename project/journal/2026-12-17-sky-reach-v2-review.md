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
