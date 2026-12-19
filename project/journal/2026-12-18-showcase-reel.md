# The 60 s reel: eight worlds, one tune

Jake asked for "a new 60s wildshard showcase wow trailer of the 8 zones
with the big impact highlights". The old hype cut stitched finished mp4s
together and changed the music every two seconds. This one goes back to
the recorded frames and has one score, so `src/scripts/hype-trailer/`
went in the same commit that brought `src/scripts/showcase-reel/`.

Everything hangs on one number. At 128 bpm, 32 bars is exactly 60 s, so
the edit is written in beats and every blow is placed by the frame it
lands on. Where a blow comes too early in its take, the cut waits two
frames instead of the blow being late.

The score is the odd part. The plan was to patch Pine Hollow's
generative music and let it play, but it has no idea where a trailer
wants to breathe. So `score.js` writes the piece note by note and plays
it on that game's own instruments: 3/4 under the worlds, so each world
gets a bar and a chord, then 4/4 when the running starts. The timpani
was first stuck on D under an E flat chord, which the measurements said
nothing about. Reading the notes did.

Three things the pictures taught. Driftwood's jaws looked like the cover
in a thumbnail and like cardboard at full size, so Signal Dunes'
mountain opens it. Nalati's mounted duel has both swords pointing away
from each other on the hit, so the Khan's hall took its place. And the
end card is eight falling shards, because the name asked for it.

The browser tool gives up on any one call after 30 s, and a server in
the same process as a blocking call never answers it. Both cost a run.

Nobody has listened to it: the balance is set from numbers. It is not
published. Jake watches it first.
