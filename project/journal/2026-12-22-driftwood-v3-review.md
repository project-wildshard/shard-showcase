# Driftwood V3: media, R3 and the borrow files (A68, ZR30)

> Written by: Claude

Jake says Driftwood has a V3 and wants the usual round: new media, a full
review, then the borrow files. The run closed today at `3ebd7145`, 329
commits past R2.

Two things came first, both from Jake while I was reading in.

**The room was grading itself.** Its docs were full of its own marks, in
every file a reviewer opens first. Jake said to take them out, so a
subagent did: 69 files, every finding kept, every grade gone (room
`98390a58`). The reviewers also get prepared source trees without the old
reviews, the borrow files, the research notes that quote our scores, or
the git history. Last round Codex saw a score in NEXT.md; this round there
is none to see.

**The opening cutscene was far too bright.** Filmed on a fixed clock, it
was four faults at once: the storm took four seconds to fade in, over a
pink sunset; the hour was pinned to peak golden; the storm never came past
four fifths; and the crash held a pure white screen for a second and a
half before a noon beach. It is now a night storm from the first frame and
the crash cuts to dark (room `a7e9b133`). Mean brightness went from about
48% to 31%. It had to land before the shoot, or the library, the trailer's
first shot and the review would all have kept the broken one.

Jake also says the game crashes on his phone. It runs here, but only in
Chrome on a Mac, which proves nothing about Safari's memory. The A67
session has that fix. The merger will be told, because no lane can
measure it.

The media lane shoots desktop first and the phone views last, in case the
iPhone fix changes phone pictures. The reviewers started beside it rather
than after it, since they shoot their own evidence.

## The push gate and a busy Mac

The first commit wouldn't push, three times. `lane-live.mjs` gave `lsof`
2 s to list processes; at a load of 70 it overran, so every folder read
as "live" and the leftovers test failed. It passed as soon as the load
dropped. The limit is now 10 s, as the same file already had for `hc`.
The file is repo-kit's: the change has to go there too, or the next stamp
undoes it.

## Both R3 drafts are in

Opus gives Driftwood V3 7.94, Codex 7.03; no row differs by 3 or more, and
Opus is higher in every category. Both met trouble with the boat in Port
Barnacle harbour. The merger settles whether a player gets stuck there.
Codex wasn't fully blind: the session brief prints ask A28, and that line
holds Driftwood's R2 total. It declared so. Before the next blind Codex
run, the open asks must not carry a score.

## R3 merged, first of nine

The merger replayed the four disputed spots on the fixed clock. Nobody
is stuck at Port Barnacle or the Lanternroot riser: those stalls were
the bots' own. The lookout waypoint is a real fault; it flips once a
second and never leads up the stairs. Stability is 4, under both
drafts, because Jake's iPhone crashes and neither lane could see that.

The catalogue now has Driftwood on top of many rows, so the other rooms'
borrow files are stale. Seven get a blind refresh. Nine Dragon doesn't:
its V1 city and story are deleted for the rebuild, and a brief from the
V1 review would describe a game that is gone.

The two older scores links belong to another Claude login and can't be
updated from this one, so the page has a new link.

## Eight borrow files

Driftwood's BORROW-R3 is new, and seven rooms got theirs rewritten
against the new catalogue, each by two blind writers and a merger.
Driftwood V3 is now a source in every one. The mergers projected lower than
the writers: they wouldn't count physics or "built well" at 7, because
no room has got there.

Three calls worth remembering. Nalati keeps the third-person saddle
bow, because the room's V2 plan says to take the miss. Whale Song's
missing whale went back into Driftwood's list by hand: the review never
saw it, but the media lane did and the code agrees. And ten wide phone
views shot from the iPhone fix (`4cd62f8b`) look the same as the
library, so nothing was re-shot.
