# The silly list: one-zone hosts, kinds, sections and files

> Written by: Claude (A42, host-audit rebuild)

> **State:** draft, for Jake's review, 2026-12-05. Measured read-only;
> nothing was built or changed in any repo. The plan that fixes this
> list is [HOST-AUDIT](../../2026-10-22-opus-host-audit-PLAN.md).

Jake, 2026-12-05 (A42): *"I want a list of hosts / shardformat
sections that are silly and need to be deleted or rewritten as
generic features"*.

## How this was measured

- **Heads.** engine `79ff949f3` (= origin), shard-format `3dc3cfd`
  (origin `907666a` adds only a kit sync), sharddev `1767a54d`, meta
  `8f7bacb25`; shards at origin: pine-hollow `d4afd6b`, driftwood
  `bfbc4f2`, nalati `96c19fc`, nine-dragon `c7284bc`, sky-reach
  `527f324`, dunes `da62514`, glowfen `018fe8e`, mirror-salt
  `6cefcab`, open-plots `9099b5c`, stranger `d08e1e3`, brasscap
  origin `ca5cb21`.
- **Real users** come from each shard's built shard file
  (`out/<slug>/shard.json`, its sections, its `client/plan` rows and
  its `server/*` `hosts` rows), the same reading as shard-format's
  one-way counter (`src/tools/one-way-products.ts:58-75`). The builds
  are 2 to 16 days old (Stranger 11-19, Open Plots 11-23, Driftwood,
  Dunes, Nine, Far Reach 11-25, Mirror Salt 11-27, Pine 11-28, Nalati
  and Showcase 12-03), so every one-user name was re-checked by grep
  in the shard sources at the heads above. Glowfen and Brasscap have
  no build; their sources were read instead. My count of
  single-shard server hosts (15) matches the counter's ceiling
  (`src/tools/one-way-baseline.json`).
- **Lines** are non-test `.ts` lines in engine `src/` and
  shard-format `src/format/` for the modules named in each row,
  counted at the heads above. Where a row says *(estimate)*, the
  modules only it reaches were judged by hand.
- **Short names:** Pine (Pine Hollow), DW (Driftwood Isle), Nal
  (Nalati), Nine (Nine Dragon Stack), Far (Sky Reach, slug
  `far-reach`), Dunes (Signal Dunes, slug `sunscar-dunes`), Glow
  (Glowfen), MS (Mirror Salt). F = shard-format, E = engine.

## Totals

The six older shards (DW, Pine, Nal, Nine, Far, Dunes) were built
during the shard platform's burn to zero. The newer ones (Brasscap,
Glowfen, Mirror Salt, Stranger, Open Plots, Showcase) were built
after it, from rows.

| What                               | Registered | 0 users | 1 user |
|------------------------------------|-----------:|--------:|-------:|
| Sections (`sections.ts:50-151`)    |         78 |       1 |     14 |
| `client/plan` kinds                |         59 |       5 |     28 |
| Server hosts (RUNTIME-CONTRACT §3) |         46 |  *(n/m)* |    15 |
| Named-file families (§4)           |         94 |       4 |     68 |
| Format modules with zone nouns     |   43 + 25 |       — |      — |

- **35 of the 78 sections are used only by the six older shards.** The
  newer shards use 42 sections, every one of them rows any zone could
  write (terrain, props, creatures, items, quests, look, days,
  weather, water, ui). That is the generic core, and it already
  works: Brasscap ships rows only, with no `client/plan` at all
  (`shard-brasscap/src/rows/`).
- **The named files were not removed, they were registered.** HA7's
  "custom sections to zero" ended with every private file admitted
  under its own exact name: `registeredJson.ts` (530 lines) lists 119
  fixed file names such as `actors/sheep.json`, `poses/monkey.json`,
  `combat/titan-fight.json` and `quests/mill-door.json` (`:73`,
  `:74`, `:95`, `:182`). 68 of the 94 families have one shard.
- **The one-way counter hides a third of the problem.** It skips
  every `world.*` and `view.*` kind and `page.life`
  (`one-way-products.ts:26-27`, J367 (7)), so `world.forest-page`,
  `world.meadow`, `world.dressing`, `world.baked`, `world.bind-sets`,
  `world.ambient-life`, `world.movers` and `page.life` never count. It
  does not count sections or named files at all. Its two counters
  closed "at the cap" as no-growth guards (J516 (2): FP48 at 15 hosts,
  FP49 at 23 page features), not at zero.
- **ONE-FORMAT grouped, it did not merge.** Its approved host table
  (J420; `src/format/primitive-table.ts`) gives each family one name,
  but the members stay separate implementations: `weather` is four
  (`weather.program`, `weather.native`, `weather.forest`,
  `weather.fields`), `sky` three day clocks, `riding` nine, `elites`
  six, `held.ranged` seven.
- *(n/m)*: server hosts are mostly derived by the engine from a
  shard's sections and files (`nativeAssembly.ts:176-200`), so a
  zero-user server host can't be read from the built files. The 15
  one-user hosts are the ones a shard names in a `server/*` section.

By verdict, the 71 rows below (lines are F + E for the modules each
row names; rows overlap a little, so the sum is *(estimate)*):

| Verdict                                     | Rows | Lines   |
|---------------------------------------------|-----:|--------:|
| GEN: rewrite as a generic feature           |   40 | ~30,400 |
| DEL: delete                                 |   16 |  ~4,000 |
| REN: generic, but misnamed or in the wrong  |    6 | ~20,100 |
| layer (17,600 of it is `game/plugin/`)      |      |         |
| WASM: logic to the shard's own WASM         |    4 |  ~1,350 |
| DATA: back into the shard as data           |    4 |    ~150 |
| KEEP: generic, one user today               |    1 |     280 |

Eight GEN rows also move a zone's logic into its own WASM (S1, S2,
S5, S7, S21, S22, S23, S67); the WASM row is named in each.

By repo: 52 rows change shard-format and 47 change engine (most rows
change both). sharddev: none of its own (its writers are generic; see
"Checked and generic"), though each GEN row's SDK writer step may
touch it. Every GEN, WASM and DATA row ends with its user shards
rebuilt and republished (J486: the change's author writes the
migration). By zone, from the Users column: Nalati 26 rows, Pine
Hollow 23, Driftwood 14, Nine Dragon 4, Sky Reach 1 *(a row with two
zones counts for both)*.

Shard nouns in engine code (parsed, comments excluded): 1,350 hits
in 165 files, plus 1,673 in generated boot tables. In shard-format,
zone names appear only in comments; zone nouns appear in 43 module
or schema names and 25 more modules' fields.

## The generic features

Each silly row below points at one of these. The names follow
PROTOTYPE-TO-MMO's primitives (`support/prototype-to-mmo/STRATEGY.md`
§5) and J367; the "Rooms" column is how many of the nine clean rooms
built the mechanic without the format (a read of
`~/projects/game-demos/*-clean-room/src` file names and identifiers,
one sample line checked per hit, *(estimate)*).

| G   | Generic feature                   | Absorbs              | Rooms |
|-----|-----------------------------------|----------------------|------:|
| G1  | Scene pages (`world/scenes`)      | forest/meadow pages  |     9 |
| G2  | One sky and one day clock         | 3 clocks, 4 skies    |     5 |
| G3  | One weather                       | 4 weather hosts      |     9 |
| G4  | One water (swim, boat)            | 2 hosts, 3 files     |     3 |
| G5  | One look style (`look/look`)      | toon, painted, etc.  |     9 |
| G6  | One model library                 | 9 books and kits     |     — |
| G7  | Item templates (`combat/items`)   | held/*, weapons/*    |     9 |
| G8  | Creatures and spawns (J367)       | named actor files    |     9 |
| G9  | Mount (movement mode, J367 (4))   | riding.* 9, taming   |     6 |
| G10 | Boss, arena, tells (J420 (1))     | arena, Titan, elites |     9 |
| G11 | Quest table plus shard logic      | 13 kinds, 25 files   |     9 |
| G12 | Tags on placed things             | spot and site files  |     — |
| G13 | Views in shard WASM (H9, done)    | per-frame one-offs   |     — |

- **G9:** six rooms ride (Brasscap `game/horse-logic.ts`, Mossgate
  a boar, Nalati `actors/steed.ts`, Pine Hollow `world/beasts.ts`,
  Showcase, Signal Dunes `mounts/camel.ts`); three tame (Mossgate,
  Nalati, Signal Dunes). **Stealth:** none built it; Nalati's room
  has a crouch hit only (`game/ai/types.ts`). **G1:** caves or
  interiors in eight rooms. **G2:** five rooms run a day-night clock.
- **G12** is SHARDFILE-NEXT's row E (singleplayer
  `docs/plans/SHARDFILE-NEXT.md:178-193`): *"placed things carry
  declared tags that hosts and scripts can find, instead of a new
  section per mechanic"*. Tags exist today only on strikes
  (`src/format/rows.ts:41`), not on props, targets or spawns.
- **WASM rows** name the WASM-HOST row that carries them, from the
  rewritten plan (shard-showcase `ce557b04`, its "What shard WASM can
  host"): per-frame views run on the shipped view lane (**H9**,
  done); 10 Hz event, boss and quest logic runs on v1 decisions today
  and moves to v2 in **H13**; group AI on **H4–H6** (done); a fixed
  10 or 30 Hz sim step with saved state is **H8 + H7** (open). Contact,
  movers, physics, saves and authority are never shard WASM (R1-06,
  R1-09, W2, W13): those stay engine primitives.

## The list, worst first

Rank: no second user first, then most lines, then zone nouns in the
code. "Users" is measured as above.

| #   | Offender                        | Rp | Lines | Users   | Verdict     |
|-----|---------------------------------|----|------:|---------|-------------|
| S1  | Riding family, 13 names         | FE | 4,450 | Nal     | GEN G9+WASM |
| S2  | Arena room, open arena, Titan   | FE | 3,300 | Nal     | GEN G10     |
| S3  | Pine forest page family         | FE | 2,320 | Pine    | GEN G1      |
| S4  | `registeredJson` fixed names    | F  |   830 | 9       | DEL         |
| S5  | Timed encounters                | FE | 1,115 | Nal     | GEN G10     |
| S6  | Weapon documents (Nal)          | F  | 1,315 | Nal     | GEN G7      |
| S7  | Elite construct, `windElite`    | FE |   500 | Nal     | GEN G10     |
| S8  | Pine population files           | FE |   900 | Pine    | GEN G8      |
| S9  | `nativeAssembly` zone defaults  | E  |   ~90 | Pine+3  | GEN G8, DEL |
| S10 | Forest weather family           | FE | 1,200 | Pine,Nal| GEN G3      |
| S11 | Keyed sky, day clocks           | FE |   850 | Pine    | GEN G2      |
| S12 | Nalati scene dressing           | FE |   710 | Nal     | GEN G1      |
| S13 | Baked tiles, island plan        | FE |   800 | DW      | GEN G1      |
| S14 | Buildings, cover, kit cards     | F  |   830 | DW      | GEN G1, G6  |
| S15 | Island library, displays        | FE |   610 | DW      | GEN G6      |
| S16 | Specimen and cover books        | F  |   640 | Nal,Pine| GEN G6      |
| S17 | Painterly look family           | FE |   820 | Nal     | GEN G5      |
| S18 | Toon look, post graph           | F  |   840 | DW,Nal  | GEN G5      |
| S19 | Page life (Pine)                | FE |   590 | Pine    | WASM H9, G8 |
| S20 | Quest views (Pine)              | E  |   170 | Pine    | WASM H9     |
| S21 | Pine quest documents            | F  |   860 | Pine    | GEN G11     |
| S22 | Chapter view, chapter director  | FE |   620 | Nal,DW  | GEN G11     |
| S23 | DW quest kinds and hosts        | FE |   390 | DW      | GEN G11     |
| S24 | Nalati quest files              | F  |  ~300 | Nal     | GEN G11     |
| S25 | Quest page composition          | F  |  ~500 | DW,Pine | GEN G11     |
| S26 | Nalati population files         | F  |  ~500 | Nal     | GEN G8      |
| S27 | DW population files             | F  |  ~720 | DW      | GEN G8      |
| S28 | Pine held equipment, loadout    | F  |   300 | Pine    | GEN G7      |
| S29 | Held ranged page                | FE |   260 | Pine    | GEN G7      |
| S30 | Cosmetic finishes               | E  |   220 | Nal     | GEN G7      |
| S31 | Jian document, held cards       | F  |  ~150 | Nine    | GEN G7      |
| S32 | `held/melee` section            | F  |   ~30 | DW      | GEN G7      |
| S33 | Stealth                         | FE |   340 | Nal     | DEL         |
| S34 | Rope deck stage, `ropeDecks`    | FE |   450 | DW      | GEN G1      |
| S35 | Meadow page, grass field        | FE |   240 | Nal     | GEN G1      |
| S36 | `world/physics` (Pine)          | F  |   290 | Pine    | DEL         |
| S37 | Cave interior, crag cave        | FE |  ~390 | Pine    | GEN G1      |
| S38 | Ambient life                    | FE |  ~120 | DW      | WASM H9     |
| S39 | Bind sets, movers page kinds    | FE |  *n/m*| DW      | GEN G1      |
| S40 | Water world, water field        | FE |   260 | Nal     | GEN G4      |
| S41 | Shelter, trample, steppe wind   | FE |   870 | Pine,Nal| GEN G3, REN |
| S42 | Boss ground (Pine)              | E  | *n/m* | Pine    | GEN G10     |
| S43 | Wake boss, roaming combat       | F  |  ~380 | DW,Pine | GEN G10     |
| S44 | Finds, bag.finds                | FE |   125 | Nal     | GEN G11     |
| S45 | Adventure persistence kind      | F  |   *n/m* | Nal   | DEL         |
| S46 | Practice course rows            | F  |   466 | Nal,Nine| WASM H13    |
| S47 | Portal ride                     | FE |   280 | Nine    | KEEP        |
| S48 | Pine decision cap of nine       | F  |     2 | Pine    | DEL         |
| S49 | 5 kinds with no user            | FE | *n/m* | none    | DEL         |
| S50 | 4 families, 1 section, no user  | F  |  *n/m*| none    | DEL         |
| S51 | Retired population host stubs   | E  |     3 | none    | DEL         |
| S52 | `debug.expose` in the shard file| FE |  *n/m*| 5       | DEL         |
| S53 | `primitive-table` labels        | F  |   239 | —       | DEL         |
| S54 | One-way counter exclusions      | F  |     2 | —       | DEL         |
| S55 | Host register and ruler         | E  | *n/m* | —       | DEL         |
| S56 | Singleplayer-era lint lists     | E  | *n/m* | —       | DEL         |
| S57 | Engine `world/forest/` trees    | E  | 1,015 | Pine,Nal| REN         |
| S58 | `steppeWind` in the engine      | E  |   193 | all     | REN         |
| S59 | Hoverboard in the engine layer  | E  |   120 | kit     | REN         |
| S60 | Zone mockups in the engine      | E  |  10 jpg | —     | DATA        |
| S61 | `game/plugin/` folder, 17.6k    | E  |17,600 | all     | REN         |
| S62 | Format fields with zone nouns   | F  | *n/m* | —       | REN         |
| S63 | Nalati boot, taming poses files | F  |  *n/m*| Nal     | DATA        |
| S64 | Pine physics inputs, ranged obs | F  |   ~60 | Pine    | DATA        |
| S65 | HUD ammo labels (Pine)          | E  |     1 | Pine    | GEN G7      |
| S66 | Pine's old level in the engine  | E  | 1,500 | Pine    | DEL, G1     |
| S67 | Nalati elites in the engine     | E  | 1,500 | Nal     | GEN G10     |
| S68 | Bow and crossbow in the engine  | E  | 1,220 | Pine,Nal| REN G7      |
| S69 | `AnimalManager.ts` (test only)  | E  |   755 | none    | DEL         |
| S70 | Zone special cases in engine    | E  |   ~40 | Nine,Far| DEL         |
| S71 | Zone strings, sounds, save keys | E  |   ~90 | DW,Nal  | DATA        |

## Each row

### S1 Riding family (Nalati)

- **What:** eight server hosts `riding.roster`, `.trample`,
  `.environment`, `.groups`, `.elites`, `.hunt`, `.mounted`,
  `.elites-ready` (engine
  `src/server/game/shardfile/nativeAssemblyHosts.ts:210-223,298`)
  plus `riding.taming` (`:294`); section `server/riding`; page kinds
  `riding.session` (`clientPlan.ts:231`) and `taming.entry` (`:163`);
  files `riding/session.json`, `riding/mounted-figure.json`,
  `sim/taming-poses.json`. Engine `src/*/game/riding/` 3,838 lines,
  `server/game/riding/nativeTaming.ts` 348; format `riding.ts` 377
  (`:87` `horseUpgraded`), `nativeRiding.ts` 103,
  `mountedSpecimenRows.ts` 64. Lines that go when the family goes:
  3,900 in engine (21 files) *(estimate, import graph)*; the core
  reaches it at `clientWorker.ts:54` and five server hosts through
  `mountedPlayerOf`.
- **Why silly:** one shard's whole game (kokpar hunt, herd groups,
  grass trample, wind elites) split into nine hosts named for it.
- **Verdict:** GEN G9, one mount primitive any zone switches on with a
  species row (J367 (4): "one riding primitive (taming joins it)"); the
  mount's motion stays native (R1-09, movers never shard WASM). Nalati's
  hunt, herd groups and elite rules move to Nalati's own WASM on the
  shipped group steps (**H4–H6**, done). Trample goes to S41.

### S2 Arena room, open arena, Storm Titan (Nalati)

- **What:** server hosts `boss.arena`, `boss.open-arena`; page kind
  `arena-room.entry` (`clientPlan.ts:168`); files
  `combat/room-entry.json`, `combat/titan-fight.json`,
  `combat/titan-geometry.json`; engine `client/game/boss/arenaRoom.ts`
  716, `arenaRoomView.ts` 537, `shared/game/boss/openArenaFight.ts`
  647, `arenaRoomRows.ts` 403 and seven more `arenaRoom*`/`openArena*`
  files; format `arenaRoomDocument.ts` (`:86` `const king`),
  `arenaScriptRows.ts` (`:41` `whirl`, `spear`, `wantsRider`). 2,778
  engine lines in 15 files go with it *(estimate)*; the core holds it
  through `shardfile/worldAssembly.ts:5-6`.
- **Why silly:** two bosses of one zone, each with its own room format.
- **Verdict:** GEN G10, J420 (1): `boss` + `boss.arena` (a room or open
  ground) + tells on any ability. The Titan's fight script goes to
  Nalati's WASM: v1 decisions today, v2 in **H13**; if it needs a
  fixed rate, **H8**. Contact and hits stay native (R1-06).

### S3 Pine forest page family

- **What:** page kind `world.forest-page` (`clientPlan.ts:108`, and the
  file checks at `:481-483`); files `world/forest-page.json`,
  `world/floor.json`, `world/building-sites.json`; engine
  `shardfile/clientForestPage.ts`, `forestPage.ts`,
  `looks/forestGround*.ts`, `forestRoofMask.ts`, `audio/forestPage.ts`;
  format `forestPage.ts` 285 (`:30` `lanterns`, `:92` `roofs`).
- **Why silly:** the kind is named after one zone's biome, and its
  schema has that zone's lanterns and roofs.
- **Verdict:** GEN G1: Pine's ground, roofs and lanterns become scene
  pages and placement pages, which five shards already ship
  (`world/scenes`, `world/placement-pages/*`). With `weather.forest`
  and `page.life` (S10, S19) the family is 1,932 engine lines that go
  when it goes; with Pine's quest views (S20–S21) 5,498
  *(estimate, import graph)*.

### S4 `registeredJson.ts` and `platformFileFamilies.ts`

- **What:** format `registeredJson.ts` 530 lines, `:70-193`, 119 fixed
  file names; `platformFileFamilies.ts` 300 repeats them as patterns
  (`:98` monkey, `:132` sheep, `:145` titan, `:224` mill-door).
- **Why silly:** the "custom sections to zero" exit. Zero came on
  2026-11-04 (singleplayer `a39e494196`) mostly because Jake approved
  the one-user batch under G1004 (67 files): each private file got
  admitted under its own name instead of a generic family. A guard
  holds the families at 94 (`file-families-guard.test.ts:10`).
- **Verdict:** DEL once S1–S71 move each file into a section or a
  generic family. The lock that stays: a named file must match a
  pattern with no zone noun in it.

### S5 Timed encounters (Nalati)

- **What:** page kind `timed.encounters` (`clientPlan.ts:242`, fields
  `figures{rider,captain,storm}` at format `clientPlan.ts:97`); file
  `combat/timed-encounters.json`; engine `boss/timedEncounters.ts` 85;
  format `encounterRows.ts` 1,030 (`:61` `ArenaWhirlsSchema`, `:102`
  `ArenaFireSchema`).
- **Why silly:** one zone's storm and rider events as a format type.
- **Verdict:** GEN G10, an encounter row of `combat/encounters` (ten
  shards ship it); the timing rules go to Nalati's WASM (v1 now,
  **H13**).

### S6 Nalati weapon documents

- **What:** files `weapons/bow-page.json`, `rifle-page.json`,
  `sabre.json`, `spear.json`, `held/slots.json`; format
  `weaponProfiles.ts` 1,279 (`:301` `HeldBowFileSchema`),
  `heldWeaponDocuments.ts` 36.
- **Why silly:** a schema per weapon file of one zone.
- **Verdict:** GEN G7: one item template per weapon in `combat/items`
  (ten shards ship it), on the held melee and ranged primitives
  (J367 (4)).

### S7 Elite construct and `windElite`

- **What:** page kinds `elite.construct` (`clientPlan.ts:237`),
  `elite.entry` (`:173`); server installer `windElite`
  (`installedSides.ts:8`; format `feature-sides.ts:52`); engine
  `server/game/boss/windEliteNative.ts` 146; format
  `eliteEntryRows.ts` 351 (`:15` `windX`), plus `ledges`, `weather`
  and `night` fields (format `clientPlan.ts:94-95`).
- **Why silly:** a host named for one zone's wind elite.
- **Verdict:** GEN G10, ONE-FORMAT's one elites primitive (J367 (4))
  for real; the wind-and-ledge behaviour to Nalati's WASM.

### S8 Pine population files

- **What:** `actors/roster.json`, `actors/elites.json`,
  `actors/shelter.json`; format `populationRoster.ts` 173,
  `eliteFeature.ts` 605 (`:13` `'dusk','night','storm'`),
  `herdShelter.ts` 58; engine `server/game/population/shelter.ts` 210.
- **Why silly:** Pine's spawn tables under Pine's own file names.
- **Verdict:** GEN G8: `actors/species` + `actors/spawns` (the J367
  creature rows), spawn areas and shelters as tagged places (G12).

### S9 `nativeAssembly.ts` zone defaults (engine)

- **What:** engine `src/server/game/shardfile/nativeAssembly.ts`:
  `POPULATION_FILES` = *"Pine's names"* (`:175-176`); the day clock
  falls back to `world/forest-weather.json`, *"as Nalati's
  `day.declared` host read it"* (`:120-148`); a legacy
  `server/shelters.json` path (`:157-162`); `HOST_ORDER` is *"the
  three pinned native plans' order (Driftwood r10, Pine r13, Nalati
  r7)"* (`:212-217`).
- **Why silly:** the engine looks for one zone's file names and copies
  three zones' install order.
- **Verdict:** GEN G8 (read declared rows, not file names) and DEL
  (the forest clock and the legacy shelter path). Order hosts by what
  each reads.

### S10 Forest weather family

- **What:** page kind `weather.forest` (`clientPlan.ts:119`, Pine and
  Nalati); files `world/forest-weather.json`, `world/rain.json`,
  `world/weather-observations.json`, `world/weather-fx.json`; engine
  `client/game/weather/` 664 (`forest.ts` 281); format
  `forestWeather.ts` 333 (`:32` "steppe wind"), `rainPresentation.ts`,
  `weatherEffects.ts`. Server hosts `weather.native`,
  `weather.program`; Dunes and Glowfen use `weather.fields`.
- **Why silly:** four weather systems; the shared one is named after
  Pine's forest.
- **Verdict:** GEN G3: one weather, states plus fields plus shelters
  (tagged places), on `world/weather`, which all ten built shards
  already carry.

### S11 Keyed sky and the day clocks

- **What:** section `look/keyed-sky` (Pine only; format `keyedSky.ts`
  314); engine `looks/keyedSky.ts` 522, `keyedSkyClock.ts`; server
  hosts `day.keyed-sky`, `day.toon`, `day.declared`
  (`nativeAssemblyHosts.ts:316-321`); `look/toon` `sky.day`; the forest
  clock (S9).
- **Why silly:** three day clocks and four skies for one idea.
- **Verdict:** GEN G2: one sky row (photo keys, gradient or toon dome
  as modes) and one clock in `world/days`, which all ten shards ship.

### S12 Nalati scene dressing

- **What:** page kind `world.dressing` (`clientPlan.ts:275`); files
  `world/dressing-pages/0.json`, `1.json`, `dressing-phone.json`,
  `dressing-desktop.json`; engine `shardfile/sceneDressing.ts` 459;
  format `sceneDressing.ts` 247.
- **Why silly:** one zone's scatter as its own page kind, while Dunes
  writes a `dressing` stage inside `world/scenes`
  (`shard-dunes/src/generators/worldScenes.ts:30`).
- **Verdict:** GEN G1: scatter pages in `world/scenes`.

### S13 Baked tiles and the island plan (Driftwood)

- **What:** page kind `world.baked` (`clientPlan.ts:259`); files
  `world/island/plan-{phone,desktop}.json`; engine
  `shardfile/bakedTiles.ts` 392; format `bakedTiles.ts` 407.
- **Why silly:** a second tile path for one zone.
- **Verdict:** GEN G1: `world/tiles` (ten shards).

### S14 Buildings, streamed cover, kit cards (Driftwood)

- **What:** files `world/building-life.json`,
  `world/cover-composition.json`, `people/cards.json`; format
  `buildings.ts` 496 (`:33` `'lantern'`), `streamedCover.ts` 105,
  `questFigures.ts` 227.
- **Why silly:** one zone's houses and cards as three schemas.
- **Verdict:** GEN G1 (placements) and G6 (cards in the model library).

### S15 Island library and collection displays (Driftwood)

- **What:** sections `models/island-library`, `collections/displays`;
  file `models/fixed-geometry.json`; engine `models/islandLibrary.ts`
  179, `collectionDisplay.ts`; format `islandLibrary.ts` 51 (`:18`
  `driftLogs`, `:21` `castaway`, `:25` `piers`).
- **Why silly:** the section name and its fields are one island's.
- **Verdict:** GEN G6: one model library section.

### S16 Specimen and cover books

- **What:** files `models/cover-{phone,desktop}.json`,
  `gear-book.json`, `shape-book.json`, `cloud-specimen.json` (Nal),
  `look/cover-appearance.json` (Pine), `geometry/fixed-kits.json`
  (Nine); format `specimenCatalogue.ts`, `fixedDraws.ts`,
  `coverAppearance.ts`.
- **Why silly:** the same idea, a book of models, five ways.
- **Verdict:** GEN G6.

### S17 Painterly look family (Nalati)

- **What:** page kind `look.painterly` (`clientPlan.ts:261`); section
  `look/colour-functions`; engine
  `client/engine/render/families/painterly.ts` 288,
  `client/game/looks/painterlyLook.ts` 265,
  `client/engine/world/painterly.ts` 109 (register verdict already
  `silly`, `lint/host-register.json`); format `paintedResources.ts`.
- **Why silly:** one zone's art style as a page kind.
- **Verdict:** GEN G5: a style in `look/look` (all ten shards).

### S18 Toon look and post graph

- **What:** section `look/toon` (DW; format `toonLook.ts` 332),
  `look/painted` (Far, Dunes), file `look/post.json` (Nal; format
  `postGraphLook.ts` 479).
- **Why silly:** three spellings of "this zone's look".
- **Verdict:** GEN G5.

### S19 Page life (Pine)

- **What:** page kind `page.life` (`clientPlan.ts:130`); file
  `actors/page-life.json` (Pine, DW); engine
  `population/pageLife.ts` 289; format `pageLife.ts` 303.
- **Why silly:** per-frame animal life on one zone's page, excluded
  from the counter by name (J367 (7)).
- **Verdict:** WASM: the per-frame part to the shard's view lane
  (**H9**, done); the creatures to G8.

### S20 Quest views (Pine)

- **What:** page kind `quest.views` (`clientPlan.ts:146`); engine
  `quest/questPageViews.ts` 168. The G594 case the 10-22 plan opened
  with.
- **Verdict:** WASM **H9** (view lane, done).

### S21 Pine quest documents

- **What:** files `quests/runtime.json` (the old `custom/questRuntime`),
  `quests/forest-story.json`, `quests/native-spots.json`,
  `quests/contracts.json`; page kind `quest.spawns`
  (`clientPlan.ts:203`); format `questRuntime.ts` (`:20` `lever`,
  `sluice`), `questStoryBindings.ts`, `nativeQuestComposition.ts` 398,
  `contracts.ts`.
- **Verdict:** GEN G11: steps, givers and rewards as `quests/quests`
  rows (ten shards); the quest's logic to Pine's WASM (v1 now,
  **H13**); spots as tags (G12).

### S22 Chapter view and chapter director

- **What:** page kind `quest.chapter-view` (Nal, `clientPlan.ts:178`;
  fields `arena`, `fight`, `taming`); files
  `quests/chapter-director.json` (DW, Pine), `quests/wake-boss.json`
  (DW); engine `quest/chapterView.ts` 171, `chapterDirector.ts` 259
  (register verdict `silly` for `installChapterLead`); format
  `chapterDirector.ts` 193.
- **Verdict:** GEN G11.

### S23 Driftwood quest kinds and hosts

- **What:** page kinds `quest.continuation`, `quest.reference`,
  `quest.world` (`clientPlan.ts:183,193,188`); server hosts
  `quest.chapter`, `quest.kill-steps`, `quest.body-scripts`; files
  `quests/discovery.json`, `hints.json`, `interaction-source.json`.
- **Verdict:** GEN G11; kill steps and body scripts are quest-table
  rows plus DW's WASM.

### S24 Nalati quest files

- **What:** `quests/carried.json`, `chapters.json`, `content.json`,
  `finds.json`; format `questSteps.ts`, `questStory.ts`.
- **Verdict:** GEN G11.

### S25 Quest page composition

- **What:** page kind `quest.composition` (DW, Pine) and its server
  host; files `quests/page-composition.json`, `story.json`,
  `services.json`, `stall.json`, `trader.json`, `mill-door.json`,
  `lanterns.json`, `panels.json`; format `questPageComposition.ts`,
  `questInteractions.ts` 642. Two users, both shard-platform zones.
- **Verdict:** GEN G11. Two users, but it is the older of two quest
  systems beside `quests/quests`.

### S26 Nalati population files

- `actors/sheep.json`, `actors/wildlife.json`,
  `sim/population-metadata.json`, `look/creature-looks.json`; format
  `speciesActorsFile.ts`, `wildlifePopulation.ts` 210. GEN G8.

### S27 Driftwood population files

- `poses/monkey.json`, `sim/enemy-placement.json`, `sim/returns.json`;
  format `mixedPopulation.ts` 225, `populationProjection.ts` 496. GEN
  G8; return programs stay shard WASM (**H6b**, done).

### S28 Pine held equipment, gear, loadout

- Sections `held/equipment` (102 KB), `held/gear`, `held/loadout`, Pine
  only; format `heldEquipment.ts:59-66` fixed keys `crossbow`,
  `lever`, `firearm`, `launcher`; `loadout.ts:17-20` fixed slots. GEN
  G7.

### S29 Held ranged page (Pine)

- Page kind `held.ranged-page` (`clientPlan.ts:136`); file
  `client/ranged-page.json`; engine `loadout/rangedPage.ts` 142; format
  `rangedPage.ts:8` `forest`, `:23` `ForestRoofMaskSchema`. GEN G7.

### S30 Cosmetic finishes (Nalati)

- Page kind `held.cosmetics` (`clientPlan.ts:321`); engine
  `loadout/cosmeticFinishes.ts` 219. GEN G7, a finish on an item
  template (`held/finishes` already has two users).

### S31 Jian document and held cards (Nine)

- Files `weapons/jian-row.json`, `models/held-cards.json`; format
  `heldJianDocument.ts` 75. GEN G7.

### S32 `held/melee` section (Driftwood)

- Format `items.ts:229`. GEN G7 (`held.melee` kind has two users).

### S33 Stealth (Nalati)

- Section `player/stealth`, page kind `stealth.entry`
  (`clientPlan.ts:232`, fields `riding`, `night`, `bow`, `melee`,
  `debugRiding` at format `clientPlan.ts:91`), server installer
  `stealth`; engine `stealth/` 235; format `stealth.ts` 106.
- **Why silly:** one zone's rules; no clean room built stealth.
- **Verdict:** DEL. If Jake wants it kept, it waits for a senses
  primitive (PROTOTYPE-TO-MMO §5) and becomes Nalati's WASM; no
  WASM-HOST row carries senses today.

### S34 Rope deck stage (Driftwood)

- `world.assembly` stages `rope-deck`, `rope-chain` (server host
  `ropeDecks`); engine `models/ropeDeckSite.ts` 116,
  `engine/physics/ropeDeck.ts` 112, `server/host/ropeDecks.ts` 72;
  format `ropeDeckSite.ts` 148. GEN G1: a jointed body row (bodies and
  joints primitive); the bridge sway already runs in DW's WASM view
  (`bridgeSway.as`, **H9**).

### S35 Meadow page (Nalati)

- Page kind `world.meadow` (`clientPlan.ts:79`); file
  `world/meadow.json`; format `populationEnvironment.ts:43`
  `meadow{short,tall,bare,valley,plateau}`, `:29` `cabins`. GEN G1
  (grass as a scatter page) and G4 (its water field).

### S36 `world/physics` (Pine)

- Section used by Pine alone (635 KB); format `worldPhysics.ts` 292
  (`:19,:24` `herd`). No engine code reads it by name; the only
  mention is an empty row in `host-ruler/roots.mjs:53`. DEL; what Pine
  needs is in `world/collision`, which all ten shards ship.

### S37 Cave interior (Pine)

- Files `world/crag-cave.json`, `world/cave-interior.json`; engine
  `shardfile/caveInterior.ts` 165; format `caveInterior.ts` 225. GEN
  G1 (an interior is a scene page).

### S38 Ambient life (Driftwood)

- Page kind `world.ambient-life` (`clientPlan.ts:82`); format
  `ambientLife.ts:99` `'forest-community'`, `:19` `cabin`. WASM **H9**
  for the motion; the foragers are G8 creatures.

### S39 Bind sets, page movers (Driftwood)

- Page kinds `world.bind-sets` (`clientPlan.ts:158`), `world.movers`
  (`:101`, field `moor{look,water,cleats}`). GEN G1: `world/movers`
  (ten shards) already holds movers.

### S40 Water world (Nalati)

- File `world/water.json` (format `waterWorld.ts`), host `water.field`,
  section `world/field` (no user); `world.water` kind (DW, Nalati);
  host `water.sea`. GEN G4 on `world/water` (ten shards).

### S41 Shelter, trample, steppe wind

- Host `population.shelter` (Pine), `riding.trample` (Nal); engine
  `shared/game/systems/looks/trampleField.ts` 272,
  `systems/looks/trample.ts` 140, `shelter.ts` 210. GEN G3 (shelters
  are tagged places weather reads) and a space field for grass;
  `steppeWind` is S58.

### S42 Boss ground (Pine)

- Server host `boss.ground` (`nativeAssemblyHosts.ts:353`). GEN G10.

### S43 Wake boss, roaming combat

- Files `quests/wake-boss.json` (DW), `combat/roaming.json` (Pine);
  format `bossEncounter.ts` 362, `roamingCombat.ts`. GEN G10.

### S44 Finds (Nalati)

- Page kind `bag.finds` (`clientPlan.ts:320`); file `quests/finds.json`;
  format `findsCatalogue.ts:13` `glass`. GEN G11 (a collectible is a
  quest-table or loot row).

### S45 `state.adventure` (Nalati)

- Page kind `state.adventure` (`clientPlan.ts:67`); file
  `quests/persistence.json` (Pine, Nal; fields `bosses`, `elites`,
  `bond`, `cosmetics`). DEL: saves are a platform service
  (`state/state`, ten shards); per-zone save lists go.

### S46 Practice course rows

- Kind `practice.course` (Nal, Nine); format `practiceCourseRows.ts`
  466 (`:69` `RidingPracticeSchema`). WASM: course rules are the
  shard's v1 decisions (**H13**); courses are scene placements.

### S47 Portal ride (Nine): keep

- Page kind and host `portal.ride` (`clientPlan.ts:225`); format
  `portalRide.ts` 22, fields trigger, fade, veil, landings, no zone
  nouns. One user today, but the Showcase clean room built portals.
  KEEP as the travel primitive J367 (4) opened.

### S48 Pine's decision cap

- Format `decisionScripts.ts:109-110`: *"the host's instance cap
  (nine), so Pine's contract guest ships"*. DEL the reason: the cap is
  a budget, set for every shard (BURN-DAMAGE-LIST D59, G817).

### S49 Five kinds with no user

- `boss.held`, `boss.spawned` (format `clientNative.ts:49-50`),
  `combat.targets` (J420 (2) retired it), `held.claims.enter`,
  `population.wildlife`; each only in shard-format and engine. DEL with
  their engine installers.

### S50 Families and a section with no user

- Families `actors/creature-install.json`, `actors/projection.json`;
  section `world/field`. DEL.

### S51 Retired population stubs

- `nativeAssemblyHosts.ts:373-375`: `population.mixed`, `.reactions`,
  `.settle`, `.poses` throw "retired". DEL once no kept upload names
  them (J486).

### S52 `debug.expose`

- Page kind in five shards (`clientPlan.ts:351`), host
  `SceneDressing`. A debug handle is not zone content. DEL from the
  format; the engine's dev tools name it.

### S53 `primitive-table.ts` labels

- Format, 239 lines: groups many hosts under one name without merging
  them (see Totals). DEL as each G row lands; a primitive is one
  implementation, not a label.

### S54 The one-way exclusions

- `one-way-products.ts:26-27`. DEL, so the counter sees every kind;
  HA1 in the plan.

### S55 Host register and ruler

- Engine `lint/host-register.json` (416 rows: 252 game, 133 pending,
  26 engine, 4 silly, 1 borderline; 191 `game` rows with no users
  listed) and `src/scripts/host-ruler.mjs` 564 plus
  `host-ruler/` 743. Built by HOST-RULER on 2026-11-13 (engine
  `05e177b00` to `33d5e4e9d`). Its gates are report-only; nothing
  runs it over real shards (no workflow, hook or script calls
  `--products`); no verdict changed since it was written; the
  `users` field is migration-time history, and the 191 empty ones
  were written empty by design (`register-migrate.mjs`, deleted in
  `33d5e4e9d`). 133 pending rows "charge back" on 2026-12-11
  (`register.mjs:13`), which changes nothing real. DEL; the counters
  in HA1 and this list replace it.

### S56 Singleplayer-era lint lists

- Engine `lint/shard-platform.json` (baselines for `_template`,
  `pastel-plain`, `ink-cel-valley`, retired), `lint/shard-coupling.json`
  (SF2 ceilings), `lint/engine-words.json` (a word list of zone
  nouns). DEL or fold into one engine-words check.

### S57 Engine `world/forest/` (trees)

- Engine `src/client/engine/world/forest/` and
  `src/shared/engine/world/forest/` plus format
  `forest-placement.ts` 385 (`:337` "Nalati's spruce gullies"), 1,015
  lines. Tree placement is generic; the name is a biome. REN to trees.

### S58 `steppeWind` in the engine

- Engine `src/shared/engine/world/steppeWind.ts` 193, 19 importers. A
  wind field for every zone named after one. REN to wind (a space
  field).

### S59 Hoverboard in the engine layer

- Engine `client/engine/models/hoverboard.ts` 29,
  `render/hoverboardGeometry.ts` 91, `ui/hoverBoost.ts` 88,
  `shared/engine/player/hoverSpeed.ts` 22, `player/board.ts` 133. A
  kit tool built into the core player. REN: move to `game/` as a
  movement mode (two clean rooms ride boards: Showcase, Sky Reach).

### S60 Zone mockups in the engine

- Engine `src/client/engine/explore/img/mockups/`: six `nalati-*`, four
  `nine-*` JPEGs. DATA: back to their shard repos.

### S61 `game/plugin/`

- Engine `src/{client,server,shared}/game/plugin/`, 17,628 lines. The
  HybridRuntimePlugin is gone; what is left is a thin `ShardPlugin`
  base (`client/game/plugin/context.ts:195`) and real engine code under
  the old name (`server/game/plugin/simulation.ts` 1,891,
  `brain.ts` 1,264, `client/game/plugin/weaponFamily.ts` 956). It
  grew from 26 files and 13,407 lines on 10-22 (vehicle files added,
  engine `94b26338d`, `c8118b7e6` and others). The hybrid host was
  renamed, not deleted: `shardfile/runtimePage.ts` 547 lines,
  `RuntimePagePlugin extends ShardPlugin` (`:182`; engine
  `185559a44`). REN: move each file to the folder it belongs in;
  delete `ShardPlugin` and fold `runtimePage.ts` into the plan
  installer (SHARD-PLATFORM-NEXT N2, N5).

### S65 HUD ammo labels

- Engine `src/client/engine/ui/HUD.ts:418`: `label === 'Bolts' ||
  label === 'Pitch bolts' || label === 'Broadheads'`, commented *"the
  crossbow's kinds (Pine Hollow's loadout)"*. GEN G7: an ammo kind
  flag on the item row.

### S66 Pine's old procedural level in the engine layer

- Engine `shared/engine/world/Heightfield.ts:77,87,89` re-exports
  `cabinMask`, `CABIN_SITES`, `POND`, `TRAILS`; `level/data.ts:6,7,33`
  `CabinSite`, `ForestSpec`; `client/engine/core/bootstrap.ts:41` the
  engine `World` type has a `forest: Forest` field;
  `ui/HUD.ts:8,157,536` a cabin compass; `ui/Minimap.ts:44,135,675`
  and `ui/Map.ts:44` cabin sites and a forest mask;
  `world/Atmosphere.ts:45` a `pineWeather` flag; `world/Grass.ts` 664
  and `world/pond.ts` 184 used only by the Pine and Nalati pages;
  `ai/huntPattern.ts:234` `cabinMask`. *(estimate: ~1,500 lines.)*
- **Why silly:** the first zone's level, hard-coded under the engine
  layer, which HOST-BAR says *"knows nothing of the game, Wildshard,
  shards or content"*.
- **Verdict:** DEL the cabin, pond and trail constants and the
  `forest` field; grass and trees become G1 scatter.

### S67 Nalati's named elites in the engine layer

- Engine `server/engine/ai/elite*.ts` (4 files, 811),
  `client/engine/ai/view/eliteEntry.ts` 464, `eliteController.ts` 148,
  `shared/engine/ai/eliteScript.ts` 85, `entities/eliteBrain.ts` 36;
  `ui/BossBar.ts`, `ui/EliteBar.ts` styled from Nalati's mockups.
- **Verdict:** GEN G10, the one elites primitive (J367 (4)), in
  `game/`, with Nalati's elite rules in its WASM (v1 decisions
  now, WASM-HOST H13 to v2; hooks on engine creatures, J367 (3)).

### S68 Bow and crossbow in the engine layer

- Engine `client/engine/combat/view/Bow.ts` 462, `bowProfile.ts` 182,
  `player/firstPersonArms.ts` 384 (only Bow uses it),
  `shared/engine/combat/bowLaw.ts` 54, `bowDraw.ts` 140; bolts in
  `Weapon.ts:16`, `Firearm.ts:7`.
- **Verdict:** REN to `game/` as the held ranged primitive (G7). A bow
  is a weapon, not an engine part.

### S69 `AnimalManager.ts`

- Engine `server/engine/entities/AnimalManager.ts` 755: no importer
  in `src/` (only `src/test/engine/manager.ts` and a package export);
  carries `Forest` and `cabinMask` (`:18,19,254`). DEL.

### S70 Zone special cases in engine code

- `client/app/entry.ts:338,688` `mode.nineDragon`,
  `game/mainMenu.ts:326`, `game/grid/menu.ts:47`,
  `shared/game/grid/catalogue.ts:51` `GridMode.nineDragon`;
  `shardfile/clientPlan.ts:289` a Far Reach case inside
  `world.scenes`; `clientPlan.ts:395` `WILDLIFE_FILES`
  (`actors/sheep.json`); `shardfile/clientPlan.ts:9` loads Driftwood's
  island book for every shard. DEL: a zone is a row in the grid, not a
  mode.

### S71 Zone strings, sounds and save keys in the engine

- `shared/engine/strings.ts:206-222` ("Yurts", "Steppe · the
  bowl…", "Cabins · hamlet…"); `client/engine/audio/Audio.ts:79`
  Driftwood sound ids (crab, monkey, sailor, coconut) in an engine
  type; `shared/engine/saves/legacy.ts:4` Nalati save keys
  (`ws.nalati.tulpar`, J190 allows wiping them). DATA: strings and
  sounds come from `ui/strings` and `audio/audio`; DEL the save keys.
- Count: 1,350 code hits (comments excluded, parsed) of zone nouns in
  165 engine files; 1,673 more in generated boot tables
  (`game/boot/bytes.generated.ts`, asset paths per zone).

### S62 Format fields with zone nouns

- Agent sweep of `src/format`: 43 modules carry a zone noun in their
  name or exported schema and 25 more in their fields (examples:
  `items.ts:43` icons `antlers`, `coconut`, `seaglass`;
  `terrain-field.ts:22` `CabinSite`; `minimap.ts:236`
  `FixedForestQueriesSchema`; `bowVariantRows.ts:15` `'sky-wolf'`).
  Shard names themselves appear only in comments. REN as each G row
  touches the module; the format docs site lists none of them as
  generic or not.

### S63 Nalati boot and taming poses

- `server/boot.json` (80 KB), `sim/taming-poses.json`. DATA: rows the
  mount primitive (G9) and species rows (G8) read.

### S64 Pine physics inputs and weather observations

- `data/physics.generated.json` (format `forestNativeInputs.ts` 37),
  `world/weather-observations.json` (declared in `rangedPage.ts`).
  DATA, then G1 and G3.

## Checked and found generic

The bar: two real users, no zone nouns, rows any zone could write
(engine `docs/HOST-BAR.md`, the six tests), and a clean room built
it without the format.

- **The 42 sections the newer shards use**, among them `world/terrain`,
  `world/tiles`, `world/props`, `world/collision`, `world/movers`,
  `world/vehicles` (MS; vehicles are a primitive), `actors/species`,
  `actors/creatures`, `combat/items`, `combat/strikes`,
  `combat/encounters`, `quests/quests`, `economy/*`, `look/look`,
  `look/materials`, `world/days`, `world/weather`, `world/water`,
  `ui/*`, `state/*`, `sim/scripts`, `sim/hooks`.
- **Page kinds with three or more users:** `world.scenes`, `world.sets`,
  `world.assembly`, `world.updates`, `view.program`, `audio.cues`,
  `audio.scene`, `content.catalogue`, `strings.register`.
- **Two-user kinds that are generic in shape:** `light.emitters`,
  `weather.fields` (Dunes, Glowfen; FP49 gave them a second user),
  `held.melee`, `boss.telegraph`, `motion.channels`, `player.enter`,
  `quest.page` (Far, Dunes), `held.claims.*`, `world.paths`,
  `world.runtime-hooks`, `practice.course` (but see S46).
- **One user, generic in shape:** `fx.trail` (Far; Pine's crossbow
  tracer uses the same row), `sim/bodies` (DW: bodies and joints),
  `world/vehicles` (MS; 2,801 engine lines, and three clean rooms
  built rail or cart vehicles), `portal.ride` (S47).
- **Grapple** (`held.claims.*`, DW and Nal; J367 opened it as a
  primitive; four clean rooms built a grapple or hook). Keep, but
  the core client loads it for every zone (`clientWorker.ts:55-56`).
- **The script surface:** the v1 decision commands and the v2 group
  step actions are named for what they do (move, strike, spawn,
  impulse, mount, adopt), not for a zone; one exception is S48.
- **sharddev:** its writers are generic; zone words there are biome
  words in templates (`forest`, `meadow`) and the retired sample
  shards.
- **Named families that are generic:** `world/scenes/*`,
  `world/placement-pages/*`, `world/scene-pages/*`,
  `world/fields/*`, `models/world-scenes.json`,
  `world/sources/*` (2 to 5 users each).

## Not measured

- Zero-user server hosts: the engine derives most of them from
  sections and files (`nativeAssembly.ts`), so the built files can't
  show who reaches them.
- Lines reachable only through each kind (the old HA0 ruler's
  question); the rows count the modules named for the thing, which
  undercounts shared helpers they pull in.
- Glowfen and Brasscap builds: their sources were read instead.
- Whether any kept upload in the API still names an S49–S51 name
  (needs the API's stored revisions; J486's delete gate checks it).
