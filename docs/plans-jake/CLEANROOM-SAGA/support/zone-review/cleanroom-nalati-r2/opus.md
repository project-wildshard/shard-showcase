# Nalati Grasslands, clean room, round 2: Opus review

- **Zone:** Nalati Grasslands. **Side:** cleanroom. **Slug:** nalati-r2
- **Repo:** `/Users/raynos/projects/game-demos/nalati-clean-room`
- **SHA:** `08bc26a5523cfcd8e3a98497c584637227e9974e` (origin/main =
  HEAD, clean). The game last changed at `ea626aa`; later commits are
  media only.
- **Author:** opus (Opus 5.5, high). **Date:** 2026-12-15.
- **Blind:** written without reading `docs/REVIEW-R1.md`,
  `docs/BORROW-R1.md` or any other review.

**Launch.** I played from a `git archive` of the SHA in my scratch
folder, with the room's installed `node_modules` linked in. Every
command worked:

- `npx vite --port 5442 --strictPort` (dev server).
- `npx vite build` (392 ms).
- `npx vite preview --port 5442`.
- `node tools/bot/run.mjs --url http://localhost:5442 --session
  zr-nalati-r2-cleanroom-opus --load <save> --speed N` (the room's own
  bot). My only change was its session-name regex, in the scratch
  copy.

**Side effect on the room.** My first start linked the whole
`node_modules` folder, so Vite wrote its gitignored cache
(`node_modules/.vite/deps` and `.vite/lock`) into the room's
`node_modules`. No tracked file changed. I left the cache in place in
case the room's own dev server uses it.

**Play.**

- **Phone portrait 402×874, by hand:** a fresh save for 15.5 minutes
  (W9), then from saves: chapter 10, the camp move-up, the barrow and
  the whole Altyn Khan fight through to the ending card.
- **Phone landscape 874×402:** a mid-game save; a crag leopard fight,
  the rare Smoke-on-the-Rocks, and Shora with the waking stones at
  night at level 3.
- **Desktop 1440×900:** panels, the weapon wheel, the bow on foot and
  in the saddle, and a raider fight.
- **The room's bot, three runs:** chapter 3 to chapter 8, the move-up,
  and chapter 9 to the Khan's gate.

**Evidence keys.**

- `C/` is my captures:
  `tmp/zone-review/nalati-r2-cleanroom-opus/cap/`. The prefixes are
  `p-` portrait, `l-` landscape and `d-` desktop.
- `B1`, `B2`, `B3` are the bot logs
  `tmp/zone-review/nalati-r2-cleanroom-opus/bot{1,2,3}.log`.
- `M/` is the room's media library, `docs/media/`, shot at
  `ea626aa`.
- `S/` is the source at the SHA.

## Scores

Scale: 0 missing, 1–2 junk, 3–4 half-assed, 5–6 decent, 7–8 solid,
9–10 nailed. `?` means not measured.

| Id  | Sc | Criterion          | Id  | Sc | Criterion              |
|-----|----|--------------------|-----|----|------------------------|
| G1  | 7  | Look and feel      | M7  | 5  | Combat is fun          |
| G2  | 6  | Detail             | M8  | 7  | Movement, mounts       |
| G3  | 7  | Light and image    | M9  | 6  | Camera (D35)           |
| G4  | 5  | Composition        | M10 | 7  | Audio (coverage)       |
| G5  | 7  | Biomes             | M11 | 7  | World systems, return  |
| G6  | 6  | Effects            | M12 | 6  | Verdict                |
| W1  | 5  | First 5 minutes    | A1  | 6  | Hero model             |
| W2  | 8  | Zone depth         | A2  | 5  | Hero motion            |
| W3  | 7  | Quests             | A3  | 5  | Combat animations      |
| W4  | 7  | Enemies            | A4  | 6  | Enemy models           |
| W5  | 8  | Bosses             | A5  | 5  | Enemy animations       |
| W6  | 6  | Combat activities  | A6  | 6  | NPC models             |
| W7  | 8  | Non-combat acts    | A7  | 5  | NPC animations         |
| W8  | 6  | Exploring pays     | A8  | 7  | Mounts and creatures   |
| W9  | 7  | Density and flow   | U1  | 7  | Title screen           |
| W10 | 6  | Built well         | U2  | 5  | Loading screen         |
| W11 | 5  | Happenings         | U3  | 6  | HUD                    |
| W12 | 8  | Pillars, signature | U4  | ?  | Phone HUD              |
| M1  | 6  | Alive              | U5  | 6  | Desktop HUD            |
| M2  | 6  | Levels, con        | U6  | 5  | Minimap                |
| M3  | 7  | Hub                | U7  | 8  | Zone map               |
| M4  | 6  | Systems work       | U8  | 7  | Character, inventory   |
| M5  | 6  | Loot and economy   | U9  | 7  | Quest HUD and log      |
| M6  | 6  | Core loop          | U10 | 4  | Chat and shop          |
|     |    |                    | U11 | 6  | Hints, no dev chrome   |
|     |    |                    | P1  | 6  | No placeholder         |
|     |    |                    | P2  | 6  | No slop                |
|     |    |                    | P3  | 5  | 360° polish            |
|     |    |                    | P4  | 5  | Physics                |
|     |    |                    | P5  | 6  | Stability              |
|     |    |                    | P6  | ?  | Frame rate             |
|     |    |                    | P7  | 7  | Done check             |

### Category scores

| Category                        | Score | ? count |
|---------------------------------|------:|--------:|
| G Graphics                      |  6.33 |       0 |
| W Good zone, content, world     |  6.75 |       0 |
| M Good and fun MMO              |  6.25 |       0 |
| A Animated and detailed         |  5.63 |       0 |
| U UI and HUD                    |  6.10 |       1 |
| P Polished, no slop             |  5.83 |       1 |
| **Overall**                     |  6.15 |       2 |

## Criteria in detail

### G: Graphics

**G1 Look and feel: 7**
- *Strength:* The zone holds one stylised-realist look: painted
  grass, felt yurts with patterned bands, a snow range on every
  horizon, and a warm golden hour. The title's live 3D scene and the
  first view over the bridge to the peaks are both a real "wow".
- *Weakness:* Up close it thins out. Cliffs are stacks of flat-shaded
  boxes, the barrow walls are one flat brick repeat, and the glowing
  light columns used for gates and finds read as debug markers.
- *Evidence:* `C/p-title.png`, `C/p-start-1.png`, `C/p-sky-night.png`,
  `C/d-fight.png` (box cliffs), `C/p-barrow-1.png`,
  `C/sheet-golden-d.jpg`.

**G2 Detail of the zone: 6**
- *Strength:* Camps are well dressed (yurts, corrals, fires, tack),
  and the meadows carry flowers, stones and tall grass. Horse saddle
  cloths and bridles have beadwork patterns.
- *Weakness:* Rock and cliff faces are low-poly blocks with no
  texture. Interiors (the barrow) repeat one material, and large
  stretches of grass between places are bare.
- *Evidence:* `C/d-explore.png`, `C/d-wheel.png`, `C/d-fight.png`,
  `C/p-barrow-2.png`, `C/l-explore.png`.

**G3 Light and image: 7**
- *Strength:* A full day cycle runs with distinct dawn, golden,
  violet-night and storm skies. The storm clouds mass over the valley
  before the storm chapter, and the shadows sit right.
- *Weakness:* The day is fast (about 08:50 to 22:00 in 16 minutes),
  so night lands in the middle of a first session. Some night scenes
  go flat and murky.
- *Evidence:* `C/p-wolves2a.png`, `C/p-sky-night.png`,
  `C/l-stones-night.png`, `C/p-khan-6.png`.

**G4 Composition: 5**
- *Strength:* The authored views are framed well: the ford with the
  snow peak, the Rim of the Sky climb, the Khan's gold chamber and the
  talk cameras.
- *Weakness:* The start faces away from the quest giver, who stands
  behind the player. The follow camera pushes into yurt walls and
  cliffs: the bot's lens check flagged 249 of 104,842 frames and 637
  of 77,366 frames. On a stuck cliff the whole frame is rock.
- *Evidence:* `C/p-marat.png`, `C/p-wolf1.png`,
  `C/p-moveup-stuck.png`, B1/B3 "LENS FAIL" lines.

**G5 Biomes: 7**
- *Strength:* The places read apart at a glance: the river ford and
  meadows, the forest waterfall road, the Sky Grasslands plateau, the
  leopard crags with a glacier lake, the burial mounds and the
  underground barrow.
- *Weakness:* The lowland meadows (Wolf Meadows, Kokpar Field, Field
  of Kings) blur together in palette and dressing. The barrow interior
  is the weakest place.
- *Evidence:* `C/d-panel-map.png`, `C/l-leopard.png`,
  `C/p-sky-night.png`, `C/p-barrow-1.png`, `C/sheet-golden-d.jpg`.

**G6 Effects: 6**
- *Strength:* The Storm Walker is a large translucent lightning giant.
  Fights have damage numbers, red telegraph arcs and a whirlwind
  sweep, and horses kick up dust.
- *Weakness:* The many glowing gold columns (race gates, finds) are
  flat and hide the rider. Hit effects are light, and water is a flat
  ribbon.
- *Evidence:* `C/p-whirl.png`, `C/p-race1.png`, `C/p-herd-wild.png`,
  `M/combat/boss-storm-walker-d.jpg`.

### W: Good zone, content, world

**W1 First five minutes: 5**
- *Strength:* The hook is right for the zone: a lent mare, then
  driving 12 sheep over the ford into a corral, with the assist
  keeping it easy. Talk cameras and a clean quest tracker carry the
  story.
- *Weakness:* The camera starts facing away from Marat, and the
  tracker just says "Here". Mounting the lent mare took about 1.5
  minutes: she wandered, and the prompt flickered between Mount and
  Whistle. The corral fills with no fanfare.
- *Evidence:* `C/p-start-1.png`, `C/p-marat.png`, `C/p-mounted.png`,
  `C/p-herd1.png`, `C/p-corral-done.png`; W9 table.

**W2 Zone depth: 8**
- *Strength:* This is a big zone: 44 places, 16 story chapters, 14
  side quests, 5 vistas, 15 raider hoards, 8 petroglyphs and 6 race
  medals, all tracked on the map. I rode through 30+ named places
  myself.
- *Weakness:* Much of it is spread thin across open grass, so depth
  comes as lists rather than dense pockets. Levels run to 20 rather
  than the brief's 15.
- *Evidence:* `C/d-panel-map.png` (23 %: 7/16, 29/44),
  `C/p-panel-map.png`, `C/p-ending.png` (38 places found).

**W3 Zone quests: 7**
- *Strength:* The main quest is a real 16-chapter story with varied
  verbs: herding, taming and naming a stallion, a race, an eagle hunt,
  moving the camp up and down the mountain with the herd, a feast,
  then a barrow. The bot cleared every step to the Khan with 0
  deaths.
- *Weakness:* The steps are very short (many 5–30 s), so the story
  rushes. The quest level often sits one above the player's. I did
  not play any of the 14 side quests.
- *Evidence:* B1/B3 step tables, `C/p-naming.png`, `C/p-pitched.png`,
  `C/p-panel-quests.png`.

**W4 Zone enemies: 7**
- *Strength:* There are 38 enemies in seven families (wolves, boars,
  raiders, leopards, balbal stones, ghost riders, barrow wights), each
  with a rare and an elite. I fought wolves, leopards, raiders, the
  rare Smoke-on-the-Rocks, Shora, balbal warriors and wights.
- *Weakness:* Early wolves are level 1 for 8 minutes and die in 4–10
  seconds. Many foes are hidden in tall grass by design and are hard
  to read.
- *Evidence:* `C/l-rare.png`, `C/l-death.png`, `C/p-foot-wolf.png`,
  `S/src/game/data/spawns.ts`, `C/sheet-combat-d.jpg`.

**W5 Special bosses: 8**
- *Strength:* I played the Altyn Khan by hand. A sleeper wakes in a
  gold chamber with a line of verse, bursts out of the mound and
  flees on a golden horse, so phase 2 is a gallop chase across the
  steppe before the end. Storm Walker, the Guardian of the Vault and
  named elites (Karabas, Kara Bek, the Captain) fill the bands.
- *Weakness:* The boss is easy: about 5 minutes and 2 flasks, with a
  flask healing 100 %. The chase phase sits at the same health
  (59 %) until you catch him, which reads as a stall.
- *Evidence:* `C/p-khan-cine.png`, `C/p-khan-2.png`, `C/p-khan-5.png`,
  `C/p-khan-6.png`, `C/p-khan-gallop.png`, B3 (Storm Walker 50 s).

**W6 Combat activities: 6**
- *Strength:* There is a bounty board, kokpar, raider hoards, timed
  happenings (a raider stampede) and night spawns that change after
  story flags.
- *Weakness:* I did not play the bounty board, kokpar or a hoard, so
  this is capped. The media itself notes kokpar was never won by its
  script.
- *Evidence:* `M/hud/bounty-board-*.jpg`, `S/src/game/data/spawns.ts`,
  `M/README.md`.

**W7 Non-combat activities: 8**
- *Strength:* I played the sheep drive, wild-herd taming with a lean
  meter, naming the stallion, the 22-gate Sky Circuit race (bronze,
  88.8 s), a courier ride (bronze, 51.7 s), and pitching the yurt and
  resting by the fire. These are the heart of the zone and all
  worked.
- *Weakness:* Races start from a prompt you can hit by accident, and
  the horse stayed at a canter in the race with sprint held. Gold
  (60 s) felt out of reach.
- *Evidence:* `C/p-herd1.png`, `C/p-tame1.png`, `C/p-naming.png`,
  `C/p-race1.png`, `C/p-move2.png`, `C/p-pitched.png`.

**W8 Exploring pays: 6**
- *Strength:* Riding off-road pays in "Discovered" toasts with XP,
  vistas, petroglyphs and hoards counted on the map. Rare foes drop
  named trophies (Smoke Leopard's Pelt, Captain's Stone Face).
- *Weakness:* I found no hoard or petroglyph by chance in 15 minutes.
  Most rewards are a toast plus XP, not a sight or a cache.
- *Evidence:* `C/d-panel-bag.png`, `C/p-panel-map.png`,
  `C/p-wolf1.png`.

**W9 Density and flow: 7**
- *Strength:* About 19 notices in 15.5 minutes (mean about 50 s), one
  interaction a minute, and three set pieces (the ford drive, the
  taming stampede and the race).
- *Weakness:* The worst gap, about 2.5 minutes, is the mount friction
  at the start. Night falls at 10 minutes and dims the climb.
- *Evidence:* W9 table below.

**W10 Built well: 6**
- *Strength:* Roads join the camps, the passes and the plateau, and
  the map draws them. The camp moves up and down the mountain with
  the story.
- *Weakness:* The bot stuck against a cliff on the Coiling Dragon at
  554 of 585 m. The barrow's chasm span has a gap you must jump with
  no tell, and each fall costs 25 % HP and sends you back. The
  camp's many NPC prompts crowd out "Get down" and "Pitch your yurt".
- *Evidence:* `C/p-moveup-stuck.png`, B2, `C/p-chasm.png`,
  `C/p-nogetdown.png`.

**W11 Happenings: 5**
- *Strength:* The source has timed happenings (a raider stampede on
  the herd range), a storm that masses before its chapter, and night
  spawns.
- *Weakness:* In my play no happening fired with a timer and a fail
  branch, only the storm clouds. Not seen enough to score higher.
- *Evidence:* `C/p-wolves2a.png`, `S/src/game/data/spawns.ts`
  (`hap_stampede`).

**W12 Pillars and signature moment: 8**
- *Strength:* The pillar is clear and played: the horse. You herd,
  tame a stallion out of a stampede of about 100, name him, race him,
  and ride down a golden Khan. The ending card even names your horse.
- *Weakness:* Combat is not a pillar and feels bolted on beside the
  riding.
- *Evidence:* `C/p-tame1.png`, `C/p-naming.png`, `C/p-khan-6.png`,
  `C/p-ending.png`.

### M: Good and fun MMO

**M1 Alive: 6**
- *Strength:* Horse herds graze and stampede, the clan moves camp
  with you, rivals ride the races, and NPC and horse lines tick in a
  corner ("Taiburyl turns his head: a tune, there.").
- *Weakness:* There are no other players and little visible NPC
  routine; NPCs mostly stand at their posts.
- *Evidence:* `C/p-herd-wild.png`, `C/d-explore.png`,
  `C/p-pitched.png`.

**M2 Levels and con colours: 6**
- *Strength:* Levels 1–20 come from kills and quests. Nameplates and
  the boss bar show each foe's level, and later stones (L10) clearly
  outclass a level-3 rider.
- *Weakness:* Early bands are flat (level 1 wolves for 8 minutes),
  and the quest level keeps leading the player by one. Con colours
  are not obvious.
- *Evidence:* `C/l-death.png`, `C/d-fight.png`, B1 notes.

**M3 Hub: 7**
- *Strength:* Aq Bulaq camp has the elders, the healer's yurt, a
  trader (Temirkhan), a bounty board and a fire to rest by until
  dawn, midday, dusk or night. The camp is pitched again at the high
  camp.
- *Weakness:* Prompts for every NPC overlap at the camp and hide the
  one you want.
- *Evidence:* `C/p-pitched.png`, `C/p-sarybai-talk.png`,
  `M/hud/shop-*.jpg`.

**M4 Quests, chat and shops as systems: 6**
- *Strength:* Accepting, tracking and handing in quests works. The
  trader buys and sells, and the dialogue offers activities from the
  NPC.
- *Weakness:* There is no player chat; `chat` is only ambient NPC
  lines. The dialogue lists activities before Farewell, which twice
  started a ride I did not want.
- *Evidence:* `C/p-talk1.png`, `C/p-move2.png`, `M/hud/shop-*.jpg`,
  `S/src/play/game.ts` (`chatWorld`).

**M5 Loot and economy: 6**
- *Strength:* There is a currency (tenge, 419 at chapter 10), gear in
  nine slots with rarity-coloured names, trophies and materials, and
  a shop to spend at.
- *Weakness:* The sink is weak: one flask heals 100 %, and I never
  needed to buy. Many bag items are vendor fodder with no clear use.
- *Evidence:* `C/d-panel-bag.png`, `C/p-panel-bag.png`.

**M6 Core loop: 6**
- *Strength:* Fight, gain levels and gear, and ride further: the loop
  holds from level 1 to 20 in about 52 minutes of game time.
- *Weakness:* Because the fights are so easy, getting stronger rarely
  matters, and the loop is carried by the story steps.
- *Evidence:* B1/B3 tables (0 deaths), W9 log.

**M7 Combat is fun: 5**
- *Strength:* Mounted sabre passes and the whirlwind feel good, and
  telegraph arcs and an off-screen warning are there. The Khan's
  chase is the best fight.
- *Weakness:* It is too easy. At level 3, a level-9 rare and two
  level-10 stones took me to 20 HP but never killed me. Most fights
  end in seconds and the bot never died in about 50 minutes.
- *Evidence:* `C/l-death2.png`, `C/p-whirl.png`, `C/p-khan-5.png`,
  B1/B3.

**M8 Movement and mounts: 7**
- *Strength:* Riding is the best system: gaits with Burst and Ease,
  a whistle that brings the horse from 30 m in about 4 s, taming, and
  gallop races. Climbing on foot and jumping work.
- *Weakness:* Mounting is fiddly. The "taken on the run" step failed
  at night: the horse came at a walk or stopped 8 m off. At the race
  start the Sky Circuit prompt replaces "Get down", so you can't
  dismount there.
- *Evidence:* `C/p-mounted.png`, `C/p-takenrun.png`,
  `C/p-whistle.png`, `C/p-nogetdown.png`.

**M9 Camera (D35): 6**
- *Strength:* On foot, drawing the bow goes to true first person with
  arms and a crosshair. The settings have a right-click aim toggle.
- *Weakness:* In the saddle the drawn bow stays over the shoulder in
  third person, a miss against D35. On a horse archer's steppe that
  is the main case.
- *Evidence:* `C/d-bow-foot.png`, `C/d-bow-mounted.png`,
  `C/p-panel-pause.png`.

**M10 Audio: 7 (coverage; the sound itself is ?)**
- *Strength:* The music is synthesised per place, time and fight:
  explore day, dusk and night, camp, valley, combat, boss, dungeon,
  gallop, storm, gold, victory and title, with dombra, kobyz, jaw harp
  and flute voices. There are about 50 named SFX and a ride layer.
- *Weakness:* Everything is procedural, with no recorded audio. I
  could not hear it.
- *Evidence:* `S/src/audio/music.ts`, `S/src/audio/synth/`,
  `S/src/audio/ride.ts`.

**M11 World systems and return: 7**
- *Strength:* Day and night change the spawns (stones wake at dusk),
  there is weather, resting by the fire picks the hour, story flags
  rewrite the field spawns, and "Keep riding" after the end leaves
  medals, hoards and side quests to chase.
- *Weakness:* The day is short enough to feel arbitrary. There is no
  clear daily or repeatable hook beyond the bounty board.
- *Evidence:* `C/p-pitched.png`, `C/l-stones-night.png`,
  `C/p-ending.png`, `S/src/game/data/spawns.ts`.

**M12 Verdict: 6**
- *Strength:* After the Khan I would ride another zone like this for
  the horse alone. Taming and the chase stick.
- *Weakness:* I would not for the combat, and the story's rush
  through short steps leaves little to master.
- *Evidence:* The whole play log.

### A: Well animated, well detailed

**A1 Hero model: 6**
- *Strength:* A clear Kazakh rider: a long braid, a fur kalpak with
  an owl-feather plume, a long coat, a belt and a sash. Gear swaps
  show on the body.
- *Weakness:* The shapes are simple, with tube arms and mitten hands
  (very visible in the first-person bow view).
- *Evidence:* `C/d-wheel.png`, `C/d-bow-foot.png`, `C/p-khan-5.png`.

**A2 Hero motion: 5**
- *Strength:* Walk, run, jump and the mounted seat at each gait read
  correctly.
- *Weakness:* Turns and stops are abrupt, and the on-foot run is
  stiff. I saw no special landing or slope motion.
- *Evidence:* `C/p-climb.png`, `C/p-khan-5.png`, `C/l-explore.png`.

**A3 Combat animations: 5**
- *Strength:* There is an overhead axe raise, a whirlwind spin and
  sabre passes from the saddle.
- *Weakness:* The swings lack weight and the hits have little
  reaction. The mounted bow draw does not show the bow in the hands.
- *Evidence:* `C/p-khan-5.png`, `C/p-whirl.png`,
  `C/d-bow-mounted.png`.

**A4 Enemy models: 6**
- *Strength:* The Khan in red and gold on a golden horse, the
  translucent ghost riders, and the balbal stone warriors are on
  style and distinct.
- *Weakness:* Wolves and leopards are small and simple, and raiders
  are re-coloured riders.
- *Evidence:* `C/p-khan-2.png`, `C/p-khan-6.png`, `C/l-death.png`,
  `C/d-fight.png`.

**A5 Enemy animations: 5**
- *Strength:* Foes telegraph, gallop and flee. The Khan rears and
  draws on the run.
- *Weakness:* Hit reactions and deaths are slight, and the stone
  warriors stand stiff.
- *Evidence:* `C/p-khan-5.png`, `C/l-death.png`, `C/sheet-combat-d.jpg`.

**A6 NPC models: 6**
- *Strength:* The elders and herders have distinct robes and hats and
  read as people of the place.
- *Weakness:* There is a shared body underneath with plain faces.
- *Evidence:* `C/p-talk1.png`, `C/p-sarybai-talk.png`.

**A7 NPC animations: 5**
- *Strength:* NPCs have talk cameras with idle and gesture.
- *Weakness:* There are few routines or reactions; most NPCs wait in
  place.
- *Evidence:* `C/p-talk1.png`, `C/p-erbol.png`.

**A8 Mounts and creatures: 7**
- *Strength:* The horses are the best assets: dappled coats, beaded
  bridles and saddle cloths, gaits, and herds of about 100 running
  together. The eagle perches and follows.
- *Weakness:* Up close the manes and tails are flat cards. The media
  notes the eagle in flight was not shot.
- *Evidence:* `C/d-wheel.png`, `C/p-herd-wild.png`, `C/p-tame1.png`,
  `C/d-bow-mounted.png`.

### U: UI and HUD well designed

**U1 Title screen: 7**
- *Strength:* A live 3D steppe scene sits behind a clean title card
  with RIDE OUT and CREDITS, and it sets the tone.
- *Weakness:* It is plain beyond that: no save slots or settings on
  the card.
- *Evidence:* `C/p-title.png`.

**U2 Loading screen: 5**
- *Strength:* A flat vector illustration of the steppe with a quote.
- *Weakness:* It is simple and brief, not a detailed piece worth
  looking at.
- *Evidence:* `C/p-load-early.png`.

**U3 HUD: 6**
- *Strength:* While exploring, the HUD is light: a quest line at the
  top, the gait diamonds, and a few context buttons that change for
  riding, foot, aim and boss.
- *Weakness:* In fights it piles up across the middle: a New Skill
  banner, NPC subtitles, the horse line, the HP bar, the quest and a
  prompt, all overlapping. Camp prompts stack.
- *Evidence:* `C/p-wolves2b.png`, `C/p-khan-6.png`, `C/l-explore.png`.

**U4 Phone HUD: ? (emulated layout only)**
- *Notes:* In portrait the fight cluster is 5–6 thumb buttons plus
  flask and weapon diamonds, with one large primary (about 170 px of
  874). In landscape (874×402) it is the same slots on the right, with
  the primary about 21 % of the height. That is within the budget of
  seven. The labels sit beside the buttons ("BURST", "GUARD"). The
  "Get down" pill sits mid-right in landscape. In one portrait frame
  the touch layout showed key glyphs (E, Q, Shift, LMB) before a
  relayout.
- *Evidence:* `C/p-khan-5.png`, `C/p-khan-6.png`, `C/l-explore.png`,
  `C/p-moveup-stuck.png`.

**U5 Desktop HUD: 6**
- *Strength:* There is a key-labelled action bar (LMB, 1, RMB, V,
  Space, Q, F), a boss bar, an HP bar and a minimap on foot. It is
  tidy and the same system as the phone.
- *Weakness:* It is not a full MMO HUD: there is no chat, party or
  buff row. In the saddle the bar vanishes while exploring.
- *Evidence:* `C/d-wheel.png`, `C/d-fight.png`, `C/d-explore.png`.

**U6 Minimap: 5**
- *Strength:* A painted minimap with roads, the player arrow and a
  clock.
- *Weakness:* Early on its lower half is flat grey-green. Underground
  it still shows the surface, and it is missing in the saddle on
  desktop.
- *Evidence:* `C/p-start-1.png`, `C/p-barrow-1.png`, `C/d-wheel.png`,
  `C/d-explore.png`.

**U7 Zone map: 8 (cap 8)**
- *Strength:* A painted map with relief, roads, rivers and named
  places, a legend (quest, you, camp and people, dangers, vistas),
  tap-to-pin, and a completion panel. You can plan a route on it.
- *Weakness:* Undiscovered places are not hinted, and the camp's
  pins cluster.
- *Evidence:* `C/d-panel-map.png`, `C/p-panel-map.png`.

**U8 Character and inventory: 7**
- *Strength:* The Saddlebags screen has nine gear slots, a stats line
  and rarity-coloured items with clear icons. The sheet has rider and
  horse tabs.
- *Weakness:* There is no compare-on-hover in my shots, and the
  materials share the grid with the gear.
- *Evidence:* `C/d-panel-bag.png`, `C/p-panel-sheet.png`,
  `C/d-panel-sheet.png`.

**U9 Quest HUD and log: 7**
- *Strength:* The tracker gives the chapter, the step text, a count
  and the distance, with a quest mark in the world. The journal has
  Tales, Song and Lessons.
- *Weakness:* Some steps mislead: "Here" at the start, and the Rim
  line naming "the whole valley below" on a hillside.
- *Evidence:* `C/l-explore.png`, `C/p-panel-quests.png`,
  `C/p-climb.png`.

**U10 Chat and shop: 4**
- *Strength:* The trader has a buy and sell screen in the game's
  style.
- *Weakness:* There is no chat UI at all; NPC lines are subtitles
  only. The shop is reached only through dialogue.
- *Evidence:* `M/hud/shop-*.jpg`, `S/src/play/game.ts`.

**U11 Hints once, no dev chrome: 6**
- *Strength:* There is no debug chrome for players. Prompts are
  contextual and New Skill banners teach as you go.
- *Weakness:* The banners and prompts repeat and stack mid-screen.
  Key glyphs appeared on the touch layout in one frame.
- *Evidence:* `C/p-wolves2b.png`, `C/p-moveup-stuck.png`.

### P: Polished, no slop

**P1 No placeholder: 6**
- *Strength:* There are no grey boxes, grid floors or stand-in
  models.
- *Weakness:* The flat-shaded block cliffs, the one-texture barrow
  walls and the plain glowing columns for gates and finds look
  unfinished.
- *Evidence:* `C/d-fight.png`, `C/p-barrow-2.png`, `C/p-race1.png`.

**P2 No slop: 6**
- *Strength:* One style holds across camps, people and horses.
- *Weakness:* The cliffs clash with the painted grass, and the
  crowded prompts and banners are a half-done corner.
- *Evidence:* `C/d-fight.png`, `C/p-wolves2b.png`,
  `C/p-nogetdown.png`.

**P3 360° polish: 5**
- *Strength:* The camps and the gold chamber hold up turning round.
- *Weakness:* Turning on the passes shows box rocks, and the camera
  clips into them.
- *Evidence:* `C/p-moveup-stuck.png`, `C/l-leopard.png`, B1/B3 lens.

**P4 Physics: 5**
- *Strength:* No body stretched or passed through another in 104,842
  frames, and horse and rider sit together.
- *Weakness:* The camera goes into cliffs, the bot wedged on a
  cliff, and the chasm fall loop costs 25 % HP each time with no
  tell.
- *Evidence:* B1 "stretch ok" and "bodies ok" lines, B2,
  `C/p-chasm.png`.

**P5 Stability: 6**
- *Strength:* No crash or error in about 1.5 hours of hand and bot
  play, and the save loaded every time.
- *Weakness:* The "taken on the run" step failed at night. The bot
  blocked twice (at the elder's prompt and on a cliff), though both
  went through by hand. "Sky Circuit" stole the dismount prompt.
- *Evidence:* B1, B2, `C/p-takenrun.png`, `C/p-nogetdown.png`.

**P6 Frame rate: ?**
- *Notes:* Headless Chromium read 20–30 fps at 402×874 and
  1440×900, with no perf overlay. That is not a phone measure.
- *Evidence:* the `fps` field in my status polls.

**P7 Done check: 7**
- *Strength:* The run from a fresh save works in segments. I played
  to level 3 by hand, the room's bot carried chapters 3–15 and on to
  the Khan's gate, and I beat the Khan by hand to a real "zone
  complete" card ("The steppe is quiet", with stats and Keep Riding).
- *Weakness:* It was not one unbroken run: later segments started
  from saves. I could not make the hero die (death and restart not
  seen by me); the room's media has the "You have fallen" screen.
- *Evidence:* `C/p-ending.png`, `C/p-khan-7.png`, B1, B3,
  `M/hud/fallen-*.jpg`.

## W9 timings

Hand play, phone portrait, fresh save, game clock (tool pauses out).

| Time  | Notice                                     |
|-------|--------------------------------------------|
| 0:00  | The ford and the valley view               |
| 0:40  | Marat (first NPC)                          |
| 3:30  | Künes Bridge and the ford                  |
| 4:10  | Aq Bulaq Camp                              |
| 5:00  | The corral (sheep drive set piece)         |
| 5:30  | Sarybai, the sabre                         |
| 6:00  | Healer's Yurt discovered                   |
| 6:30  | Storm clouds mass                          |
| 7:00  | Field of Kings                             |
| 7:30  | Kokpar Field                               |
| 8:00  | Wolf Meadows, tall grass                   |
| 9:00  | Erbol                                      |
| 10:30 | Coiling Dragon climb, nightfall            |
| 10:50 | Rim of the Sky                             |
| 11:00 | Sky Grasslands                             |
| 11:10 | The Running Ground, Kozhakhmet             |
| 11:40 | Wild herd                                  |
| 12:40 | Tengri's Table, stampede taming            |
| 14:00 | Sky Circuit race and rivals                |

| Measure                  | Value                                |
|--------------------------|--------------------------------------|
| Notices                  | 19 in 15.5 min                       |
| Mean gap                 | about 50 s                           |
| Longest gap              | about 2.5 min (1:00–3:30, mounting)  |
| Interactions             | about 15 (one a minute)              |
| Set pieces               | ford drive, taming stampede, race    |
| Level at 15 min          | 3                                    |

## Top five strengths

1. **The horse is the game.** Herding, taming from a stampede, naming,
   racing and the whistle all work and feel of the place
   (`C/p-tame1.png`, `C/p-naming.png`, `C/p-race1.png`).
2. **The Altyn Khan is a real finale.** A gold chamber wakes, then a
   gallop chase across the steppe, then a zone-complete card that
   names your horse (`C/p-khan-6.png`, `C/p-ending.png`).
3. **Depth:** 16 chapters, 44 places, 38 enemies in seven families
   with rares and elites, 6 races, and a map that tracks it all
   (`C/d-panel-map.png`).
4. **A coherent look** with strong skies, camps and vistas, and a
   live title scene (`C/p-title.png`, `C/p-sky-night.png`).
5. **A story that moves the world:** the camp moves up and down the
   mountain, spawns change with flags and night, and the bot finishes
   it with 0 deaths (B1, B3).

## Top ten gaps (ranked by what fixing them adds to W and M)

1. **Combat has no teeth.** I could not die at level 3 against level
   9–10 foes, and a flask heals 100 %. Add real pressure, cap flask
   heals and make the bands bite (M7, M6, W4).
2. **The bow in the saddle stays third person** and shows no bow:
   make the mounted draw first person or a true over-the-bow view per
   D35 (M9, A3).
3. **The first five minutes:** start facing Marat, make mounting the
   lent mare instant, and add a beat when the corral fills (W1, W9).
4. **Prompt priority:** "Get down", "Pitch your yurt" and the race
   prompt fight NPC talk prompts. Give the dismount a fixed slot and
   never let a race start from a stray tap (M8, M4, P5).
5. **"Taken on the run" at night:** the horse walks in or stops 8 m
   off, so the step stalls. Fix the whistle approach for night or the
   herd pull (M8, P5).
6. **Camera into cliffs and yurts** (hundreds of lens frames) and a
   cliff that wedges riders on the Coiling Dragon (G4, P3, P4, W10).
7. **Happenings and combat activities** were not met in 15 minutes.
   Bring a timed raid or bounty into the first session (W6, W11).
8. **Rock and barrow art:** the block cliffs, the flat brick barrow
   and the light-column gates and finds (G2, P1, P2).
9. **No chat** and a thin desktop HUD for an MMO: add a light chat
   icon and panel, and keep the minimap in the saddle (U10, U5, U6).
10. **The chasm span:** give the gap a tell or a rail, and don't
    charge 25 % HP per fall (W10, P4).

## Fix first

- No P criterion scored 0–2.
- **Broken mechanics:**
  - "Taken on the run" stalls at night: the horse arrives at a walk
    or stops short, and the prompt never shows.
  - The Sky Circuit prompt replaces "Get down" near the race start,
    so you cannot dismount there.
  - Dialogue lists activities before Farewell, so a quick pick starts
    a race or a courier ride.
  - The minimap shows the surface underground in the barrow.

## Verdict

Nalati is a real zone with a clear soul. It is the steppe on
horseback, with a long story that moves the clan up and down the
mountain, horses you herd, tame, name and race, and a golden Khan you
ride down across the grass for the finale. As a horse game it is at
the bar in places, and the content is deep. As an MMO zone it falls
short on fights: they are trivially easy and potions heal everything,
so the core loop of getting stronger never matters. The mounted bow
misses D35, the first five minutes fumble the mount and the facing,
and the cliffs, prompts and camera clipping show where the polish
stops. Make combat bite, fix the saddle bow and the first minutes,
and finish the rocks, and it would move from decent to solid.

```json
{"zone":"Nalati","side":"cleanroom","sha":"08bc26a5523cfcd8e3a98497c584637227e9974e","author":"opus","scores":{"G1":7,"G2":6,"G3":7,"G4":5,"G5":7,"G6":6,"W1":5,"W2":8,"W3":7,"W4":7,"W5":8,"W6":6,"W7":8,"W8":6,"W9":7,"W10":6,"W11":5,"W12":8,"M1":6,"M2":6,"M3":7,"M4":6,"M5":6,"M6":6,"M7":5,"M8":7,"M9":6,"M10":7,"M11":7,"M12":6,"A1":6,"A2":5,"A3":5,"A4":6,"A5":5,"A6":6,"A7":5,"A8":7,"U1":7,"U2":5,"U3":6,"U4":null,"U5":6,"U6":5,"U7":8,"U8":7,"U9":7,"U10":4,"U11":6,"P1":6,"P2":6,"P3":5,"P4":5,"P5":6,"P6":null,"P7":7}}
```
