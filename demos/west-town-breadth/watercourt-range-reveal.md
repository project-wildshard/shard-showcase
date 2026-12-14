# A continuous view from the Watercourt to the South Range

Use `?preset=wildshard-after-rain-watercourt&watercourt-range-reveal` to
enable the native scene camera. Its 18.55 m connector uses the original
quay floor and joins the 98 m Range Gate walk exactly, without a cut.
The preview changes neither the floor geometry nor movement. It is a
location and composition review, not a claim of player input.

```sh
node watercourt-range-reveal-test.mjs
node capture-watercourt-range-reveal.mjs REVIEW_URL OUT_DIRECTORY 48
ffmpeg -framerate 4 -i OUT_DIRECTORY/%03d.jpg -vf fps=24,format=yuv420p -movflags +faststart REVIEW.mp4
```

The optional `&watercourt-range-play` control uses keyboard or touch
movement and the original floor, rejecting occupied positions inside a
bounded review corridor. Compared with the scripted scene camera, player
heading and speed are unrestricted within that corridor. This is still
local preview movement, not a public build or a new collider setup.
