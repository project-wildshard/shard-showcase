# Room brief: one trailer, one command

> Written by: Claude

Jake approved all eight polished trailers on 2026-12-18 (A57): *"update
all the media tooling in the clean rooms so that when new media is
capture it updates these new trailers"*, and *"delete older trailers"*.
One lane per room. Signal Dunes is the reference room and goes first.

## What a room looks like when done

1. **One trailer.** `docs/media/trailer/` holds only these, plus
   `README.md` and `TRAILER-30.md` (and any other non-video doc that was
   there):

   | File                            | What                           |
   |---------------------------------|--------------------------------|
   | `<name>-trailer-30s.mp4`        | the approved master, unchanged |
   | `<name>-trailer-30s-poster.jpg` | frame 0, unchanged             |
   | `<name>-trailer-30s-web.mp4`    | 1080p, sound, 24 MB at most    |
   | `<name>-trailer-30s-loop.mp4`   | 720p, silent, 8 MB at most     |

   - The web copy is what a website plays: static hosts often cap a file
     at 25 MiB (26.2 MB). Two-pass H.264 High, yuv420p, `+faststart`.
   - The loop is the shots before the title card only (0 s to the card),
     so it crops cleanly on a tall screen. No audio track, `+faststart`.
   - Every older cut and its poster is deleted with `git rm`: 15 s, 30 s,
     main, world, quests, action, landscape and portrait.
2. **One command remakes it.** `node tools/media/shoot.mjs trailer`
   records every shot of the `trailer-30` edit and its card (landscape
   only), renders the score, cuts, polishes, sets levels, writes the
   master, poster, web copy and loop into `docs/media/trailer/`, and
   runs `review.mjs` with the edit's own cut times. `shoot.mjs all` does
   the same after the stills and clips. A red review exits non-zero and
   leaves the files already in `docs/media/trailer/` alone.
3. **No dead tooling.** The old edits are gone from `cuts.json`, with
   every shot, cue, card and title only they used. A shot the
   `trailer-30` edit uses stays, whatever its name.
4. **The checks agree.** `floors.json` asks for one 30 s trailer at
   1920x1080 under 45 MB with its web copy and loop, and `check.mjs`
   checks all three files. It must fail if one is missing or too big.
5. **The docs are true.** `docs/media/README.md` and
   `docs/media/trailer/README.md` describe one trailer, the one command,
   the counts and sizes. The trailer README keeps a heading with "30 s"
   in it, then a plain paragraph of one to three sentences a player
   would enjoy reading: a website shows it under the video. Dated
   reviews and history that name old files stay as they are.

## Hard rules

- **The approved master and its poster must stay byte for byte the
  same.** Take their sha256 first and compare at the end. Test runs
  write to the room's `tmp/`, never over them.
- **Leave `tmp/trailer30/frames` alone.** Another job reads those
  recorded frames. Delete only what you make.
- The room is standalone: no mention of any other repo, website, plan or
  ask, in files or commit messages.
- Main only. Commit by pathspec, never `git add -A`, `.` or `-u`; never
  stash, restore or delete what you did not author (the old trailers
  above are the one exception, on Jake's word). `git pull --rebase
  origin main`, then a plain push. Never `--no-verify`, `SKIP_*` or
  force. Commits end with `Assisted-by: Claude:claude-opus-5-5`.
- The MacBook is shared: two browsers at most, closed when done; suites
  one at a time with `--maxWorkers=2`; nothing on another machine.
- Never end your turn while a job of yours is running. Wait for it.

## Proving it

- `check.mjs` gives no failure it did not give before you started (some
  rooms carry old ones; list them), and no trailer failure at all.
- The whole chain after recording runs from the frames already in
  `tmp/trailer30/`, into `tmp/`, and its `review.mjs` is green.
- Recording still works: shoot two shots and the card with the new
  command's path, and look at a frame of each.
- Every shot name in the edit resolves in `shots.js`, and nothing in the
  room refers to a deleted edit, shot or file (`git grep`).
- The room's own typecheck and tests pass, if you touched what they
  cover.

## Report

The commits, the new file sizes, the sha256 match, what `check.mjs`
said before and after, the time a full remake takes (measured or
estimated, say which), and anything you could not do.
