# Signal Dunes, clean room: opus review

> Written by: Claude (opus reviewer, blind)

| Field   | Value                                                  |
|---------|--------------------------------------------------------|
| Zone    | Signal Dunes                                           |
| Side    | cleanroom                                              |
| Repo    | `~/projects/game-demos/signal-dunes-clean-room`        |
| SHA     | `5c253924807a27d7f932311493db604990b2aacf`             |
| Status  | `## main...origin/main`, clean, level with origin      |
| Author  | opus                                                   |
| Date    | 2026-12-01                                             |
| Port    | 5250                                                   |
| Browser | `--session zr-signal-dunes-cleanroom-opus`             |

Evidence paths below use two short roots:

- `S/` = my captures, in this repo at
  `tmp/zone-review/signal-dunes-cleanroom-opus/shots/`.
- `M/` = the zone's own media library (shot at `aa92536`), at
  `~/projects/game-demos/signal-dunes-clean-room/docs/media/`.

## How it was run

- `git fetch origin`; `git archive 5c25392 | tar -x` into
  `tmp/zone-review/signal-dunes-cleanroom-opus/src`; `node_modules`
  symlinked to the repo's. Worked.
- `npx vite build` in the scratch copy (0.8 s, one 5.2 MB chunk
  warning). Worked.
- `npx vite preview --host 127.0.0.1 --port 5250 --strictPort`. Worked,
  but it was killed twice from outside (exit 144, the shared machine);
  after that I served `dist/` with `python3 -m http.server 5250` in a
  detached session, which was also killed twice and restarted each time.
- `agent-browser --session zr-signal-dunes-cleanroom-opus`, viewports
  402x874 (DPR 2), 874x402 and 1440x900. The browser profile was reset
  three times by the same outside kills, wiping the local save.
- Bots: my own pilot (`pilot.js` in scratch, drives the hero through
  `G.input`'s virtual source, the same path as the touch stick), and the
  zone's `tools/survive.js`, `tools/fightplay.js`, `tools/bossplay.js`
  (with its `/src` import stubbed for the built page).
- Play log: the first 15 minutes by hand from New Game (wall clock
  timed). At 5:58 the browser died; I resumed at the same quest step
  (`G.cheat.jump('main_02_lastwater:rock')`, level 2) and went on to
  15:00. After that every band, elite and the boss were reached with
  `G.cheat.jump` + `G.cheat.level` (forged; noted where it matters).
- Stopped: browser closed, my server pid killed, `dist/` removed.

## Score table

Full strength / weakness / evidence for each id follows the table.

| Id  | Score | Short                                               |
|-----|------:|-----------------------------------------------------|
| G1  |     6 | Coherent warm low-poly desert; title frame lands    |
| G2  |     5 | Town dressed; Glass Flats and box props thin        |
| G3  |     6 | Seven moods, haze, shadow; some black ground        |
| G4  |     5 | Vistas framed; play camera jams into walls          |
| G5  |     8 | Erg, oasis, bones, glass, red canyon all distinct   |
| G6  |     6 | Trails, sparks, cores, storm; lightning weak        |
| W1  |     6 | Wreck hook + First Sight; lethal for idle L1        |
| W2  |     8 | Six regions, dungeon, 10 chapters, 80 finds         |
| W3  |     8 | Rich main line, side quests, one order bug          |
| W4  |     8 | 15+ types, rares seen in every band, elites         |
| W5  |     7 | Walking-mountain boss, Cantor, Rusk                 |
| W6  |     6 | Bounties, happenings, holds; no arenas or waves     |
| W7  |     7 | Whip climb, race, Singer ride, archery, vistas      |
| W8  |     7 | 40 shards, 12 tablets, 8 vistas, 20 more            |
| W9  |     7 | Notice < 30 s, interaction ~1 min, set piece ~2 min |
| W10 |     5 | Walls and counters snag; camel stalls               |
| W11 |     8 | Timed caravan attack with fail; storm wall          |
| W12 |     8 | The skyline mountain stands up and walks            |
| M1  |     5 | Caravans, barks, breaches; no adventurers or chat   |
| M2  |     6 | Levels 1-15 from kills; level badges, no con hue    |
| M3  |     8 | Lastwater: warden, 3 shops, board, archivist        |
| M4  |     6 | Quests and shops work end to end; no chat           |
| M5  |     7 | Drops, rare finds, tiered shop sinks to 3375        |
| M6  |     7 | Chapter payoff every ~5 min; gear and levels        |
| M7  |     5 | Telegraphs and dodges, but packs of 4-6 and gibs    |
| M8  |     6 | Run 6.4 m/s, whip pull; camel trots slower          |
| M9  |     6 | 3P, FP bow swap, ADS toggle; poor collision         |
| M10 |     7 | 13 music states, 7 beds, 159 SFX (coverage only)    |
| M11 |     6 | Moods per chapter, sandstorm; no clock              |
| M12 |     6 | Yes, with fairer fights and a better camera         |
| A1  |     6 | Hooded robe, cloth cape, weapons on the back        |
| A2  |     5 | Grapple, climb, slide; cape flaps through things    |
| A3  |     6 | Trails, hit-stop, flinch, numbers, deaths           |
| A4  |     6 | Distinct silhouettes; golems and wardens blobby     |
| A5  |     5 | Telegraphs exist; motion barely seen                |
| A6  |     5 | One body, told apart by hats and colour             |
| A7  |     4 | Barks and talk camera; Imra faces away              |
| A8  |     6 | Saddled camels, gaits; Singer reads as a smear      |
| U1  |     8 | Live scene, serif title, Continue with timestamp    |
| U2  |     1 | No loading screen: 4-8 s of flat dark brown         |
| U3  |     4 | Permanent HP, 10 buttons, banners on crosshair      |
| U4  |     5 | Portrait and landscape both built; over budget      |
| U5  |     6 | Keyed hotbar, HP orb, log; GW2-ish, sparse          |
| U6  |     7 | Compass minimap, foes, POIs, region name            |
| U7  |     7 | Parchment chart, fog, pins, legend, zoom            |
| U8  |     5 | Slots and grid; no stats sheet, generic icons       |
| U9  |     8 | Clear tracker; journal with story and discoveries   |
| U10 |     5 | Shop is excellent; chat does not exist              |
| U11 |     7 | One-line hints at first use; no dev chrome          |
| P1  |     6 | Few stand-ins: plain blocks, black-slab windows     |
| P2  |     6 | One style; thin corners in Glass and Wormgrave      |
| P3  |     5 | Orbit shows dark patches; camera inside geometry    |
| P4  |     5 | Camel stalls and throws; cape and camera clip       |
| P5  |     7 | No JS errors seen; one missing SFX id, one bug      |
| P6  |     ? | 60 fps headless in town; not a phone                |
| P7  |     5 | Boss beaten, epilogue, save works; run forged       |

## Criteria in full

### G: Graphics

**G1 Look and feel: 6.**
Strength: one coherent look, a warm, sun-bleached low-poly desert with
strata-banded rock massifs and rippled dunes; the title screen (a live
camp in front of Lastwater and the Sleeper) is a real first-frame
moment, and nothing reads as AI-concept slop. Weakness: it stops short
of a nailed style; town buildings are plain extruded boxes with
black-slab windows and the golems and wardens are untextured faceted
blobs, so close up it looks like a well-lit prototype. Evidence:
`S/01-title-portrait.png`, `S/10-lastwater-arrive.png`,
`S/55-erg-clatter-approach.png`, `M/golden/lastwater-aerial.jpg`.

**G2 Detail of the zone: 5.**
Strength: Lastwater is dressed with bunting, awnings, lanterns, pots,
carts, palms and a pool; the Wormgrave has giant rib arches and banner
poles. Weakness: away from the town it thins out; the Glass Flats are a
near-empty cracked plain, the Wormgrave spire base is plain brown boxes,
and the building walls have no trim, doors or texture beyond cracks.
Evidence: `S/25b-bounty-choices.png`, `S/64-golem.png`,
`S/51-bonepicker-fight.png`, `S/52-bonepicker-fight2.png`.

**G3 Light and image: 6.**
Strength: soft sun shadows, haze with distance, bloom on the cores and
seven sky moods (dawn to boss dusk) plus a sandstorm that reads; the
boss wake in dusk haze is properly moody. Weakness: some ground reads
flat black or navy in shadow (Wormgrave), night is very dark, and there
is no AO, so props float a little on the sand. Evidence:
`S/75-it-walks-1.png`, `S/53-wormgrave-orbit2.png`,
`M/zone/lastwater-night.jpg`, `M/zone/erg-sandstorm.jpg`.

**G4 Composition: 5.**
Strength: the designed views are framed well: First Sight, the watch
post on Lastwater Rock and the Sleeper on every skyline. Weakness: the
gameplay camera has no occluder fade and poor collision, so it jams
into walls, awnings, golems and the boss (half the frame a wall in
town, a golem filling the frame mid-fight, the finale shot from inside
the boss). Evidence: `S/09b-approach.png`, `S/12-nettle.png`,
`S/63-glass-fight.png`, `S/84-boss-end.png`,
`M/features/market-life.jpg`.

**G5 Biomes look distinct: 8.**
Strength: each region reads in one glance by shape and colour: gold
Erg dunes, the green oasis ring of Lastwater, the bone-arched violet
Wormgrave, the white Glass Flats, the red slot canyons of Redwall and
the orange-lit Undercroft. Weakness: the Glass Flats are distinct by
colour more than by shapes, and two biomes share the same rock massif
kit. Evidence: `S/50-wormgrave-approach.png`, `S/62-glass-flats.png`,
`S/66-rusk-fight.png`, `S/70-undercroft-hall.png`,
`S/13-map-portrait.png`.

**G6 Effects: 6.**
Strength: swing trails, hit rings, debris chips, damage and heal
numbers, glowing boss cores, a cyan signal beam per lit spire, a
sandstorm wall and Singer breaches. Weakness: effects are simple
flat-shaded shapes; lightning over the Glass Flats is admitted weak by
the media README, and the Singer breach frame is a dark smear.
Evidence: `S/56-old-clatter.png`, `S/77-boss-1.png`,
`S/91-singer-breach.png`, `M/README.md` ("What is not here yet").

### W: Good zone, good content, good world

**W1 First five minutes: 6.**
Strength: a strong hook: a wrecked caravan under attack, a caravan
master who lived, a waterskin, then First Sight with the Sleeper on the
skyline and a clear tracker and waypoint to Lastwater. Weakness: four
skitterers aggro at spawn and killed my idle level-1 hero within about
40 s, and at 1:55 a pack of four level-3 jackals plus a rare howler on
the main road killed her again (respawn at the wreck). Evidence:
`S/03-newgame-0s.png`, `S/05-imra-dialog.png`, `S/07-first-sight.png`,
play log 0:40 and 2:04 deaths.

**W2 Zone depth: 8.**
Strength: Lastwater, the Great Erg, Wormgrave, Glass Flats, Redwall,
the Sleeper and the Undercroft dungeon, a 10-chapter main line from
level 1 to 15, and 40 shards, 12 tablets, 8 vistas and 20 more finds.
Weakness: the Glass Flats feel more like a fight floor than a place.
Evidence: `S/33-journal-portrait.png`, `S/45-map-desktop.png`,
`src/quests/content/mainQuest.ts` (10 chapters, ~50 steps).

**W3 Zone quests: 8.**
Strength: the main quest has real writing (Tamsin "keeps the count",
the Archivist's four Voices and the worn fifth line) and pays off at
the boss; side quests (Rubbings, The Dry Run, The Lost String) and a
bounty board have reasons and rewards. Weakness: Hask offers The Dry
Run with "You rode Patience to the Erg and back" before you have ever
mounted her; dialogue choices loop back to the same lore. Evidence:
`S/28-archivist.png`, `S/25b-bounty-choices.png`, play log 11:30 (Hask
dialogue), `S/33-journal-portrait.png`.

**W4 Zone enemies: 8.**
Strength: I fought skitterers, jackals, howlers, bonepickers, carrion
kites, dune rays, glasslings, golems, raiders, marksmen, lancers and
vault wardens, met a rare in every band (Pale Howler, Gilded
Skitterer, Bonepicker Elder, Prism Glassling, Banner Duelist, Gilt
Finback), and elites that gate (Old Clatter killed my level-6 hero).
Weakness: rares look like the base type with a tint; packs come big.
Evidence: `S/52-bonepicker-fight2.png`, `S/58-clatter-emerge.png`,
`S/67-rusk-fight2.png`, `S/71-warden-fight.png`.

**W5 Special bosses: 7.**
Strength: Uzur-Tor is the brief made real: the "mountain" on the
skyline stands up in a cutscene and the fight is legs, heart, then a
whip climb to the crown, followed by a fall and an epilogue; Captain
Rusk and the Cantor are named set pieces. Weakness: the bot broke all
four leg cores and both heart cores taking zero damage (111 s, 204 s),
so the boss threatens a ranged player little until the climb; the
Cantor's room is flat. Evidence: `S/75-it-walks-1.png`,
`S/79-boss-3.png`, `S/82-boss-climb-1.png`, `M/combat/the-cantor.jpg`,
boss log (`__boss.log`: legs 111 s, heart 204 s, done ~369 s).

**W6 Combat activities: 6.**
Strength: kill-count and wanted bounties, happenings (caravan attack,
storm-born rares in the sandstorm), the Hold the Marrow defence and the
dungeon each play differently. Weakness: no arena, no wave mode, no
repeatable contract that changes the fight; most combat is "clear the
camp". Evidence: `S/26-bounties-panel.png`, `S/86-epilogue.png`
(Sandstorm Front hunt), `src/quests/content/happenings.ts`.

**W7 Non-combat activities: 7.**
Strength: the whip pulls you 25 m up a cliff in one crack, there is a
timed camel race, an archery and kite range in first person, vistas,
echo tablets, Undercroft chord puzzles and the Singer ride. Weakness:
the race fails easily on stalls, and the dune slide is only seen in
the library's own frame, which reads weak. Evidence:
`S/20-whip-grapple-2.png`, `S/23-bow-draw.png`,
`S/30-camel-mounted.png`, `M/features/singer-ride.jpg`,
`M/features/dune-slide.jpg`.

**W8 Exploring pays: 7.**
Strength: discovery banners give XP, vistas count toward 8, the
journal tracks 40 shards, 12 tablets, 8 vistas and 20 more, and the
Archivist gives a side quest for the tablets. Weakness: I found
vistas and oases on the road; I saw no hinted secret that pulled me
off it in 15 minutes. Evidence: `S/33-journal-portrait.png`, play log
1:45 (vista 1/8), 7:12 (Well-Pool), 13:07 (Dry Sister).

**W9 Density and flow: 7.**
Strength: measured below: a notice under every 30 s, an interaction
about every minute and a set piece every 2-3 minutes. Weakness: it
does not ebb: minutes 6-12 are a run of NPC talks in town with no
fight, then the camel race throws you straight into a pack. Evidence:
W9 table below; `S/log-session2.txt` is at
`tmp/zone-review/signal-dunes-cleanroom-opus/log-session2.txt`.

**W10 Built well: 5.**
Strength: roads run gate to gate through Lastwater, the waypoint and
distance marker always point the way. Weakness: walking straight at an
NPC often hits a wall or counter (Old Nettle behind his stall took
four tries), Nettle's shop prompt hides his talk prompt, the board
only answers when faced, and the camel stalled to 0 m/s five times on
one race leg. Evidence: `S/12-nettle.png`, `S/12b-nettle.png`, play log
11:58-13:20 (camel speed 0.0-0.5 for 4-10 s at a time).

**W11 Happenings: 8.**
Strength: "Caravan Under Attack" arrives as a banner with a 1:00
timer, a waypoint, and a real fail branch ("Out of time. The caravan
is lost."); the sandstorm front is a brown wall seen crossing the
zone; the camel race has a timer and a retry. Weakness: the race
restarts with "Go!" while you are on foot at the respawn pool.
Evidence: `S/12b-nettle.png` (timer), `S/31-camel-race.png`, play log
4:07 and 5:55, `S/86-epilogue.png`.

**W12 Pillars and signature moment: 8.**
Strength: whips that move you, camels, the Singer under the sand and a
skyline "mountain" that wakes and walks are the zone's own pillars, and
the wake cutscene is a ten-second "what game is that" clip. Weakness:
the Singer, the second pillar, is mostly unseen in play (a breach event
far off, a smear up close). Evidence: `S/75-it-walks-1.png`,
`S/85-finale-1.png`, `M/clips/riding-the-singer.mp4`.

### M: Good and fun MMO

**M1 Feels alive: 5.**
Strength: caravans cross the dunes, NPCs bark lines as you pass
("Fenn, your prices.", "Boy! The kites!"), Singers breach on their own
and monsters die to other things off-screen. Weakness: no other
adventurers, no ghosts, no chat, and the townsfolk mostly stand at
their posts. Evidence: `M/features/caravan.jpg`, play log toasts at
2:53, 3:18, 12:24-12:28, "actor:died killer null" entries.

**M2 Levels and bands: 6.**
Strength: levels 1-15 come from kills and quests with a level-up
banner, every nameplate carries a level badge, quests list a level,
and shop items require levels. Weakness: no con colour on nameplates
(all hostile names look alike), givers show a tick rather than a grey
or yellow "!", and quest XP dwarfs kill XP. Evidence:
`S/10-lastwater-arrive.png`, `S/56-old-clatter.png`,
`S/14-shop-nettle-portrait.png`.

**M3 A hub: 8.**
Strength: Lastwater has a warden, a whip-maker and a weapon smith (both
shops), a waterseller, a drover with a stable shop, an archivist and a
bounty board with a clerk, all with written dialogue. Weakness: the
hub is laid out so that reaching some of them is fiddly (stalls behind
walls). Evidence: `S/11-tamsin.png`, `S/14-shop-nettle-portrait.png`,
`S/25b-bounty-choices.png`, `S/29-camel-shop.png`.

**M4 Quests, chat and shops as systems: 6.**
Strength: accept, track and stop tracking, multi-objective steps, turn
in by talk, bounties claimed at the board; buy, sell, sell all and buy
back all work. Weakness: chat does not exist at all. Evidence:
`S/15-shop-sell.png` (sold for 1 mark), `S/26-bounties-panel.png`,
`S/33-journal-portrait.png`, `src/ui/screens.ts` (no chat panel).

**M5 Loot and economy: 7.**
Strength: marks and materials drop, rares drop "fine" items (Pale
Pelt, Saltsteel Scimitar auto-equipped), and shops have tiered weapons
from 60 to 3375 marks gated by level, plus a saddle and whistle.
Weakness: materials are vendor fodder, and auto-equip takes the choice
away. Evidence: `S/57-old-clatter2.png`,
`S/14-shop-nettle-portrait.png`, `S/29-camel-shop.png`.

**M6 Core loop: 7.**
Strength: fight, loot, level, buy, go harder works; a chapter
completes with a banner about every five minutes, so a 15-minute
session ends near a payoff. Weakness: my 15 minutes ended on a failed
race and a death, not a payoff. Evidence: play log 3:32 and 10:35
(chapter complete), 13:28 (death), 13:38 (race failed).

**M7 Combat is fun and fair: 5.**
Strength: ground telegraphs exist (the survive bot dodges them), there
is an off-screen hit arc, a dash with i-frames, and Rusk at level 11
was beaten with 79 dashes and 3 sips. Weakness: the 2-attacker rule is
broken everywhere (4-6 enemies at once on the L1 road, at the Rib Walk
and at Rusk), Old Clatter killed my level-6 hero from full in about
10 s, and a Gilt Finback killed me while I waited for the Singer in a
mandatory set piece. Evidence: `S/07-first-sight.png`,
`S/58-clatter-emerge.png`, `S/67-rusk-fight2.png`,
`S/91-singer-breach.png`, `__sv.stats` for Rusk.

**M8 Movement and mounts: 6.**
Strength: run 6.4 m/s, sprint 9.4, dodge, slide, a whip grapple that
pulls you up a 25 m cliff, a camel gallop of 11.5 m/s, and the Singer
to ride. Weakness: the camel's default trot (5.5 m/s) is slower than
running, gallop needs stamina, and it stalls on terrain and throws you
off. Evidence: `src/entities/playerMotorTuning.ts`,
`src/mounts/camel.ts`, play log 11:58-13:20, `S/20-whip-grapple-2.png`.

**M9 Camera controls: 6.**
Strength: third person on foot, a smooth swap to first person when the
bow is drawn (viewmodel arms and bow), back to third on holster; on
desktop the aim button toggles (`adsToggle`). Weakness: the
third-person rig sits close and has no occluder fade, so walls, cloth
and big enemies fill the frame. Evidence: `S/22-bow-fp.png`,
`S/23-bow-draw.png`, `S/63-glass-fight.png`, `S/71-warden-fight.png`,
`src/combat/combat.ts:1580`.

**M10 Audio: 7 (coverage only; the sound itself is `?`).**
Strength: a generative score in D Hijaz with 13 states (title,
explore, town, combat, elite, dungeon, singer, storm, boss wake, boss,
boss final, victory), 7 ambience beds (wind, storm, town, cave, water,
night, heat) with gusts and one-shots, and 159 SFX entries. Weakness:
the boss calls an unknown id `boss_roar` (console warning), so at least
one boss sound is missing. Evidence: `src/core/contracts.ts:103`,
`src/audio/ambience.ts`, `src/audio/sfx.ts`, console warning.

**M11 World systems and return: 6.**
Strength: seven sky moods per chapter, a sandstorm as weather with its
own hunt, timed happenings, and after the boss: collectibles,
bounties, the race and a new side quest. Weakness: no day/night clock
(the mood is set per chapter), so the world does not change while you
stand in it. Evidence: `M/clips/seven-moods.mp4`, `S/86-epilogue.png`,
`M/README.md` ("The game has no clock").

**M12 Verdict: 6.**
Strength: after the boss I would play another zone like it: the story,
hub and set pieces carry it. Weakness: only if the fights were fairer
and the camera stopped hiding the hero. Evidence: all of the above.

### A: Well animated, well detailed

**A1 Main character model: 6.**
Strength: a readable heroine in a blue hooded robe with a gold-trimmed
cloth cape, the scimitar and bow visible on the back, and gear swaps
show. Weakness: low-poly, a black mask with yellow eye dots for a
face, and the cape flares through the body and the joystick area.
Evidence: `S/19-whip-aim.png`, `S/53-wormgrave-orbit1.png`,
`S/30-camel-mounted.png`.

**A2 Main character motion: 5.**
Strength: whip throw and pull, a climbing pose on the boss, slides
and dodges exist and blend. Weakness: I only saw motion in stills and
event logs; the cape clips and flaps through limbs and props, and I
saw no foot placement on slopes. Evidence: `S/20-whip-grapple-2.png`,
`S/82-boss-climb-1.png`, `M/clips/whip-grapple.mp4`.

**A3 Combat animations: 6.**
Strength: wide swing trails, hit-stop (`G.hitStop`), flinches, deaths,
chip debris and big damage numbers make hits read. Weakness: swings
are arcs on a stiff body; there is little sense of weight transfer.
Evidence: `S/56-old-clatter.png`, `S/71-warden-fight.png`,
`M/clips/scimitar-fight.mp4`.

**A4 Enemy models: 6.**
Strength: silhouettes differ well: spider skitterers, a white jackal,
a spiked giant crab (Old Clatter), helmeted raiders, faceted golems,
the lava-veined rock boss. Weakness: most are flat-shaded and
untextured; wardens and golems are blobby. Evidence:
`S/58-clatter-emerge.png`, `S/63-glass-fight.png`,
`S/67-rusk-fight2.png`, `M/combat/uzur-tor.jpg`.

**A5 Enemy animations: 5.**
Strength: Old Clatter emerges from the sand, enemies telegraph ground
attacks and play hit and death states. Weakness: I saw very little of
their motion beyond stills; the bosses lurch more than they animate.
Evidence: `S/58-clatter-emerge.png`, `M/clips/captain-rusk.mp4`,
`tools/survive.js` (`fx:telegraph`).

**A6 NPC models: 5.**
Strength: each named NPC is told apart by headgear and colours
(Tamsin's gold helmet, Imra's turban). Weakness: one shared body for
everyone, low detail, faces barely there. Evidence:
`S/05-imra-dialog.png`, `S/10-lastwater-arrive.png`,
`S/28-archivist.png`.

**A7 NPC animations: 4.**
Strength: the talk camera frames hero and speaker, and NPCs bark
lines. Weakness: Imra talked to me with her back turned, NPCs mostly
stand still, and I saw no routine. Evidence: `S/05-imra-dialog.png`,
`M/clips/talking.mp4`.

**A8 Mounts and creatures: 6.**
Strength: camels with saddle blankets and packs, walk, trot and
gallop gaits, caravans in a string; the Singer is a huge segmented
worm. Weakness: the Singer reads as a dark smear up close, and the
camel's motion stalls. Evidence: `S/30-camel-mounted.png`,
`M/features/caravan.jpg`, `M/features/singer-ride.jpg`,
`S/91-singer-breach.png`.

### U: UI and HUD

**U1 Title screen: 8.**
Strength: a live camp scene with the Sleeper behind, a serif "SIGNAL
DUNES" with a tagline, two clean buttons, and Continue that shows
"Last rest: Dec 1, 12:29 AM" when a save exists. Weakness: the title
fades in over a blank frame rather than from a designed intro.
Evidence: `S/01-title-portrait.png`, `S/37-title-continue.png`.

**U2 Loading screen: 1.**
Strength: a cold load is short (about 4-8 s). Weakness: there is no
loading screen at all: a flat `#120a05` page until the title fades
in. Evidence: `index.html` (canvas and empty `#ui` only),
`S/02-loading-1s.png`, boot timings 8 s cold, 3-4 s warm.

**U3 HUD minimal: 4.**
Strength: the tracker caps at two quests, the boss bar and target
frame appear only in a fight, and the minimap chip is tidy. Weakness:
the HP bar, four menu buttons and ten action buttons are permanent;
banners land over the crosshair mid boss fight ("Discovered Farseer
Rock"), toasts stack three deep over open panels, and two waypoint
distance labels overprint each other. Evidence: `S/77-boss-1.png`,
`S/32-pack-portrait.png`, `S/30-camel-mounted.png`,
`S/57-old-clatter2.png`.

**U4 HUD on the phone: 5 (touch feel `?`).**
Strength: portrait and landscape are separate, tuned layouts with a
big primary, buttons above 44 pt and a fixed stick. Weakness: ten
thumb buttons against a budget of seven, the right cluster changes
icons and slots in first person, and riding shows the same fight
cluster. Evidence: `S/03-newgame-0s.png`, `S/40-hud-landscape.png`,
`S/23-bow-draw.png`, `S/30-camel-mounted.png`.

**U5 HUD on desktop: 6.**
Strength: a keyed hotbar (LMB, RMB, Q, E, R, Shift, Space, Tab, H, T,
Hold F) around an HP orb, a combat log, minimap and tracker at right,
much like GW2. Weakness: sparse for a "full MMO HUD": no buff bar, no
target-of-target, no chat; the log is system messages only. Evidence:
`S/43-hud-desktop.png`, `M/hud/exploring-d.jpg`.

**U6 Minimap: 7.**
Strength: a brass compass ring with north, region name and facing,
red foe dots, shop and POI icons and the quest diamond. Weakness:
small on the phone, and foe dots do not say level or rank. Evidence:
`S/27b-hud-after-archivist.png`, `S/40-hud-landscape.png`.

**U7 World and zone map: 7.**
Strength: a parchment chart with relief, region names, roads and
gates, pins, fog of war, a legend, zoom and Centre. Weakness: the fog
is blocky pixel squares and the desktop chart opened clipped at the
zone edge. Evidence: `S/13-map-portrait.png`, `S/45-map-desktop.png`.

**U8 Character and inventory: 5.**
Strength: five equip slots, a 40-slot pack with sort, and an item
detail with damage, DPS, crit and reach. Weakness: there is no
character sheet or model view, no stat totals, and every whip or
blade shares one tinted glyph. Evidence: `S/32-pack-portrait.png`,
`S/41-pack-landscape.png`, `S/14-shop-nettle-portrait.png`.

**U9 Quest HUD and quest log: 8.**
Strength: the tracker shows chapter, step and objectives with counts
and timers; the journal has Active, Finished, Discoveries, a story
blurb per step and Track/Stop tracking. Weakness: the next NPC is
sometimes behind a wall the waypoint does not route around. Evidence:
`S/27b-hud-after-archivist.png`, `S/33-journal-portrait.png`.

**U10 Chat and shop UI: 5.**
Strength: the shop is quick and handsome: Buy, Sell, Buy Back tabs,
level locks, a detail card and Sell All. Weakness: chat is missing,
which is half of the criterion. Evidence:
`S/14-shop-nettle-portrait.png`, `S/15-shop-sell.png`,
`S/29-camel-shop.png`.

**U11 Hints once; no dev chrome: 7.**
Strength: one-line hints on first use ("Waterskin: drink to heal.",
"Horn Bow: draw it to aim in first person."), and no dev overlay for a
player. Weakness: hints are plain toasts that can be missed under a
banner. Evidence: play log 1:37 and 7:28, `S/10-lastwater-arrive.png`.

### P: Polished and detailed, no slop

**P1 No placeholder: 6.**
Strength: no grid floors, stencils or grey boxes in play. Weakness:
plain brown blocks at the Marrow Spire base, buildings with black-slab
windows, and generic item glyphs. Evidence:
`S/51-bonepicker-fight.png`, `S/09b-approach.png`,
`S/32-pack-portrait.png`.

**P2 No slop: 6.**
Strength: one consistent style from the title to the boss. Weakness:
half-done corners: the empty Glass Flats, the boxy Wormgrave spire and
a Cantor room that is a flat mural. Evidence: `S/64-golem.png`,
`S/52-bonepicker-fight2.png`, `M/combat/the-cantor.jpg`.

**P3 Holds up in a 360 orbit: 5.**
Strength: rock massifs, dunes and bones hold up from most sides.
Weakness: my orbit in the Wormgrave found flat navy ground, and the
camera ends inside geometry in town, dungeon and the boss finale.
Evidence: `S/53-wormgrave-orbit1.png`, `S/53-wormgrave-orbit2.png`,
`S/84-boss-end.png`.

**P4 Physics works: 5.**
Strength: grapple, slides, dodges and falls behave; no floating or
falling through seen. Weakness: the camel stalls and throws the rider,
the cape clips, the camera clips walls and the boss, and a 25 m drop
off Lastwater Rock costs nothing. Evidence: play log 13:01
(`mount:off thrown`), `S/84-boss-end.png`, `S/30-camel-mounted.png`.

**P5 Stability: 7.**
Strength: no JS errors across about two hours (my error hook stayed
empty), no soft lock, save and Continue work. Weakness: one missing
SFX id (`boss_roar`), the Hask dialogue-order bug, the race restarting
off the camel, and Old Clatter gone from the world after killing me.
Evidence: `P.errs` empty, console warning, `S/37-title-continue.png`.

**P6 Frame rate: `?`.**
Strength: in Lastwater at 402x874, DPR 2, headless under shared load:
60.2 fps over 3 s, worst frame 17 ms. Weakness: no perf overlay, no
draw-call count (the post pass hides `renderer.info`), and no phone
was used. Evidence: rAF probe in play log; `src/render/renderer.ts`.

**P7 Sanity check of done: 5.**
Strength: levels 1-2 by hand, then every chapter reached; Rusk beaten
at 11, the boss beaten in three phases, the epilogue talks complete
the main quest ("Chapter Complete: The Long Signal"), death and
respawn work, save and Continue work. Weakness: I could not run level
1 to the boss without forged jumps (my browser was killed three
times), and the end is a chapter banner, not a "zone complete" card.
Evidence: `S/84-boss-end.png`, `S/85-finale-1.png`,
`S/86-epilogue.png`, `NEXT.md` (bot-only full run).

## Category scores

| Category                      | Score | `?` |
|-------------------------------|------:|----:|
| G Graphics                    |  6.00 |   0 |
| W Zone, content, world        |  7.08 |   0 |
| M Good and fun MMO            |  6.25 |   0 |
| A Animated and detailed       |  5.38 |   0 |
| U UI and HUD                  |  5.73 |   0 |
| P Polished, no slop           |  5.67 |   1 |
| **Overall**                   |  6.02 |   1 |

## W9 timings (first 15 minutes, wall clock from New Game)

Resumed at 5:58 at the same step after the browser was killed; the
resume put the hero on the rock top, so the climb was redone from the
base at 6:58.

| Time  | Kind         | What                                         |
|-------|--------------|----------------------------------------------|
| 0:02  | set piece    | Chapter 1 banner; skitterers at the wreck    |
| 0:40  | notice       | Idle hero killed at spawn; respawn           |
| 1:10  | interaction  | Talk to Imra Voss                            |
| 1:37  | interaction  | Take the waterskin (hint toast)              |
| 1:45  | set piece    | First Sight vista: the Sleeper, vista 1/8    |
| 1:55  | notice       | Jackal pack + Pale Howler ambush; death 2:04 |
| 2:56  | interaction  | Road fights, rare howler, level 2            |
| 3:32  | set piece    | Chapter complete; Now entering Lastwater     |
| 3:40  | interaction  | Talk to Tamsin Rahe                          |
| 4:07  | set piece    | Caravan Under Attack, 1:00 timer             |
| 4:20  | interaction  | Nettle's shop: browse and sell               |
| 5:50  | interaction  | Old Nettle gives the whip                    |
| 5:55  | notice       | Happening failed: caravan lost               |
| 6:58  | set piece    | Whip-crack 25 m up Lastwater Rock            |
| 7:12  | notice       | Discovered: the Well-Pool                    |
| 7:28  | interaction  | Brask gives the Horn Bow                     |
| 8:05  | interaction  | First-person archery: posts and kites        |
| 9:49  | interaction  | Bounty board: three notices taken            |
| 10:35 | set piece    | Archivist; chapter 2 done, chapter 3 starts  |
| 10:39 | interaction  | Side quest Rubbings                          |
| 11:30 | interaction  | Hask: camel, side quest, stable shop         |
| 11:57 | set piece    | Mount Patience; The Dry Run race starts      |
| 13:01 | notice       | Caravan Under Attack again; Great Erg banner |
| 13:07 | notice       | Discovered: the Dry Sister oasis             |
| 13:17 | notice       | Thrown from the camel; skitterer fight       |
| 13:28 | notice       | Death; respawn at the Well-Pool              |
| 13:38 | notice       | Race failed: "Out of time. Try again."       |

| Measure              | Target     | Measured                       |
|----------------------|------------|--------------------------------|
| Notice every         | 20-40 s    | about every 20-30 s            |
| Interaction every    | 1-2 min    | about every 45-70 s            |
| Set piece every      | 5-15 min   | about every 2-3 min (7 in 14)  |
| Ebb and flow         | yes        | weak: 6:00-11:50 is all talk   |

Barks and Singer breaches (every 40-60 s, far off) are not counted.

## Top five strengths

1. A main quest worth the journey: ten chapters with real writing,
   ending on a skyline "mountain" that wakes, walks and is climbed (W3,
   W5, W12).
2. Biomes that read at a glance: gold Erg, oasis, bone field, glass,
   red canyon, dungeon (G5, W2).
3. A real MMO hub: Lastwater's warden, three shops, bounty board and
   archivist, with a shop and journal UI that are among the best parts
   (M3, U9, U10 shop half).
4. Happenings with timers, fail branches and a storm wall seen from
   afar, at a density that beats the GW2 target (W11, W9).
5. Traversal toys tied to the fiction: one whip crack up a cliff, a
   camel race, first-person archery, the Singer ride (W7, M8).

## Top ten gaps (ranked by the lift to W and M)

1. **Fights break the 2-attacker rule and kill without warning:** a
   level-1 hero meets four level-3 jackals and a rare on the main road,
   an idle hero dies at spawn, and a rare finback kills you inside the
   mandatory Singer set piece (M7, W1).
2. **The camera:** no occluder fade and poor collision; walls,
   awnings, golems and the boss fill the frame, and the finale is shot
   from inside the boss (G4, M9, P3).
3. **Traversal snags:** NPCs behind walls and counters, a shop prompt
   hiding a talk prompt, the camel stalling to zero and throwing you
   (W10, M8, P4).
4. **The camel is slower than running** at its default trot (5.5 vs
   6.4 m/s); the mount should be the fast way across (M8).
5. **No chat and no other adventurers:** the "MMO" half of M1, M4 and
   U10 is missing; even async ghosts or notes would help.
6. **The boss is safe at range:** zero damage taken through legs and
   heart; give the legs and heart phases a threat a ranged player must
   answer (W5, M7).
7. **Pacing in town:** six minutes of back-to-back talks between the
   first fights and the race; break it with a short fight or toy (W9).
8. **HUD weight:** ten buttons, a permanent HP bar, banners over the
   crosshair, stacked toasts and overprinting labels (U3, U4).
9. **Thin corners:** the empty Glass Flats, boxy Wormgrave spire, flat
   Cantor room, plain buildings (G2, P1, P2).
10. **No loading screen and a thin "zone complete":** a blank page on
    load and a chapter banner at the end (U2, P7).

## Fix-first list

No P criterion scored 0-2. Broken or buggy mechanics seen in play:

- Hask's Dry Run intro says you already rode Patience to the Erg,
  before you have mounted her (dialogue order).
- At Old Nettle's stall the shop prompt hides "Talk to Old Nettle";
  the main quest step needs the talk.
- The camel stalls at 0-0.5 m/s for 4-10 s on open dunes and throws
  the rider (`mount:off thrown:true`).
- After a death, The Dry Run restarts with "Go!" while the player is
  on foot at the respawn pool.
- Unknown sound id `boss_roar` at the boss (console warning).
- Two waypoint distance labels overprint ("273 m" over another) when
  quests share a target.
- The finale camera ends inside the boss mesh (`S/84-boss-end.png`).
- No loading screen (U2 scored 1; not a P item, but it is missing).

## Verdict

Signal Dunes is close to a fun MMO zone, and closer on content than on
feel. The zone has what the brief asked for: a hub with real people, a
ten-chapter quest with writing worth reading, happenings with timers
and fail branches, distinct biomes, whips that move you, camels, a
worm to ride and a skyline mountain that stands up and walks. What
stops it is the minute-to-minute: fights that throw four to six
enemies at you and kill you while you read, a camera that hides the
hero behind walls and monsters, a camel slower than your own feet,
NPCs behind counters, and a look that is clean and coherent but still
reads as a well-lit prototype up close (box houses, blobby golems, an
empty Glass Flats). Fix the fairness and the camera first; those two
would lift W and M the most.

```json
{"zone": "Signal Dunes", "side": "cleanroom",
 "sha": "5c253924807a27d7f932311493db604990b2aacf",
 "author": "opus",
 "scores": {"G1": 6, "G2": 5, "G3": 6, "G4": 5, "G5": 8, "G6": 6,
  "W1": 6, "W2": 8, "W3": 8, "W4": 8, "W5": 7, "W6": 6, "W7": 7,
  "W8": 7, "W9": 7, "W10": 5, "W11": 8, "W12": 8,
  "M1": 5, "M2": 6, "M3": 8, "M4": 6, "M5": 7, "M6": 7, "M7": 5,
  "M8": 6, "M9": 6, "M10": 7, "M11": 6, "M12": 6,
  "A1": 6, "A2": 5, "A3": 6, "A4": 6, "A5": 5, "A6": 5, "A7": 4,
  "A8": 6,
  "U1": 8, "U2": 1, "U3": 4, "U4": 5, "U5": 6, "U6": 7, "U7": 7,
  "U8": 5, "U9": 8, "U10": 5, "U11": 7,
  "P1": 6, "P2": 6, "P3": 5, "P4": 5, "P5": 7, "P6": null, "P7": 5}}
```
