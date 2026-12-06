# Plan: WASM-HOST — a fast, batched Wasm host for shard AssemblyScript

> Moved from meta `docs/plans/parked/2026-10-20-opus-wasm-host-PLAN.md` at `386423cbea` into the cleanroom saga (D38, 2026-11-26).

> Written by: Claude

> **State:** parked, 2026-12-05. Rewritten in place from the 2026-12-05
> audit ([AUDIT-2026-12-05.md](support/wasm-host/AUDIT-2026-12-05.md)) against
> engine `79ff949f3`, shard-format `907666a` and sharddev `93853f5d`; waiting
> on Jake to review it and answer the Questions below. Parked since
> 2026-11-04 (G1009: "Wasm host, we're not working on that"); J366 brought it
> to meta as draft and parked, and CLEANROOM-SAGA D38 moved it here. Much of
> the core (H0b, H1 to H6b, H9) was built in October under G570 and G604 and
> ships today; nothing more is built and no lane works a row until Jake says.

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
  Driftwood's bridge sway, Nine Dragon's movers.
- **Event AI, boss and quest logic** at about 10 Hz: v1 decision scripts.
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

**Added by this plan's open rows:**

- **A fixed 10 or 30 Hz sim step** owned by the shard, with its own saved
  state: row **H8** (W9), saves row **H7**.
- **One ABI everywhere** (v0 and v1 ports, then deletion): row **H13**
  (W5, Question 1).
- **The same scripts proven headless** byte for byte: row **H17** (W13).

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
  saved script lane is "137 KB of mostly nothing"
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
  the sim/view tags are v1 `side` and v2 `lane` (SERVER-PARITY, shard-format `87b0ee1`).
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
  bindings inside a module spread further only past a declared count.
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
  *As built:* `observationsV2.ts`, `observationColumnsV2.ts`, `inputInboxV2.ts`, `queriesV2.ts`.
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
- **Nothing client-only feeds the sim** (W13, R2-12): wall clock, frame `dt`/alpha, display rate, tier, Low Power Mode,
  Debug/Developer rows, camera, view columns, page residency or streaming radius as an activation trigger, and
  `Math.random` never reach a sim binding or sim projection; activation comes from world state. Timers count sim ticks
  and pause while offline; wall-clock catch-up belongs to the future MMO plan (R2-13).
- **One memory per shard module per lane**, fixed size so typed views never detach; never shared with Rapier or
  engine Wasm. The host reads only offsets it owns and clamps every count. *As built:* `fixedMemory.ts`.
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
| H17 | Headless sim proof | V8 = JSC (brief) | open |
| H18 | View guest off the sim | No view on server | waiting on Jake |
| H15 | Threads (W11) | Revisit after H14 | parked |
| H16 | Deterministic physics | For lockstep only | parked |
| D1 | Council, two rounds | Fixes folded in | done 2a279dd6f6 |
| H19 | Ship and verify end to end | Staging (brief) | open |

Order on Jake's word: Questions → H0 → H2b, H12 → H7 → H8 → H13 (ports, then
deletion) → H17 → H18 → H14 → H19. H10 and H11 only on profile evidence.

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
Done when: one save schema for v2 sim state round-trips through both homes
in an engine test, holds no guest memory bytes, and a seat's script part of
a player doc is measured before and after. Effort: 2–3 days.

### H8 Sim step lane at 10 or 30 Hz

Work: a shard-owned `ws_step` at 10 Hz, or 30 Hz with a written reason (W9),
opt-in per row, only while active, with its state in H7's columns instead of
a v1 owner. The 10-20 first user, Nine Dragon's Jian input windows and combo
table on the G475 held-melee host, now belongs to the held-melee primitive
(J367), so H8 has no named user (Question 6). Movers stay native via motion
segments; only v0 mover kernels (sharddev `moverPrograms.ts`) port or go.
Done when: one shipped shard row runs on the sim lane at 10 Hz on the client
and the dedicated server, an engine test proves the same outputs on both,
and no v1 `DecisionHost` owns its state. Effort: 3–5 days.

### H12 Docs as built

Work: shard-format `docs/SCRIPT-ABI.md` covers v0, v1 and v2 as built (it is
still titled "Script ABI v1 — as built", links singleplayer paths, and
documents the Developer selector deleted in sp `2cfb0ffc52`, L529-536);
engine `docs/HOST-BAR.md:20` drops "at most 10 Hz" for AS per W9; the
superseded picks G454 (7), G457 (5)–(8) and G484 (7) are recorded. The
10-20 row's ENGINE.md part is dropped: that file no longer exists.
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

Done when: no shipped shard declares ABI 0 or 1, engine has no v0 or v1
host, and the saves rule from Question 2 has its test. Effort: 2–3 weeks.

### H14 Demo shard and the W12 reading

Work: a demo shard whose combo, mover and view effect are pure AS with zero
shard TS supplies W12's reading: p99 total script time per frame (sim + view
+ marshalling + renderer adapter), brains at 10 Hz and the view lane at
30 Hz, Low Power Mode on, after 5 minutes warm-up, at 20 bindings (the bar)
and 40 (stress), counting reset copies and re-steps. Percentiles come from
per-frame samples: the page is served cross-origin isolated for µs timing,
or each frame is counted against 1 ms. PROTOTYPE-TO-MMO's PTM3 plans the
same reading; one run serves both.
Done when: the reading is saved under `support/wasm-host/` with a yes or no
against ≤ 1 ms at 20 bindings. Effort: 1 week.

### H17 Headless sim proof

Work: the MMO server already runs the sim headless in Node from cooked
folders (engine `src/server/host/dedicated/cellWorker.ts` →
`src/server/host/headlessRuntime.ts`), v1 decisions and v2 group steps
included. What it does not prove: the same admitted bytes giving
byte-identical sim and projection outputs on V8 and JavaScriptCore for the
same observation trace, and that no client-only input (W13's list) reaches a
sim binding or sim projection. Where the trace comes from is Question 5.
Done when: a recorded trace replays with identical outputs in Node and in
headless WebKit, and a check fails the build when a sim caller passes a
client-only value. Effort: 2–3 days.

### H18 View guest off the sim

Work: engine `src/server/game/boss/slotHeights.ts` runs a shard's creature
view module on a `ViewLane` on the server at 15 Hz to drive slot bob and a
corpse's sink, and saves its memory and lane state (L13, L74). W10 and W13
keep the view lane client-only and unsaved. Question 3 holds the pick.
Done when (the recommended answer): the sink and bob that change sim state
come from a sim-lane or native owner, the server runs no view module, and
the client's view of a corpse is unchanged in its test. Effort: 1 day.

### H19 Ship and verify end to end

Done when: on staging, a zone whose scripts are all v2 plays with two
players, one on the phone, its scripts run on the dedicated server, and a
log-out on desktop and log-in on the phone resumes the script state (W13).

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
- **2026-12-05:** rewritten from the audit.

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
- Code this plan would change: engine `src/shared/engine/script/`,
  `src/server/engine/script/`, `src/client/engine/script/`, the population
  owners; shard-format `src/format/script*.ts` and `docs/SCRIPT-ABI.md`;
  sharddev `packages/sdk/src/sharddev/bake/` and `as/`; each shard's
  `src/behaviour/*.as`.

## Verification

The tests that go red if this breaks: engine
`src/client/engine/script/view-lane.test.ts`,
`src/shared/engine/script/script-v2-observations.test.ts`,
`src/shared/engine/physics/script-v2-physics-queries.test.ts`; shard-format
`src/format/script-v2-module.test.ts`, `scriptWireV2.test.ts`; sharddev
`packages/sdk/src/sharddev/bake/script-v2-fuel.test.ts`; shard-nalati
`test/nalati-herd-fuel.test.ts`.

## Sync

- Meta stub `docs/plans-jake/parked/2026-10-20-opus-wasm-host-PLAN.md`:
  none; it points here.
- This saga's master plan lists this plan by name: none needed.
- `support/wasm-host/STATE.md`: updated with this rewrite.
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
2. **Should old script state restart instead of migrating?** W5 and H13 plan
   one save migration with decoders kept after deletion. J190 and J318
   allowed wipes ("it's pre-alpha, we have no players"), and the MMO server
   keeps world state unsaved. *Recommended:* no migration decoders for script
   state; a save from an old ABI restarts its scripts from their declared
   start, the way the existing logical checkpoint mode does. *Why:* it
   deletes a code path nobody will need before players arrive. Blocks H13.
3. **May a view guest run on the server?** W10 and W13 keep the view lane
   client-only and unsaved; engine's slot heights run Nalati's creature view
   module on the server and save it. *Recommended:* no; move the sim part
   (corpse sink, bob that matters to the sim) to a sim-lane or native owner
   (row H18). *Why:* it keeps W13's rule that nothing client-only feeds the
   sim. Blocks H18.
4. **Where do phone numbers come from, now that agents can't boot the
   Simulator?** W3 names the iOS Simulator; since 2026-11-24 no agent boots
   it, and phone runs go through engine's phone queue on the iPhone 13.
   *Recommended:* headless WebKit for every agent run, plus one phone-queue
   run for H0 and H14, with Jake's own iPhone optional. *Why:* it keeps W3's
   "runs and reports by itself" without the Simulator. Blocks H0 and H14.
5. **Should H17 prove the live MMO server rather than a separate replay?**
   W13 said the MMO server was a future plan; it is built (J264, J328, J492)
   and runs the sim headless. *Recommended:* record the trace on the
   dedicated server and replay it in headless WebKit. *Why:* it proves the
   path players use, with no second harness. Blocks H17.
6. **What is H8's first user?** Its 10-20 user, Nine Dragon's combo table,
   moved into the held-melee primitive (J367). *Recommended:* H8 waits for
   the first shard row that needs a fixed-rate sim the primitives don't
   cover, with no stand-in user. *Why:* your 11-13 word, "it will be done
   whenever it needs to be done". Blocks H8.
7. **Should this plan stay in shard-showcase?** D38 put it here; its code is
   all in engine, shard-format, sharddev and the shard repos, and meta's rule
   is that cross-repo plans live in meta. *Recommended:* it stays here while
   parked, and moves to meta `docs/plans-jake/` when you unpark it. *Why:* D38
   decides phase 3 after phase 2, and a build lane needs it beside the other
   cross-repo plans. Blocks nothing while parked.
