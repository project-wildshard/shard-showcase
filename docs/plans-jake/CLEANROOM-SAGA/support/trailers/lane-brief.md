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

## Lessons from the reference room (Driftwood, `8f6e936`)

Driftwood shipped first. Read its `tools/media/trailer/shots.js` (the
`t30-` shots), `adapter.js`, `cut.mjs`, `cuts.json` (`trailer-30`),
`design-30.json` and `docs/media/trailer/TRAILER-30.md` in
`~/projects/game-demos/driftwood-clean-room` before you write yours.

- **Copy its staging ideas, re-written for your game:**
  - `A.clean(true)` hides the HUD the game draws in the world: foe
    bars, NPC markers, quest marks, telegraphs.
  - `heroCam` puts the lens at a bearing `az` from the hero's own
    facing (0 is dead ahead); any value may be a `[from, to]` pair, and
    it can follow the hero or a mount.
  - `face(A, yaw)` holds the hero's facing every frame.
  - `run(A, yaw)` sets the stick and the game camera's yaw together,
    since movement follows the game camera even under a fixed lens.
  - `tough(foes)` multiplies foe health so swings never hit air.
  - `every(fn)` runs a function on every frame of a shot.
- **Check the facing from both sides.** Games turn the hero to face
  each foe as it strikes, so a lens at +0.9 may see the back where
  -0.9 sees the face.
- **`cut.mjs`:** copy Driftwood's per-edit `crf`, `maxrate` and
  `bufsize`, and its opt-in `"grid": true`. With grid on, each cut
  lands on the frame nearest its beat; without it, 2-beat shots round
  to 35 frames and drift about 0.1 s late by the card.
- **The default title card may flash white** (Driftwood's `tc-flash`),
  which fails B5. Use or make a card variant without it.
- **Lightning and other full-frame flashes** read as flash cuts. Hold
  strikes off during a shot (Driftwood set its strike timer high on
  every frame), or keep them out of frame.
- **`check.mjs` and `floors.json`:** add a per-file size cap, as
  Driftwood's `trailers.maxMBFor: { "<file>": 45 }` does, and say so in
  `docs/media/README.md`.
  - The room's "foreign names" rule rejects plan names, ask ids and
    `shard-showcase` in room docs **and commit messages**.
  - Describe the bar in your own words in `TRAILER-30.md`, and never
    name the plan, the ask or this repo.
- **Kit fixes since you were briefed:** take the latest `polish.mjs`
  and `review.mjs` from the kit. The master now aims at -1.5 dBTP (AAC
  overshoots by about 0.4 dB). The design WAV goes to the OS temp
  folder, not beside the cut. The true-peak check is -1 dBTP, as the
  bar says.

## Your own review is too kind: the blind review shows it

- **Driftwood's lane scored its cut 30 of 30. A blind reviewer gave
  it 6/10, with 16 lines failing.** Expect the same unless you review
  as a stranger would.
- **The fails it found, so look for them in yours:**
  - A "heroic" shot of the hero alone, spinning on the spot, swinging
    at air, the back of the head showing for a moment.
  - A boss shown alone, with nobody fighting it.
  - A foe standing idle in a fight.
  - A foe's back filling the centre while the hero sits small at the
    edge.
  - Skill effects that come in from off screen.
  - The hero not attached to a zipline or rope.
  - Cables and fronds cutting the frame edges.
  - Water tile seams.
  - Two shots that are the same framing in different light.
  - A mount or vehicle in a quarter of the shots.
  - Direction of travel flipping across cuts.
  - Big flat walls of one colour, a boss's head blown to white, a boss
    cut off by the frame.
  - Impact sounds between beats.
  - A shot that runs on after the kill.
  - A tagline hard to read on the card.
  - Proud items "covered" that don't actually read on screen.
  - A sound sag mid-act.
- **Cut what you can't stage.** If a hit doesn't connect cleanly after
  two takes, drop the shot and give its time to one that already
  works. Fights that don't connect are what hold every cut at 6-7.
- **Check every contact on full-size frames:** the weapon touches the
  foe, the flash is on the contact, and the foe reacts. Strips hide
  misses.
- **Make hits connect with Nalati's helpers** (`contact`, `blade`,
  `untouched`, `noArcs` in its `tools/media/trailer/shots.js`,
  `3e6cf22`):
  - Games land a hit at a fixed point in the swing, often from metres
    away. `contact()` holds the strike until the weapon reaches the
    body, so the flash, the flinch and the sound share a frame.
  - Log the weapon tip's path first, then stand the foe where it
    crosses.
  - Shrink the foe's collision radius for the shot, since the flash is
    drawn at that radius.
- **Signal Dunes's round 2 (`7f1e0bb`):**
  - The 3-second loudness meter hides holes. Check momentary loudness
    every 0.1 s.
  - Look for the game's own music ducking before raising levels.
  - For a giant mount, put the lens ahead of its jaws at the front
    quarter, and steer it to a fixed waypoint before recording.
  - Turn a standing start into a run-in. The hit keeps its beat.
- **Cratefall's round 3 (`fe309a5`):**
  - Script a key blow: pin both bodies, drive the swing by hand and fire
    the effects on one fixed frame. Timing is then an in-point change.
  - Measure the contact on the encoded file. Average brightness per
    frame showed a hit landing two frames early.
  - Put the burst on the body, not the blade tip.
  - Remove any debris between the lens and the hero's face.
  - Look from above and pick bare ground before staging a fight.
- **Brasscap's round 4 (`0826da9`):**
  - Turn off the game's hit-stop and slow motion for any kill that has
    to finish inside a short shot.
  - Read a light's intensity back. The game cleared Brasscap's key light
    every frame, and no round noticed.
  - Lock a giant boss's height to the hero's, or it sinks as the ground
    falls away.
  - If a shot shows a model better than the game's own, say so in
    `TRAILER-30.md` and in the report. Jake decides whether it stays.
- **Driftwood's round 3 (`cf84486`):**
  - Check the bpm of every score state, and force them all to the edit's
    one tempo.
  - Holes at music changes came from 2-3 s crossfades plus the offline
    render's voice limit, not from the mix.
  - The sim resets a walking foe to the ground every step. Lower the
    drawn body, not its position.
  - A huge boss works better as one close charge plus one wide blow than
    as a single mid-distance shot.
- **Pine Hollow's round 4 (`fdd6afa`):**
  - Hold the level of detail fixed for any shot with a moving camera,
    or trees swap models in one frame. `support/trailers/pops.py
    <frames> <shot:in:n>...` finds such swaps. Hit flashes and fast
    pans also trigger it, so step through whatever it flags.
  - Lock the hero's aim line and keep the foe on it. Tracking a foe
    that sidesteps swings the hero's whole body round.
  - A kill should visibly fall within about 10 frames.
  - To show a face and the foe together, put the camera 60-70 degrees
    off the aim line and let the foe come into frame.
- **Check the size of the recorded frames, not the mp4.** A capture page
  on the game's phone tier drew Mossgate at 1680x945, and the cut
  enlarged it. The other seven rooms measured 1920x1080 on 2026-12-18.
  Don't fix it with the game's quality setting: change only the pixel
  ratio and anti-aliasing, then look at every shot again.
- **Cratefall's lessons (`51759c7`):**
  - Draw a boss beam frame by frame, aimed at the floor behind the
    running hero.
  - Drive the boss's death pose by hand to get a collapse without its
    cutscene.
  - Tile every second frame of a shot before choosing its in-point.
  - Refill the other foes' health, so one dies per hit.
  - If you re-shoot the card, delete `card-l-jpg`, or `cut.mjs` reuses
    the old frames. The kit's copy now checks for this.
- **Brasscap's lessons (`601ae55`):**
  - A sound cue proves nothing. Its bottles "shattered" for two rounds
    while every shot missed. Log each hit and look at its frame.
  - Check which hand the tracer leaves.
  - To keep a giant boss's head in frame, put the lens low and tilt up.
- **Signal Dunes's lessons (`71eecd2`):**
  - Log the weapon tip's path, then pick a foe whose body it crosses. A
    chest-high cut can never hit a jackal.
  - Stop big foes winding up attacks, or their horns go through the
    hero.
  - Check loudness second by second. A 2 dB sag passes the overall
    check.
- **Watch legs against ground speed across the whole shot.** A foe held
  in place can keep its run cycle going and gallop on the spot
  (Mossgate's Thorn Queen). A still frame never shows it.
- **Pine Hollow's lessons (`dd01ad7`):**
  - Check which way a spawned foe faces. One hit on its first frame
    never gets to turn round.
  - Start the boss's own attack on a set frame. That adds far more
    motion than moving the camera. Shorten its wind-up to fit the shot.
  - If a weapon's draw pose hides the face, use another weapon.
- **Mossgate's lessons (`3e6e3ad`):**
  - A hit flash at 0.3 looks nearly solid, since the mix is in linear
    light. About 0.09 reads as a third.
  - Hold the hero in place in a staged fight, or the lunge pushes the
    boss out of frame.
  - If the game cuts away whatever hides its hero, turn that off when
    the hero sits inside a prop.
  - Check how long a stinger ducks the score. It can outlast the
    stinger and leave a hole.
- **Take the kit's `cut.mjs` fix (2026-12-18).** Each `file` line in a
  concat list needs `option framerate 30` after it, or ffmpeg drops one
  frame in six and shows its neighbour twice. The kit's `review.mjs` now
  fails a cut that does this.
- **If the mix comes out flat, run `levels.mjs` after `polish.mjs`**
  (Sky Reach, `539e9cd`). The master evens out small level changes. This
  rides the level from `levels` in the design json, then sets one fixed
  gain, so the shape stays.
- **Hold foes at striking range.** Mossgate's `stand()` keeps each one
  facing the hero, so nobody walks through anybody.
- **Delete a dropped shot's frame folder,** or the cut silently reuses
  its old frames.
- **Count a B26 item only if a stranger would name it** from the
  frame.

## Lessons from Sky Reach (`7066b90`)

- **Size:**
  - `polish.mjs` copies the picture, so the cut's `maxrate` sets the
    file size. `12M` gave 47 MB, over the cap; use `11M`.
  - **Commit the mp4 once, when it is final.** Every committed
    version stays in the room's history (Sky Reach now carries two,
    about 86 MB).
- **Card:**
  - Sky Reach's `card.js` takes `W.flash === false` (no white flash)
    and `W.html()` for custom title markup, such as the game's own
    wordmark.
  - Copy that rather than invent your own.
- **Grid:** cut on whole beats with `grid: true`. Half-beat shots
  break B22.
- **Story steps fire level-up effects** (pillars, sparkles). Clear
  them straight after staging.
- **Hero facing:**
  - After a skill with no target, the hero may turn away. Hold the
    hero's yaw for the rest of the shot.
  - Flip the lens to the other side when a boss hides the hero.
- **Camera effects:** zero any game camera FOV kick (dives, boosts)
  on every frame, or the hero shrinks to a speck.

## Lessons from Brasscap (`975f6a8`) and Cratefall (`3882f48`)

- **Review with the edit's own cuts.** Pass
  `review.mjs ... --cuts <t,t,...>`, the cut times `cut.mjs` prints.
  Scene detection misses cuts between shots of one palette (it missed
  7 of 18 on Cratefall).
- **Take the kit's latest tools.** `review.mjs`'s `--card` used to be
  ignored (now fixed). `polish.mjs` masters at -2 dBTP, since -1.5
  still measured -0.9 after AAC.
- **Camera moves:** if the game calls the lens hold more than once a
  frame, key moves to the frame number, or they run at double speed.
- **Aim:**
  - Guns, thrown items and lariats aim from the game camera, so a held
    trailer lens sends them the wrong way.
  - First-person aim hides the hero. Patch third-person aim in the
    adapter.
- **Aim rings and danger rings drawn in the 3D scene** show in the
  recordings. Find and switch off every one, including gauges drawn
  as ribbons.
- **Force a boss's signature attack** in the shot. Don't wait for the
  boss to pick it: the pick changes between takes.
- **Put an impact on a beat:** find the frame where brightness jumps
  (ffmpeg signalstats YAVG) and set the in-point so it lands on the
  beat.
- **Map the ground height** before placing an action shot, so the
  hero isn't on a ledge above the foe.
- **Spread the fights:** three fights in one yard read as one place.
  Put them in different districts.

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
