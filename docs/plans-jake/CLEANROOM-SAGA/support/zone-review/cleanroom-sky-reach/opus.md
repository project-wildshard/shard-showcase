# Zone review: Sky Reach (clean room), opus draft

> Written by: Claude (Opus 5.5 reviewer lane)

- **Zone:** Sky Reach
- **Side:** clean room
- **Repo:** `/Users/raynos/projects/game-demos/sky-reach-clean-room`
- **SHA:** `7dfbbcf8ca594e8c840821921ae095557d98b773` (`origin/main`;
  `git status -sb` was `## main...origin/main`, clean, level with
  origin). The eight commits after `2b9ea44` touch only the media kit,
  so the media library frames show this build.
- **Author:** opus
- **Date:** 2026-11-30 to 2026-12-01
- **Launch:**
  - `git archive 7dfbbcf | tar -x -C tmp/zone-review/sky-reach-cleanroom-opus/src`,
    `ln -s <repo>/node_modules`: worked.
  - `npx vite build` then `npx vite preview --port 5240 --strictPort`:
    worked (5.7 MB JS, 2.1 MB gzip).
  - Browser: `agent-browser --session zr-sky-reach-cleanroom-opus`,
    at 402×874 (DPR 1, then 2), 874×402 and 1440×900. `?touch`
    forces the touch HUD, and `?continue` loads a save.
  - Bots: my own page helpers (`hand.js` in scratch: a notice logger
    and "thumb on the stick toward the marker") for the first 15
    minutes. Then the repo's `tools/playtest/bot.js`, plus its saves
    `gale_heights.json` (L10) and `mq10_start.json` (L12), handled the
    walks. All of it worked, except that `bot.js` stuck for 90 s at
    the Sunken Belfry glide stage, so I teleported to the Storm Crown.
  - Server and browser stopped at the end.

Paths: `S/` = `tmp/zone-review/sky-reach-cleanroom-opus/shots/` in
this repo. `M/` =
`/Users/raynos/projects/game-demos/sky-reach-clean-room/docs/media/`.
The notice log of the first 14 minutes is
`tmp/zone-review/sky-reach-cleanroom-opus/nlog-first15.txt`.

## Play log (short)

- 0:00: New game from the title (portrait, touch HUD). Oda's dialog is
  witty and quick. 4 Cragrams hit at once by the first gate.
- 1:07: Knocked off the first rope bridge by Zephyrling puffs. "The
  clouds caught you" fee, back at Westgate.
- 3:13: Killed by three L2 Zephyrlings at Orchard Steps (L1, fan
  only).
- 3:43: Kitewick discovered; shrine attuned. 3:58: L2, quest 1 done.
- 4:44: Merchant Balloon happening (timer 3:00). 5:00: gust vent to
  Goatfell (a good toy).
- 6:00 and 8:05: killed at Goatfell, once by **Old Butterhorn (elite
  L4) standing at the vent landing on the L2 quest route**. Falls at
  7:12, 9:44, 10:03, 10:26 and 13:43.
- 9:35: 2 windglass from 3 Zephyrling kills. 11:43: bought the Pruning
  Glaive and sold a horn at Ilse's shop. 13:10: visited the balloon.
- 14:00: windglass 2/5, so I granted 3 by dev to see the board. Tam
  gives the board, and the board, glow bridge, wind river and Windfall
  all worked (fast and pretty).
- Mid band (L5, desktop): beat Old Butterhorn, who dropped a named fan.
- High band (L10 save): rode Old Mossback. The bot killed Galecaller
  (elite, L10). I died to a Gunner and a rare Deadeye shooting from a
  ledge.
- Boss (L12 save): Vane phase 1 in melee went to 50 %. In phase 2 he
  withdraws and you shoot Zephra's three chain-locks. The **"Mossback
  Sings" happening card popped up over the middle of the screen during
  the boss**. I fell off the Crown twice and the fight fully reset;
  victory not reached by me. The victory screen is from
  `M/hud/victory-p.jpg`.

## Scores

### G: Graphics (6.0, 0 `?`)

| Id | Score | Criterion                          |
|----|------:|------------------------------------|
| G1 |     7 | Look and feel, wow                 |
| G2 |     6 | Detail of the zone                 |
| G3 |     6 | Light and image                    |
| G4 |     5 | Composition                        |
| G5 |     6 | Biomes distinct                    |
| G6 |     6 | Effects                            |

- **G1, 7.** *Strength:* a coherent storybook look: a golden hour that
  never ends, warm pink stone, lime grass, and cyan wind as the one
  cool accent. The title frame (a whole cube of islands over a cloud
  sea) is a real wow, and Kitewick reads as a lived-in toy village.
  *Weakness:* it is flat-shaded low-poly with simple forms, closer to
  a polished indie toy than Wind Waker detail. Frequent bloom and haze
  whiteouts flatten frames, and a halftone dither shows on near
  occluders. *Evidence:* `S/p-title.png`, `S/p-start.png`,
  `M/golden/the-whole-reach.jpg`, `S/p-goatfell1.png` (dither).
- **G2, 6.** *Strength:* Kitewick is dense, with bunting, stalls,
  lamps, window boxes and kites. Islands carry trees, flowers and
  grass, the keels have strata, and the Cinder Gull is a rich asset.
  *Weakness:* many props are plain extruded blocks: glow-bridge pylons
  (white boxes with pyramids), Storm Crown pillars, the merchant
  balloon's basket (a flat brown box) and a box-built crossbow. Wilder
  islands are sparse up close. *Evidence:* `S/p-balloon.png`,
  `S/p-board4.png`, `S/p-crown1.png`, `S/d-fp1.png`,
  `M/golden/cinder-gull.jpg`.
- **G3, 6.** *Strength:* a low sun, soft shadows, height fog and
  bloom; nothing is ever black, as the spec asks. Shadows ground the
  village well from above. *Weakness:* the image often washes out:
  white bloom on bridges and hits, and cloud haze that greys the
  frame. The Storm Crown's storm is the same pink, so light barely
  marks the finale. *Evidence:* `S/p-bridge6.png`, `S/d-elite2.png`,
  `S/orbit-board.jpg`, `M/golden/storm-crown.jpg`.
- **G4, 5.** *Strength:* the composed shots are lovely: title, vistas,
  Goatfell's view to Kitewick, and Mossback crossing the sky.
  *Weakness:*
  in play the camera often sits behind or inside near occluders
  (pillars, masts, eaves, rocks) that fill half the frame. The media
  captions admit the same ("near rocks fill half the frame").
  *Evidence:* `S/p-deadeye1.png`, `S/p-gale2.png`, `S/d-windfall.png`,
  `M/combat/gull-crew.jpg`, `M/golden/README.md` (Weak: lines).
- **G5, 6.** *Strength:* altitude bands give each part its own read:
  lantern Underglow, green road isles, pink-snow pines on the Gale
  Heights, the stone ring of the Storm Crown, the Rootvault cave and
  the Gull's decks. *Weakness:* one warm pink grade covers everything,
  so bands differ more by props than by light or palette. Many filler
  isles are the same mesa shape. *Evidence:* `M/zone/lanternwood.jpg`,
  `M/golden/galespine.jpg`, `M/golden/rootvault-heart.jpg`,
  `S/p-crown1.png`.
- **G6, 6.** *Strength:* visible wind ribbons everywhere, a board
  trail, fan swirl rings, damage numbers, dust on kills, and updraft
  columns that read from afar. *Weakness:* hit flashes and dust
  white-out the target (Old Butterhorn, Grask and the Warden all
  vanish into them). There is little water or fire work. *Evidence:*
  `S/p-zfight1.png`, `S/d-elite2.png`, `M/combat/bosun-grask.jpg`,
  `M/combat/the-echoing-warden.jpg`.

### W: Good zone, content, world (6.5, 0 `?`)

| Id  | Score | Criterion                          |
|-----|------:|------------------------------------|
| W1  |     5 | First five minutes                 |
| W2  |     8 | Zone depth                         |
| W3  |     7 | Zone quests                        |
| W4  |     7 | Zone enemies                       |
| W5  |     6 | Special bosses                     |
| W6  |     6 | Combat activities                  |
| W7  |     8 | Non-combat activities              |
| W8  |     6 | Exploring pays                     |
| W9  |     5 | Density and flow (timed)           |
| W10 |     5 | Built well, clean traversal        |
| W11 |     7 | Happenings                         |
| W12 |     8 | Pillars, signature moment          |

- **W1, 5.** *Strength:* a strong hook: a title over the live world, a
  funny marshal, rope bridges over a long drop, and Kitewick revealed
  at 3:43. The way is always marked, down to "Rope bridge to Orchard
  Steps". *Weakness:* it is hostile at once: 4 Cragrams at the gate,
  Zephyrlings that blow you off the first bridge, and a death at 3:13
  at L1. In 5 minutes I had 1 fall and 1 death. *Evidence:*
  `S/p-fight1a.png`, `S/p-dive1.png`, `S/p-orchard2.png`,
  `nlog-first15.txt`.
- **W2, 8.** *Strength:* about 50 named places across four altitude
  bands. Two mini dungeons (the Rootvault keel and the flying Cinder
  Gull), a sky whale you ride, and levels 1–12 with content in every
  band. *Weakness:* some filler isles are interchangeable mesas. The
  whole cube is the same warm hour, so variety rests on layout.
  *Evidence:* `M/zone/README.md` (53 places), `S/p-ride.png`,
  `M/golden/the-whole-reach.jpg`.
- **W3, 7.** *Strength:* a 10-quest main line with 4–5 steps each, a
  story (the stolen wind, Vane Harrow, freeing Zephra) and an
  epilogue. 10 side quests have givers, reasons and rewards, and the
  dialog writing is genuinely charming. *Weakness:* the windglass step
  is a grind that depends on drops (2/5 after 14 minutes). The final
  step's "Free Zephra" is tagged optional but gates Vane's return.
  *Evidence:* `S/p-dialog1.png`, `S/p-menu-Quests.png`,
  `M/hud/quests-d.jpg`, `src/game/data/quests.ts` (mq01–mq10,
  10 `sq_`).
- **W4, 7.** *Strength:* 12 enemy types, each with a named rare
  (Gleamling, Deadeye and others), plus 11 named elites placed as soft
  gates. Rares get gold plates. *Weakness:* Old Butterhorn (L4) stands
  on the L2 main-quest path at the Goatfell vent landing and killed me
  in seconds. The pirate crews are clones of one humanoid.
  *Evidence:* `S/p-gf-1.png`, `S/p-gale2.png`,
  `M/combat/gull-crew.jpg`, `src/game/data/enemies.ts:660-685`.
- **W5, 6.** *Strength:* four bosses with phases and arenas
  (Keelwarden, Grask, Vane, Zephra), boss bars, and elite "wardens"
  holding shrines. The finale is a real set piece: Vane withdraws and
  you shoot Zephra free. *Weakness:* the Mossback happening card fired
  over the middle of the screen mid-boss. A fall resets the whole
  fight. Grask is lost in his flash and Zephra "reads as a wash of
  light" (media caption). *Evidence:* `S/p-vane0.png`,
  `S/p-vane4.png`, `S/p-zephra1.png`, `S/p-zephra4.png`,
  `M/combat/zephra.jpg`.
- **W6, 6.** *Strength:* 13 bounties (hunts for rares by name, culls),
  Kite Raid with bronze, silver and gold tiers, shrine wardens, and
  ship decks fought deck by deck. *Weakness:* there are no arenas or
  wave fights beyond these, and most fights are the same open-field
  brawl. *Evidence:* `M/hud/bounty-board-p.jpg`,
  `M/features/kite-raid-p.jpg`, `M/combat/gull-crew.jpg`.
- **W7, 8.** *Strength:* the zone's best part. A hoverboard, wind
  rivers (about 25 m/s), updrafts, gust vents, glow bridges, ferries,
  a windskiff, riding Old Mossback, and a dive-and-catch. There is
  also a spyglass vista quest, 30 wind chimes and Starfall catching.
  *Weakness:* the board unlocks only after a grindy step, and on
  ground it snagged on stalls. *Evidence:* `S/p-vent7.png`,
  `S/p-river1.png`, `S/p-board4.png`, `S/p-ride.png`,
  `M/features/README.md`.
- **W8, 6.** *Strength:* 30 hidden wind chimes (with a side quest
  that hints them), treasure caches, vistas, discovery banners, and a
  map that keeps undiscovered isles dashed. Elites drop named gear.
  *Weakness:* I found no secret by chance in my play. Caches give
  generic materials. *Evidence:* `M/features/treasure-cache.jpg`,
  `M/features/wind-chime.jpg`, `S/p-menu-Map.png`.
- **W9, 5.** *Strength:* interactions came every 1–2 minutes (talk,
  fight, vent, shop, happening), and discovery banners land on arrival.
  *Weakness:* the notices thinned to one per ~60–140 s outside fights,
  with a 334 s stretch of nothing new (death loops). There was no set
  piece in 14 minutes. Deaths and falls broke the ebb and flow.
  *Evidence:* W9 table below, `nlog-first15.txt`.
- **W10, 5.** *Strength:* roads and bridges lead to named places. The
  marker routes "via" legs (rope, vent, river, glide) and reroutes
  after a fall ("Glide down to Fisher's Cove"). *Weakness:* there are
  no rails on rope bridges or arena rims, and falls cost long walks
  back. I snagged on the balloon basket (Bartleby is reachable only
  from the side), and the bot stuck 90 s at the Belfry glide stage.
  NEXT.md lists no way home from the Crown and the Gale Road passing
  through `meadow_rise`. *Evidence:* `S/p-balloon.png`,
  `S/p-dive2.png`, `NEXT.md` (Feel, World).
- **W11, 7.** *Strength:* four happenings (Merchant Balloon, Kite
  Raid, Starfall, Mossback Sings), each with a timer, a fail by
  timeout and a card. Kite Raid has tiers, and the view code draws
  them from afar. *Weakness:* the card sits in the middle of the frame
  (the Starfall clip caption says so too) and fires during a boss. The
  balloon "rare goods" is one Major Tonic. *Evidence:* `S/p-vent4.png`,
  `S/p-zephra1.png`, `S/p-balloon-shop.png`, `M/clips/README.md`.
- **W12, 8.** *Strength:* clear pillars carried through: the wind is a
  road, falling is the danger, a whale with an island on its back, and
  a pirate sky ship. It has Castle in the Sky charm, and Mossback
  crossing behind Kitewick is a signature frame. *Weakness:* "falling
  is the danger" currently reads as punishment more than thrill in
  the first hour. *Evidence:* `S/p-board3.png`,
  `M/golden/old-mossback.jpg`, `M/golden/cinder-gull.jpg`.

### M: Good and fun MMO (5.3, 0 `?`)

| Id  | Score | Criterion                          |
|-----|------:|------------------------------------|
| M1  |     3 | Feels alive like an MMO            |
| M2  |     5 | Levels, bands, con colours         |
| M3  |     8 | A hub                              |
| M4  |     6 | Quests, chat, shops as systems     |
| M5  |     6 | Loot and economy                   |
| M6  |     4 | Core loop, 15 min payoff           |
| M7  |     4 | Combat fun and fair                |
| M8  |     7 | Movement and mounts                |
| M9  |     5 | Camera controls (D35)              |
| M10 |     6 | Audio (coverage only)              |
| M11 |     4 | World systems and return           |
| M12 |     5 | Verdict: play another zone?        |

- **M1, 3.** *Strength:* the sky moves: kites, Mossback swimming
  across, happenings that start without you, and NPCs who turn to look
  and wave the first time. *Weakness:* the 16 NPCs stand on one spot
  forever, with no routines, no townsfolk crowd, no other adventurers
  and no chat. Kitewick feels like a set, not a town.
  *Evidence:* `S/p-ilse.png`, `S/p-kitewick1.png`,
  `src/world/npcs.ts:1-4, 101-111`.
- **M2, 5.** *Strength:* levels 1–12 from kills and quests, a level on
  every nameplate, rare and elite plate styles, gear and shop stock
  gated by level, and "!" and "?" pins on the map. *Weakness:* there
  are no con colours and no grey or yellow "!" givers by level; the
  plate class is only rank. *Evidence:* `S/p-gale2.png`,
  `S/p-shop.png`, `src/hud/hud.ts:812-819`,
  `src/hud/menus.ts:2282-2296`.
- **M3, 8.** *Strength:* Kitewick is a proper hub: the Reeve, Tam the
  board-wright (shop), Ilse the fan-maker (shop), Wick's bounty board,
  Ora and Dell with side quests, Corwin the dockmaster, a wind shrine
  and a visiting merchant balloon. *Weakness:* the NPCs are static, and
  the balloon merchant is hard to reach and stocks one item.
  *Evidence:* `S/p-tam.png`, `S/p-shop.png`, `M/hud/bounty-board-p.jpg`,
  `S/p-bartleby.png`.
- **M4, 6.** *Strength:* accept, track, step and turn-in all worked
  (Oda, Maren, Tam), and buy, sell and equip worked with stat
  comparisons. *Weakness:* there is no chat system at all (only
  "Chat" lines in NPC dialog). Selling is one item per tap, and the
  sell list offers quest windglass. *Evidence:* `S/p-shop-detail.png`,
  `S/p-shop-bought.png`, `S/p-shop-sell.png`, `S/p-bag-item.png`.
- **M5, 6.** *Strength:* marks drop from kills, sinks are shops plus
  death and cloud fees, materials sell, and an elite dropped a named
  Hornrib Fan. A 23-mark glaive was a real upgrade (+1.6 power).
  *Weakness:* loot is mostly marks and horns. The long sink is thin
  (2,000+ marks idle in the L10 save), and the "rare goods" balloon
  sells one tonic. *Evidence:* `S/p-shop-bought.png`,
  `S/d-elite4.png`, `S/p-gh-start.png` (2,152 marks).
- **M6, 4.** *Strength:* the loop exists: kill, level, buy a better
  weapon, and unlock the board, which opens the sky. *Weakness:* my
  15-minute session ended stuck at windglass 2/5 after 4 deaths and 6
  falls, with no payoff. NEXT.md says the bot needed dev tonics in the
  same places. *Evidence:* `nlog-first15.txt`, `NEXT.md` ("died about
  ten times").
- **M7, 4.** *Strength:* telegraphs exist (inflate, arc, line and
  circle), a melee token system caps divers, and knock-offs make edges
  matter. Swings land with numbers and stagger. *Weakness:* in play I
  faced 4 Cragrams, then 3 ranged Zephyrlings, then 4 deckhands at
  once. Kiting flyers blast a melee-only L1 off bridges, flashes hide
  targets, and ledge gunners killed a L10. *Evidence:*
  `S/p-fight1b.png`,
  `S/p-zeph3.png`, `S/p-deadeye1.png`, `M/combat/gull-crew.jpg`,
  `src/game/data/enemies.ts:279-297`.
- **M8, 7.** *Strength:* sprint, jump, dodge, a board that rides wind
  rivers at about 25 m/s, updrafts that throw you, a dive you can
  steer and catch, and riding Mossback. Getting across is fun.
  *Weakness:* climbing slopes runs at half speed (NEXT.md). I snagged
  on props on foot and on the board, and edges have no forgiveness.
  *Evidence:* `S/p-river1.png`, `S/p-vent7.png`, `S/p-dive1.png`,
  `S/p-ride.png`.
- **M9, 5.** *Strength:* D35 holds: third person, first person when a
  ranged weapon is drawn (X), melee always third person, and a nice
  dialog camera. Look, aim and acceleration settings and gyro aiming
  are there. *Weakness:* right-click aim is a hold (`inp.held('aim')`),
  not a toggle. The camera often sits in walls or behind pillars, and
  in first person it faced a flat wall at the Gale Shrine.
  *Evidence:* `S/d-fp1.png`, `S/p-gale2.png`, `S/p-dialog1.png`,
  `src/player/player.ts:1012`.
- **M10, 6.** *Strength:* coverage is wide: 10 music moods (title,
  explore, village, heights, flight, underglow, dungeon, combat, boss,
  victory), 92 synthesized SFX recipes bound to about 25 game events,
  and wind, board and dive ambience beds. *Weakness:* everything is
  synthesized in code with no recorded samples. There is no per-island
  ambience beyond wind. The sound itself is unheard (`?` until Jake
  listens). *Evidence:* `src/core/audio/music/score.ts:260-345`,
  `src/core/audio/sfx.ts`, `src/core/audio/beds.ts`.
- **M11, 4.** *Strength:* reasons to return exist: timed happenings,
  bounties that refresh, 30 wind chimes and caches. *Weakness:* there
  is no day and night and no weather (by spec, a golden hour forever),
  so the world never changes on its own, and there is no meta clock or
  resets. *Evidence:* `M/README.md` ("What is not here yet"),
  `src/game/data/quests.ts:941+`.
- **M12, 5.** *Strength:* the board and the sky roads make me want to
  see the next zone's traversal, and the writing has charm. *Weakness:*
  the first hour's deaths, falls and a final boss that resets on a
  fall would stop most players before the payoff. *Evidence:* the play
  log above.

### A: Well animated, well detailed (5.6, 0 `?`)

| Id | Score | Criterion                          |
|----|------:|------------------------------------|
| A1 |     6 | Main character model               |
| A2 |     5 | Main character motion              |
| A3 |     6 | Combat animations                  |
| A4 |     6 | Enemy models                       |
| A5 |     6 | Enemy animations                   |
| A6 |     6 | NPC models                         |
| A7 |     4 | NPC animations                     |
| A8 |     6 | Mounts and creatures               |

- **A1, 6.** *Strength:* a readable chibi hero: big eyes, blush, red
  scarf, goggles, and gear that shows on the back (fan, glaive,
  crossbow), all on style. *Weakness:* blocky limbs with little
  detail. The glaive shaft passes through her head, and she clipped
  into Tam. *Evidence:* `S/p-gh-start.png`, `S/p-glaive.png`,
  `S/p-board-hint.png`.
- **A2, 5.** *Strength:* distinct poses for running, the board
  stance, the spread-eagle dive and a knock-down. *Weakness:* slopes
  halve speed. Starts, stops and turns were not seen as polished in
  stills, and clipping shows through props and NPCs.
  *Evidence:* `S/p-bridge4.png`, `S/p-dive1.png`, `S/p-orchard2.png`,
  `NEXT.md` (Feel).
- **A3, 6.** *Strength:* swings with arcs, trails and swirl rings,
  damage numbers, stagger, and a hit-stop in the game loop (`hitStop`).
  *Weakness:* the hit flash is a white bloom that hides the target, and
  big swings read as effects more than body weight. *Evidence:*
  `S/p-zfight1.png`, `S/d-elite2.png`, `M/combat/the-gust.jpg`.
- **A4, 6.** *Strength:* distinct silhouettes: fluffy horned Cragrams,
  cloud-puff Zephyrlings, the stone Keelwarden with crystal spikes,
  rays, crows, and a pirate captain with a giant fan. *Weakness:*
  simple forms, and the crews are clones. Flyers fill the lens or
  vanish when engaged (media note). *Evidence:* `S/p-zfight1.png`,
  `M/combat/the-keelwarden.jpg`, `S/p-vane0.png`,
  `M/combat/gull-crew.jpg`.
- **A5, 6.** *Strength:* states I observed: idle, wander, chase,
  strafe, windup with a telegraph, attack, recover, stagger, flee,
  dying. Vane has withdraw and return specials. *Weakness:* motion is
  hard to read through flashes and dust, and a Cragram stood on top of
  a pillar mid-fight. *Evidence:* the enemy state dumps in my play,
  `M/hud/combat-d.jpg`, `S/p-vane4.png`.
- **A6, 6.** *Strength:* 16 named NPCs from one humanoid kit, each
  with its own hat, hair, apron, beard or goggles, recognisable and on
  style. *Weakness:* all share one body and face, and the proportions
  are samey. *Evidence:* `S/p-dialog1.png`, `S/p-ilse.png`,
  `src/world/npcs.ts:12-28`.
- **A7, 4.** *Strength:* idle, a talk animation, turning to face you
  and a first-time wave. *Weakness:* no routines and no reactions to
  fights or happenings; every NPC stands on one spot.
  *Evidence:* `src/world/npcs.ts:77-111`, `S/p-kitewick1.png`.
- **A8, 6.** *Strength:* a fun hoverboard with a cyan trail, and Old
  Mossback is a lovable big set-piece creature you can ride.
  *Weakness:* Mossback is a smooth capsule with dots and a simple face,
  and the board is a plank. *Evidence:* `M/golden/old-mossback.jpg`,
  `S/p-board3.png`.

### U: UI and HUD (6.0, 1 `?`)

| Id  | Score | Criterion                          |
|-----|------:|------------------------------------|
| U1  |     8 | Title screen                       |
| U2  |     1 | Loading screen                     |
| U3  |     5 | HUD minimal                        |
| U4  |     ? | HUD on the phone                   |
| U5  |     6 | HUD on desktop                     |
| U6  |     6 | Minimap                            |
| U7  |     8 | World and zone map                 |
| U8  |     8 | Character and inventory            |
| U9  |     7 | Quest HUD and log                  |
| U10 |     4 | Chat and shop UI                   |
| U11 |     7 | Hints once, no dev chrome          |

- **U1, 8.** *Strength:* a serif "Sky Reach" over the live drifting
  world, a one-line tagline, and one gold button. It sets the tone at
  once, and the start is clean. *Weakness:* there is no audio or
  settings entry on the title, and the tagline sits over busy
  islands. *Evidence:* `S/p-title.png`, `M/hud/title-d.jpg`.
- **U2, 1.** *Strength:* the page background is a peach that matches
  the palette, so there is no white flash. *Weakness:* there is no
  loading screen; a 2 MB gzip bundle on a phone shows a flat peach
  fill until the title. *Evidence:* `index.html` (background
  `#f3b98a`, no loader), no "loading" in `src/`, `S/p-loading.png`.
- **U3, 5.** *Strength:* clean chips, one tracker that shows the next
  leg, and an attack button that changes by context. *Weakness:* the HP
  bar is permanent, a happening card stacks under the tracker, up to 4
  toasts pile mid-left, and level, discovery and happening cards take
  the centre. The "Talk" prompt stayed mid-screen during a fight.
  *Evidence:* `S/p-board1.png`, `S/p-fight1a.png`, `S/p-zfight1.png`.
- **U4, ?.** *Seen:* separate portrait and landscape layouts, a
  joystick on the left and a thumb cluster on the right. The cluster
  grows and changes by context (board, swap, boost, aim), so buttons
  move. In landscape the marker overlaps the HP bar. *Not measured:*
  touch feel on a real iPhone (rubric). *Evidence:* `S/p-start.png`,
  `S/l-windfall.png`, `S/p-gh-start.png`, `M/hud/combat-l.jpg`.
- **U5, 6.** *Strength:* a desktop action bar with keybinds (LMB, Q,
  Shift, Space, R, X, 1), HP above it, the minimap and tracker top
  right, and keybind hints in menus. *Weakness:* it is lean, not a full
  GW2 or Black Desert HUD: no target frame, no buffs, no chat, no
  party. *Evidence:* `S/d-windfall.png`, `M/hud/combat-d.jpg`,
  `M/hud/map-d.jpg`.
- **U6, 6.** *Strength:* a round minimap with islands as blobs,
  undiscovered isles dashed, and markers and shrines shown.
  *Weakness:* blobs with no altitude cue are hard to read in a
  vertical zone, and it shows no enemies or quest-giver icons up
  close. *Evidence:* `S/p-start.png`, `S/p-ride.png`.
- **U7, 8.** *Strength:* a parchment map with fog, "!" and "?" pins,
  shrines, a legend by altitude, band filters, zoom and recenter. On
  desktop it adds a shrine list with distances, so you can plan a
  route. *Weakness:* labels clip at the edge (Westgate) and sit under
  the player arrow, and the bands are hard to tell apart.
  *Evidence:* `S/p-menu-Map.png`, `M/hud/map-d.jpg`.
- **U8, 8.** *Strength:* clear equip slots, a filtered pack, stat
  comparisons with up and down arrows, flavour text and one-tap equip.
  The character sheet lists offence and defence plainly. *Weakness:* a
  40-slot grid of empty boxes early on, and no paper-doll view of the
  hero. *Evidence:* `S/p-bag.png`, `S/p-bag-item.png`,
  `S/p-menu-Character.png`.
- **U9, 7.** *Strength:* the tracker always says the next step and
  the way to it ("Gust vent to Goatfell", "Glide down to Fisher's
  Cove"). The log shows steps, rewards and tracking. *Weakness:* the
  tracker and its count disagreed with the log once ("0/5" against
  "2/4" steps), and "Free Zephra" is shown as optional though it gates
  the boss. *Evidence:* `S/p-walk2.png`, `S/p-menu-Quests.png`,
  `M/hud/quests-d.jpg`, `S/p-vane0.png`.
- **U10, 4.** *Strength:* the shop is good: buy and sell tabs, compare,
  price and stock "at level 3". *Weakness:* there is no chat at all, no
  icon and no badge. Selling is one item per tap, with no "sell junk".
  *Evidence:* `S/p-shop.png`, `S/p-shop-bought.png`,
  `S/p-shop-sell.png`.
- **U11, 7.** *Strength:* one-line hints at the moment of need ("Cyan
  bridges carry only boards…"), a glowing ring on the new board
  button, and no dev chrome visible to players. *Weakness:* the hints
  land in the stacked toast pile and are easy to miss.
  *Evidence:* `S/p-board1.png`, `S/p-board-hint.png`.

### P: Polished, no slop (5.8, 1 `?`)

| Id | Score | Criterion                          |
|----|------:|------------------------------------|
| P1 |     6 | No placeholder                     |
| P2 |     6 | No slop                            |
| P3 |     7 | Holds up in a 360° orbit           |
| P4 |     5 | Physics works                      |
| P5 |     7 | Stability                          |
| P6 |     ? | Frame rate at phone size           |
| P7 |     4 | Sanity check of done               |

- **P1, 6.** *Strength:* no grey boxes, grid floors or stencils; all of
  it is coloured and on palette. *Weakness:* plain blocks stand in for
  props: the balloon basket, glow-bridge pylons, Storm Crown pillars
  and a box-built crossbow. *Evidence:* `S/p-balloon.png`,
  `S/p-board4.png`, `S/d-fp1.png`.
- **P2, 6.** *Strength:* one style throughout; the menus and the world
  feel like one game. *Weakness:* things that don't sit right: a
  Cragram on a pillar top, a glaive through the head, the hero inside
  Tam, halftone dither on occluders, and whiteout flashes.
  *Evidence:* `M/hud/combat-d.jpg`, `S/p-glaive.png`,
  `S/p-board-hint.png`, `S/p-goatfell1.png`.
- **P3, 7.** *Strength:* a free-camera orbit of Kitewick from four
  sides holds up, with no unfinished backs, and the keels have strata
  from below. *Weakness:* from inside rock the village floats (only an
  out-of-bounds view). The cloud-sea edges of the cube are
  unexplored. *Evidence:* `S/orbit-board.jpg`.
- **P4, 5.** *Strength:* knock-offs, falls, dive and catch, riding a
  moving whale and a ship deck all behave. *Weakness:* the hero snags on
  stalls and the balloon basket, clips into NPCs, and is shoved off
  edges by flyers far too easily. *Evidence:* `S/p-balloon.png`,
  `S/p-board-hint.png`, `S/p-dive1.png`, `M/hud/combat-d.jpg`.
- **P5, 7.** *Strength:* no page errors or console errors in about 90
  minutes. Every death and fall respawned cleanly, and the boss reset
  cleanly. *Weakness:* `bot.js` stalled 90 s at a glide stage, and the
  windglass step was flagged in NEXT.md as not seen to finish.
  *Evidence:* `agent-browser errors` (empty), `NEXT.md` (step 2).
- **P6, ?.** *Seen:* 55–60 fps headless on this Mac at 402×874 with
  0.9–2.2 M triangles and 160–460 draw calls (`__dbg.stats()`),
  under
  shared load. There is a resolution governor. *Not measured:* the
  phone; NEXT.md flags 1.9 M tris and 420 calls as a budget risk.
  *Evidence:* the `stats` lines in my play, `NEXT.md` (step 1).
- **P7, 4.** *Strength:* death and restart work, falls cost a fee, and
  a "The winds return" victory screen with stats closes the zone.
  *Weakness:* no clean level 1 to boss run is evidenced. NEXT.md says
  the bot died about ten times with 5 dev tonic grants and a hand
  repair, and I could not beat the final boss in two tries.
  *Evidence:* `M/hud/victory-p.jpg`, `S/p-respawn.png`,
  `S/p-zephra4.png`, `NEXT.md`.

## Category and overall scores

| Category                    | Score | `?` |
|-----------------------------|------:|----:|
| G Graphics                  |   6.0 |   0 |
| W Zone, content, world      |   6.5 |   0 |
| M Good and fun MMO          |   5.3 |   0 |
| A Animated and detailed     |   5.6 |   0 |
| U UI and HUD                |   6.0 |   1 |
| P Polished, no slop         |   5.8 |   1 |
| **Overall**                 | **5.9** | **2** |

## W9 timings (first 14 minutes, by hand, portrait)

Game time from "Begin your journey". Source: `nlog-first15.txt`.

| Measure                  | Target    | Seen                        |
|--------------------------|-----------|-----------------------------|
| A notice (new thing)     | 20–40 s   | 87, 223, 241, 284, 300,     |
|                          |           | 634, 703 s: median ~60 s,   |
|                          |           | worst gap 334 s             |
| An interaction           | 1–2 min   | talk 0:17, fight 0:33,      |
|                          |           | bridge 1:00, fight 2:20,    |
|                          |           | talk 3:20, talk 4:06,       |
|                          |           | vent 5:00, shop 10:50,      |
|                          |           | balloon 13:10: ~1–2 min     |
| A set piece              | 5–15 min  | none in 14 min              |
| Deaths and falls         | (n/a)     | 4 deaths, 6 falls           |
| Ebb and flow             | yes       | broken by death loops       |

## Top five strengths

1. **Traversal is the game:** hoverboard, wind rivers, updrafts, vents,
   glow bridges, ferries, the windskiff, dive and catch, and riding
   Old Mossback. Getting across really is half the fun.
2. **Menus and UI:** the map, bag, shop, quest log, character sheet
   and bounty board are polished, consistent and readable on a phone.
3. **Content breadth:** 10 main and 10 side quests, 12 enemy types
   with rares, 11 elites, 4 bosses, 2 dungeons, 4 happenings and 13
   bounties across levels 1–12.
4. **A style and a signature:** storybook golden hour, Kitewick, a sky
   whale with an island on its back, and a pirate sky ship. The title
   frame sells it.
5. **Wayfinding:** the marker names the route leg ("Rope bridge to…",
   "Glide down to… (needs your board)") and reroutes after a fall.

## Top ten gaps (ranked by W and M lift)

1. **The first 15 minutes punish:** a melee-only L1–2 against kiting
   Zephyrlings that blow you off bridges, 4 Cragrams at the gate, and
   an L4 elite at the Goatfell vent landing on the L2 route. I had 4
   deaths and 6 falls, and windglass at 2/5. (W1, W9, M6, M7)
2. **No living world:** static NPCs, no townsfolk, no other
   adventurers, no chat. (M1, A7, U10)
3. **Combat readability and fairness:** white hit flashes hide
   targets, the camera sits behind near occluders, more than 2
   attackers at once is common, and ledge gunners shoot from out of
   reach. (M7, G4, G6, A3)
4. **Final boss friction:** a fall resets the whole fight, the chain
   locks are hard to hit standing on an unrailed rim, a happening card
   covers the screen mid-boss, and "Free Zephra" is shown as optional.
   (W5, P7, U9)
5. **Unforgiving edges:** no rails on bridges or arena rims, and falls
   cost long walks back to the last shrine. (W10, M8)
6. **HUD clutter:** permanent HP, a stacked tracker and happening
   card, a 4-deep toast pile, centre cards, and a "Talk" prompt that
   stays up in fights. (U3, U4)
7. **No loading screen.** (U2)
8. **No con colours** and no level-gated "!" givers. (M2)
9. **Plain block props** (balloon basket, pylons, pillars) and a
   box-built ranged viewmodel. (P1, G2)
10. **Unproven done and perf:** no clean level 1 to boss run, and a
    phone budget at 1.8–2.2 M triangles and about 460 draw calls.
    (P7, P6)

## Fix first

No P criterion scored 0–2. Broken or near-broken mechanics:

- The windglass gather step (mq02) stalls: 2/5 after 14 minutes, at a
  0.65 drop rate from flyers that often die over the void. NEXT.md saw
  0/5 after two minutes too. This is the first main-quest step.
- Happenings start during a boss fight and put a centre card over it
  (Mossback Sings during Vane).
- Old Butterhorn (elite L4) at the Goatfell vent landing kills a L2
  player who is following the main-quest marker.
- "Free Zephra: shoot the three chain-locks" is flagged optional, yet
  Vane stays untargetable until it is done.
- The balloon merchant's basket blocks the approach, so Bartleby can
  be talked to only from the side.
- The shop's sell list offers quest windglass, which would undo quest
  progress.
- `bot.js` stalls at the Sunken Belfry glide stage (the play-test tool,
  not the game, but it blocks the clean-run check).

## Verdict

Sky Reach is a charming, well-written zone with a real art direction,
a deep content list and the best traversal of any clean room I have
seen. Board, wind rivers, updrafts and riding Mossback make crossing
the sky fun, and the menus are near shipping quality. It is not yet a
fun MMO zone at the bar. The first fifteen minutes punish a new player
with kiting flyers, knock-offs and an elite on the quest path; I died
four times, fell six times, and was still short of the board. The
world around the hub is static, with no routines, no other people and
no chat. Combat is hard to read through flashes and occluders, and the
final boss resets on a fall. Fix the opening balance and the windglass
step, rail the edges or soften falls, give Kitewick life, and clear the
centre of the HUD, and this zone would move from about 6 to a solid 7.

```json
{"zone": "Sky Reach", "side": "cleanroom", "sha": "7dfbbcf8ca594e8c840821921ae095557d98b773",
 "author": "opus",
 "scores": {"G1": 7, "G2": 6, "G3": 6, "G4": 5, "G5": 6, "G6": 6,
  "W1": 5, "W2": 8, "W3": 7, "W4": 7, "W5": 6, "W6": 6, "W7": 8, "W8": 6,
  "W9": 5, "W10": 5, "W11": 7, "W12": 8,
  "M1": 3, "M2": 5, "M3": 8, "M4": 6, "M5": 6, "M6": 4, "M7": 4, "M8": 7,
  "M9": 5, "M10": 6, "M11": 4, "M12": 5,
  "A1": 6, "A2": 5, "A3": 6, "A4": 6, "A5": 6, "A6": 6, "A7": 4, "A8": 6,
  "U1": 8, "U2": 1, "U3": 5, "U4": null, "U5": 6, "U6": 6, "U7": 8,
  "U8": 8, "U9": 7, "U10": 4, "U11": 7,
  "P1": 6, "P2": 6, "P3": 7, "P4": 5, "P5": 7, "P6": null, "P7": 4}}
```
