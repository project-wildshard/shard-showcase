# Media lane brief (shared by every room)

> Written by: Claude

You build one game's media library: `docs/media/` in a standalone
three.js game repo (a "room"), with full parity to a reference library,
shot with a shared kit. The room you own is named in your prompt.
Another lane is doing a different room at the same time on this Mac;
you share nothing with it but the CPU.

## Read first, in this order

1. Your room's `README.md`, `ZONE-DESCRIPTION.md` and `docs/NEXT.md`
   (if present): what the game is.
2. The plan (this is in a different repo; read-only for you):
   `/Users/raynos/projects/games/wildshard/shard-showcase/docs/plans-jake/CLEANROOM-SAGA/2026-11-30-opus-cleanroom-media-PLAN.md`.
   Read "Can it be done?", the "Every lane, in the room" steps, the
   "Lessons from Nalati", and the row for your room. It lists the
   traps for your room (wall-clock timers, missing hooks, flags that
   change play).
3. The spec and the kit, same repo:
   `docs/plans-jake/CLEANROOM-SAGA/support/media/PARITY.md` and
   `docs/plans-jake/CLEANROOM-SAGA/support/media/kit/` (start at its
   `README.md`).
4. The finished example that used this kit, the best model to copy:
   `~/projects/game-demos/nalati-clean-room` — its `tools/media/`
   (adapter.js, shots.js, clips.js, trailer/) and `docs/media/`
   (README and section READMEs). Its git log shows the commit shape.
5. The original reference library, for the bar:
   `~/projects/game-demos/showcase-zone-clean-room/docs/media/`.
Do not edit anything in those other repos.

## The standalone rule (hard)

Nothing you write into your room may name or link the repo the plan
lives in (shard-showcase), its paths, plan or ask ids (CM1..CM10, A23),
Wildshard, the Kitchen Sink, Cratefall, Nalati, or any other room.
That covers files, file names, code comments, READMEs and commit
messages. The kit is copied whole into `tools/media/` with no imports
or paths back. `node tools/media/check.mjs` scans for this; it must
pass with no `--allow-name` (unless your game's own name is on its
list, which it is not).

## The lane

Follow "Every lane, in the room" in the plan. In short:

1. Your room is a fresh clone from GitHub on this Mac, level with
   `origin/main`. Note `git status -sb` and HEAD; the README names it.
   Run `pnpm install` (or the room's package manager) in the room.
2. Build HEAD in a scratch copy: `git archive HEAD` into
   `$TMPDIR/<room>-media-build`, link `node_modules` to the room's,
   build, serve `dist` with `tools/media/serve.mjs` on YOUR port
   (given in your prompt). Use YOUR agent-browser session name
   (`MEDIA_SESSION`, given in your prompt) for every shoot. Never use
   another port or session; close your session at the end.
3. Copy the kit to `tools/media/`, fill in adapter, shots, clips,
   floors, trailer files (kit README step 2). Prefer page-side
   patching. Any source hook goes behind a dev-only flag and is listed
   under "Hooks added". Never use a flag that changes play. Wall-clock
   timers that leak into stepped clips: step them from the adapter or
   say so in the caption.
4. Shoot section by section: zone, golden (now only; your own fixed
   lenses), hud (portrait, landscape, desktop), combat, features,
   clips, trailer (30 s and 15 s, landscape and portrait, with the
   game's own audio rendered offline). LOOK at every frame with the
   Read tool. Reject black or loading frames, debug overlays, a
   clipped hero, and frames that don't show what the caption says.
   Captions: what / where / why, "Weak:" honestly; a staged shot that
   misses is dropped and listed under "What is not here yet". Floors
   come from PARITY.md; lower one only under "Below the floor" in
   `docs/media/README.md` with a content reason (e.g. no day cycle,
   no weather, no melee) — never "not enough time".
5. Commit each section in the room when it passes the checker, by
   pathspec (`git add <paths>` then `git commit -m ... -- <paths>`),
   never `-A`/`.`/`-a`. Message shape, like the example:
   `Media: the zone, 44 stills` then a blank line and
   `Assisted-by: Claude:claude-opus-5-5`. No other trailer. First
   commit: `Media: the media kit and this game's adapter`.
6. When `node tools/media/check.mjs` passes on the whole library:
   `git pull --rebase origin main`, then `git push origin main`. If
   the rebase pulls in commits that are not yours, that's fine; if it
   conflicts, stop and report.
7. Clean up `$TMPDIR/<room>-media-*`, kill your server, close your
   agent-browser session.

Work through the whole lane; it is expected to take hours. If you
genuinely cannot continue (a blocker you can't fix page-side or with a
small dev-only hook), commit what passed and report exactly what is
missing.

## Shell notes on this machine

- A `dcg` hook blocks some shell idioms: `>` redirects into `$TMPDIR`
  (use the Write tool or `>>`), git commands built from variables or
  `$(...)`, and heredocs that feed a shell. Write literal git
  commands. If something is blocked, rephrase it simply; don't try to
  get around the hook.
- Never touch the room's files outside `tools/media/`, `docs/media/`
  and any small dev-only hook you list.

## Lessons from earlier lanes in this run

A finished library you can also read: `~/projects/game-demos/sky-reach-clean-room`
(`tools/media/` and `docs/media/`, check passed). From its lane:

- Drive input with a frame-counted tap from the adapter; any debug
  `press` built on `setTimeout` runs on the wall clock.
- Spawn flying foes unengaged, or they dive into the lens. A spawned
  boss may need the game's "current boss" set by hand for its bar.
- Ground casts for teleports: cast from just above the target, not
  from the sky, or the hero lands on whatever drifts overhead.
- Trailer audio: a proxy `AudioContext` whose `currentTime` is wound
  by hand lets the game's audio engine render offline unchanged. Run
  `render.mjs` from the scratch copy, with Vite's cache pointed
  outside the symlinked `node_modules`.
- `cut.mjs` fails when per-shot frame rounding doesn't sum to the
  edit's length; at a tempo with fractional frames per beat, adjust
  the card's beats to absorb the difference.
- dcg blocks big heredocs it reads as git commands: write edit scripts
  to a file and run them.

From the Pine Hollow lane (also finished:
`~/projects/game-demos/pine-hollow-clean-room`):

- `shoot.mjs` stalls after about 40 shots in one run. Shoot long
  sections in runs of at most ~40 ids; kill only your own pids.
- Keep notes of every dropped shot and its reason in a file as you go,
  so a context reset doesn't lose them for "What is not here yet".
- `init.virtualNow` steps `performance.now()`/`Date.now()` code with
  the frames; check it covers the room's wall-clock traps before
  writing your own stepping.
- Dense scenery pulls the collision camera in close: use long views
  for weather and first person with the target tracked for combat.
- UI that appears after a real-time delay must be waited for in real
  time, not stepped frames.
- Check the first frames of every clip and trailer shot: facing the
  wrong way is easy to miss.

From the Driftwood lane (also finished:
`~/projects/game-demos/driftwood-clean-room`):

- A fixed-step sim: snap its step accumulator from the adapter each
  frame so every frame is exactly one step; HUD timers follow.
- Check where the hero stands after staging (story state can change
  the world, e.g. the tide); pass such state explicitly.
- Keep the follow camera within ~0.3 rad of the hero's facing on big
  bosses, or they leave the frame. Check a foe's kind (boss or elite)
  before expecting a boss bar.
- Record trailer shots ~4.5 s long and look at frames 0/30/60/100
  before choosing the `in` frame.
- The audio render can run in its own browser session on a free port
  of yours while frames record in the main one.
- Read the design doc before writing claims about speed or timing in
  captions.

From the Nine Dragon lane (also finished:
`~/projects/game-demos/nine-dragon-clean-room`):

- `cut.mjs` can come out a few frames short of the edit; let the title
  card's beats take the slack.
- Make contact sheets of every recorded clip and trailer shot before
  choosing in-points; that lane's `strip.mjs`/`tstrip.mjs` are worth
  copying.
- Watch the total: clips plus ~42 MB of trailers can pass 80 MB; drop
  a weak clip or an extra view rather than go over.
- Re-aim the camera after any travel or fade-to-black.
- The hooks block `pkill`; kill by pid.

## Report back (your final message)

- Room, the HEAD shot, the media commit range, and whether it's
  pushed (`origin/main` hash).
- Counts per section (zone, golden, hud p/l/d, combat, features,
  clips, trailers) and total size.
- Hooks added (or none), anything under "Below the floor", what was
  dropped, which captions are "Weak:".
- The final `check.mjs` output (last lines).
- Lessons the next lanes should know (new kit gaps, traps), short.
