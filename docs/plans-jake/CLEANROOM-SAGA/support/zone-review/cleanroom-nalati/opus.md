# Zone review: Nalati Grasslands (clean room), opus draft

> Written by: Claude (Opus 5.5 reviewer lane)

- **Zone:** Nalati Grasslands
- **Side:** clean room
- **Repo:** `/Users/raynos/projects/game-demos/nalati-clean-room`
- **SHA:** `62b9bfea7c548ab644e59092f26b5676d31e89f7` (`origin/main` =
  `HEAD`, `git status -sb` clean, level with origin)
- **Author:** opus
- **Date:** 2026-11-30 (into 2026-12-01)
- **Port / session:** 5220 / `zr-nalati-cleanroom-opus`

Evidence prefixes used below:

- `S/` = `tmp/zone-review/nalati-cleanroom-opus/` in this repo (my
  captures in `S/shots/`, my play log `S/playlog.txt`, bot logs and
  reports in `S/bot/`).
- `M/` = `docs/media/` in the zone's repo (its media library, shot from
  `d3f733e`).

## Launch

| Step                                       | Worked?                  |
|--------------------------------------------|--------------------------|
| `git archive <sha>` into `S/src`           | yes                      |
| `ln -s <repo>/node_modules`                | no: the repo has none    |
| `pnpm install --frozen-lockfile` in `S/src`| see note                 |
| `... --ignore-workspace` in `S/src`        | yes                      |
| `npx vite build`                           | yes                      |
| `npx vite preview --port 5220 --strictPort`| yes (used for a minute)  |
| `npx vite --port 5220 --strictPort`        | yes (used for all play)  |

Note: the zone repo has no `node_modules`, so the brief's symlink could
not work. My first `pnpm install --frozen-lockfile` in the scratch copy
walked up to this repo's `pnpm-workspace.yaml` and ran a frozen install
of **this repo's own lockfile** at its root (it reported +19 −33). All
of this repo's declared dependencies are present afterwards and no
tracked file changed, but the coordinator should know it happened. The
second install, with `--ignore-workspace`, went into the scratch copy
only. The zone repo itself was never written to.

The dev server was used (not the preview) so the zone's own bot
(`tools/bot/bot.js`, imported from `/tools/...`) could run. The bot was
driven by my own small runner `S/bin/runbot.mjs` in my browser session
(the zone's `tools/bot/run.mjs` insists on a `nalati-bot*` session
name).

## How it was played

- **By hand, 15 min 18 s** at phone portrait 402×874 (touch HUD, keys
  and HUD-button presses through `window.__game.input`, camera yaw set
  as a thumb would). Arrival, the elder, a happening, a death, the wolf
  quest, a side quest, the archery range, bow kills in first person, two
  lost lambs, the climb to the Rim of the Sky, the Horse-Master. Log:
  `S/playlog.txt`.
- **After the window:** night ghost riders killed me at the
  Horse-Master's yurt; I respawned at camp. Panels at portrait,
  landscape 874×402 and desktop 1440×900; bought and sold at the trader.
- **Bot run 1** (the zone's bot, touch mode, from my save after that
  death): **BLOCKED** for 900 game-s at `mq_horse:2`, stuck at the cliff
  foot (198, 6, −41) below the Sky Meadow. `S/bot/main.log`.
- **Bot run 2** (fresh save, touch mode, honest, `skip` on but never
  needed): **main quest complete, level 1 → 15, 2 deaths, 40 potions,
  1833 game-s**, the two main-quest elites and all three bosses (Captain
  of the Watchers, Kara Bek, the Storm Walker, the Guardian of the
  Vault, Altyn Khan) and the ending card. `S/bot/fresh.log`,
  `S/bot/fresh-report.json`, `S/shots/p-51-ending.png`.
- **Fights in each band:** L1–3 by hand (yearlings, steppe wolves,
  night ghosts); L4–15 by the bot (raiders, leopards, balbals, the host,
  wights, three bosses). I did not fight an elite or a boss by hand.
- **Not seen live:** kokpar, the races, the stampede, the eagle in
  flight, lightning. Judged from the bot log and `M/`.

## Scores

| Id  | Score | Id  | Score | Id  | Score | Id  | Score |
|-----|------:|-----|------:|-----|------:|-----|------:|
| G1  | 6     | W5  | 7     | M5  | 6     | A5  | 6     |
| G2  | 5     | W6  | 7     | M6  | 7     | A6  | 5     |
| G3  | 7     | W7  | 7     | M7  | 5     | A7  | 5     |
| G4  | 5     | W8  | 7     | M8  | 6     | A8  | 5     |
| G5  | 7     | W9  | 7     | M9  | 6     | U1  | 8     |
| G6  | 6     | W10 | 6     | M10 | 7     | U2  | 1     |
| W1  | 7     | W11 | 7     | M11 | 7     | U3  | 5     |
| W2  | 8     | W12 | 8     | M12 | 6     | U4  | 6     |
| W3  | 8     | M1  | 5     | A1  | 5     | U5  | 7     |
| W4  | 8     | M2  | 6     | A2  | 5     | U6  | 7     |
| M3  | 8     | M4  | 6     | A3  | 6     | U7  | 6     |
| A4  | 5     | U8  | 5     | U9  | 7     | U10 | 4     |
| U11 | 4     | P1  | 6     | P2  | 6     | P3  | 6     |
| P4  | 6     | P5  | 8     | P6  | ?     | P7  | 8     |

### Category scores

| Category                             | Score | `?` |
|--------------------------------------|------:|----:|
| G Graphics                           | 6.00  | 0   |
| W Good zone, content, world          | 7.25  | 0   |
| M Good and fun MMO                   | 6.25  | 0   |
| A Well animated, well detailed       | 5.25  | 0   |
| U UI and HUD                         | 5.45  | 0   |
| P Polished, no slop                  | 6.67  | 1   |
| **Overall**                          | 6.15  | 1   |

## G: Graphics

**G1 Look and feel: 6** Strength: a coherent stylised low-poly steppe
with a warm-sun, cool-shadow grade, snow peaks in haze and a strong
first frame on the title card (river, bridge, poplars, peaks). It is
clearly its own style and never reads as AI concept art. Weakness: it is
"clean low-poly" more than the "living gouache" the description asks
for; poplars are visibly hexagonal leaf cards and cliffs are flat
painted stripes. Pleasant rather than a wow. Evidence:
`S/shots/p-title.png`, `S/shots/p-02-bridge.png`,
`M/golden/valley-from-the-ford.jpg`.

**G2 Detail of the zone: 5**
Strength: the camp is well dressed (yurts with patterned bands, ribbon
pole, cook shelter, carts, wood piles, bounty board, archery butts,
corral with sheep) and grass and wildflowers are dense.
Weakness: materials are flat colour almost everywhere; cliffs are
striped slabs and the barrow is plain brick boxes and square pillars.
Outside the camp, slopes are bare grass with few props.
Evidence: `S/shots/p-19-stuck-corral.png`, `S/shots/p-34-climb.png`,
`M/golden/hall-of-the-forty.jpg`, `M/zone/barrow-antechamber.jpg`.

**G3 Light and image: 7**
Strength: the 24-minute day cycle is the best thing to look at: golden
hour on tall grass, an orange-to-violet sunset, a blue (not black)
night, cloud shadows and layered haze. Shadows go blue and violet as
asked.
Weakness: deep night (23:00–02:00) is dark enough on a phone that the
vista and fights read poorly; the sunset grade is very saturated.
Evidence: `S/shots/p-21-wolves-done.png`, `S/shots/p-25-bow-aim.png`,
`S/shots/p-29-night-meadow.png`, `S/shots/p-35-rim.png`.

**G4 Composition: 5**
Strength: the golden frames are framed with care (valley from the ford,
the herd under the peaks) and the road views lead the eye up the
valley.
Weakness: in play, the dialogue camera often sits inside the hero's hat
or quiver, the Rim of the Sky vista (a main-quest beat) framed a slope
of grass instead of the valley, and the camera clipped into a wolf in a
fight.
Evidence: `S/shots/p-50-after-khan.png`, `S/shots/p-35-rim.png`,
`S/shots/p-13-fight2.png`.

**G5 Biomes look distinct: 7**
Strength: river gravel and poplars, the trodden camp, gold Wolf Meadows
grass, spruce slopes, the Sky Meadow and its herd, the storm on
Tengri's Table, the waterfall in Snow Lotus Valley and the barrow each
read at a glance by colour and light.
Weakness: shape language is shared (the same rounded green hills and
spruce everywhere), so places differ mainly by tint; the crags read as a
slope from above.
Evidence: `M/golden/` (17 frames), `M/zone/leopard-crags.jpg`,
`S/shots/p-21-wolves-done.png`.

**G6 Effects: 6**
Strength: slash arcs, hit sparks, damage numbers, rain streaks, the
Storm Walker as a forty-metre column of cloud and lightning, the gold
chamber glow, and a light beam marking lost lambs.
Weakness: the enemy charge telegraph is a flat, saturated orange strip
that looks like a debug overlay, water is flat streaks, and the
waterfall is a simple sheet.
Evidence: `M/combat/boss-storm-walker.jpg`, `M/combat/ghost-riders.jpg`,
`S/shots/p-35-rim.png`, `M/golden/snow-lotus-waterfall.jpg`.

## W: Good zone, good content, good world

**W1 First five minutes: 7**
Strength: the bridge, the camp and the elder are in view from the first
step; the tracker gives the step and the metres; a happening ("Wolves at
the Flock") fires by minute 3 and pays out by minute 5.
Weakness: I died at level 1 in minute 4 to a pack of five yearlings on
the first quest, and the elder's typed dialogue takes about 40 s before
any play.
Evidence: `S/playlog.txt` (t 0–300), `S/shots/p-01-start.png`,
`S/shots/p-10-wolves-near.png`, `S/shots/p-14-fight3.png`.

**W2 Zone depth: 8**
Strength: 44 named places, eight-plus biomes, a barrow under the mounds,
levels 1–15 with enemies banded by region (wolves 1–4, boars and raiders
3–7, leopards and balbals 6–9, the host 9–11, wights 12–14).
Weakness: the main line is short for its range (the bot runs it in about
31 game-minutes) and much of the middle steppe is open grass between
those places.
Evidence: `S/shots/l-map.png` (15/44 places), game data dump in
`S/playlog.txt` notes, `S/bot/fresh.log`.

**W3 Zone quests: 8**
Strength: eleven main quests with four or five steps each (wolves, the
bow, breaking a stallion, a courier ride, the eagle, the stones, the
host, the storm, the barrow, the Khan), written with character and a
reason; thirteen side quests and thirteen bounties.
Weakness: some steps are fetch-and-talk filler ("return to Erbol"), and
the lambs quest gives no area hint beyond "in the valley".
Evidence: `S/shots/p-quests.png`, `S/shots/p-18-side-accept.png`,
`S/bot/fresh-report.json` (steps).

**W4 Zone enemies: 8** Strength: 35 enemy types in seven families, each
with a rare (Kaban-Ata, the Rider Without a Face) and an elite (Grey
Mother, Karabas, Ak Bars, Captain of the Watchers, Kara Bek); balbals
wake at dusk and the host rides at night. Weakness: elites are not soft
gates on the road, and the night host spawns where a level-3 player is
sent for the horse. Evidence: `M/combat/README.md`,
`S/shots/p-39-ghosts-at-horsemaster.png`.

**W5 Special bosses: 7**
Strength: three real set pieces: the Storm Walker fought only from the
saddle, the Guardian of the Vault, and Altyn Khan who breaks out of the
mound and is finished at a gallop at sunrise; all reached by quest,
never by accident.
Weakness: the boss rooms are boxy brick and the Khan and the Captain are
blocky slabs; I saw these fights only through the bot and stills.
Evidence: `S/bot/fresh.log` (mq_storm:2, mq_barrow:3, mq_khan:1–3),
`M/combat/boss-altyn-khan.jpg`, `M/combat/elite-captain.jpg`.

**W6 Combat activities: 7** Strength: five happenings (wolf raid,
stampede, caravan ambush, storm front, ghost procession), a bounty board
of thirteen named hunts and culls, kokpar on horseback, and a timed
courier ride. Weakness: I only played the wolf raid; kokpar and the
other happenings are from the data and stills, and the bounties are
mostly "kill N". Evidence: `S/shots/p-10-wolves-near.png`,
`S/shots/p-16-camp-wolves2.png`, `M/features/kokpar.jpg`,
`M/hud/bounty-board-p.jpg`.

**W7 Non-combat activities: 7**
Strength: breaking the stallion is a real balance game, there are three
races with medals, an archery range, lambs to find, vistas, petroglyphs,
eagle scouting and resting at the fire.
Weakness: no puzzles or climbing toys; the lamb pick-up radius is about
a metre, so finding one is fiddly.
Evidence: `M/features/breaking-the-stallion.jpg`, `M/hud/race-p.jpg`,
`S/shots/p-26-butts.png`, `S/shots/p-30-lamb.png`.

**W8 Exploring pays: 7** Strength: fifteen raider hoards, eight
petroglyphs, five vistas, "Discovered" XP for 44 places, and a
zone-completion screen that counts them; the lambs glow with a soft
column of light. Weakness: I found no hoard or petroglyph by hand in 15
minutes and saw no hint toward them on the minimap. Evidence:
`S/shots/p-map.png`, `S/shots/l-map.png`, `S/shots/p-30-lamb.png`.

**W9 Density and flow: 7**
Strength: by hand I logged a notice about every 30–60 s, an interaction
every 1–2 min, and a happening at minute 3 and a vista at minute 14.
Weakness: the flow sags in long dialogue and runs across empty grass,
and the second set piece (the vista) landed at night with a blank
frame.
Evidence: W9 table below, `S/playlog.txt`.

**W10 Built well: 6**
Strength: roads lead between the places, and slopes are open enough
that I climbed straight up to the Rim of the Sky off-road.
Weakness: I wedged on the corral fence and a cart at camp for about
10 s; the bot logged wedges among trees and between balbal passes, and
from the camp side it could not find a way up the cliff to the herd.
Evidence: `S/shots/p-19-stuck-corral.png`, `S/bot/main.log` (BLOCKED),
`S/bot/fresh.log` ("wedged").

**W11 Happenings: 7**
Strength: happenings carry a fail branch ("before they take a lamb"),
timers on the courier ride and the races, storms that build in sight,
and the wolves walked into camp while I was away.
Weakness: no world signal led me to the wolf raid beyond a banner; I
saw no stampede or storm front live.
Evidence: `S/shots/p-10-wolves-near.png`, `S/shots/l-orbit-0.png`
(courier timer), `M/golden/storm-over-tengris-table.jpg`.

**W12 Pillars and signature: 8**
Strength: horses are the heart (an eighty-horse herd, taming, naming,
whistle, mounted combat, kokpar), with the eagle on the arm, the storm
giant and the sleeper in gold; the Kazakh texture (kalpak, dombra,
kurt, tenge, aqsaqal) is everywhere.
Weakness: the herd and the horse are the blockiest models in the game,
which undercuts the signature at close range.
Evidence: `M/golden/sky-meadow-herd.jpg`, `S/shots/l-orbit-3.14.png`,
`S/shots/p-06-dialogue.png`.

## M: Good and fun MMO

**M1 Feels alive: 5**
Strength: thirteen named NPCs with habits (cooking, sitting, herding),
sheep, a wild herd, herons and birds, happenings and night riders that
run without you.
Weakness: no other adventurers, no chat, nothing that reads as other
players; the camp feels like a village, not an MMO hub.
Evidence: `S/shots/p-19-stuck-corral.png`, `M/features/camp-life.jpg`.

**M2 Levels and con colours: 6**
Strength: levels 1–15, level numbers on every plate, a red number for
the level-2 wolves at level 1, yellow "!" for givers and green "?" for
turn-ins.
Weakness: most XP comes from quests (kills gave 23–44 XP against 160–260
per quest step), and a level-9 ghost at level 3 did not read as clearly
deadly.
Evidence: `S/shots/p-15-camp-wolves.png`, `S/shots/p-04-elder.png`,
`S/shots/p-39-ghosts-at-horsemaster.png`, `S/bot/fresh-report.json`.

**M3 A hub: 8**
Strength: Aq Bulaq has an elder, smith, healer, hunter, bard, trader,
shepherd and two children who talk, give quests and sell, plus a
bounty board and a fire to rest at.
Weakness: the trader is the only shop I used; the smith and healer's
roles were not obvious from their plates.
Evidence: `S/shots/p-03-approach-camp.png`, `S/shots/d-shop.png`,
`M/golden/camp-morning.jpg`.

**M4 Quests, chat and shops as systems: 6**
Strength: accept, track, turn in, buy and sell all work and were used
(bought a Felt Shapan for 20, sold a pelt for 2).
Weakness: there is no chat at all; dialogue option buttons only answer
real pointer events (fine for touch, but scripted clicks fail).
Evidence: `S/shots/d-shop-sel.png`, `S/shots/d-shop-sell.png`,
`S/shots/p-quests.png`.

**M5 Loot and economy: 6**
Strength: 102 items with rarity colours, drops of pelts and fangs that
sell, food buffs, gear slots, a quest-reward weapon per chapter.
Weakness: by level 3 I had 232 tenge against 6–20 tenge goods, so the
sink is weak; the bot used 40 potions in a run.
Evidence: `S/shots/d-shop.png`, `S/shots/d-bag.png`,
`S/bot/fresh-report.json`.

**M6 Core loop: 7**
Strength: fight, level, new weapon (the bow, javelins), harder places,
and my 15 minutes ended on a payoff (the climb and the horse-master).
Weakness: gear upgrades feel automatic rather than chosen; the loop
leans on quest XP.
Evidence: `S/playlog.txt`, `S/bot/fresh-report.json`.

**M7 Combat is fun: 5** Strength: attack tokens cap attackers at two on
foot (three mounted), wolves show windup and leap poses, telegraph lanes
and rings exist, and guarding on the windup turned a lost fight into a
clean one. Weakness: I died to five yearlings at level 1 and to two
level-9 ghosts at the level-3 horse step; there are no off-screen
warnings, and the bot's 1 542 main-button presses against 17 skill
presses say the fight is mostly mashing. Evidence:
`S/shots/p-13-fight2.png`, `S/shots/p-39-ghosts-at-horsemaster.png`,
`S/bot/fresh-report.json` (padPresses).

**M8 Movement and mounts: 6**
Strength: running is quick (about 7.7 m/s sprinting), jumps clear
fences, slopes are climbable, and the horse comes to a whistle and
balks or rears at brinks.
Weakness: I did not ride by hand, so feel is unproven; the horse rig is
blocky and its reins are fixed geometry (the repo's own NEXT.md).
Evidence: `S/playlog.txt`, `S/bot/fresh-report.json` (horseProbe 6/6),
`M/hud/gallop-d.jpg`.

**M9 Camera controls: 6**
Strength: D35 is met: third person on foot and with the sabre, first
person the moment the bow is out, back to third on holster.
Weakness: on desktop right-click aim is a hold, not a toggle
(`src/core/input.ts`), and the dialogue camera clips into the hero.
Evidence: `S/shots/p-24-bow-drawn.png`, `S/shots/p-25-bow-aim.png`,
`S/shots/p-50-after-khan.png`.

**M10 Audio: 7 (coverage only; the sound itself is unheard)**
Strength: a generative score with states for title, camp, day, dusk,
night, combat, boss, dungeon, storm, gallop and victory on Kazakh
instruments (dombra, kobyz, jaw harp, dauyl); 113 SFX and 17 ambience
loops (wind, river, waterfall, rain, crickets, stampede).
Weakness: I could not listen, so mix, weight and quality are unknown.
Evidence: `S/src/src/audio/music.ts`, `S/src/src/audio/synth/sfx.ts`,
`S/src/src/audio/synth/loops.ts`.

**M11 World systems and return: 7** Strength: a full day and night cycle
that changes spawns (balbals at dusk, the host at night), rain and
storms, and reasons to return: bounties, race medals, kokpar ranks,
hoards, petroglyphs and a completion percentage. Weakness: nothing
resets or rotates on a clock, so once complete there is little pull
back. Evidence: `S/shots/p-21-wolves-done.png`,
`S/shots/p-29-night-meadow.png`, `S/shots/l-map.png`.

**M12 Verdict: 6**
Strength: the story, the horse and the boss chase are a real arc, and
the ending card lands.
Weakness: the plain combat and blocky creatures would make a second zone
feel the same; I would play one more, not ten.
Evidence: `S/shots/p-51-ending.png`, `S/bot/fresh.log`.

## A: Well animated, well detailed

**A1 Main character model: 5**
Strength: a readable herder: kalpak with feathers, a long braid, a
patterned chapan and red sash; the bow, quiver and sabre show on the
body when owned.
Weakness: low-poly with flat faces and hands; a close-up does not hold.
Evidence: `S/shots/p-06-dialogue.png`, `S/shots/p-32-lamb2.png`.

**A2 Main character motion: 5**
Strength: walk, run, sprint and jump play, the hero turns to the stick,
and first-person hands draw the bow.
Weakness: I saw no foot placement on slopes and the stride is simple;
starts and stops are abrupt in stills.
Evidence: `S/shots/p-02-bridge.png`, `S/shots/p-34-climb.png`.

**A3 Combat animations: 6**
Strength: swings have arcs and sparks, hits stagger the target, the
game has hit-stop, and wolves die and drop loot.
Weakness: swings read light, and blocks are a pose rather than a parry
with weight.
Evidence: `S/shots/p-12-fight.png`, `S/shots/p-15-camp-wolves.png`,
`M/combat/sabre-string.jpg`.

**A4 Enemy models: 5**
Strength: each family is distinct by silhouette (wolves, boars, mounted
raiders, leopards, stone men, translucent ghost riders, wights); the
ghosts are the best.
Weakness: wolves are simple low-poly, the Captain is a slab giant and
Altyn Khan is boxy gold armour.
Evidence: `S/shots/p-12-fight.png`, `M/combat/elite-captain.jpg`,
`M/combat/boss-altyn-khan.jpg`, `M/combat/ghost-riders.jpg`.

**A5 Enemy animations: 6**
Strength: a full pose set (sleep, idle, stalk, alert, run, windup, leap,
recover, stagger, charge, aim) that drives telegraphs.
Weakness: sleeping wolves are grey lumps on the road and the stalk loop
looks mechanical.
Evidence: `S/shots/p-10-wolves-near.png`, enemy pose readings in
`S/playlog.txt` session (`foes` output).

**A6 NPC models: 5**
Strength: each NPC is recognisable by hat and coat (the elder's white
kalpak and beard, the shepherd's fur hat, the trader's green coat).
Weakness: faceted low-poly, simple faces, stiff hands.
Evidence: `S/shots/p-06-dialogue.png`, `S/shots/p-18-side-accept.png`,
`S/shots/d-hud.png`.

**A7 NPC animations: 5**
Strength: NPCs gesture in dialogue, sit by the fire, herd and stand at
their posts with idles.
Weakness: talk is a single raised hand; no reactions to fights in camp.
Evidence: `S/shots/p-18-side-accept.png`, `M/golden/camp-dusk-fire.jpg`.

**A8 Mounts and creatures: 5**
Strength: an eighty-horse herd in many coats, the eagle on the arm,
sheep, herons and leopards.
Weakness: the horse is boxy, with a blocky head and fixed reins (the
repo's own NEXT.md says so), and the herd reads as toys up close.
Evidence: `S/shots/l-orbit-0.png`, `S/shots/l-orbit-3.14.png`,
`M/golden/sky-meadow-herd.jpg`.

## U: UI and HUD

**U1 Title screen: 8**
Strength: the title sits over the live scene (the hero at the bridge),
in a fitting serif with the line "A herder, a horse and an eagle. A king
who sleeps in gold under the hill", one Ride Out button.
Weakness: in landscape and desktop the poplars hide the rider (the
library's own note).
Evidence: `S/shots/p-title.png`, `M/hud/README.md`.

**U2 Loading screen: 1**
Strength: loading is short on a Mac (a few seconds).
Weakness: it is a blank navy screen: no art, no tip, no progress.
Evidence: `S/shots/p-load-1.png`.

**U3 HUD minimal: 5**
Strength: portrait shows level, bars, the tracker, a round minimap and
four menu buttons; plates appear near foes only.
Weakness: HP and stamina are permanent, rewards stack up to five toasts
at once, and big "Discovered" and "Quest updated" banners sit in the
middle third.
Evidence: `S/shots/p-01-start.png`, `S/shots/p-16-camp-wolves2.png`,
`S/shots/p-03-approach-camp.png`.

**U4 HUD on the phone: 6**
Strength: true portrait and landscape layouts with a floating stick and
fixed right-thumb buttons; the bot found no overlapped controls.
Weakness: landscape in a fight carries eleven right-hand buttons, the
bag button is 36 px, and the courier timer and a happening tracker
stack at the top together. Touch feel is unmeasured.
Evidence: `S/shots/l-explore.png`, `S/shots/l-orbit-0.png`,
`M/features/camp-life.jpg`, `S/bot/fresh-report.json` (touch findings).

**U5 HUD on desktop: 7**
Strength: an MMO action bar with key labels, a central HP bar, an XP
strip, a square minimap with the place name and the tracker under it,
menu keys bottom right.
Weakness: no target frame, no buff bar, no party or chat panes; the bar
is half empty early.
Evidence: `S/shots/d-hud.png`, `M/hud/gallop-d.jpg`.

**U6 Minimap: 7**
Strength: roads, the quest diamond at the rim, enemies as red dots, the
heading cone and the clock; readable at a glance.
Weakness: no icons for givers, hoards or the board; small on portrait.
Evidence: `S/shots/p-13-fight2.png`, `S/shots/d-hud.png`.

**U7 World and zone map: 6**
Strength: a painted relief map with roads, labels for found places, a
legend and a zone-completion breakdown.
Weakness: no fog (the whole terrain shows from the start), labels
overlap ("Horse-Master's Yurt" over "The Running Ground"), and it is
small in landscape.
Evidence: `S/shots/p-map.png`, `S/shots/l-map.png`, `S/shots/d-map.png`.

**U8 Character and inventory: 5**
Strength: one Saddlebags panel with gear slots, a stats line and an
icon grid with counts; an upgrade arrow on better gear.
Weakness: no paperdoll or character view, icons only until tapped,
mostly empty space.
Evidence: `S/shots/p-bag.png`, `S/shots/d-bag.png`.

**U9 Quest HUD and log: 7**
Strength: the tracker always shows the current step and the metres to
it; the journal card shows the summary, objective count, rewards and a
Tracking toggle.
Weakness: the log shows one quest at a time early and gives no map pin
for side steps.
Evidence: `S/shots/p-quests.png`, `S/shots/d-quests.png`,
`S/shots/p-01-start.png`.

**U10 Chat and shop UI: 4**
Strength: the shop is quick: Buy and Sell tabs, one tap to select, one
to buy; prices and stats on each row.
Weakness: there is no chat UI at all.
Evidence: `S/shots/d-shop.png`, `S/shots/d-shop-sell.png`.

**U11 Hints once, no dev chrome: 4**
Strength: no debug overlays or dev buttons for players.
Weakness: the touch layout teaches nothing; the only controls help is a
keyboard legend in the pause panel, shown even on the phone.
Evidence: `S/shots/p-pause.png`, `S/shots/p-01-start.png`.

## P: Polished, no slop

**P1 No placeholder: 6**
Strength: no grids, stencils or grey blocks anywhere I went.
Weakness: the barrow walls and pillars and the boxy giants are near
placeholder in form.
Evidence: `M/zone/barrow-antechamber.jpg`, `M/golden/gold-chamber.jpg`.

**P2 No slop: 6**
Strength: one style holds from the camp to the gold chamber.
Weakness: the orange telegraph strip, the dialogue camera inside the
hero and the night vista are corners that do not sit right.
Evidence: `S/shots/p-35-rim.png`, `S/shots/p-50-after-khan.png`.

**P3 Every seen m² polished: 6**
Strength: the camp holds in a four-way orbit (yurts, bunting, shelter,
woodpiles on every side).
Weakness: away from the hub the slopes are bare grass with painted cliff
stripes.
Evidence: `S/shots/p-orbit-*.png`, `S/shots/l-orbit-*.png`,
`S/shots/p-34-climb.png`.

**P4 Physics: 6**
Strength: collisions with yurts and fences are solid, nothing floated,
and arrows fly as projectiles with drop.
Weakness: I snagged on a fence and cart, the camera clipped into a wolf,
and the bot wedged among trees and between stones.
Evidence: `S/shots/p-19-stuck-corral.png`, `S/shots/p-13-fight2.png`,
`S/bot/fresh.log`.

**P5 Stability: 8**
Strength: no page errors through 15 minutes by hand and a 31
game-minute bot run to the end; deaths and respawns all worked.
Weakness: the night host at the Horse-Master's yurt can kill a level-3
player there on each return, and respawn is 275 m back at camp.
Evidence: `agent-browser errors` empty at the end of the session,
`S/bot/fresh.log`, `S/shots/p-40-death.png`.

**P6 Frame rate: ?**
Strength: headless at 402×874 on the shared Mac: 60.2 fps, worst frame
17 ms over 5 s, 162 draw calls, 2.02 M triangles, 417 MB JS heap, tier
"high".
Weakness: two million triangles is heavy for a phone; this is not the
iPhone.
Evidence: sample taken in session at camp after the ending (logged in
this draft); `S/shots/p-52-keep-riding.png`.

**P7 Sanity check of done: 8**
Strength: a fresh save, by thumb, reached level 15, beat all three
bosses and got the "The steppe is quiet" card with level, tales,
places and keepsakes; my own deaths woke me by the fire.
Weakness: the bot died twice and used 40 potions, and a run from a camp
respawn blocked at the cliff below the herd.
Evidence: `S/bot/fresh-report.json`, `S/shots/p-51-ending.png`,
`S/bot/main.log`, `S/shots/p-14-fight3.png`.

## W9 timings (first 15 min by hand, phone portrait)

| t (m:s) | Kind        | What                                          |
|--------:|-------------|-----------------------------------------------|
| 0:00    | start       | Ride Out on the title                         |
| 0:35    | notice      | Quest updated; Temirkhan's stall              |
| 0:55    | notice      | Discovered: Ribbon Pole (+25 XP)              |
| 1:05    | notice      | Discovered: Camp Fire                         |
| 1:15    | interaction | The elder: dialogue, kylysh, kumis, quest     |
| 3:10    | set piece   | Happening: Wolves at the Flock                |
| 4:10    | notice      | Died to a yearling pack; woke by the fire     |
| 5:00    | interaction | Wolves at the flock driven off; level 2       |
| 5:40    | interaction | Side quest: Five Lost Lambs (Marat)           |
| 7:30    | snag        | Wedged on corral fence and cart (~10 s)       |
| 9:20    | interaction | Six wolves done; level 3                      |
| 9:40    | interaction | Turn-in to the elder; next chapter            |
| 10:30   | interaction | Archery butts, first-person bow               |
| 11:40   | interaction | Three wolves with the bow; night falls        |
| 12:40   | notice      | Two lambs found by their light                |
| 13:00   | interaction | Turn-in to Erbol (+260 XP)                    |
| 13:55   | set piece   | Rim of the Sky vista (at night, weak frame)   |
| 15:18   | interaction | Kozhakhmet the Horse-Master                   |

| Measure                 | Target       | Measured                    |
|-------------------------|--------------|-----------------------------|
| Notice                  | 20–40 s      | about every 30–60 s         |
| Interaction             | 1–2 min      | about every 1–1.5 min       |
| Set piece               | 5–15 min     | 3:10 and 13:55              |

## Top five strengths

1. **Content depth and quest writing:** eleven multi-step chapters, 13
   side quests, 13 bounties, 5 happenings, races, kokpar, 44 places,
   all reachable on a fresh save to an ending card.
2. **Horses as the pillar:** an eighty-horse herd, a balance-game
   taming, naming, whistle, mounted combat and a boss you finish at a
   gallop.
3. **Light and the day cycle:** golden hour, violet dusk and blue night
   change both the look and the spawns.
4. **A real hub:** Aq Bulaq with nine talking villagers, a shop, a
   board, a fire and "!" and "?" givers.
5. **Camera rule met:** third person, first person on the bow, with a
   clean title and a GW2-style desktop bar.

## Top ten gaps (ranked by the W and M they would add)

1. **Combat fairness and depth (M7, W1):** a level-1 death on the first
   quest, level-9 ghosts at the level-3 horse step, no off-screen
   warnings, and fights won by mashing one button.
2. **It does not feel like an MMO (M1, M4, U10):** no chat, no other
   adventurers, no async presence.
3. **Traversal snags (W10):** fence and cart wedges at camp, tree and
   stone wedges in fights, no path up the cliff from the camp side.
4. **Boss rooms and giants (W5, G2):** the barrow is brick boxes; the
   Captain and the Khan are blocky slabs.
5. **Set-piece framing (W12, G4):** the Rim of the Sky vista at night
   showed grass; the dialogue camera sits inside the hero.
6. **Creature and horse models (A4, A8, W12):** the signature horse is
   the blockiest thing in the game.
7. **HUD noise (U3, U4):** permanent bars, five stacked toasts, centre
   banners, eleven landscape fight buttons.
8. **Onboarding on touch (U11, W1):** nothing teaches guard, skills or
   the bow on the phone.
9. **Loading screen (U2):** blank.
10. **Desktop aim and map (M9, U7):** right-click aim is a hold, not a
    toggle; the map has no fog and overlapping labels.

## Fix-first

No P criterion scored 0–2. Broken or near-broken mechanics:

- The night host (level 9) spawns on the Sky Meadow where the level-3
  horse step sends you; on a night arrival it kills the player within
  seconds and respawn is 275 m back at camp
  (`S/shots/p-39-ghosts-at-horsemaster.png`).
- From a camp respawn the zone's own bot could not climb back to the
  Sky Meadow for 900 game-s (`S/bot/main.log`); worth checking that a
  thumb player is never walled at that cliff.
- Lost-lamb pick-up needs the hero within about a metre of the lamb.
- Escape did not close the pause panel in my headless desktop session
  (Ride On did); unconfirmed on a real keyboard.

## Verdict

Nalati is the most complete zone content-wise that a single agent could
reasonably build: a written, eleven-chapter story that a fresh save
finishes from level 1 to a three-phase boss at a gallop, with races,
kokpar, happenings, bounties and a hub that talks. It plays like a good
single-player action-RPG zone and holds its Kazakh steppe identity. It
is not yet a fun MMO zone at the bar: the combat is fair on paper (two
attack tokens, telegraphs) but in play it is button-mashing with
spikes of unfair danger, nothing makes it feel shared or alive like an
MMO, and the art stops at clean low-poly, with boxy horses, giants and
a brick dungeon where the brief asked for a living gouache. Fix the
combat feel and the night-host placement, give the signature horse and
the barrow real form, and frame the set pieces, and it would move from
a 6 to a solid 7.

```json
{"zone": "Nalati Grasslands", "side": "cleanroom",
 "sha": "62b9bfea7c548ab644e59092f26b5676d31e89f7",
 "author": "opus",
 "scores": {"G1": 6, "G2": 5, "G3": 7, "G4": 5, "G5": 7, "G6": 6,
  "W1": 7, "W2": 8, "W3": 8, "W4": 8, "W5": 7, "W6": 7, "W7": 7,
  "W8": 7, "W9": 7, "W10": 6, "W11": 7, "W12": 8,
  "M1": 5, "M2": 6, "M3": 8, "M4": 6, "M5": 6, "M6": 7, "M7": 5,
  "M8": 6, "M9": 6, "M10": 7, "M11": 7, "M12": 6,
  "A1": 5, "A2": 5, "A3": 6, "A4": 5, "A5": 6, "A6": 5, "A7": 5,
  "A8": 5,
  "U1": 8, "U2": 1, "U3": 5, "U4": 6, "U5": 7, "U6": 7, "U7": 6,
  "U8": 5, "U9": 7, "U10": 4, "U11": 4,
  "P1": 6, "P2": 6, "P3": 6, "P4": 6, "P5": 8, "P6": null, "P7": 8}}
```
