# Lane brief: the MMO trailer (A59, A60)

> Written by: Claude

You build one part of the 90 s Wildshard MMO trailer. Your row and your
files are in the message that launched you.

Read first: [the plan](../../2026-12-18-opus-mmo-trailer-PLAN.md), then
[the shot list](mmo-shot-list.md), then what your row names. Jake
approved the plan and the build on 2026-12-18, with the plan's
recommended answer to each open question.

He rejects trailers that feel "sloppy". His examples: "the main
character is facing the wrong way", "it just makes bad clips". The
finished cut has to reach 8/10 from a reviewer who was told nothing.

## Who owns what

Everything is in `src/scripts/mmo-trailer/`:

| Folder     | Holds                                         |
|------------|-----------------------------------------------|
| `layers/`  | Recording rooms: hero, light, masks, cameras  |
| `hub/`     | Our own three.js scene and its frame renderer |
| `cut/`     | Compositing, text, score, voice, the edit     |
| `timeline.json` | Beats and shots; only the coordinator edits |

Write only in your own folder, and in `tmp/mmo-trailer/<your row>/`,
which git ignores. If you need a change in another folder, say so in
your report.

## What the parts agree on

- **Time.** 30 fps, 100 bpm, 18 frames a beat, 2,700 frames. Shot names
  and frame ranges come from `timeline.json`. Frame numbers inside a
  shot start at 0.
- **Space.** Metres. The village centre is the origin, x is east, z is
  south, y is up, and 0 is road level on every square. Squares are 500 m
  wide with centres 562.5 m apart. Each room keeps its own axes; its
  recorder adds the offset (and Brasscap's 0-500 origin, and road
  height).
- **Camera file.** JSON, in village space, three.js conventions:
  `{ "fps": 30, "width": 1920, "height": 1080, "frames": [ { "p": [x, y, z], "q": [x, y, z, w], "fov": 50 } ] }`.
  `fov` is vertical, in degrees. The same file drives the hub and a
  room.
- **Frames.** 1920x1080, numbered from `00000`. A picture with nothing
  to key is JPEG at quality 0.94 or better. Anything with a mask, alpha
  or light on black is PNG.
- **Colour.** Frames are sRGB as the canvas shows them. Nobody grades
  another lane's frames in their own folder; the grade belongs to
  `cut/`.

## Rules

- **Rooms are read-only.** Never write in `~/projects/game-demos/*`. To
  build one, export its commit from the shot list into
  `tmp/mmo-trailer/rooms/<room>` (`git archive`), link its
  `node_modules`, and build there. Another lane may be using that copy:
  reuse it, and don't rebuild or delete it. Your scripts are added to
  the page while recording.
- **One browser per lane, two at most,** under a session name that
  starts with your row. Close it, and your servers, when you finish.
- **Everything repeats.** One command remakes your part from committed
  files. Seeded randomness only, and no wall clock.
- **No paid tools, no downloads of assets.** Reuse what the rooms and
  this Mac already have.
- **Look at your frames** at full size, both while working and before
  you report. Step through every frame where something moves, joins or
  appears.
- **Git.** Work on `main` in the shared checkout. `git add` new files by
  name, commit with `git commit -- <paths>`, subject at most 50
  characters, and the trailer
  `Assisted-by: Claude:claude-opus-5-5`. Add a short journal note in
  `project/journal/2026-12-18-mmo-<row>.md`. Commit early; the
  coordinator pushes. Never stash, reset, restore or amend.
- A guard hook blocks shell redirects and git commands whose paths are
  built from variables. Use the Write tool, a script file, or literal
  paths.
- Don't start other agents. Finish the whole row in one go. If it can't
  be done as planned, use the plan's fallback and say so.
- Delete your scratch at the end, except frames the next lane needs.
  Name those in your report.

## Your report

What works, the commands, the files and frames you left and their sizes,
the numbers your row's "done when" asks for, what you looked at and what
is still weak. Say plainly what you did not check.
