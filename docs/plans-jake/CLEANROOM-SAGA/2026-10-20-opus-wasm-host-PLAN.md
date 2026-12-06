# Plan: WASM-HOST — a fast, batched Wasm host for shard AssemblyScript

> Moved from meta `docs/plans/parked/2026-10-20-opus-wasm-host-PLAN.md` at `386423cbea` into the cleanroom saga (D38, 2026-11-26).

> Written by: Claude

> **State:** draft, 2026-12-05, waiting on Jake to review it and answer the
> Questions below (Jake, grill Q1: "Draft. answer questions first, and
> approval on my word"). Rewritten in place from the 2026-12-05 audit
> ([AUDIT-2026-12-05.md](support/wasm-host/AUDIT-2026-12-05.md)) against
> engine `79ff949f3`, shard-format `907666a` and sharddev `93853f5d`, then
> checked against the real MMO server the same day
> ([MMO-AUDIT-2026-12-05.md](support/wasm-host/MMO-AUDIT-2026-12-05.md)),
> which added rows H20 to H24 and Questions 8 to 10. Parked from 2026-11-04
> (G1009) until the grill; J366 brought it to meta, CLEANROOM-SAGA D38
> moved it here, and it moves to meta (grill Q2). Much of
> the core (H0b, H1 to H6b, H9) was built in October under G570 and G604
> and ships today; nothing more is built and no lane works a row until
> Jake says approved.

## How to read this plan

- **ABI** is the binary contract between a shard's Wasm module and the
  engine. **v0** (2026-10: the script lane, brains, movers, client scripts)
  and **v1** (event decisions at about 10 Hz, return programs) are the old
  ABIs; **v2** is this plan's ABI. All three run in engine today.
- **AS** is AssemblyScript, the language shards write scripts in. **Fuel** is
  the instruction budget a call may spend before the host stops it.
- **sim** means game state every device and the server must agree on;
  **view** means client-only visuals; **project** means a stateless
  call-and-return the host uses inside its own code.
- **The server** is engine's server code, which runs in two places: a
  **cell** of the dedicated MMO server (Node, `rooms` on the box; engine
  `src/server/host/dedicated/cellHost.ts`) and the **in-page server**, a
  Web Worker the page starts for preview and solo play
  (`src/client/host/standalone/shell.ts:202`). Both boot the same
  `openCellWorld`. **The page** is the browser client beside either one.
  Where the 10-20 text says "on every device" or "the single-player
  client", read "the server code, in a cell or in the page's worker".
- A **cell** is one zone's world on the MMO server. One **worker** thread
  steps several cells on one 60 Hz clock; production runs 4 workers and
  32 seats a cell (`workerTable.ts:11`).
- "sp" before a sha means the old singleplayer repo
  (`~/projects/games/wildshard-singleplayer`), where October's work landed;
  engine, shard-format and sharddev imported it on 11-05 to 11-07.
- The audit holds the evidence for every claim here, with file and line.

## Jake's words

Jake, 2026-10-20 (E489): *"It goes off the shard platform. I don't want to fuck around the builder with changing the
assembly script engine. It requires a lot of thought. And if we're going to fix it, we should fix it properly. … to
beef up what can be done with WASM to make it more performant, to unlock new capabilities so that other shards going
forward have more capabilities. And we might need some of these stuff to finish the shard platform to zero."* Earlier
the same morning: *"we want to absolutely min-max the JavaScript wasm boundaries … as few boundary calls as possible,
and for the wasm to do as much work with as much context as it needs"*; *"once you enter the WASM, it shouldn't be
going back into JavaScript"*; *"I do feel long term we want to run assembly code at 60 hertz or 30 hertz."*

Jake, 2026-11-13 (J341's grill, Q5, on restarting v2): *"it will be done
whenever it needs to be done, if anything in the meta repo is blocked on it
they can take inspiration from it. We already have a partial fucking
implementation of wasm host v0/v1/v2 in the engine today as is."*

Jake, 2026-12-05 (to the HOST-AUDIT rewrite): *"The work on the WASM HOST v2
is core, to be able to decide the fix plan, as some stuff has to be ported to
assemblyscript / WASM."*

Explainer of this rewrite (2026-12-05): [WASM-HOST v2, rewritten](https://claude.ai/artifact/9eTnSXL8yd8FvxVSju2E4C). The 10-20 design pages: [Wasm Host v2](https://claude.ai/artifact/1WXaRYWNBAvABBeH4HvrAA)
and [AssemblyScript Step Lanes](https://claude.ai/artifact/Bu7aPc7FeeJM8BS6vgdU7m). They
predate this rewrite. The as-built contract is shard-format
`docs/SCRIPT-ABI.md` (its v2 part from L497).

## What shard WASM can host

What a shard's own AS can do today and what this plan adds. HOST-AUDIT's
"port to WASM" verdicts point at these lines. Shards ship data plus
sandboxed WASM and no runtime TypeScript (J341); a mechanic a second shard
would want becomes an engine primitive, and one shard's quirk becomes that
shard's WASM (J365 (5)).

**Today, shipped:**

- **Per-frame views** (client-only: bob, sway, look channels, camera
  offsets, transforms on lent objects): the v2 view lane and declared view
  programs. Row **H9** (done); G600 L7; W10. Users: Nalati's five views,
  Driftwood's bridge sway, Nine Dragon's movers. Two of Nalati's view
  modules also run on the server and move real bodies (row **H18**).
- **Event AI, boss and quest logic** at about 10 Hz: v1 decision scripts.
  On the MMO server each binding deals with one player, the one nearest
  its creature (OF25a; row **H20**).
  Commands (shard-format `src/format/scriptAbiV1.ts:24-30`): move, strike,
  stop, field, spawn, despawn, flag, timer, signal, grant, reward, cue,
  channel, impulse, encounter, weather, body spawn, teleport, place,
  visible and retire, collider on and off, plus ONE-FORMAT's creature
  commands (lockable, heal, pull, root) and `actorChannel`. Queries:
  actors and players in zones, ground height, nearest walkable, a path of
  up to 32 points, radial. Row **H13** moves these to v2.
- **Hooks on engine creatures**: a decision row bound to a brain-owned
  creature hears its hits and broken parts and may pick its next ability
  (J367 (3); engine `925e5b6e1`).
- **Group AI** (herds, packs): v2 group steps over observation columns, the
  query ring (walkable, path, ray, overlap, nearest of a roster, sight,
  grass, normal) and world actions (impulse, dismount, ignite, mount,
  hurt, pose, adopt, bond, release, hide, retire, notice and the taming
  set; `src/format/scriptActionsV2.ts:6`). Rows **H4**, **H5**, **H6**
  (done); G600 L5, G604.
- **Stateless projections** (the host asks, the guest answers in the same
  call): v1 return programs and the v2 `ws_project` entry. Row **H6b**
  (done); W13.
- **Spawn scripts**: v1 rows, or v2 through the owned sim batch (engine
  `src/server/game/population/spawnScript.ts`). Row **H6** (done).
- **Offline bake**: generators at build time (the design's bake kind).

**Where each kind runs today** (MMO audit M1, M2):

| Kind | Server (cell and in-page) | Page |
|---|---|---|
| v0 lane, brains, movers, item hooks | yes, owns the sim | no |
| v0 chapter director | yes, per seat | a copy, page flags only |
| v0 client scripts | no | yes, transforms only |
| v1 decisions, spawn scripts | yes, owns the sim | no |
| Return programs, v2 project | `.native`, owns the sim | `.page`, page-local |
| v2 sim (owned sim batch) | yes | no |
| v2 view | slot heights, Titan pose | every other view |

**Added by this plan's open rows:**

- **A fixed 10 or 30 Hz sim step** owned by the shard, with its own saved
  state: row **H8** (W9), saves row **H7**.
- **One ABI everywhere** (v0 and v1 ports, then deletion): row **H13**
  (W5, Question 1).
- **The same scripts proven headless** byte for byte: row **H17** (W13).
- **Ready for many players on one server:** every nearby player and their
  input edges reach a sim binding (**H20**), a script budget for the
  server (**H21**), guest outputs that reach the page (**H22**), a guard
  that fails CI when sim script output runs only in the browser (**H23**),
  and one bad module that stops only itself (**H24**).

**Stays native, never shard WASM** (the design below): contact and hits
(the strike and held-melee hosts return hit events, R1-06), movers
(guests emit motion segments, R1-09), physics, rendering beyond view
targets, saves and authority (W2, W13), and anything client-only feeding
the sim (W13).

## Why

Three costs, re-read from today's code. Their share of frame time is still
unmeasured: H0's readings were never recorded (row H0).

- **Module-sized fuel price (v0 and v1).** Every function entry and loop
  header charges `bytes.length * 4 + 128 * functions + 1024` of the whole
  module (sharddev `packages/sdk/src/sharddev/bake/compileScript.ts:61`,
  charged at L45 and L68). It still breaks content: Pine's life guest paid
  214,906 fuel to score one shelter site, 396,581 for six, and ran out at
  seven against the 400,000 call budget (engine
  `project/journal/2026-11-16-pine-shelter-fuel.md`). Budgets: decisions
  400,000 a call by default, up to 2M a call and 8M a tick
  (`src/server/engine/script/decision.ts:159-161`); return programs
  400,000 (`src/shared/game/population/returnProgram.ts:343`). The 10-20
  figure "Pine `life` pays 32,064 per iteration" is unmeasured today.
  v2 charges each acyclic region by its instruction count instead, which
  over-bills inlined bodies: Nalati's herd step trapped live
  (shard-nalati `ceb1854`, about 11,500 fuel a read; row H2b).
- **JS calls inside guest code (v0 and v1).** The compiler injects
  `enter`, `leave`, `fuel`, `finite32` and `finite64` imports
  (`compileScript.ts:82-86`); engine answers each as a JS call
  (`src/shared/engine/script/decisionModule.ts:110-116`). A v2 module
  imports only its memory (`src/shared/engine/script/moduleV2.ts:99`).
- **Memory copies.** v1 rewinds the whole image before every call
  (`decisionModule.ts:154-156`); v0 copies the whole memory into its
  last-good snapshot after every successful call (`host.ts:430`, via
  L149-150); return programs rewind before and after each call
  (`returnProgram.ts:343,364`). v2 copies only the non-zero span and zero
  fills the rest (`moduleV2.ts:126-134`). On the MMO server a player's
  chapter lanes are saved, Wasm memory and all, as book parts of their
  player doc (`src/server/game/quest/nativeChapter.ts:68`,
  `src/shared/game/plugin/director.ts:99`); each is "137 KB of mostly
  nothing" before it is deflated
  (`src/server/host/dedicated/playerDoc.ts:88`).

And two capability gaps:

- **No sim step of a shard's own.** v1 decisions are event-driven at about
  10 Hz; the v2 sim batch exists only as a transport over the v1
  `DecisionHost`, which keeps the state, RNG and timers
  (`src/server/engine/script/ownedSimBatchV2.ts`, file header). Per-frame
  view logic has the view lane (H9); a fixed-rate shard sim does not
  (H8).
- **Mechanics the primitives don't cover.** Creatures, bosses, riding,
  patrol and held combat became engine primitives with data rows (J367);
  what is left for a shard is its quirks. Those quirks still get only v1's
  event ABI unless they fit a v2 group step, projection or view.

## The design (from scratch)

The 10-20 council design. Paths are re-pointed to today's repos; where a part
is built, "as built" names the file.

- **Three entry kinds plus bake** (R1-17). Events and sim are one mechanism: a fixed-tick, saved step with a divisor.
  **Sim** scripts run at one fixed rate on every device (10 Hz, or 30 Hz with a written reason, W9) inside the engine's
  60 Hz fixed step. **Projections** (`ws_project`) are synchronous, stateless call-and-return inside host code (today's
  `ReturnProgram`, engine `src/shared/game/population/returnProgram.ts`, imported by 58 non-test files; the 10-20
  count of about 109 calls and its `encounterPatrol.ts` dependent-chain example went with the singleplayer tree),
  batched per owner where callers are independent. Each projection family is tagged **sim** (runs headless, W13) or
  **view** (client-only, moves to `ws_view`); sim projections take terrain from their owner host, never the global
  `terrainHeight` port (R2-12, R2-14). **View** is client-only at the display rate, never saved, freezes on
  a trap. **Bake** is offline (generators). *As built:* `ws_project` in `moduleV2.ts`, `returnProjectionV2.ts`;
  the sim/view tags are v1 `side` and v2 `lane` (SERVER-PARITY, shard-format `87b0ee1`). *MMO server:* sim scripts and
  `.native` projections run only in the server code (a cell, or the page's worker), never in the page; "every device"
  means the two places that code runs, V8 in Node and the browser's engine (H17). The page runs `.page` projections
  for page-local values only (stealth entry, riding, practice courses: MMO audit M1); H23 checks each has a server half.
- **One entry per module per tick; the module is the trust boundary** (R1-11, R2-02, R2-03). A module has one author, so
  its capabilities are the union of its rows' `reads` and `commands`, checked on every command. The host writes one
  observation block and calls `ws_step(tick, fuel)` once; exported entries are callable only by the host (admission
  refuses guest calls to them, so no entry can refill fuel). The guest SDK runs each due binding, reads the fuel global
  (read-only access is allowed) at each binding boundary and traps itself when a binding passes its slice; the module
  budget is the hard bound. v1's quotas stay (32 commands per call, 128 per tick, 4 spawns, 8 timers). The SDK writes
  the running binding id into a slot before each binding; on a trap the host treats it as a hint, discards that call's
  outputs and re-steps the module once without that binding; a second trap skips the whole module for that tick, and
  three-strike failures count per module. Execution and commit order is by stable declared binding id.
  *As built:* engine `src/server/engine/script/simBatchV2.ts`, sharddev `as/wsV2.ts`.
- **Staggered modules** (R1-10, R2-04): module *m* runs on ticks where `tick % divisor == m % divisor`, so 10 Hz work
  spreads over six fixed steps instead of spiking every sixth frame, without entering every module every step;
  bindings inside a module spread further only past a declared count. *MMO server, as built:* the stagger is coded
  (`simBatchV2.ts:80`) but the one owner passes `ordinal: 0` (`ownedSimBatchV2.ts:56`), and v1 decisions all run on
  `tick % 6 == 0` (`decision.ts:303`), so every script in every awake cell of a worker fires on the same tick. A worker
  steps its awake cells one after another on one 60 Hz clock, drops its backlog after 3 late steps
  (`cellHost.ts:191-208`, `serverClock.ts:36-39`), and enforces no CPU budget: a shard's `serverBudget.awakeMicros` only
  weighs the worker table (`workerTable.ts:5-8`). Row H21 numbers the ordinal per worker and sets a server budget.
- **Observations, inputs and queries** (R1-06, R1-07). Each sim tick the host fills standard per-binding observations
  in one batched physics + navmesh pass before the step (ground under self, line of sight to the player, nearest
  walkable, distance), plus **input edges stamped with the 60 Hz tick they happened on** and an `atTick` on every event,
  so ~100 ms windows resolve at 16.7 ms even at 10 Hz. Stamps are host-written: on a server, the receipt tick bounded by
  a lag window of at most 6 ticks (R2-11). Observations and input edges are keyed by player handle with a bounded count;
  the single-player client fills one row, so an MMO server needs no ABI v3 (R2-17). Other queries go in a request ring
  with request ids, answered in the same tick's `afterBodies` phase (engine `src/server/game/shardfile/decisions.ts:286`)
  and delivered next sim tick; in-flight requests are part of the save. Dependent terrain heights come from a
  guest-readable height grid. **Contact never goes through queries**: the guest issues strike/sweep commands and the
  60 Hz strike or held-melee host returns hit events. Those hosts are sim-side and run wherever the sim runs (R2-11).
  *As built:* `observationsV2.ts`, `observationColumnsV2.ts`, `inputInboxV2.ts`, `queriesV2.ts`. *MMO server, as built:*
  the wire takes up to 64 player rows and the inbox a 0 to 6 tick lag window (`inputInboxV2.ts:32,48`), but the engine
  fills one synthetic player, the seat nearest the script's body (`spawnScript.ts:301,313-317,823`; v1
  `decisions.ts:291-300`, a radius list returns at most that one, L382); it builds the inbox with no players, no
  actions and `lagTicks: 0` (`ownedSimBatchV2.ts:55`), so no input edge ever reaches a guest; group steps write no
  player bank (`groupStepV2.ts:105`); observation columns read one player position (`observationColumnsV2.ts:51`).
  Player input reaches the server as `NetCommand`s that run on the tick they are dequeued, one per seat per tick, up to
  6 ahead (`commandQueue.ts:7`), carrying the client's `viewTick` for melee rewind (12 ticks of creature history,
  `hitHistory.ts:10-11`). Quotas are per owner instance, never per player: 32 commands a call, 128 a tick, 2M fuel a
  call and 8M a tick per level (`decision.ts:310-360`, shard-format `scriptLimits.ts:5`). Row H20 wires several players
  and their edges; no ABI v3 is needed (R2-17 holds for the wire).
- **Movers stay native** (R1-09). A guest emits motion segments (target, ticks, easing); the physics owner evaluates
  them every 60 Hz fixed step before collision; the save holds the segment and elapsed ticks.
- **No JS calls inside guest code, hostile-binary safe** (R1-02, R1-03). A fuel global internal to the module (never
  exported) is decremented per basic block by instruction count; the budget arrives as a `ws_step` argument and the
  remainder is returned. Admission checks the exact charge sequence at every entry and loop header and refuses any
  other access to that global; builds the direct-call graph, refuses cycles and refuses a longest path over 64 so depth
  is static; replaces `abort` with a local trap; admits no guest function imports. NaN checks become inline in-Wasm
  traps on float stores and reinterpret inputs; reinterpret stays allowed (AS's own Math needs it); SIMD and relaxed
  SIMD stay refused. *As built:* sharddev `bake/v2Fuel.ts`, `v2Finite.ts`, `compileScriptV2.ts`; shard-format
  `scriptFuelV2.ts`, `scriptAdmissionV2.ts`. H0 moved the charge from each basic block to each acyclic region.
- **Sim lane resets each entry** (R1-05, R2-01). Committed state lives in host-owned columns outside guest memory;
  candidate writes are validated before commit. Before every sim and projection entry, and before a re-step, the host
  restores the **whole** memory image plus every mutable global (any byte is otherwise hidden storage: a raw store above
  the heap pointer survives a partial reset). Sim memories are one 64 KiB page where possible, so the copy stays small.
  Every mutable global stays exported except the fuel global. Only the view lane keeps memory between frames (W10).
  *As built:* `moduleV2.ts` `rewind`.
- **View lane** (R1-15, R1-16, R2-04, R2-05, R2-06). Each sim tick the host copies declared public sim columns
  (previous and current, each stamped with its sample tick) into the view block; the SDK computes each binding's own
  interpolation from those stamps, so staggered modules interpolate correctly. **No local-player prediction**: each sim
  tick the guest publishes its cancel/combo transition table as data (input, from-tick, to-tick, next move), and the 60 Hz
  held-melee host applies it the instant the input arrives, so the swing starts at once, contact matches visuals, nothing
  rolls back and a server runs the same table. Hit-stop stays presentation-only. After `ws_view` returns, the host
  validates and clamps transforms in place (translation, scale, shear) against declared bounds and sets `needsUpdate`
  only on success, so the GPU keeps the last good upload (zero-copy kept); on a trap or NaN the binding freezes, and after
  a WebGL context loss a frozen binding is hidden rather than re-uploaded. *As built:* `viewLane.ts`, `viewProgram.ts`.
  *MMO server, as built:* the page's view lane reads the page's own bodies: interpolated rows from the server's 30 Hz
  frames and the predicted local player (`clientViewProgram.ts:80,85`); "previous" is the last display frame and alpha
  is 0 (`viewProgram.ts:272-275`), not stamped sim columns. Guest outputs reach the page as replicated rows (actor
  channels 1 to 4 in the animal columns, public state fields, non-personal flags; `animalNet.ts:45-49`,
  `simWorld.ts:117-134`), creature memory as pose calls within 80 m (`simWorld.ts:18,94-112`) and spawn-script cues
  (`spawnScript.ts:828`); a v1 decision's `cue` and global `channel` reach only the bake's `publication()`
  (`decisions.ts:473-475,679`; read only by `bake/headlessWorker.ts:132`), so online they are silent (row H22). Only the
  local player and swing starts are predicted (`predictor.ts`, `attackPrediction.ts`). The guest-published combo table
  is superseded: held melee is the J367 primitive, its combo a weapon data row (`combo[]`, shard-format
  `weaponProfiles.ts:23-27`) that one `SweptMeleeCore` runs on the page and on the server (`sweptMeleeCore.ts:4-9`).
- **Nothing client-only feeds the sim** (W13, R2-12): wall clock, frame `dt`/alpha, display rate, tier, Low Power Mode,
  Debug/Developer rows, camera, view columns, page residency or streaming radius as an activation trigger, and
  `Math.random` never reach a sim binding or sim projection; activation comes from world state. Timers count sim ticks
  and pause while offline; wall-clock catch-up belongs to the future MMO plan (R2-13). *MMO server:* that plan is built.
  A cell with nobody in it takes no ticks (`cellHost.ts:81,196`), so script timers stop while it sleeps; on the next
  seat the cell emits `world.slept` with the seconds (`cellHost.ts:137-142`, SC10), which native respawns, refills,
  bosses and return-program clocks use to catch up (`roster.ts:226`, `nativeReturns.ts:47`); no script hears it.
  Question 9.
- **One memory per shard module per lane**, fixed size so typed views never detach; never shared with Rapier or
  engine Wasm. The host reads only offsets it owns and clamps every count. *As built:* `fixedMemory.ts`.
  *MMO server:* one Node process holds every worker, and each worker several cells and shards (`main.ts:143-153`).
  Stateless return programs of different shards in one worker share one `WebAssembly.Memory` per page count
  (`decisionModule.ts:66-79`, an iOS GC fix), kept apart only by the whole-image rewind around each call. A guest trap
  stays in its module (three strikes), but a host-side throw around a guest reaches the worker's `fail`
  (`cellHost.ts:105,205`) and ends the process (Q77, `main.ts:161`), so every cell of that channel drops its players
  and its unsaved world. Two such throws: a v2 capture that names a retired subject runs before the guest is entered
  and is rethrown (`inputInboxV2.ts:92`, `simBatchV2.ts:81,114`), and `ReturnProgram.project()` rethrows into callers
  with no catch (`returnProgram.ts:322-364`, `riding/pastureController.ts:56-58`). Row H24.
- **Engine in Wasm only where a profile proves it**: a Rapier batch wrapper (Rust) and a SIMD animation sampler are
  candidates; particles and cloth stay on the GPU. Shards stay AssemblyScript (G454 (4)/(6), W8) (R1-24).

## Decisions (Jake, 2026-10-20 grill)

| # | Decision |
|---|---|
| W1 | **Ambition: A now, B on evidence.** Fix the host (AS shards, JS engine, no JS calls inside guests, batched entries, sim and view lanes). Each engine-in-Wasm piece (H10, H11) starts only when a phone profile shows it. No Rust engine core. |
| W2 | **Outside authors.** Design for untrusted scripts: in-Wasm fuel, output validation, one memory per shard module per lane. |
| W3 | **Phone numbers: the Simulator plus one benchmark page** Jake opens once on his iPhone; it runs and reports by itself. |
| W4 | **Parked: design now, build only when Jake says.** |
| W5 | **ABI v2 replaces v1 and v0 in one go**: every existing script (Nalati, Pine, Driftwood, Sky, Signal, the v0 lanes) is ported in the same wave, v1/v0 deleted, one save migration. |
| W6 | **Guest pure, loads valid** (re-picked after council R1-04): a sim step gives bit-identical results on every device for the same state and observation block (geometry helpers in AS math, no host Math in the guest path). A desktop save loads on the phone and plays on validly, drifting with physics (rapier3d-simd, dropped backlog ticks). Co-op later uses one authoritative host, not lockstep; a parked row (H16) covers a deterministic physics build. |
| W7 | **Two council rounds** on this plan before it parks ([COUNCIL.md](https://github.com/Raynos/project-wildshard-singleplayer/blob/3ce19027b8f154e4dc28738148f324b5b26bc0c6/docs/process/COUNCIL.md)). |
| W8 | **Language-neutral binary ABI, AssemblyScript SDK first**; a Rust SDK stays possible later. |
| W9 | **Sim lane at 10 Hz, or 30 Hz with a written reason**, the same on every device; no 60 Hz sim scripts. Jake: *"stays at 10hz or 30hz if you need it to go up from 10hz explain why"*. Reasons that qualify: player-felt combat windows (parry/combo) and gameplay contact (movers the player stands on, projectile hits). The view lane smooths visuals between sim steps. SHARD-PLATFORM keeps G503's ≤ 10 Hz. Re-confirmed after council R1-07: 30 Hz stays allowed but every first user is expected to fit 10 Hz, since inputs carry their 60 Hz tick and contact and movers stay native. |
| W10 | **View lane: display rate, halving under budget, memory persists between frames**; client-only, never saved, freezes on a trap. |
| W11 | **Threads: not now**; a parked row once v2 is profiled on the phone. |
| W12 | **Done = a demo shard plus a budget**: a sample shard whose combo, mover and view effect are pure AS with zero shard TS, a phone reading of ≤ 1 ms per frame for 20 active bindings, every existing script on v2, v0/v1 deleted. |
| W13 | **Server-runnable sim, MMO-ready** (Jake, 2026-10-20: *"We need an MMO server … play on the desktop, make progress … log out on desktop, log in on the phone, and log in right where they were"*): continuity is state-based through one authoritative server, never replay or lockstep. The sim lane and `ws_project` run headless in Node from the same admitted bytes, take no client-only inputs, and save with stable ids and a versioned schema; the view lane stays client-only. The MMO server, client prediction and server-side saves are a future plan, not this one. |

W1 to W13 stand as Jake picked them. Where later code or a later decision of
his bears on one, the question is under Questions for Jake.

## Rows

Done shas are singleplayer commits; their code now lives in engine,
shard-format and sharddev. Each row's full spec is its brief below.

| Row | Work | Done when | State |
|---|---|---|---|
| H0 | Boundary bench readings | Readings saved (brief) | open |
| H0b | ABI v2 wire contract | In SCRIPT-ABI.md | done 5c706107f9 |
| H1 | Inline NaN traps in v2 | No finite imports | done 1513c3eb49 |
| H2 | In-Wasm fuel global | Admission checks it | done 944241477a |
| H2b | Precharge over-billing | Ratio table (brief) | open |
| H3 | Whole-image reset | Scramble test passes | done 8711dfac5a |
| H4 | Observation block | Guests read the block | done cd17728a93 |
| H5 | Query ring | Replies next tick | done 3db5422ccd |
| H6 | One step per module | Batch with slices | done 0a41f5da85 |
| H6b | `ws_project` entry | Titan dual-ported | done 4c997ce062 |
| H7 | Saves as state columns | No guest bytes saved | open |
| H8 | 10/30 Hz sim lane | A user on it (brief) | open |
| H9 | View frame lane | Three shards ship it | done 3bd42fb3c4 |
| H10 | Rapier batch wrapper | On a profile only | open |
| H11 | SIMD animation sampler | On a profile only | open |
| H12 | Docs as built | Docs match (brief) | open |
| H13 | The cutover (W5) | v0 and v1 deleted | open |
| H14 | Demo shard, W12 reading | p99 ≤ 1 ms at 20 | open |
| H17 | Headless sim proof | Cell = WebKit (brief) | open |
| H18 | Server view guests to sim | No view on server | open |
| H20 | Many players, input edges | Net test (brief) | waiting on Jake |
| H21 | Server script budget | Reading (brief) | waiting on Jake |
| H22 | Guest outputs reach page | Net test (brief) | open |
| H23 | Script parity guard | CI red (brief) | open |
| H24 | One bad module, one module | Cell lives (brief) | open |
| H15 | Threads (W11) | Revisit after H14 | parked |
| H16 | Deterministic physics | For lockstep only | parked |
| D1 | Council, two rounds | Fixes folded in | done 2a279dd6f6 |
| H19 | Ship and verify end to end | Staging (brief) | open |

Order on Jake's word: Questions → H24 → H0 → H2b, H12 → H7 → H20 → H8
→ H21 → H22 → H13 (ports, then deletion) → H18 → H23 → H17 → H14 → H19.
H24 goes first because its crash exists today. H10 and H11 only on
profile evidence.

**What the MMO server already covers** (no row; MMO audit M1 to M9):
the server code runs every sim guest in both the cell and the in-page
server (`openCellWorld`, SERVER-PARITY HS1); the rope bridge's planks are
built on the server (`ropeDecks.ts`, NET-LAG NL5 `f5424420` to
`26979378`); collider parity per pinned shard (SS1 `83279e80`) and a
server installer per sided kind (SS3 `bbee5d95`, a test, not a boot
guard); wrong-side script rows refused at cook, pin and release (SS7,
shard-format `87b0ee1`); each seat's chapter lanes and feats are its own
(SS13 `8fd04632`, OF25a `883f7e543`, spawn scripts read the nearest
seat's flags `6fa17c5bd`); melee rewinds creatures by the client's view
tick (`hitHistory.ts`, engine import `1a9fdc62a`); player docs save to
Postgres on change, every 60 s, on crossing and on leave (E7.4
`873129253`).

### H0 Boundary bench readings

Work: run the existing bench (engine `src/client/engine/calibrate/wasm.ts` on
`calibration/index.html`, driven by `src/scripts/calibrate.mjs`, results read
by `src/scripts/inbox-pull.mjs`) and record what it says. It measures JS→Wasm
entry, Wasm→JS import, internal vs exported vs imported fuel, the whole-image
reset, Rapier ray and pose-sync cost (H10's trigger) and each shipped decision
module's real call. Timing: JIT warm-up, batches grown to ≥ 5 ms, repeated
until ≥ 50 ms, ns/op. Add the shipped v2 modules (Nalati's group steps,
projections and views) to its script list. Built in sp `b6d309d7e6`; the Mac
reading steered H2 and H3 but was never written down, and the Simulator run
never happened.
Done when: one reading per device (desktop Chromium, headless WebKit, and the
phone as Question 4 settles) is saved as text under `support/wasm-host/`
with build and module hashes, and the decision rules are applied in writing:
an import round trip ≤ 2× a direct call is cheap; fuel overhead over 15 %
keeps region charges. Effort: half a day.

### H2b Precharge over-billing

Work: v2 charges each acyclic region its full instruction count on entry
(shard-format `src/format/scriptFuelV2.ts:26-36`). Nalati's herd step trapped
live because each bound read paid `Read.context`'s whole inlined body, about
11,500 fuel (shard-nalati `ceb1854`, Sentry WILDSHARD-GAME-82). Measure, for
every shipped v2 module, charged fuel against executed instructions on its
real inputs.
Done when: a sharddev test prints that ratio per shipped module and the table
is saved under `support/wasm-host/`; any module over 2× on its hot path gets
a fix row here, or the table says why the price stays. Effort: 1 day.

### H7 Saves as declared state columns

Work: a v2 sim binding saves declared state columns plus pending events,
staged commands, in-flight queries, timers, RNG and failures, and never guest
memory. Today the v2 sim batch keeps that state in the v1 `DecisionHost`
(`ownedSimBatchV2.ts`), and saves live in two homes: the browser's
`platform.region` SimSnapshot (engine `src/server/game/grid/durability.ts`)
and the MMO server's per-player doc in Postgres (J115;
`src/server/host/dedicated/playerDoc.ts`, whose script lane seat is "137 KB
of mostly nothing", L88).
*MMO server (audit M7):* the dedicated server never saves world state
(C7, `playerDoc.ts:2`; a room opens with no snapshot, `openWorld.ts:26-28`):
every cell-owned script (v0 lanes, v1 hosts, v2 batches, their timers and
queries) starts over on a process restart, a release, or a new upload
once the cell is empty (`cellHost.ts:123-129`). Only per-seat script
state persists, the chapter lanes in book parts. So H7 has two parts:
world script state saves in the in-page server's `platform.region` only,
and per-seat script state saves as declared columns in the player doc.
Old script state restarts (grill Q4). Today a book part whose lane
contract changed throws "Incompatible director snapshot"
(`director.ts:101-104`) and the seat is refused (`dedicatedRoom.ts:269-275`);
after H7 that script restarts and the seat sits.
Done when: one save schema for v2 sim state round-trips through the
in-page save in an engine test and holds no guest memory bytes; a seat's
script parts in a player doc are declared columns, measured before and
after; and an engine test seats a player whose doc holds an older script
contract, the seat sits and that script starts from its declared start.
Effort: 2–3 days.

### H8 Sim step lane at 10 or 30 Hz

Work: a shard-owned `ws_step` at 10 Hz, or 30 Hz with a written reason (W9),
opt-in per row, only while active, with its state in H7's columns instead of
a v1 owner. The 10-20 first user, Nine Dragon's Jian input windows and combo
table on the G475 held-melee host, now belongs to the held-melee primitive
(J367); its first user is the H14 demo shard's combo and mover (grill Q8).
A combo needs input edges, so H8 builds on H20. How its timers treat a
sleeping cell is Question 9. Movers stay native via motion segments; only
v0 mover kernels (sharddev `moverPrograms.ts`) port or go.
Done when: the H14 demo's combo row runs on the sim lane at 10 Hz in a
dedicated cell and in the in-page server, an engine test proves the same
outputs on both, and no v1 `DecisionHost` owns its state. Effort: 3–5
days.

### H12 Docs as built

Work: shard-format `docs/SCRIPT-ABI.md` covers v0, v1 and v2 as built (it is
still titled "Script ABI v1 — as built", links singleplayer paths, and
documents the Developer selector deleted in sp `2cfb0ffc52`, L529-536);
engine `docs/HOST-BAR.md:20` drops "at most 10 Hz" for AS per W9; the
superseded picks G454 (7), G457 (5)–(8) and G484 (7) are recorded. The
10-20 row's ENGINE.md part is dropped: that file no longer exists. Engine
`docs/dedicated.md` gains what a cell runs of a shard's scripts, at what
rate, and what it saves (MMO audit M1, M6, M7).
Done when: both docs match the code at their heads and every link resolves.
Effort: 1 day.

### H13 The cutover (W5)

Work: every script on v2, then v0 and v1 deleted. How the deletion lands
(one wave, or user by user) is Question 1; how saves cross is Question 2.
Ports land one by one on main, each compiled for both ABIs with a check that
every AS source admits under both (R2-09). Scope at today's heads:

- AS: 83 files / 5,279 lines plus 213 lines of v0 mover AS in sharddev
  `moverPrograms.ts`. Nalati 38 / 3,380; Pine 16 / 687; Driftwood 6 / 245;
  Brasscap 3 / 150; Dunes 2 / 111; Mirror Salt 2 / 106; Nine Dragon 1 / 58;
  Sky Reach 1 / 55; Stranger 7 committed `.wasm` blobs; sharddev samples
  14 / 487 (commons, ink-cel-valley, pastel-plain, mossgate, fixtures).
- Already v2: Nalati's views, group steps and project lanes; Driftwood's
  bridge sway; Nine Dragon's movers view.
- v0 users in engine (`src/shared/engine/script/host.ts`): the script lane
  (`src/server/engine/script/lane.ts` 185 + `composition.ts` 219), brains
  (`src/server/game/plugin/brain.ts` 1,264), the director
  (`src/shared/game/plugin/director.ts` 435), `weaponFamily.ts` 956,
  `mover.ts` 657, client scripts (`src/client/engine/script/client.ts`
  240), item hooks (`src/shared/engine/combat/items.ts`). v0 guests:
  Nalati `qara.as`, Pine and Driftwood `director.as`, Brasscap `gate.as` and
  `sand.as`, the sharddev samples and mover kernels.
- v1 in engine: `decisionModule.ts`, `src/server/engine/script/decision.ts`
  and every return program family (`returnProgram.ts`, 58 importers),
  including ONE-FORMAT's later commands (lockable, heal, pull, root,
  `actorChannel`, brain hooks; engine `ec9f53e5d`, `925e5b6e1`).
- The ports of remaining projection families (H6b's tail) and of the
  ink-cel-valley and pastel-plain client scripts (H9's 10-20 first users)
  are here.
- MMO audit M1 corrections: `weaponFamily.ts` is the page's
  (`src/client/game/plugin/weaponFamily.ts`) and runs numeric channel
  programs, not a v0 guest, so it leaves the list. The chapter director
  runs twice, per seat on the server and as a page copy that sets
  page-local flags (`chapterDirector.ts:97,119`); its port keeps the
  server copy authoritative and the page copy view-only.
- Each port keeps its side: a v0 or v1 sim guest becomes a v2 `sim` or
  `project` module the server runs, never a `view` one, and H23 runs on
  every port.

Releases (grill Q3): ports land on main one by one as code, with no
release per port; the ports and the deletion ship in as few releases as
possible, ideally one at the cutover. Old script state restarts (grill
Q4), through H7's restart path.

Done when: no shipped shard declares ABI 0 or 1, engine has no v0 or v1
host, a dedicated cell boots every pin with no v0 or v1 guest, and the
saves rule from Question 2 has its test. Effort: 2–3 weeks.

### H14 Demo shard and the W12 reading

Work: a demo shard whose combo, mover and view effect are pure AS with zero
shard TS supplies W12's reading: p99 total script time per frame (sim + view
+ marshalling + renderer adapter), brains at 10 Hz and the view lane at
30 Hz, Low Power Mode on, after 5 minutes warm-up, at 20 bindings (the bar)
and 40 (stress), counting reset copies and re-steps. Percentiles come from
per-frame samples: the page is served cross-origin isolated for µs timing,
or each frame is counted against 1 ms. PROTOTYPE-TO-MMO's PTM3 plans the
same reading; one run serves both. The MMO server's own reading is H21's.
Done when: the reading is saved under `support/wasm-host/` with a yes or no
against ≤ 1 ms at 20 bindings. Effort: 1 week.

### H17 Headless sim proof

Work: the MMO server already runs the sim headless in Node from cooked
folders (engine `src/server/host/dedicated/cellWorker.ts` →
`src/server/host/headlessRuntime.ts`), v1 decisions and v2 group steps
included, and the in-page server runs the same code in the browser's
engine. What it does not prove: the same admitted bytes giving
byte-identical sim and projection outputs on V8 and JavaScriptCore for the
same observation trace, and that no client-only input (W13's list) reaches a
sim binding or sim projection. The trace is recorded on the real MMO
server (grill Q7): a dedicated cell run locally from the release bundle,
with two seats, so the trace carries several player rows once H20 lands.
Done when: a trace recorded in a dedicated cell replays with identical
outputs in Node and in headless WebKit, and a check fails the build when a
sim caller passes a client-only value. Effort: 2–3 days.

### H18 Server view guests to the sim lane

Work: two v2 view modules run on the server and write the sim (MMO audit
M2). Engine `src/server/game/boss/slotHeights.ts` runs a shard's creature
view module on a `ViewLane` at 15 Hz; its channels become `body.yOffset`
(L62), which sets the authoritative height (`AnimalSim.ts:466,486`),
feeds weak-point hits (`slotLaw.ts:154`), goes out in snapshots
(`snapshotData.ts:59`) and is saved with the lane's memory
(`slotsNative.ts:157-164`). `src/server/game/boss/headlessArenaPose.ts`
runs the Storm Titan's view module at 15 Hz, and its pose "feeds the
fight's next decisions" (L1-5). W10 and W13 keep the view lane
client-only and unsaved. Jake's word (grill Q5): *"we have to be very
careful about running enough on the server"*, so the fix keeps this work
on the server and changes its lane: each module splits into a `sim` (or
`project`) part the server runs and owns, and a `view` part the page
runs over the replicated result. Grill Q9 confirms the read; Question 3.
Done when: the server admits no `lane: 'view'` module (a check fails
otherwise), slot heights and the Titan pose come from sim or project
modules the server runs, and the page's corpse sink and Titan pose are
unchanged in their tests. Effort: 2 days.

### H20 Many players and their input edges

Work: on the MMO server every v1 and v2 binding sees one synthetic player,
the seat nearest its body, and no input edge ever reaches a guest (MMO
audit M3: `spawnScript.ts:301,823`, `decisions.ts:291-300`,
`ownedSimBatchV2.ts:55`, `groupStepV2.ts:105`,
`observationColumnsV2.ts:51`). The wire already takes up to 64 player
rows and a lag window of up to 6 ticks, so this needs no ABI v3. Fill the
player bank with the seats Question 10 settles, each by its stable seat
identity, nearest first; keep each binding's `player` target the nearest
seat, so today's scripts behave as before. Feed input edges from each
seat's `NetCommand`s: the receipt tick is the server tick the command is
dequeued, and the claimed tick the command's own, refused outside the
window (`inputInboxV2.ts:48`). A seat that leaves drops out of the bank
and its pending edges are discarded, never thrown (H24). Quotas stay per
module and per cell, never per player: the player rows are bounded, so a
crowd cannot raise a module's cost past its fuel. The in-page server
fills one row, as it does today.
Done when: an engine net test with two seats in one cell shows each as
its own player row in a v2 sim binding, each seat's input edge reaches
the guest stamped within the window, a seat that leaves mid-step causes
no throw, and the single-seat outputs of every pin are unchanged. Effort:
3–4 days. Waits on Question 10.

### H21 Server script budget

Work: the phone has W12's bar; the server has none (MMO audit M6). One
worker steps several awake cells on one 60 Hz clock and drops its
backlog after 3 late steps, so one cell's scripts slow every cell on that
worker. Per-level fuel allows 8M a tick (shard-format `scriptLimits.ts:5`),
no per-call wall clock exists, and `awakeMicros` only weighs the worker
table. Three parts: give each owned module its own stagger ordinal per
worker, so 10 Hz work spreads over the six ticks (`ownedSimBatchV2.ts:56`
passes 0 today, and every v1 binding runs on `tick % 6 == 0`); meter
script time per cell into the worker reading (`cellHost.ts:200-221`, beside
`cellMs`) and Prometheus; and set the bar Question 8 picks, pricing the
per-tick fuel ceiling in microseconds on the box's CPU.
Done when: the worker reading and `/metrics` carry script µs per awake
cell, an engine test shows two modules of one divisor on different ticks,
and a reading of every pin with 32 bot seats on a local release bundle is
saved under `support/wasm-host/` with a yes or no against Question 8's
bar. Effort: 3 days. Waits on Question 8.

### H22 Guest outputs reach the page

Work: a v1 decision's `cue` and global `channel` commands are applied
into lists only the bake reads (`decisions.ts:473-475,679`,
`bake/headlessWorker.ts:132`), so from a cell or the in-page server they
never reach the page; `ShardDecisions` refuses `impulse` and `weather`
(`decisions.ts:239`). Spawn-script cues, actor channels, public fields and
flags do replicate (MMO audit M8). List every v1 command and v2 world
action, say for each how it reaches the page, and give the missing ones a
path in the existing view calls, with no new wire field unless
WIRE-STABILITY's owner agrees.
Done when: the table is in shard-format `docs/SCRIPT-ABI.md` (H12), and
an engine net test per output kind shows a page seated on a cell
receiving it. Effort: 2 days.

### H23 Script parity guard

Work: the rope-bridge class for scripts (grill Q5; SERVER-PARITY). Today
SS1 diffs colliders only (`test/side-parity.test.ts`), SS3's
`missingInstallers` runs only in a test (`installers.ts:62-64`), SS7's
side check runs at cook, pin and release but not when a cell loads a
shard, the server admits `view` guests into the sim (H18), and two
page-only pose views are pinned as known
(`test/side-installers.test.ts:23-27`). One engine CI test boots every pin
the way a cell does and fails when:

- a `sim` or `project` script row has no server owner that instantiated
  it;
- a server owner admits a `view` module;
- a view program targets a body or object that has a collider or that a
  player can stand on (Driftwood's bridge sway and Nine Dragon's movers
  stay legal only while they move visuals);
- a `.page` return-program family that computes a gameplay number
  (stealth entry, loadout claims, riding; MMO audit M1) has no `.native`
  twin.

The cell's load path also runs SS7's check, so a shard that slipped past
cook is refused, not run half.
Done when: the test is green on every pin and red on four fixtures, one
per rule, and a dedicated cell refuses a product that fails SS7. Effort:
2 days.

### H24 One bad module stops only itself

Work: W2 designs for outside authors; on the shared server one module
must never stop a cell, a worker or the process (MMO audit M10). Every
script owner catches host-side errors around its guest (capture,
validation, publish) and counts them as that module's failure, three
strikes then disabled, never rethrown into `room.tick`. Today a capture
naming a retired subject is rethrown before entry (`simBatchV2.ts:81,114`),
`ReturnProgram.project()` rethrows into callers with no catch
(`returnProgram.ts:322-364`, `riding/pastureController.ts:56-58`), and any
throw ends the process (Q77). On the server, return programs get one
memory per shard module (W2); the shared pool per page count stays a
page fix for iOS.
Done when: an engine test runs one worker with two cells and a fixture
module in one that traps, writes invalid output, names a retired subject
and spends its whole fuel every tick; the other cell ticks on, the worker
does not fail, and the bad module is disabled after three strikes; and a
test shows two shards' return programs on one server worker hold
separate memories. Effort: 2 days.

### H19 Ship and verify end to end

Done when: on staging, a zone whose scripts are all v2 plays with two
players, one on the phone, its scripts run on the dedicated server and
see both players (H20), and a log-out on desktop and log-in on the phone
resumes that player's script progress, its chapter lanes and flags (W13;
cell-owned script state restarts with the world, C7).

## History

- **2026-10-20:** designed, two council rounds (D1); round files in sp
  `project/archive/2026-10-20-wasm-host-council/`. Parked (W4).
- **2026-10-21 to 10-24:** G570 started H0, H0b, H1 to H6, H9 and H13 for Pine
  and Driftwood's per-frame code; G595 widened it to Nine Dragon and Nalati;
  G604 put H4, H5, the view-target adapter and the dismount, ignite and
  impulse commands first. All of those landed (see the done rows; the
  commands are v2 world actions). G701 pulled in only H6, H8 and H17 for
  HOST-AUDIT HA7.
- **2026-11-02 and 11-04:** G969 and G1009 stopped all work ("Wasm host,
  we're not working on that"). SHARD-PLATFORM archived the same day.
- **2026-11-15:** J366 moved the plan to meta, draft and parked. J365 and
  J367 sent shared mechanics to engine primitives and data rows.
- **2026-11-26:** CLEANROOM-SAGA D38 moved it here.
- **2026-12-05:** rewritten from the audit; then checked against the MMO
  server (MMO-AUDIT-2026-12-05.md): H17, H18 and H19 re-aimed, H7, H8 and
  H13 corrected, H20 to H24 and Questions 8 to 10 added.

Bug fixes that landed before the build and still shape it: stateless return
programs share one `WebAssembly.Memory` per page size, because iOS runs a full
GC for every new Memory (engine `decisionModule.ts:66-79`); AS body operations
(spawn, teleport, collider) for Driftwood's barrels (G566).

## Seams

- **HOST-AUDIT** (this saga, rewritten in parallel): decides which host code
  leaves the engine; its "port to WASM" verdicts cite the rows in "What shard
  WASM can host". This plan owns the ABI.
- **PROTOTYPE-TO-MMO** (this saga, parked): PTM2 re-reads this plan; PTM3 is
  the same reading as H0 and H14.
- **SHARD-COMPAT** (meta, J486): format changes migrate where they can and
  deprecate the rest; H13's deletion follows whichever rule Question 1 picks.
- **The MMO server** (engine `src/server/host/dedicated/`; meta
  MMO-PLAN, SERVER-CELLS, archived): H20, H21 and H24 change what a cell
  runs; any change to the worker table, the clock or Q77's crash rule
  beyond script owners goes to its owner first.
- **SERVER-PARITY** and **NET-LAG** (meta, archived): H23 extends SS1, SS3
  and SS7 to scripts; NL5's deck guard stays the bridge's own proof.
- **WIRE-STABILITY** (meta): H20's input edges and H22's outputs use the
  existing `NetCommand` and view calls; a new wire field stops and asks.
- Code this plan would change: engine `src/shared/engine/script/`,
  `src/server/engine/script/`, `src/client/engine/script/`, the population
  owners, `src/server/game/boss/slotHeights.ts` and `headlessArenaPose.ts`,
  `src/server/game/shardfile/decisions.ts`, the cell's load path in
  `src/server/host/dedicated/`; shard-format `src/format/script*.ts` and
  `docs/SCRIPT-ABI.md`; sharddev `packages/sdk/src/sharddev/bake/` and
  `as/`; each shard's `src/behaviour/*.as`.

## Verification

The tests that go red if this breaks: engine
`src/client/engine/script/view-lane.test.ts`,
`src/shared/engine/script/script-v2-observations.test.ts`,
`src/shared/engine/physics/script-v2-physics-queries.test.ts`; shard-format
`src/format/script-v2-module.test.ts`, `scriptWireV2.test.ts`; sharddev
`packages/sdk/src/sharddev/bake/script-v2-fuel.test.ts`; shard-nalati
`test/nalati-herd-fuel.test.ts`. On the server's side: engine
`test/side-parity.test.ts` and `test/side-installers.test.ts` (H23 widens
them) and the `test/dedicated-*.test.ts` set; H20, H22 and H24 add net and
worker tests that seat real players on a cell.

## Sync

- Meta stub `docs/plans-jake/parked/2026-10-20-opus-wasm-host-PLAN.md`:
  none; it points here.
- This saga's master plan lists this plan by name: none needed.
- `support/wasm-host/STATE.md`: updated with this rewrite and with the
  MMO audit.
- Grill log (meta `project/grill/2026-12-05-wasm-host.md`): its answers
  are noted under Questions 1 to 7; the grill folds them into Decisions.
- `AGENTS.md`: none; no rule changes.

## Questions for Jake

Each is one decision. Rows wait only on the question they name.

1. **Should v0 and v1 retire user by user instead of in one go (W5)?**
   W5 says v2 replaces v1 and v0 "in one go", with one save migration. Since
   then v2 has shipped beside them in Nalati, Driftwood and Nine Dragon
   without a flip, and J486 set the rule "migrate whatever can be migrated;
   deprecate, re-upload, delete at zero users". *Recommended:* keep W5's end
   state (every script on v2, v0 and v1 deleted) but retire each old ABI
   when its last user ports, under J486. *Why:* that is how the code already
   moved, and each port can ship and be checked alone. Blocks H13.
   *Answered 2026-12-05 (grill Q3):* fastest path, fewest releases; ports
   land as code, no release per port (H13).
2. **Should old script state restart instead of migrating?** W5 and H13 plan
   one save migration with decoders kept after deletion. J190 and J318
   allowed wipes ("it's pre-alpha, we have no players"), and the MMO server
   keeps world state unsaved. *Recommended:* no migration decoders for script
   state; a save from an old ABI restarts its scripts from their declared
   start, the way the existing logical checkpoint mode does. *Why:* it
   deletes a code path nobody will need before players arrive. Blocks H13.
   *Answered 2026-12-05 (grill Q4):* restart, no migration (H7, H13).
3. **May a view guest run on the server?** W10 and W13 keep the view lane
   client-only and unsaved; engine's slot heights run Nalati's creature view
   module on the server and save it. *Recommended:* no; move the sim part
   (corpse sink, bob that matters to the sim) to a sim-lane or native owner
   (row H18). *Why:* it keeps W13's rule that nothing client-only feeds the
   sim. Blocks H18. *Answered in part 2026-12-05 (grill Q5):* "we have to
   be very careful about running enough on the server". The MMO audit
   found a second server view guest (the Titan pose); H18 keeps both on
   the server as sim or project modules. The grill confirms the read.
4. **Where do phone numbers come from, now that agents can't boot the
   Simulator?** W3 names the iOS Simulator; since 2026-11-24 no agent boots
   it, and phone runs go through engine's phone queue on the iPhone 13.
   *Recommended:* headless WebKit for every agent run, plus one phone-queue
   run for H0 and H14, with Jake's own iPhone optional. *Why:* it keeps W3's
   "runs and reports by itself" without the Simulator. Blocks H0 and H14.
   *Answered 2026-12-05 (grill Q6):* agents use the iOS Simulator, muted,
   on the mini or the MacBook; W3 stands.
5. **Should H17 prove the live MMO server rather than a separate replay?**
   W13 said the MMO server was a future plan; it is built (J264, J328, J492)
   and runs the sim headless. *Recommended:* record the trace on the
   dedicated server and replay it in headless WebKit. *Why:* it proves the
   path players use, with no second harness. Blocks H17.
   *Answered 2026-12-05 (grill Q7):* yes, the real MMO server (H17).
6. **What is H8's first user?** Its 10-20 user, Nine Dragon's combo table,
   moved into the held-melee primitive (J367). *Recommended:* H8 waits for
   the first shard row that needs a fixed-rate sim the primitives don't
   cover, with no stand-in user. *Why:* your 11-13 word, "it will be done
   whenever it needs to be done". Blocks H8.
   *Answered 2026-12-05 (grill Q8):* build H8 now, proven by the H14 demo
   shard's combo and mover.
7. **Should this plan stay in shard-showcase?** D38 put it here; its code is
   all in engine, shard-format, sharddev and the shard repos, and meta's rule
   is that cross-repo plans live in meta. *Recommended:* it stays here while
   parked, and moves to meta `docs/plans-jake/` when you unpark it. *Why:* D38
   decides phase 3 after phase 2, and a build lane needs it beside the other
   cross-repo plans. Blocks nothing while parked.
   *Answered 2026-12-05 (grill Q2):* it moves to meta `docs/plans-jake/`
   now, with a moved-stub here; the MMO audit lane did not move it.
8. **Does the MMO server get its own script budget, beside the phone's?**
   W12 sets the bar on the phone: ≤ 1 ms per frame for 20 bindings. On the
   server, one worker thread steps several zones (cells) one after another
   in each 1/60 s tick, and today one zone's scripts may spend up to 8M
   fuel a tick, enough to slow every zone on that worker; nothing measures
   or caps script time there. *Recommended:* yes: p99 script time per awake
   zone ≤ 1 ms per 60 Hz tick with 32 players in it, read on a local
   release bundle and then on staging. *Why:* a worker carries about six
   zones, so 1 ms each leaves most of the 16.7 ms tick to physics and the
   net, and the same number as the phone's is one bar to remember.
   Blocks H21.
9. **Should a script hear how long its zone slept?** A zone with nobody in
   it takes no ticks, so its script timers stop; when a player arrives the
   server says how many seconds passed, and native respawns, refills and
   bosses catch up on it, but scripts never hear it (W13 left wall-clock
   catch-up to "the future MMO plan", which is now built).
   *Recommended:* yes, as an event carrying the seconds slept; timers keep
   counting ticks, and each script decides what the gap means. *Why:* it
   matches the native systems, and the guest still reads no clock, so W13's
   "nothing client-only feeds the sim" holds. Blocks H8.
10. **Should a script see every nearby player, or keep dealing with the
    nearest one?** Today, online, every boss, quest and spawn script sees
    one player: the one nearest its creature. The script wire already
    allows up to 64 player rows. *Recommended:* each sim binding sees up to
    8 players, nearest first, within its zone, and still targets the
    nearest by default, so today's scripts play the same. *Why:* group
    fights and co-op quests can then react to everyone in reach, while the
    cost per module stays bounded however many of a zone's 32 players
    crowd in. Blocks H20.
