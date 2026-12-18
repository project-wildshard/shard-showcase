# Fast media: a whole room's library in minutes, not hours

> Written by: Claude

> **State:** in progress, 2026-12-07. Jake answered the four open
> decisions (all as recommended, below) and set the pool at 3 browsers
> after his MacBook load rule. Done: FM1–FM6, FM8–FM10, FM13, FM14: one
> command shoots a whole library, the checks, the kit in all nine rooms,
> and fast pump on in all nine (staging per take down to 0.8–2.9 s from
> 4.9–8.3 s). No whole room has been re-shot with fast pump on yet, so
> the 15-minute target is still unmeasured. Open: FM7 (the lane brief and
> its timed 15-minute Nalati test), FM11, FM12, FM15 (FM13's lessons into
> the kit), FM16 (the Mossgate re-shoot's lessons: 20 min of shooting
> for a whole room, 37 min of agent time), FM17 (trailer titles, made
> for Mossgate's three trailers, into the other eight rooms), FM18
> (Mossgate's three weak trailer shots), FM19 (Signal Dunes V2
> re-shoot lessons), FM20 (Nalati V2 re-shoot lessons), FM21 (Sky
> Reach V2 re-shoot lessons). Ask: A35.

Saga: [cleanroom saga](2026-11-26-opus-cleanroom-saga-master-PLAN.md),
beside phase 1. It speeds up the kit the [media
plan](../../../project/archive/2026-11-30-opus-cleanroom-media-PLAN.md)
built and the [three-view
plan](../../../project/archive/2026-12-01-opus-cleanroom-media-three-views-PLAN.md)
extended.

## Why

Jake, 2026-12-03 (A35), watching Cratefall's re-shoot crawl: *"lol how
can we massively parallel take the media super fast ?"*, *"i think we
can benchmaxx and make it faster. fix it all make it fast"*, *"make it
fast for all 9 cleanrooms"*, *"make a fucking mini plan on media
benchmaxx fast af like sonic"*.

## Where the time goes (measured 2026-12-03)

- **Machine time is small.** The kit's `shoot.mjs` on Nalati
  (`4f917d9`, scratch build, M5 Max): 18 takes in 74 s, **~4 s a
  take**, one after another. A ~170-shot library is ~500 takes, so
  ~35 min of shooting done serially.
- **Agent time is the rest.** A lane takes 1.5–2 h (MV plan: "likely
  1.5 hours"): it opens every take with the Read tool (~500 reads),
  restarts the shooter every ~40 shots (it stalls), and records clips
  and trailers by hand, one after another.
- **Per take, the kit reloads the game** (`shoot.mjs` `stage()`:
  `Page.navigate`, inject, `MEDIA.start`, polled every 250 ms), and
  `serve.mjs` sends every file with `Cache-Control: no-store`, so each
  reload fetches every asset again.
- **One browser.** `cdp.mjs` drives one agent-browser session's page;
  everything is serial.
- **Same code in eight rooms.** Every kit room's `tools/media/`
  `shoot.mjs`, `cdp.mjs`, `runner.js`, `init.js`, `serve.mjs` and
  `trailer/shoot.mjs` match the kit byte for byte (checked 2026-12-03),
  so a kit change copies over whole. Cratefall's tooling predates the
  kit (its own `lib.js`, `shoot.mjs`).

**Target:** a full library (stills, clips, trailers, checks) in **≤ 15
min wall clock** for one room, with the agent's own time under 10 min.


**Pool size (Jake, 2026-12-03, question tool: "Small pool, 3
browsers").** After his MacBook load rule (one browser per agent, no
parallel pools) the kit defaults to 3 workers, not 8: about 2.5 times
faster than one browser, a third of the load of 8. Lanes use at most
3 browsers.

## Rows

| Row | Work | Done when | State |
|---|---|---|---|
| FM1 | **Bench.** `kit/bench.mjs`: times each take's phases (load, ready, stage, shot) over a fixed set, and the whole run. Baseline on Nalati. | a table of the old kit on Nalati's stills and 3 clips, in this plan. | done 2026-12-03: `kit/bench.mjs` and `shoot.mjs --bench`. Old kit on Nalati: all 384 still takes in 3674 s (61 min), ~30 min of it stalls; a take is 3.9 s, of which 2.8 s is staging 164 frames at 60 Hz. |
| FM2 | **Worker pool.** `shoot.mjs --workers N`: N agent-browser sessions (`<session>-1..N`), one queue of (shot, view) jobs, one server; a dead browser is restarted and its job retried. Find the knee (4, 8, 12, 16). | Nalati's stills shoot with N workers; FM1 shows the speed-up and the chosen default N; takes match the serial ones (FM6's diff). | done 2026-12-03: `kit/pool.mjs`, `--workers N`, default 8. All stills: N4 438 s, N8 237 s, N12 180 s, N16 172 s (knee at 12; 8 leaves room for review lanes, and takes drift past 8 on a saturated machine). The ~40-shot stall was agent-browser's 5-minute idle timeout (the shooter talks CDP, so the daemon thinks the browser idle and closes it): each session is now pinged every 60 s. A crashed browser or tab is restarted and its job retried. |
| FM3 | **Fast reload.** `serve.mjs` caches hashed `assets/` (`immutable`), `no-store` only on HTML; `open()` waits on the load event, not 100 ms polls; `MEDIA.start` resolves a promise instead of 250 ms polling. | FM1 shows the per-take load and stage time drop; no take changes. | done 2026-12-03: assets cached, load event, awaited start. Saves only ~0.2 s a take; the 60 Hz staging is the floor (see FM10). |
| FM4 | **Stage once, three views** (opt-in per room, `adapter.sameStage`). Stage in one view, then resize, `layout(v)`, re-apply the view's lens, settle a few frames and shoot the next view. | on 10 shots per room, the takes match a full reload by FM6's diff; rooms that pass turn it on. | done 2026-12-03, off in every room: `adapter.sameStage` (and `--same-stage`), with a safe rule that restages a view when the setup reads the view, a per-view lens or the window size, plus `restage: true` and a `reframe` hook. Views 2 and 3 take ~0.25 s. Fails the take-match on both test rooms: Nalati's moving shots drift and its camera aspect bug returns; Sky Reach eases its camera per view and blanks its minimap. A room turns it on only after its own `reframe` hook and `bench.mjs --diff` pass. |
| FM5 | **Clips and trailers in the pool.** Each clip, and each trailer shot, is a job; the soundtrack renders beside them; `cut.mjs` runs once at the end. | Nalati's clips and both trailers come out of one `shoot.mjs all --workers N` run. | done 2026-12-03: one `shoot.mjs all --workers 8` made Nalati's whole library (384 stills, 15 clips, 24 trailer recordings, soundtrack, 4 trailers) in 329 s, 0 failures. Clips encode off the critical path; title cards go first, with a fast lossless capture. Takes match the old kit within its own run-to-run spread (median pixel diff 1.47 against 2.80 between two old runs). |
| FM6 | **Checks without the agent.** `kit/qa.mjs`: flags black, flat or loading frames, a take that differs a lot from the one it replaces, and (where the adapter gives `heroBox()`) a hero out of frame; writes one contact sheet per section with the flags marked. | a planted black frame and a planted wrong take are flagged on Nalati; sheets render. | done 2026-12-03: `kit/qa.mjs`. Every planted fault flagged on Nalati and Sky Reach (black, another shot's frame, loading, title card, stale take, clip black, freeze, wrong poster, hero sidecar); clean libraries: 0 hard flags, 6 soft of 432 takes; a whole library in ~7 s with sheets. Not covered: debug overlays. |
| FM7 | **The lane, rewritten.** `lane-brief.md` and the kit README: one command shoots everything; the agent reads the sheets and opens only flagged takes; captions change only where a take changed. | a fresh agent re-shoots Nalati from the brief alone in ≤ 15 min wall clock (FM1 timing). | open |
| FM8 | **Roll out to the eight kit rooms.** Copy the kit's changed files into each room's `tools/media/`, `cmp` them, one pathspec commit each, pushed to the room's main, while the room is idle. | all eight rooms' `tools/media/` match the kit on origin main and `check.mjs` passes in each. | done 2026-12-03: the kit at `2dc22718` in all nine rooms, one `tools/media` commit each: nalati `3a6c45a`, signal-dunes `46b58bb`, sky-reach `500dfac`, driftwood `776bf22`, pine-hollow `6fcb65b`, nine-dragon `c9aa71f`, mossgate `f07722e`, brasscap `e844597`, cratefall `0751d99` (keeps its `check.mjs`, `trailer/card.js`). `check.mjs` passes everywhere; a 4-still, 1-clip smoke per room matched the committed framing. Kept as the rooms' own: `trailer/vite.audio.config.ts` (the kit's imports a script no room has). Open: the kit README's "Why 8: on Nalati" was changed to "on one game" in eight rooms; the kit should drop the name too. `qa.mjs` flags old takes in Driftwood, Pine Hollow, Nine Dragon and Mossgate for the next re-shoot. |
| FM9 | **Cratefall onto the kit.** An adapter, shot lists, clips and trailer files for the kit, replacing its pre-kit `lib.js` and shooter (Jake's pick). | Cratefall's full library shoots in one command within the target. | done 2026-12-03, room `8be6593`: `adapter.js`, ported `shots.js` and `clips.js` (same ids and counts), the kit's trailer files; `lib.js` gone. Static takes match the old ones (SSIM 0.98+); live fights and the intro differ run to run with either tool. Zone (123 takes) in 176 s on 6 browsers, so ~15-17 min for the whole library. For FM8: keep this room's `check.mjs` (sheet folders, sections kept as shot) and `trailer/card.js` (its own logo), or fold them into the kit; `tools/trailer/` can go once `docs/media/trailer/README.md` points at the kit. |
| FM10 | **Fast pump.** Step staging frames on a message channel instead of `requestAnimationFrame` (3.75 s a take to 1.38 s on Nalati), with a few real rendered frames after every layout change so landscape and desktop frame right (the first try broke them). Opt-in per room like FM4. | FM6's diff passes on every room that turns it on, and FM1 shows the drop. | done 2026-12-03, off in every room: `adapter.fastPump` (and `--fast-pump`), staging frames back to back with real frames after every layout change and before the freeze; CSS animations and delayed timers follow the game clock (`init.js`). Nalati: 7.8 to 1.2 s a take, passes. Sky Reach: 6.5 to 1.5 s, fails on one shot (a HUD card still up in `features/mossback-sings`); a per-shot `fastPump: false` exists, untested. |
| FM11 | **Nalati's stretched views.** The room's camera calls `setViewOffset(1, 1, …)`, which sets the camera's aspect to 1, so landscape and desktop takes come out stretched sideways (the library's too); found by FM4. Fix it in the room, then re-shoot its l and d takes. | A Nalati desktop take shows round things round, and the room's `qa.mjs` passes on the re-shot views. | open |
| FM12 | **The 60 fps opt-in reaches the browser.** The kit's `cdp.mjs` drops `AGENT_BROWSER_INIT_SCRIPTS`, so Jake's 60 fps opt-in (`/Users/Shared/agent-browser/fps-60.js`) never applies and every take runs at 30 fps. Pass it through, copy to the nine rooms. | A shoot with the variable set measures 60 frames a second in the page; without it, 30. | open |
| FM13 | **Re-shoot what `qa.mjs` flags, and turn fast pump on where it passes.** Stale takes flagged at FM8: Driftwood's `diving-bell` clip, Pine Hollow's nine panels (maybe false alarms: tune the check if so), Nine Dragon's `hud/shop` and its `dragon-line` clip, Mossgate's `golden/01-title`. Then `adapter.fastPump` in each room whose `bench.mjs --diff` passes (Nalati passed; Sky Reach needs `fastPump: false` on `features/mossback-sings`). | `qa.mjs` has no hard flag in the four rooms, and each room's adapter says whether fast pump is on, with its diff result. | done 0da5f8c: fast pump on in all nine rooms, each checked with `bench.mjs --diff` against two plain runs (room commits: nalati `85e5194`, sky-reach `4306939`, mossgate `550e4fc`, pine-hollow `df2df63`, signal-dunes `3568c8c`, driftwood `33547ea`, nine-dragon `0131533`, brasscap `afcb50d`, cratefall `0da5f8c`). Staging fell from 4.9–8.3 s a take to 0.8–2.9 s; clips shoot in about half the time (Mossgate staff-fight 35.8 to 20.2 s). Nine shots opted out (`fastPump: false`), most of them flaky in plain runs too (fights, flyers, happenings); Cratefall's two dialogue shots frame closer under fast staging. Re-shot: Driftwood `diving-bell` (`7b39715`, now opens at sea); Nine Dragon `hud/shop` and `dragon-line` (`928a0e7`, same pictures: qa's dark-panel and travel-fade flags are false alarms). Driftwood's adapter stalled every take under the 30 fps cap (the Mossgate deadlock again), fixed in `33547ea`. |
| FM14 | **First real re-shoots on the pool.** Pine Hollow (V2, `035c546`) and Mossgate (`f985a3c`) re-shot whole by a lane each, 3 browsers, beside two review lanes. | each room's library passes `check.mjs` on origin main, with times noted here. | done 2026-12-04: Pine Hollow 417 takes in 1487 s, ~42 min of shooting in all, no stall (room `6f403ce..d7ff4cb`; `check.mjs` still fails only on V2's own `v2/` and `review-r*i/` folders). Mossgate 498 jobs in 2161 s (36 min), none failed (room `a7251bd..15b1dba`, check passes); its first run froze every page ~21 frames in: the 30 fps cap's `setTimeout` was moved onto the fixed clock by the room's adapter and deadlocked (fixed in the adapter, gotcha added to the kit README). Takes ran 7-12 s each per browser with fast pump off, so the 15-minute target needs FM13's fast pump. Also: `qa.mjs` hung twice at 0% CPU when piped; dark UI panels read as loading. |
| FM15 | **The FM13 lessons into the kit.** In the kit README: under the 30 fps cap plain staging drifts (CSS fades and timers on wall time), so when fast and plain disagree compare both with the library; `bench.mjs --diff` takes the whole reference folder, so copy only the shots to compare; any adapter that moves `setTimeout` onto the fixed clock must exempt the cap's frame timer; qa reads dark panels as loading and a game's own fades as black. | the master kit README carries all four and is byte-identical in the nine rooms. | open |
| FM16 | **The Mossgate R3 re-shoot's lessons (2026-12-07).** The first whole room on the pool with fast pump on: 502 jobs in 19 m 44 s on 3 browsers, the agent's own time ~37 min (room `76fc2c8b..ae09faeb`). Into the kit: (1) when all 3 browsers drop at once the pool retries once and gives up, so `all` skipped the cut: retry more, or cut what succeeded and list the misses; (2) `shoot.mjs all` renders the soundtrack in a 4th browser beside the pool: render first alone, or fold it into the pool; (3) the audio render needs a second port (5232 by default): the lane brief hands one out; (4) `check.mjs` skips sections missing from `floors.json` (Mossgate's `cast/`) and never checks the 120 MB total (Mossgate is ~126 MB); (5) a `shoot.mjs list --resolve` that stages each shot without a take, to catch moved subjects after a remaster; (6) the lane shell has no `node` on PATH (nvm only in interactive bash). | the master kit carries (1)-(5) and is copied to the nine rooms; `check.mjs` fails a library over its size cap. | open |
| FM17 | **Trailer titles in the other eight rooms (A45, 2026-12-08).** Mossgate's three trailers (`13d2ff61`, `badf747c`) added `trailer/titles.mjs` (an edit's `titles` lines drawn as PNGs in the room's title type) and a titles pass in `cut.mjs` (each PNG laid over its own frames; as looped inputs in the one encode, ffmpeg's queues stalled with 0% CPU) and in `shoot.mjs all`; the master kit has all three. Copy them to the eight rooms; a room that wants titles restyles `titles.mjs`'s CSS to its title screen. Lessons for the kit README: an edit id names its files, so several edits want ids like `main-45`; `floors.json` `trailers.maxMB` is 15, and a 45 s cut at 3.5 Mbps is ~21 MB; under hc, node, agent-browser and ffmpeg are not on PATH. | `cut.mjs`, `titles.mjs` and `shoot.mjs` match the kit in all nine rooms and `check.mjs` passes in each. | open |
| FM18 | **Mossgate's three weak trailer shots (A45).** Re-stage in the room's `tools/media/trailer/shots.js`: `giant` (pale stone on pale stone even at 17:12: a lower lens on the face, or rim light), `thornring` (the hedge hides behind the standing stones: a lens inside the ring as it closes), and a longbow shot that finds the gale crow in first person (cut from the action edit). Re-record those shots in both aspects from a scratch build, re-cut the three edits (`titles.mjs`, `cut.mjs`), `check.mjs`, and drop the README's Weak bullets. | the giant reads against the cliff, the hedge closes in frame, and the action edit has a longbow beat, on the room's origin main. | open |
| FM19 | **The Signal Dunes V2 re-shoot's lessons (2026-12-15, A49).** Whole room at `6c24d35` on the room's own drifted tools: ~33 min of shooting, 51 min of lane (room `48d3b80f..2cbb10ae`). Into the kit README: (1) a game's own media pin (here `Weather.preview`) overrides the adapter's mood and weather changes, so the adapter must keep it in step every frame and hand weather back for happenings (`A.freeWeather()`), or mood clips stay on one sky; (2) `shoot.mjs trailer --workers 3` opens a 4th browser for audio: use `--workers 2` to stay at 3; (3) after a remaster turns massifs into terrain, ground-relative lens targets point into the sky: give lenses an absolute height; (4) qa flags every take as changed after a remaster and misses wrong-subject frames and stuck weather: look at 8-frame strips of clips by eye. | the master kit README carries all four. | open |
| FM20 | **The Nalati V2 re-shoot's lessons (2026-12-15, A50).** Whole room at `ea626aa`: ~37 min of shooting, 59 min of lane (room `a94c475..08bc26a`); FM11's stretched landscape and desktop views are gone at V2. Into the kit README and adapter: (1) a hook that clears story lines the game shows over the screen while riding, or every gallop clip carries one; (2) a per-clip `crf` field (now in Nalati's `clips.js`): grass-heavy clips roughly doubled in size after the remaster; (3) re-check every golden-hour time after a sky change (Nalati's dusk moved from 18:36 to about 19:12); (4) an explicit draw-the-bow helper once a weapon wheel replaces the swap button, or ranged shots come out third person. | the master kit README and adapter template carry all four. | open |
| FM21 | **The Sky Reach V2 re-shoot's lessons (2026-12-17, A51).** Whole room at `1d674b3`, a full remake: ~18 min of shooting, 74 min of lane (room `384704f..e932bcd`), 151 stills, 20 clips, 4 trailers, 128 MB, past the README's 120 MB soft line (V2's denser islands cost about half as much again per JPEG). Into the kit README and adapter: (1) in touch, `A.stick` steers relative to the camera, so turn the camera after a launch or drop the stick on a carried route, or flight clips fly into rock; (2) `T.pick(landscape, portrait)` lenses must be checked in both aspects (the portrait Mossback lens sat inside an island); (3) an inline `//` comment inside a one-line arrow in trailer `shots.js` breaks the page script; (4) bosses with big knockback beat held and follow lenses: stage them or caption them Weak; (5) the per-clip `crf` now reaches the encoder in Sky Reach's kit, so the size line can be met by shrinking clips; (6) the `dcg` hook blocks `>` redirects into `$TMPDIR`: use `>>`. | the master kit README and adapter template carry all six. | open |

## Seams

- **Owns:** `docs/plans-jake/CLEANROOM-SAGA/support/media/kit/` and
  `lane-brief.md` here, and `tools/media/` in the nine rooms (only
  while a room is idle, as CM and MV did). Scratch in
  `tmp/media-fast/`.
- **Running now (2026-12-03):** Cratefall's media re-shoot (main lane
  plus clips and trailer helpers) uses the room's old tooling; FM9
  starts after it pushes. Cratefall's R3 review lanes play `f565b75`
  and don't touch `tools/media/`.
- **Rooms** belong to Jake's Fable sessions (D34). Media lanes work
  from the MacBook clones, never the mini.
- **Load:** reviews and shoots share this Mac; FM2's default N must
  leave room for two review lanes.

## Verification

FM1's bench is the check: the same shot set, old kit against new, on
the same build, with the takes compared by FM6's diff (a take that
differs is a bug, not a speed-up). FM7's fresh-agent run is the end
check. Every row's numbers go in this plan.

## Sync

- `docs/prd.md`: none, because media tooling isn't the product.
- `docs/decisions.md`: none unless Jake rules on the open decisions;
  then a D entry for the QA change (agents stop opening every take).
- `AGENTS.md`: none.
- `support/media/lane-brief.md` and `kit/README.md`: rewritten in FM7.

## Open decisions for Jake

None open. Jake answered by the question tool on 2026-12-03:

- **QA:** *"Yes, sheets + flags"*: agents stop opening every take
  (FM6, FM7).
- **Three views:** *"Yes, opt-in per room"*: FM4 turns on only where
  10 shots match a full reload.
- **Cratefall:** *"Move it onto the kit"*: FM9 writes it an adapter and
  shot lists rather than porting its own tools.
- **Rollout:** *"Yes, push to all nine"*: FM8 and FM9 push
  `tools/media/` to each room's main, from the MacBook clones, while
  the room is idle.
