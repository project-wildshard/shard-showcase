# Lane brief: one room's new 30 s trailer (A55)

> Written by: Claude

You make **one** clean room's new 30 s landscape trailer and ship it,
start to finish, in one go. Jake (2026-12-18) wants each of the eight
to be 10/10: *"really polished and good looking"*, *"a 'wow you made
this with a three shot wow' kind of trailer"*, that *"showcase[s] the
world & gameplay and all the cool shit"*. The old cuts are *"too
sloppy"*: *"the main character is facing the wrong way"*, *"it just
makes bad clips"*.

Your room, its repo and its ports are in the message that launched you.

## Read first

1. `~/projects/games/wildshard/shard-showcase/docs/plans-jake/CLEANROOM-SAGA/support/trailers/TRAILER-BAR.md`:
   the bar, B1-B30. Your cut passes only when every line passes.
2. Your room's `ZONE-DESCRIPTION.md`, `docs/media/README.md` (its
   "Re-shooting it" section has the build, the ports and the commands),
   `docs/media/features/README.md`, `docs/media/clips/README.md`.
3. `tools/media/adapter.js` (the game's verbs: placing the hero,
   spawning foes, god mode, story steps, weather, hour, camera),
   `tools/media/trailer/shots.js` (the old shots: reuse their staging
   tricks, not their framing), `cuts.json`, `audio.ts`, `cut.mjs`.
4. The old 30 s cut, through the review tool, to see what to beat:
   `node tools/media/trailer/review.mjs docs/media/trailer/<old 30 s>.mp4 --out tmp/trailer30/old-review`.

## The tools (copy them in first)

Copy byte for byte from
`~/projects/games/wildshard/shard-showcase/docs/plans-jake/CLEANROOM-SAGA/support/media/kit/trailer/`
into your room's `tools/media/trailer/`:

- `review.mjs`: the machine checks (B1-B6) and the strips a
  reviewer reads. `--card <s>` is where your card starts.
- `polish.mjs`: lays the sound-design layer (booms, risers, whooshes,
  hits, sting) from a `design-30.json` under the game's score and
  masters it to -14 LUFS, keeping the picture as it is.

## What you build

1. **The list and the board:** `docs/media/trailer/TRAILER-30.md`.
   - First, everything the room is proud of (B26): signature places,
     every mount and vehicle, traversal tricks, weather and hours, best
     fights, the boss, set pieces. Every item should be one line, with
     where it is.
   - Then the storyboard, shot by shot. For each shot give the beat
     it starts on, what it shows, the camera move, where the hero faces
     and where the camera sits relative to the hero, and the sound cue.
     Keep to the B21 shape. Aim for 16-22 shots.
2. **The shots:** new entries in `tools/media/trailer/shots.js`, every
   name prefixed `t30-`. Leave the old shots alone: the old cuts still
   read them.
   - Write a helper that turns the hero to face the camera (or
     three-quarter, about 30-40 degrees off) after staging, and use it
     in every shot where the hero is the subject (B7).
   - For running and riding shots, put the camera ahead of the hero or
     beside them.
   - Hide every world-space HUD bit (B12): foe health bars, rings,
     prompts, damage numbers. If the adapter can't, add a media-only
     switch to the adapter, or a minimal flag in the game that is off
     unless media sets it, with its test.
3. **The edit:** a new edit `"trailer-30"` in `cuts.json`, with
   `"file": "<name>-trailer-30s"`, landscape only. Give your
   `cut.mjs` a per-edit `crf` and `bufsize` (default to today's
   values, so old edits cut as before), and set this edit to about
   `crf 16`, `maxrate 12M`, `bufsize 24M`.
   - If `check.mjs` or `floors.json` refuses a file over 15 MB or an
     unknown length, add this edit to `floors.json` with its own cap
     (45 MB) and say so in the room's `docs/media/README.md`. Jake
     raised the cap for these cuts (2026-12-18).
   - The cut is landscape only: no portrait file and no 15 s cut.
4. **The sound:** score states and effect cues in the edit, as the old
   edits do. Then `tools/media/trailer/design-30.json` for `polish.mjs`
   (B29, B30).

## The loop

1. Build HEAD as "Re-shooting it" says, but keep the build and the
   frames in your room's `tmp/trailer30/`, not `$TMPDIR`.
2. Record with `MEDIA_SESSION=t30-<room>`, at most 2 workers:
   `node tools/media/trailer/shoot.mjs l --workers 2 --url $U <shots>`.
   Do the card too, if you change it.
3. **Look at every shot before you cut it.** Pull its first, middle
   and last frames and read them, and fix and re-shoot anything that
   breaks B7-B20. Most of the work is here.
4. Render the score: `render.mjs trailer-30`. Cut:
   `cut.mjs <frames> tmp/trailer30/cut trailer-30 --aspect l`.
   Polish:
   `polish.mjs --video <cut> --score <frames>/trailer-trailer-30.wav --design tools/media/trailer/design-30.json --out docs/media/trailer/<name>-trailer-30s.mp4`.
5. Review:
   `review.mjs docs/media/trailer/<name>-trailer-30s.mp4 --out tmp/trailer30/review --card <s>`.
   Every machine line must pass. Then read **every** strip and the
   sheet against B7-B30 as a harsh outside reviewer would, and write
   the B1-B30 table into `TRAILER-30.md`.
6. Any fail: fix, re-shoot, re-cut, re-review. Repeat until all 30
   pass. Expect three or more rounds; one round is never enough.
7. Poster: `<name>-trailer-30s-poster.jpg`, frame 0 (the cover) at
   1920x1080.

## Ship

- **Rebuild before the last shoot.** The final cut must come from a
  build of a committed HEAD, after any adapter or game change you made
  is committed.
- Commit in your room's repo, by pathspec only:
  - `tools/media/trailer/` (the files you changed and copied in);
  - `docs/media/trailer/<name>-trailer-30s.mp4` and its poster;
  - `TRAILER-30.md`;
  - a section for the new cut in `docs/media/trailer/README.md`,
    marked as the new cut, with the old cuts kept until Jake approves
    (his pick, 2026-12-18);
  - `floors.json` and the `docs/media/README.md` note, if you
    changed them.

  Use a plain subject line, then `git pull --rebase origin main` and
  `git push origin main` through the room's own hooks. Never
  `--no-verify`, never force.
- Run `node tools/media/check.mjs` before the commit.
- Report back:
  - the file path;
  - the room commit SHA;
  - `review.mjs`'s summary line;
  - the B1-B30 table;
  - the shot list with times;
  - anything you could not make pass, and why.

## Rules

- **MacBook only.** Never ssh to the mini or touch it. Work in
  `~/projects/game-demos/<room>-clean-room` only.
- **Load.** One lane at a time per room, at most 2 browser sessions
  (the shoot's workers), each closed when done
  (`agent-browser --session <s> close`). Run tests with
  `--maxWorkers=2`. Kill only what you started. Never end your turn
  while a job you started still runs: wait for it with one
  until-loop.
- **Git.** The room is shared with other agents and with Jake's
  sessions. Commit only your own paths. Never stash, reset, checkout
  or delete what you didn't author. Never `git add -A`, `.` or `-u`.
- **Scratch.**
  - Everything lives in the room's `tmp/trailer30/`.
  - When you ship, delete the build copy and any `node_modules`
    links in it.
  - Keep the recorded frames, the cut and the review until Jake has
    watched: a re-cut without them means shooting every shot again.
- **One shot.** Go until it is shipped. Stop only on a real blocker,
  and then report exactly what blocks you.
- **Game code** changes only when the trailer can't be staged without
  them, kept behind a media-only switch, with tests green.
