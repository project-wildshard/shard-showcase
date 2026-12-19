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
   the counts and sizes. Dated reviews and history that name old files stay as
   they are.
6. **The paragraph visitors read.** A live website shows, under the
   video, the first plain paragraph under the first `##` or `###`
   heading in `docs/media/trailer/README.md` that contains "30 s". It
   skips paragraphs that start with a link, image, table, list or quote.
   Make that paragraph one to three sentences for a player about what
   the trailer shows: no file names, bitrates, commits, commands, "not
   yet approved" or relative links. Specs and remake steps go below it.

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

## Taking this into a room

Signal Dunes is done and is the worked example: compare with its
`tools/media/`, `docs/media/README.md` and `docs/media/trailer/README.md`
(`~/projects/game-demos/signal-dunes-clean-room`). KIT below is
`~/projects/games/wildshard/shard-showcase/docs/plans-jake/CLEANROOM-SAGA/support/media/kit`.

### How it works

- `trailer/edit.mjs` reads `cuts.json` and works out the takes to record,
  every cut time, the card time and the file names.
- `shoot.mjs trailer` records those takes, landscape only, into
  `serve.mjs`'s `--out`, then runs `trailer/make.mjs`.
- `make.mjs --from <frames>` does the rest in `tmp/trailer-make/`:
  render, titles (if the edit has any), cut, polish, levels (if the
  design has any), review, web copy, loop. It only reads the frames
  folder. It publishes to `--out` when the review is green.
- `make.mjs --copies <master.mp4>` makes only the web copy and the loop.

### 1. Copy, fill in

Take the sha256 of the master and poster, and run `check.mjs`, first.

| File in `tools/media/` | What to do                                    |
|------------------------|-----------------------------------------------|
| `trailer/edit.mjs`     | Copy. No edits                                |
| `trailer/make.mjs`     | Copy. No edits                                |
| `shoot.mjs`            | Copy. Mossgate: merge, it has its own flags   |
| `check.mjs`            | Copy. Mossgate, Cratefall: merge, they differ |
| `README.md`            | Copy                                          |
| `trailer/jobs.mjs`     | Copy in Brasscap, Pine Hollow, Sky Reach and  |
|                        | Mossgate; else keep the room's                |
| `trailer/cut.mjs`      | Keep the room's: it cut the approved master   |
| `trailer/card.js`      | Keep the room's: it holds the room's title    |
| `trailer/render.mjs`   | Keep the room's                               |
| `trailer/polish.mjs`, `levels.mjs`, `review.mjs` | Already the kit's   |

To merge, start from the diff of the room's file against the kit's
*previous* one: `git show d6958467^:<path in this repo>`. Keep what is the
room's own and take the new trailer parts.

- **`floors.json`:** replace the whole `trailers` block with the one in
  `KIT/floors.template.json`, put the room's name in the three file
  names, and set the trailer section's `min` to 3. The loop's `secs` is
  the card's start (25.97 in Sky Reach, 26 elsewhere). `maxMBFor`,
  `files`, `capMB`, `lengths` and `sizes` from before all go.
- **`cuts.json`:** delete every edit but `trailer-30`. The tools refuse
  to guess between two.
- **`design-30.json`:** hand steps become fields. Mossgate: `"lufs":
  -15.3`. Sky Reach: `"scoreTrim": 0.045`. Nalati has no `levels`, so
  that step is skipped; do not add one.
- **Cratefall:** its card folder is `card30`, not `card-30`. Add
  `"cardPrefix": "card"` at the top level of `cuts.json` (or rename the
  variant, if you take the kit's `jobs.mjs` and `cut.mjs`).
- **Nalati:** `shots.js` builds `'t30-duel-' + v` at run time, and the
  tools read shot names as text. Write `name: 't30-duel-a'` and
  `name: 't30-duel-b'` out in full.

### 2. Delete

- `git rm` the old cuts and posters, each by name.
- In `trailer/shots.js`: every shot the edit does not use, then the
  helpers only those used. `node tools/media/shoot.mjs list` marks the
  leftovers "not in the edit".
- In `adapter.js`: the old `trailer.card`, `trailer.cardScene` and
  `trailer.cards` entries the edit does not use. Brasscap, Pine Hollow
  and Sky Reach use the plain card (`"card": true`): keep theirs.
- Tools only an old edit used: `supers.ts` and the supers step in
  Driftwood's `render.mjs`, `titles.mjs` in Mossgate (`trailer-30` has
  neither), and options in `cut.mjs` nothing calls any more.

### 3. Make the two copies, from the approved master

```sh
node tools/media/trailer/make.mjs --copies \
  docs/media/trailer/<name>-trailer-30s.mp4
```

This is the only run that may write to `docs/media/trailer/`.

### 4. Prove it

```sh
# the chain after recording, from the frames already there (about 1 min)
AUDIO_PORT=<port> MEDIA_SESSION=<name>-make \
  node tools/media/trailer/make.mjs --from tmp/trailer30/frames \
  --out tmp/make-proof --keep

# recording: build HEAD, serve it, shoot two shots and the card
mkdir -p tmp/remake/build
git archive HEAD | tar -x -C tmp/remake/build
ln -s "$PWD/node_modules" tmp/remake/build/node_modules
(cd tmp/remake/build && npx vite build)
node tools/media/serve.mjs --dir tmp/remake/build/dist \
  --out tmp/remake/frames --port <port>      # in the background
node tools/media/shoot.mjs --url http://127.0.0.1:<port> --workers 2 \
  --out tmp/remake/media trailer/<shot> trailer/<shot> trailer/card-<v>
```

Compare the proof's master with the approved one by eye (a tile of one
frame a second of each) and look at one frame of each new take. The card
is `trailer/card` when the edit says `"card": true`.

### 5. Docs

`docs/media/README.md`: the section table row, the counts and size, "How
it was shot" (the trailer's own commit and date), step 4 of "Re-shooting
it", the sizes paragraph. `docs/media/trailer/README.md`: rewrite it from
Signal Dunes's. Its first `##` heading is "<Name> in 30 s" and the
paragraph under it is for players (item 6 above); no earlier `##` or
`###` heading may contain "30 s". Then grep for what is gone:

```sh
git grep -n -i -E "<name>-(15|30)s|maxMBFor|capMB|--no-audio|--cut |two trailers|4 trailers"
```

### How long it takes

Measured in Signal Dunes, 2026-12-18, two browsers: a full remake is
5 min 11 s, of which recording 19 shots and the card is about 4 min and
`make.mjs` 62 s. A shot is 13 to 20 s, or about a minute when its staging
is long.

### Traps

- **Never run `shoot.mjs trailer` or `make.mjs --from` without `--out`
  while proving.** The default is `docs/media/trailer/`, and a green run
  replaces the approved master. If it happens, restore the two
  files from HEAD by name and check the sha256.
- **The remade master never has the approved one's sha256.** x264's rate
  control is threaded, so even the same tool on the same frames gives
  other bytes each time (SSIM about 0.974 here, for the old `cut.mjs`
  and the new one alike). Compare pictures, not hashes.
- **`serve.mjs --out` must not be `tmp/trailer30/frames`:** recording a
  shot empties its folder first.
- **`trailer/<name>` records and makes nothing**, so it is safe without
  `--out`.
- **`check.mjs` fails ids like a capital letter and digits** in any file
  under `tools/media/` or in a commit message that touches it. The kit's
  files are clean; keep yours so.
- **Delete `tmp/remake` before the room's tests:** the build copy holds a
  second `test/` folder, and vitest finds it. In a room whose git does
  not ignore `tmp/`, never `git add` a folder.
- **The command guard** stops a shell redirect to a path with a variable
  in it, and scripts with `$(...)` or backticks inside a heredoc. Write
  literal paths, and put longer scripts in a file.
