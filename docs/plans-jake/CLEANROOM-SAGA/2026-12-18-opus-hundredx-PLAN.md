# HundredX: a stress suite, then 10x and 10x again on the CPU

> Written by: Claude

> **State:** ready for review, 2026-12-18. Nothing is built. Jake
> answered D1–D4 the same day (D45): the clean rooms only, a Rust
> kernel, transferable buffers first, and Mossgate as the pilot. It
> waits on his go to build. Ask: A54.

## Why

Jake, 2026-12-18 (A54): *"look at that whole perf thread, write a
plan for 100x faster wildshard using those techniqes"*. The thread
is Scott (@scottstts), 2026-12-18, two posts and their tables, read
through the fxtwitter mirror because x.com refuses fetches:

1. *"asked Neon to make my game physics engine 10x faster which was
   already optimized … it did make it 10x faster, at peak anyway. Now
   I asked it to make it 10x even faster, it's now ditching deps and
   writing wasm in C from scratch."*
2. *"After switching to dedicated web worker and a full wasm kernel,
   another 14x speed up. That's about 100x speed up compared to
   baseline."*

## What the thread did, and what it measured

The techniques, in his order:

- **A fixed stress suite.** Four named destruction scenarios,
  2,760 frames in all, up to 19.4k pieces, run on the production
  bundle. Each scenario reports total, average and p95 ms, plus the
  count of frames over 8 ms and over 16.6 ms. The baseline row comes
  first and never changes.
- **Ask for 10x, then 10x again.** He gave the agent a number to
  hit, not a direction.
- **Ditch dependencies on the hot path.**
- **A hand-written C kernel compiled to WASM SIMD128.** It keeps its
  data in flat arrays inside the module's memory.
- **A dedicated Web Worker** owns the kernel, so the main thread only
  renders.

What his tables show. Both tables compare against the same baseline,
16,718 ms:

| Step                     | Total ms | vs baseline |
| ------------------------ | -------: | ----------: |
| Baseline (main thread)   |   16,718 |          1x |
| Round 1 (prod bundle)    |    2,230 |        7.5x |
| Round 2 (C-WASM, worker) |    1,174 |       14.2x |

So, measured against his own baseline, the result is **14x**, with a
best single scenario of 26.5x at p95. The "about 100x" looks like
7.5 × 14.2, but the 14.2x is already measured against the original
baseline. The worker column also shows only the worker's time, so
some of the gain is work moved off the main thread, not work that got
cheaper. We copy the method and **report both numbers**, so a move to
a worker never counts as a speed-up by itself.

## Where Wildshard's frame time goes (surveyed 2026-12-18)

The engine is at `0cd5f5f7a` (v0.1.157). The rooms are in
`~/projects/game-demos/`.

- **On the phone, the engine is GPU-bound already.**
  - iPhone 13, Driftwood: about 3 ms of update and 4 ms of render
    submit (p50) inside a 34 ms frame p95
    (`engine/budgets/fps-calibration.json`, `phoneNormal`).
  - Nine Dragon on a hot phone: gpu~ 30.7–35.7 ms against a 33 ms
    budget (ENGINE-BENCHMARKS, meta `6cdd5d3f3`).
  - Brasscap: *"a 4x CPU throttle … did not move either number"*
    (`brasscap-clean-room/docs/look/budget.md:288-292`).
  - **The thread's techniques are CPU techniques.** They do not move a
    GPU-bound frame. The GPU side belongs to PS5-feel (PF4, PF5) and
    FrankenThreeD.
- **Physics is already WASM SIMD.** The engine runs
  `@dimforge/rapier3d-simd` 0.21, and every room runs
  `rapier3d-compat` 0.21. The CPU wins left are in our own JS around
  it.
- **In the rooms, that JS has clear CPU hot spots:**
  - O(n²) mob separation: Mossgate `game/combat/world.ts:2502`,
    Brasscap `game/mobs/mobs.ts:735-764`.
  - Object literals allocated per mob every frame: Brasscap
    `mobs.ts:789-797`, Nine Dragon `enemy.ts:550`, Mossgate minimap
    dots `foes.ts:474`.
  - A full particle buffer re-uploaded every frame: Brasscap
    `game/vfx.ts:163-196`.
  - The whole world built synchronously on the main thread: Mossgate
    takes 1,385 ms (`game/world.ts:76-134`).
- **In the engine, the CPU costs are a few big jobs, not the frame:**
  - Save and restore on Driftwood: serialize 469 ms and restore
    310 ms for 7.4 M chars (EB17).
  - The 1.15 s `menu` long task at boot (`bench.budget.json`).
  - Meshopt decode on the main thread
    (`src/client/game/models/geometry.ts:681`).
  - The per-animal posing and hitbox loop
    (`src/client/engine/entities/RowBodies.ts:198-221`).
  - Server tick median 5.47 ms on Driftwood (EB15).
- **None of the rooms uses a worker for the sim, OffscreenCanvas,
  SharedArrayBuffer, or any WASM besides Rapier.** In the engine,
  COOP/COEP is sent only on `preview`
  (`src/scripts/app-build/isolation.mjs:12-13`).
- **No room has ever been measured on a phone**
  (`remaster-audit/progress.md:222`). Several rooms have an adaptive
  resolution governor, which would hide CPU wins in fps numbers.

**What "100x" means in this plan:** the stress suite's **main-thread
ms per frame**, at stress sizes far above normal play (as his
19.4k-piece scenario was). **Total CPU ms across all threads** sits
beside it; its target is ≥ 20x. Normal-play fps on a phone will not
go 100x, because the GPU sets it.

## Context a fresh executor needs

Read in this order:

1. This plan.
2. `support/zone-review/cleanroom-mossgate*/` P6 rows: the room's
   frame numbers, 16.4–47 ms.
3. `mossgate-clean-room/src/game/combat/world.ts` (the sim, at
   `:709-743` and `:2502`) and `src/game/game.ts:202-240` (the frame).
4. `docs/graphics/HOW-TO-GRAPHICS-BIBLE.md`: only for what not to
   break.

MacBook limits apply (memory): one headless browser per lane,
suites one at a time.

## Rows

Each row is one lane: one agent, under an hour. The pilot room is
**Mossgate** (`mossgate-clean-room`, `354d83a7`). It has had no
commits for 10 days, its combat sim is plain data on flat objects,
and its P6 frames are the worst of the rooms (43–47 ms under load).

### Phase 0: measure (the thread's foundation)

- **HX1: the harness.** Add `src/scripts/stress/` in this repo. It
  builds a room (`vite build`), serves it with `vite preview`, opens
  one headless Chromium, and loads
  `?stress=<S>&seed=1&frames=720`. It reads `window.__stressResult`
  and writes `<room>/<sha>-<S>.json` plus a Markdown table under
  `support/hundredx/`.
  - **Per frame, it reports:**
    - main-thread ms (rAF start to the end of the render call);
    - worker ms, when the room has a worker;
    - GPU ms, where `EXT_disjoint_timer_query_webgl2` exists;
    - heap growth.
  - **Per run, it reports** total, average, p95 and max, frames over
    8 ms and over 16.6 ms, the CPU throttle (1x or 4x), the browser
    version and the room's sha.
  - *Done when:* `node:test` covers the stats and the table writer
    from a fixture result. A fixture page in `src/test/` runs end to
    end and prints a table.
- **HX2: Mossgate's hooks and baseline.** In stress mode the room
  steps at a fixed dt of 1/60, seeds its RNG, turns the resolution
  governor off, and flies a fixed camera path. It shows the result
  table on screen, so a phone can show it too. The scenarios:

  | Id | Scenario | What it loads                          |
  | -- | -------- | -------------------------------------- |
  | S1 | Horde    | 2,000 awake mobs aggro on the player   |
  | S2 | Storm    | 5,000 projectiles, the particle cap    |
  | S3 | Siege    | 300 foes in view: sync, minimap, HUD   |
  | S4 | Build    | world build at boot; longest task      |

  S2's projectile cap needs a look: S2 must stress the room's own
  projectile and particle code, not a cap.

  The lane also records a trace: mob and projectile state every 60
  steps for seed 1. That trace is the parity golden for every later
  row.
  - *Done when:* baselines at 1x and 4x throttle on the MacBook are
    committed under `support/hundredx/mossgate/`, and two runs agree
    within 5 % on total.

### Phase 1: the first 10x, still in JS

- **HX3: Horde in JS.**
  - A uniform spatial hash replaces the O(n²) `separate`.
  - Mob state moves into structure-of-arrays `Float32Array`s.
  - The sim's per-frame path allocates nothing (no literals, no
    closures, no `filter`); the harness's heap growth shows ~0.
  - *Done when:* S1 total and p95 are each ≥ 10x HX2 at 4x throttle,
    and a seed-1 run matches HX2's trace within 1 cm and the same
    deaths.
- **HX4: Storm in JS.**
  - Projectiles go into a structure-of-arrays pool.
  - Particles either upload only the changed range, or move their
    motion into the vertex shader (position as a function of birth
    time).
  - *Done when:* S2 is ≥ 10x HX2 and matches the trace.
- **HX5: Siege in JS.**
  - Foe view sync writes into preallocated arrays.
  - Minimap dots draw from one typed array.
  - The HUD writes to the DOM only when a value changes.
  - *Done when:* S3 is ≥ 5x HX2. The DOM and render submit set a
    floor here, and the row says what that floor is in ms.

### Phase 2: the WASM SIMD kernel (step 2a)

- **HX6: toolchain and skeleton.** The kernel is Rust (D2):
  - a `no_std` crate (`kernel/`) built for `wasm32-unknown-unknown`
    with `-C target-feature=+simd128`, `opt-level=3`, `lto`,
    `panic=abort`;
  - SIMD through `core::arch::wasm32` (`f32x4_*`);
  - no `wasm-bindgen` and no allocator. The exports are plain
    `extern "C"` functions over a fixed region of linear memory, so JS
    sees only `Float32Array` views;
  - `wasm-opt -O3` when it is installed;
  - the `.wasm` is committed beside its source, and a check rebuilds
    it and compares, so Vite and CI never need rustup.
  - *Done when:* `kernel/src/lib.rs` with `step(n, dt)` over arrays in
    linear memory builds to under 20 kB, and a Node test loads it and
    steps it.
- **HX7: the Horde kernel.** HX3's sim moves into the kernel:
  - steering, grid separation and integration, four mobs per SIMD
    lane;
  - JS keeps only `Float32Array` views over the module's memory;
  - the kernel writes instance matrices straight into the render
    buffer, so there is one upload and no copy.
  - *Done when:* S1 is ≥ 50x HX2 and matches the trace.
- **HX8: the Storm kernel.** Projectiles and particle motion move into
  the same module.
  - *Done when:* S2 is ≥ 50x HX2 and matches the trace.

### Phase 3: a dedicated worker (step 2b)

- **HX9: the sim worker.** Rapier, the kernel and AI run in one module
  worker.
  - Each frame, the main thread posts input and gets back a snapshot:
    two transferable buffers used in turn, or a SharedArrayBuffer ring
    when `crossOriginIsolated` (D3).
  - The render interpolates between the last two snapshots.
  - *Done when:*
    - S1–S3 main-thread ms are ≥ 100x HX2;
    - total CPU ms across all threads is ≥ 20x HX2;
    - added input-to-pixel latency is at most 1 frame. The harness
      measures it by injecting a key and counting frames to the first
      move.
- **HX10: the boot worker.** Mossgate's world build moves to a worker
  and returns its geometry as transferables. The noise and bake parts
  are baked offline into `.bin` files where they never change at
  runtime, as Brasscap's `tools/bake/` does.
  - *Done when:* S4's longest main-thread task is ≤ 50 ms, and the
    world is ready ≤ 140 ms after its files arrive (10x HX2).

### Phase 4: prove it, ratchet, roll out

- **HX11: the phone proof (needs Jake).** Jake opens Mossgate's
  `?stress=all` page, before and after, on his iPhone 17 Pro and sends
  screenshots of the on-screen table.
  - *Done when:* `support/hundredx/mossgate/phone.md` holds both
    tables. These are the first phone numbers any room has had.
- **HX12: "10x again".** A fresh lane gets the latest tables and one
  line: *"make S1–S4 10x faster again"*. Up to two research subagents
  may read the literature: wasm threads, relaxed SIMD, GPU compute for
  the horde. One reply in the thread suggests a research "lab"; it
  says itself that this is *"prob slop"*, so the lab only reads and
  never ships.
  - *Done when:* the round's tables are committed. A round that gains
    less than 1.5x ends the ratchet for that scenario, and the row
    says so.
- **HX13–HX20: roll out, one room per row.** Each row has two lanes,
  hooks plus baseline (the shape of HX2) and then the kernel and
  worker port, in parallel clean-room lanes (memory). Hot spots
  already known:

  | Row  | Room         | Known hot spot                       |
  | ---- | ------------ | ------------------------------------ |
  | HX13 | Brasscap     | O(n²) mobs, vfx re-upload, terrain   |
  | HX14 | Cratefall    | 583 ms max frame (zone-review P6)    |
  | HX15 | Signal Dunes | 7.7 MB bundle, 5.6 s to play         |
  | HX16 | Pine Hollow  | caves already on workers; extend it  |
  | HX17 | Driftwood    | measure first                        |
  | HX18 | Nine Dragon  | capsule per enemy, crowd rays        |
  | HX19 | Sky Reach    | 22–30 fps (r2)                       |
  | HX20 | Nalati       | 21–23 fps galloping (r2)             |

  Nine Dragon and Sky Reach go after their round-2 builds land
  (BORROW-R2 briefs, 2026-12-17). Nalati goes after `t1dv`'s
  `plan/nalati-r4`.

### Engine (held on D1)

The saga's gate: Jake, 2026-11-29: *"we cant continue the format
stuff until the cleanrooms are done"*. These rows wait for D1.

- **HX21: the engine stress suite.** `src/scripts/frame-floor.mjs`
  gains counts of frames over 8 ms and over 16.6 ms, and four
  scenarios:
  - 500 creatures in view (`RowBodies` posing and hitbox sync);
  - 1,500 item bodies;
  - 256 server bots (`bench/tick.mjs`);
  - Driftwood save and restore.

  This brings back the `client.frame` bench that ENGINE-BENCHMARKS
  dropped.
  - *Done when:* the baselines are committed in `engine/budgets/`.
- **HX22: binary saves.** A flat, structure-of-arrays snapshot
  replaces the 7.4 M-char text.
  - *Done when:* Driftwood serializes in ≤ 5 ms and restores in
    ≤ 3 ms (about 100x EB17), and a save round-trips byte-equal. It
    touches the save format, so it goes through the format gate.
- **HX23: the client sim worker.** The main-thread Rapier world
  (motor, items, creature hitboxes) and `RowBodies` posing move into a
  worker, on `workerLoopback.ts`'s transfer pattern. SharedArrayBuffer
  waits for PF3's COOP/COEP.
  - *Done when:* the 500-creature scenario's main-thread ms are
    ≥ 20x HX21.
- **HX24: the server tick kernel.** The hottest system in
  `bench/tick.mjs` moves into a WASM SIMD kernel in the Node cell
  worker.
  - *Done when:* the p95 tick with 256 bots is at or below today's
    p95 with 32 bots.

## Seams

- **This repo** (main only, D29): this plan, `src/scripts/stress/`,
  its tests, and `support/hundredx/`.
- **The rooms:** each room's sim, its stress hooks, its kernel and its
  `vite.config` worker and WASM entries.
- **FrankenThreeD FT7** edits each room's build step. Both plans
  commit their build changes separately, and whichever lands second
  rebases onto the other. FT2 (read-only) does not collide.
- **PS5-feel** owns the GPU and the engine's frame look: PF3 COOP/COEP
  (HX23 waits on it) and PF5's top-five costs (HX21 feeds it).
- **Zone-review rounds** rewrite rooms. A room's HX row goes only
  between its rounds, and its parity trace is re-recorded after any
  round that changes combat.

## Verification

- Every speed claim is a committed harness JSON at a named room sha:
  production bundle, fixed seed, fixed dt, 720 frames, governor off.
  Each one is shown beside the HX2 baseline.
- **Parity:** every later row replays seed 1 against HX2's trace in
  Node (`node:test`, with the WASM loaded in Node), so a "fast but
  wrong" kernel goes red.
- **Allocation:** a heap growth of more than 0 per frame in the
  harness fails HX3 and every row after it.
- **Phone:** HX11 is the only phone number. Until it exists, every
  claim says "MacBook, 4x throttle".

## Sync

- `docs/prd.md`: none. R-5 (the phone tier) already covers it.
- `docs/dev.md`: the stress command, when HX1 lands.
- `docs/decisions.md`: D1–D4 as Jake answers them.
- `AGENTS.md`: none. There is no new rule for every agent.
- The saga master: one line in its State pointing here, when this plan
  is approved.

## Decisions (answered 2026-12-18, D45)

- **D1, scope:** the clean rooms. Jake: *"its just a plan but it
  show aim for the clean rooms yes"*. HX21–HX24 stay held.
- **D2, kernel language:** Rust, `no_std`, with `core::arch::wasm32`.
  Jake picked it over C and AssemblyScript.
- **D3, cross-origin isolation:** transferable buffers first, with a
  SharedArrayBuffer ring only where the host already sends COOP/COEP.
- **D4, pilot room:** Mossgate.
