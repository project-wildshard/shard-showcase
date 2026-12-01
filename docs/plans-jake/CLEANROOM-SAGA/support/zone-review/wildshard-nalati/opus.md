# Zone review: Nalati Grasslands (Wildshard), opus draft

> Written by: Claude (Opus 5.5 reviewer lane), blind, 2026-12-01.

| Field    | Value                                                    |
|----------|----------------------------------------------------------|
| Zone     | Nalati Grasslands (`nalati-grasslands`)                  |
| Side     | wildshard                                                |
| Repo     | `~/projects/games/wildshard/shard-nalati`                |
| SHA      | `c5e16581fd1f2dec25d885129119150cebfe2b48` (origin/main) |
| Author   | opus                                                     |
| Date     | 2026-12-01                                               |
| Build    | staging 0.0.11 r12 (commit `aab4465`), engine v0.1.107+  |

**Repo state at start.** `git fetch origin`, then
`git rev-parse origin/main` = `c5e1658`. Local `main` was clean and
3 commits behind (kit syncs and a docs move). The scratch copy is a
`git archive` of `c5e1658` in
`tmp/zone-review/nalati-wildshard-opus/src`, with `node_modules`
linked to the repo's.

**Launch commands and whether they worked.**

- `wildshard dev src 5270` from the scratch copy: the build took about
  5 minutes, then served `http://127.0.0.1:5270/?skipintro`. The page
  loads and renders the zone, but **the player cannot move**. The
  server seats the player in grid cell 4 (Nalati's staging cell). The
  page's dev catalogue holds one cell, so `link.inCell(4)` is false,
  the link never reconciles, and no move command is ever sent.
  Weapon swap and mouse look work; W and the walk helper's held W do
  nothing. The same thing happened after clearing storage. The root URL
  and `?explore=world` stay on a black screen with `appState: "title"`.
- `wildshard prove src walks/elder.walk.mjs --base …` (my bot): it
  never launched. The machine's browser admission refused it after
  5 minutes ("Browser admission exceeded five minutes").
- **So the build I played is staging**, `https://staging.wildshard.io`,
  through ZONE SELECT → Nalati. `published.json` puts 0.0.11 r12 on
  staging from commit `aab4465`. `git diff aab4465 c5e1658` touches no
  file under `src/data`, `src/generators`, `src/behaviour`,
  `src/look`, `src/static` or `src/species`, only kit scripts. The
  shard content played is therefore the content at the pinned SHA. The
  engine shell was v0.1.107, then v0.1.111 after the coordinator's
  release.
- Play was driven through my own agent-browser session, with a small
  Playwright-over-CDP driver (`tmp/…/drive.mjs`) for real key codes.
  agent-browser's own `keydown` sends an empty `code`.
- **Four browser deaths.** My agent-browser browser died four times
  during play: twice on the horse plains while taming, once after the
  Qyran kill, and once at the great kurgan door. Each was 2 to 7 minutes
  into a session. Each time the whole browser restarted, and the first
  two wiped my local save. The cause is unproven on a shared machine,
  so I note it under P5 but do not pin it on the zone. Play time adds up
  to about 17 game-minutes over four sessions, not one clean 15-minute
  run.

Evidence paths below are relative to
`tmp/zone-review/nalati-wildshard-opus/` (`shots/…` are my captures;
`src/src/explore/…` and `src/src/thumbs/…` are the shard's own media).

## Score table

| Id  | Score | Main evidence                                        |
|-----|------:|------------------------------------------------------|
| G1  |     6 | 44, 87, 88, 122; src/src/thumbs/…-landscape.jpg      |
| G2  |     6 | 87, 88, 90, 43, 92                                   |
| G3  |     4 | 86, 116, 120, 61                                     |
| G4  |     5 | 41, 63, 92, 120                                      |
| G5  |     7 | 51, 73, 121, 122, 124                                |
| G6  |     6 | 102, 104, 106, 109, 111                              |
| W1  |     6 | 11, 44, 45, 46, 87                                   |
| W2  |     7 | 51, 54, 122, 124; questContent places                |
| W3  |     6 | 46, 87, 89, 90; questContent.json quests             |
| W4  |     6 | 76, 78, 104, 106; feats.json                         |
| W5  |     7 | 104, 106, 109, 111                                   |
| W6  |     5 | 122; questContent father-wind                        |
| W7  |     6 | 74, 75, 96, 71                                       |
| W8  |     5 | 54, 63, 73                                           |
| W9  |     6 | W9 table                                             |
| W10 |     3 | 43, 61, 63, 65, 66, 94                               |
| W11 |     7 | 102, 104, 108                                        |
| W12 |     7 | 45, 74, 90, 122                                      |
| M1  |     6 | 88, 90, 122, 73                                      |
| M2  |     1 | 53, 76; state shows no level                         |
| M3  |     4 | 87, 88, 89, 90, 91                                   |
| M4  |     4 | 46, 87, 55                                           |
| M5  |     2 | 53, 108, 111                                         |
| M6  |     3 | 54, 111                                              |
| M7  |     5 | 75, 77, 106, 109, 111                                |
| M8  |     4 | 65, 66, 71                                           |
| M9  |     2 | 50, 86, 106                                          |
| M10 |     7 | dev.log audio list; 50 (sound tab)                   |
| M11 |     8 | 102, 108, 116; day 0.78 → 0.11 in 390 s              |
| M12 |     5 | whole play log                                       |
| A1  |     5 | 44, 76, 109                                          |
| A2  |     ? | first person only                                    |
| A3  |     5 | 76, 78, 109, 111                                     |
| A4  |     6 | 78, 111; src/src/explore/models-….webp               |
| A5  |     5 | 106, 109                                             |
| A6  |     7 | 44, 87, 88, 90                                       |
| A7  |     4 | 90, 45                                               |
| A8  |     6 | 73, 122; src/src/explore/models-….webp               |
| U1  |     4 | 30, 32, 83, 01                                       |
| U2  |     4 | 10, 35, 85, 113                                      |
| U3  |     5 | 75, 77, 104, 111                                     |
| U4  |     ? | 48, 103, 104; repo compare frames                    |
| U5  |     5 | 86, 87, 106                                          |
| U6  |     6 | 73, 75, 124                                          |
| U7  |     6 | 51, 52                                               |
| U8  |     3 | 53, 54                                               |
| U9  |     5 | 46, 51, 55                                           |
| U10 |     2 | 86, 50                                               |
| U11 |     3 | 86, 85, 21, 106                                      |
| P1  |     4 | 41, 75, 87, 54, 92                                   |
| P2  |     4 | 71, 116; compare/nalati-gully-live.jpg               |
| P3  |     4 | 63, 66, 120                                          |
| P4  |     4 | 61, 63, 65                                           |
| P5  |     3 | 08, 21, 113, 114; dev-page notes                     |
| P6  |     ? | dev worker 59.9 fps, desktop headless only           |
| P7  |     ? | no part of the three seen                            |

Shot numbers are `shots/NN-*.png`.

## Graphics

### G1 · 6: look and feel

**Strength.** The look is its own: painterly Kazakh steppe, white yurts
with red koshkar-muiz ornament, carpets, a kalpak-hatted elder, lupins
in the grass, and the Tian Shan peaks behind the golden bowl. The
curated hero card is a genuine wow (`src/src/thumbs/…-landscape.jpg`),
and the camp reads well by day and night (44, 87, 88).

**Weakness.** In-game it never reaches the hero. In every one of my
staging captures, day (116, 120) and night (11, 86), the sky is a flat
lilac fill, not the painted panorama. The night palette is grey and
low-contrast. The glowing sci-fi hoverboard sits in the bottom of the
frame wherever you travel (71, 122).

**Evidence.** shots/44, 87, 88, 116, 120, 122;
src/src/thumbs/nalati-grasslands-landscape.jpg.

### G2 · 6: detail of the zone

**Strength.** The nomad camp is dense and right: cauldron on a
tripod, stove with a pot, chests, a berkut on a perch, prayer-pole
banners, smoke plumes from every yurt, wooden kokpar goals (87, 88,
90). Grass is a thick GPU field with flowers, and fences and log-crib
bridge piers are modelled (92).

**Weakness.** Away from the camp, the hills are smooth green slopes
with scattered identical boulders (61, 120). Up close the river
channel is one flat teal sheet between rubble walls (66). Rock faces
use one splotchy stone texture (65, 121).

**Evidence.** shots/87, 88, 90, 92, 61, 66, 121.

### G3 · 4: light and image

**Strength.** By day the shadows ground the NPCs (88), and the
storm's rain and grey wash set a mood (102). There is a moon and stars
at night (87).

**Weakness.** The sky never carries light: flat lilac at both day 0.69
and night (116, 86). Hills have a thin cyan rim line along their
crests (120). Night play is dim and flat, with little key light or
silhouette, so wolves vanish into the grass (75).

**Evidence.** shots/86, 87, 102, 116, 120, 75.

### G4 · 5: composition

**Strength.** The spawn view frames the road, a signpost and twin
peaks (86). The camp from the bridge and the kokpar field against the
crags and watchtower are good postcards (92, 122).

**Weakness.** Bright green and teal blocks sit on the horizon in
several views; they look like the neighbour cell or unbaked far tiles
(41, 75, 87). The zone edge and road show past the hills (120). The
camera clips inside the bridge's log pier when you walk under it (63).

**Evidence.** shots/41, 63, 75, 86, 87, 92, 120, 122.

### G5 · 7: biomes look distinct

**Strength.** Three bands read at a glance on the map and in play: the
green Kunes valley with its braided river, the golden bowl of the horse
plains, and the snow-and-rock ring with the crags (51, 73, 121, 122).
The kurgan field's long golden grass and balbal stones differ again
(123, 124).

**Weakness.** At night the bands collapse into the same blue-grey
(65, 73). The transition from valley to bowl is a texture blend, not a
shaped edge. I did not reach the snow ring's inside (glacier, Snow
Lotus).

**Evidence.** shots/51, 73, 121, 122, 123, 124.

### G6 · 6: effects

**Strength.** The storm has slanted rain streaks and a wind readout
(102). Qyran's stoop draws a light beam from the sky (106). Hits show
an arc with a number, and the kill drop is a glowing violet orb (78,
111). Camp smoke is soft and drifting (87).

**Weakness.** River water is a flat untextured sheet with no flow or
foam (66). Sabre hits have little spark or trail. The hoverboard's
glow is a sci-fi effect, not the zone's style (71).

**Evidence.** shots/66, 71, 78, 87, 102, 106, 111.

## Good zone, good content, good world

### W1 · 6: first five minutes

**Strength.** You spawn on a road with a signpost, and the chip says
"TULPAR · BAQYT ATA 87 M" (11). The elder's talk is funny and gives a
clear goal ("Go up to the horse plains and win yourself a stallion",
45), and "NEW QUEST · TULPAR … HORSE PLAINS 188 M" follows (87).

**Weakness.** Nothing on the spawn road pulls the eye; the hook is all
text. The straight line from the elder to the bridge drops you into
the river channel, where you can't climb out on foot (61, 65, 94).
That happened on both full runs.

**Evidence.** shots/11, 44, 45, 46, 87, 61, 94.

### W2 · 7: zone depth

**Strength.** There are 17 named places (Finds: "PLACES 1 / 17", 54)
across three biomes, three chapters, five elites, two bosses, kokpar,
horse taming, night ghost riders and dusk balbal warriors. I visited
the camp, bridge, sky road, horse plains, Eagle Rock, kokpar field,
kurgan field and great kurgan, and each had its own dressing and use
(122, 123, 124).

**Weakness.** There are no levels or bands, so depth is breadth only
(see M2). Parts of the map between landmarks are empty slope (120).

**Evidence.** shots/51, 54, 122, 123, 124;
src/src/data/questContent.json `places`.

### W3 · 6: zone quests

**Strength.** There are three multi-step chapters with a real arc:
Tulpar (tame, kokpar, home), The Golden King (dusk balbal clues, find
the kurgan door, the king, a plaque home) and Father of the Wind
(three storm feathers, the Wind Cairn in a storm, Jel Ata). The
writing has charm: "Feet are for standing in stirrups" (45);
Gulnar Apa's "it is not a question, it is a baursaq" (89).

**Weakness.** There are no side quests. The other camp NPCs (Gulnar,
Ayan, Dauren) give one line each and nothing to do (89, 90, 91). I
played only Tulpar's first step, and the payoffs are titles and skins
(see M5).

**Evidence.** shots/45, 46, 87, 89, 90, 91;
src/src/data/questContent.json.

### W4 · 6: zone enemies

**Strength.** There is a real bestiary: young and steppe wolves, a pack
alpha, kokbori, the leopard, eagles, balbal warriors, ghost riders and
the Golden King. Elites are gated by conditions (storm, night, dusk), so
they act as soft gates in time, not space (`eliteRoster.json`).

**Weakness.** I fought only wolves and Qyran. Without levels there are
no bands and no rare variants by level. The night wolf pack was
invisible in tall grass until it had taken half my health (75).

**Evidence.** shots/75, 76, 78, 104, 106; src/src/data/feats.json.

### W5 · 7: special bosses

**Strength.** Qyran the Storm-Wing is a real set piece. He appears only
in a storm, with a top banner, a title ("Berkut of the High Wind"), a
named telegraph ("STOOP") with a light beam, and a grounded window
where the sabre does 80 a hit (104, 106, 109). The fight took about
2.5 minutes and ended with a drop (111).

**Weakness.** I did not reach the Golden King or Jel Ata; both are
behind chapters 2 and 3. Arrows run out at 24 with no resupply, so the
ranged half of the Qyran fight just stops (108).

**Evidence.** shots/104, 106, 108, 109, 111; minimap skull at the kurgan
(124).

### W6 · 5: combat activities

**Strength.** The data has variety: kokpar (a mounted goat game with
NPC riders, seen running in 122), elite hunts by weather and time, dusk
balbal clue fights, and Qara Batyr after five night riders fall.

**Weakness.** Not played: kokpar needs the tamed horse, and the balbal
and ghost-rider phases need dusk and night play I didn't get. There are
no arenas, waves or contracts. Capped at 6 as unplayed; 5 because none
were seen working.

**Evidence.** shots/122; src/src/data/questContent.json (father-wind,
golden-king).

### W7 · 6: non-combat activities

**Strength.** Taming is a stealth toy with a TRUST arc, a HIDDEN or
VISIBLE marker, a tall-grass meter and an ear icon on the stallion (74,
75, 96). The hoverboard is a fast traversal toy (71). There are vistas
from Eagle Rock and the bowl.

**Weakness.** I never finished the taming. The stallion kept bolting
(alert 100) even crouched, and the browser died twice during it. Crouch
is hold-only and the hint says "C crouch" (106). No races, puzzles or
collectibles were seen.

**Evidence.** shots/71, 74, 75, 96, 106.

### W8 · 5: exploring pays

**Strength.** Each place gives a "DISCOVERED · …" toast and fills a
pin in Finds (63, 73, 54). The map fogs undiscovered places behind
"?" pins (51), and elites unlock skins (54).

**Weakness.** Discovery pays only a toast and a pin. I found no cache,
chest or item for exploring. The '?' pins say where, not what or why.

**Evidence.** shots/51, 54, 63, 73, 122.

### W9 · 6: density and flow

**Strength.** When the road works, notices come every 25–40 s: the
camp, the elder, the bridge, the sky road, the plains and the herd.
Interactions come every 1–2 minutes (talk, quest, taming, fight). Set
pieces did arrive inside 15 minutes: the night wolf ambush at about
6 minutes, and the storm with Qyran.

**Weakness.** The two longest gaps (about 120 s and 100 s) both come
from the river channel snag (W10), not from design. With no levels or
loot, many interactions are toasts (see the table).

**Evidence.** W9 table below; shots 11 through 79.

### W10 · 3: built well

**Strength.** The spawn road is fenced and signposted, and the sky road
reads as a road up to the bowl (86, 71).

**Weakness.** The bridge approach is the worst snag. Walking from the
camp toward it on the obvious line drops you into the river channel.
Its 1.5 m rubble walls can't be climbed or jumped, and the bridge pier
blocks the way under the bridge. I got out only on the hoverboard,
twice (61, 63, 65, 66, 94). A yurt sits on the straight line from the
road to the elder (43), and I snagged on fences on the road.

**Evidence.** shots/43, 61, 63, 65, 66, 94.

### W11 · 7: happenings

**Strength.** The storm is a real happening: "STORM 2:26 · WIND 5 M/S"
counts down, then "CLEARING" (102, 108). An elite exists only inside
that window. There are night wolves, dusk balbals and ghost riders.
Taming has a fail branch (seen, and the stallion bolts).

**Weakness.** The storm's signal is only a HUD chip, with no thunderhead
on the horizon before it starts. Qyran's banner appears only once you
are near.

**Evidence.** shots/102, 104, 108.

### W12 · 7: its own pillars

**Strength.** The pillars are clear and its own: horses (taming,
kokpar), the berkut, Kazakh hospitality and humour, the steppe. The
heart and charm are in the writing and the camp (45, 89, 90, 122).

**Weakness.** The signature moment, breaking and riding the stallion,
was out of my reach in about 17 minutes. The hoverboard undercuts the
"steppe on horseback" pillar, because it is faster than a horse and
always there.

**Evidence.** shots/45, 74, 89, 90, 122, 71.

## Good and fun MMO

### M1 · 6: feels alive like an MMO

**Strength.** Kokpar riders gallop on their field (122). Horse herds
graze the plains (73). An eagle circles the camp, camp smoke rises,
the cook stands at her stove (88), and wolves hunt at night.

**Weakness.** I saw no other players and no chat lines, and the
camp NPCs stand still. I saw no NPC on a routine, and no event that
ran without me except the storm.

**Evidence.** shots/73, 88, 90, 122.

### M2 · 1: levels and con colours

**Strength.** Kills count toward feats ("Wolfbane", "The Big Bad"),
and the elder is clearly the giver.

**Weakness.** There are no levels at all: no XP, no level number,
no bands, no con-coloured nameplates and no "!" over givers. The
state and HUD show none, and `questContent.json` has no level field.
D32 and the Kitchen Sink make levels required.

**Evidence.** shots/53, 76, 87; `__wildshard.state().quest.level` is
`[]`.

### M3 · 4: a hub

**Strength.** The nomad camp is a hub: elder Baqyt Ata (the giver),
Gulnar Apa the cook, the child Ayan, and herders Dauren and Erlan, all
named and all talkative (87–91).

**Weakness.** There is no vendor, no contract board and no service:
the hub only talks. Only the elder advances anything.

**Evidence.** shots/87, 88, 89, 90, 91.

### M4 · 4: quests, chat and shops as systems

**Strength.** Accept and track work: talk starts the chapter, the chip
follows each step with a distance, and the map's header shows the
objective (46, 51).

**Weakness.** I never saw a turn-in. There is no shop to buy or sell.
Chat is an input box that I never saw carry a line. The Journal key
(J) did nothing visible (55), and pressing E near a giver reopens the
talk at the start.

**Evidence.** shots/46, 51, 55, 86.

### M5 · 2: loot and economy

**Strength.** Elites drop something (the violet orb after Qyran) and
grant skins and titles (111, 54).

**Weakness.** There is no currency, no sink, no vendor and no upgrade
to buy. The quiver is 24 arrows with "reserve 0", and R does not
refill it (108). Wolves drop nothing I could see.

**Evidence.** shots/53, 54, 108, 111.

### M6 · 3: core loop

**Strength.** Fight → feat → title or skin exists, and elites are
worth hunting in their weather.

**Weakness.** You never get stronger. There are no levels or gear
upgrades, and the Gear tab has four fixed items (53). A 15-minute
session's payoff is a toast and a title.

**Evidence.** shots/53, 54, 111.

### M7 · 5: combat is fun

**Strength.** The Qyran fight is good: a readable stoop telegraph, a
grounded window to punish, and big hit numbers (106, 109).

**Weakness.** The night wolf pack was three attackers at once, unseen in
the grass. My health went 100 → 64 → 52 before any wolf was on screen,
and I saw no off-screen warning (75). Kill toasts fire twice per kill
(77, 111). Sabre melee is click-and-face with no combo I could find.

**Evidence.** shots/75, 76, 77, 78, 106, 109, 111.

### M8 · 4: movement and mounts

**Strength.** The hoverboard is fast and fun across the steppe (71).
Walk and sprint are steady at about 4–5 m/s.

**Weakness.** I never got a mount (taming not finished), so riding is
unplayed. Crouch is hold-only. You can't jump a 1.5 m bank, so the river
channel is a trap on foot (65). Camera bob and footing can't be judged
in first person.

**Evidence.** shots/65, 66, 71, 96.

### M9 · 2: camera controls

**Strength.** Mouse look works, and the bow and sabre fill the first-
person view well.

**Weakness.** It is first person only. Controls list no camera
toggle (50), and I saw no third-person view on foot. D35 wants third
person with first person only for a drawn ranged weapon; here the bow
is first person all the time. I could not check right-click aim as a
toggle.

**Evidence.** shots/50, 86, 106.

### M10 · 7: audio (coverage; the sound itself is `?`)

**Strength.** The coverage is wide. Music: grass, king, night, sky,
snow and storm, each in calm and tension forms, plus stings for chunk,
death and pickup. Beds: camp, river, steppe larks, steppe wind, night,
high wind, cold wind, meltwater, rain and storm wind. SFX: bow
draw/twang/let-down, arrow impacts by surface, sabre, spear, javelin,
hooves on grass, gravel and wood, horse, sheep, dog, wolf, eagle,
leopard, marmot, king, thunder and stampede (98 recordings in the
dev log).

**Weakness.** I can't hear it, so its quality waits for Jake. The Sound
tab credits AI generators (MiniMax-Music3, MOSS-SoundEffect, Stable
Audio), so Jake should check it for genericness.

**Evidence.** dev.log audio list (`tmp/…/dev.log`); shots/50 settings.

### M11 · 8: world systems and return

**Strength.** There is a full day and night cycle (day 0.78 → 0.11 over
390 game seconds, so about 20 minutes a day). There is weather with a
storm timer (102, 108), and spawns by time and weather (night wolves,
dusk balbals, storm Qyran). Reasons to return: five condition-gated
elites, three chapters, 17 feats with titles, skins, and 17 places.

**Weakness.** With no levels or economy, the return reasons are all
collection; there is no reset or meta clock. My fresh browser kept the
Qyran kill (116), which suggests the record is tied to the name, not
the device. That is unclear.

**Evidence.** shots/102, 108, 116; src/src/data/feats.json.

### M12 · 5: verdict

**Strength.** The Qyran storm fight and the writing made me want to see
the Golden King.

**Weakness.** Traversal snags, no progression, no loot and the
missing mount would stop me before the boss. I would try another zone,
but not because of this loop.

**Evidence.** The whole play log above.

## Well animated, well detailed

### A1 · 5: main character model

**Strength.** The first-person arms are detailed and on style: an
embroidered cream sleeve with a fur cuff, a leather glove, a recurve
bow with a horn grip, a sabre with a brass guard and pommel (44, 76,
109).

**Weakness.** There is no body to see: no third person, no mirror, and
the Gear tab shows a wireframe outline (53). Gear never changes the
look in what I played.

**Evidence.** shots/44, 53, 76, 109.

### A2 · ?: main character motion

**Strength.** None observable.

**Weakness.** First person only, so starts, stops, turns, feet on
slopes, jumps and climbs can't be judged. Scored `?`, not a guessed
number.

**Evidence.** (none).

### A3 · 5: combat animations

**Strength.** The sabre swing sweeps across the view (76). Hits land
with a number arc and "KILL" (78, 111), and Qyran shows a GROUNDED
state you can see.

**Weakness.** I saw no hit-stop or flinch on wolves, which were hidden
in the grass. Bow draw and release are hard to read at speed. Wolf
deaths were not visible on screen.

**Evidence.** shots/76, 78, 109, 111.

### A4 · 6: enemy models

**Strength.** The wolf is a shaggy painterly model, and Qyran's huge
wings fill the frame when grounded (111). The models board shows a
wolf, a horse and a sheepdog on style (`src/src/explore/models-….webp`).

**Weakness.** In play the wolves were small, dark lumps in the grass
(78). I did not see the leopard, balbals, ghost riders or the king.

**Evidence.** shots/78, 111;
src/src/explore/models-nalati-grasslands.webp.

### A5 · 5: enemy animations

**Strength.** Qyran stoops on a telegraph and grounds, a readable
pattern (106, 109).

**Weakness.** Wolf idles, lunges and deaths were not readable in my
captures. That is thin evidence for anything else.

**Evidence.** shots/106, 109, 78.

### A6 · 7: NPC models

**Strength.** Every camp NPC is distinct and in costume: Baqyt Ata's
white kalpak, beard and staff; Gulnar Apa's headscarf and apron;
herders in chapans (44, 87, 88, 90).

**Weakness.** Faces are simple, and at night they go muddy. The child
was hidden behind the pole in the talk view.

**Evidence.** shots/44, 87, 88, 90.

### A7 · 4: NPC animations

**Strength.** The NPCs hold poses with props (staff, bread), and the
camp child is moved by code (a console line reports it).

**Weakness.** NPCs do not turn to face you when you talk. Ayan's talk
framed a pole, not Ayan (90). I saw no routines or reactions.

**Evidence.** shots/45, 90.

### A8 · 6: mounts and creatures

**Strength.** Kokpar riders gallop in stride on their horses, and the
herds graze (122, 73). The horse model is good on the board.

**Weakness.** I never rode, so mount motion is unplayed. Creatures in
the open are small and far.

**Evidence.** shots/73, 122;
src/src/explore/models-nalati-grasslands.webp.

## UI and HUD well designed

### U1 · 4: title screen

**Strength.** The world title (a diorama of every zone) is striking
(30), and the Nalati card wears its gorgeous golden-hour hero (32,
83).

**Weakness.** The Nalati card is titled **"MOSSGATE HOLLOW · BY
WILDSHARD"** while it says "LOADS NALATI GRASSLANDS", in both
portrait and desktop (32, 83). Nothing on the title is Nalati's own
tone. Under `wildshard dev` the title is a black screen (01, 08).

**Evidence.** shots/30, 32, 33, 83, 08.

### U2 · 4: loading screen

**Strength.** It is detailed: named stages, a timer, time left and
per-step rows (35, 85). On the dev page it sits over a blurred camp
backdrop (10).

**Weakness.** On staging desktop the backdrop is plain dark (85), and
the detail is technical ("Application modules", "quick steps"), not
worth looking at. Twice a re-entry stuck at 0 % with a frozen 00:00.0
timer and needed a fresh browser (113, 114).

**Evidence.** shots/10, 35, 85, 113, 114.

### U3 · 5: HUD

**Strength.** HP ("VITALS") shows only after you are hurt (75, 107).
The quest is one chip under the minimap, discovery uses one toast
slot, and the elite banner appears only for the elite (104).

**Weakness.** Kill toasts double and stack (77, 111). The storm chip
covers the ammo panel (102, 104). The target nameplate overlaps the
"VISIBLE" tag (77). A stale "E TALK TO ERLAN" prompt lingered far from
Erlan. The large ammo panel is permanent.

**Evidence.** shots/75, 77, 102, 104, 107, 111.

### U4 · ?: HUD on the phone

**Notes (layout in emulation, not touch).** Pilot anchor: `?` for
every lane. Landscape 874×402: the talk box spans about 60 % of the
width through the middle and covers the quest chip (48, 103). The
storm chip sits on top of the ammo panel (102, 104). The chat field
and mic take the lower left. Viewport-only emulation showed no touch
controls (11). The shard's own portrait frames show the touch HUD:
DRAW, three weapon slots, DODGE, JUMP, HOVER, a permanent VITALS bar,
and MOVE and LOOK pads under a band at the bottom
(`src/src/explore/compare/nalati-camp-live.jpg`). That is about 7 thumb
targets.

**Evidence.** shots/11, 48, 102, 103, 104;
src/src/explore/compare/nalati-camp-live.jpg.

### U5 · 5: HUD on desktop

**Strength.** It is clean and readable: minimap, chip, a 3-slot hotbar
with keys, an ammo panel, chat, and an elite banner (86, 106).

**Weakness.** It is not a full MMO HUD. There is no unit frame,
target frame (except elites), buff row, XP bar or party, and the
hotbar is three slots.

**Evidence.** shots/86, 87, 106.

### U6 · 6: minimap

**Strength.** A painted terrain minimap with north, the player arrow,
POI and creature dots, a skull at the boss and the quest bearing (73,
75, 124).

**Weakness.** It is small, and the terrain paint is busy. The distance
lives in the chip, not on the map. There is no legend.

**Evidence.** shots/73, 75, 124.

### U7 · 6: world map and zone map

**Strength.** The map shows Nalati and its grid neighbours (Mossgate)
with fog, "?" pins, quest markers, an objective header and zoom
steps, so you can plan a route (51, 52).

**Weakness.** The legend is two items (POI, YOU). The "?" pins carry no
type. The neighbour cells are flat colour.

**Evidence.** shots/51, 52.

### U8 · 3: character and inventory screens

**Strength.** The Gear tab lays weapons out as cards around a body, and
"TAP A WEAPON TO HOLD IT" works (53).

**Weakness.** There are no stats, no item details and no upgrades. The
body is a wireframe outline, and the spear and sabre share one icon.
Finds' Places grid is rows of giant pin icons (54), which reads as
placeholder.

**Evidence.** shots/53, 54.

### U9 · 5: quest HUD and quest log

**Strength.** The next step is always in the chip with a distance and
step count ("TULPAR 1/3 · HORSE PLAINS 188 M", 46). The map header
repeats the objective (51).

**Weakness.** I found no readable quest log: J did nothing visible (55),
and chapter steps beyond the current one aren't listed anywhere I
found.

**Evidence.** shots/46, 51, 55.

### U10 · 2: chat and shop UI

**Strength.** Voice chat has a mic button with its key, and a hint
tells you once.

**Weakness.** Chat is a permanent "Say something" text field, not an
icon with a badge (86). There is no shop UI at all.

**Evidence.** shots/86, 50.

### U11 · 3: hints once; no dev chrome

**Strength.** The voice hint can be dismissed, and the crouch hint
appears in tall grass.

**Weakness.** "V0.1.111 · RELOAD" stays top right in play (30, 85).
The load screen shows engine internals. The Check connection
button opens a "THE CHECK DIDN'T OPEN" error (21). A stale talk prompt
lingers.

**Evidence.** shots/21, 30, 85, 106.

## Polished and detailed, no slop

### P1 · 4: no placeholder

**Strength.** The camp and characters are all authored assets, with no
grid floors or grey blocks near the road.

**Weakness.** Flat bright green and teal blocks show on the horizon (41,
75, 87). Floating grey and pink bow-tie sprites hang over the bridge
and a hill (61, 92). The Finds pins and the Gear wireframe read as
stand-ins (53, 54).

**Evidence.** shots/41, 53, 54, 61, 75, 87, 92.

### P2 · 4: no slop

**Strength.** The camp is one consistent style.

**Weakness.** There is style drift: a glowing sci-fi hoverboard and a
cyan HUD on a painterly Kazakh steppe (71). The shard's own frame has a
ringed gas giant in the sky (`compare/nalati-gully-live.jpg`). In play
the sky is a flat lilac. Talks don't face the speaker (90).

**Evidence.** shots/71, 90, 116;
src/src/explore/compare/nalati-gully-live.jpg.

### P3 · 4: every seen m² polished

**Strength.** The camp holds up from every side I walked.

**Weakness.** The river channel's walls and water are flat and dead
(66). The bridge pier has no inside, and the camera goes in it (63).
Crest rim lines and the visible zone edge show from the valley road
(120).

**Evidence.** shots/63, 66, 120.

### P4 · 4: physics

**Strength.** Collisions hold: no falls through the world, and fences
and yurts block as solids.

**Weakness.** A 1.5 m rubble bank is an unclimbable wall that traps the
player (65). The camera clips into the bridge pier (63). I got stuck
on fences and a yurt edge on the obvious lines.

**Evidence.** shots/61, 63, 65.

### P5 · 3: stability

**Strength.** No page errors were logged on staging while in the zone.
After each restart the zone loaded in about 15 s, and state survived on
the server.

**Weakness.** `wildshard dev` is unplayable (cell 4 vs a one-cell page),
and its title and explore are black (08). The connection check fails
to open (21). Re-entry stuck twice at 0 % (113, 114). The browser died
four times during play (cause unproven on a shared machine, noted, not
blamed).

**Evidence.** shots/08, 21, 113, 114; header notes.

### P6 · ?: frame rate

**Strength.** The dev page's worker reported 59.9 fps, 60 ticks a second
and a main-thread p95 of 0.1 ms on desktop headless.

**Weakness.** That is not a phone. Staging JS heap ran 350–740 MB, and
the shard's own budget notes a 1.2 GB envelope. `?` until Jake plays it
on the device.

**Evidence.** `__workerClient()` on the dev page; ST() heap readings.

### P7 · ?: sanity check of done

**Strength.** None of the three parts was seen.

**Weakness.** I did not reach a boss: the Golden King is behind
chapter 2, and four browser deaths reset my progress. I never died,
and saw no zone-complete moment. The shard has a chapter-complete card
in data (`chapterStory.json` "Chapter {chapter} · complete") and a
`test/ci/taming-journey.test.mjs`, but I did not run them. Per the
pilot anchor, the row is `?`.

**Evidence.** src/src/data/chapterStory.json.

## Category scores

| Category                        | Score | `?` |
|---------------------------------|------:|----:|
| G: Graphics                     |  5.67 |   0 |
| W: Zone, content, world         |  5.92 |   0 |
| M: Good and fun MMO             |  4.25 |   0 |
| A: Animated and detailed        |  5.43 |   1 |
| U: UI and HUD                   |  4.30 |   1 |
| P: Polished, no slop            |  3.80 |   2 |
| **Overall**                     |  4.90 |   4 |

## W9 timings

Game clock, run 1 (night start, t = 22 s at the first frame), plus the
storm session (run 3).

| t (s)   | Kind         | What                                         |
|--------:|--------------|----------------------------------------------|
|      22 | notice       | Spawn road, signpost, chip to Baqyt Ata      |
|      60 | notice       | Nomad camp: yurts, smoke, eagle              |
|      94 | interaction  | Talk to Baqyt Ata (4 lines)                  |
|     116 | interaction  | Quest Tulpar starts, chip to horse plains    |
|     235 | notice       | Bridge discovered (gap: walked into river)   |
|     327 | interaction  | Hoverboard out of the channel                |
|     337 | notice       | Sky road discovered                          |
|     341 | notice       | Horse plains, the herd, ghost wisps          |
|     360 | interaction  | Taming begins: TRUST arc, ear, stealth       |
|     370 | set piece    | Night wolf pack ambush, 3 kills by 412       |
| r3 24   | set piece    | Storm with a 2:26 countdown                  |
| r3 100  | notice       | Qyran the Storm-Wing appears                 |
| r3 268  | set piece    | Qyran killed (about 2.5 min fight)           |

Notice gaps: 38, 34, about 175 (incl. talk), 102, 4 s. The two long gaps
are the river channel. Interactions came about every 1–2 minutes. The
first set piece came at about 6 minutes.

## Top five strengths

1. **Qyran the Storm-Wing:** a storm-only elite with a banner, title,
   STOOP telegraph and a grounded punish window. It is a real set
   piece.
2. **Writing and charm:** Baqyt Ata, Gulnar Apa, Ayan and Dauren are
   funny and Kazakh-specific, and the chapter arc has a reason.
3. **World systems:** day and night, a storm with a countdown, and
   elites and spawns tied to storm, dusk and night give real
   happenings and reasons to return.
4. **The nomad camp:** dense, authored set dressing and costumed,
   distinct NPCs.
5. **Biomes and places:** green valley, golden bowl and snow ring read
   at a glance; 17 places with discovery and a fogged map.

## Top ten gaps (ranked by W and M lift)

1. **No progression (M2, M5, M6):** no levels, XP, currency, vendor or
   upgrades. Adding levels and bands, a coin with a sink and gear
   upgrades would lift M the most.
2. **River channel trap at the bridge (W10, W1, P4):** the obvious path
   drops you into a channel you can't leave on foot. Add ramps or a
   lower bank and a clear bridge approach.
3. **Camera (M9):** first person only. D35 wants third person, with
   first person for a drawn bow.
4. **Hub has no services (M3, M4):** add a vendor and a contract board
   at the camp, and turn the one-line NPCs into side quests.
5. **Taming too hard to land (W7, W12, M8):** the stallion bolts at
   alert 100 even crouched. The signature ride is out of reach in a
   first session.
6. **Night fights unfair (M7, W4):** three wolves at once, invisible in
   grass, with no off-screen warning. Cap attackers and show
   warnings.
7. **Sky and light (G1, G3):** the painted panorama sky never showed in
   play; the sky is flat lilac by day and night.
8. **Arrows run out (W5, M5):** 24 arrows, no reserve, no refill
   during an elite fight.
9. **UI holes (U8, U9, U10):** no stats in Gear, no quest log on J, chat
   is a permanent field, and the zone card says "MOSSGATE HOLLOW".
10. **Hoverboard and HUD style drift (P2, W12):** a sci-fi board beats
   the horse at its own pillar.

## Fix-first

No P row scored 0–2. Broken mechanics:

- `wildshard dev` at this SHA: the player can't move (server cell 4,
  one-cell dev page, `inCell` false). Title and `?explore=world` are
  black.
- The river channel by the bridge is a soft lock on foot.
- The Nalati zone-select card is titled "MOSSGATE HOLLOW · BY
  WILDSHARD".
- Re-entry after "Exit to main" stuck at LOAD 0 % (twice).
- The Check connection button: "THE CHECK DIDN'T OPEN".
- The bow quiver has no resupply (reserve 0, R does nothing).
- Kill toasts fire twice per kill. A stale "E TALK TO ERLAN" prompt
  lingers.
- J (Journal) opens nothing.

## Verdict

Nalati has the best heart of a zone in its data and writing: a Kazakh
steppe with horse-taming, kokpar, a berkut elite that lives in storms,
and NPCs who are actually funny. The Qyran fight and the storm timer
show what it can be. It is not yet a fun MMO zone at the bar. It has no
levels, loot, currency or vendor, so the loop never makes you stronger.
The camera is first person only, against D35. The first walk from the
camp drops you into a river channel you can't leave on foot. The
signature ride stayed out of my reach in about 17 minutes. In play the
look falls short of its hero: a flat lilac sky, a dim night, and a
sci-fi hoverboard. The `wildshard dev` path at this SHA cannot be walked
at all.

```json
{"zone": "Nalati", "side": "wildshard", "sha": "c5e16581fd1f2dec25d885129119150cebfe2b48",
 "author": "opus",
 "scores": {"G1": 6, "G2": 6, "G3": 4, "G4": 5, "G5": 7, "G6": 6,
 "W1": 6, "W2": 7, "W3": 6, "W4": 6, "W5": 7, "W6": 5, "W7": 6, "W8": 5,
 "W9": 6, "W10": 3, "W11": 7, "W12": 7,
 "M1": 6, "M2": 1, "M3": 4, "M4": 4, "M5": 2, "M6": 3, "M7": 5, "M8": 4,
 "M9": 2, "M10": 7, "M11": 8, "M12": 5,
 "A1": 5, "A2": null, "A3": 5, "A4": 6, "A5": 5, "A6": 7, "A7": 4, "A8": 6,
 "U1": 4, "U2": 4, "U3": 5, "U4": null, "U5": 5, "U6": 6, "U7": 6, "U8": 3,
 "U9": 5, "U10": 2, "U11": 3,
 "P1": 4, "P2": 4, "P3": 4, "P4": 4, "P5": 3, "P6": null, "P7": null}}
```
