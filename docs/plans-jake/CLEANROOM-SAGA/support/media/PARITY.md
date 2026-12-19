# Media parity spec

> Written by: Claude

The bar every zone clean room's `docs/media/` must reach: what
Cratefall's library has (`showcase-zone-clean-room` at `3afcd88`, shot
from `851f7c8`), restated as sections, formats and floors. The [media
plan](../../../../../project/archive/2026-11-30-opus-cleanroom-media-PLAN.md)
owns the rows. This spec stays here. A room gets only `kit/` (copied to
`tools/media/`) and its floors (`tools/media/floors.json`).

## Standalone rule

Jake, 2026-11-30: the rooms *"should know nothing about this shard
showcase repo, so everytihng that goes into those repos must be
standalone etc. no back links."*

- Nothing in a room names or links this repo, Wildshard, the Kitchen
  Sink, Cratefall or a plan or ask id. That covers files, file names,
  code comments, READMEs and commit messages.
- `kit/` is copied in whole and runs on its own, with no imports or
  paths back here. Its wording is generic ("the game", "the room").
- `check.mjs` enforces this rule in the room. It scans `docs/media/`,
  `tools/media/` and the `git log` of both. Its word list is stored
  base64-encoded, so the kit never spells the names itself.
- This repo may know about the rooms. No room may know about this repo.

## Sections

| Section     | Holds                                       | Floor   |
|-------------|---------------------------------------------|---------|
| `zone/`     | Every part of the map; day, night, storm    | 30 shots|
| `golden/`   | The golden frames, "now" column only        | 15 shots|
| `hud/`      | HUD contexts and every panel                | 15 shots|
| `combat/`   | Weapons, skills, enemies, elites, bosses    | 20 shots|
| `features/` | One showcase per system                     | 20 shots|
| `clips/`    | Frame-stepped gameplay videos               | 15      |
| `trailer/`  | One 30 s trailer: master, web copy, loop    | 3 files |

- **A still floor counts shots,** and every shot has three takes (see
  "Three views"). Each view also has a floor of its own: at least the
  section's floor of takes, so `zone` needs 30 portrait, 30 landscape
  and 30 desktop takes. A room lowers one view as `zone.d`.
- **HUD** was 40 stills split by view (15 portrait, 8 landscape, 8
  desktop) before every still had three takes. It is now 15 shots,
  45 takes; the rooms have 18 to 26 HUD shots.
- **Cratefall's counts:** zone 42, golden 25, HUD 59, combat 27,
  features 29, clips 18, trailers 4 (stills, before three views). The
  floors are about 70% of those, so a smaller room can reach parity
  without padding.
- **Every section** has a `README.md`. `readme.mjs` writes it from
  `shots.js` and `clips.js`.
- **The root `docs/media/README.md`** has the game in one paragraph,
  the section table and the counts. It also has these headings: "What
  is not here yet", "Below the floor", "Hooks added", "How it was
  shot" (it names the commit, in backticks) and "Re-shooting it".
  `kit/media-readme.template.md` is the start.

## Three views

Jake, 2026-12-01: *"Can we have landscape HUD, desktop HUD, can we
re-take all the images once in portrait, once in desktop, once in
landscape ? Show all three for each ?"*

- **Every still is shot three times,** once per layout, each with that
  layout's own HUD: `<name>-p.jpg` (402x874), `<name>-l.jpg` (874x402)
  and `<name>-d.jpg` (1440x900). Golden stills keep the HUD off in all
  three.
- **The escape hatch is `single`.** A still may be shot in fewer views
  only when its shot carries `single: '<reason>'` with the views it
  has, and the room's `docs/media/README.md` lists it under "Single-view
  shots" with the same reason. A good reason comes from the game (a
  control that exists on touch only), never from a take that framed
  badly. A one-view still is `<name>.jpg`.
- **A bad take gets a lens, not a pass.** A lens framed for a tall
  phone can show the map's edge or lose its subject on a wide screen;
  the kit takes per-view lens overrides for that (`kit/README.md`,
  "Three views").
- **Clips and the trailer are unchanged:** a clip keeps its own views,
  portrait when it names none; the trailer is landscape only.
- **Shown together:** each section README puts a shot's takes in one
  row at one height, portrait, landscape, desktop, each linked to its
  full-size file.
- **Size:** a desktop take is about 135 KB on a HUD frame and up to
  about 200 KB on busy scenery, against 55 to 70 KB for a phone take.
  A room's library grows by roughly 40 MB. With the one trailer at up
  to 77 MB in three files, the folder's cap is 160 MB.

## Formats

These are Cratefall's. `floors.template.json` carries them, so the
checker reads them from the room.

- **Stills:** JPEG q80 at CSS size: portrait 402x874, landscape
  874x402 (both rendered at device ratio 2, then scaled down), desktop
  1440x900, one take of each per still. A `detail` still keeps device
  pixels (804x1748 portrait, 1748x804 landscape).
- **Clips:** H.264 at 30 fps, at most 10 s, CRF 28, `+faststart`, no
  audio, at most about 3 MB. Portrait is 540x1174, landscape 1174x540,
  desktop 960x600. A poster JPEG sits beside each, at still size.
- **Clip timing:** the game is frozen, then stepped two simulation
  frames per video frame.
- **The trailer:** one, 30 s, landscape, 30 fps, H.264 High, yuv420p,
  `+faststart` (Jake, 2026-12-18, A55 and A57; it replaces the four cuts
  of 30 s and 15 s, landscape and portrait). Three files and a poster:

  | File                            | Size      | Sound | Cap   |
  |---------------------------------|-----------|-------|-------|
  | `<name>-trailer-30s.mp4`        | 1920x1080 | yes   | 45 MB |
  | `<name>-trailer-30s-web.mp4`    | 1920x1080 | yes   | 24 MB |
  | `<name>-trailer-30s-loop.mp4`   | 1280x720  | none  | 8 MB  |
  | `<name>-trailer-30s-poster.jpg` | 1920x1080 |       |       |

  The web copy is what a site plays (static hosts often cap a file at
  25 MiB). The loop is the shots before the title card only. The shared
  website reads these names, so they are fixed.
- **Trailer content:** the frames are the game's canvas only, and the
  soundtrack is the game's own audio, rendered offline, at -14 LUFS. A
  synthesized sound-design layer (`trailer/polish.mjs`) may sit under
  it. The bar is
  [../trailers/TRAILER-BAR.md](../trailers/TRAILER-BAR.md).
- **One command** (`shoot.mjs trailer`) records the edit's shots and
  card and remakes all four files; `trailer/make.mjs` is the part after
  recording. How a room moves to it:
  [../trailers/retire-brief.md](../trailers/retire-brief.md).
- **Shooting:** from a production build of a committed HEAD, made with
  `git archive` in a scratch copy. Every shot starts from a fresh save
  on a seeded RNG, at the phone quality tier.

## Caption rule

Every still and clip has three lines:

- **What:** what is really in the frame. Describe what is there, not
  what was meant to be there.
- **Where:** how to reach it in the game: a place, coordinates or a
  menu path.
- **Why:** the design reason, and the doc or code that holds it.

If a frame is kept only because it is the best there is, its caption
starts "Weak:" and says what is wrong. If a staged shot does not show
its thing, drop it and list it under "What is not here yet". Never
caption around a frame that misses.

## Below the floor

A room lowers a floor only in its own `docs/media/README.md`, never in
`floors.json`. It writes one bullet per key, then the new floor, then
a reason of at least a sentence:

```md
## Below the floor

- `hud.l`: 0. The game has no landscape layout.
- `zone`: 18. One small valley; every part of it is shot.
```

A key is a section (`zone`) or a section and a view (`hud.l`). Good
reasons come from the room's content, such as no day cycle, no
weather, ranged combat only or a single layout. The
[review](../../../../../project/archive/2026-11-30-opus-cleanroom-media-PLAN.md) lists them per
room. "Not enough time" is not a reason; commit what passed and stop.

## The checker

From the room root: `node tools/media/check.mjs`. It covers the floors
(per view too), every still's three takes and the single-view list,
the README headings and commit, the links, the JPEG sizes, and with
ffprobe the clip and trailer formats. It also scans for foreign names.
`kit/README.md` has its flags.

Calibration, 2026-11-30 (CM1):

- **Cratefall passes.** It was run with the template's floors, HUD
  view floors of 30, 12 and 10, its three README headings (it predates
  "Below the floor" and "Hooks added") and `--allow-name cratefall`,
  since the game's own name is on the list.
- **An empty `docs/media/` fails.** The checker lists the missing
  README and all seven sections.

Calibration, 2026-12-01 (MV1, the three-view checker):

- **Mossgate's library fails,** as every room's does until its MV row
  re-shoots it. Run from a scratch copy of its `tools/media/` with the
  new `check.mjs` and floors, it names 139 stills under "takes": all
  151 shots but the 12 HUD shots that already had three takes. It
  adds 9 per-view floor lines.
- **The fixture passes.** `three-view-fixture.mjs` here builds a
  library with three takes per still and two single-view shots, and
  checks that `readme.mjs` writes one row per shot. It passes
  `check.mjs`, then fails it seven ways, one break at a time. Re-run it
  after any change to the checker:
  `node docs/plans-jake/CLEANROOM-SAGA/support/media/three-view-fixture.mjs`.
