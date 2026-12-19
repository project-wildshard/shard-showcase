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

## Round 2: a blow needs its swing

The blind review gave the first cut 7. Most of what it disliked was one
mistake made many times. A one-beat shot was cut exactly on the frame
of the blow, which puts the sound on the beat and leaves out the reason
for it: a burst on an empty floor, a man already falling. `late` can now
be negative, so a cut comes two to six frames early, the swing is seen,
and the blow is still on the beat.

Sky Reach's Captain Vane went. In the whole take he never staggers, so
no trim could save it. The middle of the boss act is now six blows in
six beats instead of three shots of two. Nothing was recorded again.

The falling whistle at 9.6 s was Nalati's eagle. And the sound had two
thirds of its energy under 120 Hz, so an eq moves it to the average of
the eight rooms' own trailers.

Nobody has listened to it: the balance is set from numbers. It is not
published. Jake watches it first.

The second blind review gave it 8/10, narrowly: three of the one-beat
boss blows still strain. It went to Jake as it is, since the pass mark
is his and his ears are the check it has not had.

Jake said to update the website with all the new media, so the reel is
now the home page's trailer, in place of the nine-room 45 s cut.
