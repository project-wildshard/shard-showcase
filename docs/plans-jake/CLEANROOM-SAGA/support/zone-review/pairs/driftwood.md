# Driftwood: engine zone against clean room

> Written by: Claude

ZR6 of the [zone review
plan](../../../2026-11-30-opus-zone-review-PLAN.md). Both sides from
their merged reviews: the clean room at `8e44c79`
([review](../cleanroom-driftwood/REVIEW.md)), the engine zone at
`95c2db7` ([review](../wildshard-driftwood/REVIEW.md)). A lead is a gap
of 1 or more.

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
| G Graphics                     |  6.67 |   6.33 | level  |
| W Good zone, content, world    |  6.25 |   5.50 | clean  |
| M Good and fun MMO             |  5.42 |   4.58 | clean  |
| A Well animated, well detailed |  6.25 |   5.38 | clean  |
| U UI and HUD                   |  4.90 |   5.30 | level  |
| P Polished, no slop            |  5.33 |   4.33 | clean  |
| Overall                        |  5.80 |   5.24 | clean  |

## Where the engine zone wins

- **G2 Detail of the zone** (7 against 6): Set dressing is dense at the
  authored sites. The hut has shelves of jars, a map table, a candle,
  trophy plaques and a chest; Maren's counter has rolled maps, cloth and
  crockery.
- **G4 Composition** (6 against 5): The pier draws a straight line from
  the sea to the stairs and the hut on the hill, the roped stairs are a
  strong leading line, and the cove opens on the wreck with a rock arch
  beyond. The mast, waterfall, lookout tower and stone ring each give
  the eye a landmark, and the north rim opens a wide coast view.
- **W7 Non-combat activities** (8 against 7): The zone's best content.
  Three hand-made puzzles (light the beacon with flint; pump the bilge,
  turn the winch and open the strongbox; hold two tide plates, one with
  a washed-up barrel), a one-tap hoverboard, the deck-to-cove zipline,
  15 sea glass, a vista bench and a reef dive chest the native proof
  swam to and surfaced from.
- **W8 Exploring pays** (7 against 6): Sea glass glints on the climbs
  and pays charms at 5, 10 and 15. The map has "?" pins and a PLACES
  count, a "DISCOVERED" toast lands on arrival, FINDS shows trophy
  silhouettes, Maren's Sea Chart changes the live map, and the
  completion card points at the reef, the vista and the missing glass.
- **W10 Built well** (4 against 3): The authored routes read once you
  are on them: rope posts, carved arrow signs, timber stairs and a fork
  with clear legs to lookout, wreck and shrine. The native proof walked
  the stairs, wreck and altar route with no pose or grant writes.
- **M4 Quests, chat and shops work as systems** (6 against 4): Accept,
  track and complete all work: a NEW QUEST toast on first talk, a chip
  that retargets as glyphs land, server-held flags, a completion card
  and a follow-up from Wendell. Chat echoed through the server, and
  buying worked with prerequisites, purse debit and cosmetic equip.
- **M5 Loot and economy** (5 against 4): Kills pay coins (crab 1 to
  Captain 25), harvest gives crab meat, claw and reef shell, the Sailor
  drops the hold key and frees the iron sword, and six goods are a real
  sink: three purchases took the purse from 34 to 2 and changed damage,
  the map and a cosmetic slot.
- **M12 Verdict** (7 against 6): After the Captain, the
  planet-in-the-ring shot and a "Driftwood Isle complete" card with Keep
  Exploring make a satisfying, voluntary stop. A quest built this
  tightly around its terrain makes you want the next zone.
- **A6 NPC models** (7 against 6): Wendell is recognisable at a glance
  (straw hat, white beard, blue-striped shirt, cane), and Maren reads
  separately at her counter with a turquoise cap, white sleeves and
  orange work clothes. Both are on style.
- **U2 Loading screen** (4 against 0): Progress is honest, with START,
  DOWNLOAD and LOAD bars, an elapsed time, an estimate and an exit; on
  the pinned SHA the island art shows blurred behind the panel. It takes
  about 16 s.
- **U3 HUD** (5 against 4): Exploring shows a minimap, one quest chip
  and a coin count; VITALS appears only in combat, and explore, board
  and fight states change the verbs.
- **U7 World map and zone map** (7 against 6): MAP shows the zone in the
  world grid beside Sky Reach, fog that clears as you walk, "?" POI
  pins, quest pins, a PLACES count, a legend and 1x/2x/4x zoom; the Sea
  Chart adds return targets.
- **U10 Chat and shop UI** (5 against 2): In portrait chat is an icon
  that unfolds a compact panel, with a mic button and a one-time hint.
  Maren's Counter lists prices, prerequisites, budget shortfall and
  owned state, then confirms spend and upgrade.

## Where the clean room wins

26 criteria by a point or more. The widest gaps:

- **M2 Levels from kills across clear bands; con colours; grey or yellow
  "!" givers by level** (6 against 0): Levelling from kills is quick and
  clear (level 1 to 3 in 25 seconds, level 7 by about 12 minutes), and
  kills and XP matter to surviving fights. Nameplates show "Lv N", and
  the map shows the band ("Lv 4-6") under each discovered place.
- **W11 Happenings** (6 against 2): Seven happenings in the code each
  carry a timer and a fail line: Storm Front, Ghost Tide, Raid, Feeding
  Frenzy, Low-Tide Treasure, the Flying-Fish Race and Whale Song. In
  play, Feeding Frenzy started without the player and logged its failure
  exactly 100 game seconds later on two attempts, the Ghost Tide
  announces itself while you sail, a storm rolls in with rain and a
  waterspout that throws the Sandpiper, and the tide rises and falls
  with the map saying "tide low".
- **M9 Camera controls** (6 against 2): It meets D35's swap: drawing the
  harpoon (F, or the touch button in both phone layouts) goes to first
  person with a crosshair, a fire button and a barrel swap, and
  holstering returns to third person. The swap is instant and clean, and
  aimed fire at ash hawks worked (8 shots, 1 kill).
- **W6 Combat activities** (6 against 3): Fights have different
  purposes: the starter kill quest, the named-elite hunt, Pip's
  first-kill payouts and a bounty board of 39 creatures with joke
  titles. Feeding Frenzy ran timed gull waves through camp in play, and
  the code adds a two-wave Raid (at camp, Stiltwick, the port or
  Lanternroot) and a three-wave Ghost Tide at night, besides rare
  variants, elites and bosses to hunt.
- **G5 Biomes look distinct** (8 against 6): Every place reads at a
  glance: the sandy camp, the stilt-village shallows, the lighthouse
  rock, the exposed wreck reef, red Emberpeak with ash and embers, the
  jungle ruins of Mossback, the storm-lit glassy Maelstrom Keep, the
  teal coral sea, the dark Shell Dunes, the blue lantern-lit Dry Deep
  and the violet Throne. Shape, colour and light all change, and the Dry
  Deep's roots overhead change the horizon as much as the palette.
- **G6 Effects** (7 against 5): The effects are on style and plentiful:
  a cyan slash arc, whirl and heavy-finisher swooshes, sword trails,
  damage numbers, crab attack lines, water curtains, caustics and
  bubbles. Maw throws tidal rings and bubble bursts, Old Hunger glows
  and floods the arena before a "Stranded" eye phase, ash hawks shed
  embers and a storm throws a waterspout.
- **W2 Zone depth** (8 against 6): It is a big zone: 20 surface places,
  3 sea places and 11 Dry Deep places, bands from 1-3 up to 20, on two
  map layers with a boat, a whirlpool descent and an underwater layer.
  The first places already span a tidal crossing, a wreck you walk into,
  inhabited harbours and a reef you can dive, and the lower layer has
  its own settlements, arenas and threats.
- **M11 World systems and return** (7 against 5): A 15-minute day and
  night cycle (night adds Lost Sailors), storms, and tides that cover
  and expose routes, change the map ("tide low") and open dig spots,
  while events run on their own timers. Reasons to return include shells
  of 40, vistas of 10, bottles, bounty titles, rare variants, tidal
  finds and, after the end, "level 20 echoes of every boss".

## Every criterion

| Id   | Criterion                              | Clean | Engine | Lead   |
|------|----------------------------------------|------:|-------:|--------|
| G1   | Look and feel                          |     7 |      7 | =      |
| G2   | Detail of the zone                     |     6 |      7 | engine |
| G3   | Light and image                        |     7 |      7 | =      |
| G4   | Composition                            |     5 |      6 | engine |
| G5   | Biomes look distinct                   |     8 |      6 | clean  |
| G6   | Effects                                |     7 |      5 | clean  |
| W1   | First five minutes                     |     5 |      5 | =      |
| W2   | Zone depth                             |     8 |      6 | clean  |
| W3   | Zone quests                            |     7 |      6 | clean  |
| W4   | Zone enemies                           |     7 |      6 | clean  |
| W5   | Special bosses                         |     7 |      6 | clean  |
| W6   | Combat activities                      |     6 |      3 | clean  |
| W7   | Non-combat activities                  |     7 |      8 | engine |
| W8   | Exploring pays                         |     6 |      7 | engine |
| W9   | Density and flow, timed over 15 min o… |     5 |      5 | =      |
| W10  | Built well                             |     3 |      4 | engine |
| W11  | Happenings                             |     6 |      2 | clean  |
| W12  | Its own pillars, a signature moment,…  |     8 |      8 | =      |
| M1   | Feels alive like an MMO                |     4 |      3 | clean  |
| M2   | Levels from kills across clear bands;… |     6 |      0 | clean  |
| M3   | A hub                                  |     5 |      5 | =      |
| M4   | Quests, chat and shops work as systems |     4 |      6 | engine |
| M5   | Loot and economy                       |     4 |      5 | engine |
| M6   | Core loop                              |     5 |      5 | =      |
| M7   | Combat is fun                          |     5 |      5 | =      |
| M8   | Movement and mounts                    |     6 |      6 | =      |
| M9   | Camera controls                        |     6 |      2 | clean  |
| M10  | Audio                                  |     7 |      6 | clean  |
| M11  | World systems and return               |     7 |      5 | clean  |
| M12  | Verdict                                |     6 |      7 | engine |
| A1   | Main character model                   |     6 |      4 | clean  |
| A2   | Main character motion                  |     6 |      5 | clean  |
| A3   | Combat animations                      |     7 |      5 | clean  |
| A4   | Enemy models                           |     7 |      7 | =      |
| A5   | Enemy animations                       |     7 |      5 | clean  |
| A6   | NPC models                             |     6 |      7 | engine |
| A7   | NPC animations                         |     4 |      4 | =      |
| A8   | Mounts and creatures                   |     7 |      6 | clean  |
| U1   | Title screen                           |     8 |      6 | clean  |
| U2   | Loading screen                         |     0 |      4 | engine |
| U3   | HUD                                    |     4 |      5 | engine |
| U4   | HUD on the phone                       |     ? |      ? | ?      |
| U5   | HUD on desktop                         |     5 |      4 | clean  |
| U6   | Minimap                                |     7 |      7 | =      |
| U7   | World map and zone map                 |     6 |      7 | engine |
| U8   | Character and inventory screens        |     5 |      5 | =      |
| U9   | Quest HUD and quest log                |     7 |      5 | clean  |
| U10  | Chat and shop UI                       |     2 |      5 | engine |
| U11  | Hints once, the first time; no dev ch… |     5 |      5 | =      |
| P1   | No placeholder                         |     7 |      6 | clean  |
| P2   | No slop                                |     6 |      5 | clean  |
| P3   | Every seen m² polished; holds up in a… |     5 |      4 | clean  |
| P4   | Physics works                          |     4 |      4 | =      |
| P5   | Stability                              |     4 |      2 | clean  |
| P6   | Steady frame rate at phone size, no h… |     ? |      ? | ?      |
| P7   | Sanity check of done                   |     6 |      5 | clean  |

Totals: the clean room leads on 26, the engine zone on 13, and 15 are
level (within a point).
