# Zone review: Nine Dragon Stack (clean room), opus

> Written by: Claude (Opus 5.5 reviewer lane)

- **Zone:** Nine Dragon Stack (九龍疊城)
- **Side:** cleanroom
- **Repo:** `/Users/raynos/projects/game-demos/nine-dragon-clean-room`
- **SHA:** `344f9b5a3eadb1b6d6299730e476e523cfd19308` (origin/main =
  HEAD, `git status -sb`: `## main...origin/main`, clean)
- **Author:** opus
- **Date:** 2026-12-01
- **Launch:** `git archive` into
  `tmp/zone-review/nine-dragon-cleanroom-opus/src`, `node_modules`
  symlinked; `npx vite build` (worked), then
  `npx vite preview --port 5280 --strictPort` (worked; it was killed
  from outside three times with exit 144, along with the browser),
  then `python3 -m http.server 5280` on `dist/` (worked). Browser:
  `agent-browser --session zr-nine-dragon-cleanroom-opus`, phone
  portrait 402×874 with `?touch`, phone landscape 874×402, desktop
  1440×900.
- **Bots and debug used:** the zone's own autopilot (`?bot`,
  `__bot.start({godmode:true, until})`) for the walk between hand
  fights, and `__dbg.go(level, x, z)` warps to reach The Leap and the
  Drowned Fort door. A small page-side input driver (key events, face
  a point) walked and fought for me. Every place a score leans on a
  bot or warp, it says so.
- **Pause:** browsers were paused by the coordinator mid-run; the
  first save was lost with the session. Four fresh saves in all.

Evidence prefixes: `S/` is
`tmp/zone-review/nine-dragon-cleanroom-opus/shots/`, `H/` is
`tmp/zone-review/nine-dragon-cleanroom-opus/sheets/` (contact sheets),
`M/` is the zone repo's `docs/media/`, and `log` is
`tmp/zone-review/nine-dragon-cleanroom-opus/playlog.md`.

## What was played

- **By hand, phone portrait, first ~15 min (fresh save):** main quests
  1–4 (The Courier, Rats in the Vein, Heart of the Dragon, Lanterns
  Going Out to the Seer step): Lam, Granny Mei, grapple practice, Rat
  Alley fight and wire taps, Rat King Lo (elite), the Heart Pavilion
  sweepers, the seal and Jiulong, the shop, the stairs down the Coin
  and Rain Wells, the Neon Visor Raid happening, Auntie Seven, and a
  fall down the Throat to the Sump.
- **Bands by hand:** 1–3 (Rat Gang Shiv/Tough L1–3), 4–6 (Neon Visor
  Blade/Gunner, Market Tough L4–6), 7–9 (Paper-Bride and Wired
  Jiangshi L7–9, the blackout step), 10–12 (Porcelain Guard at the
  Barracks), 13–15 (Ghost Garrison, Hopping Bannerman L13–14 in the
  Drowned Fort), 16–18 (Pagoda Warden, Crown Hornet, Acolyte of
  Wires, Storm Monk, Fibre-Saint rare, L16–18 on the Crown).
- **Elites:** Rat King Lo (L3) by hand. The others only through the
  bot and the media.
- **Boss:** Dragon of Nine Coils by hand, twice, lost both (20 % of
  its HP off at best). The bot (godmode) finished it; I watched the
  ending card.
- **Traversal by hand:** grapple, helix stairs (4 flights), freefall
  down the Throat from The Leap (warped there), umbrella glide, the
  vein lift. The monorail, cable car and Dragon Line ran under the bot.
- **Screens:** title (portrait, desktop), loading, map, bag, quests,
  settings, shop buy/sell, bounty board, dialogue, death card, ending
  card. There is no chat screen and no separate character screen; the
  bag holds the stats.

## Scores

### G: Graphics

| Id | Score | Criterion                               |
|----|------:|-----------------------------------------|
| G1 |     7 | Look and feel, own style, first wow     |
| G2 |     6 | Detail of the zone                      |
| G3 |     6 | Light and image                         |
| G4 |     5 | Composition                             |
| G5 |     8 | Biomes look distinct                    |
| G6 |     7 | Effects                                 |

**G1 (7).** Strength: one clear art direction, held everywhere: ink
outlines on every edge, blue-hour washes, cinnabar rails and neon as
the only saturated light, Chinese signs in every street. Looking up
the Dragon's Throat from a red bridge, or falling through the stacked
rings of the city, is a real "what game is that" moment.
Weakness: the ink line sits on low-poly boxes, so close up the city
reads as tidy blocks rather than painted detail. The first frame on
the square is pleasant, not a wow; the wow is in the wells.
Evidence: `S/p-004-start.png`, `S/p-054-bridge.png`, `H/dive.jpg`,
`M/golden/down-the-throat.jpg`, `M/golden/throat-level-5.jpg`.

**G2 (6).** Strength: streets are dressed with lanterns on wires,
stalls with awnings, neon signs, shrines, stools and stacked coffin
homes; each place has its own props. Weakness: many walls are flat
boxes with a window texture, and some set pieces are bare slabs (a
plain white wall at the Porcelain Barracks, Rat Alley's blank walls).
Up close there is little material language beyond a flat tint and the
outline. Evidence: `S/p-068-lantern.png`, `S/p-081-noodles.png`,
`S/b-031-porcelain-fight.png`, `S/p-031-ratalley-top.png`,
`M/zone/README.md`.

**G3 (6).** Strength: the neon bleeds into mist, the wet paving
mirrors signs and lanterns, distance fog gives depth to the stacked
levels, and each level's sky screen sets its own light. Weakness:
there are no real cast shadows, so the Courier and enemies float on
the paving. Interiors and the Sump go murky rather than moody, and a
white bloom flare blows out the top of the frame in some alleys.
Evidence: `S/p-005-square.png`, `S/p-026-fight-rats.png`,
`S/c-001-sump.png`, `S/e-002-desktop-explore.png`.

**G4 (5).** Strength: the wells and bridges are framed views, and the
title cards land over good vistas. Weakness: the chase camera keeps
sitting inside walls in narrow lanes, behind poles in dialogue, under
the pavilion roof, and behind a station lamp that hides a third of the
frame on the monorail step. Enemies inside the camera's near fade turn
into big white ghosts over the lower frame. Evidence:
`S/p-059-seal.png`, `S/p-076-market.png`, `S/p-082-ui.png`,
`H/mq12.jpg`, `S/p-036-ratking-fight1.png`, `S/c-010-fort-in.png`.

**G5 (8).** Strength: the nine levels read at a glance by palette
and shape: violet-magenta Lantern Market, green Ghost Alleys, orange
Rust Foundry, cyan Rail City, pale Cloud Pavilions, near-black Sump,
storm-violet Crown. Falling through them shows each change in a
second. Weakness: inside a level, districts share one kit and one
palette, so places within a level differ less than the levels do.
Evidence: `H/dive.jpg`, `H/combat-bands.jpg`, `M/zone/README.md`,
`S/b-016-glide.png`.

**G6 (7).** Strength: jian strokes leave glowing arcs, the crossbow
and thunder talismans have bright trails, there are hit sparks, death
bursts, damage numbers, a gold level-up burst, rain that thickens to
a downpour, lightning on the Crown, and a red oil-paper umbrella.
Weakness: some effects flare white and fill the frame (the media notes
the welders' torches; I saw it in the alley). Hits on big targets
like the dragon read as a flash rather than a cut. Evidence:
`S/p-037-ratking-fight2.png`, `S/c-011-fort-fight.png`,
`S/b-016-glide.png`, `H/dragon1.jpg`, `M/README.md` (dropped guandao
clip).

### W: Good zone, good content, good world

| Id  | Score | Criterion                              |
|-----|------:|----------------------------------------|
| W1  |     7 | First five minutes                     |
| W2  |     8 | Zone depth                             |
| W3  |     8 | Zone quests                            |
| W4  |     8 | Zone enemies                           |
| W5  |     7 | Special bosses                         |
| W6  |     7 | Combat activities                      |
| W7  |     8 | Non-combat activities                  |
| W8  |     5 | Exploring pays                         |
| W9  |     7 | Density and flow (timed)               |
| W10 |     4 | Built well, clean traversal            |
| W11 |     7 | Happenings                             |
| W12 |     8 | Pillars and signature moment           |

**W1 (7).** Strength: a quiet square, a guard who checks your papers,
a teahouse grandmother who hands you the wrist hook and a reason
("the city has a dragon in it… they are going dark"), and grapple
practice before the first fight. There are no enemies near spawn, and
the waypoint and tracker are always on. Weakness: the first waypoint
points at the square's centre, not at Lam 30 m behind it. The third
wire tap "on the wall" in Rat Alley took a minute of fumbling with no
anchor in view (the zone's own NEXT.md lists it). Evidence:
`S/p-004-start.png`, `S/p-007-dialogue.png`,
`S/p-015-grapple-reticle.png`, `S/p-030-tap2-try.png`, `log`.

**W2 (8).** Strength: nine stacked districts, 46 named places in the
media index alone, five wells, three mini dungeons (the drowned fort,
the Golden Carp, the server pagoda), and a final arena on the Crown.
Every level I set foot on had people, shops and a fight. Weakness: some
places are a sign and a stall in a box street, and the Sump's dungeon
approach is dark and thin. Evidence: `M/zone/README.md`,
`S/c-138..c-145-bot-dungeon.png`, `H/dungeons.jpg`.

**W3 (8).** Strength: 22 main quests through all nine levels with
dialogue that has a voice ("Rats do not think that big. Somebody paid
them."), multi-step steps (talk, grapple, kill, rip taps, relight the
seal, survive the blackout), plus 27 side quests and 17 bounties.
Weakness: the steps often resolve as "walk to the pin, kill the pack";
the 22-quest chain runs in 4 min under the autopilot, which shows how
little friction each step holds. Evidence: `log`, `S/p-051-quests.png`,
`S/e-004-quests-desktop.png`, `src/game/data/quests.ts`.

**W4 (8).** Strength: 52 enemy types over 13 archetypes, each band
with its own gang (rats, sweepers, Neon Visors, jiangshi, Iron Rail,
porcelain guards, ghost garrison, Golden Carp staff, storm monks),
named elites, and rare variants I met in play (Blue-Arc Sweeper,
Fibre-Saint). Weakness: elites do not soft-gate much; Rat King Lo
stood in a pack and went down like the rest. Many types share an
archetype rig and differ by colour. Evidence: `S/p-056-sweepers.png`,
`S/d-002-crown-fight.png`, `H/combat-bands.jpg`,
`src/game/data/enemies.ts`.

**W5 (7).** Strength: three dungeon bosses with name cards and taglines
("WHO WALKS MY WALL", "YOU WERE NOT ON THE LIST"), named elites per
band, and a final Dragon of Nine Coils that coils round the Crown in
a typhoon, with three phases and lightning strikes. You reach it by a
deliberate lift ride, never by accident. Weakness: Madam Xu is a
standing figure on an empty terrace, and the dragon fight is hard to
read (see M7). Evidence: `S/d-011-crown-top.png`, `H/dragon1.jpg`,
`S/c-142-bot-dungeon.png`, `H/combat-boss.jpg`.

**W6 (7).** Strength: there are timed happenings (Neon Visor Raid,
Blackout, Typhoon Signal No. 10, Market Rush, Ghost Procession), a
bounty wall of 17 notices, three dungeons hall by hall, an opera
ambush and a fight on the monorail roof. Weakness: most activities
come down to the same melee scrum in a different place; I saw no
waves, arena rules or a hunt with a twist. Evidence:
`S/p-077-raid.png`, `S/b-008-blackout-fight.png`,
`S/e-003-bounty-board.png`, `S/d-001-crown.png`.

**W7 (8).** Strength: the brief's toys are all there and work by hand:
grapple any sign, a freefall through level after level, an umbrella
glide, helix stairs, the vein lift, plus a monorail, a cable car and
a Dragon Line fast travel. The dive from The Leap is the best thing in
the zone. Weakness: there are no puzzles or races, and a stair flight
takes 14–22 s per level, which drags. Evidence: `H/dive.jpg`,
`S/b-016-glide.png`, `S/p-045-climb.png`,
`M/clips/freefall.mp4`, `M/clips/monorail.mp4`.

**W8 (5).** Strength: the code places 20 scrolls, 36 caches, 16 chests
and nine dragon seals, and the map counts seals. Weakness: in ~40
minutes of play nothing pointed me at a cache or scroll, and I found
none on the way. The zone's own NEXT.md says nobody has checked they
are reachable or worth the detour. Evidence:
`src/game/data/interactables.ts`, `NEXT.md` §5, `log`.

**W9 (7).** Strength: timed by hand (table below): a notice about
every 35 s, an interaction about every minute, and set pieces at about
3½, 9 and 11 minutes. New places announce themselves with a
calligraphy title card, and it ebbs between talk, traversal and
fights. Weakness: the 1:55–3:35 stretch in Rat Alley was fumbling
rather than flow. Two of my set pieces were accidental falls down a
well. Evidence: `log`, W9 table.

**W10 (4).** Strength: streets are wide, the helix stairs read, and
route marks say which well leads up or down ("↑ Taiping Ward · Coin
Well"). Weakness: the waypoint is a straight line. Following it walked
me off the Coin Well into the level below, then off the Throat's rim
from the Lantern Market down to the Sump. In the Sump it walked me into
the black water, which hurt and threw me back. Narrow lanes snag on
walls and barrels, and the fort door shares an interact spot with a
Dragon Line dock that flew me 270 m away. Evidence:
`S/p-042-to-heart.png`, `S/p-084-to-seer.png`, `S/c-004-fort2.png`,
`S/c-005-breach.png`, `S/p-076-market.png`, `S/b-006-to-altar.png`,
`log`.

**W11 (7).** Strength: happenings start on their own with a banner, a
countdown (2:37 for the Raid, 3:41 for the Typhoon Signal), a counter
and a map pin, and the Blackout kills the neon with a "Blackout is
over" card when you win. Weakness: I saw no fail branch play out. The
pins only reach as far as the minimap, so nothing is seen from afar
across the city. Evidence: `S/p-077-raid.png`,
`S/b-009-blackout-fight2.png`, `S/d-001-crown.png`,
`src/game/data/happenings.ts`.

**W12 (8).** Strength: the zone keeps the brief's heart: the stacked
walled city, the wells, the dive and the umbrella, the Lantern Child
and Granny Mei, and the dragon on the Crown. The freefall through
level after level is a signature moment that only this zone has.
Weakness: Ghost in the Shell's density is felt in the wells, less on
the street, where a level can read as a wide plaza ringed by boxes.
Evidence: `H/dive.jpg`, `S/b-016-glide.png`, `S/d-051-ending-card.png`,
`M/trailer/README.md`.

### M: Good and fun MMO

| Id  | Score | Criterion                              |
|-----|------:|----------------------------------------|
| M1  |     5 | Feels alive like an MMO                |
| M2  |     7 | Levels, bands, con colours, givers     |
| M3  |     8 | A hub                                  |
| M4  |     6 | Quests, chat, shops as systems         |
| M5  |     5 | Loot and economy                       |
| M6  |     6 | Core loop, 15-min payoff               |
| M7  |     4 | Combat is fun and fair                 |
| M8  |     7 | Movement and mounts                    |
| M9  |     6 | Camera controls (D35)                  |
| M10 |     7 | Audio (coverage only)                  |
| M11 |     5 | World systems and return               |
| M12 |     6 | Verdict: play another zone?            |

**M1 (5).** Strength: crowds walk the streets, NPCs sit on stools and
turn to you, givers call you on the radio as you walk, and happenings
start without you. Weakness: there are no other adventurers, no
ghosts or notes, no chat and no world chatter. NPCs do not move between
places on a routine. Evidence: `S/p-005-square.png`,
`M/features/crowd.jpg`, `src/core/crowd.ts`, `log`.

**M2 (7).** Strength: levels 1–20 come from kills, each district has a
band printed on the map ("Lv 1–3", "Lv 7–9"), nameplates carry
levels, givers show "!" and "?" marks, and level-ups land with a gold
"升" card. Weakness: I saw no con colours on nameplates and no grey
givers. Levels came fast: I hit 6 before the fourth main quest, and
kills and XP were credited while I was only falling or climbing.
Evidence: `S/p-047-map.png`, `S/b-008-blackout-fight.png`,
`S/p-045-climb.png`, `log`.

**M3 (8).** Strength: Nine Dragon Square is a real hub: Sergeant Lam
at the arch, Granny Mei's teahouse and shop, Clerk Wong at the bounty
wall, Keeper Tam's shrine, Mr. Ho the pawnbroker, Dr. Fong the
bonesetter, and Little Pearl at the banyan, all with marks. Weakness:
the vendors are dialogue options rather than stalls you browse, and
the square itself is a wide, bare plaza. Evidence:
`S/e-002-desktop-explore.png`, `S/e-003-bounty-board.png`,
`S/p-060-mei2.png`, NPC list in `log`.

**M4 (6).** Strength: accept, track, turn in and talk all worked in
play, with choices in dialogue. The shop bought (Aged Pu'er 55, Egg
Tart 8) and sold (Brass Button +3) in a tap, and bounties are taken
from the board. Weakness: there is no chat system at all. Dialogue
sometimes pops up mid-walk and blocks movement until dismissed.
Evidence: `S/p-061-shop-bought.png`, `S/p-063-shop-sold.png`,
`S/e-003-bounty-board.png`, `S/p-008-dialogue-choice.png`.

**M5 (5).** Strength: kills drop cash, food, tonics and materials (Scrap
Iron, Neon Tube, Scorched Paper Tag), the smith upgrades six weapons,
and rarities are coloured in the feed. Weakness: there is no real sink.
The bot's run ended on 137,567 文 while shop items cost 8–60 文, and I had
1,800 by minute 15. Upgrades I could afford many times over. Evidence:
`S/d-051-ending-card.png`, `S/p-062-shop-sell.png`,
`S/e-006-bag-desktop.png`, `log`.

**M6 (6).** Strength: every quest ends on a reward line and a title
card, weapons unlock by level and upgrade, and a 15-minute session
ended on a raid cleared and two level-ups. Weakness: getting stronger
is not felt much, because the next band scales to match and loot is
mostly vendor fodder. My session's best moment was an accidental fall,
not a payoff the zone planned. Evidence: `S/p-080-raid-done.png`,
`S/p-065-bag-weapons.png`, `log`.

**M7 (4).** Strength: combos, a heavy, a skill, a dodge, six weapons,
a first-person crossbow, damage numbers, lightning strikes telegraphed
on the ground, and a dragon that rests to give an opening. Weakness:
fights are not fair. I had three rats on me in a lane, eight crown
enemies aggroed at once (902 HP to 0 in about 3 s), and HP fell 66 to
12 on the Rain Well stair with no attacker on screen and no off-screen
warning. The dragon's sweep took 902 HP in about 6 s. My scripted
fighter did not dodge, so a skilled player will do better, but nothing
held attackers to two. Evidence: `S/p-026-fight-rats.png`,
`S/d-002-crown-fight.png`, `H/dragon2.jpg`, `log`.

**M8 (7).** Strength: sprint, double jump, dodge, grapple zip, glide,
freefall and a pile of rides (monorail, cable car, vein lift, Dragon
Line) make the vertical city fun to cross. The glide sinks at a slow,
controllable ~2.7 m/s. Weakness: there is no mount, a stair flight
takes 14–22 s, and walking a level end to end is long. Evidence:
`S/b-016-glide.png`, `S/p-016-grapple-zip.png`, `H/dive.jpg`,
`S/p-045-climb.png`.

**M9 (6).** Strength: D35 is met. Drawing the crossbow (2) swaps to
first person with the bow in view, an ammo count and an aim button,
and holstering (F) returns to third person. Melee stays third person.
Weakness: on desktop, right-click aim is a hold (`inp.isHeld('aim')`
in `src/combat/gun.ts`), not the toggle Jake asked for. Evidence:
`S/b-004-crossbow-drawn.png`, `M/hud/crossbow-aim-l.jpg`,
`src/combat/gun.ts:160`.

**M10 (7).** Coverage only; the sound itself is unheard. Strength:
nine music moods (title, peace, explore, tension, combat, boss, final
boss, victory, silence), 91 SFX ids (steps on wet stone, grapple,
umbrella, blackout, thunder, gong), per-level ambience and an NPC
voice module. Weakness: music is by mood, not by place, so the nine
districts share one score. The zone's NEXT.md says nobody has
listened. Evidence: `src/core/audio/types.ts`, `src/core/audio/sfx.ts`,
`src/core/audio/ambience.ts`, `NEXT.md` §1.

**M11 (5).** Strength: weather rotates (dry, drizzle, downpour, the
typhoon on the Crown), happenings recur, and after the ending "Walk the
Stack" returns you to a city with bounties, collectibles and seals
left. Weakness: there is no day and night by design (blue hour
always). I saw no reset or meta clock, and the reasons to return after
the dragon are thin. Evidence: `S/d-051-ending-card.png`,
`M/README.md` ("What is not here yet"), `src/core/weather.ts`.

**M12 (6).** Strength: the dive, the glide, the stacked districts and
the Crown fight make me want to see the next zone's toys. Weakness:
the clumsy waypoint walks, the unfair scrums and the unreadable dragon
would make the next zone feel like more of the same fumbling. This is
a "yes, if it fixes navigation and fights". Evidence: `log`,
`H/dragon2.jpg`.

### A: Well animated, well detailed

| Id | Score | Criterion                               |
|----|------:|-----------------------------------------|
| A1 |     6 | Main character model                    |
| A2 |     6 | Main character motion                   |
| A3 |     6 | Combat animations                       |
| A4 |     6 | Enemy models                            |
| A5 |     5 | Enemy animations                        |
| A6 |     5 | NPC models                              |
| A7 |     4 | NPC animations                          |
| A8 |     5 | Mounts and creatures                    |

**A1 (6).** Strength: the Courier has a clear silhouette: a straw
hat, a long red scarf that streams behind, a dark coat with red trim,
a glowing wrist hook and a neon jian. Weapons show in the hand.
Weakness: it is a low-poly figure of boxes, the face is a dark block,
and gear does not change the look. Evidence:
`S/e-002-desktop-explore.png`, `S/b-006-to-altar.png`.

**A2 (6).** Strength: the run, the arms-out glide pose under the
umbrella, the fall pose and the zip all read, and the scarf trails.
Weakness: stills only; I could not judge starts, stops or feet on the
stairs, and the run looks stiff in the frames. Evidence:
`S/b-016-glide.png`, `S/p-016-grapple-zip.png`,
`M/clips/square-walk.mp4`.

**A3 (6).** Strength: swings leave long glowing arcs, heavy hits
freeze a frame and shake the camera (in code), enemies get knocked
flat, and kills burst. Weakness: at phone size the Courier's body
barely moves inside the big arc, and hit reactions on the dragon are a
flash. Evidence: `S/c-011-fort-fight.png`, `M/combat/jian-combo.jpg`,
`M/hud/combat-l.jpg`.

**A4 (6).** Strength: archetypes are distinct by silhouette: white
porcelain guards with lances, hopping jiangshi in robes, visored
triads, box-bodied sweepers, monks, drones and a long segmented
dragon. Weakness: inside an archetype the types are recolours, and
the models are as blocky as the hero. Evidence: `H/combat-bands.jpg`,
`S/c-010-fort-in.png`, `S/d-001-crown.png`.

**A5 (5).** Strength: enemies idle, chase and swing, jiangshi hop,
and the dragon has rise, circle, sweep, slam and rest modes.
Weakness: I could not read a wind-up before the hits that hurt me most,
and enemies behind a wall stood "idle" or stuck in "chase" while I was
in reach. Evidence: `S/p-035-ratking.png`, `H/dragon1.jpg`,
`src/core/dragon.ts`, `log`.

**A6 (5).** Strength: every named NPC has a two-language name plate
and a role ("Keeper of the Jade Rabbit", "Bounty Clerk"), plus a
distinct colour and hat. Weakness: the bodies share one rig and one
blocky build; only a few have a prop. Evidence:
`S/e-002-desktop-explore.png`, `S/p-007-dialogue.png`,
`S/b-008-blackout-fight.png`.

**A7 (4).** Strength: NPCs idle, sit on stools, turn to face you, and
the camera cuts in for talks. Weakness: there are no talk gestures,
routines or reactions to a fight next to them; Priest Shek stood
through the blackout brawl at his altar. Evidence:
`S/b-008-blackout-fight.png`, `S/p-012-mei.png`.

**A8 (5).** Strength: the dragon is a long, coiling, segmented serpent
with legs and a lit spine, and the rides (monorail, cable car, lift)
move. Weakness: there are no mounts or creatures besides the boss, and
the dragon's segments read as stacked boxes up close. Evidence:
`H/dragon1.jpg`, `M/clips/dragon.mp4`, `M/clips/cable-car.mp4`.

### U: UI and HUD well designed

| Id  | Score | Criterion                              |
|-----|------:|----------------------------------------|
| U1  |     6 | Title screen                           |
| U2  |     5 | Loading screen                         |
| U3  |     5 | HUD minimal                            |
| U4  |     ? | HUD on the phone (anchor: always ?)    |
| U5  |     6 | HUD on desktop                         |
| U6  |     7 | Minimap                                |
| U7  |     5 | Zone map (single zone, cap 8)          |
| U8  |     7 | Character and inventory                |
| U9  |     7 | Quest HUD and log                      |
| U10 |     4 | Chat and shop UI                       |
| U11 |     6 | Hints once, no dev chrome              |

**U1 (6).** Strength: a vertical 九龍疊城 in brush type with a red 信
seal, "Nine streets · one storm · one courier", Continue showing level
and place, over the live game. Weakness: on desktop the backdrop is a
dark wall with a glowing purple slab in the middle of the frame,
which does not sell the city. Evidence: `S/p-002-title.png`,
`S/e-001-title-desktop.png`, `M/hud/title-p.jpg`.

**U2 (5).** Strength: the loading screen is on style: the same
calligraphy, a thin gold progress line and "墨未乾 the ink is still
wet". Level streams are hidden behind calligraphy title cards.
Weakness: it is a title on black, not a detailed screen worth looking
at (OB8): no art, map or lore. Evidence: `S/p-001-loading.png`,
`S/p-042-to-heart.png`.

**U3 (5).** Strength: HP shows as a slim bar and toasts are one line,
and the action buttons are icon-first. Weakness: the quest tracker holds
a permanent quarter of the portrait screen, and the loot feed stacks six
lines at a time. The level-up banner overlapped a loot line, and "The
black water bites" stacked three times. HP and level are always on, in
or out of a fight. Evidence: `S/p-037-ratking-fight2.png`,
`S/b-008-blackout-fight.png`, `S/p-084-to-seer.png`.

**U4 (?).** Per the pilot anchor this is `?` for every lane. Measured
in emulation: portrait has a left stick bottom-left and seven right
buttons (attack big, about 84 px; skill, dodge, grapple, jump, potion,
swap, about 50 px), all icons with one Chinese glyph each. Landscape
puts the minimap top-left, the tracker under it, HP bottom centre and
the cluster bottom-right. The crossbow adds aim and reload; no overlaps
were seen except the loot feed sliding under the stick. Evidence:
`S/b-006-to-altar.png`, `S/e-011-landscape-walk.png`,
`M/hud/combat-p.jpg`, `M/hud/combat-l.jpg`.

**U5 (6).** Strength: desktop gets its own layout: a minimap
top-right, a centred hotbar with key labels (LMB, RMB, Q, SHIFT,
SPACE, F, H, E), HP and level over it, and big tabbed menus.
Weakness: it is sparse for a GW2/BDO-class HUD: there is no chat, no
buff row, no target frame outside boss bars and no skill cooldown
detail. Evidence: `S/e-002-desktop-explore.png`, `H/hud-d.jpg`.

**U6 (7).** Strength: the minimap is round with a north tick, the
player arrow, building footprints, quest diamonds and "!" givers, and
it shows the level name under it. Weakness: it does not show the well
edges or water as danger, which is what got me killed or dropped.
Height is not shown in a city that is all height. Evidence:
`S/p-005-square.png`, `S/e-002-desktop-explore.png`.

**U7 (5).** Strength: the map is a clean vertical stack of the nine
levels, each with its band, a one-line description, the quest target
and Dragon Line travel ("此處 HERE"). Weakness: no level has a top-down
plan, so you cannot plan a route across a street: there are no pins on
places, no fog and no legend. Evidence: `S/p-047-map.png`,
`S/e-005-map-desktop.png`.

**U8 (7).** Strength: the bag has a stats row (level, HP, damage,
defence, crit, XP bar, time on the road), items with filters by kind,
three charm slots, and six weapons with equip state and unlock levels.
The smith screen upgrades them. Weakness: there is no character
paperdoll or gear view; it is a list, and items are text tiles without
icons. Evidence: `S/p-050-bag.png`, `S/p-065-bag-weapons.png`,
`S/e-006-bag-desktop.png`, `M/hud/smith-d.jpg`.

**U9 (7).** Strength: the tracker names the quest, the step, each
objective with a counter and a hint line, and the world waypoint shows
a label and distance. Route marks name the well to take between
levels. The log sorts main, side and bounties with a Tracking button.
Weakness: the waypoint is a straight line that ignores drops and
water (W10), and the tracker is too big on portrait. Evidence:
`S/b-006-to-altar.png`, `S/p-043-to-heart.png`,
`S/e-004-quests-desktop.png`.

**U10 (4).** Strength: the shop is quick: Buy and Sell tabs, price and
count on each row, one tap to buy, and the bounty board is a lovely
pinned-paper sheet. Weakness: there is no chat at all, not even an
icon and a badge, so half of this criterion is missing. Evidence:
`S/p-061-shop-bought.png`, `S/p-063-shop-sold.png`,
`S/e-003-bounty-board.png`.

**U11 (6).** Strength: no dev chrome was visible to a player in any
layout; the debug handles live in the console and URL flags.
Weakness: tracker hints stay up for the whole step rather than once,
and I saw no first-time hint for the grapple or glide controls; the
settings page carries a paragraph of touch instructions instead.
Evidence: `S/p-052-settings.png`, `S/p-015-grapple-reticle.png`.

### P: Polished and detailed, no slop

| Id | Score | Criterion                               |
|----|------:|-----------------------------------------|
| P1 |     6 | No placeholder                          |
| P2 |     5 | No slop                                 |
| P3 |     5 | Every seen m², 360° orbit               |
| P4 |     4 | Physics works                           |
| P5 |     7 | Stability                               |
| P6 |     ? | Frame rate at phone size                |
| P7 |     7 | Sanity check of done                    |

**P1 (6).** Strength: no grid floors, stencils or grey stand-ins
anywhere I went; every surface has a tint, an outline and a purpose.
Weakness: some structures are bare plain slabs (the Porcelain
Barracks wall, the glowing purple block on the desktop title), and the
building backs are window-textured boxes. Evidence:
`S/b-031-porcelain-fight.png`, `S/e-001-title-desktop.png`,
`S/p-031-ratalley-top.png`.

**P2 (5).** Strength: one style from the title to the ending card,
fonts and colours held through every menu. Weakness: many things do
not sit right: the camera in walls and behind poles, enemies ghosting
white over the lower frame, a lamp eating the monorail frame, banners
overlapping the loot feed. Evidence: `S/p-036-ratking-fight1.png`,
`H/mq12.jpg`, `S/b-008-blackout-fight.png`, `S/p-076-market.png`.

**P3 (5).** Strength: the wells hold up from every angle I looked,
and a top-down look over Rat Alley showed real roofs and lanes.
Weakness: I did not run a formal 360° orbit. The box towers and flat
walls I passed close by are unfinished from the side, and the Sump is
mostly dark. Evidence: `S/p-031-ratalley-top.png`, `H/dive.jpg`,
`S/c-001-sump.png`.

**P4 (4).** Strength: grapple zips land, the glide and freefall
behave, and you land a long drop on a bridge without a bounce.
Weakness: the Courier snags on low props in lanes, the camera clips
walls and enemies, enemies stand stuck behind walls, the black water
teleports you back with damage, and kills were credited while I was
only falling. Evidence: `S/p-030-tap2-try.png`, `S/p-076-market.png`,
`S/c-005-breach.png`, `S/p-045-climb.png`, `log`.

**P5 (7).** Strength: no page errors in the console over four saves,
no soft locks, the bot finished the main line with 0 anomalies and 0
fallbacks, and every fall off the world ended on a quay or a respawn.
Weakness: an interact spot is shared by the fort door and a Dragon
Line dock, so pressing E at the quest target flew me away. Water and
wells drop you levels below your quest. (The browser and server deaths
were from outside the zone.) Evidence: `S/c-004-fort2.png`,
`S/c-005-breach.png`, `log`.

**P6 (?).** Measured headless in Chrome on a shared machine at
1440×900: 59–60 fps by the zone's own counter, 173 draw calls, 1.02 M
triangles, 322 geometries, 37 textures, 866 MB JS heap. Phone portrait
read 59–60 fps too. The heap is a risk on an iPhone (the zone's NEXT.md
says Safari behaviour is untested), so P6 stays `?` until it runs on
the device. Evidence: `log` (session 2), `NEXT.md` §1.

**P7 (7).** Strength: three parts seen. The run from level 1 reached
the boss on a fresh save, but it was boosted: the zone's autopilot with
godmode and warps did the walk, and I played the fights listed above
by hand. Death and restart work (died in Rat Alley, in the Sump water,
on the Crown and to the dragon twice; each respawned cleanly). The
"zone complete" moment is real: a 成 "Nine Dragons Return to One"
card, Jiulong's line, and an ending card with level, time, kills and
seals, then "Walk the Stack". Weakness: I did not beat the dragon by
hand, and nobody has walked the whole main quest by hand (the zone's
own NEXT.md §2). Evidence: `S/d-050-ending.png`,
`S/d-051-ending-card.png`, `S/d-002-crown-fight.png`, `log`.

## Category and overall scores

| Category                          | Score | ? count |
|-----------------------------------|------:|--------:|
| G Graphics                        |  6.50 |       0 |
| W Good zone, content, world       |  7.00 |       0 |
| M Good and fun MMO                |  6.08 |       0 |
| A Well animated, well detailed    |  5.38 |       0 |
| U UI and HUD                      |  5.80 |       1 |
| P Polished, no slop               |  5.67 |       1 |
| **Overall**                       |  6.07 |       2 |

## W9 timings

Active-play clock from a fresh save, phone portrait, by hand; tool
pauses left out (the game's own clock read 1552 s at the end, which
includes them). Notices per the pilot anchor (loot and repeat toasts
left out).

| Clock | Kind        | What                                         |
|------:|-------------|----------------------------------------------|
|  0:00 | notice      | 太平坊 Taiping Ward card, the square         |
|  0:07 | notice+int. | Sergeant Lam, "?" mark; talk with a choice   |
|  0:35 | notice      | Jade Rabbit Teahouse discovered              |
|  1:00 | interaction | Granny Mei; the wrist grapple unlocked       |
|  1:02 | notice      | Wishing Banyan discovered                    |
|  1:15 | interaction | three grapples                               |
|  1:55 | notice      | Rat Alley discovered                         |
|  2:20 | interaction | Rat Gang fight, 7 kills, level 2             |
|  3:20 | interaction | rip out the wire-taps (one fumbled)          |
|  3:35 | set piece   | Rat King Lo, elite, banner                   |
|  4:20 | notice      | Heart of the Dragon quest card               |
|  4:50 | notice      | fell down the Coin Well: Ghost Alleys card   |
|  5:30 | notice      | Lantern Market card on the climb back        |
|  6:40 | notice      | the Throat seen from the red bridge          |
|  6:50 | interaction | sweepers at the Heart Pavilion               |
|  7:10 | notice      | Jiulong the Lantern Child speaks             |
|  7:50 | interaction | shop: buy two, sell one                      |
|  8:10 | notice      | Lantern Market by the Rain Well stair        |
|  9:00 | set piece   | Neon Visor Raid happening, 2:37 timer        |
| 10:00 | interaction | raid fights, levels 5 and 6                  |
| 10:40 | notice      | Auntie Seven's Noodles discovered            |
| 11:00 | set piece   | freefall down the Throat to the Sump         |
| ~15:00| interaction | respawn; walking to the Seer                 |

Summary: 13 notices in ~11 min (about one per 50 s; one per 35 s over
the first eight minutes), 9 interactions (about one per 70 s), 3 set
pieces (3:35, 9:00, 11:00), against a bar of a notice per 20–40 s, an
interaction per 1–2 min and a set piece per 5–15 min. The longest
notice gap was 1:55 to 3:35 in Rat Alley.

## Top five strengths

1. The freefall and glide down the wells through stacked, distinct
   districts: a true signature moment, filmable in ten seconds.
2. One art direction held everywhere: ink outlines, blue hour, neon,
   calligraphy title cards, menus in the same hand.
3. Breadth of content: 22 main quests through nine levels, 27 side
   quests, 17 bounties, 52 enemy types with rares and elites, three
   dungeons and a three-phase dragon.
4. A real MMO hub and systems: givers with marks, a bounty wall, shops
   that buy and sell, a quest log with tracking, level bands.
5. Robust plumbing: the autopilot clears the whole main line with 0
   anomalies; deaths, falls and respawns never soft-locked.

## Top ten gaps (ranked by how much fixing raises W and M)

1. **Navigation:** the straight-line waypoint walks you off well edges
   and into black water; route it along walkable ground and draw well
   and water edges on the minimap (W10, W1, M6, U9).
2. **Fair fights:** cap attackers at two, add off-screen hit warnings
   and readable wind-ups; the crown packs (8 aggro) and the stair hit
   with no attacker visible are the worst (M7, W5).
3. **Final boss readability:** the dragon's sweep and circle take a
   full HP bar in about 6 s with adds on the platform; show the sweep
   lane and clear the adds (W5, M7, M12).
4. **Economy sink:** 137k 文 at the end against 8–60 文 items; add
   costly upgrades, cosmetics or a long sink (M5, M6).
5. **Camera in tight spaces:** keep it out of walls, poles and roofs,
   and stop enemies ghosting over the frame (G4, P2, M7).
6. **Chat and MMO presence:** add the light chat icon and badge, and
   async presence (ghosts, notes) (M1, M4, U10).
7. **Secrets that announce themselves:** hint at the 36 caches and 20
   scrolls, and check each is reachable (W8, W9).
8. **Interact priority and snags:** the fort door loses to a Dragon
   Line dock, and the Rat Alley wall tap has no anchor (W10, P5, W1).
9. **Leveling pace and credit:** level 6 before the fourth main quest,
   XP from kills while falling; slow it so bands mean something (M2,
   M6).
10. **Zone map per level:** a top-down plan with pins and a legend, so
    a route across a street can be planned (U7, W10).

## Fix first

No P criterion scored 0–2. Broken mechanics found in play:

- The waypoint leads off the Coin Well, the Throat rim and into the
  Sump's black water (`S/p-042-to-heart.png`, `S/p-084-to-seer.png`,
  `S/c-005-breach.png`).
- At the Fort Breach the interact key takes the Dragon Line dock
  instead of the quest door (`S/c-004-fort2.png`).
- The Rat Alley wall tap is blocked from one side with no grapple
  anchor in view (`S/p-030-tap2-try.png`; NEXT.md §3).
- Kills and XP are credited while the player is falling or climbing
  stairs, without attacking (`log`, `S/p-045-climb.png`).
- Desktop right-click aim is a hold, not a toggle (`src/combat/gun.ts`).

## Verdict

Nine Dragon Stack is close to a fun MMO zone at the bar in what it
holds and how it looks: a walled city stacked nine streets high, each
street its own colour, and a dive through it that no other zone has.
The breadth is real: 22 main quests, bounties, happenings with timers,
three dungeons and a dragon on the Crown, all of which the zone's own
bot can finish. What stops it is how it plays between the set pieces.
The waypoint walks you off ledges and into water, the camera gets
stuck in walls, fights pile on more attackers than you can read, and
the final boss empties a full HP bar in seconds. Money has no sink.
Fix navigation and fight fairness first and it would score a point
higher in W and M; the art and the content are already there.

```json
{"zone": "Nine Dragon Stack", "side": "cleanroom",
 "sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
 "author": "opus",
 "scores": {"G1": 7, "G2": 6, "G3": 6, "G4": 5, "G5": 8, "G6": 7,
 "W1": 7, "W2": 8, "W3": 8, "W4": 8, "W5": 7, "W6": 7, "W7": 8,
 "W8": 5, "W9": 7, "W10": 4, "W11": 7, "W12": 8,
 "M1": 5, "M2": 7, "M3": 8, "M4": 6, "M5": 5, "M6": 6, "M7": 4,
 "M8": 7, "M9": 6, "M10": 7, "M11": 5, "M12": 6,
 "A1": 6, "A2": 6, "A3": 6, "A4": 6, "A5": 5, "A6": 5, "A7": 4,
 "A8": 5,
 "U1": 6, "U2": 5, "U3": 5, "U4": null, "U5": 6, "U6": 7, "U7": 5,
 "U8": 7, "U9": 7, "U10": 4, "U11": 6,
 "P1": 6, "P2": 5, "P3": 5, "P4": 4, "P5": 7, "P6": null, "P7": 7}}
```
