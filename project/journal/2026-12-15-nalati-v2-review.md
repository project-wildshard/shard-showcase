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

Both blind drafts are in. Opus scored V2 6.15 and Codex 6.59, which
puts the pair close to R1's merged 6.16, short of the jump Dunes made
today. Both played to the ending. Both loved the horse (Tulpar, the
herd, the convoy, the race). Both found the fights hidden or toothless:
grass and rain hide attacks, and a full-heal flask means no one dies.
Opus also flags the bow staying third person in the saddle and a slow
first five minutes. The merge is next.

The merge landed at 6.26: up a tenth from R1's 6.16, still seventh of
nine. That is the smallest jump any room has made at V2 (Dunes went up
1.16 today). The riding carried the world to 7.17, and the loading
screen U2 went from 0 to 6. Combat held everything else back. Only one
disagreement needed a ruling: U2, which went to 6 because the still is
a stand-in with no stages or tips. Nothing needed play. The room has
`docs/REVIEW-R2.md` (`de24d66`). Its key now names the evidence prefixes
the merge used: `O/`, `B1` to `B3`, `X/`, `XL`, `S/`, `M/`. The
catalogue and board are rebuilt. The scores page has a new Nalati
paragraph and a dek that leads with it. Polish is now the weakest
category in all nine rooms.

Then the briefs: three blind triples at once, Opus and Codex writers
for Nalati BORROW-R2, Sky Reach and Nine Dragon BORROW-R1, then three
Opus mergers. Five Opus agents at once was the new cap. Nalati merges
at 6.93. Every draft led with combat: two attackers at most, tells
that show in grass, a flask that stops healing everything. Chat came
in from Signal Dunes as the fifth borrow. The Sky Reach and Nine Dragon
writers were told to borrow from the two V2 rooms first. Signal Dunes
gave them nearly everything. Nalati gave Sky Reach nothing, because it
isn't near the best on the rows those borrows target, and its
camera-in-wall check went into Nine Dragon. Both writers dropped fixes
the save and unstuck work had already done since R1 (the Mossback
save, the Crown respawn). Nine Dragon projects 6.92 and Sky Reach 6.80.
The mergers wrote each room's 400-word copy themselves this time, in
the shape I gave, and all three passed `room_copy.check` first time.
The Dunes and Nalati evidence stays in `tmp/zone-review/` until Jake
has read the reviews.
