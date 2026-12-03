# Mini plan: KITCHEN-SINK v2 Wave 1, the host work first

> Moved from singleplayer `docs/plans-jake/KITCHEN-SINK-SAGA/wave-1-hosts-mini-plan.md` at ce1cf050b3 (SINGLEPLAYER-DOCS SD8).

Parent: [2026-10-20-opus-kitchen-sink-PLAN.md](2026-10-20-opus-kitchen-sink-PLAN.md) §4. Jake, 2026-11-02 (E523): *"All the host and engine work has to be
front loaded before we start building the kitchen sink … if we have to make existing hosts more generic and more
friendly, if we have to get rid of some custom JSON in the shard files, then yeah, sure, that's approved."* Then:
"Yes, all of it" to about 380 h, run as its own lane plan.

Source: a read-only host audit, 2026-11-02, against the features in the parent's §2. It ran before levels, the economy
redesign and the shrine host were added; those rows live in their own mini plans (LV, LE, DG) and join this order at
step 5. Effort figures are the audit's estimates.

## State key

G = generic and shared · 1U = one real user (needs the showcase as its second user, and Jake's approval host by host,
G595) · SO = shard-only rows or AS · M = missing.

## Corrections the audit made to earlier notes

- Pressure plates exist in the engine (`engine/shared/world/interact/types.ts` `PlateDef`, `plateOverlap`); only the puzzle
  logic is in Driftwood's `barrels.as`, and no platform section admits interactables (Driftwood ships named JSON).
- Zipline is shared (Driftwood and Pine, `engine/sim/cableTraversal`).
- The arena room has a real user (Nalati's storm titan).
- A wave director exists (`format/directorStages` v2) but runs in `game/shared/plugin/director.ts`, which N5 deletes.
- Night-only enemies exist (`format/eliteFeature.ts` night/dusk/storm rule).
- Spinners and sliders exist as mover tracks; lifts use the winch ride driver.
- Parry is only an animation clip; no mechanic. The held-equipment schema is Pine-shaped.
- Shared AssemblyScript lives in `src/commons/scripts/`.

## Rows

| Row | Work | Done when | Feature | Key files | h | State |
|---|---|---|---|---|---|---|
| W1 | HOST-AUDIT HA0 a–f, HA1, HA5 slice: an honest "0 % custom TS", promoted hosts credited |  | Ruler + one host register | `scripts/shard-platform*.mjs`, `lint/platform-pending-users.json` | 20 | open: — |
| W2 | `world/interactables` platform section (bench, chest, key, door, lever, plate, barrel, altar, beacon) replacing Driftwood's named JSON |  | Interactables section | `engine/shared/world/interact/types.ts`, `format/sections.ts` | 8 | open: engine G, data SO |
| W3 | Promote `barrels.as` and `bridgeSway.as`; add a wave-director stage script beside `course.as` |  | Commons AS prefabs | `src/commons/scripts/`, `commons/catalogue.ts` | 12 | open: SO |
| W4 | N2/N5 slice: real game hosts reached from client-plan rows; save parity |  | Movers and director out of the plugin | `game/server/plugin/mover.ts`, `director.ts`, `format/directorStages.ts` | 20 | open: G in scaffolding |
| W5 | One author quest path (CS5, retire `custom/questRuntime`); trade rows with an upgrade effect; generic `Owned.ts` kinds |  | Quests, dialogue, vendor, currency, shop | `format/questStory.ts`, `game/client/quest/trader.ts`, `game/shared/loot/Owned.ts`, `format/exchange.ts` | 28 | open: G, three quest paths |
| W6 | `held/equipment` as weapon-family rows; `heldFirearm` out of the plugin; ammo rows; parry window + stagger on the melee profile |  | Held weapons | `format/heldEquipment.ts`, `game/client/plugin/heldFirearm.ts`, `engine/shared/combat/ammo.ts`, `meleeProfile.ts` | 36 | open: sword, bow G; spear 1U; crossbow, rifle, ammo SO; parry M |
| W7 | A given-mount roster row with no taming session |  | Loaner mount | `game/server/riding/roster.ts`, `native.ts` | 14 | open: 1U (Nalati) |
| W8 | Docs and a template example |  | Riding course | `game/client/practice/course.ts` | 2 | open: G |
| W9 | A surface-velocity box row and a launch trigger row in the character motor, through the host bar |  | Conveyor, jump pad | `engine/shared/physics/CharacterMotor.ts`, `format/movers.ts` | 16 | open: M |
| W10 | Approvals (showcase as second user) |  | Grapple, stealth | `game/grapple/*`, `game/stealth/*` | 6 | open: 1U |
| W11 | One boss row set: phases, telegraphs, `arenaFire` hazards, `arenaRoom`; fold H110; CS8 |  | Elites, waves, boss | `game/boss/*`, `format/bossProfiles.ts`, `bossEncounter.ts` | 36 | open: elites G; boss in four paths |
| W12 | IN-GAME-CUTSCENES IC1–IC4: `engine/cinematic` timeline, `sdk/cutscenes`, a boss `intro` row; port `BossBrain`'s intro |  | Cutscene intro | `src/engine/cinematic/` (new), `engine/shared/ai/BossBrain.ts` | 40 | open: M |
| W13 | Rename the `weather.forest` / `world.forest-page` kinds; unify Pine's and Nalati's weather envelopes (CS7); a storm-hour quest trigger |  | Weather, day/night | `format/forestWeather.ts`, `game/client/weather/forest.ts` | 14 | open: G, forest-named |
| W14 | Dynamic-prop rows; move the board to game (HA4d); trick events → score rows + commons AS; a hinged-body row |  | Physics props, hoverboard, tricks, see-saw | `engine/shared/physics/bodies.ts`, `engine/shared/player/board.ts` | 32 | open: props SO; board misplaced; tricks M; see-saw M |
| W15 | A generic `world/interior` (cave is one kind) split from the forest page (H073). **The shard cube** (Jake 11-03, ruling 19ad): every interior and every portal destination must lie inside the shard's own 500 × 500 × 500 m cell (`core/config` `CELL_BELOW` / `CELL_ABOVE`, ±250 m); a shardfile validator rule refuses an interior outside the cube, two volumes that overlap, or a portal to anywhere but its own cube; documented in SHARDS.md |  | Portal, interiors, caves | `game/client/shardfile/walkInPortalRide.ts`, `caveInterior.ts`, `clientForestPage.ts`, `format/shardSchema.ts` | 24 | open: portal 1U; cave SO |
| W16 | Flag → feat rows; finds `every: N` → perk rows; elite-drop finish grant row |  | Benches, secrets, perks, trophies, finishes | `format/findsCatalogue.ts`, `game/client/models/collectionWall.ts`, `game/client/loadout/cosmeticFinishes.ts` | 18 | open: mixed |
| W17 | Backfill `ui/completion` in every product, then a validator rule that requires it (Jake 11-02) |  | Shard-complete card required | `format/shardSchema.ts`, `format/completion.ts` | 14 | open: G, two users |
| W18 | Build the `climb` mode for scramble surfaces; generalise the rope-deck site |  | Ladders, scramble, rope bridge | `engine/shared/player/modes.ts`, `engine/shared/physics/ropeChain.ts`, `game/client/models/ropeDeckSite.ts` | 28 | open: ladders G; scramble M; rope bridge 1U |
| W19 | Check elite and boss music states and stem layers exist as rows; small schema addition if not |  | Audio | `format/audio.ts`, `engine/client/audio/score/score.ts` | 7 | open: G |
| W20 | Merge the two |  | Breadcrumb guide | `engine/client/quest/view.ts`, `game/client/quest/chapterDirector.ts` | 6 | open: built twice |
| W21 | A SHARDS.md section per feature; template example rows; Jake's approval sheet |  | Docs and template | `docs/SHARDS.md`, `src/shards/_template/` | 12 | open: — |
| | **Subtotal** | | | | **~386** |
| LV | [levels-combat-mini-plan.md](levels-combat-mini-plan.md) |  | Levels, XP, attributes, combat maths, hidden L1 parity, HUD |  | tbd | open: M |
| LE | [loot-economy-mini-plan.md](loot-economy-mini-plan.md) |  | Economy and loot |  | tbd | open: partial |
| DG | [mini-dungeon-mini-plan.md](mini-dungeon-mini-plan.md) |  | Shrine host |  | ~40 | open: M (pieces exist) |

## Order

W1 → W2, W3 → W4 → W5–W19 in parallel (W11 needs W4; W12 needs W11) → LV, LE, DG (LV's damage stage needs W6 and
W11) → W20, W21.

## Cleanup in other plans (cross-referenced, not absorbed)

Jake, 2026-11-02: keep them separate. These rows stay owned by their plans; Wave 1 sequences around them and
never duplicates them.

- HOST-AUDIT: HA0, HA1, HA5 (W1); HA4b for the forest family (H073), `ropeDeckSite` (H026), `cosmeticFinishes` (H059),
  `sceneDressing`; HA4d for the hoverboard, `engine/player/nalatiArms.ts`, `engine/shared/world/steppeWind.ts`, HUD item labels;
  HA4e for the plugin routes; H110.
- Custom sections HA7: CS5 quests and `questRuntime`, CS6 the director envelope, CS7 weather and held kits, CS8 combat,
  boss and riding. CS10 (deleting the custom path) can follow after the showcase.
- SHARD-PLATFORM-NEXT: N2/N5 slices for `mover.ts`, `director.ts`, `heldFirearm.ts`, `bossPhase.ts`.
- WASM-HOST: H8 only if combo and parry windows move to AS; H14 (a pure-AS demo shard) folds into the showcase.
- IN-GAME-CUTSCENES: IC1–IC4.
- BURN-DAMAGE-LIST: D53 (with D192): the full ratchet and the scoped gate disagree, which blocks an honest 0 % reading.
  The showcase's AS count may hit D59's decision-module cap of 9 per product.

## Riskiest

1. W11 + W12: boss unification plus the cutscene timeline re-homes five shipped boss intros across four boss paths.
2. W4 + W6: moving movers, the director and firearms out of the plugin touches Driftwood and Pine saves and fixed-step
   ownership.
3. W17: the required completion card is red on every product without it; backfill first, rule last.
4. LV: hidden level-1 parity on every existing shard (no feel change).

## Rules for the lanes

Each new host passes the host bar (docs/HOST-BAR.md: six tests, data-only APIs, no shard branches). Every row that
changes a shipped shard proves it unchanged with that shard's focused tests and a look at it in the game. Graphical
work is Opus-only (G848).
