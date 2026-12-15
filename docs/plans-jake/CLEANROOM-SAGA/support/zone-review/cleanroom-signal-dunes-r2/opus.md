# Signal Dunes (clean room), round 2: opus review

> Written by: Claude (Opus 5.5, zone reviewer)

| Field    | Value                                                     |
|----------|-----------------------------------------------------------|
| Zone     | Signal Dunes                                              |
| Side     | cleanroom                                                 |
| Repo     | ~/projects/game-demos/signal-dunes-clean-room             |
| SHA      | 2cbb10ae537464a17e0d3399ecfb03529de80792                  |
| Game at  | 6c24d35 (later commits are the re-shot media only)        |
| Author   | opus                                                      |
| Date     | 2026-12-15                                                |
| State    | `git status -sb`: `## main...origin/main`, clean, level   |

**Launch (all worked).** `git archive 2cbb10ae | tar -x` into
`tmp/zone-review/signal-dunes-r2-cleanroom-opus/src`, `ln -s` to the
room's `node_modules`, `npx vite build` (built; Vite warns the `kit`
chunk is 5,295.75 kB, 1.94 MB gzip), then `npx vite preview --host
127.0.0.1 --port 5432 --strictPort`. Browser: `agent-browser --session
zr-signal-dunes-r2-cleanroom-opus`, 402×874, 874×402 and 1440×900.
The first 15 minutes ran on the default tier (tier 3: the headless
browser is not a touch device), later checks on `?q=2` (phone tier)
and `?input=touch`. Server and browser are stopped; the scratch copy
is deleted, captures kept.

**Paths.** `S/` is `tmp/zone-review/signal-dunes-r2-cleanroom-opus/`
in this repo (my captures: `shots/`, `frames/` contact sheets, `clips/`
mp4, `w9.log`). `M/` is the room's `docs/media/` at the review SHA.

**How it was played.** Chapters 1 and 2 and the start of 3 by hand,
from a new game at level 1 (keyboard, taps on the touch HUD, my own
camera aim), 15 minutes by the game clock with every beat logged in
`S/w9.log`. After that, the room's own debug jump (`G.cheat.jump`,
`level`, `gear`) put me at each later band, and its bots
(`tools/survive.js` with `fightplay.js` or `bossplay.js`) did the
fights while I recorded them: the dune slide and arch, the Singer hook
and ride (by hand), Glass Flats golems (L9), Captain Rusk (L11 elite),
the Undercroft wardens, chimes and the Cantor (L12–13), the Sleeper's
rise and Uzur-Tor (L15). The room's docs/REVIEW-R1.md and
BORROW-R1.md were not opened.

## Score table

Full paragraphs per criterion follow the table.

| Id  | Score | One line                                              |
|-----|------:|-------------------------------------------------------|
| G1  | 8     | Dune palette, mountain on the skyline, wow at once    |
| G2  | 7     | Lastwater dense; open sand and Undercroft thinner     |
| G3  | 8     | Warm sun, soft shadow, dusk, lantern night, storm     |
| G4  | 6     | Vistas framed; camera clips in fights and climbs      |
| G5  | 8     | Erg, oasis town, bones, glass flats, red mesas, vault |
| G6  | 7     | Sand spray, trails, lava cracks; crude fin wedge      |
| W1  | 7     | Strong hook; L8 strider by the first road killed me   |
| W2  | 7     | Ten chapters, six biomes, dungeon; thin between sites |
| W3  | 8     | Ten-chapter main quest, choices, good writing         |
| W4  | 8     | Many types per band, rares, named elites              |
| W5  | 8     | Walking mountain, Cantor, Rusk; climb phase rough     |
| W6  | 7     | Happenings, 17 bounties, hunts, contracts, a hold     |
| W7  | 8     | Slide, whip-climb, camel, Singer, chimes, range       |
| W8  | 6     | Vistas pay XP; caches not found by me                 |
| W9  | 7     | Notice ~45 s, interaction ~55 s, set piece ~4 min     |
| W10 | 5     | Camel stuck on a wall; route diamond loops in the Erg |
| W11 | 7     | Timer, fail branch, smoke; the fail is silent         |
| W12 | 8     | Ride the worm, fell the mountain: the brief, kept     |
| M1  | 8     | Walkers on jobs, road channel, caravans, events       |
| M2  | 7     | Kill levels, five con bands, banded regions           |
| M3  | 8     | Lastwater: warden, whips, arms, stable, board         |
| M4  | 8     | Track, turn in, talk choices, buy, sell, chat         |
| M5  | 7     | Drops, gold, gated upgrades, craft; balance unproven  |
| M6  | 7     | L1→3, new sabre, chapter 3 inside 10 minutes          |
| M7  | 6     | Great tells; three attackers at minute 3              |
| M8  | 7     | Run, slide, whip, camel, worm; harsh falls, slow camel |
| M9  | 8     | D35: bow and rifle go first person; melee third       |
| M10 | 8     | Coverage: 13 score states, 252 SFX, 7 beds (unheard)  |
| M11 | 8     | 36-min day, sandstorm, bounties, finds, postgame      |
| M12 | 7     | Yes, I would play the next zone                       |
| A1  | 8     | Hooded courier, face, gear that shows                 |
| A2  | 7     | Climb, slide, ragdoll; slopes unverified              |
| A3  | 7     | Trails, numbers, unseat, FP draw; hit-stop unclear    |
| A4  | 8     | Golems, worm, Cantor, mountain; jackals plainer       |
| A5  | 7     | Named telegraphed moves; idles not studied            |
| A6  | 7     | Varied wardrobes and faces; bodies alike              |
| A7  | 7     | Talk gestures, walkers with jobs                      |
| A8  | 8     | Tasseled camel; the Singer is superb                  |
| U1  | 8     | Hero in the world, serif title, rich Continue         |
| U2  | 8     | Live world, lore line, trace-the-sand, ~5.6 s         |
| U3  | 7     | Minimal phone HUD; centre captions frequent           |
| U4  | ?     | Layout notes only (emulated, not a phone)             |
| U5  | 8     | Full action bar, HP orb, minimap, log, target         |
| U6  | 6     | Good desktop minimap; none on the phone               |
| U7  | 8     | Fogged chart, legend, bands, routed distance (cap 8)  |
| U8  | 7     | Pack with model, stats, slots; generic icons          |
| U9  | 8     | Chip plus named route turns; clear journal            |
| U10 | 8     | Chat in menu with badge; shop with compare            |
| U11 | 7     | One-time hints; desktop wording leaks on touch view   |
| P1  | 7     | No grids or stencils; a few flat slabs                |
| P2  | 7     | One style; dungeon and glass trees plainer            |
| P3  | 7     | Orbits hold; plain gate pillars                       |
| P4  | 5     | Camera and body clipping; camel wall snags            |
| P5  | 8     | No errors seen; respawns sound; no soft lock          |
| P6  | ?     | 30 fps cap headless; 114–128 calls; heap 355–400 MB   |
| P7  | 6     | Hand run to ch.3; boosted boss; finale per r52        |

## Category scores

| Category                     | Score | `?` |
|------------------------------|------:|----:|
| G Graphics                   | 7.3   | 0   |
| W Zone, content, world       | 7.2   | 0   |
| M Good and fun MMO           | 7.4   | 0   |
| A Animated, detailed         | 7.4   | 0   |
| U UI and HUD                 | 7.5   | 1   |
| P Polished, no slop          | 6.7   | 1   |
| **Overall**                  | 7.2   | 2   |

(G 44/6, W 86/12, M 89/12, A 59/8, U 75/10, P 40/6; overall the mean
of the six.)

## Criteria in full

### G: Graphics

**G1 · 8.** *Strength:* The first frame after New Game is the Salt Road
camp with Uzur-Tor towering on the right, a caravan strung along the
road and Lastwater's palms beyond: a real wow, and it reads as Dune
without looking like concept art. The title puts the hero in the live
world under a serif wordmark, so the tone is set before play.
*Weakness:* The style thins where the budget went elsewhere: the
Undercroft is plain stone blocks, the glass trees are flat-shaded
sticks, the road gates are bare pillars. *Evidence:*
`S/shots/p-start-00.jpg`, `p-firstsight.jpg`, `p-road-6.jpg`,
`p-title.jpg`.

**G2 · 7.** *Strength:* Lastwater is dense and right: striped awnings,
bunting, lanterns, pots, carts, a blue-and-ochre mosaic, palms over
the well, NPCs at work. The dune ripples, rock strata and the Singer's
plates are well textured. *Weakness:* The open erg between sites is
mostly bare sand with a few sticks and stakes, the dungeon walls are a
single block texture, and the Glass Flats trees are simple. *Evidence:*
`S/shots/p-road-6.jpg`, `p-whipclimb1.jpg`, `p-chimes2.jpg`,
`S/frames/media-biomes.jpg`, `S/shots/d-hud-explore.jpg`.

**G3 · 8.** *Strength:* Warm low sun with soft shadows, a rich sky,
dusk purples over the boss fight, a lantern-lit Lastwater night with
stars, god rays in the Undercroft, and a sandstorm that browns the
whole frame. Light sits things in the world. *Weakness:* Shadowed
dune faces go to a flat dark wall (the Singer dismount frame), and the
storm haze washes contrast out completely. *Evidence:*
`S/shots/p-start-00.jpg`, `p-ending.jpg` (night), `p-chimes2.jpg`,
`p-storm2.jpg`, `p-singer-ride.jpg`.

**G4 · 6.** *Strength:* The authored views are framed: First Sight,
the Razor's crest above Threadneedle Arch, the watch-post over the
erg. *Weakness:* In play the camera often fails: a pole and a feather
fill the rare fight, a golem's crystal slab fills the desktop combat
frame, Imra is hidden behind a tent frame in her first dialogue, the
camel camera sits on the camel's rump, and the boss crown climb shows
only rock. *Evidence:* `S/shots/p-razor-top.jpg`, `p-watch-vista.jpg`
against `p-rare-fight.jpg`, `d-hud-combat.jpg`, `p-dialog-imra.jpg`,
`p-ride7.jpg`, `p-boss-b21.jpg`.

**G5 · 8.** *Strength:* Each place reads at a glance: gold erg dunes,
the palm-and-mosaic oasis town, Wormgrave's grey bones and arches, the
white cracked Glass Flats with teal glass, the red Redwall mesas, the
blue-lit Undercroft. *Weakness:* Wormgrave and the erg share a sand
floor and blur at their border; the Sleeper's shadow and the open sand
are close cousins. *Evidence:* `S/frames/media-biomes.jpg`,
`S/shots/p-golem-3.jpg`, `p-undercroft-0.jpg`, `p-rusk-0.jpg`.

**G6 · 7.** *Strength:* Sand sprays off the slide, swing trails and
big damage numbers land, the sandstorm is a real wall of haze, the
mountain's lava cracks glow, cores shatter in blue, and the Heart's
beam crowns the finale. *Weakness:* Some tells are crude: a huge flat
orange wedge with a zig-zag edge covers the screen centre for the
finback, and red ground decals are plain shapes. *Evidence:*
`S/frames/slide-sheet.jpg`, `p-storm2.jpg`, `S/frames/boss-a-sheet.jpg`,
`S/shots/p-golem-6.jpg`.

### W: Zone, content, world

**W1 · 7.** *Strength:* The hook is immediate: a broken caravan,
"Something came up under the lead camel", a mountain on the skyline, and
a first fight 10 m away with a tracked chip. Lastwater is in sight down
the road, and the quest line leads to it in four steps. *Weakness:* At
minute 3 an L8 Horned Strider (aggro 24 m) beside the first road joined
two L3 jackals and killed my L1–2 hero; the respawn put me back at the
wreck for a 200 m walk. *Evidence:* `S/w9.log` 40–268 s,
`S/shots/p-start-00.jpg`, `p-rare-fight2.jpg`, `p-death.jpg`.

**W2 · 7.** *Strength:* Ten main chapters across six biomes, a
twelve-step dungeon, 12 side quests, 17 bounties with 9 named hunts, two
happenings, a hub and four road gates, for levels 1–15. *Weakness:*
The stretches between sites are thin (200 m of open sand on the first
road), and the room's own finale record shows the assisted journey at
26 m 35 s of play, short for fifteen levels. *Evidence:*
`G.quests.allDefs()` dump in my session (`S/w9.log` notes),
`S/frames/media-biomes.jpg`, room `docs/look/critic/r52/README.md`.

**W3 · 8.** *Strength:* The main quest is a real line: Dead Air to The
Long Signal, each chapter a different verb (whip, bow, camel, surf,
worm, cores, unseat, chimes, climb). Dialogue has choices and voice
("A whip is a rope that listens"), and the journal holds each step with
its reason. *Weakness:* The ending ledger needs a three-NPC walk after
the boss; side quests were not played to completion by me. *Evidence:*
`S/shots/p-journal.jpg`, `p-per-choices.jpg`, `p-nettle-dialog.jpg`,
`S/w9.log` 300–617 s.

**W4 · 8.** *Strength:* Skitterers, jackals, striders, finbacks, dune
rays, kites, glasslings, golems, raiders, wardens, echoes, torspawn;
rares seen in play (Gilded Skitterer, Gilt Finback, Sunback Ray, Pale
Howler, Gilded Warden) and named elites (Rusk, Marrowjaw, Old
Longhorn). *Weakness:* The soft gate near spawn is a plain L8 strider
on the road rather than an obviously posted elite. *Evidence:*
`S/shots/p-rare-fight.jpg`, `p-golem-3.jpg`, `p-warden-3.jpg`,
`S/frames/media-enemies.jpg`, enemy lists in my state dumps.

**W5 · 8.** *Strength:* Uzur-Tor is the brief kept: the mountain on the
skyline stands up, and the fight ranges over the Pilgrim Road,
Wormgrave and the open sand in three phases (legs, chest, crown). The
Cantor is a four-armed choir automaton with named phases; Rusk has
named moves and an unseat. *Weakness:* The room's boss bot fell off
the crown climb four times in three minutes with the camera on bare
rock; at level both Rusk and the Cantor died fast with little damage
taken. *Evidence:* `S/frames/boss-a-sheet.jpg`, `S/clips/boss-a.mp4`,
`boss-b.mp4`, `S/frames/cantor-sheet.jpg`, `rusk-sheet.jpg`,
`S/shots/p-boss-b21.jpg`.

**W6 · 7.** *Strength:* Each differs: Caravan Under Attack (timer, wagon
health, defenders), Sandstorm Front (brace, survive 90 s, hunt two
storm-born rares), a bounty board of parchment cards, named hunts,
three contracts and the Marrow Spire hold. *Weakness:* I only played the
two happenings; the caravan one failed because the camel snagged, and
contracts and hunts stay unverified (the room lists both as open).
*Evidence:* `S/shots/p-camel-mount.jpg`, `p-storm2.jpg`,
`M/hud/bounty-board-p.jpg`, `S/w9.log` 634–907 s.

**W7 · 8.** *Strength:* Whip-climbs up rock lips, the Razor slip-face
slide through Threadneedle Arch, camel riding, hooking and riding the
Singer, the range with paper kites, the Undercroft chime puzzle with a
journal sketch after a failed try, vistas. *Weakness:* The slide drops
to a walk after about a second unless re-pressed, so the "launch" is
modest; the chimes gave no in-world hint of the order before failing.
*Evidence:* `S/frames/slide-sheet.jpg`, `S/frames/singer-sheet.jpg`,
`S/shots/p-whipclimb1.jpg`, `p-kite.jpg`, `p-chimes2.jpg`.

**W8 · 6.** *Strength:* A vista pays: the watch-post gave +96 XP and a
Discovered banner, and the journal has a Discoveries page; the room
counts 72 physical finds (shards, tablets, caches). *Weakness:* In
15 minutes I found no cache or shard and saw no hint toward one; the
media library's cache frame is the only one I saw. *Evidence:*
`S/shots/p-lash-after.jpg`, `p-journal.jpg`, `M/features/cache-p.jpg`.

**W9 · 7.** *Strength:* About 20 notices in 15 minutes (one per ~45 s),
about 16 interactions (one per ~55 s) and four set pieces (Lastwater
at 4 min, whip-climb at 7, caravan attack at 10, sandstorm at 14). It
ebbs and flows. *Weakness:* Two dead stretches: the respawn walk
(188–257 s) and a looping route in the erg (835–885 s). *Evidence:*
W9 table below, `S/w9.log`.

**W10 · 5.** *Strength:* Roads are marked with pennants and stakes, and
the HUD names every turn ("Walk Patience through the pen gate", "Stay
on the packed Bone Road"); the chart says "round the obstruction".
*Weakness:* Heading east to the caravan, the camel stuck on Lastwater's
wall and pots until the happening failed; in the erg the route diamond
looped me for 50 s with the distance growing from 87 to 152 m; Nettle's
marker sits behind a wall; the tempting drop from the watch-post costs
80 of 145 HP. *Evidence:* `S/shots/p-caravan-attack.jpg`,
`p-happening-fail.jpg`, `p-chart-erg.jpg`, `p-nettle.jpg`, `S/w9.log`
672–862 s.

**W11 · 7.** *Strength:* A timer (0:51), a fail branch (wagon 88% and
falling), and a signal from afar ("Reach the smoke · 103 m E"; "A brown
wall is crossing the zone. Find cover, or hunt what walks in it").
*Weakness:* When the caravan timer ran out, the line simply vanished
from the tracker with no outcome. *Evidence:*
`S/shots/p-camel-mount.jpg`, `p-camel-ride2.jpg`,
`p-happening-fail.jpg`, `S/shots/p-finback1.jpg` (storm toast).

**W12 · 8.** *Strength:* Its pillars are its own and delivered: hook a
worm the size of a train and ride it, crack a whip to climb, surf the
Razor, and fight the mountain that was on the skyline from the first
step. *Weakness:* The two biggest moments are let down by framing (the
Sleeper's rise behind a parked wagon at my jump spot; the crown climb
in rock). *Evidence:* `S/frames/singer-sheet.jpg`,
`S/frames/rise-sheet.jpg`, `S/frames/boss-a-sheet.jpg`.

### M: Good and fun MMO

**M1 · 8.** *Strength:* Named adventurers walk jobs between the well,
gates and camps; the Road Channel answers "Where can I help?" with a
pinned place; caravans move on the roads; happenings start without
you. *Weakness:* No async presence of other players (ghosts, notes);
the channel is quiet (one message in 45 s). *Evidence:*
`S/shots/p-chat.jpg`, `p-road-6.jpg`, `p-start-00.jpg`.

**M2 · 7.** *Strength:* Levels come from kills and quests (L1→2 at 3
min, L3 at 10 min), level boxes are con-coloured in five bands, the
chart shows region bands (Great Erg 2–6, Wormgrave 5–9, Redwall 10–13),
and the shop gates gear by level. *Weakness:* Givers carry a small check
or pin, not grey or yellow "!" by level. *Evidence:*
`S/shots/p-chart.jpg`, `p-rare-fight2.jpg`, `p-shop.jpg`,
`p-nettle.jpg`.

**M3 · 8.** *Strength:* Lastwater has the warden, the whip-maker, the
arms shop, the stable, the archivist, a waterseller and a bounty board,
all within a minute's walk, each with a voice. *Weakness:* Several
givers stand behind walls or in a crowd, so the talk prompt goes to the
wrong person until you face exactly. *Evidence:* `S/shots/p-tamsin.jpg`,
`p-shop.jpg`, `p-hask.jpg`, `M/hud/bounty-board-p.jpg`.

**M4 · 8.** *Strength:* Accept, track, follow or stop tracking, turn in,
dialogue choices with follow-up topics, buy, sell, sell-all-materials,
buy back, craft, chat replies: all worked. *Weakness:* The talk prompt
stays at opacity 0 until the hero faces the NPC; F once opened Hask's
shop instead of his quest line. *Evidence:* `S/shots/p-shop-sell.jpg`,
`p-shop-bought.jpg`, `p-journal.jpg`, `p-brask-menu.jpg`, `p-hask.jpg`.

**M5 · 7.** *Strength:* Drops (plates, a spear), gold, level-gated
upgrades with a worn-versus-selected table, crafting, stable gear;
selling materials bought me a sabre worth +19 DPS at minute 9.
*Weakness:* Whether there is a long sink is not shown; the room's own
economy check (L19) is still open. *Evidence:* `S/shots/p-shop.jpg`,
`p-shop-bought.jpg`, `S/w9.log` 565–590 s.

**M6 · 7.** *Strength:* In 10 minutes: fights, two levels, a new weapon
and the bow, a whip and a camel, and a chapter card; the 15-minute
session ended inside a sandstorm happening. *Weakness:* The session's
payoff was a failed happening and a loop in the erg rather than a clean
stop. *Evidence:* `S/w9.log`, `S/shots/p-ch3.jpg`.

**M7 · 6.** *Strength:* Telegraphs are first class: named moves
("TURNING CHARGE", "HEEL STAMP"), directional captions ("A jackal
gathers to leap · left", "· behind"), ground cones, weak points and an
unseat; a death names its killer and how to avoid it. *Weakness:*
Three attackers at once killed me at minute 3; dune rays at L3 were
hard to hit with the bow and killed me; at level the bot-run elites and
bosses posed little threat. *Evidence:* `S/frames/rusk-sheet.jpg`,
`S/shots/p-rare-fight2.jpg`, `p-ray-shoot.jpg`, `p-death-screen.jpg`,
`S/clips/golems.mp4`.

**M8 · 7.** *Strength:* A brisk run (~6.5 m/s), the whip pull-up, the
slide, the camel and the Singer are all different ways to move.
*Weakness:* The camel walks at ~3.3 m/s unsprinted and snags on walls;
a 26 m drop costs 80 HP; the slide ends after a second. *Evidence:*
`S/shots/p-whipclimb1.jpg`, `S/frames/slide-sheet.jpg`,
`S/shots/p-caravan-attack.jpg`, `p-drop.jpg`.

**M9 · 8.** *Strength:* D35 kept: drawing the bow (and the rifle at the
boss) goes first person with arms, crosshair and draw-and-release;
holstering and melee are third person; the touch HUD has an aim toggle.
*Weakness:* I did not confirm that desktop right-click aim is a toggle
(RMB is the lash there). *Evidence:* `S/shots/p-bow-draw.jpg`,
`p-kite.jpg`, `S/frames/boss-a-sheet.jpg`.

**M10 · 8.** *Strength:* Coverage is broad: 13 score states (title,
explore, town, combat, elite, dungeon, singer, storm, boss wake, boss,
boss final, victory), 252 effects with 534 variants, 7 ambience beds,
directional sound captions. *Weakness:* The sound itself is `?` until
Jake listens; it is all procedural synthesis. *Evidence:* room
`docs/look/audio-inventory.md`, audio context `running` in my session,
captions in `S/shots/p-fight1.jpg`.

**M11 · 8.** *Strength:* A 36-minute day (dawn to night seen), the
sandstorm front as weather, and reasons to come back: bounties, named
hunts, finds, companions, a postgame ("The roads are yours").
*Weakness:* No resets or meta clock beyond the day were seen.
*Evidence:* `S/shots/p-ending.jpg` (night), `p-storm2.jpg`,
`M/zone/` mood set, Tamsin's epilogue line in my session.

**M12 · 7.** *Strength:* After the mountain fight I wanted the next
zone: the verbs and the place carry it. *Weakness:* My boss was a
boosted bot run that failed the climb; the joy depends on fixing the
camera and the snags. *Evidence:* `S/clips/boss-a.mp4`, `boss-b.mp4`.

### A: Animated and detailed

**A1 · 8.** *Strength:* A hooded courier with a detailed face, goggles
and scarf, layered belts; new garb, pauldrons and weapons show on the
model. *Weakness:* The silhouette barely changes across most gear.
*Evidence:* `S/shots/p-lash-aim2.jpg`, `p-pack.jpg`, `p-chimes2.jpg`.

**A2 · 7.** *Strength:* A strong whip-climb pose, a slide crouch, a
ragdoll death, a ducking ride on the Singer. *Weakness:* Feet on slopes
and landings were not checked (the room lists R04 as open).
*Evidence:* `S/shots/p-whipclimb1.jpg`, `S/frames/slide-sheet.jpg`,
`S/shots/p-death-screen.jpg`.

**A3 · 7.** *Strength:* Swings carry trails and big numbers, the unseat
throws Rusk, the first-person bow draws with both hands. *Weakness:*
Hit-stop and hit reactions read weakly at 30 fps; a warden clips into
the hero's body. *Evidence:* `S/frames/rusk-sheet.jpg`,
`S/shots/p-warden-3.jpg`, `p-bow-draw.jpg`.

**A4 · 8.** *Strength:* Crystal golems, the plated Singer with teal
glow, the ornate Cantor, the lava-cracked mountain, dune rays and
finbacks: distinct silhouettes. *Weakness:* Jackals and striders are
simpler, lower-detail animals. *Evidence:* `S/shots/p-golem-3.jpg`,
`S/frames/cantor-sheet.jpg`, `p-singer-breach-9.jpg`,
`S/shots/p-rare-fight2.jpg`.

**A5 · 7.** *Strength:* Attacks are telegraphed and named, the jackal
crouches to leap, the Cantor raises a hand before its beam.
*Weakness:* Idle and death animations were not studied closely.
*Evidence:* `S/frames/cantor-sheet.jpg`, `rusk-sheet.jpg`.

**A6 · 7.** *Strength:* NPCs have distinct wardrobes (turbans, hoods,
visors, stoles) and faces, and names with titles. *Weakness:* They
share one body and similar proportions. *Evidence:*
`S/shots/p-tamsin.jpg`, `p-road-6.jpg`, `p-nettle.jpg`.

**A7 · 7.** *Strength:* Tamsin gestures as she talks; walkers move
between jobs (refilling, watching the road). *Weakness:* Reactions to
the player were not seen. *Evidence:* `S/shots/p-tamsin.jpg`,
`p-road-6.jpg`.

**A8 · 8.** *Strength:* The camel has a tasselled saddle, rolls and a
proper gait; the Singer breaches, rolls its plates and carries the
hero. *Weakness:* The camel camera hides the gait. *Evidence:*
`S/shots/p-camel-mount.jpg`, `S/frames/singer-sheet.jpg`.

### U: UI and HUD

**U1 · 8.** *Strength:* The hero stands in the live world under a
serif "Signal Dunes" and "Something under the sand is singing";
Continue shows chapter, level and date. *Weakness:* Only New Game,
Continue and Settings; no credits or extras on the title. *Evidence:*
`S/shots/p-title.jpg`, `p-title-continue.jpg`, `d-title.jpg`.

**U2 · 8.** *Strength:* The loading screen shows the world behind a lore
quote, a "trace the sand" toy and named tasks ("Finding firm ground");
about 5.6 s to playable on this machine. *Weakness:* The 1.9 MB gzip
kit chunk will be slower on a phone. *Evidence:*
`S/shots/p-loading.jpg`, boot log `[boot] world 3105 ms`.

**U3 · 7.** *Strength:* Phone HUD: menu, compass with place name, one
quest chip, one toast slot, thumb buttons; HP shows only in combat.
*Weakness:* Directional sound captions appear in the screen middle
every few seconds in fights, and the happening panel adds a second
block on the left. *Evidence:* `S/shots/p-start-00.jpg`,
`p-fight1.jpg`, `p-storm2.jpg`.

**U4 · ?.** Measured in emulation only. Portrait 402×874: stick bottom
left, strike ~68 px bottom right, five round buttons around it, menu
top left, compass top centre, chip under it; no overlaps seen.
Landscape 874×402: the same slots, the strike near 18% of height. Boss
bar and happening panel never collided with the chip in my frames.
*Evidence:* `S/shots/p-start-00.jpg`, `l-hud-town.jpg`,
`l-hud-combat.jpg`.

**U5 · 8.** *Strength:* Desktop has a full action bar with key labels,
an HP orb with level, a parchment minimap with region and facing, a
log, a target frame with con level. *Weakness:* The log sits low left
over the world; no party or buff frames. *Evidence:*
`S/shots/d-hud-explore.jpg`, `d-hud-combat.jpg`.

**U6 · 6.** *Strength:* The desktop minimap is readable: parchment,
dots for people and pins, region name. *Weakness:* Portrait and
landscape phone have no minimap, only a compass. *Evidence:*
`S/shots/d-hud-explore.jpg`, `p-start-00.jpg`.

**U7 · 8.** *Strength:* A parchment chart with fog, a legend, region
level bands, search, every discovery listed, and the tracked goal with
"318 m by route · Join the marked Bone Road". *Weakness:* Single zone,
so capped at 8. *Evidence:* `S/shots/p-chart.jpg`, `p-chart-town.jpg`,
`p-chart-erg.jpg`.

**U8 · 7.** *Strength:* Pack shows a rotatable heroine, stats, five
equip slots, a 40-slot bag with sort; the shop compares worn and
selected. *Weakness:* Item icons are generic (one dagger for every
blade), and the bag is a large empty grid. *Evidence:*
`S/shots/p-pack.jpg`, `p-shop.jpg`.

**U9 · 8.** *Strength:* The chip shows the next step with a count, the
diamond names the next turn, and the journal reads as chapters with
the why of each step. *Weakness:* Route instructions flipped in the
erg, and the in-world diamond's distance disagreed with the chip.
*Evidence:* `S/shots/p-journal.jpg`, `p-road-4.jpg`, `S/w9.log`.

**U10 · 8.** *Strength:* Chat is an unread badge on the menu, opening
a Road Channel with reports, companions, a combat log and six
one-tap replies; the shop buys and sells in a tap. *Weakness:* The
badge on the menu does not say it is chat. *Evidence:*
`S/shots/p-chat.jpg`, `p-shop-sell.jpg`, `p-firstsight.jpg`.

**U11 · 7.** *Strength:* Hints come once in the toast slot; no debug
chrome in normal play. *Weakness:* On the emulated phone the hints say
"LMB" and "RMB" (device detection, not a real phone). *Evidence:*
`S/shots/p-start-07.jpg`, `p-lash-crack.jpg`.

### P: Polished, no slop

**P1 · 7.** *Strength:* No grid floors, stencils or grey stand-ins in
anything I saw. *Weakness:* Some flat untextured-looking slabs: a town
wall face, the road-gate pillars. *Evidence:*
`S/shots/p-lash-crack.jpg`, `S/frames/orbit-montage.jpg`.

**P2 · 7.** *Strength:* One art style from title to credits.
*Weakness:* The Undercroft walls and the glass trees are a notch below
the rest. *Evidence:* `S/shots/p-undercroft-0.jpg`,
`d-hud-explore.jpg`.

**P3 · 7.** *Strength:* Six-way orbits at the Salt Road gate and in
Wormgrave hold: dunes and mesas on every side. *Weakness:* The gate is
two bare pillars with banners; the far dunes are smooth. *Evidence:*
`S/frames/orbit-montage.jpg`.

**P4 · 5.** *Strength:* Bodies stand on terrain, falls and the whip
pull behave, the ragdoll lies right. *Weakness:* The camera clips into
golems and the boss's rock; a warden clips into the hero; the camel
snags on walls and pots; the boss bot was shrugged off the crown four
times. *Evidence:* `S/shots/d-hud-combat.jpg`, `p-warden-3.jpg`,
`p-caravan-attack.jpg`, `p-boss-b21.jpg`.

**P5 · 8.** *Strength:* No page errors over about two hours; deaths
respawn after 3.2 s; Continue restored a save. *Weakness:* The lash
tutorial grabbed a cliff ledge instead of the load loop, and the route
loop is close to a soft lock. *Evidence:* `S/shots/p-lash-after.jpg`,
`p-title-continue.jpg`, `S/w9.log` 425 s.

**P6 · ?.** Headless Chromium on an M5 Max, capped at 30 fps: p50 and
p95 33.3–33.4 ms, max 50 ms; 114–128 draw calls; 330k–530k triangles
at `?q=2`; JS heap 355–400 MB fresh, once 1.46 GB after a long session
of debug jumps and reloads. Not the phone. *Evidence:* `S/perf.js`
readings in my session.

**P7 · 6.** *Strength:* A fresh run from level 1 worked by hand to
chapter 3 with no forged save; three deaths each respawned cleanly; the
room's r52 record shows the crown, the fall and a "Journey complete"
ledger with credits. *Weakness:* My boss run was boosted by the debug
jump; the room's bot failed the crown climb, and the room says its own
earlier full game stopped in the leg fight. *Evidence:* `S/w9.log`,
`S/shots/p-death-screen.jpg`, `S/clips/boss-b.mp4`, room
`docs/look/critic/r52/README.md` and `one-life.jpg`.

## W9 timings

Game clock seconds; the new game began at about 40.

| Time    | Kind         | What                                         |
|---------|--------------|----------------------------------------------|
| 40      | notice       | Salt Road camp, mountain, caravan            |
| 55–87   | interaction  | Four skitterers at the wreck                 |
| 87      | notice       | Rare Gilded Skitterer seen                   |
| 110–125 | interaction  | Waterskin; Imra Voss                         |
| 131     | notice       | First Sight discovered                       |
| 152–188 | interaction  | Rare, jackals, strider; level 2; death       |
| 188–257 | dead stretch | Respawn at camp, 200 m empty road            |
| 257–280 | set piece    | Lastwater gate, Chapter 2 card               |
| 300–372 | interaction  | Tamsin; Old Nettle gives the lash            |
| 425–463 | set piece    | Whip-climb, Lastwater Watch vista            |
| 500–539 | interaction  | Brask, bow range, kites                      |
| 565–590 | interaction  | Shop: sell, buy sabre                        |
| 600–617 | interaction  | Per Onnoway; Chapter 3; level 3              |
| 634–727 | set piece    | Caravan Under Attack (failed, camel snag)    |
| 655–665 | interaction  | Hask; camel Patience                         |
| 790–820 | notice       | Great Erg, ribcage, dune rays                |
| 835–885 | dead stretch | Route diamond loops                          |
| 885–940 | set piece    | Sandstorm Front                              |

Totals: about 20 notices (one per ~45 s), 16 interactions (one per
~55 s), four set pieces (one per ~4 min), two dead stretches.

## Top five strengths

1. Signature moments built and playable: hook and ride the Singer,
   whip-climb, surf the Razor, fight the mountain across the zone.
2. Lastwater: a dense, lit, living hub with every service and good
   writing.
3. The look: a Dune palette with real light, distinct biomes, and a
   first frame that sells it.
4. A complete UI suite: title, live loading, fogged chart with routed
   guidance, journal, shop with compare, road-channel chat.
5. Readable combat: named moves, directional captions, ground tells,
   weak points, and D35's first-person bow.

## Top ten gaps (ranked by how much fixing raises W and M)

1. **Traversal snags and route guidance.** The camel stuck on the town
   wall and failed a happening; the route diamond looped in the erg;
   givers behind walls (W10, M8, W11).
2. **Early fairness.** An L8 strider beside the first road plus
   jackals: three attackers at minute 3; dune rays lethal and hard to
   hit at L3 (M7, W1).
3. **Camera in tight spaces.** Clipping into golems and boss rock,
   the dialogue camera behind props, a camel cam on the rump (G4, P4,
   M7).
4. **The crown climb.** The room's bot fell four times; the view is
   rock (W5, P7, M12).
5. **Happening outcomes.** A failed caravan just vanishes; tell the
   player what happened and what it cost (W11, M1).
6. **The slide.** It ends after a second; make the slip-face run and
   launch the thrill the brief asks for (W7, M8).
7. **Fall damage.** 80 of 145 HP for a drop the view invites (M8, W10).
8. **Empty stretches and respawn distance.** 200 m of bare sand on the
   first road; death sends you back to camp (W9, G2).
9. **Late fights too easy at level.** Rusk and the Cantor fell fast
   with little damage taken (M7, W5).
10. **Phone minimap and item icons.** No minimap on the phone; one
    dagger icon for every blade (U6, U8).

## Fix first

No P criterion scored 0–2. Broken mechanics to fix first:

- The camel snags on Lastwater's east wall and pots on the way to the
  caravan happening, so the timer runs out.
- The route diamond oscillates between "windward shoulder", "low sand"
  and "dune's nose" in the erg, with the distance growing.
- The lash tutorial ("catch the loop") grabs a cliff ledge 26 m up
  instead of the load's loop.
- The talk prompt stays at opacity 0 within 2 m until the hero faces
  the NPC exactly.
- The boss crown climb throws the climber off repeatedly (room bot,
  four times in three minutes).

## Verdict

Yes, this is a fun MMO zone at the bar in most of what it shows: it
has its own pillars, a hub worth living in, a main quest with real
verbs, and two moments (riding the Singer, felling the mountain) that
make someone ask "what game is that?". What stops it from reading as
finished is the in-between: a camel that snags, a route that loops, a
camera that buries itself in rock and golems, an early road where
three enemies at once kill a new player, and a crown climb that throws
you off. Fix traversal, the camera and the early fairness, and the W
and M scores rise with them.

```json
{"zone": "Signal Dunes", "side": "cleanroom",
 "sha": "2cbb10ae537464a17e0d3399ecfb03529de80792",
 "author": "opus",
 "scores": {"G1": 8, "G2": 7, "G3": 8, "G4": 6, "G5": 8, "G6": 7,
 "W1": 7, "W2": 7, "W3": 8, "W4": 8, "W5": 8, "W6": 7, "W7": 8,
 "W8": 6, "W9": 7, "W10": 5, "W11": 7, "W12": 8,
 "M1": 8, "M2": 7, "M3": 8, "M4": 8, "M5": 7, "M6": 7, "M7": 6,
 "M8": 7, "M9": 8, "M10": 8, "M11": 8, "M12": 7,
 "A1": 8, "A2": 7, "A3": 7, "A4": 8, "A5": 7, "A6": 7, "A7": 7,
 "A8": 8,
 "U1": 8, "U2": 8, "U3": 7, "U4": null, "U5": 8, "U6": 6, "U7": 8,
 "U8": 7, "U9": 8, "U10": 8, "U11": 7,
 "P1": 7, "P2": 7, "P3": 7, "P4": 5, "P5": 8, "P6": null, "P7": 6}}
```
