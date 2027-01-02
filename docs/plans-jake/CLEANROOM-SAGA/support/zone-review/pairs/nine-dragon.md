# Nine Dragon: engine zone against clean room

> Written by: Claude

ZR6 of the [zone review plan](../../../2026-11-30-opus-zone-review-PLAN.md).
Both sides from their merged reviews: the clean room at `aca740f`
([review](../cleanroom-nine-dragon-r3/REVIEW.md)), the engine zone at `ef30ac6`
([review](../wildshard-nine-dragon/REVIEW.md)). A lead is a gap of 1 or more.

**The clean room wins on almost everything, 7.27 to 3.00.** After
its V2.5 build (round 3) it leads on 52 criteria. The engine zone's
review played very little of it: it does not play under `wildshard dev`
and on staging its content was thin, so its W, M and A scores sit near
2. It keeps one row, audio coverage (M10, 7 against 6). The clean room's
weak spots are snags and collision (P4, 5) and the way up, which is not
shown (W10, 6).

## By category

| Category                       | Clean | Engine | Lead   |
|--------------------------------|------:|-------:|--------|
| G Graphics                     |  7.67 |   5.83 | clean  |
| W Good zone, content, world    |  7.83 |   2.25 | clean  |
| M Good and fun MMO             |  7.42 |   2.25 | clean  |
| A Well animated, well detailed |  7.00 |   1.71 | clean  |
| U UI and HUD                   |  7.20 |   3.30 | clean  |
| P Polished, no slop            |  6.50 |   2.67 | clean  |
| Overall                        |  7.27 |   3.00 | clean  |

## Where the engine zone wins

- **M10 Audio** (7 against 6): Coverage only (the sound is `?` until Jake listens), and it is broad: market, Well and fight music slots, two ambience beds with a distance crossfade, a positional lantern hum, a gust chime by the Well, footsteps by surface (wood, metal, stone), Jian swing, heavy and surface hits, five Fei Zhua cues (fire, bite, reel, dock, zip), and chunk, death and pickup stings.

## Where the clean room wins

52 criteria by a point or more. The widest gaps:

- **W3 Zone quests** (8 against 0): The best writing here is in the quests. Each has a human reason, a job that differs, and an answer the city keeps: the thief goes down to face the woman he robbed, and she asks if he has eaten.
- **W4 Zone enemies** (8 against 0): About fifteen kinds were fought: cleavers, runners, dockers, toll gun, spear, rifle, twin knives, dash sword, batons, shields, sergeants, drones. They ask for different answers, and elites stand as soft gates.
- **W5 Special bosses** (8 against 0): Each head has his own rule and his own room. Kang must be stood still against, the Rail King is fought on a moving train, Luk swings two cans and then the bare pole, Wu makes you watch your heels on live stripes, Lady Sung reads honest blows.
- **M6 Core loop** (8 against 0): A clean run goes from arrival to a train-roof boss and a bag of loot in 15 minutes, and each mission level brings a new move. The merger was level 2 with 'Rising Cut' after the first mission.
- **W6 Combat activities** (7 against 0): There is real variety: street camps, holding a doorway beside Kang against fourteen, seven men on a net over a temple, a clock to take back before the hour, a train compartment, a timed night shift, gangs on the Work board.
- **M3 A hub** (8 against 1): Dragon Gate Square has smith, tailor, food, tea, dice, cards, board, givers, a viewpoint and a travel stop in one readable ring, and it is the best-looking place in the game. In one short walk you can eat, hear the elder and take a story.
- **M5 Loot and economy** (7 against 0): Small honest numbers, up arrows, better gear put on for you, scrap that feeds 'Improve', and fittings that trade one habit for another. The 72-coin bow is worth wanting, because you can try it first.
- **M7 Combat is fun** (8 against 1): Named blows, a ring that turns blue when to press, off-screen arrows, then Counter, Throw and Finish. Bosses teach in short sentences, and hook, throw and bow mix in.

## Every criterion

| Id   | Criterion                              | Clean | Engine | Lead   |
|------|----------------------------------------|------:|-------:|--------|
| G1   | Look and feel                          |     9 |      6 | clean  |
| G2   | Detail of the zone                     |     8 |      6 | clean  |
| G3   | Light and image                        |     8 |      7 | clean  |
| G4   | Composition                            |     6 |      5 | clean  |
| G5   | Biomes look distinct                   |     8 |      5 | clean  |
| G6   | Effects                                |     7 |      6 | clean  |
| W1   | First five minutes                     |     8 |      4 | clean  |
| W2   | Zone depth                             |     9 |      3 | clean  |
| W3   | Zone quests                            |     8 |      0 | clean  |
| W4   | Zone enemies                           |     8 |      0 | clean  |
| W5   | Special bosses                         |     8 |      0 | clean  |
| W6   | Combat activities                      |     7 |      0 | clean  |
| W7   | Non-combat activities                  |     9 |      5 | clean  |
| W8   | Exploring pays                         |     8 |      2 | clean  |
| W9   | Density and flow, timed over 15 min o… |     8 |      3 | clean  |
| W10  | Built well                             |     6 |      4 | clean  |
| W11  | Happenings                             |     6 |      0 | clean  |
| W12  | Its own pillars, a signature moment,…  |     9 |      6 | clean  |
| M1   | Feels alive like an MMO                |     7 |      4 | clean  |
| M2   | Levels from kills across clear bands;… |     6 |      0 | clean  |
| M3   | A hub                                  |     8 |      1 | clean  |
| M4   | Quests, chat and shops work as systems |     7 |      2 | clean  |
| M5   | Loot and economy                       |     7 |      0 | clean  |
| M6   | Core loop                              |     8 |      0 | clean  |
| M7   | Combat is fun                          |     8 |      1 | clean  |
| M8   | Movement and mounts                    |     9 |      6 | clean  |
| M9   | Camera controls                        |     8 |      2 | clean  |
| M10  | Audio                                  |     6 |      7 | engine |
| M11  | World systems and return               |     7 |      2 | clean  |
| M12  | Verdict                                |     8 |      2 | clean  |
| A1   | Main character model                   |     8 |      1 | clean  |
| A2   | Main character motion                  |     7 |      ? | ?      |
| A3   | Combat animations                      |     7 |      2 | clean  |
| A4   | Enemy models                           |     7 |      0 | clean  |
| A5   | Enemy animations                       |     7 |      0 | clean  |
| A6   | NPC models                             |     6 |      5 | clean  |
| A7   | NPC animations                         |     7 |      1 | clean  |
| A8   | Mounts and creatures                   |     7 |      3 | clean  |
| U1   | Title screen                           |     9 |      4 | clean  |
| U2   | Loading screen                         |     8 |      4 | clean  |
| U3   | HUD                                    |     7 |      5 | clean  |
| U4   | HUD on the phone                       |     ? |      ? | ?      |
| U5   | HUD on desktop                         |     7 |      3 | clean  |
| U6   | Minimap                                |     6 |      4 | clean  |
| U7   | World map and zone map                 |     7 |      4 | clean  |
| U8   | Character and inventory screens        |     8 |      3 | clean  |
| U9   | Quest HUD and quest log                |     6 |      0 | clean  |
| U10  | Chat and shop UI                       |     7 |      3 | clean  |
| U11  | Hints once, the first time; no dev ch… |     7 |      3 | clean  |
| P1   | No placeholder                         |     7 |      2 | clean  |
| P2   | No slop                                |     7 |      3 | clean  |
| P3   | Every seen m² polished; holds up in a… |     6 |      3 | clean  |
| P4   | Physics works                          |     5 |      4 | clean  |
| P5   | Stability                              |     8 |      3 | clean  |
| P6   | Steady frame rate at phone size, no h… |     ? |      ? | ?      |
| P7   | Sanity check of done                   |     6 |      1 | clean  |

Totals: the clean room leads on 52, the engine zone on 1, and 0 are level (within a point).
