# Media parity spec

> Written by: Claude

The bar every zone clean room's `docs/media/` must reach: what
Cratefall's library has (`showcase-zone-clean-room` at `3afcd88`,
shot from `851f7c8`), restated as sections, formats and floors. The
[media plan](../../../../../project/archive/2026-11-30-opus-cleanroom-media-PLAN.md) owns the
rows. This spec stays here. A room gets only `kit/` (copied to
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
| `zone/`     | Every part of the map; day, night, storm    | 30      |
| `golden/`   | The golden frames, "now" column only        | 15      |
| `hud/`      | HUD contexts and every panel, 3 layouts     | 40      |
| `combat/`   | Weapons, skills, enemies, elites, bosses    | 20      |
| `features/` | One showcase per system                     | 20      |
| `clips/`    | Frame-stepped gameplay videos               | 15      |
| `trailer/`  | 30 s and 15 s, landscape and portrait       | 4       |

- **HUD views:** at least 15 portrait, 8 landscape and 8 desktop
  stills. Cratefall has 35, 13 and 11.
- **Cratefall's counts:** zone 42, golden 25, HUD 59, combat 27,
  features 29, clips 18, trailers 4. The floors are about 70% of
  those, so a smaller room can reach parity without padding.
- **Every section** has a `README.md`. `readme.mjs` writes it from
  `shots.js` and `clips.js`.
- **The root `docs/media/README.md`** has the game in one paragraph,
  the section table and the counts. It also has these headings: "What
  is not here yet", "Below the floor", "Hooks added", "How it was
  shot" (it names the commit, in backticks) and "Re-shooting it".
  `kit/media-readme.template.md` is the start.

## Formats

These are Cratefall's. `floors.template.json` carries them, so the
checker reads them from the room.

- **Stills:** JPEG q80 at CSS size: portrait 402x874, landscape
  874x402 (both rendered at device ratio 2, then scaled down), desktop
  1440x900. A `detail` still keeps device pixels (804x1748).
- **Clips:** H.264 at 30 fps, at most 10 s, CRF 28, `+faststart`, no
  audio, at most about 3 MB. Portrait is 540x1174, landscape 1174x540,
  desktop 960x600. A poster JPEG sits beside each, at still size.
- **Clip timing:** the game is frozen, then stepped two simulation
  frames per video frame.
- **Trailers:** 30 s and 15 s, each at 1920x1080 and 1080x1920. They
  are H.264 High, yuv420p, 30 fps, with AAC 160k at -16 LUFS and
  `+faststart`, under 15 MB each. Each has `<file>-poster.jpg` at the
  same size.
- **Trailer content:** the frames are the game's canvas only, and the
  soundtrack is the game's own audio, rendered offline.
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
(per view too), the README headings and commit, the links, the JPEG
sizes, and with ffprobe the clip and trailer formats. It also scans
for foreign names. `kit/README.md` has its flags.

Calibration, 2026-11-30 (CM1):

- **Cratefall passes.** It was run with the template's floors, HUD
  view floors of 30, 12 and 10, its three README headings (it predates
  "Below the floor" and "Hooks added") and `--allow-name cratefall`,
  since the game's own name is on the list.
- **An empty `docs/media/` fails.** The checker lists the missing
  README and all seven sections.
