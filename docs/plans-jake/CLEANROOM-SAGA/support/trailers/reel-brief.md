# The 60 s reel: eight zones, the big hits

> Written by: Claude

Jake, 2026-12-18 (A57): *"start working on a new 60s wildshard showcase
wow trailer of the 8 zones with the big impact highlights"*.

The zones: Driftwood, Cratefall, Brasscap, Sky Reach, Nalati, Pine
Hollow, Mossgate, Signal Dunes. Not Nine Dragon.

## What it is

- **60.0 s, 1920x1080, 30 fps,** ~10 Mbps, 85 MB at most, plus a web
  copy of 24 MB at most (the home page's host caps a file at 25 MiB)
  and a poster of frame 0.
- **The bar is [TRAILER-BAR.md](TRAILER-BAR.md),** read for 60 s and
  eight zones: B1's length is 60 s, B21's acts stretch, and B26 is
  "every zone's one or two biggest moments". The pass mark is a blind
  8/10.
- **The feeling:** *"wow you were able to build this with only three
  prompts"*. Breadth, scale and finish. Never name an engine or a
  library. "Runs in your browser" is fine.
- **Not eight trailers in a row.** It has its own shape: a cold open on
  one huge moment, the worlds, the play, a breath, then a run of bosses
  and set pieces that keeps getting bigger, then the card. Zones mix,
  matched on motion, colour or action. Every zone appears in at least
  two acts, and none has more than about 10 s.
- **Best moments only.** The leftover nits per room are in
  [blind/](blind/) (the last `-rN.md` of each room). Never use a moment
  named there.

## Material

- **Pictures:** the recorded JPEG frames of every shot, before any video
  encoding, in each room's `tmp/trailer30/` (the `frames` folder; find
  the layout per room, the rooms are in `~/projects/game-demos/`, and
  Cratefall is `showcase-zone-clean-room`). Takes are longer than what
  the 30 s cuts used, so there is unseen footage. Read only: never
  write to or delete from a room. Use these, not the mp4s.
- **What each shot is:** each room's `docs/media/trailer/TRAILER-30.md`
  and the `trailer-30` edit in `tools/media/trailer/cuts.json`.
- **Sound:** one continuous score, from the games' own music (the
  rendered WAVs sit beside the frames). Chopping eight scores into
  2 s pieces is what the old nine-room cut did, and it sounds like
  channel surfing. Pick one score, or two that share a key and tempo,
  and arrange it. Lay each zone's own effects on its pictures, then a
  design layer (booms, risers, whooshes, hits, a sting).
  `support/media/kit/trailer/polish.mjs` and `levels.mjs` show how.
- **Type:** small zone names as they appear are welcome, if they never
  cover the action. The end card is WILDSHARD over a living picture, in
  the showcase site's type and colours
  (`~/projects/games/wildshard/showcase.wildshard.io/src/site/public/`),
  with "Eight worlds. Play them in your browser." and
  `showcase.wildshard.io`. Check every glyph at full size.

## Where it lives

- The cutter: `src/scripts/showcase-reel/` in shard-showcase, the edit
  as data, so a room's new footage can be re-cut with one command. It
  fails clearly when a frame it needs is missing.
- It replaces `src/scripts/hype-trailer/`, whose source files are being
  deleted. Remove that folder in the same commit.
- Output and pieces: `tmp/showcase-reel/` (git-ignored, with an
  `.owner` file). Videos are never committed here.
- It is **not** published anywhere. Jake watches it first.

## Rules

- Main only, commit by pathspec with a journal line in
  `project/journal/2026-12-18-showcase-reel.md`; never `git add -A`,
  `.` or `-u`; never stash, restore or delete what you did not author.
  Follow `AGENTS.md`.
- Subject lines are 50 characters at most. Commits end with
  `Assisted-by: Claude:claude-opus-5-5`.
- Leave pushing to the coordinator.
- The MacBook is shared: two ffmpeg encodes at a time, one browser at
  most. Never end your turn while a job of yours runs.
- Step through every cut, frame by frame around it, before you call it
  done. Most faults show only in motion.
