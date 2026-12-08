# Driftwood: three new trailers (A46)

Jake wanted three fresh trailers for the Driftwood clean room, not a
re-cut of the old one: a 45 s main, a 30 s world one, a 30 s quests
one. They landed in the room as 045338c, landscape and portrait.

How: 45 new shots, most of them starting from a still's own staging
and adding a camera move, so each place is framed the way the stills
already proved. The quests cut needed the HUD on, which the canvas
recorder can't see, so `screen` shots step the clock one frame at a
time and take a page screenshot each step. Text over picture
("supers") is drawn once per edit in a page with the game's Nunito
and laid on by ffmpeg's overlay, because this ffmpeg has no drawtext.

What bit: the camera inside Emberpeak's mesh (two shots dropped), the
whale that flies inside Driftwood's roots, a dawn shot staged under
water, the Gull's deck in portrait where the follow lens collides into
the mast (a lens riding over the rail fixed it), and supers that
silently came out empty because a Blob POST tripped a CORS preflight.

The old cuts stay as they are since the showcase site points at them.

Later: Jake saw a black first frame on the 45 s cut. I'd faded main
and world in from black, and the first frame is what a player shows
as the cover. Fades gone (room dca81c8). Re-cutting meant re-recording
every shot, because I'd deleted the frames as soon as it pushed: keep
them until Jake has watched.
