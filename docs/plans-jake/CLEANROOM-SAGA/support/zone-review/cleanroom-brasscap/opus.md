# Zone review: Brasscap Mesa (clean room), opus draft

> Written by: Claude (opus reviewer, blind draft)

| Field   | Value                                                      |
|---------|------------------------------------------------------------|
| Zone    | Brasscap Mesa                                              |
| Side    | cleanroom                                                  |
| Repo    | `~/projects/game-demos/brasscap-clean-room`                |
| SHA     | `6bb9a5fdf7f7938d3ff713a7d57b6cec73aaed8f` (origin/main)   |
| State   | `## main...origin/main`, clean, HEAD equal to origin       |
| Author  | opus                                                       |
| Date    | 2026-12-01                                                 |
| Port    | 5340, browser session `zr-brasscap-cleanroom-opus`         |

Evidence paths below are short: `cap/` means
`tmp/zone-review/brasscap-cleanroom-opus/cap/` in this repo, and
`media/` means `docs/media/` in the zone's repo.

## Launch

All of these worked.

```sh
git -C <repo> fetch origin; git -C <repo> rev-parse origin/main
git -C <repo> archive 6bb9a5f | tar -x -C tmp/zone-review/brasscap-cleanroom-opus/src
ln -s <repo>/node_modules tmp/zone-review/brasscap-cleanroom-opus/src/node_modules
npm run bake      # 398 chunks, heightmap and probes, 3.1 s
npm run build     # prebuild bake (up to date), tsc --noEmit clean, vite build
npx vite preview --port 5340 --strictPort --host 127.0.0.1
npx vitest run    # 48 files, 528 passed, 2 skipped
```

Browser: `agent-browser --session zr-brasscap-cleanroom-opus`, phone
portrait 402x874 (DPR 2) for the hand run and every band fight, phone
landscape 874x402 and desktop 1440x900 for the HUD and map. Play was
driven from the page through `window.__bc` (camera yaw and pitch set
toward a point, keys and input actions pressed): my own small walk,
melee and gun helpers in scratch, and the zone's own
`tools/bots/boss.js` (shoot and roll under telegraphs) and
`tools/bots/queen.js`. Band fights used the zone's own flags
`new&touch&lvl=N&gear&at=x,y,z,yaw` or `rpg.travel(poi)`. No
console errors in any session (`agent-browser errors` empty).

## How it was played

1. **The first 15 minutes by hand** (fresh save, `?new&touch`,
   portrait): 0 to 800 s on the game clock (13.3 minutes; menus and
   dialogue that pause the game are left out). Walked the stage road
   into Brasscap, met Sheriff Larkin, cleared the coyotes (`mq01`),
   turned in, went to Fitch's Guns, sold pelts, equipped the Navy
   pair, opened every panel, walked to the Pruitt homestead, shot
   Pruitt's Fence (bronze, 10.4 s), fought the Telegraph Hill
   rustlers (5 of 6). Two happenings fired and failed on their
   timers. Died four times: Old Scratch and his gang (141 s), two
   falls off unguarded edges while my walk helper went in a straight
   line (620 s, 644 s), and a Tin Hand Rifleman (level 7 to 9) who
   reached me at the level 1 to 3 homestead (790 s).
2. **One fight per band**, debug-boosted (level and gear flags):
   1 to 3 by hand (coyotes, rustlers, rattlers); 4 to 6 Lazy K
   siege camp at level 5 (died in 20 s to a pack of four) and again
   at level 6 (won, from a cleft the camp could not reach); 7 to 9
   Stagecoach Draw riflemen and dynamiters at level 8 (won, no
   deaths); 10 to 12 the Narrows on the Sorrow at level 11 (died,
   spawned in the middle of six) and at level 12 from the edge (won
   a long brawl with up to nine attackers, a Roughrider Captain rare
   and the elite Lariat Lou drawn in); 16 to 18 Underhalt at level
   17 by hitching-post travel.
3. **An elite**: Iron Sergeant Voss (level 20) and his ten Tinplate
   guards in Underhalt, killed in 45 s, low point 62 of 546 HP.
4. **The boss**: the Silver Queen with the zone's `queen.js` bot on
   `lvl=20&gear&queen&train=110`: killed in 224 s, one death
   (respawned onto the train), banner "The Silver Queen Falls". The
   ending roll (`ending:roll`) was then fired from the page to see
   the zone-complete crane shots.
5. **Every screen**: loading card, HUD (exploring, fight, first-person
   aim, activity, death), map, journal, saddlebags, item detail,
   rider, shop buy and sell, talk close-up, quest offer and reward
   card. No title screen exists. No chat exists.
6. Level 13 to 15 (Consolidated pump house) was tried twice with
   `at=` and the drifter fell through the not-yet-loaded interior
   floor, a debug-teleport artefact NEXT.md warns about, not a play
   bug; that band is scored from media only.

## Score table

`?` means not measured. Notes for each row follow below.

| Id  | Score | Criterion (short)                                 |
|-----|------:|---------------------------------------------------|
| G1  |     7 | Look and feel, own style, wow from frame one      |
| G2  |     6 | Detail of the zone, set dressing                  |
| G3  |     7 | Light and image                                   |
| G4  |     5 | Composition, road and edges                       |
| G5  |     7 | Biomes distinct                                   |
| G6  |     6 | Effects                                           |
| W1  |     7 | First five minutes                                |
| W2  |     8 | Zone depth                                        |
| W3  |     7 | Zone quests                                       |
| W4  |     7 | Zone enemies, rares, elites                       |
| W5  |     7 | Special bosses                                    |
| W6  |     7 | Combat activities                                 |
| W7  |     8 | Non-combat activities                             |
| W8  |     6 | Exploring pays                                    |
| W9  |     7 | Density and flow (timed)                          |
| W10 |     5 | Built well, traverse cleanly                      |
| W11 |     8 | Happenings                                        |
| W12 |     8 | Pillars, signature moment                         |
| M1  |     4 | Feels alive like an MMO                           |
| M2  |     7 | Levels, bands, con colours, givers                |
| M3  |     8 | A hub                                             |
| M4  |     6 | Quests, chat, shops as systems                    |
| M5  |     6 | Loot and economy                                  |
| M6  |     6 | Core loop                                         |
| M7  |     4 | Combat is fun and fair                            |
| M8  |     6 | Movement and mounts                               |
| M9  |     6 | Camera controls (D35)                             |
| M10 |     7 | Audio (coverage only)                             |
| M11 |     4 | World systems and return                          |
| M12 |     6 | Verdict: play another zone?                       |
| A1  |     6 | Main character model                              |
| A2  |     5 | Main character motion                             |
| A3  |     6 | Combat animations                                 |
| A4  |     7 | Enemy models                                      |
| A5  |     6 | Enemy animations                                  |
| A6  |     5 | NPC models                                        |
| A7  |     4 | NPC animations                                    |
| A8  |     6 | Mounts and creatures                              |
| U1  |     2 | Title screen                                      |
| U2  |     3 | Loading screen                                    |
| U3  |     5 | HUD minimal                                       |
| U4  |     ? | HUD on the phone                                  |
| U5  |     6 | HUD on desktop                                    |
| U6  |     7 | Minimap                                           |
| U7  |     7 | World and zone map                                |
| U8  |     7 | Character and inventory                           |
| U9  |     7 | Quest HUD and log                                 |
| U10 |     4 | Chat and shop UI                                  |
| U11 |     6 | Hints once, no dev chrome                         |
| P1  |     7 | No placeholder                                    |
| P2  |     6 | No slop                                           |
| P3  |     ? | Every seen m², 360° orbit                         |
| P4  |     5 | Physics                                           |
| P5  |     7 | Stability                                         |
| P6  |     ? | Frame rate                                        |
| P7  |     6 | Sanity check of done                              |

## Category scores

| Category                      | Score | ? count |
|-------------------------------|------:|--------:|
| G Graphics                    |  6.33 |       0 |
| W Zone, content, world        |  7.08 |       0 |
| M Good and fun MMO            |  5.83 |       0 |
| A Animated and detailed       |  5.63 |       0 |
| U UI and HUD                  |  5.40 |       1 |
| P Polished, no slop           |  6.20 |       2 |
| **Overall**                   |  6.08 |       3 |

## Notes per criterion

### G: Graphics

**G1, 7.** Strength: the first frame is a real hook: a long gold
sunset, purple shadows raking across the road, the BRASSCAP water
tower and lit windows of Main Street, a banded red mesa behind
(`cap/p-load-1.png`). The faceted low-poly Leone palette holds from
the town to the Mother Lode, and none of it reads as AI concept art.
Weakness: the people are the weak link of the look; close-ups show
block faces with painted rectangle eyes and brick hands
(`cap/h04-talk.png`, `cap/h15-collect.png`). Open range between
places is flat dust and repeated scrub, so the wow fades off the
set pieces.
Evidence: `cap/p-load-1.png`, `cap/h23-to-pruitt2.png`,
`media/golden/` (`cap/media-golden-0.jpg`, `cap/media-golden-1.jpg`).

**G2, 6.** Strength: built places are dense and right: Main Street
has wanted posters, barrels, wagons, wells, telegraph wire and
signage; Pruitt's homestead has log walls, woodpile, porch lamps and
a windmill; Candlewick has strings of lanterns (`cap/h28.png`,
`cap/l-town.png`, `media/golden/hollow.jpg`). Weakness: between
places it is one dust colour with the same three scrub and cactus
props, and the mesa walls are one striped material at every scale
(`cap/h11-oldscratch2.png`, `cap/h36-climb.png`). Crates read as
plain boxes at close range (`cap/h25-fence-start.png`).
Evidence: as above.

**G3, 7.** Strength: one long low sun gives every shot long
shadows, warm rim light and a hot-gold-to-violet sky, and lamps and
windows glow (`cap/p-load-1.png`, `cap/sheet-ending.png`). The
silver crystals of the Mother Lode are lit as their own world
(`media/golden/mother-lode.jpg`). Weakness: the mines are dim and
flat by the media's own admission (Weak captions on the Sump,
Underhalt, Crowe), and Underhalt in my play read as murky purple
(`cap/sheet-voss.png`). The storm is a beige wash that flattens the
image rather than a front rolling in (`media/golden/storm.jpg`).
Evidence: as above.

**G4, 5.** Strength: the road from the North Trailhead frames the
town on purpose, and the golden frames show composed views from
the rim and the bench (`media/golden/town-from-above.jpg`,
`media/golden/high-rim.jpg`). Weakness: the camera does not keep out
of rock: walking into a slope on Telegraph Hill filled the whole
screen with flat orange (`cap/h36-climb.png`), and backing toward a
building put the drifter half-transparent against a wall
(`cap/h40-look-north.png`). The media README lists many angles
dropped because "rock filled the frame from every bearing".
Evidence: `cap/h36-climb.png`, `cap/h40-look-north.png`,
`media/README.md` ("What is not here yet").

**G5, 7.** Strength: the three worlds read at a glance: gold mesa
tops with towns and ranches, the red canyon with the green-blue
Sorrow and trestles, and blue-black mines with lantern strings or
silver crystal (`cap/media-golden-0.jpg`, `cap/media-golden-1.jpg`).
Mission Butte's white church and Perdition's grey boards are their
own places. Weakness: inside each world the mesa-top regions blur
into one another (Telegraph Hill, Lazy K and the Needles share
scrub, dust and the same wall), and the mine levels other than the
Mother Lode share one dark palette.
Evidence: `cap/media-golden-*.jpg`, `cap/sheet-draw-sorrow.png`.

**G6, 6.** Strength: telegraphs are drawn as big dashed rings with
"GET CLEAR" (`cap/sheet-sorrow.png`, `cap/sheet-voss.png`), the
Queen's death throws silver glitter, rifle shots leave tracers
(`cap/sheet-draw-sorrow.png`), and the maul's quake ring reads
(`media/combat/maul-quake.jpg`). Weakness: the player's hit flash
turns the whole drifter into a flat white silhouette
(`cap/h07-fight1.png`, `cap/h43-lowhp.png`), damage numbers pile up
into a cloud (`cap/u-voss-1.png`), and the dust storm is a static
haze. Water is a flat tint.
Evidence: as above.

### W: Good zone, good content, good world

**W1, 7.** Strength: you spawn on the stage road looking straight
at the town, with "End of the Line: follow the stage road into
Brasscap" on the tracker; within 30 s you have four places
discovered and the sheriff's close-up, and the hint says what the
thumbs do (`cap/sheet-boot.png`, `cap/h04-talk.png`). Weakness: the
first fight sits 100 m from a rustler camp and the elite Old
Scratch with a pack; my first death came at 141 s, still level 1
(`cap/h11-oldscratch2.png`). There is no horse until `mq03`, so the
first ten minutes are on foot.
Evidence: W9 table, `cap/h07-fight1.png`.

**W2, 8.** Strength: three stacked worlds, 18 regions with their own
bands, three mini dungeons (Mission, Hanging Houses, Mother Lode),
the train loop, 13 main quests, 20 side quests, 4 activity intro
quests and 12 bounties, all inside the cube (`src/game/data/quests.ts`,
`src/game/rpg/logic.ts` REGION_BANDS). I walked or fought in eight
of those regions and none felt like filler. Weakness: the levels 13
to 15 mines and the dungeons were not played by me (seen in media
only). The open range between camps is thin on content.
Evidence: `cap/sheet-draw-sorrow.png`, `cap/sheet-voss.png`,
`cap/media-features.jpg`.

**W3, 7.** Strength: the main quest is a real arc in 13 steps from
the sheriff's dollar a day to the Silver Queen hand-in, with written
voices ("They pull left. Everything out here pulls left.") and a
reward card with XP, money and an item (`cap/h15-collect.png`,
`cap/h19-accept-offer.png`). Side quests have givers with reasons
(Pruitt's stolen cattle, the Doc's venom). Weakness: I played only
`mq01` and most of `mq02`; the chain end to end is proven only by
the zone's teleporting `storyrun.sh` bot, per NEXT.md. Kill counts
are region-scoped without saying so: rustlers killed north of town
did not count for "off Telegraph Hill".
Evidence: talk log in the play notes, `NEXT.md`.

**W4, 7.** Strength: 29 common enemy types, 29 rares (Ghost Coyote
met by hand at 116 s, Roughrider Captain at the Narrows), 14 named
elites and 8 bosses, banded by region (`src/game/data/enemies.ts`).
Camps mix roles: cutthroats with gunhands, riflemen with
dynamiters, bruisers with shotgunners and lookouts. Weakness: bands
leak: level 7 to 9 Tin Hand Riflemen stand 60 m from the level 1 to
3 homestead and one killed me there; Old Scratch (level 5) sits on
the starting road. Elites are less a soft gate than a hazard you
walk into.
Evidence: `cap/h11-oldscratch2.png`, `cap/h43-lowhp.png`,
`cap/sheet-draw-sorrow.png`.

**W5, 7.** Strength: the Silver Queen is a true set piece: a
segmented silver wyrm hunting the moving train, the engineer
shouting "She is under us. The trestle.", brakes on, finish on the
trestle (queen bot log, `cap/sheet-queen.png`,
`media/combat/boss-silver-queen.jpg`). The duel with Dandy Jim is
letterboxed Leone (`cap/clip-duel.jpg`), and each boss has a place
and a wanted poster. Weakness: by NEXT.md, Boiler Bess has no clean
real fight and the Deacon kills a player who stands still in 14 s.
In my Queen run the first-person camera spent most frames on tunnel
walls and carriage roofs, not on her (`cap/sheet-queen.png`).
Evidence: as above, queen bot log in play notes.

**W6, 7.** Strength: fights come in several shapes: camps, bounty
targets, timed happenings (Wanted Man, Tin Hand Raid), duels, the
train roof fight, three dungeons and the Queen hunt
(`cap/media-features.jpg`). Weakness: in play most of these become
the same pull of three to nine enemies at once; I did not get a
duel or a bounty hand-in by hand.
Evidence: `cap/media-features.jpg`, band fight logs.

**W7, 8.** Strength: Pruitt's Fence played by hand: countdown,
timer, medal (bronze 10.4 s), "first run on the books", best kept on
the prompt (`cap/sheet-bottles.png`). The media shows a shooting
gallery, Rim Run, a horse race, handcar, ore cart, zipline, the
Longrope bridge, the Long Drop lift, train driving and a powder
range (`cap/media-features.jpg`). Weakness: I played one of the
eleven by hand; the rest are media. No vistas fired for me in 13
minutes despite 12 in data.
Evidence: `cap/sheet-bottles.png`, `cap/media-features.jpg`.

**W8, 6.** Strength: dime novels (2 of 10 found in 13 minutes, one
dropped mid-fight with its title "Deadshot Dan Among the Tin Men"),
nine collectible kinds, chests and saddlebags, and `?` pins on the
map for the unexplored (`cap/s-map-p.png`). Weakness: I found
nothing hinted by the world itself; the finds came by accident.
Evidence thin beyond data and the map.
Evidence: event log, `cap/s-map-p.png`.

**W9, 7.** Strength: notices come every 5 to 50 s through the first
eight minutes, interactions every 1 to 2 minutes, and two timed
happenings by 9.3 minutes (table below). It ebbs: menus and the
fence are calm, then a camp. Weakness: three of four deaths inside
13 minutes broke the flow, and the stretch 458 to 557 s was a
single grind against rustlers. Two of the notices (Stagecoach Draw,
The Sorrow) came from falling off the mesa.
Evidence: the W9 table.

**W10, 5.** Strength: town streets and the stage road read; the
waypoint, minimap and map always pointed somewhere real, and NPCs
stand where the waypoint says (`cap/s-map-p.png`). Weakness: mesa
edges near quest areas have no lip: walking north out of Brasscap and
backing up on Telegraph Hill both dropped me to my death ("A long
way down", 644 s; "Hard landing" into Stagecoach Draw, 620 s); the
Lazy K camp has a 25 m cleft beside it that the camp could not
follow me into (`cap/sheet-lazyk2.png`). Slopes up Telegraph Hill
crawled and pinned the camera in rock (`cap/h36-climb.png`).
Evidence: event log, `cap/h37.png`, `cap/sheet-lazyk2.png`.

**W11, 8.** Strength: happenings fire on their own with a banner, a
timer card and a fail branch: Stranded Stage at 170 s ended "out of
time" at 294 s; Wanted Man (Diamondback King, 2:02) at 557 s ended
"you went down" (`cap/h36-climb.png`, event log). Nine kinds in data
including a dust storm, a raid, a stampede and a silver strike.
Weakness: I saw no signal from afar for either (no smoke, no sound
cue I could see); they came as banners.
Evidence: event log, `cap/media-features.jpg`.

**W12, 8.** Strength: the pillars from the brief are all here and
playable: the looping train, a locomotive to drive, the Queen
hunting the rails, quick-draw duels, mines under the mesa, Leone
light. The duel and the Queen on the trestle are clips someone
would share (`cap/clip-duel.jpg`, `media/clips/silver-queen.mp4`).
Weakness: lariat onto the moving train was never built (NEXT.md).
The charm is strongest in staged media; in my own play the
signature moments were behind level gates.
Evidence: as above.

### M: Good and fun MMO

**M1, 4.** Strength: happenings and storms run without you, NPCs
bark lines on a cooldown, and the train keeps looping. Weakness: the
17 named NPCs stand on their marks with no routines, there are no
townsfolk passing on Main Street, no other adventurers, no ghosts
or leaderboards, and no chat (`src/game/rpg/npcs.ts`;
`cap/h16-mainstreet.png`). It feels like a well-dressed single
player town.
Evidence: as above.

**M2, 7.** Strength: levelled by kills and quests (1 to 3 in 13
minutes), region banners say the band ("Telegraph Hill, Lv 1–3"),
nameplates and target frames lead with the level, and givers show
`?` and `!` (`cap/h23-to-pruitt2.png`, `cap/h07-fight1.png`).
Shops lock gear by level. Weakness: the bands are not respected by
the world (see W4), and I saw no grey versus yellow `!` difference
in play.
Evidence: as above.

**M3, 8.** Strength: Brasscap is a full hub: sheriff, bounty board
with wanted posters, saloon, gunsmith, Quint Mercantile, Doc
Halloran's, Reed Livery, the depot and the Long Drop, all
discovered within 30 s of walking in, with a hitching post for
travel (event log, `cap/l-town.png`). Weakness: it is quiet; the
hub has no crowd (see M1).
Evidence: event log 3 to 9 s, 624 to 675 s.

**M4, 6.** Strength: accept (offer card with objectives and
rewards), track (tracker and map line), turn in (reward card),
talk (close-up with typewriter text), buy and sell (quantity
stepper) all worked by hand (`cap/h19-accept-offer.png`,
`cap/s-sell-detail.png`). Weakness: there is no chat system at all,
which is half of what this row asks for. Full bags refuse a hand-in
(NEXT.md).
Evidence: as above.

**M5, 6.** Strength: drops are thematic (pelts, rattler skin, tin
scrap, Tin Hand badge, a Miner's Pick from a guard), pelts sold for
money, and the gunsmith's list shows upgrades to aim for by level
(`cap/s-shop-p.png`). Weakness: early money is tight (5 to 46 in 13
minutes) and NEXT.md says late money has little to buy, so the sink
runs dry. Loot toasts are the only loot feedback.
Evidence: `cap/s-shop-p.png`, `cap/s-sell-p.png`.

**M6, 6.** Strength: the loop exists: kill, level, sell, buy the
Navy pair, take harder camps; activities end on a medal and a best.
Weakness: my 13-minute session ended in a death to a level 7 to 9
rifleman, not on a payoff; the climb from level 1 is slow and
punishing.
Evidence: W9 table.

**M7, 4.** Strength: telegraphs are drawn and named ("GET CLEAR"),
the roll clears them, there are hurt-direction marks and a coach
line for each new threat ("Under fire, keep moving"), and the
zone's own roll bot beat Voss and the Queen (`cap/sheet-voss.png`).
Weakness: the two-attacker rule is broken everywhere: five on me at
level 1 (Old Scratch's pack), five rustlers at level 2, four
Tin Hands at Lazy K, six to nine at the Narrows, ten Tinplates with
Voss. I died four times by hand in 13 minutes, and once a level 5
geared drifter died in 20 s to a band-correct camp.
Evidence: `cap/h11-oldscratch2.png`, `cap/h32-gunfight.png`,
`cap/sheet-lazyk.png`, band fight logs.

**M8, 6.** Strength: run, sprint, roll, jump, ladders, cliff lifts,
ziplines, ore carts, a handcar, the horse and the train are all in
(media and data); on foot the drifter covers Main Street in seconds.
Weakness: I had no horse in my 13 minutes (granted later) and slopes
slowed me to a crawl (4 m in 9 s on Telegraph Hill). Horse feel is
media only, so this is capped.
Evidence: `cap/h36-climb.png`, `cap/clip-gallop.jpg`.

**M9, 6.** Strength: D35 is met: drawing the revolvers swings to a
first-person view with both guns up and a crosshair in about a
second, holstering returns to third person, and melee stays third
person (`cap/h21-draw-1.2s.png`, `cap/l-aim.png`). Weakness: on
desktop, aim is held on the right button, not toggled
(`src/input/kbm.ts` sets `aim` on mousedown and clears it on
mouseup). First person at melee range fills the screen with the
enemy's torso (`cap/sheet-lazyk.png`).
Evidence: as above.

**M10, 7.** Coverage only; not heard. Music states explore, town,
combat, boss, duel, mine and victory (`src/audio/music.ts`), about
95 synthesised effects (`src/audio/sfx.ts`) and five ambience beds:
wind, canyon, cave, storm, town (`src/audio/ambience.ts`); the
trailers carry the game's own score. Weakness: all of it is
procedural and NEXT.md says nobody has heard a whole session.
Evidence: source files named.

**M11, 4.** Strength: reasons to come back exist: personal bests
on every course, Old Thunder and Gentleman Ash at level 20,
bounties, collectibles, and the ending toast says so ("Bounties,
courses and Old Thunder are still out there"). Weakness: there is no
day and night by design (the sun never moves) and the dust storm is
the only weather; no resets or meta clock seen.
Evidence: `media/README.md`, `src/game/queen.ts`.

**M12, 6.** Strength: the Western fantasy is strong enough that I
would want to see another zone built like this. Weakness: the
unfair pulls and edge deaths in the first quarter hour would lose
many players before the train and the Queen.
Evidence: the play as a whole.

### A: Well animated, well detailed

**A1, 6.** Strength: the drifter reads at once: wide hat, red
bandana, bandolier, long duster, holsters, on style
(`cap/h23-to-pruitt2.png`). Weakness: the face is a dark block and
the hands are bricks; I did not see gear change the model (hat and
coat slots exist).
Evidence: as above, `cap/s-character-p.png`.

**A2, 5.** Strength: run, roll and land poses read in stills, the
duster swings, and the camera kicks on hard landings. Weakness:
stills only; I could not judge starts, stops and feet on slopes, and
the white hit flash hides the body (`cap/h07-fight1.png`).
Evidence: as above.

**A3, 6.** Strength: hit-stop on heavy hits and the Queen's death
(`game.hitstop`, `src/game/queen.ts`), camera shake, a maul quake,
fanned revolvers, two-handed first-person guns with recoil and ammo
(`cap/sheet-bottles.png`, `media/combat/revolvers-fan.jpg`).
Weakness: the first-person arms and guns are coarse blocks, and the
sabre arc "does not read in a still" by the media's own caption.
Evidence: as above.

**A4, 7.** Strength: types are distinct by silhouette: coyotes,
rattlers, rustlers with knives, Tin Hands with tin breastplates and
red bandanas, Tinplate guards in buckets, wyrms, scorpions, cougars,
and the Silver Queen as a huge segmented crystal tower
(`cap/media-combat-0.jpg`, `cap/media-combat-2.jpg`,
`cap/h32-gunfight.png`). Weakness: the human enemies share one
faceless body; rustlers are dark featureless shapes up close.
Evidence: as above.

**A5, 6.** Strength: wind-ups are telegraphed with rings, wyrms
burrow and surface, the Queen dives and rises, riders ride. Weakness:
stills only; enemies at the Lazy K stood on the lip and did not try
to reach me in the cleft below.
Evidence: `cap/sheet-sorrow.png`, `cap/sheet-lazyk2.png`.

**A6, 5.** Strength: each named NPC is recognisable by costume and
title: the sheriff's star and hat, Fitch's apron and beard, Pruitt's
blue dress, Dandy Jim's red coat and feather (`cap/h17-fitch.png`,
`cap/clip-duel.jpg`). Weakness: the close-up camera pushes into
faces that are flat slabs with rectangle eyes; at that distance it
looks unfinished.
Evidence: `cap/h04-talk.png`, `cap/h15-collect.png`.

**A7, 4.** Strength: talk close-ups give a gesture (the sheriff's
raised hand) and NPCs bark lines. Weakness: no routines, no walking
townsfolk; NPCs stand still on their marks (see M1). NEXT.md notes
the talk camera fails for Wen in her cage.
Evidence: `cap/h04-talk.png`, `src/game/rpg/npcs.ts`.

**A8, 6.** Strength: the horse and the Silver Queen are real
creatures with motion in the clips; Lariat Lou rides a horse in a
fight (`cap/sheet-draw-sorrow.png`). Weakness: the horse is seen
only in media and its frames are small; vultures "circle above the
frame" and never read.
Evidence: `cap/clip-gallop.jpg`, `media/README.md`.

### U: UI and HUD well designed

**U1, 2.** Strength: the loading card names the zone in a good
serif on a dark ember gradient. Weakness: there is no title screen:
the game boots straight into play with no menu, no continue or new
game, no settings first (`src/main.ts`, `cap/sheet-boot.png`).
Evidence: `cap/p-boot-1.png`.

**U2, 3.** Strength: flavour messages ("Saddling up", "Raising the
mesa", "Laying track", "Ride out") and a gold progress bar.
Weakness: a plain gradient with two words and a bar; nothing to look
at, far from "the detailed loading screen" (`cap/p-boot-1.png`).
Evidence: as above, `src/game/game.ts`.

**U3, 5.** Strength: exploring, the portrait HUD is light: a plate,
a minimap, one tracker line and four small menu buttons
(`cap/h23-to-pruitt2.png`). Activities take over one card
(`cap/sheet-bottles.png`). Weakness: the HP bar is always on, the
region and "Discovered" banners sit mid-screen, toasts stack five
deep after a respawn (`cap/sheet-lazyk.png`), and the first-person
fight HUD grows to ten to twelve buttons.
Evidence: as above, `cap/sheet-voss.png`.

**U4, ?.** Per the anchors. Layout measured in emulation: portrait
exploring shows stick, one large primary, two small skills, roll,
jump, tonic (seven); first-person fight shows stick plus up to
twelve buttons (pistol, melee, swap, jump, reload, two skills, aim,
roll, lariat, dynamite, tonic) and they move between exploring and
aiming (`cap/h21-draw-1.2s.png`, `cap/sheet-voss.png`). Landscape
puts the minimap top-left and menus top-right in a Genshin-like
layout with no overlaps seen (`cap/sheet-ld.png`).

**U5, 6.** Strength: desktop has its own HUD: a centred action bar
with HP above it, minimap and tracker top-right, panels as centred
windows with a side nav (`cap/media-hud-d.jpg`). Weakness: the
action bar and type are small for 1440x900, and it is a light HUD
rather than a GW2 or Black Desert density (no target of target, no
buffs, no party or chat frames). Media only.
Evidence: `cap/media-hud-d.jpg`.

**U6, 7.** Strength: a round parchment minimap with contour shading,
`?` and `!` pins, the player arrow and region name; tapping opens
the map (`cap/h23-to-pruitt2.png`). Weakness: the parchment is low
contrast; enemies are not shown, and at Underhalt it is a brown
smear.
Evidence: as above, `cap/sheet-voss.png`.

**U7, 7.** Strength: a parchment zone map with contours, the
tracked objective as a labelled pin and dotted route, `?` fog pins
for the unexplored, hitching posts, a full legend and zoom
(`cap/s-map-p.png`, `cap/sheet-ld.png`). Weakness: labels collide
with pins, and the three stacked worlds share one top-down sheet,
so the mines are hard to plan on. Single zone, cap 8.
Evidence: as above.

**U8, 7.** Strength: clean, consistent panels: 20-slot saddlebags
with sort, item detail with Equip I and II and Drop, a rider sheet
with gear slots around a silhouette and the XP bar
(`cap/sheet-screens-p.png`, `cap/s-item-detail-p.png`). Weakness:
the rider shows a flat icon, not the drifter; stats sit below the
fold on a phone.
Evidence: as above.

**U9, 7.** Strength: the tracker always names the next step with a
count ("Run the rustlers off Telegraph Hill 5/6"), the journal
splits active, available and done, and the map draws the route
(`cap/s-quests-p.png`). Weakness: region-scoped kill steps do not
say so, and after a hand-in the tracker went blank until I found
the next giver.
Evidence: as above, play log.

**U10, 4.** Strength: the shop is quick and good: buy and sell tabs,
level locks shown, a quantity stepper on sell, money and slots at
the top (`cap/s-shop-p.png`, `cap/s-sell-detail.png`). Weakness:
there is no chat at all, no icon, no badge, no log.
Evidence: as above.

**U11, 6.** Strength: hints come once, in context, and match the
device ("Left thumb walks. Right thumb looks around.", "Hurt: tap
the bottle to drink a tonic."); no dev chrome in the player build
(`cap/sheet-boot.png`, `cap/sheet-voss.png`). Weakness: arriving at
Underhalt by travel showed the wrong banner ("The Stage Road, Lv
1–3", `cap/u-underhalt-arrive.png`).
Evidence: as above.

### P: Polished and detailed, no slop

**P1, 7.** Strength: no grids, stencils or grey stand-ins anywhere I
went; every prop is painted in the palette. Weakness: some props are
bare boxes (crates at the fence) and the FP gun arms are primitive.
Evidence: `cap/h25-fence-start.png`, `cap/h29-bottles-fp.png`.

**P2, 6.** Strength: one style from the trailhead to the Queen.
Weakness: camera inside rock, a wrong travel banner, stacked toasts,
a purple slab across the Pump House golden frame
(`media/golden/pump-house.jpg`), and dim mine corners the media
admits to.
Evidence: `cap/h36-climb.png`, `cap/u-underhalt-arrive.png`.

**P3, ?.** No 360° orbit was shot. The media notes many dropped
angles where rock filled the frame.

**P4, 5.** Strength: bodies and the train behave; the drifter rode
the train roof for four minutes in the Queen fight with no falls
(`falls 0`). Weakness: the camera collides poorly with terrain
(`cap/h36-climb.png`), a 25 m drop at Lazy K was survivable and left
the camp unable to follow (`cap/sheet-lazyk2.png`), and my walk
snagged on the water tower legs (`cap/h01-stuck.png`).
Evidence: as above.

**P5, 7.** Strength: no console errors, no soft locks, death and
respawn always worked; `tsc` clean and 528 tests pass. Weakness:
debug teleports into unloaded interiors fell through the world
(y = -7274), and unguarded edges kill; NEXT.md lists an open edge at
the Mission forecourt.
Evidence: build and test output above, band logs.

**P6, ?.** Headless, desktop GPU under shared load, 402x874 at DPR 2
in Brasscap: 60 fps, 816 draw calls, 1.94 M triangles, 597
geometries, 209 textures, 108 MB JS heap (`renderer.info`). That
draw-call and triangle count is heavy for a phone (NEXT.md says the
same); never run on an iPhone.

**P7, 6.** Fresh run to the boss: not seen by me; the zone's
`storyrun.sh` reaches the Queen hand-in with teleports and cheat
kills (NEXT.md), and the Queen fell to the zone's `queen.js` on
`lvl=20&gear&queen` (debug-boosted). Death and restart: seen seven
times, respawn at the nearest hitching post with full HP and the
"Gone to Boot Hill" card (`cap/h43-lowhp.png`). Zone complete: the
ending roll exists (crane shots, "Brasscap Mesa: the line runs
free", "Thank you for riding", `cap/sheet-ending.png`), fired from
the page, not reached in play.

## W9 timings

Game clock, fresh save, phone portrait, 0 to 800 s.

| t (s) | What                                             | Kind      |
|------:|--------------------------------------------------|-----------|
|     0 | Stage road; town and water tower ahead; quest    | notice    |
|   3–9 | Telegraph Office, Bounty Board, Sheriff, Saloon  | notice    |
|    24 | Sheriff Ada Larkin, close-up talk                | interact  |
|    75 | Coyote pack; fight                               | interact  |
|   116 | Old Scratch (elite), Ghost Coyote (rare)         | notice    |
|   141 | Died to Old Scratch                              | death     |
|   145 | Fitch's Guns discovered on respawn               | notice    |
|   170 | Stranded Stage happening, timed                  | set piece |
|   210 | Turn in to Larkin, reward card                   | interact  |
|   260 | Fitch talk, shop, sell pelts, equip guns         | interact  |
|   294 | Stranded Stage fails, out of time                | notice    |
|   323 | Shooting Gallery discovered                      | notice    |
|   336 | Pruitt Homestead, Telegraph Hill Lv 1–3          | notice    |
|   353 | Hester Pruitt talk                               | interact  |
|   424 | Dime novel 2 of 10                               | notice    |
|   458 | Pruitt's Fence, bronze 10.4 s, best kept         | interact  |
|   491 | Telegraph Hill rustlers, five at once            | interact  |
|   557 | Wanted Man: Diamondback King, 2:02               | set piece |
|   620 | Fell into Stagecoach Draw; Wanted Man failed     | death     |
|   624 | Mercantile, Doc, Depot, the Long Drop            | notice    |
|   644 | Walked off the town edge into the Sorrow         | death     |
|   675 | Reed Livery discovered                           | notice    |
|   755 | Level 3                                          | notice    |
|   790 | Killed by a Tin Hand Rifleman at the homestead   | death     |

Read: notices every 5 to 50 s up to 460 s, then gaps of 60 to 100 s
filled by fights. Interactions every 1 to 2 minutes. Set pieces at
170 s and 557 s, inside 5 to 15 minutes. Four deaths in 13 minutes.

## Top five strengths

1. A strong, consistent Leone sunset look from the first frame, with
   three worlds that read at a glance (G1, G3, G5).
2. Deep content for one zone: 18 banded regions, 13-step main
   quest, 20 side quests, 12 bounties, 8 bosses, 14 elites, 29 rares
   (W2, W4, W5).
3. Real activities with medals and bests, played by hand at Pruitt's
   Fence, plus ten more in media (W7).
4. Happenings with timers and fail branches that fire without you
   (W11).
5. Signature moments that fit the brief: the train loop, the Queen
   hunting it, the letterboxed duel, D35 first person on the draw
   (W12, M9).

## Top ten gaps

Ranked by how much fixing each would raise W and M.

1. **Fair fights (M7, W1, M6).** Camps pull three to nine at once,
   and an elite and a camp sit by the first quest road. Cap attackers
   at two, stagger the rest, keep elites off the level 1 to 3 roads.
2. **Band leaks (W4, M2).** Level 7 to 9 riflemen reach the level 1
   to 3 homestead and killed me there. Keep each band's guns out of
   the band below.
3. **Unguarded edges (W10, P4, P5).** Town and Telegraph Hill drop
   to death with no lip or warning; add rails, slopes or a ledge
   catch like Perdition's `rimRail`.
4. **The world is not alive (M1, A7).** Give the 17 NPCs routines,
   add passers-by on Main Street, and some async presence.
5. **No chat (U10, M4).** Add the light icon-and-badge chat the
   rubric asks for (NPC lines, quest and loot log).
6. **No title screen, a bare loading card (U1, U2).** Add a title
   with continue and new game, and a detailed loading scene.
7. **Camera in terrain (G4, P4).** Pull the boom in against rock and
   slopes; never fill the screen with wall.
8. **No day and night, one weather (M11).** Even a slow cycle of the
   one sunset (gold to dusk to night lanterns) would add a reason to
   return.
9. **Faces and hands (A6, A1).** The talk close-up is the worst
   place to show block faces; carve features or pull the camera back.
10. **Combat HUD clutter (U3, U4).** Twelve buttons in first person
    and stacked toasts; cut to the action budget and one toast slot.

## Fix first

- No P row scored 0 to 2.
- Broken or unfair mechanics: unguarded mesa edges that kill in town
  and on the first quest hill; level 7 to 9 riflemen reaching the
  level 1 to 3 homestead; camps pulling far more than two attackers;
  the travel arrival banner naming the wrong region; desktop aim is
  hold, not toggle; Boiler Bess has no clean real fight (NEXT.md).

## Verdict

Brasscap Mesa is the most content-rich clean room I can picture for
one zone: a nailed sunset Western look, three worlds stacked in a
cube, a train you ride, fight on and drive, a Queen that hunts it,
duels, eleven activities with bests and happenings with timers. It
is close to the bar as a world, and below it as a fun MMO. What
stops it is the first quarter hour: fights pull too many at once,
bands leak, edges kill, and I died four times by level 3, so the
payoff is behind punishment. Around that, the zone feels like a
beautiful single-player set (no crowd, no routines, no chat, no day
and night), and the front door (no title, a bare loading card) and
the close-up faces undersell what is inside.

```json
{"zone": "Brasscap Mesa", "side": "cleanroom",
 "sha": "6bb9a5fdf7f7938d3ff713a7d57b6cec73aaed8f",
 "author": "opus",
 "scores": {"G1": 7, "G2": 6, "G3": 7, "G4": 5, "G5": 7, "G6": 6,
  "W1": 7, "W2": 8, "W3": 7, "W4": 7, "W5": 7, "W6": 7, "W7": 8,
  "W8": 6, "W9": 7, "W10": 5, "W11": 8, "W12": 8,
  "M1": 4, "M2": 7, "M3": 8, "M4": 6, "M5": 6, "M6": 6, "M7": 4,
  "M8": 6, "M9": 6, "M10": 7, "M11": 4, "M12": 6,
  "A1": 6, "A2": 5, "A3": 6, "A4": 7, "A5": 6, "A6": 5, "A7": 4,
  "A8": 6,
  "U1": 2, "U2": 3, "U3": 5, "U4": null, "U5": 6, "U6": 7, "U7": 7,
  "U8": 7, "U9": 7, "U10": 4, "U11": 6,
  "P1": 7, "P2": 6, "P3": null, "P4": 5, "P5": 7, "P6": null,
  "P7": 6}}
```
