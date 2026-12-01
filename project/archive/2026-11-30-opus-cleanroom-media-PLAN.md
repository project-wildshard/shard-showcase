# A media package for every zone clean room (CM)

> Written by: Claude

> **State:** done, 2026-12-01: every row CM1–CM14 is built, and
> all nine rooms have a library on GitHub and in the CM10 index.
> Jake, 2026-12-01: *"Basically complete, and archive cleanroom media
> by doing brasscap"*: CM9 landed (`78d6c83`–`6bb9a5f`), then CM14
> (`ab8a814`) and CM12 (showcase.wildshard.io `07a465a`). Archived
> 2026-12-01. Follow-up: the MV plan (A30) re-shoots every still in
> portrait, landscape and desktop.
> Ask: A23.

Saga: [cleanroom saga](../../docs/plans-jake/CLEANROOM-SAGA/2026-11-26-opus-cleanroom-saga-master-PLAN.md),
phase 1, beside the
[zone clean rooms plan](../../docs/plans-jake/CLEANROOM-SAGA/2026-11-26-opus-zone-cleanrooms-PLAN.md).
Surveyed 2026-11-30, read-only, against the rooms in
`~/projects/game-demos/`: Cratefall `3afcd88`, Signal Dunes `aa92536`,
Nalati `d3f733e`, Sky Reach `2b9ea44`, Driftwood `42ac110`, Pine
Hollow `132ff9f`, Nine Dragon `401dbe5`, Mossgate `a5a8956` (dirty),
Brasscap `b2a23ce` (dirty).

## Why

Jake, 2026-11-30 (A23): *"can you make a plan here to generate a
docs/media package for each of the cleanrooms ( brasscap & mosscap
last )"*. That came after he asked *"do we have videos & images to
kind of give a 'idea' of what this zone is"*. Only the Showcase room
(Cratefall) has one: `docs/media/`, with 182 captioned stills, 18
frame-stepped clips and 4 trailers. It was made so *"an agent arriving
cold can see what CRATEFALL is, how it looks and plays, and why it is
built that way, before reading any code"*.

Jake's picks, 2026-11-30 (question tool):

- **Builder:** one Opus agent per room, working in that room. It adds
  `tools/media/` and `docs/media/`. Where a hook is missing, it may add
  a small dev-only one.
- **Location:** the room's own `docs/media/`, committed and pushed to
  the room's GitHub repo.
- **Size:** *"Full cratefall parity but one lane per room."* That
  overrides the under-an-hour lane rule: the review put each room at
  about a day of agent time. The lanes commit section by section, so
  a lane that stops can be resumed from the checker's list of what is
  missing.
- **Timing:** *"everyone is idle except brasscap & mosscap"*. Six
  rooms are shot now. Mossgate ("mosscap") and Brasscap go last.

Jake's go, 2026-11-30: one room at a time, and *"lets also make sure
the cleanrooms stay clean rooms, those repos should know nothing about
this shard showcase repo, so everytihng that goes into those repos
must be standalone etc. no back links."* That gives the **standalone
rule**:

- Nothing written into a room may name or link this repo, its paths,
  its plan or ask ids (CM, A23), Wildshard or the Kitchen Sink. That
  covers files, READMEs, code comments and commit messages.
- What goes in must run on its own. The kit is copied in whole, with
  no imports or paths back to `support/media/`. The checker and the
  room's section floors live in the room's `tools/media/`.
- This repo may know about the rooms, but no room may know about this
  repo.

## Can it be done? (the code review, 2026-11-30)

Two read-only subagents read each room's three.js code against
Cratefall's media tooling.

**What Cratefall's tooling really needs.** Most of it is not in the
game. `tools/golden/init.js` runs before the game loads and supplies
three things:

- a fixed 60 Hz `requestAnimationFrame` with `freeze`/`thaw`/`step`;
- a seeded `Math.random`;
- a cleared save and a faked touch phone.

It works because the game takes its frame time from the rAF timestamp
(`src/game.ts:216`). On top of that, `tools/media/lib.js` stages each
shot through the game's own handles:

- teleport the hero and hold the camera;
- force the hour and weather;
- spawn and clear robots, and set god mode;
- quiet the HUD and open panels;
- swap layouts live.

The trailer's soundtrack comes from the game's own audio modules,
rendered on an `OfflineAudioContext`.

**Every room takes the same init script.** All eight compute their
frame time from the rAF timestamp, so `init.js` works in each one
unchanged. The staging layer (`lib.js`) is what differs per room.

| Room         | Verdict   | Missing hooks to add              |
|--------------|-----------|-----------------------------------|
| Nalati       | yes, ~1 d | god patch                         |
| Sky Reach    | yes, ~1 d | `?q`, `?nogov`, god patch         |
| Signal Dunes | yes, ~1 d | god patch, offline music          |
| Pine Hollow  | yes, ~1 d | ready, camera, weather, `?q`      |
| Nine Dragon  | yes, ~1 d | ready signal, offline audio       |
| Driftwood    | yes, 1.5 d| storm, `?q`, god patch            |
| Mossgate     | after wiring | combat and windows not wired   |
| Brasscap     | not yet   | no player, HUD or combat yet      |

**How the rooms differ.** No room copies Cratefall: none uses its
names, and each has its own global handle and module layout
(`__game`, `__dbg`, `G`, `__dw`, `__ph`, `__mg`, `__bc`). What they
share comes from the common brief: three layouts and synthesised
audio. Mossgate is closest in idiom: a camera rig, the same zoom
clamp, the 0.04 hitstop. It also has the brief closest to Cratefall's
(a hub, levels 1–20, gate elites, a wave arena). Driftwood is closest
in structure (a fixed-step simulation and a sim/view split).

**What each room's content changes in the parity sections:**

- **Day and night.** Only Nalati, Driftwood and Mossgate have an hour
  clock.
  - Signal Dunes has seven quest-driven moods.
  - Sky Reach is golden hour forever.
  - Pine Hollow, Nine Dragon (blue hour) and Brasscap (sunset) are
    fixed.
- **Weather.** Sky Reach has none. Elsewhere the storm becomes the
  local thing: a sandstorm, a typhoon, a storm cell or rain.
- **Melee and Overdrive shots.** Only Nine Dragon and Mossgate have
  melee. Pine Hollow is ranged only.
- **Golden frames.** No room has golden scene sets, a "start" baseline
  or painted targets (D40 rules out painted ones). Each room shoots
  only the "now" column.
- **Bigger than Cratefall.** Driftwood's undersea half doubles its
  zone section. Nalati has the most mounts.

**Traps the reviewers found:**

- **Wall-clock code.** Anything on `setTimeout`, `setInterval`,
  `Date.now()` or `performance.now()` runs fast in stepped clips:
  - the bots in Signal Dunes, Driftwood and Sky Reach;
  - level streaming and a dungeon fight's end in Nine Dragon;
  - the avatar's breathing and elite respawns in Pine Hollow.
- **Sky Reach's resolution governor** drops quality while frames are
  stepped.
- **Nalati's `?dev`** changes play (it unlocks the full kit), and
  Signal Dunes' `?dev=<name>` loads a dev page instead of the game.

## Context a fresh executor needs

Read in this order:

1. The room's `README.md` and `ZONE-DESCRIPTION.md`: what the game is.
2. Cratefall's `docs/media/README.md` and each section README in
   `~/projects/game-demos/showcase-zone-clean-room`: the shape to
   match.
3. `support/media/PARITY.md` and `support/media/kit/` (CM1): the
   spec, the shared runner and the checker.
4. This plan's review section, and the row for your room.
5. The room's own debug handle and tools, at the paths cited above.

## Rows

Each row's full brief is in its section below.

| Row  | Work                                | State                       |
|------|-------------------------------------|-----------------------------|
| CM1  | The shared kit, spec and checker    | done `24d1acd`              |
| CM2  | Nalati                              | done `029ef24`–`62b9bfe`    |
| CM3  | Sky Reach                           | done `ce44854`–`7dfbbcf`    |
| CM4  | Signal Dunes                        | done `6ff9c57`–`5c25392`    |
| CM5  | Pine Hollow                         | done `fee2e86`–`3602db8`    |
| CM6  | Nine Dragon                         | done `5941a89`–`344f9b5`    |
| CM7  | Driftwood                           | done `6a84d13`–`8e44c79`    |
| CM8  | Mossgate                            | done `6fc90cb`–`3fa7f64`    |
| CM9  | Brasscap                            | done `78d6c83`–`6bb9a5f`    |
| CM10 | The index, one line per landed room | done: all eight rooms       |
| CM11 | The kit's Vite config redirects tmp | done `9620fdb`              |
| CM12 | Brasscap's interim frames leave the site | done (site `07a465a`) |
| CM13 | A 45 s hype cut of all nine rooms       | done `0de454d`, `ba55cf9` |
| CM14 | Recut the hype trailer with Brasscap footage | done `ab8a814` |

### Run 2: CM3–CM7 (Jake's go, 2026-11-30)

Jake, 2026-11-30 (question tool and chat), after CM2:

- **Go for CM3–CM7.** *"You can run two opus 5.5 lanes to do two
  cleanrooms in parallel"*: two lanes at a time, each a subagent in
  its own room with its own agent-browser session and port. Sky Reach
  and Pine Hollow first, then Nine Dragon and Driftwood, then Signal
  Dunes.
- **Where:** the rooms live on mini-ts. Each lane works in a clone
  from GitHub at `~/projects/game-demos/<room>` on the MacBook and
  pushes to `origin/main`. After each push, the mini's checkout is
  fast-forwarded over ssh (`git pull --ff-only`) if it is idle there.
  Jake's dirty files on the mini (Driftwood's untracked `items2.png`,
  Signal Dunes' `ZONE-DESCRIPTION.md`) are left alone.
- **Signal Dunes (CM4):** Jake pushed its 9 commits (*"dunes is pushed
  btw"*); GitHub is at `aa92536`, the surveyed commit.
- **The run ends** at CM7 plus CM10. CM8 and CM9 wait for their own go.

### CM1 The shared kit, spec and checker (here)

**Done** 2026-11-30, `24d1acd`: [PARITY.md](../../docs/plans-jake/CLEANROOM-SAGA/support/media/PARITY.md)
and [kit/](../../docs/plans-jake/CLEANROOM-SAGA/support/media/kit/README.md). All three done-when checks
were run. The kit's still matched Cratefall's own frame (RMSE 0.009),
and its clip matched in size, length and codec. A grep for the
foreign names over `kit/` is empty.

Write three things in `support/media/`:

- **`PARITY.md`**, the spec for every room. It stays here; each room
  gets its floors as `tools/media/floors.json`:
  - **Sections:** zone, golden (now only), hud in three layouts,
    combat (including elites and bosses), features, clips, trailer.
  - **Formats:** Cratefall's.
  - **A floor per section,** taken from Cratefall's counts. Examples:
    zone ≥ 30, golden ≥ 15, hud ≥ 40, combat ≥ 20, features ≥ 20,
    clips ≥ 15, and 4 trailers with posters.
  - **The caption rule:** say what, where and why, and use "Weak:"
    honestly.
  - **"Below the floor":** a section of the room's README where it
    lowers a floor with a reason, such as no day cycle.
- **`kit/`**: the room-agnostic part of Cratefall's tooling. Every
  Cratefall name is removed, and nothing in it points back here (the
  standalone rule), so a room gets it as a plain copy:
  - `init.js` (the fixed clock, seed, fresh save and touch faking);
  - `cdp.mjs`;
  - a `shoot.mjs` runner that loads a room adapter;
  - the frame-stepped clip assembler (ffmpeg);
  - `readme.mjs`;
  - the trailer cutter and offline-audio harness;
  - a template `lib.js` adapter, with the functions each room fills
    in (ready, stage, camera, god, hour, weather, spawn, panel,
    layout).
- **`kit/check.mjs`**, the checker. It is Node, so a room needs no
  Python, and it runs from inside a room as
  `node tools/media/check.mjs`. It checks:
  - every section against its floor (or the room's "Below the floor"
    entry);
  - every README image and video link resolves;
  - stills are JPEG at the right sizes;
  - with ffprobe, clips are H.264 at 30 fps and 10 s or less, and
    trailers have their lengths, sizes and audio;
  - no file under `docs/media/` or `tools/media/` names Wildshard,
    shard-showcase, the Kitchen Sink or Cratefall, links to
    `project-wildshard`, or carries a plan or ask id (the standalone
    rule);
  - the room's own media commits carry none of those either. It reads
    `git log` over `tools/media/` and `docs/media/`.

Done when:

- the checker passes on Cratefall's `docs/media/`;
- the checker fails, listing every missing section, on an empty
  folder;
- the kit, with a Cratefall adapter, shoots one still and one clip
  from a scratch build of Cratefall into `tmp/cm1/`, and they match
  Cratefall's own shots in size and format.

### CM2–CM7 One room each, idle now

Order: Nalati, Sky Reach, Signal Dunes, Pine Hollow, Nine Dragon,
Driftwood (easiest first). CM2 ran alone; from CM3, two lanes at a
time (Run 2). Each lane uses its own agent-browser session and its
own port.

| Row | Room         | Special work                               |
|-----|--------------|--------------------------------------------|
| CM2 | Nalati       | never `?dev`; storms are placed            |
| CM3 | Sky Reach    | add `?q`, `?nogov`; altitude for day/storm |
| CM4 | Signal Dunes | moods for hours; frame-wait the bot moves  |
| CM5 | Pine Hollow  | expose camera and rain; no night or melee  |
| CM6 | Nine Dragon  | typhoon for storm; streaming timeouts      |
| CM7 | Driftwood    | undersea half; add storm hook and `?q`     |

**CM2 Nalati: done** 2026-11-30, `029ef24`–`62b9bfe` in the room, on
its `origin/main`; `check.mjs` passes. 44 zone, 17 golden, 48 HUD,
25 combat, 21 features, 15 clips, 4 trailers (about 74 MB). No source
hooks; every patch is page-side. Dropped and listed in the room's
README: the eagle in flight, a lightning still, some foes hidden by
tall grass, and the Guardian clip. Weakest: clips sit exactly at the
floor, and the kokpar, stallion and eagle-strike clips are marked
Weak. The lane ran about an hour of agent time.

**CM3 Sky Reach: done** 2026-11-30, `ce44854`–`7dfbbcf` in the room,
on its `origin/main` (mini fast-forwarded); `check.mjs` passes, and
re-run here it passes too. 53 zone, 18 golden, 51 HUD (19/16/16), 31
combat, 32 features, 21 clips, 4 trailers (about 76 MB). No source
hooks: `?nogov` and `?fresh` already existed, and god mode is a
page-side wrapper. Nothing below the floor; golden hour forever and
no weather are under "What is not here yet". Dropped: the loot still
and Eastmarch. Weakest: eight combat captions marked Weak, and the
starfall clip, where the happening card covers the frame. About 75
minutes of agent time.

**CM5 Pine Hollow: done** 2026-11-30, `fee2e86`–`3602db8` in the
room, on its `origin/main` (mini fast-forwarded); `check.mjs` passes
here too. 47 zone, 16 golden, 54 HUD (18 per layout), 27 combat, 22
features, 17 clips, 4 trailers (about 71 MB). No source hooks: ready,
camera, rain and the phone tier are all page-side through `__ph`.
Below the floor: `zone.night` 0 (no clock) and `combat.melee` 0
(ranged only). Dropped: four zone and two golden stills where boughs
or walls filled the frame, and three features. Weakest: six zone
captions marked Weak (boughs, shadow), and rain, which barely reads
at phone size. About 85 minutes of agent time.

**CM4 Signal Dunes: done** 2026-11-30, `6ff9c57`–`5c25392` in the
room, on its `origin/main`; `check.mjs` passes here too. 52 zone, 25
golden, 67 HUD (23/22/20, 2 single-view), 29 combat, 22 features, 17
clips, 4 trailers (about 61 MB). No source hooks: god mode and the
offline score are page-side, and the adapter ends a boss cutscene
whenever it holds the camera. Moods stand in for hours; nothing below
the floor. Dropped: the lightning clip (a few-frame flash never
read), "the mountain walks", one sandstorm golden, an elite and two
features. Weakest: six features and four golden frames. About 90
minutes of agent time. The mini's checkout was not fast-forwarded:
it still has Jake's uncommitted `ZONE-DESCRIPTION.md` edit, so it
sits 9 behind `origin` until he pulls (`git pull --ff-only` is safe;
no media file touches that file).

**CM6 Nine Dragon: done** 2026-11-30, `5941a89`–`344f9b5` in the
room, on its `origin/main` (mini fast-forwarded); `check.mjs` passes
here too. 46 zone, 18 golden, 56 HUD (20/19/15, 2 single-view), 28
combat, 22 features, 18 clips, 4 trailers (about 79 MB). No source
hooks: the stepped clock covers its wall-clock streaming and boss-end
timers, and the trailer score is its own audio engine on an offline
context. Nothing below the floor; blue hour forever is under "What is
not here yet". Dropped: the guandao clip (torch flames washed it
out) and the landscape dragon clip, cut to stay under 80 MB. Weakest:
three bosses and the perfect dodge. About 85 minutes of agent time.

**CM7 Driftwood: done** 2026-11-30, `6a84d13`–`8e44c79` in the room,
on its `origin/main` (mini fast-forwarded; its untracked
`items2.png` untouched); `check.mjs` passes here too. 56 zone, 20
golden, 63 HUD (25/20/18), 32 combat, 22 features, 19 clips, 4
trailers (about 74 MB), surface and undersea in each. No source
hooks: the storm uses the game's own storm-front starter, and the
fixed step is held from the page by snapping the sim's accumulator.
Nothing below the floor. Dropped: the Emberpeak caldera, the dodge
roll, the riser clip and six features whose subject never showed.
Weakest: six bosses and elites read small or hidden. About 70 minutes
of agent time.

**Lessons from Pine Hollow:** `shoot.mjs` stalls after about 40 shots
in one run, so split sections; keep a dropped-shots file through
context resets; dense scenery pulls the collision camera in, so use
long views for weather and first person for combat.

**Lessons from Sky Reach:** drive input with a frame-counted tap (a
debug `press` on `setTimeout` runs on the wall clock); spawn flyers
unengaged; ground casts from just above the target; a proxy audio
clock wound by hand renders the game's audio offline unchanged;
`cut.mjs` needs per-shot frames that sum to the edit at fractional
frames per beat.

**Lessons from Nalati for the next lane:**

- The kit has no golden helper; each room defines its own fixed
  lenses.
- `trailer/render.mjs` runs Vite from the repo root, so its cache
  lands in the room's `node_modules`. Run it from a scratch copy whose
  `node_modules` links to the room's packages (including `.pnpm`).
- A music director that schedules just ahead of `currentTime` needs a
  proxy clock wound forward for the offline render.
- Huge or translucent bosses need a far lens; small rooms make the rig
  camera hit the walls.
- Stage fights where the ground cover won't hide the foes.
- In a shot item, `title` is the README heading, not a flag.
- The dcg hook blocks `>` redirects into `$TMPDIR`; use the Write
  tool or `>>`.

**Every lane, in the room:**

1. **Check the room is idle.** No `hc` agent may be working in it.
   Note `git status -sb`. If the room is ahead of `origin`, or has
   dirty files, never touch those files or commits.
2. **Build HEAD in a scratch copy,** made with `git archive HEAD` into
   `$TMPDIR`, and serve its `dist`. Write down the commit; the README
   names it.
3. **Write the room's media tooling.** Copy the kit into
   `tools/media/`. Write the room's own adapter, `shots.js` and
   `clips.js`.
   - Prefer patching from the page, as god mode is in Cratefall.
   - Any source hook goes behind a dev-only flag and is listed under
     "Hooks added" in the README.
   - Any wall-clock timer that leaks into clips is stepped from the
     adapter or noted in a caption.
4. **Shoot, look, caption.** Shoot section by section. Look at every
   frame. Reject black or loading frames, debug overlays, a clipped
   hero, and frames that don't show what the caption says. Commit
   each section by pathspec when it passes the checker. Then cut the
   two trailers, each with a landscape and a portrait version.
5. **Push.** Push only if the room was level with `origin` when the
   lane started. If not, stop and ask Jake, because the push would
   publish his unpushed commits too.

Done when:

- `node tools/media/check.mjs`, run in the room, passes;
- the README names the commit shot, how to re-shoot, the hooks added,
  "What is not here yet" and "Below the floor";
- the commits are on the room's `origin/main`, or Jake was asked
  about the push.

### CM8 Mossgate

Same as CM2–CM7. Starts when Jake says its Fable session is idle and
its combat world and windows are wired into the game. Jake,
2026-11-30: *"mossgate is ready for media"*. The mini's checkout is
clean and level with `origin` at `cd66428`; it was cloned to the
MacBook and takes the next free lane.

**CM8 Mossgate: done** 2026-11-30, `6fc90cb`–`3fa7f64` in the room,
on its `origin/main` (mini fast-forwarded); `check.mjs` passes here
too. 50 zone, 18 golden, 54 HUD (25/14/15), 34 combat, 23 features,
17 clips, 4 trailers (about 73 MB). No source hooks: combat, windows,
the hour clock and weather were all wired by then, and `__mg` with
the game's own `?title` and `?hud` flags covered the rest. Nothing
below the floor. Dropped: the kiln and Great Oak zone stills, a
Snuffer Raid, the Stampede and drifting spirits (they need long play
to set up), and a death screen (the game has none). Weakest: three
zone stills, the Sleeper King and two clips. About 70 minutes of
agent time. Mossgate is the
best fit for full parity: its brief is the closest to Cratefall's.

### CM9 Brasscap

Starts when Jake says its session is idle and the build has a player, a
HUD and combat. Brief its lane with
[support/media/lane-brief.md](../../docs/plans-jake/CLEANROOM-SAGA/support/media/lane-brief.md): the read
order, the standalone rule and every lane's lessons from Run 2, plus a
port block (27370) and an agent-browser session of its own. Before
shooting, re-run the capability review on the new code and add
Brasscap's special work to this table. Sunset is fixed and the dust
storm is the only weather.

**CM9 Brasscap: done** 2026-12-01, `78d6c83`–`6bb9a5f` in the room,
on its `origin/main` (mini fast-forwarded); `check.mjs` passes here
too. Shot at `61b5ae6`: 48 zone, 19 golden, 48 HUD, 31 combat, 20
features, 16 clips, 4 trailers (about 65 MB). No source hooks;
everything is page-side in the adapter. Nothing below the floor; the
fixed sunset is under "What is not here yet". Special work: the train
is staged live (roof over the trestle, the locomotive, Boiler Bess's
crew, the Silver Queen hunt), and the lift, zipline, ore cart,
handcar and horse are shot through the game's own systems. Dropped:
ten zone stills, vultures, the lariat (still and clip), Old Thunder
(his eruption throws the hero off the rim), the horse whistle and the
first-sight camera. Weakest: The Sump, Underhalt station, the sabre's
Whirl, Crowe in the dark cavern, the stampede. About 85 minutes of
agent time.

**Lessons from Brasscap:** offline, the audio engine frees voices by
stopping them "now", which is the render's position, so winding a
proxy clock ahead silences whole stretches; pump the engine's update
from chained `ctx.suspend` calls every 0.1 s on the render's own
clock instead. Wait for a duel's draw phase before tapping. Stage a
happening at its own site, not near it. Measure effect cues with
per-frame brightness rather than guessing.

### CM10 The index

`support/media/README.md` here gets one line per room: a link to its
`docs/media/` on GitHub, the commit it was shot from, and its counts.
Do this after each room lands, so it grows. Done when every landed
room is listed and every link resolves.

### CM11 The kit's Vite config redirects tmp

**Done** 2026-11-30, `9620fdb`. Receipts in its commit body.

## Seams

- **Owns:** `support/media/` here. In each room, `tools/media/`,
  `docs/media/` and the small dev hooks it lists. Nothing else in a
  room.
- **Jake's Fable sessions** own the rest of every room. A lane never
  runs while a session is active in its room. If one starts mid-lane,
  the lane commits what passed and stops.
- **The zone clean rooms plan (ZC4/ZC5):** a room's `golden/` here is
  a snapshot. It counts toward ZC4/ZC5's "golden frames are shot" only
  when Jake has called that build done. Re-shoot it then with
  `shoot.mjs golden/`.
- **Clean-room hygiene (ZC1, and Jake's standalone rule):** no room
  file or commit names or links this repo or Wildshard. The checker
  enforces this.

## Verification

- `check.mjs` on each room: counts, links, formats and names.
  It must also pass on Cratefall and fail on an empty folder (CM1).
- The lane looks at every frame before committing.
- Jake opens the room's `docs/media/zone/README.md` and one trailer
  on GitHub, and agrees it gives *"an idea of what this zone is"*.

## Sync

- **Saga master plan:** add this plan under phase 1.
- **Zone clean rooms plan:** add a seam line pointing to it.
- **`docs/decisions.md`:** none. Jake's picks are recorded in this
  plan's Why, and they don't change a standing rule.
- **`AGENTS.md`:** none. Nothing changes how agents work in this repo.
- **PRD:** none. The clean rooms sit outside the shard's product.

## Open decisions for Jake

None. Jake gave the go on 2026-11-30.

### CM12 Brasscap's interim frames leave the showcase site

**Done** 2026-12-01: the site's pin bump (run 46704975492) pinned
Brasscap at `6bb9a5f`, which has its library; the two frames and the
README's line about them left in showcase.wildshard.io `07a465a`, with
`pnpm check` and `pnpm test:e2e` (56 passed) green there.

Found 2026-12-01 by showcase.wildshard.io's SHOWCASE-MEDIA plan (SM7,
archived there): every zone page on the site is now built from its
pinned `docs/media/`, and Brasscap alone still shows the interim
screenshots `src/site/public/frames/brasscap.jpg` and
`brasscap-title.jpg`, because it had no library at its pin. Once CM9
lands and the site's daily pin bump (or `gh workflow run pin-bump.yml`
in showcase.wildshard.io) pins a Brasscap commit with `docs/media/`,
delete those two files and the frames README's line about them, in
showcase.wildshard.io.

Done when: Brasscap's pin in showcase.wildshard.io `src/zones.json`
has a `docs/media/` library, the two frame files are gone, and
`pnpm check` and `pnpm test:e2e` pass there.

### CM13 A 45 s hype cut of all nine rooms

Jake, 2026-12-01 12:00 Cancún (asks 12-01 row 6): *"The trailers in
the showcase / media of the cleanrooms are lit, Can you make a single
edited hype trailer 45s long from all 9 cleanrooms ? Just an edit of
the existing videos is fine."*

An ffmpeg edit, no new shooting: the best seconds of each room's
`docs/media/trailer/*-30s.mp4` (landscape, 1920x1080, 30 fps, with its
own sound), cut fast and ending on all nine together. Brasscap has no
trailer until CM9 shoots it, so its part comes from its `docs/media/`
stills until then; the script re-cuts in a minute when it lands. The
script lives here in `src/scripts/hype-trailer/`; the mp4 is not
committed: the master is `~/Movies/wildshard/nine-rooms-45s.mp4` on the
MacBook and a web copy plays on the
[artifact](https://claude.ai/artifact/KffuPRizCp6PpXgwQbu1Bm). No room
holds it, since no room may know this repo.

Done when: the script renders a 45.0 s 1920x1080 H.264 + AAC mp4 with
all nine rooms in it, Jake has it on an artifact opened in Chrome,
and the script is on main.

### CM14 Recut the hype trailer with Brasscap's own footage

Jake, 2026-12-01 12:17 Cancún (asks 12-01 row 10): *"hey the brasscap
videos are still in progress ? so that's why there's just stills ?"*
and *"we need to recut the trailer when brasscap clips are done ?"*

CM13's cut shows Brasscap only as golden stills, because CM9 had not
shot its trailer yet. When `brasscap-clean-room/docs/media/trailer/
brasscap-30s.mp4` lands, pick its best vista, a thing to do plus a
fight (3 s), and its boss for the finale flash from a half-second
sheet, put them in `src/scripts/hype-trailer/cut.mjs` in place of the
three still panels (and the grid's drawn card with its own title card),
re-render, review every shot and republish the artifact.

Done when: the cut has no Brasscap stills, Brasscap's own sound is in
its slot, the script is on main and the artifact plays the new cut.
