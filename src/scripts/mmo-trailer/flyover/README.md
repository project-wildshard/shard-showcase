# The flight over the world

> Written by: Claude

Twenty-five seconds, one lens, all nine squares: a video of its own, not
a part of the trailer. `./make.sh` makes it, `./make.sh draft` a small
quick one.

 - `path.js` is the flight: where the lens is, which way it looks, how
   wide. Everything else follows from it.
 - `camera.mjs` writes it out; `clear.py path` says how near it comes to
   the land, after `record.mjs scan all` has made a cloud of points of
   each room.
 - `record.mjs` flies each real game along the path (with `../grid`),
   only for the frames that can see it. `light.mjs` sets the hour in
   each game on each frame, and where the game thinks its camera is.
 - `hub.js` is the hub's module `flyover`: the day that passes over what
   we draw ourselves (`day.js`), lamps and windows, the wisp at the
   start, and a tint for each recorded square (`moods.js`). The shot is
   `../hub/shots/flyover.js`.
 - `sound.py` is the music and the wind, played by the trailer's own
   band.
 - `encode.sh` cuts the video from the frames and the sound.

To find a path without recording: `node ../hub/render.mjs flyover --hide
recorded --draft --every 15` draws stand-ins from the top views.
