# Driftwood: engine zone against clean room

> Written by: Claude

ZR6 of the [zone review plan](../../../2026-11-30-opus-zone-review-PLAN.md).
Both sides from their merged reviews: the clean room at `dca81c8`
([review](../cleanroom-driftwood-r2/REVIEW.md)), the engine zone at `95c2db7`
([review](../wildshard-driftwood/REVIEW.md)). A lead is a gap of 1 or more.

**The clean room wins overall, 5.80 to 5.24, and the engine
zone wins the most criteria of any pair (13).** The engine zone's three
hand-made puzzles, sea-glass trail and Sea Chart make its non-combat
content and exploring better than the clean room's, its quest and shop
systems work end to end, and it has a real loader where the clean room
has none (U2, 4 against 0). The clean room wins on combat, bosses,
animation and polish. Its brief should borrow the engine zone's puzzle
shape, its chat and shop UI, and its zone-complete card.

## By category

| Category                       | Clean | Engine | Lead   |
|--------------------------------|------:|-------:|--------|
| G Graphics                     |  7.00 |   6.33 | clean  |
| W Good zone, content, world    |  6.92 |   5.50 | clean  |
| M Good and fun MMO             |  7.00 |   4.58 | clean  |
| A Well animated, well detailed |  6.50 |   5.38 | clean  |
| U UI and HUD                   |  7.00 |   5.30 | clean  |
| P Polished, no slop            |  5.67 |   4.33 | clean  |
| Overall                        |  6.68 |   5.24 | clean  |

## Where the engine zone wins

- **G2 Detail of the zone** (7 against 6): Set dressing is dense at the authored sites. The hut has shelves of jars, a map table, a candle, trophy plaques and a chest; Maren's counter has rolled maps, cloth and crockery.
- **M12 Verdict** (7 against 6): After the Captain, the planet-in-the-ring shot and a "Driftwood Isle complete" card with Keep Exploring make a satisfying, voluntary stop. A quest built this tightly around its terrain makes you want the next zone.
- **P7 Sanity check of done** (5 against 4): The repo's native witness (test/proof/driftwood-isle) ran fresh spawn to Captain to reward in 20,389 ticks with no pose or grant writes, and the reef proof passed. In the browser, death respawned at full HP with flags kept ("ATTEMPT 3"), and "Driftwood Isle Complete" with Keep Exploring closes the run.

## Where the clean room wins

40 criteria by a point or more. The widest gaps:

- **W11 Happenings** (8 against 2): All three parts are there and both drafts met them: a countdown chip, fail branches (Low-Tide Treasure lost as the tide came back, Feeding Frenzy timed out, the Stiltwick raid expired), and a signal from afar (a light pillar with flares that reads from 150 m, the raid seen from the approach). Sailors are called to it and talk about it in zone chat afterwards.
- **M2 Levels from kills across clear bands; con colours; grey or yellow "!" givers by level** (6 against 0): Levels 1-20 with a level ring, band labels on the map ("Lv 10-12"), foes' level dots by colour, con-coloured nameplates, yellow "!" givers and "Lv 2" on quest cards; a level-8 Powder Monkey kill took the hero to level 7.
- **M9 Camera controls** (8 against 2): D35 met: drawing the harpoon slides to first person at eye level in 0.26 s with a crosshair and a fire button, holstering slides back, and on desktop right-click is a toggle (camera blend 0 to 1 and back). Third person follows movement and takes drag-look, and fight framing keeps the foe in view.
- **M1 Feels alive like an MMO** (8 against 3): A "Crew nearby" list of named sailors with levels and classes ("Kala Reef", "Sunny Pell, 8 Gunner") doing things (fighting a Sand Scuttler, heading to Low-Tide Treasure), sailors in boats at sea, folk at their trades, and Nana and Pip moving on their rounds. Zone chat says grats on your level, warns of storms, points out a shiny jelly and jokes.
- **W6 Combat activities** (7 against 3): Timed happenings of different kinds were played between the drafts: Low-Tide Treasure (dig before the sea returns), Storm Front, Whale Song, Feeding Frenzy and the Stiltwick raid with its waves; the code also has Ghost Tide and the Flying-Fish Race. A bounty board pays a joke title for every first kill, and gull dives and the pirate's combo give different timings to counter.
- **U2 Loading screen** (8 against 4): Worth looking at: a framed illustration, a skip-a-stone mini game, lore tips ("Nobody sails to Kraken's Teeth twice"), and a percentage with a checklist of named world steps ("Raising the islands", "Waking the tide") even through shader warm-up.
- **P5 Stability** (6 against 2): No console errors in either session (only three.js `toNonIndexed` warnings) and no crash; death and restart, the menus, and save and continue work, saves reload under the world-stamp rule, and the menu's Unstuck got the hero off a bank.
- **G6 Effects** (8 against 5): A storm front sailed into had rain, a lightning bolt and a waterspout that threw the Sandpiper, and the Maelstrom makes the sea feel active. Telegraph cones, rings and sectors are clear and on-style, with readable coloured traces for land and aerial attacks, plus hit numbers, slash trails, the happening's light pillar and flares, white water, foam and wake.

## Every criterion

| Id   | Criterion                              | Clean | Engine | Lead   |
|------|----------------------------------------|------:|-------:|--------|
| G1   | Look and feel                          |     8 |      7 | clean  |
| G2   | Detail of the zone                     |     6 |      7 | engine |
| G3   | Light and image                        |     7 |      7 | =      |
| G4   | Composition                            |     6 |      6 | =      |
| G5   | Biomes look distinct                   |     7 |      6 | clean  |
| G6   | Effects                                |     8 |      5 | clean  |
| W1   | First five minutes                     |     7 |      5 | clean  |
| W2   | Zone depth                             |     7 |      6 | clean  |
| W3   | Zone quests                            |     7 |      6 | clean  |
| W4   | Zone enemies                           |     7 |      6 | clean  |
| W5   | Special bosses                         |     6 |      6 | =      |
| W6   | Combat activities                      |     7 |      3 | clean  |
| W7   | Non-combat activities                  |     8 |      8 | =      |
| W8   | Exploring pays                         |     7 |      7 | =      |
| W9   | Density and flow, timed over 15 min o… |     6 |      5 | clean  |
| W10  | Built well                             |     5 |      4 | clean  |
| W11  | Happenings                             |     8 |      2 | clean  |
| W12  | Its own pillars, a signature moment,…  |     8 |      8 | =      |
| M1   | Feels alive like an MMO                |     8 |      3 | clean  |
| M2   | Levels from kills across clear bands;… |     6 |      0 | clean  |
| M3   | A hub                                  |     8 |      5 | clean  |
| M4   | Quests, chat and shops work as systems |     8 |      6 | clean  |
| M5   | Loot and economy                       |     7 |      5 | clean  |
| M6   | Core loop                              |     6 |      5 | clean  |
| M7   | Combat is fun                          |     5 |      5 | =      |
| M8   | Movement and mounts                    |     7 |      6 | clean  |
| M9   | Camera controls                        |     8 |      2 | clean  |
| M10  | Audio                                  |     7 |      6 | clean  |
| M11  | World systems and return               |     8 |      5 | clean  |
| M12  | Verdict                                |     6 |      7 | engine |
| A1   | Main character model                   |     7 |      4 | clean  |
| A2   | Main character motion                  |     6 |      5 | clean  |
| A3   | Combat animations                      |     6 |      5 | clean  |
| A4   | Enemy models                           |     7 |      7 | =      |
| A5   | Enemy animations                       |     6 |      5 | clean  |
| A6   | NPC models                             |     7 |      7 | =      |
| A7   | NPC animations                         |     6 |      4 | clean  |
| A8   | Mounts and creatures                   |     7 |      6 | clean  |
| U1   | Title screen                           |     8 |      6 | clean  |
| U2   | Loading screen                         |     8 |      4 | clean  |
| U3   | HUD                                    |     6 |      5 | clean  |
| U4   | HUD on the phone                       |     ? |      ? | ?      |
| U5   | HUD on desktop                         |     7 |      4 | clean  |
| U6   | Minimap                                |     7 |      7 | =      |
| U7   | World map and zone map                 |     7 |      7 | =      |
| U8   | Character and inventory screens        |     7 |      5 | clean  |
| U9   | Quest HUD and quest log                |     6 |      5 | clean  |
| U10  | Chat and shop UI                       |     7 |      5 | clean  |
| U11  | Hints once, the first time; no dev ch… |     7 |      5 | clean  |
| P1   | No placeholder                         |     7 |      6 | clean  |
| P2   | No slop                                |     6 |      5 | clean  |
| P3   | Every seen m² polished; holds up in a… |     6 |      4 | clean  |
| P4   | Physics works                          |     5 |      4 | clean  |
| P5   | Stability                              |     6 |      2 | clean  |
| P6   | Steady frame rate at phone size, no h… |     ? |      ? | ?      |
| P7   | Sanity check of done                   |     4 |      5 | engine |

Totals: the clean room leads on 40, the engine zone on 3, and 11 are level (within a point).
