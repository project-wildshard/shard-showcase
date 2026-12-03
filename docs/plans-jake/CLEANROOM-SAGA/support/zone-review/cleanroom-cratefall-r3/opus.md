# Cratefall, round 3 (clean room): opus review

- **Zone:** Cratefall (The Proving Yard, Brasswick hub, levels 1–20)
- **Side:** cleanroom
- **Repo:** `/Users/raynos/projects/game-demos/showcase-zone-clean-room`
- **SHA:** `f565b754b7a8` (round 3, after the remaster). Media cited
  from `origin/main` `17710a1` (= f565b75 plus media commits only);
  alignment sheets not cited.
- **Author:** opus (Opus 5.5 subagent, blind: no earlier review,
  borrow note, `docs/highland/` or other draft read before scoring)
- **Date:** 2026-12-03

## Launch

All in the scratch folder `tmp/zone-review/cratefall-r3-cleanroom-opus/`
of shard-showcase. Every step worked.

```sh
git -C <repo> archive f565b754b7a8 | tar -x -C src
ln -s <repo>/node_modules src/node_modules
# src/vite.review.config.ts: mergeConfig(base, port 5380, strictPort,
# hmr off, cacheDir ../vite-cache)
cd src && npx vite build --config vite.review.config.ts   # ok, 218 SW files
npx vite preview --config vite.review.config.ts           # :5380, ok
```

Played at `http://localhost:5380/?q=medium` in agent-browser session
`zr-cratefall-r3-cleanroom-opus`, phone portrait 402×874 (touch HUD
forced), landscape 874×402 and desktop 1440×900. `&perf` added for the
frame overlay. `?dev` was used only to run the zone's own checkpoint
tool (`tools/bot/checkpoints.js`), then the page was reloaded without
it. Load to title was about 4 s locally.

## How it was played

- **First ~15 minutes by hand, fresh save, portrait:** intro flyover,
  Odell, First Day on the Yard, Crate Fields camps, a death and
  respawn, turn-in and level 2, three new quests, Voss's shop (buy and
  sell), every panel, the first CRATEFALL supply drop (guards, pry,
  Trainer Bow), nightfall, bow drawn in first person, level 3, the
  Gatecrasher elite and the Gate Open reveal. The zone's own bot
  (`tools/bot/`, style "competent") walked me between places and fought
  some of the later camps and the Gatecrasher.
- **Bands:** L1–3 Crate Fields by hand; L3 Gatecrasher (bot); L6–7
  ride to Plumb Heights and a Pallet Jack fight; L10 Slagworks from the
  `l10-slag` checkpoint (bot, a drone, a mite and a Welder Unit); L18
  Crate Titan from the `titan` checkpoint (bot, about 5 minutes, no
  deaths), then the Cratefall hand-in to Warden-Captain Brask and the
  zone-complete card. Rivet Row (13) and Arc Field (16) were only
  crossed, not fought: a gap in this review.
- **Non-combat:** horse (Biscuit) ridden; grapple course used once;
  other courses seen only in media.
- **Evidence prefixes:** `S/` = my captures in
  `tmp/zone-review/cratefall-r3-cleanroom-opus/shots/`; `M/` = the
  zone repo's `docs/media/` at `17710a1`; `R/` = the zone repo at
  `f565b75`.

## Score table

| Id  | Criterion                         | Score |
|-----|-----------------------------------|------:|
| G1  | Look and feel                     |     7 |
| G2  | Detail of the zone                |     7 |
| G3  | Light and image                   |     7 |
| G4  | Composition                       |     6 |
| G5  | Biomes look distinct              |     7 |
| G6  | Effects                           |     7 |
| W1  | First five minutes                |     6 |
| W2  | Zone depth                        |     8 |
| W3  | Zone quests                       |     7 |
| W4  | Zone enemies                      |     8 |
| W5  | Special bosses                    |     7 |
| W6  | Combat activities                 |     7 |
| W7  | Non-combat activities             |     6 |
| W8  | Exploring pays                    |     6 |
| W9  | Density and flow                  |     7 |
| W10 | Built well                        |     6 |
| W11 | Happenings                        |     7 |
| W12 | Pillars, signature moment         |     8 |
| M1  | Feels alive                       |     7 |
| M2  | Levels and bands                  |     7 |
| M3  | Hub                               |     8 |
| M4  | Quests, chat, shops as systems    |     7 |
| M5  | Loot and economy                  |     6 |
| M6  | Core loop                         |     7 |
| M7  | Combat is fun                     |     6 |
| M8  | Movement and mounts               |     6 |
| M9  | Camera controls                   |     6 |
| M10 | Audio                             |     ? |
| M11 | World systems and return          |     8 |
| M12 | Verdict: play another zone?       |     7 |
| A1  | Main character model              |     7 |
| A2  | Main character motion             |     6 |
| A3  | Combat animations                 |     6 |
| A4  | Enemy models                      |     8 |
| A5  | Enemy animations                  |     7 |
| A6  | NPC models                        |     6 |
| A7  | NPC animations                    |     5 |
| A8  | Mounts and creatures              |     6 |
| U1  | Title screen                      |     7 |
| U2  | Loading screen                    |     8 |
| U3  | HUD                               |     6 |
| U4  | HUD on the phone                  |     ? |
| U5  | HUD on desktop                    |     8 |
| U6  | Minimap                           |     7 |
| U7  | Zone map                          |     7 |
| U8  | Character and inventory           |     6 |
| U9  | Quest HUD and log                 |     6 |
| U10 | Chat and shop UI                  |     7 |
| U11 | Hints once, no dev chrome         |     7 |
| P1  | No placeholder                    |     7 |
| P2  | No slop                           |     6 |
| P3  | Every seen m² polished            |     6 |
| P4  | Physics works                     |     6 |
| P5  | Stability                         |     8 |
| P6  | Frame rate                        |     ? |
| P7  | Sanity check of done              |     7 |

## Category scores

| Category                            | Score | `?` |
|-------------------------------------|------:|----:|
| G Graphics                          |  6.83 |   0 |
| W Good zone, content, world         |  6.92 |   0 |
| M Good and fun MMO                  |  6.82 |   1 |
| A Well animated, well detailed      |  6.38 |   0 |
| U UI and HUD                        |  6.90 |   1 |
| P Polished, no slop                 |  6.67 |   1 |
| **Overall**                         |  **6.75** | **3** |

## Criteria in detail

### G: Graphics

**G1 Look and feel: 7.**
Strength: one clear style held across the zone: a painted, warm
"brass yard" industrial look, golden grass, stone town, robots made of
crates and hazard stripes; the title, the town at night with wet
reflective cobbles and the Titan hall all land. Weakness: it is a
very good stylised indie look rather than a nailed one; red hoodoo
boulders in Plumb Heights read as clay blobs, and odd black wire lines
cut across the title shot and the plaza.
Evidence: `S/02-title-p.png`, `S/sheet-intro.jpg`,
`M/zone/brasswick-night-d.jpg`, `M/zone/titan-arena-d.jpg`,
`S/sheet-ride.jpg`.

**G2 Detail of the zone: 7.**
Strength: Brasswick is dense (market stalls, gear fountain, trophy
wall, stable, signage) and the field bands carry their own dressing:
pallets and crates in Crate Fields, containers and cranes on the docks,
survey poles and camp tents at Plumb Heights. Weakness: between the
dressed spots there is a lot of plain ground, and the long cliff walls
that bound the zone repeat one rock texture over large areas.
Evidence: `M/zone/brasswick-market-d.jpg`,
`M/zone/brasswick-trophy-wall-d.jpg`, `M/zone/pallet-docks-d.jpg`,
`M/zone/outpost-benchmark-d.jpg`, `S/16-field-from-gate.png`.

**G3 Light and image: 7.**
Strength: a full day cycle that changes the place: golden afternoon,
blue moonlit night with stars, rain that wets the ground into
reflections, a storm sky, warm furnace glow in Slagworks. Shadows sit
props and the hero on the ground. Weakness: midday on the big grey
cliffs goes flat, and night in the open fields gets murky enough that
enemies lose shape at 15 m.
Evidence: `M/features/day-dawn-p.jpg`, `M/features/day-night-p.jpg`,
`M/zone/brasswick-storm-d.jpg`, `M/zone/slagworks-dusk-d.jpg`,
`M/combat/elites/gatecrasher.jpg` (night rows).

**G4 Composition: 6.**
Strength: many views are framed on purpose: gates with named arches
(East Gate, Pallet Docks), landmark towers, the freighter crossing the
sky, the Gate Open camera cut to the dock cranes. Weakness: the zone is
a bowl walled by cliffs, so many views end in a rock wall; on hills
the camera sits low and points into the slope; the title shot has
stray black lines in the foreground.
Evidence: `S/33-gc-*.png` (sheet-gatecrasher.jpg), `S/40-band3-*.png`
(sheet-band3.jpg), `M/zone/east-gate-d.jpg`, `S/02-title-p.png`.

**G5 Biomes look distinct: 7.**
Strength: each band reads by colour and shape: golden Crate Fields,
grey-blue container docks, red hoodoo desert at Plumb Heights, orange
furnace Slagworks, Rivet Row's framed works, Arc Field's tesla towers,
and the west course park. Weakness: the same grey cliff walls and
much the same ground run through every band, so at the edges they
blur together.
Evidence: `M/zone/crate-fields-d.jpg`, `M/zone/pallet-docks-d.jpg`,
`M/zone/plumb-heights-d.jpg`, `M/zone/slagworks-d.jpg`,
`M/zone/rivet-row-d.jpg`, `M/zone/arc-field-d.jpg`.

**G6 Effects: 7.**
Strength: hits have swing trails, sparks, flying crate debris and
damage numbers; elites throw hex shields and arc lightning; the supply
drop has a light beam visible across the zone; death desaturates and
slows time; rain and storm read. Weakness: big crit numbers ("852!")
cover the Titan's core, and the effects are busy rather than shaped;
the supply crate simply vanishes when opened.
Evidence: `S/sheet-titan-a.jpg`, `S/sheet-fight2.jpg`,
`M/combat/elites/gatecrasher.jpg`, `S/25-supply-beam-far.png`,
`S/sheet-death.jpg`, `S/27b-drop-opened.png`.

### W: Good zone, good content, good world

**W1 First five minutes: 6.**
Strength: a short flyover, the hero on the street, Odell ten metres
off with a yellow "!", a "Find work" hint and a waypoint; his first
job is clear and pays at once (level 2, scrip, kits). Weakness: his
dialogue takes about eight taps to reach Accept; walking into Crate
Fields at level 1 pulled three or four mites and a rare at once and I
was down in about 10 s; Odell's nameplate and "!" floated over a
bench, not his head.
Evidence: `S/sheet-intro.jpg`, `S/05-walk-odell.png`–`S/10-accepted.png`,
`S/sheet-fight1.jpg`, `S/sheet-death.jpg`, play log t 270–349.

**W2 Zone depth: 8.**
Strength: six level bands from 1 to 20, six outposts with signal
posts, a training vault and two more dungeons, a three-court gauntlet,
the Titan arena, a west park of eight courses, 38 quests and a 154
entry Tally Book. None of it felt like filler in the parts I played.
Weakness: I played bands 1, 3, 4 and the boss; Rivet Row and Arc Field
were crossed, not fought, and the zone's own notes say two dungeons
were never played through by a person.
Evidence: `S/24-panel-tally.png`, `S/18b-turnin.png` (0/38),
`M/zone/` (41 stills), `R/NEXT.md`.

**W3 Zone quests: 7.**
Strength: a main thread runs from Odell's first day to Brask's
Cratefall hand-in, with side quests that each teach something (Mind
Your Aim: the range and a bow; Waste Not: salvage; Grand Tour: the
courses), plus field jobs (escort, puzzle, sabotage, scope, timed).
The payoff is a real zone-complete card. Weakness: most steps are
"break N robots" or "go to"; the quest log shows a finished 5/5 step
with a bar about 6 % full.
Evidence: `S/08-quest-offer.png`, `S/18b-turnin.png`,
`S/sheet-complete.jpg`, `M/features/field-*-p.jpg`.

**W4 Zone enemies: 8.**
Strength: six robot families with distinct shapes (crate mite, pallet
jack, plumb drone, welder, riveter, arc sentry), night-shift variants,
rares that are announced and tune your weapon ("Lucky Lid", rare Crate
Mite), and 11 elites, the Gatecrasher holding the Pallet Docks gate as
a soft gate. Slagworks mixed drones, pallets, mites and welders.
Weakness: the elite gate did not gate: the Gatecrasher fell in 24 s
at level 3 with no deaths.
Evidence: `M/combat/` sheets (`S/media-combat-1.jpg` to `-3.jpg`),
`S/sheet-gatecrasher.jpg`, play log t 318, 849–874, 903, 966.

**W5 Special bosses: 7.**
Strength: the Crate Titan is a real set piece: a foundry hall, three
named phases (Stacked, Unpacked, Core exposed), a planted fist to
strike, a shield broken by overloading a lit pylon, an exposed-core
window and adds. Named elites carry their own mechanic (Gatecrasher's
brood shell). Weakness: the boss bar sits in the middle of a portrait
screen over the Titan; both the elite and the boss went down to the
zone's competent bot with no deaths, so the threat is light.
Evidence: `S/sheet-titan-a.jpg`, `S/sheet-titan-b.jpg`,
`M/combat/elites/gatecrasher.jpg`, `S/sheet-gatecrasher.jpg`.

**W6 Combat activities: 7.**
Strength: camps with a "camp cleared" payoff, three rolling bounties,
a contract board, the supply-drop event, the gauntlet's Long Shift
waves, the vault, the Titan with Overtime and double-time reruns, the
Storm Hour beacons. Each has its own rule. Weakness: I played camps,
bounties, the drop and the Titan; the gauntlet and vault are seen in
media only. Bounties and camps blur into one another in the field.
Evidence: `S/sheet-fight2.jpg`, `S/sheet-drop.jpg`,
`M/features/contracts-p.jpg`, `M/features/long-shift-wave-p.jpg`,
`M/zone/gauntlet-wave-d.jpg`.

**W7 Non-combat activities: 6.**
Strength: a whole west park: climb yard with a summit bell, hoverboard
park, Movers Run over the vat, physics yard, weapon range, riding
course, zipline, rock lookout, plus vistas and a grapple course. The
grapple worked when I tried it. Weakness: capped at 6: I used only the
grapple and the horse; course medals stayed 0/7. The grapple course is
labelled "TEST COURSE".
Evidence: `S/sheet-grapple.jpg`, `M/zone/west-*-d.jpg`,
`M/features/hoverboard-p.jpg`, `S/sheet-complete.jpg` (0/7 medals).

**W8 Exploring pays: 6.**
Strength: the Tally Book lists 52 cogs, 9 vistas, 19 caches, 5
secrets, rares and trophies, each with a hint line, and the map shows
"?" for unknown places; a cog exchange turns finds into goods.
Weakness: capped: I found nothing by wandering in my hand play; what
exploring pays is visible in the book, not felt in the field.
Evidence: `S/24-panel-tally.png`, `M/features/tally-book-p.jpg`,
`M/features/cog-exchange-p.jpg`, `S/24-panel-map.png`.

**W9 Density and flow: 7.**
Strength: the 13 minutes after the first accept carried two set
pieces (the CRATEFALL drop, the Gatecrasher with its Gate Open cut),
rares and nightfall, and an interaction every minute or two in town.
It ebbs (camp grinding) and flows (drop, gate). Weakness: real notices
ran about one per 50 s in the field, under the 20–40 s target; the
quieter stretches are filled by tips and bounty toasts, which are not
notices. See the timings table.
Evidence: play log `tmp/.../w9-log.json`; W9 table below.

**W10 Built well: 6.**
Strength: roads run from named gates to outposts, signs and level
labels sit on the gates and the map, and the bot walked every leg I
asked without sticking. Weakness: the waypoint kept saying "via East
Gate" while pointing to the west range from far east; on hills the
camera looks into the slope; the ride to Plumb Heights cost me 85 HP
from something I never saw.
Evidence: `S/12-main-street.png`, `S/35-land-*.png`,
`S/sheet-ride.jpg`, `S/38-horse-call.png`.

**W11 Happenings: 7.**
Strength: the CRATEFALL supply drop is a proper happening: a freighter
drone crosses the sky, a headline, a light beam seen across the zone,
a timer in the tracker, "Guarded, N left", other adventurers arriving,
a channelled pry and a reward. It came twice in 15 minutes and also
runs at night. Weakness: the end is muted: the crate just disappears;
I never saw what happens when the timer runs out, so the fail branch
is unseen.
Evidence: `S/25-supply-beam-far.png`, `S/sheet-drop.jpg`,
`S/27-drop-open.png`, `S/27b-drop-opened.png`,
`M/features/zone-event-p.jpg`.

**W12 Pillars and signature: 8.**
Strength: everything hangs on one idea, crates: a loading screen
where you stack falling crates, crate-bodied robots, crates falling
from the sky as the zone event, and a fifteen-metre Titan made of
crates, with a closing line to match ("Fifteen metres of crates,
broken"). It has its own charm. Weakness: the yard's human side
(Brasswick's people and their stories) is thinner than the crate
spectacle.
Evidence: `S/01-loading-p.png`, `S/sheet-titan-a.jpg`,
`S/sheet-drop.jpg`, `S/sheet-complete.jpg`.

### M: Good and fun MMO

**M1 Feels alive: 7.**
Strength: simulated adventurers chat in zone chat about what is
happening, turn up at the supply drop by name (Dace Morrow, Hollis
Brae), and answer quick replies; the system calls out rares; the
town has many residents; the world changes with night shifts and
storms. Weakness: it is a convincing single-player fake; residents
mostly stand, and I saw no NPC routines in play.
Evidence: `S/34-chat.png`, `M/features/adventurers-p.jpg`,
`M/features/zone-chat-p.jpg`, `S/26-drop-*.png`.

**M2 Levels and bands: 7.**
Strength: kills, camp clears and bounties give XP; levels 1 to 3 came
in about 10 minutes of real play; bands are labelled on gates and the
map ("Lv 1-3", "Lv 4-6") and givers say their range ("QUESTS · LEVELS
13-20"). Weakness: I did not see colour-coded con on nameplates; the
early curve leans on Odell's quest (260 XP) more than on kills.
Evidence: play log levels at t 513, 830; `S/24-panel-map.png`;
`S/45-complete-1.png` text.

**M3 Hub: 8.**
Strength: Brasswick has quest givers who talk (Odell, Brask and more),
a vendor (Voss) with weapons, supplies and selling, a contract board,
a stable, a trophy wall, signal posts and a fast-travel network.
Weakness: talking is slow (many taps), and the hub's NPCs are more
props than people outside their dialogue.
Evidence: `S/21-voss-talk.png`, `S/22-shop-weapons.png`,
`M/features/contracts-p.jpg`, `M/zone/brasswick-square-d.jpg`.

**M4 Quests, chat and shops as systems: 7.**
Strength: accept, track, waypoint, turn in, collect, buy and sell all
worked on the first try, including "sell all salvage" (scrip 200 to
256) and the Cratefall hand-in. Chat has tabs, quick replies and
emotes. Weakness: the 5/5 progress bar bug, the dialogue tap count, and
"Quest accepted" and "LEVEL 2" banners landing over Odell's face.
Evidence: `S/09-accept.png`, `S/10-accepted.png`, `S/18b-turnin.png`,
`S/23c-sold.png`, `S/23d-sold.png`, `S/34-chat.png`.

**M5 Loot and economy: 6.**
Strength: salvage drops sell, scrip has sinks (level-locked weapons
with power deltas, kits, bolts, the cog exchange), rares tune your
weapon, and the supply drop gave a weapon worth equipping. Weakness:
gear is weapons only, with no armour or trinkets, and the pack sat
mostly empty; by level 18 I held 13.8k scrip with nothing pressing to
spend it on.
Evidence: `S/22-shop-weapons.png`, `S/24-panel-bag.png`,
`S/29-gear.png`, `S/29b-bow-compare.png`, `S/45-complete-1.png`.

**M6 Core loop: 7.**
Strength: fight, collect, turn in, buy or tune, go harder works, and
my 15 minute session ended on a payoff (Gatecrasher down, the gate
opening with a camera cut to the docks). Weakness: the "get stronger"
step is thin because upgrades are only weapons and perks, so power
growth feels like numbers rather than gear.
Evidence: play log t 513–874; `S/sheet-gatecrasher.jpg`.

**M7 Combat is fun: 6.**
Strength: orange ground rings telegraph attacks, a red edge arc warns
of off-screen hits, hits feel crunchy, streaks build a multiplier,
elites and the Titan have real mechanics to answer. Weakness: the
first walk into Crate Fields broke the two-attacker rule (three or
four mites and a rare, dead in about 10 s at level 1); after that the
fights are easy; much of my later combat was the zone's bot.
Evidence: `S/sheet-fight1.jpg`, `S/sheet-death.jpg`,
`S/sheet-fight2.jpg`, `S/sheet-titan-a.jpg`.

**M8 Movement and mounts: 6.**
Strength: run, jump, dodge and grapple respond; the horse comes on a
button and covers the zone quickly; hoverboard and zipline exist.
Weakness: the ride to Plumb Heights cost 85 HP from an unseen cause;
mounted, the HUD strips down but there is little feel of speed; I did
not ride the hoverboard or zipline myself.
Evidence: `S/38-horse-call.png`, `S/sheet-ride.jpg`,
`S/sheet-grapple.jpg`, `M/features/horse-p.jpg`.

**M9 Camera controls: 6.**
Strength: drawing the bow switches to first person with a crosshair
and a ranged HUD, as D35 asks, and back out on release. Weakness: the
first-person view model is crude: a flat bow limb fills the left third
and the hands are blobs with no nocked arrow; the follow camera sits
low into slopes. Desktop right-click toggle not tested.
Evidence: `S/31-bow-draw.png`, `S/31b-bow-loose.png`,
`S/30b-bow-in-hand.png`, `M/features/first-person-rifle-p.jpg`.

**M10 Audio: ?.**
Coverage (by the pilot anchor, the sound itself is `?` in a headless
browser): all synthesised in Web Audio, no samples. Music has 17
states (title, town, wild, night, combat, dungeon, gauntlet, boss,
boss phase 3, storm, victory and one per band) with explore, combat
and elite layers; about 220 SFX recipes across hero, robots, world,
content and mechanics; a separate tells bus that ducks music for elite
and boss warnings; ambience beds by band, weather and time; positional
sources (fountain, lake, camps).
Evidence: `R/docs/AUDIO.md`, `R/src/core/audio/music.ts`,
`R/src/core/audio/director.ts`, `R/src/core/audio/sfx-*.ts`.

**M11 World systems and return: 8.**
Strength: day and night (night fell about 11 minutes in, with
night-shift enemies), rain and storms with a Storm Hour event, and
many reasons to return: course medals, the Tally Book, bounties,
contracts, Overtime and double-time reruns of the vault and Titan,
the Long Shift and after-hours jobs. Weakness: I saw night and rain;
the return loops are seen in their UI and media, not played.
Evidence: play log t 650–667, `S/sheet-band3.jpg`,
`M/features/after-hours-*-p.jpg`, `M/features/weather-storm-p.jpg`,
`M/features/tally-book-p.jpg`.

**M12 Verdict, would I play another zone: 7.**
Strength: yes: the supply drop, the Gatecrasher reveal and the Titan
fight leave a good taste, and the zone-complete card with its stats
is a proper ending. Weakness: the easy elites and the weapon-only gear
make me less sure I would grind a second zone of the same loop.
Evidence: `S/sheet-complete.jpg`, `S/sheet-titan-b.jpg`.

### A: Well animated, well detailed

**A1 Main character model: 7.**
Strength: the hero has layered blue armour, a red cape, pouches and
straps, and the drawn weapon shows on the back (sword, spear, bow).
Weakness: the face is plain and doll-like up close; armour does not
change because there is no armour gear.
Evidence: `S/sheet-ride.jpg`, `S/sheet-grapple.jpg`,
`S/30-hud-2slots.png`.

**A2 Main character motion: 6.**
Strength: run, stop and turn read cleanly in third person; the cape
moves; the grapple pull and horse mount play. Weakness: I did not
measure feet on slopes or climbs; the grapple frame snapped the camera
inside a beam, and the motion has nothing that stands out.
Evidence: `S/05-walk-odell.png`, `S/sheet-grapple.jpg`, `S/39-ride-*.png`.

**A3 Combat animations: 6.**
Strength: swings carry trails and a short hit-stop, enemies burst into
crate debris, skills (whirlwind, arrow rain, meteor) have shapes of
their own. Weakness: the first-person bow is crude; in third person
the hero's swing is small next to the effects around it.
Evidence: `S/sheet-fight2.jpg`, `S/31-bow-draw.png`,
`S/media-combat-1.jpg`, `S/media-combat-2.jpg`.

**A4 Enemy models: 8.**
Strength: every family has its own silhouette and story: a crate on
legs, a tracked pallet jack with forks, a quadcopter drone, a masked
welder, a riveter biped, a tesla tripod; the Gatecrasher is a spiked,
hazard-striped crate with a drill; the Titan is a fifteen-metre stack
of crates. Weakness: their surfaces share one plank-and-metal kit, so
close up they read as a set rather than as finished individuals.
Evidence: `S/media-combat-1.jpg`, `S/media-combat-3.jpg`,
`M/combat/elites/gatecrasher.jpg`, `S/sheet-titan-a.jpg`.

**A5 Enemy animations: 7.**
Strength: attacks wind up behind ground rings, the Gatecrasher's
shell unpacks and larvae scuttle, the Titan plants its fist and
exposes its core; deaths break apart. Weakness: small mites skitter
with little weight, and in groups the tells overlap into one red mess.
Evidence: `M/combat/elites/gatecrasher.jpg`, `S/sheet-titan-a.jpg`,
`S/sheet-fight1.jpg`.

**A6 NPC models: 6.**
Strength: about forty residents, each recognisable by hat, hair,
beard, glasses and colour; Odell and Brask stand out. Weakness: faces
are rubbery and similar under the hats; Odell has a lopsided smile, a
black mouth and jagged holes at the rolled sleeve cuffs in the
close-up dialogue camera.
Evidence: `M/remaster/every-resident.jpg`, `S/07-odell-talk.png`,
`S/21-voss-talk.png`.

**A7 NPC animations: 5.**
Strength: dialogue uses a close-up camera with typewriter text, and
residents idle and turn to the player. Weakness: I saw no routines,
no gestures in dialogue beyond small head motion, and no reaction to
the drop or the Titan's fall in town.
Evidence: `S/07-odell-talk.png`, `S/21-voss-talk.png`,
`S/12-main-street.png`.

**A8 Mounts and creatures: 6.**
Strength: Biscuit the horse is modelled with saddle and tack and runs
at a gallop; the freighter drone and the larvae fill the sky and
ground. Weakness: the horse is plainer than the robots and its gait
was not inspected closely; little life when standing.
Evidence: `S/38-horse-call.png`, `S/sheet-ride.jpg`,
`M/features/horse-p.jpg`, `M/zone/west-riding-course-d.jpg`.

### U: UI and HUD well designed

**U1 Title screen: 7.**
Strength: the live town view, "Enter Brasswick" with "Yardmaster Odell
waits in the square", settings and a clean single start. Weakness:
black wire lines across the foreground spoil the shot, and the view
toggle label says "click" on desktop-style hints.
Evidence: `S/02-title-p.png`, `M/golden/now/01-title-screen-p.jpg`.

**U2 Loading screen: 8.**
Strength: worth watching: a crate-stacking mini-game, zone lore,
rotating tips, and per-part progress (engine, cast and robots,
surfaces, building the zone) with sizes and file counts. Weakness:
the parts list is a developer's view; at 4 s locally it barely shows,
which is fine, but on a phone the list is more text than art.
Evidence: `S/01-loading-p.png`, `M/features/loading-p.jpg`.

**U3 HUD: 6.**
Strength: exploring, the portrait HUD is small: tracker top left,
minimap top right, a waypoint, the thumb cluster; HP shows in fights.
Context swaps the action (GRAPPLE, mount). Weakness: in fights,
cooldown chips scatter numbers between the stick and the cluster;
tips, bounty toasts, loot lines and headlines stack up; an event
banner overlapped the Character panel's header.
Evidence: `S/sheet-fight2.jpg`, `S/sheet-titan-a.jpg`,
`S/sheet-panels.jpg`, `S/46-zipline-start.png`.

**U4 HUD on the phone: ?.**
Notes (emulation only, per the anchor): portrait keeps a stick bottom
left, one large primary bottom right with six round buttons around it
(dodge, two skills, jump, camera, more) and the chat icon bottom left;
a potion button joins at the boss. Landscape moves the minimap top
left and HP bottom centre. Overlaps seen: the waypoint label over the
tracker text in landscape, cooldown chips over the play area, the boss
bar and crit numbers mid-screen.
Evidence: `S/sheet-landscape.jpg`, `S/sheet-titan-a.jpg`,
`S/30-hud-2slots.png`.

**U5 HUD on desktop: 8.**
Strength: a real MMO HUD: hotbar with keybinds (LMB, Q, R, C, H, F,
U), HP, energy and XP bars, a chat window with tabs, the tracker on
the right, a minimap with a clock and a micro-menu bottom right; it
reads like GW2. Weakness: the hotbar icons are small and dark, and
chat sits open over the bottom-left of the view by default.
Evidence: `S/36-desk-explore.png`, `S/36b-desk-fight.png`,
`M/zone/*-d.jpg`.

**U6 Minimap: 7.**
Strength: round, north-marked, readable at a glance, with quest pins,
gates, roads and the player arrow; a clock on desktop. Weakness:
small in portrait, and the "N m via X Gate" waypoint carries more of
the guidance than the minimap does.
Evidence: `S/sheet-fight2.jpg`, `S/46-zipline-start.png`,
`S/36-desk-explore.png`.

**U7 Zone map: 7.**
Strength: a clear painted map with band names and level ranges, pins,
a legend, zoom, signal posts with travel, and "?" for unknown places;
I could plan a route from it. Weakness: single zone, so capped at 8;
labels get small and dense around Brasswick.
Evidence: `S/24-panel-map.png`, `M/zone/map-d.jpg`,
`M/features/fast-travel-p.jpg`.

**U8 Character and inventory: 6.**
Strength: Character has overview stats, a loadout with skill slots,
perks and records; the pack splits items and gear and the inspect
compares a bow against what you hold. Weakness: gear is weapons only,
the pack is mostly empty slots, and a world-event banner overlapped
the Character header.
Evidence: `S/24-panel-bag.png`, `S/24-panel-char.png`,
`S/28-loadout.png`, `S/29b-bow-compare.png`, `S/sheet-panels.jpg`.

**U9 Quest HUD and log: 6.**
Strength: the tracker always names the next step and the giver, and
the log has active, open and done tabs with track, map and abandon.
Weakness: a finished 5/5 step showed a bar about 6 % full; the
waypoint said "via East Gate" while pointing at the west range; in
landscape the waypoint overlaps the tracker.
Evidence: `S/18b-turnin.png`, `S/11-quests-tracked.png`,
`S/sheet-landscape.jpg`.

**U10 Chat and shop UI: 7.**
Strength: chat is an icon on the phone, opening to tabs with quick
replies and emotes; the shop's sell tab is quick, with sell one, sell
all and sell all salvage, and the weapons tab shows power deltas and
level locks. Weakness: the weapon icons are tiny and dark, and
padlocks crowd the weapons list.
Evidence: `S/34-chat.png`, `S/22-shop-weapons.png`,
`S/23-shop-sell.png`, `S/23b-shop-supplies.png`.

**U11 Hints once, no dev chrome: 7.**
Strength: each tip (Getting around, Fighting, Skills, Night shift, Two
weapons, Ranged weapons) appeared once, at the moment it applied; no
dev chrome showed without `?dev` or `?perf`. Weakness: there are many
of them in the first 15 minutes, and the grapple course still calls
itself "TEST COURSE".
Evidence: play log tips at t 10–803, `S/sheet-grapple.jpg`.

### P: Polished and detailed, no slop

**P1 No placeholder: 7.**
Strength: no grey boxes, grid floors or stand-ins in anything I
played or in the media; every building, prop and robot is made for
the style. Weakness: a "TEST COURSE" label and a dark ornate slab
lying in the plaza at spawn look like leftovers.
Evidence: `S/sheet-grapple.jpg`, `S/05-walk-odell.png`.

**P2 No slop: 6.**
Strength: one style everywhere; the remaster cleaned up faces, cliffs
and haze. Weakness: Odell's face and sleeve holes, a nameplate
floating over a bench, black wire lines on the title and plaza, clay
hoodoos, and a crude first-person bow are all things a finished game
would not ship.
Evidence: `S/07-odell-talk.png`, `S/05-walk-odell.png`, `S/02-title-p.png`,
`S/31-bow-draw.png`, `M/remaster/brask-before-after.jpg`.

**P3 Every seen m² polished: 6.**
Strength: the town, the gates and the arena hold up from many angles.
Weakness: the bounding cliffs repeat one texture over long walls, the
open ground between dressed spots is thin, and on slopes the camera
shows the terrain's underside of detail.
Evidence: `M/zone/outpost-*-d.jpg`, `S/40-band3-*.png`,
`S/16-field-from-gate.png`.

**P4 Physics works: 6.**
Strength: collisions held through a long bot-driven session; debris
flies and settles; the grapple pull landed where aimed. Weakness: the
horse ride lost 85 HP from an unseen cause, the grapple camera
clipped into a beam, and I did not test the physics yard.
Evidence: `S/sheet-ride.jpg`, `S/sheet-grapple.jpg`.

**P5 Stability: 8.**
Strength: no page errors in a long session that included a death,
night, two supply drops, three checkpoint loads, the Titan and the
hand-in; no soft lock, no fall through the world. Weakness: the zone's
own QA records earlier stalls (vault wave floor, a dock pocket), now
marked fixed but not re-checked by me.
Evidence: `agent-browser errors` empty, console only "static world"
logs; `R/docs/AAA-PLAN.md` QA section.

**P6 Frame rate: ?.**
Under shared load, so `?`. The overlay read 60 fps (16.7 ms) at
`q=medium` through town, fields, the drop and the Titan, with 60–280
draw calls and 0.5–1.3 M triangles; the static world bakes to 3.0 M
triangles, 526 meshes. The zone's own notes say no real phone was
used.
Evidence: `S/37-perf-town.png`, `S/sheet-titan-a.jpg`,
`S/sheet-complete.jpg`, `R/NEXT.md`.

**P7 Sanity check of done: 7.**
Strength: all three parts seen. A fresh save played by hand to level
3 and the first elite; death returns you to Brasswick with nothing
lost and a short grace; the Titan fight (boosted: the zone's own
`titan` checkpoint at level 18) ended in a Cratefall hand-in and a
"Zone complete" card with time, level, kills, elites, medals, drops,
Tally % and times down. Weakness: my boss run was a checkpoint, not
an unbroken run; the zone's own record of a full fresh run to the
Titan is boosted ×10 and at an older SHA (4060d00).
Evidence: `S/sheet-death.jpg`, `S/sheet-complete.jpg`,
`R/docs/AAA-PLAN.md` (QA: playthrough, "Full run, boosted x10").

## W9 timings

Game clock from the fresh save. Before the first accept (t 270) about
200 s were my tool pauses on the intro and dialogue, so "play s"
subtracts 200 from there on. Tips, loot lines and bounty toasts are
left out.

| Game t | Play s | What                                          | Kind     |
|-------:|-------:|-----------------------------------------------|----------|
|      0 |      0 | Flyover of Brasswick                          | notice   |
|      7 |      7 | Brasswick headline; Odell with "!"            | notice   |
|    270 |     70 | Talk to Odell, accept First Day               | interact |
|    286 |     86 | Accept The Grand Tour                         | interact |
|    315 |    115 | Through East Gate: Crate Fields               | notice   |
|    318 |    118 | Rare Crate Mite sighted                       | notice   |
|   ~340 |   ~140 | Down; back to Brasswick                       | notice   |
|    385 |    185 | Back in Crate Fields, camps                   | notice   |
|    513 |    313 | Turn in to Odell, level 2                     | interact |
|    533 |    333 | Mind Your Aim, Waste Not offered              | interact |
|    592 |    392 | Voss: buy and sell                            | interact |
|    607 |    407 | CRATEFALL: freighter, drop headline           | set piece|
|   ~650 |   ~450 | Night falls, night-shift robots               | notice   |
|   ~700 |   ~500 | Other adventurers at the drop                 | notice   |
|    751 |    551 | Drop pried open, Trainer Bow                  | interact |
|    803 |    603 | Bow drawn, first person                       | notice   |
|    845 |    645 | Second CRATEFALL drop                         | notice   |
|    849 |    649 | Gatecrasher at the Pallet Docks gate          | notice   |
|    872 |    672 | GATE OPEN cut to the docks                    | set piece|
|    903 |    703 | Rare spotted: Lucky Lid                       | notice   |
|    966 |    766 | Rare Crate Mite again                         | notice   |

About 13 notices in 766 s (one per ~55 s, under the 20–40 s target),
about 8 interactions (one per ~95 s, on target), two set pieces in 13
minutes (on target).

## Top five strengths

1. **One idea, carried all the way.** Crates fall from the sky as
   the zone event, robots are built from crates, the boss is a
   fifteen-metre stack of them and the loading screen is a crate
   stacking game. The zone has its own identity.
2. **The CRATEFALL supply drop.** A freighter, a beam seen across the
   zone, a timer, guards, other adventurers and a pry channel: a real
   public event, twice in 15 minutes, day and night.
3. **The Crate Titan.** Three named phases, a planted fist, a pylon
   shield, an exposed core and adds in a fine foundry hall, ending in
   a hand-in and a zone-complete card.
4. **Depth and systems that all work.** Six bands, 38 quests, a 154
   entry Tally Book, courses, dungeons, gauntlet, bounties, contracts,
   day and night, weather; accept, track, turn in, buy and sell all
   worked first time, with no page errors.
5. **UI craft.** The loading screen, the painted zone map, the desktop
   MMO HUD and the Tally Book are well past placeholder.

## Top ten gaps (by how much fixing each raises W and M)

1. **Fairness of the first fight (M7, W1).** At level 1 the first
   walk into Crate Fields pulls three or four mites and a rare; dead
   in about 10 s. Space the first camps and cap attackers at two.
2. **Elites and boss lack threat (M7, W5, W4).** The Gatecrasher fell
   in 24 s at level 3 and the Titan with no deaths; the soft gate does
   not gate. Give elites a fail state that bites.
3. **Guidance errors (U9, W10, W1).** "via East Gate" pointed the
   wrong way, a finished 5/5 bar showed ~6 %, the waypoint overlaps
   the tracker in landscape.
4. **Gear is weapons only (M5, M6, A1).** No armour, a mostly empty
   pack, 13.8k scrip with nothing to buy at level 18. Getting
   stronger needs visible gear.
5. **Dialogue cost (W1, M4).** About eight taps to Accept, with
   banners over the speaker's face. Allow skip-to-choice.
6. **Muted payoffs (W11, G6).** The supply crate just vanishes; the
   fail branch is unseen. Burst it open and show the timeout.
7. **First-person bow view model (M9, A3).** A flat limb over a third
   of the screen and blob hands, no arrow.
8. **Riding (M8, A8, P4).** The ride cost 85 HP from an unseen cause;
   little sense of speed.
9. **NPC faces and life (A6, A7, M1).** Odell's smile, mouth and
   sleeve holes in close-up; no routines or reactions in town.
10. **Edges and camera (G4, P3, W10).** Long repeated cliff walls, and
    the camera digs into slopes on hills.

## Fix first

No P criterion scored 0–2. Broken mechanics and bugs seen:

- Quest log progress bar shows ~6 % on a finished 5/5 step
  (`S/18b-turnin.png`).
- Waypoint label "via East Gate" persists while pointing to the west
  range from the far east (`S/35-land-*.png`).
- World-event banner draws over the Character panel header
  (`S/sheet-panels.jpg`).
- Odell's nameplate and "!" float over a distant bench, not his head
  (`S/05-walk-odell.png`).
- Level 1 entry into Crate Fields aggroes more than two attackers
  and kills in ~10 s (`S/sheet-death.jpg`).
- Unexplained 85 HP loss while riding to Plumb Heights
  (`S/sheet-ride.jpg`).

## Verdict

Cratefall is a fun MMO zone just under the AA bar. It has a real
identity (crates from the sky, crate robots, a crate Titan), a public
event that works, a proper boss and an ending card, and the systems
under it (quests, shop, map, chat, day and night, return loops) all
work without errors. What holds it at about 6.8 rather than 8 is
finish and bite: the first fight is unfair and every later one is
too easy, guidance has bugs, gear is weapons only, and close-ups (the
first-person bow, Odell's face, the horse) show the seams that the
wide shots hide.

```json
{"zone": "Cratefall", "side": "cleanroom", "sha": "f565b754b7a8", "author": "opus", "scores": {"G1": 7, "G2": 7, "G3": 7, "G4": 6, "G5": 7, "G6": 7, "W1": 6, "W2": 8, "W3": 7, "W4": 8, "W5": 7, "W6": 7, "W7": 6, "W8": 6, "W9": 7, "W10": 6, "W11": 7, "W12": 8, "M1": 7, "M2": 7, "M3": 8, "M4": 7, "M5": 6, "M6": 7, "M7": 6, "M8": 6, "M9": 6, "M10": null, "M11": 8, "M12": 7, "A1": 7, "A2": 6, "A3": 6, "A4": 8, "A5": 7, "A6": 6, "A7": 5, "A8": 6, "U1": 7, "U2": 8, "U3": 6, "U4": null, "U5": 8, "U6": 7, "U7": 7, "U8": 6, "U9": 6, "U10": 7, "U11": 7, "P1": 7, "P2": 6, "P3": 6, "P4": 6, "P5": 8, "P6": null, "P7": 7}}
```
