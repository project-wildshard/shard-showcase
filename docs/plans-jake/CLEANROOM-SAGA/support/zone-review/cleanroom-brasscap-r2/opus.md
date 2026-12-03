# Brasscap Mesa, clean room, round 2: opus review

> Written by: Claude (opus reviewer, blind)

- **Zone:** Brasscap Mesa
- **Side:** clean room
- **Repo:** `/Users/raynos/projects/game-demos/brasscap-clean-room`
- **SHA reviewed:** `55cc2189f87db6da5b45f922bcb9060b8368cd9a`
  (`origin/main` after `git fetch`; the local checkout sat on
  `390b2ef`, `behind 336`, clean, so the SHA was archived, not the
  working tree)
- **Author:** opus
- **Date:** 2026-12-03
- **Blind:** `docs/REVIEW-R1.md`, `docs/BORROW-R1.md` and every other
  review of this zone were not opened.

## Launch

| Step                                              | Worked |
|---------------------------------------------------|--------|
| `git archive 55cc218 \| tar -x` into scratch      | yes    |
| `npm ci` in the scratch copy (lockfile changed)   | yes    |
| `npx tsx tools/bake/bake.ts --if-stale` (predev)  | yes    |
| `npx vite --port 5350 --strictPort`               | yes    |
| agent-browser session `zr-brasscap-r2-cleanroom-opus` | yes |

Scratch is `tmp/zone-review/brasscap-r2-cleanroom-opus/` in this repo.
Below, `cap/` means its `cap/` folder (my captures) and `room:` means
the room's own tree at the reviewed SHA (its re-shot `docs/media/`
counts as evidence). Server and browser were stopped at the end.

How it was played. A fresh save through the real front door
(`?title&touch`, New Game, the confirm-overwrite tap, the ride-in), in
phone portrait 402×874 at DPR 2, for the first 15 minutes by the game
clock (W9). The drifter was steered through the game's own synthetic
input (`__bc.input.inject`: stick, look, taps), one step at a time,
with the game paused between my tool calls; quest talk, shop, journal,
map and bags went through the real DOM. After that, the room's own
flags (`lvl`, `gear`, `at`, `unlock`, `horse`, `queen`, `train`) and
its `tools/bots/boss.js` and `queen.js` bots for one fight per band,
elites, the Deacon (not beaten) and the Silver Queen (beaten), across
landscape 874×402 and desktop 1440×900. A machine load of 15 to 19
was on the box throughout.

## Scores

| Id  | Score | Criterion (short)                                 |
|-----|------:|---------------------------------------------------|
| G1  |     7 | Look and feel, own style, wow                     |
| G2  |     6 | Detail: dressing, materials, textures             |
| G3  |     7 | Light and image                                   |
| G4  |     5 | Composition from road and edges                   |
| G5  |     8 | Biomes distinct                                   |
| G6  |     6 | Effects                                           |
| W1  |     7 | First five minutes                                |
| W2  |     8 | Zone depth                                        |
| W3  |     7 | Zone quests                                       |
| W4  |     8 | Zone enemies                                      |
| W5  |     7 | Special bosses                                    |
| W6  |     7 | Combat activities                                 |
| W7  |     7 | Non-combat activities                             |
| W8  |     7 | Exploring pays                                    |
| W9  |     7 | Density and flow (timed)                          |
| W10 |     6 | Built well, clean traversal                       |
| W11 |     8 | Happenings                                        |
| W12 |     8 | Pillars, signature moment, charm                  |
| M1  |     6 | Feels alive                                       |
| M2  |     7 | Levels, bands, con colours, givers                |
| M3  |     8 | A hub                                             |
| M4  |     8 | Quests, chat, shops as systems                    |
| M5  |     6 | Loot and economy                                  |
| M6  |     7 | Core loop                                         |
| M7  |     6 | Combat is fun and fair                            |
| M8  |     7 | Movement and mounts                               |
| M9  |     7 | Camera controls (D35)                             |
| M10 |     7 | Audio (coverage only)                             |
| M11 |     6 | World systems and return                          |
| M12 |     7 | Verdict                                           |
| A1  |     6 | Main character model                              |
| A2  |     6 | Main character motion                             |
| A3  |     6 | Combat animations                                 |
| A4  |     7 | Enemy models                                      |
| A5  |     6 | Enemy animations                                  |
| A6  |     7 | NPC models                                        |
| A7  |     6 | NPC animations                                    |
| A8  |     6 | Mounts and creatures                              |
| U1  |     7 | Title screen                                      |
| U2  |     6 | Loading screen                                    |
| U3  |     5 | HUD minimal                                       |
| U4  |     ? | HUD on the phone                                  |
| U5  |     6 | HUD on desktop                                    |
| U6  |     7 | Minimap                                           |
| U7  |     7 | Zone map                                          |
| U8  |     7 | Character and inventory                           |
| U9  |     7 | Quest HUD and log                                 |
| U10 |     7 | Chat and shop UI                                  |
| U11 |     7 | Hints once, no dev chrome                         |
| P1  |     6 | No placeholder                                    |
| P2  |     5 | No slop                                           |
| P3  |     5 | Every seen m², 360° orbit                         |
| P4  |     5 | Physics                                           |
| P5  |     7 | Stability                                         |
| P6  |     ? | Frame rate at phone size                          |
| P7  |     6 | Sanity check of done                              |

## Category and overall scores

| Category                              | Score | `?` |
|---------------------------------------|------:|----:|
| G Graphics                            |  6.50 |   0 |
| W Good zone, content, world           |  7.25 |   0 |
| M Good and fun MMO                    |  6.83 |   0 |
| A Well animated, well detailed        |  6.25 |   0 |
| U UI and HUD                          |  6.60 |   1 |
| P Polished, no slop                   |  5.67 |   1 |
| **Overall**                           |  **6.52** | **2** |

## The criteria

### G: Graphics

**G1 Look and feel: 7.** Strength: the art direction is set and held:
a faceted, warm Leone sunset with purple shadow, banded red rock and
gold sky, and the title is a live drift down Main Street that does
give a first-frame lift. The canyon walls under the Queen fight, with
their white strata, are the best rock in the game. Weakness: the
mesa faces close up wear a cellular "flagstone" pattern that reads as
a tiled stencil, not layered rock, and the far mesas are pale stacked
boxes. That pattern is in most daylight frames, so the wow fades a
little after the title. Evidence: `cap/p-02-title.png`,
`cap/p-73-dead.png`, `cap/p-52-fp.png`, `cap/p-82-queen-end-strip.jpg`,
`room:docs/media/golden/` (`cap/m-golden-d.jpg`).

**G2 Detail of the zone: 6.** Strength: built places are dense and
right for the style: the Hollow's lantern strings and tiered shacks,
Underhalt's forges and tin camp, Main Street's porches, signs, barrels
and wagons, the Pruitt homestead's well, coop and fence. Weakness:
the open mesa top thins out fast (one kind of cactus and grass
scattered evenly, an empty plain behind town), and many built faces
are one flat colour. The canyon water is a flat teal with drawn white
swirls. Evidence: `room:docs/media/golden/hollow-d.jpg`,
`room:docs/media/golden/town-from-above-d.jpg`, `cap/p-47-pruitt.png`,
`cap/d-10-sorrow-grid.jpg`, `cap/d-20-underhalt-grid.jpg`.

**G3 Light and image: 7.** Strength: long raking sun, long shadows
across the street, warm grade, emissive windows and lanterns, and a
dark cave light model that makes the Hollow and the Mother Lode glow;
it reads as one late-afternoon image everywhere. Weakness: the phone
tier has no ambient occlusion, so the drifter floats a little on the
ground in portrait, and caves go near black where bats fly (hard to
read targets). Evidence: `cap/p-10-walk.png`, `cap/p-12-talk.png`,
`cap/p-91-sawbones.png`, `room:docs/media/golden/mother-lode-d.jpg`.

**G4 Composition: 5.** Strength: the fixed golden lenses and the talk
close-ups (Larkin with the street behind her) are framed with care,
and the Longrope with its pennants over the drop is a real picture.
Weakness: in play the third-person lens often sits inside things: a
tent wall fills the screen, the camera tucks under the bank's porch
roof, Perdition's shack walls fill a fight, and the Fitch close-up
framed an empty street and a post with no Fitch in it. Distant
backdrops are flat box mesas on a ruled haze. Evidence:
`cap/p-22-tostage.png`, `cap/p-77.png`, `cap/d-04-wyrm-grid.jpg`,
`cap/p-37-fitch-talk.png`, `cap/p-71-east-strip.jpg`.

**G5 Biomes distinct: 8.** Strength: each world reads at a glance:
the sunlit mesa town, the red canyon with its teal river and trestles,
the Hollow's warm lantern cavern, the Mother Lode's blue crystal
cavern, the adobe mission ruin, and the dust storm's orange haze.
Shape, colour and light all change. Weakness: the mesa-top regions
(Stage Road, Telegraph Hill, Needles, Lazy K) blur into one orange
plain with the same scatter. Evidence: `cap/m-golden-d.jpg`,
`cap/p-90-hollow-strip.jpg`, `cap/d-20-underhalt-grid.jpg`.

**G6 Effects: 6.** Strength: muzzle flashes, a dust burst when a wyrm
erupts, forge fire, a red vignette and "GET CLEAR" for a telegraphed
blow, damage numbers, the dust storm's haze and a light pillar over a
wanted man. Weakness: hits on flesh and tin are small sparks with
little weight, the water is a static drawn pattern, and the storm
is one muddy value (the room's own critic says so too). Evidence:
`cap/d-04-wyrm-grid.jpg`, `cap/p-90-hollow-strip.jpg`,
`cap/p-61-pistolero.png`, `room:docs/media/clips/dust-storm.mp4`.

### W: Good zone, good content, good world

**W1 First five minutes: 7.** Strength: New Game rides you onto Main
Street, the quest is accepted and a waypoint is up within seconds, a
cinematic close-up of Sheriff Larkin gives the job, and the first fight,
a collectible and a timed happening all land by 2:40. The way is never
unclear. Weakness: the arrival is a plain auto-walk with cards over it,
not a moment, and the first job (coyotes) is generic. Evidence:
`cap/p-07-ridein-strip.jpg`, `cap/p-12-talk.png`,
`cap/p-20-coyote2.png`,
`tmp/zone-review/brasscap-r2-cleanroom-opus/w9-log.txt`.

**W2 Zone depth: 8.** Strength: three stacked worlds (mesa tops,
canyon, mines) with about 30 named places, 246 open-world spawns in
camps across five bands, three dungeons and an endgame wyrm, all
inside the cube. None of what I walked was filler. Weakness: the
mesa-top distances between places are wide, flat and sparse, which
makes some walks feel thinner than the place count says. Evidence:
`cap/m-golden-d.jpg`, `cap/d-41-panels-grid.jpg` (records: 12 of 56
places), spawn dump in my log (camps by band).

**W3 Zone quests: 7.** Strength: the main quest is thirteen chapters,
each multi-step with written dialogue, an offer card with objectives
and rewards, and a choice of reward (sabre or lever-action); side
jobs and "pastimes" show in the journal with their giver. I played
mq01 to mq03. Weakness: the early steps are kill counts and
go-there; two counters (the quest's 0/6 and a board contract's 1/8)
count the same coyotes and confuse. Evidence: `cap/p-38-offer.png`,
`cap/p-34-questcomplete.png`, `cap/p-68-journal-avail.png`,
`cap/p-18-fight-grid.jpg`.

**W4 Zone enemies: 8.** Strength: several types per band (coyotes,
rattlers, rustlers; Tin Hand cutthroats, gunhands, riders, bruisers;
dust wyrms, cougars, scorpions; claim jumpers, lode crawlers, tunnel
wyrms, bats; tinplate guards and marksmen), a rare for every common
(I met a Rustler Pistolero, Red Wyrm, Rustler Foreman, Ghost Bat) and
named elites as soft gates. Weakness: elites carry more health more
than new moves, and some band edges overlap (a level-14 Lariat Lou in
a 10-12 fight). Evidence: `cap/p-58-gun-grid.jpg`,
`cap/d-04-wyrm-grid.jpg`, `cap/p-90-hollow-strip.jpg`,
`cap/d-20-underhalt-grid.jpg`.

**W5 Special bosses: 7.** Strength: the Silver Queen is a real set
piece: a giant serpent hunting the looping train, fought from the
roofs through tunnels and over the river, with Sato calling the
dives and a brake phase. The roster adds the Deacon in his bell
tower, Boiler Bess, Ma Hobb, Tinplate Crowe and Old Thunder. Weakness:
the Deacon (first boss) stood in the tower above the nave and took
little from a shoot-and-roll bot in 100 s, the same wall the room's
own notes record; the Queen is a stack of pale boxes up close.
Evidence: `cap/p-80-queen-grid.jpg`, `cap/p-82-queen-end-strip.jpg`,
`cap/l-03-deacon-9.png`, `room:docs/media/combat/boss-*-p.jpg`.

**W6 Combat activities: 7.** Strength: timed happenings (Stranded Stage,
Wanted Man), daily board contracts ("TODAY: 6 Tin Hand in the Needles,
$34"), waves in the Tin Hand Raid, quick-draw duels, hunts and three
dungeons, each a different shape. I played the two happenings and two
contracts. Weakness: the duel, raid and dungeons I saw only in media or
by teleport, and the bounty board had nothing new until the contracts
scrolled in. Evidence: `cap/p-26-stage-strip.jpg`,
`cap/p-58-gun-grid.jpg`, `cap/p-69-board.png`,
`room:docs/media/clips/duel.jpg`, `room:docs/media/clips/raid.jpg`.

**W7 Non-combat activities: 7.** Strength: a long list, each with a
personal best: Pruitt's fence (played, 21.6 s, "First run on the
books"), Fitch's gallery, rim run, horse race, handcar, powder range,
the cage drop, ziplines, ore carts and driving the train. Weakness:
I played the bottles and a gallop only; the rest is media frames, so
this stays under its paper value. Evidence: `cap/p-55-shoot.png`,
`cap/d-32-horse-grid.jpg`, `cap/m-features-p.jpg`.

**W8 Exploring pays: 7.** Strength: twenty brass survey caps (two
found by accident in 9 minutes, each with a toast), 28 chests,
discoveries that add hitching posts, vistas and a records page that
tracks finds. Weakness: the finds I hit were not hinted in the world
(I walked over them), and the plain gives little reason to leave the
road. Evidence: `w9-log.txt` (97.9 s, 531.6 s),
`cap/d-42-records.png`.

**W9 Density and flow: 7.** Strength: timed by the game clock, a
notice landed about every 30 s, an interaction every 1 to 2 minutes,
and two happenings, an activity and the Longrope arrived in 12
minutes; it ebbed (walks, talk) and flowed (fights, timers). Weakness:
two gaps of about 50 to 70 s were plain walking on open plain, and
the HUD noise (pelts, counters) is far denser than the notices.
Evidence: the W9 table below, `w9-log.txt`.

**W10 Built well: 6.** Strength: roads, telegraph lines and pennants
lead to places, and the waypoint plus tracker always point true.
Weakness: straight lines snag on porches, tent walls and fences (a
gallop stopped dead at a fence by the Longrope), dust wyrms surface
from under Perdition's shacks, and the room's own note says a roll
off the mission forecourt drops 34 m. Some of the snags are my
straight-line steering, not the level. Evidence: `cap/p-22-tostage.png`,
`cap/p-77.png`, `cap/d-32-horse-grid.jpg`, `cap/d-04-wyrm-grid.jpg`.

**W11 Happenings: 8.** Strength: all three parts seen in play: a
timer (Stranded Stage 1:51, Wanted Man 2:25), a fail branch
("Clear. See to the driver." then "Stranded Stage: out of time"), and
a signal from afar (a light pillar over the Pistolero). The media
adds a raid, a stampede, a silver strike, mail sacks and wyrm sign.
Weakness: the happening card sits in the middle of the screen over
the fight. Evidence: `cap/p-20-coyote2.png`, `cap/p-26-stage-strip.jpg`,
`cap/p-61-pistolero.png`, `w9-log.txt` (155.8, 275.8, 628.1 s).

**W12 Pillars and signature: 8.** Strength: the brief's pillars are
all real and played: the train that never stops, the Queen fight on
its roofs, mines inside the mesa, horses, quick-draw duels and a
sunset that never ends. The voice ("Gone to Boot Hill: the mesa keeps
what it takes") is consistent and charming. Weakness: the train and
the duel are reached late; a first-hour player sees the train only
from a distance. Evidence: `cap/p-80-queen-grid.jpg`,
`cap/d-04-wyrm-grid.jpg`, `room:docs/media/clips/train-ride.jpg`.

### M: Good and fun MMO

**M1 Feels alive: 6.** Strength: townsfolk go in and out of doors,
named drifters ride the roads, the sheriff moves about, and the Talk
log fills with overheard lines ("Mags is pouring early"); creatures
bark ("yip yip", "*BONG*"). Weakness: no other adventurers fight
beside you, and the plain between places is empty of life.
Evidence: `cap/p-15-menus-strip.jpg` (Talk), `cap/p-26-stage-strip.jpg`,
`cap/p-02-title.png`.

**M2 Levels and bands: 7.** Strength: levels came from kills and
hand-ins, 1 to 4 in 11 minutes; plates show each foe's level; the
minimap and map show yellow "!" givers and "?" turn-ins; the journal
lists side jobs with their level. Weakness: I did not see a grey "!"
for a too-high job or clear con colours on plates in my captures.
Evidence: `w9-log.txt` (265.5, 606, 659 s), `cap/p-73-dead.png`,
`cap/p-68-journal-avail.png`.

**M3 A hub: 8.** Strength: Brasscap has a sheriff, a gunsmith, a
mercantile, a doctor, a saloon, a stable, a hitching post with fast
travel and a wanted board, all named on the map. Weakness: the board
reads "Nothing new" before the day's contracts scroll in, which looks
empty at first. Evidence: `cap/p-74-travel.png`, `cap/p-69-board.png`,
`cap/p-40-shop-strip.jpg`.

**M4 Systems: 8.** Strength: I accepted, tracked, turned in (with a
reward card and a reward choice), talked, bought a knife (auto
equipped) and sold a pelt; all worked first time. Weakness: the
selling quantity stepper did not take my taps, and bought items stay
equipped with no prompt. Evidence: `cap/p-38-offer.png`,
`cap/p-34-questcomplete.png`, `cap/p-40-shop-strip.jpg`,
`cap/p-44-bought.png`.

**M5 Loot and economy: 6.** Strength: drops are themed (coyote pelts,
rattler skin, a Marked Deck, wanted poster scraps), a quest pays silver,
and the gunsmith's level-gated stock gives clear upgrades to buy.
Weakness: loot is mostly sell fodder, and the room's own notes say
late-game silver has little to buy. Evidence: `cap/p-40-shop-strip.jpg`,
`cap/d-45-panels2-grid.jpg` (bags), `room:NEXT.md`.

**M6 Core loop: 7.** Strength: fight, level, buy a gun, go harder
worked in one session: level 4 and three chapters by minute 11, and
the session ended on a hand-in with a weapon choice. Weakness: the
first upgrades are cheap and fast, so the "stronger" step is felt
more in numbers than in play. Evidence: `w9-log.txt`,
`cap/p-66-mq03.png`.

**M7 Combat is fun and fair: 6.** Strength: telegraphs (a ring, "GET
CLEAR" with a red vignette), off-screen threat arrows, a dodge roll with
i-frames, an attack-slot system, and a coach line when you stand in
fire. Weakness: the lens often puts the foe behind the hero or a wall in
the way, three to four foes hit at once at the Stranded Stage, and
burrowed wyrms killed a geared level-8 drifter in 12 s from under a
building. Evidence: `cap/p-26-stage-strip.jpg`,
`cap/d-04-wyrm-grid.jpg`, `cap/p-90-hollow-strip.jpg`.

**M8 Movement and mounts: 7.** Strength: run 5.4, sprint 7.9 and a
6 m roll feel quick; the horse comes when called and gallops at 13 m/s;
the zone adds a train, handcar, carts, cage lifts and ziplines. A new
save has no horse, though. Weakness: walls and fences stop you dead
rather than sliding you along, and a gallop stalls on a fence line.
Evidence: `cap/d-32-horse-grid.jpg`, `cap/m-features-p.jpg`.

**M9 Camera controls: 7.** Strength: D35 is met: guns drawn go first
person, melee and holster go back to third, and on desktop the right
click is a toggle (`combat.ts` aim, "a click or a tap toggles it").
Weakness: the first-person revolvers splay off the aim mark and the
touch buttons sit on the guns; the switch is a cut, not a smooth move.
Evidence: `cap/p-52-fp.png`, `cap/p-58-gun-grid.jpg`,
`cap/d-10-sorrow-grid.jpg`.

**M10 Audio: 7 (coverage only).** Strength: a composed generative
score with states for explore, town, combat, boss, duel, mine and
victory; about 100 one-shots (each gun, reload, impact type, foot
surface, creature, train, UI); five ambience beds and 13 loops. The
sound itself was not heard. Weakness: nobody has heard a whole session
(the room's own note), and synthesized instruments may sound thin.
Evidence: `room:src/audio/types.ts`, `room:src/audio/music.ts`,
`room:src/audio/ambience.ts`.

**M11 World systems and return: 6.** Strength: reasons to return:
daily board contracts, personal bests on eleven contests, twenty caps
and 28 chests, trophies, and Old Thunder as a level-20 boss after the
credits. Weakness: there is no day and night (by design, one long
sunset) and the dust storm is the only weather. Evidence:
`cap/d-42-records.png`, `cap/p-69-board.png` (dlg log: "TODAY"),
`room:docs/media/README.md`.

**M12 Verdict: 7.** Strength: after the Queen fell over the trestle
with the drifter on 47 HP, yes, I would play another zone like this;
the fiction and the systems carry it. Weakness: the camera and the
snags wear on you, and the Deacon wall in the middle of the main
quest is where a real player would stall. Evidence:
`cap/p-82-queen-end-strip.jpg`, `cap/l-03-deacon-9.png`.

### A: Well animated, well detailed

**A1 Main character: 6.** Strength: a faceted drifter in a long
duster, hat, bandolier of dynamite and holsters; gear shows (a bowler
and canvas duster with `gear`). Weakness: hands are blocks, the face
is rarely seen, and in first person the arms are flat slabs.
Evidence: `cap/p-03.png`, `cap/d-01-perdition.png`, `cap/p-52-fp.png`.

**A2 Main character motion: 6.** Strength: a lean into the run, a
roll, a jump, a "Climb up" ledge prompt and ladders. Weakness: the
drifter stands inside NPCs at talk range (Hester), stops hard at
walls, and I did not see feet settle on slopes. Evidence:
`cap/p-50.png`, `cap/p-77.png`, `cap/p-18-fight-grid.jpg`.

**A3 Combat animations: 6.** Strength: knife swings with a lunge,
recoil on guns, hit flashes, damage numbers, enemies falling. Weakness:
little hit-stop or knockback weight in what I saw; deaths fold to
the ground without much of a beat. Evidence: `cap/p-18-fight-grid.jpg`,
`cap/p-26-stage-strip.jpg`, `cap/d-10-sorrow-grid.jpg`.

**A4 Enemy models: 7.** Strength: on theme and distinct by
silhouette: rustlers in bandanas, the Tin Hand in hammered tin,
tinplate guards in bucket helms, a spiked Red Wyrm, spiny lode
crawlers, cougars and horses for riders. Weakness: the faceting is
coarse up close (the Queen's pale boxes, the wyrm's ring segments)
and cave bats are dark shards on dark. Evidence:
`cap/d-20-underhalt-grid.jpg`, `cap/d-04-wyrm-grid.jpg`,
`cap/p-90-hollow-strip.jpg`, `cap/p-81-queen-10.png`.

**A5 Enemy animations: 6.** Strength: wyrms burrow and erupt, riders
gallop, gunmen raise and fire, telegraphs ring the blow. Weakness:
idles and hit reactions are stiff, and the Deacon in his tower does
little but stand and shoot. Evidence: `cap/d-04-wyrm-grid.jpg`,
`cap/d-10-sorrow-grid.jpg`, `cap/l-03-deacon-9.png`.

**A6 NPC models: 7.** Strength: the close-ups hold up: Larkin's face,
eyes and brows, star, vest buttons and buckle; each named NPC has a
role tag and a look. Weakness: hands are blocky claws in the
close-ups. Evidence: `cap/p-12-talk.png`, `cap/p-34-questcomplete.png`,
`cap/p-48-hester.png`.

**A7 NPC animations: 6.** Strength: a talk gesture, NPCs who move
about town on routines, and typewriter dialogue tied to the close-up
camera. Weakness: the talk camera failed on Fitch at normal range (an
empty street), and Larkin walked off between my two visits so the
waypoint chased her. Evidence: `cap/p-37-fitch-talk.png`,
`cap/p-31-return.png`.

**A8 Mounts and creatures: 6.** Strength: the horse has a mane,
saddlebags and a readable gallop; coyotes trot and lunge; vultures
circle. Weakness: the creatures are chunkier than the people, and the
Queen up close is a column of flat pale boxes with crystal spikes.
Evidence: `cap/d-32-horse-grid.jpg`, `cap/p-18-fight-grid.jpg`,
`cap/p-81-queen-10.png`.

### U: UI and HUD

**U1 Title: 7.** Strength: the title is the live town under a gold
Leone sky with "A long way from Fort Mercy", one big New Game, and a
second tap to confirm overwriting a save. Weakness: the button shows
the browser's blue focus ring, and the loading frame and title are
the same picture, so there is no reveal. Evidence:
`cap/p-02-title.png`, `cap/p-05-title.png`, `cap/p-06-newgame.png`.

**U2 Loading: 6.** Strength: a painted frame of the town with a thin
bar and themed stage words ("Laying track", "Lighting the lamps").
Weakness: not detailed: no map, lore, tips or the zone's people, and
it is the same image the title then shows. Evidence:
`cap/p-04-loading.png`.

**U3 HUD minimal: 5.** Strength: HP shows only in combat (gone in town,
back in a fight), one tracker, one minimap, chat as an icon with a
badge. Weakness: in a fight the middle of the portrait screen holds a
happening card, a toast, enemy plates, damage numbers and threat arrows,
and the gun stance shows 11 to 13 thumb buttons. The interact pill sits
under the reload button. Evidence: `cap/p-20-coyote2.png`,
`cap/p-58-gun-grid.jpg`, `cap/p-81-queen-10.png`, `cap/p-55-shoot.png`.

**U4 Phone HUD: ?** Per the anchors, `?` for every lane. Notes, as
measured in emulation: portrait keeps the stick bottom left, a large
primary bottom right (about 170 px of 874, near 19 %), jump, dodge and
skills in an arc, tonic in the corner; five menu buttons in a column
under the minimap. The gun stance adds reload, aim, swap, melee,
lariat and dynamite for 12 to 13 buttons. Landscape mirrors it with
the minimap top left and the menu along the top right. Overlaps seen:
the interaction pill under reload in both views. Evidence:
`cap/p-03.png`, `cap/p-52-fp.png`, `cap/l-01-mission.png`.

**U5 Desktop HUD: 6.** Strength: a tidy action bar with key labels
(LMB, Q, E, C, Spc, X, H, T), a menu row with keys, a minimap and
tracker. Weakness: it is lighter than a GW2 or Black Desert HUD: no
target frame, buffs or chat window, and the menus open as a small
window with small type and large empty panes. Evidence:
`cap/d-01-perdition.png`, `cap/d-41-panels-grid.jpg`,
`cap/d-45-panels2-grid.jpg`.

**U6 Minimap: 7.** Strength: a round parchment minimap with a facing
cone, "!" and "?" givers, posts, camps and the place name beneath;
the river and caves change its colour. Weakness: the pins get small
and crowded in town, and it does not show the happening site.
Evidence: `cap/p-73-dead.png`, `cap/p-20-coyote2.png`,
`cap/p-80-queen-grid.jpg`.

**U7 Zone map: 7 (single zone, cap 8).** Strength: a parchment map
with contour shading, unexplored "?" marks, pins, a dotted route to
the tracked step, zoom and centre, and a full legend ("your business",
"the country", "your marks"). Weakness: in portrait the map leaves an
empty dark band above it, and on desktop it is a small window.
Evidence: `cap/p-74-travel.png`, `cap/d-44-map.png`.

**U8 Character and inventory: 7.** Strength: slots by body and
weapon, item cards with flavour text and green stat deltas against
what you wear, a sort button, and a records page that is a pleasure
to read. Weakness: the paper doll is a flat silhouette, not the
drifter, and many item icons are generic discs. Evidence:
`cap/p-15-menus-strip.jpg`, `cap/p-40-shop-strip.jpg`,
`cap/d-45-panels2-grid.jpg`.

**U9 Quest HUD and log: 7.** Strength: the tracker always named the
next step with a count, the world waypoint matched it, and the log
splits active, available and done with main and side clearly marked.
Weakness: two counters for one kill (0/6 against 1/8) and a big
toast slot make the tracker noisy in fights. Evidence:
`cap/p-18-fight-grid.jpg`, `cap/p-68-journal-avail.png`,
`cap/p-38-offer.png`.

**U10 Chat and shop UI: 7.** Strength: chat is an icon with a "1 for
you" badge; the Talk panel offers Howdy, News?, Where to?, Tip hat; the
shop is two tabs, one tap to an item card with compare and a big buy
button. Weakness: the sell quantity stepper did not answer my taps,
and the room's notes record "Not enough money" after a buy on the
phone. Evidence: `cap/p-15-menus-strip.jpg`, `cap/p-40-shop-strip.jpg`,
`cap/p-43-sell-qty.png`.

**U11 Hints once, no dev chrome: 7.** Strength: coach hints appear
once at the moment they matter ("Under fire, keep moving", "Hurt: H
drinks a tonic"), and nothing in the player's view is dev chrome.
Weakness: the hint words follow the last input device, so a stray
mouse event on a touch screen reads "Click"; the console repeats a
"solid crowds" warning many times. Evidence: `cap/p-18-fight-grid.jpg`,
`cap/p-58-gun-grid.jpg`.

### P: Polished and detailed, no slop

**P1 No placeholder: 6.** Strength: no grid floors, stencils or grey
stand-ins anywhere I went. Weakness: some plain blocks remain: a tent
side as a bare beige slab, the mission's stacked block ruins, box
rocks, far box mesas, and a flat glowing yellow cube marking the
fence contest. Evidence: `cap/p-22-tostage.png`, `cap/l-01-mission.png`,
`cap/p-52-fp.png`.

**P2 No slop: 5.** Strength: one style throughout, and the fiction
never drifts. Weakness: things that do not sit right add up: the rock
pattern, the Fitch close-up of nothing, a prompt under a button, the
drifter standing in Hester, splayed guns, two counters for one kill.
Evidence: `cap/p-37-fitch-talk.png`, `cap/p-50.png`,
`cap/p-55-shoot.png`, `cap/p-73-dead.png`.

**P3 Every seen m²: 5.** Strength: the set places (Main Street,
Hollow, Underhalt, homestead) hold up from the lenses I tried.
Weakness: turn around and the plain is empty, the far mesas are flat
cards, and the lens inside porches and tents shows the backs of
things. Evidence: `room:docs/media/golden/high-rim-d.jpg`,
`room:docs/media/golden/town-from-above-d.jpg`, `cap/p-77.png`.

**P4 Physics: 5.** Strength: the drifter, horse and train hold
together; a moving train roof keeps you on it. Weakness: the lens
passes through tents and porches, the drifter snags on porch edges,
wyrms surface inside buildings, and the queen bot fell off the train
twice (it re-seats itself, so the game's part is unclear). Evidence:
`cap/p-22-tostage.png`, `cap/p-77.png`, `cap/d-04-wyrm-grid.jpg`,
queen log in this review's play notes ("falls 2").

**P5 Stability: 7.** Strength: no page errors in any session, no soft
lock, two deaths that woke cleanly at a hitching post, and a 6-minute
boss fight on a moving train without a hitch. Weakness: the Perdition
"solid crowds" warning floods the console, and a dialogue stayed open
while the camera spun when I steered during it. Evidence:
`agent-browser errors` (empty), `cap/p-73-dead.png`,
`cap/d-04-wyrm-grid.jpg`.

**P6 Frame rate: ?** Measured 59.9 fps at 402×874 DPR 2 in headless
Chrome under a load of 15 to 19, with the game clock at 1.0 of real
time; no hitches seen in the Queen fight. The room's budget check
reports the phone tier at 296 to 299 draws in its worst views. Not a
phone, so `?`.

**P7 Sanity check of done: 6.** Strength: death and restart worked
twice (Boot Hill banner, wake at the post, full health), the Silver
Queen died to a real shoot-and-roll bot ("The Silver Queen Falls"),
and the code holds a closing crane roll ("Brasscap Mesa", "Thank you
for riding", time played) after the hand-in. Weakness: I did not see a
fresh run to the boss: the Queen fight used the room's `queen` test
flag, the roll was not seen, and the room's own chain proof teleports
and cheats kills. Evidence: `cap/p-73-dead.png`,
`cap/p-82-queen-end-strip.jpg`, `room:src/game/queen.ts` (ROLL),
`room:NEXT.md`.

## W9 timings

Game clock, seconds, first session from New Game. Tool stalls left
the clock running at 690 to 712 s and 770 to 880 s (a dialogue left
open, then straight-line steering stuck in town); those are mine.

| t (s) | What                                           | Kind        |
|------:|------------------------------------------------|-------------|
|   0   | Ride-in, "Brasscap Mesa", quest accepted       | notice      |
|  20   | Brasscap "Safe", North Trailhead found         | notice      |
|  69   | Sheriff's Office and Bounty Board found        | notice      |
|  80   | Larkin close-up talk                           | interaction |
|  98   | Brass Survey Cap 1/20                          | notice      |
| 117   | First coyote fight                             | interaction |
| 156   | Stranded Stage happening, 1:51 timer           | set piece   |
| 206   | Rattlers in the wash                           | notice      |
| 256   | Rustler camp fight                             | interaction |
| 276   | Stranded Stage: out of time (fail)             | notice      |
| 305   | Saloon and Brasscap found                      | notice      |
| 366   | mq01 handed in, reward card                    | interaction |
| 375   | Gunsmith, store, doctor found                  | notice      |
| 388   | Fitch, shop, mq02 accepted                     | interaction |
| 410   | Shooting Gallery found                         | notice      |
| 422   | Pruitt Homestead, Telegraph Hill               | notice      |
| 461   | Guns drawn: first person                       | notice      |
| 494   | Pruitt's fence contest, personal best          | set piece   |
| 529   | Wanted Man happening, light pillar             | set piece   |
| 532   | Brass Survey Cap 2/20                          | notice      |
| 606   | Level 3 in a gunfight                          | interaction |
| 628   | Wanted Man done                                | notice      |
| 659   | mq02 handed in, level 4, mq03 offered          | interaction |
| 690   | Bounty board, "TODAY" contracts                | interaction |
| 736   | The Needles, the Longrope over the drop        | set piece   |
| 760   | Wyrmlings, Tin Hand: death, Boot Hill          | interaction |

Notices about every 30 s; interactions every 60 to 90 s; four set
pieces in 12 minutes. The longest quiet walks were about 50 to 70 s.

## Top five strengths

1. **The Silver Queen on the train.** A real set piece: a serpent
   hunting the looping train through tunnels and over the river, with
   called dives and a brake phase; won with the drifter on 47 HP.
2. **Happenings with a clock and a fail branch.** Stranded Stage
   failed on time, Wanted Man paid out, each with a card, a timer and
   a signal; they turned up on their own in the first 10 minutes.
3. **A full MMO system set that works first time.** Offer cards,
   reward choices, a shop with compare, a journal, a legend map,
   records and personal bests, all in one consistent brass-and-leather
   skin.
4. **Three worlds that read at a glance.** The sunset town, the red
   canyon and river, the lantern Hollow and the crystal Mother Lode.
5. **Depth of roster.** Five bands with several types each, a rare
   for every common, named elites with titles, six bosses.

## Top ten gaps (ranked by what fixing them adds to W and M)

1. **The lens.** It sits inside tents, porches and shack walls and
   puts the foe behind the hero; this taxes every fight (M7, G4, P4).
2. **The Deacon wall.** The first boss stood out of reach in his
   tower and took little from a shoot-and-roll player in 100 s
   (W5, M7, M12).
3. **Snags.** Walls and fences stop the drifter and the horse dead;
   a slide-along and clearer paths would make traversal clean (W10,
   M8).
4. **The fight HUD on the phone.** 11 to 13 buttons with guns out,
   cards and toasts in the middle, a prompt under reload (U3, M7).
5. **Burrowed wyrms under buildings.** They killed a geared drifter
   in 12 s with no fair read (M7, W4).
6. **The empty plain.** Sparse, even scatter and box mesas on the
   horizon thin the walks between places (W9, G2, P3).
7. **First-person guns.** They splay off the mark and sit under the
   thumb buttons (M9, A1).
8. **Talk camera misses.** Fitch's close-up framed an empty street
   (A7, P2).
9. **Double counters.** Quest 0/6 and contract 1/8 count the same
   kills (U9, W3).
10. **No day or night.** One weather, one hour: fewer reasons to come
    back (M11).

## Fix first

- No P row scored 0 to 2.
- Broken mechanics seen: the talk camera framing nobody at Fitch; the
  shop's sell quantity stepper not answering taps; the interaction
  pill drawn under the reload button in both phone layouts; the
  Deacon not reachable for a shooter from the nave floor.

## Verdict

Brasscap Mesa plays like an MMO zone and has real heart: a fresh save
gets a sheriff, a job, a fight, a timed happening and a level within
five minutes, the systems (quests, shop, journal, map, records) all
work in one handsome skin, and the Silver Queen hunting the train is
the clip someone would ask about. It is not yet at the bar because of
how it feels from moment to moment: the camera lives inside the
scenery, the drifter and his horse snag on every porch and fence, the
phone fight HUD is crowded, the first boss is a wall, and the open
mesa between its fine set places is thin. Fix the lens and the snags
first; most of the rest is polish on a zone that is already fun.

```json
{"zone": "Brasscap Mesa", "side": "cleanroom", "sha": "55cc2189f87db6da5b45f922bcb9060b8368cd9a",
 "author": "opus",
 "scores": {"G1": 7, "G2": 6, "G3": 7, "G4": 5, "G5": 8, "G6": 6,
  "W1": 7, "W2": 8, "W3": 7, "W4": 8, "W5": 7, "W6": 7, "W7": 7, "W8": 7, "W9": 7, "W10": 6, "W11": 8, "W12": 8,
  "M1": 6, "M2": 7, "M3": 8, "M4": 8, "M5": 6, "M6": 7, "M7": 6, "M8": 7, "M9": 7, "M10": 7, "M11": 6, "M12": 7,
  "A1": 6, "A2": 6, "A3": 6, "A4": 7, "A5": 6, "A6": 7, "A7": 6, "A8": 6,
  "U1": 7, "U2": 6, "U3": 5, "U4": null, "U5": 6, "U6": 7, "U7": 7, "U8": 7, "U9": 7, "U10": 7, "U11": 7,
  "P1": 6, "P2": 5, "P3": 5, "P4": 5, "P5": 7, "P6": null, "P7": 6}}
```
