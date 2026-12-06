# HOST-AUDIT: a generic shard format, one-zone hosts deleted

> Moved from meta `docs/plans/parked/2026-10-22-opus-host-audit-PLAN.md`
> at `386423cbea` into the cleanroom saga (D38, 2026-11-26). Rebuilt in
> place on 2026-12-05 (A42); the 10-22 text is in git history.

> Written by: Claude

> **State:** draft, for Jake's review, 2026-12-05. Ask: A42. Nothing
> is built from it until Jake says go, and the saga's gate may hold it
> (pick 1). Review page:
> [Host Audit review](https://claude.ai/artifact/J9jngGnEqpjfNi7kHWo69M)
> (source `support/host-audit/review/index.html`).

## Why

Jake, 2026-12-05 (A42): *"I think the raw intent of host audit was
'the shardfile format is damaged / half assed / lazy as shit from
shard platform saga'. We ended up with this shardfile format with rows
/ features / hosts / custom sections that are trash / silly. The whole
idea of shardfile / shard platform saga was to have a generic format
to make cool zones in the wildshard mega MMO. What ended happening is
that we added lots of silly / very specific / non-generic features to
the shardformat / shard hosts in the engine to implement literally one
zone instead."*

*"shard platform next, shardfile next, burn damage list, host audit,
they are all overlapping this concept i think"*, and *"I want a list
of hosts / shardformat sections that are silly and need to be deleted
or rewritten as generic features ... And then i want to fix the
shardformat and all the stupid tech debt that came as part of the
shard platform's burn to zero plan"*.

And on the WASM host: *"The work on the WASM HOST v2 is core, to be
able to decide the fix plan, as some stuff has to be ported to
assemblyscript / WASM etc."*

The 10-22 version of this plan turned the same complaint (Jake,
2026-10-22: *"Stuff that clearly does not belong in the engine or the
game needs to go into the shard files as data or WASM. Various hosts
need to either be deleted or made generic."*) into process: a ruler,
a register, scorers and approvals. The process got built; the hosts
did not move. This version keeps one count and spends every other row
on the format itself.

## What the audit found

The list is
[support/host-audit/SILLY-LIST.md](support/host-audit/SILLY-LIST.md):
71 rows, worst first, each with file:line evidence, measured users and
a verdict. In short, at engine `79ff949f3` and shard-format `3dc3cfd`:

- **The generic format already exists, and the newer zones prove it.**
  Brasscap, Glowfen, Mirror Salt, Stranger, Open Plots and the
  Showcase use 42 sections, all of them rows any zone could write.
  Brasscap ships rows only. **35 more sections exist only for the six
  zones the shard platform burned to zero** (Driftwood, Pine Hollow,
  Nalati, Nine Dragon, Sky Reach, Signal Dunes).
- **One user each:** 14 of 78 sections, 28 of 59 `client/plan` kinds,
  15 of 46 server hosts and 68 of 94 named-file families. Nalati
  alone owns 13 riding, boss and arena names; Pine Hollow its forest,
  sky and loadout; Driftwood its island library, baked tiles and quest
  kinds.
- **"Zero" was reached by naming, not by making things generic.**
  Custom sections hit zero on 2026-11-04 because the leftover files
  were registered under their own names (G1004's one-user batch; the
  format lists 119 of them in `registeredJson.ts`). ONE-FORMAT's host
  table (J420) gave families one name each but kept every member: the
  `weather` family is four implementations, `riding` nine, `elites`
  six (`src/format/primitive-table.ts`). FORMAT-PRUNE closed its last
  two counters "at the cap" (J516 (2): 15 hosts, 23 page features), not
  at zero, and the counter skips every `world.*` kind (J367 (7)).
- **The engine reads zone names.** It derives server hosts from Pine's
  file names (`nativeAssembly.ts:175-176`, *"Pine's names"*), falls
  back to a forest-weather day clock (`:120-148`), and copies three
  zones' install order (`:212-217`). The HUD tests for Pine's crossbow
  ammo by label (`HUD.ts:418`). Pine's first procedural level still
  sits in the engine layer (cabin sites, a pond, trails, and a
  `forest` field on the engine's `World` type, `bootstrap.ts:41`), and
  so do Nalati's named elites and the bow. Parsed with comments left
  out, engine code names a zone 1,350 times in 165 files.

## What already landed since 10-22

Checked against each repo's log (SHAs; "sp" = singleplayer):

| Done                                   | Where and SHA                  |
|----------------------------------------|--------------------------------|
| HA0 ruler fix (kinds as roots, shell   | engine `05e177b00`–`8a6d29e38`,|
| narrowed, format charged), report-only | 2026-11-13 (HOST-RULER HR1–HR7)|
| HA1 inventory, taken once              | engine `4e30881ea`             |
| HA5 one register, old lists retired    | engine `f80d457e3`, `33d5e4e9d`|
| HA7 custom sections to zero (by        | sp `a39e494196`, 2026-11-04    |
| registration, G1004)                   |                                |
| Shard runtime TypeScript to zero       | sp `b592b94008`, `019fa6d0c7`, |
| (NEXT N1, N2's runtime half)           | `5abfc53bb9`, `1d4f2e2fe3`     |
| Engine `nalatiArms`, engine            | sp `1d4f2e2fe3`, `153d6b5689`  |
| `waterSurface` deleted                 |                                |
| Driftwood's island host retired        | engine `325d7fb29` (OF22c3)    |
| Species programs, hull books gone      | engine `b75b5f57d`             |
| Hosts grouped into 17 families (J420)  | meta `aacc6e303`, `32ecd373f`  |
| Glowfen as second user of two kinds    | engine `c461df935` (FP49)      |

Not done: HA2 scoring (one register row has a score), HA3, every
HA4 move back to a shard, HA6, NEXT N4 and N5. The hybrid host was
renamed (`runtimePage.ts`, engine `185559a44`), not deleted;
`game/plugin/` grew from 13,407 to 17,628 lines. The register's
verdicts never changed after 11-13 and its 133 pending rows "charge
back" on 2026-12-11, which moves nothing. So the old rows HA0 to HA8
and the custom-sections mini plan (Z0–Z15) are closed by this
rewrite; their files in `support/host-audit/` are history (pick 4).

## The rule

One rule decides every verdict, J365 (5): *"A one-shard host a second
shard would want becomes an engine primitive; one shard's quirk
becomes that shard's WASM."* With two additions from the record:

- **Never add** a section, a host or a script operation named after a
  mechanic or a zone (PROTOTYPE-TO-MMO §9.2 (4); SHARDFILE-NEXT's "no
  shard nouns ... That includes tag ids"). An idea widens a primitive.
- **Never shard WASM:** contact and hits, movers, physics, saves and
  authority (WASM-HOST R1-06, R1-09, W2, W13). Those stay engine
  primitives.

Verdicts in the list: **DEL** delete; **GEN** rewrite as one of the
generic features G1–G13 below; **WASM** move the logic into the
shard's own AssemblyScript on a named WASM-HOST row; **DATA** move it
back into the shard as data; **REN** generic code that is misnamed or
in the wrong layer; **KEEP**.

## The generic features

The target, named for what each thing is. Each absorbs a set of
silly rows; the clean rooms (`~/projects/game-demos/*-clean-room`)
are the evidence that zones need it.

| G   | Feature (home)                       | Absorbs (SILLY-LIST)     |
|-----|--------------------------------------|--------------------------|
| G1  | Scene pages (`world/scenes`, tiles)  | S3 S12-14 S34-37 S39 S66 |
| G2  | One sky, one day clock (`world/days`)| S11, S9's forest clock   |
| G3  | One weather (`world/weather`)        | S10 S41 S64              |
| G4  | One water (`world/water`)            | S40 S35's field          |
| G5  | One look style (`look/look`)         | S17 S18                  |
| G6  | One model library                    | S14 S15 S16 S31's cards  |
| G7  | Item templates (`combat/items`)      | S6 S28-32 S65 S68        |
| G8  | Creatures and spawns (J367)          | S8 S9 S26 S27 S63        |
| G9  | Mount, a movement mode (J367 (4))    | S1 S63                   |
| G10 | Boss, arena, tells (J420 (1))        | S2 S5 S7 S42 S43 S67     |
| G11 | Quest table plus shard logic         | S21-25 S44               |
| G12 | Tags on placed things                | spots, sites, shelters   |
| G13 | Views in shard WASM (H9, shipped)    | S19 S20 S38              |

G12 is SHARDFILE-NEXT's row E (singleplayer
`docs/plans/SHARDFILE-NEXT.md:178-193`): an optional `tags` list on
collider, target, spawn and placed-piece rows, a declared tag table,
a lint that engine code never compares a tag name. It replaces the
named spot, site and shelter files.

## What shard WASM can host (from WASM-HOST)

From the rewritten [WASM-HOST](2026-10-20-opus-wasm-host-PLAN.md)
(shard-showcase `ce557b04`, "What shard WASM can host"):

| Logic                               | Runs on today        | WASM row |
|-------------------------------------|----------------------|----------|
| Per-frame views                     | v2 view lane         | H9, done |
| 10 Hz event, boss and quest logic   | v1 decisions         | H13 open |
| Hooks on engine-owned creatures     | v1 rows on brains    | J367 (3) |
| Herds, packs, group AI, queries     | v2 group steps       | H4–H6    |
| Stateless projections, spawn rules  | v1 return, v2 project| H6b, H6  |
| Fixed 10 or 30 Hz sim, saved state  | not yet              | H8, H7   |
| Same scripts proven headless        | not yet              | H17      |

So every WASM verdict in the list can be built **now**: on the view
lane (H9) or on v1 decisions, which H13 later ports to v2 with the
rest of v1. None needs H8. A shard rule that needs a fixed-rate sim
the primitives don't give would wait on H8; none in the list does
today. Senses (stealth, S33) have no WASM-HOST row; the plan deletes
stealth instead.

## Rows

### How a row runs

Each G row changes the format, so it lands in this order, one lane
per step, each lane under an hour and 300 turns (Jake, 2026-11-11):

1. **F** shard-format: the generic schema, plus its migration from
   the old names (J486: *"migrate whatever can be migrated"*; the
   change's author writes the migration in the same release). Old
   names deprecated, not yet deleted.
2. **E** engine: the one generic reader; the old readers go behind
   the migration. Engine pins the new format.
3. **S** sharddev: the writers emit the new rows (often none: most
   writers are already generic).
4. **Z** each user shard: rebuild on the new SDK, republish on
   staging, its proof tape and a walk pass. One lane per shard.
5. **D** delete: the old schema, the old reader, its kind or
   section name, once no kept upload names it (J486's delete gate).

A row's done-when is the D step: the old names are gone and the
counter in HA1 dropped by the row's count.

### Phase A: now, no format change for users

| Row | Work | Done when | Repo | Lanes | Needs | State |
|---|---|---|---|---|---|---|
| HA1 | One honest count | see HA1 below | F | 1 | — | open |
| HA2 | Delete the dead names | see HA2 below | F, E | 2 | HA1 | open |
| HA3 | Zone names out of the engine | see HA3 below | E | 2 | — | open |
| HA4 | Process sediment out | see HA4 below | E | 1 | — | open |
| HA5 | Engine renames and moves | see HA5 below | E | 2 | — | open |

- **HA1 One honest count.** In shard-format
  `src/tools/one-way-products.ts`, drop the J367 (7) exclusions
  (`:26-27`) and add three counters beside the two that exist:
  single-shard sections, single-shard named-file families, and format
  exports or file patterns with a zone noun (the word list is the
  shard slugs and display names; `lint/engine-words.json` in engine
  has the seed). Ceilings at today's measure. **Done when** format CI
  prints all five, ONE-WAY.md lists them with their removal rows
  (HA6–HA17), and a planted one-user kind turns CI red.
- **HA2 Delete the dead names** (SILLY-LIST S49–S51, S53, S54): the
  five kinds and four families and the section with no user, the four
  retired population stubs, `primitive-table.ts`'s labels for what is
  gone. **Done when** `RUNTIME-CONTRACT.md` regenerates without them,
  engine has no installer for them, and format's release gate finds
  no kept upload naming them.
- **HA3 Zone names out of the engine** (S9, S65, S66, S69–S71), two
  lanes: (a) server: `nativeAssembly.ts` reads declared spawn rows,
  not Pine's file names; the forest-weather clock and the legacy
  shelter path go; `HOST_ORDER` becomes an order by what each host
  reads; `AnimalManager.ts` (no importer) goes. (b) client and
  shared: the HUD reads an ammo kind from the item row; the cabin,
  pond and trail constants and the `World.forest` field go; the
  `nineDragon` grid mode, the Far Reach case at `clientPlan.ts:289`,
  `WILDLIFE_FILES` and the static island-book import go; zone strings
  and sounds come from the shard's `ui/strings` and `audio/audio`;
  Nalati's legacy save keys go (J190). **Done when** the parsed
  zone-noun count in engine code (SILLY-LIST S71's method) drops by
  every hit these rows name, and Pine, Nalati and Driftwood replay
  their proof tapes unchanged.
- **HA4 Process sediment out** (S55, S56): delete
  `lint/host-register.json`, `src/scripts/host-ruler*`, their tests
  and push-path edges, `lint/shard-platform.json`,
  `lint/shard-coupling.json` and the dead custom-section census
  (`check-custom-sections-zero.mjs:28-41`, which scans a `src/shards/`
  engine no longer has). HOST-BAR keeps the bar and the J365 rule, not
  a list. **Done when** engine's check and push pass without them and
  `docs/HOST-BAR.md` points at SILLY-LIST and the HA1 counters.
- **HA5 Engine renames and moves** (S57–S61): `world/forest/` to
  trees, `steppeWind` to wind, hoverboard to `game/`, the ten zone
  mockups back to their shard repos, `game/plugin/` files into the
  folders they belong in and `ShardPlugin` deleted (NEXT N5). No
  behaviour change. **Done when** no engine path names a zone, no
  folder is called `plugin`, and the engine's tests pass.

### Phase B: generic rewrites, data only

Each row is F, E, S, Z per user shard, D (see "How a row runs").

| Row | Work | Done when | Users to migrate | Lanes | Needs | State |
|---|---|---|---|---|---|---|
| HA6 | G2 one sky, one day clock | rule below the table | Pine, DW, Far, Dunes, Nal | 8 | HA1 | open |
| HA7 | G5 one look style | rule below the table | Nal, DW, Far, Dunes | 7 | HA1 | open |
| HA8 | G12 tags on placed things | rule below the table | none (new, additive) | 3 | HA1 | open |
| HA9 | G3 one weather | rule below the table | Pine, Nal, Dunes, Glow | 7 | HA6, HA8 | open |
| HA10 | G4 one water | rule below the table | DW, Nal, MS | 6 | HA1 | open |
| HA11 | G6 one model library | rule below the table | DW, Nal, Pine, Nine | 8 | HA1 | open |
| HA12 | G1 scene pages: Pine | rule below the table | Pine | 6 | HA8 | open |
| HA13 | G1 scene pages: Nal, DW | rule below the table | Nal, DW | 8 | HA8 | open |
| HA14 | G7 item templates, bow out of the engine layer (S68) | rule below the table | Pine, Nal, Nine, DW | 10 | HA1 | open |
| HA15 | G8 creatures and spawns | rule below the table | Pine, Nal, DW | 8 | HA8 | open |

Done-when for each: its SILLY-LIST rows are gone (old schema, reader,
kind or section deleted), the HA1 counters dropped by their count,
and every user shard plays its proof tape and a staging walk on the
new rows. Sizes are lanes *(estimate)*.

### Phase C: rewrites that move logic into shard WASM

| Row | Work | Done when | Users | Shard WASM (row) | Lanes | State |
|---|---|---|---|---|---|---|
| HA16 | G13 views to the view lane (S19, S20, S38) | the view hosts are gone; Pine and DW views run on H9 | Pine, DW | view lane (H9, done) | 4 | open |
| HA17 | G9 mount primitive (S1) | see HA17 below | Nal | herd, hunt, elite rules (H4–H6) | 10 | open |
| HA18 | G10 boss, arena, tells (S2, S5, S7, S42, S43, S67) | see HA18 below | Nal, Pine, DW | fight scripts (v1 now; H13 to v2) | 11 | open |
| HA19 | G11 quest table (S21–S25, S44, S46) | see HA19 below | Pine, DW, Nal | quest logic (v1 now; H13 to v2) | 12 | open |
| HA20 | Stealth deleted (S33) | stealth's kinds and readers are gone; Nalati plays on staging | Nal | none (pick 3) | 2 | open |
| HA21 | Small one-offs (S45, S47, S48, S52) | their SILLY-LIST rows are gone | Nal, Pine | — | 3 | open |

- **HA17 Mount.** One mount primitive a species row switches on
  (J367 (4): riding, with taming joined), motion native (movers are
  never shard WASM, R1-09). Nalati's hunt, herd groups, trample and
  elite rules become Nalati AssemblyScript on the shipped group steps
  (H4–H6). **Done when** the nine `riding.*` hosts, `server/riding`,
  `riding.session` and `taming.entry` are gone, and Nalati rides,
  tames and hunts on staging from rows plus its own WASM.
- **HA18 Boss, arena, tells.** J420 (1)'s three parts, plus one
  elites primitive; the Storm Titan's fight, the timed encounters and
  the wind elite's rules become Nalati's v1 decision scripts. **Done
  when** `boss.arena`, `boss.open-arena`, `boss.ground`,
  `arena-room.entry`, `timed.encounters`, `elite.*` and `windElite`
  are gone, the elite code under `engine/ai/` lives in `game/` as the
  one elites primitive, and each boss fights on staging.
- **HA19 Quests.** Steps, givers and rewards in `quests/quests` (all
  ten built shards ship it); each zone's quest logic in its own v1
  decisions; spots as tags (HA8). Split per shard at briefing (Pine,
  DW, Nal). **Done when** the 13 quest kinds and hosts and the
  `quests/*` named files in SILLY-LIST are gone, and each zone's main
  chain completes on staging.

### Phase D: close

| Row | Work | Done when | Repo | Lanes | State |
|---|---|---|---|---|---|
| HA22 | Delete `registeredJson`'s fixed names | see HA22 below | F | 1 | open |
| HA23 | Docs: one GUIDE page per primitive | see HA23 below | F | 3 | open |
| HA24 | Ship and verify end to end | see HA24 below | all | 2 | open |

- **HA22** (S4): every named file now matches a generic pattern.
  **Done when** `registeredJson.ts` lists no exact file name and no
  pattern carries a zone noun.
- **HA23** (NEXT N6, J365 (4)): RUNTIME-CONTRACT gains a users
  column; each primitive has one GUIDE page with its rows, an SDK
  example, a JSON example and a live user; HOST-BAR states the rule
  above. **Done when** format.wildshard.io shows them.
- **HA24.** **Done when** the HA1 counters read 0 for one-user
  sections, kinds, hosts and families (or each remaining one is a
  KEEP row in SILLY-LIST Jake approved), every live zone runs on
  staging on a phone with two players, and a fresh shard made with
  `wildshard new` uses G1–G12 with no new section.

### Order and size

HA1 → HA2–HA5 (in parallel) → HA6, HA7, HA8, HA10, HA11, HA14 →
HA9, HA12, HA13, HA15 (after HA8) → HA16 → HA17–HA19 → HA20,
HA21
→ HA22 → HA23 → HA24. About 130 lanes *(estimate)*; Phase A is 8.

What waits on WASM-HOST: nothing blocks. HA17–HA19 write new v1
scripts, which WASM-HOST H13 ports to v2 with every other v1 user
(its Question 1 recommends retiring v1 user by user). If Jake wants
new logic written on v2 only, HA17–HA19 wait on H8 and H13 (pick 2).

## Context a fresh executor needs

1. [SILLY-LIST.md](support/host-audit/SILLY-LIST.md): the rows this
   plan's rows name.
2. shard-format `docs/RUNTIME-CONTRACT.md` (every section, kind, host
   and named file), `docs/ONE-WAY.md` (the counters),
   `docs/SHARDFILE.md`.
3. engine `docs/HOST-BAR.md`; `src/client/game/shardfile/clientPlan.ts`
   (the page dispatch), `src/server/game/shardfile/nativeAssembly.ts`
   and `nativeAssemblyHosts.ts` (the server hosts).
4. [WASM-HOST](2026-10-20-opus-wasm-host-PLAN.md), "What shard WASM
   can host", and shard-format `docs/SCRIPT-ABI.md`.
5. [PROTOTYPE-TO-MMO](2026-11-22-fable-prototype-to-mmo-PLAN.md) and
   its `support/prototype-to-mmo/STRATEGY.md` §4–§5, §9.2.
6. meta `project/archive/ONE-FORMAT-PLAN.md` (J364–J367, J420) and
   `project/archive/2026-11-21-opus-format-prune-PLAN.md` (FP48,
   FP49).

## What this takes from the other plans

- **SHARD-PLATFORM-NEXT** (singleplayer `docs/plans/`): N4's
  host-quality pass is SILLY-LIST plus Phase B and C; N5 (delete
  `game/plugin/`) is HA5; N6 (permanent docs) is HA23; N2's
  unfinished half (the hybrid host, now `runtimePage.ts`) is HA5. Left
  out: N1 (done 10-18), N3 performance, N7 hardening, N8 bakers, the
  S stretch rows.
- **SHARDFILE-NEXT:** row E, tags on placed things, is HA8 and the
  no-shard-nouns rule is the rule above. Left out: persistence,
  versioning, typed requests, streaming classes, analytics, live dev,
  sync, the server-only cut (MMO features, not format debt).
- **BURN-DAMAGE-LIST:** its 100-odd items are singleplayer CI, push
  gates, Vite and readings; that repo is frozen and engine was
  rebuilt from a template on 11-04, so none bites engine or the format
  today. The one item about the format, D59's decision cap raised for
  Pine (G817), is S48 in HA21. Left out: the rest. Its root cause,
  G769's *"Go fast as fuck. And then deal with the damage later"*, is
  this plan's reason.
- **HOST-AUDIT (10-22):** kept HA4's moves and HA7's goal; dropped
  the scoring seats, the per-host approvals (G595) and the register,
  which HOST-RULER built and which changed nothing.
- **PROTOTYPE-TO-MMO:** the primitive names and the "never add" rule.
  Its open question 1 (a shared AssemblyScript library instead of
  engine primitives for boss, riding, patrol, grapple) is not decided
  here; this plan follows J365 (5) as it stands.

## Seams

- **The saga gate.** The master plan: *"we cant continue the format
  stuff until the cleanrooms are done"* (Jake, 2026-11-29). Phase 1
  (eight rooms to their boss) closed 2026-12-03; the zone review's
  second runs are still going (ZR11 open). Pick 1.
- **D38:** *"How clean-room mechanics get into Wildshard (a host per
  mechanic, or primitives) is decided after phase 2."* This plan
  assumes primitives (J365, J367, J420 already say so for the six
  live zones); it does not decide how clean-room mechanics come in.
- **WASM-HOST** (this saga): owns H8, H13, H17. This plan writes v1
  scripts and names H-rows; it builds nothing in the script host.
- **Repos.** Every row lands in engine, shard-format, sharddev or a
  shard repo, on its own `main` with its own gates; this file is the
  only one here. Meta's rule says cross-repo plans live in meta; D38
  put this one here (pick 4).
- **Other agents.** The WASM-HOST rewrite landed at `ce557b04`; its
  audit is `support/wasm-host/AUDIT-2026-12-05.md`. The fast-media and
  zone-review lanes touch the clean-room repos, not these.

## Verification

- Each row's Z step: the shard's own `wildshard check` proof tape and
  a staging walk on the new rows; Phase C rows also a phone run of
  the mechanic (ride, boss, quest chain).
- HA1's counters in shard-format CI are the running total; a row is
  done only when they drop by its count.
- HA24 is the end-to-end check.

## Sync

- `docs/prd.md`: none; the PRD covers the Showcase.
- `docs/decisions.md`: a D-number when Jake answers pick 1 or 2.
- The saga master's phase 3 list: already links this plan; its line
  "HOST-AUDIT: one-shard hosts" stays true.
- shard-format `docs/ONE-WAY.md`, engine `docs/HOST-BAR.md`: in HA1,
  HA4, HA23.
- `AGENTS.md`: none.

## Picks for Jake

1. **Does this run now, or after the clean rooms?** The gate says
   format work waits for every clean room; phase 1 is done, the
   review runs continue. *Recommended:* Phase A now (HA1–HA5 change
   nothing a zone or clean room depends on), Phases B–D on your word.
2. **New zone logic on v1 now, or wait for v2?** *Recommended:* v1
   now; H13 ports it with everything else (WASM-HOST Question 1).
3. **Stealth: delete, or keep for Nalati?** No clean room built it
   and no WASM row carries senses. *Recommended:* delete (HA20).
4. **The old support files** (`custom-sections-mini-plan.md`, 4,930
   lines; the zero spike; `shard-platform-rows.md`): *Recommended:*
   archive them to `project/archive/`; they describe work that closed
   or this rewrite replaces.
5. **Two-user shard-platform systems** (quest page composition,
   forest weather): *Recommended:* fold them into G11 and G3 like the
   one-user rows; a second user from the same burn is not a second
   zone design.
