# Cratefall, cleanroom, round 4: blind review (opus)

> Written by: Claude

- Zone Cratefall, side cleanroom, prepared source of the V4 build
- SHA c4a1ff89e1abd96fb2e59e4c7a4dff92198f0817
- Author opus, date 2026-12-27
- Launch:
  `node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 5512 --strictPort`
  from the prepared source. It worked.
- Bot: the zone's own story bot on the XP ×4 slot. It worked, exit 0.
- Captures: `tmp/zone-review/cratefall-r4-cleanroom-opus/shots/`. Below,
  `59f0` means `shots/59f0.jpg`, `bot 0040` means `shots/bot/0040.jpg`,
  and `botrun` means `botrun/summary.txt` beside `shots/`.
- I met no score of this zone anywhere.

## How far I played, and by what means

**Unaided, normal save, by hand.** Level 1 to 4 and about 30 minutes of
game clock: the opening, the first three main jobs, the Gatecrasher
elite, a supply drop, a rare, the shop, both boards, fast travel, the
horse, the hoverboard and six western courses. Main quest 4 of 13 is
where my unaided story stops.

**The bot, XP ×4 slot.** The whole story from an empty save: 13 main
jobs, 12 films, Titan down at 34m45s, completion card at 35m51s, level
20, 149 kills, no deaths. I watched it through its stills.

**By hand on the bot's finished L20 save.** What is left after the
ending, both side dungeons to the end, and four clock repairs of five.

**By hand from the zone's own dev checkpoints.** These forge the level,
the gear and the quest state; the play after them is normal.

| Fight                | Hero level | Result by hand            |
|----------------------|------------|---------------------------|
| Gatecrasher          | 3, unaided | won                       |
| Big Pallet           | 7          | won, about 100 s          |
| Plumb Line Prime     | 9          | lost at 1,350 of 3,400 HP |
| Shift Boss Slag      | 14 and 16  | lost twice                |
| Rivet Row camp       | 15         | fought                    |
| Arc Field camp       | 18         | lost to a rare            |
| Vault, middle room   | 10 and 13  | lost, then passed         |
| Vault Warden         | 13 and 18  | lost, then won at 18      |
| Crate Titan          | 20         | reached phase 2, lost ×3  |

**Debug tools.** I skipped the Vault's Ascent room by setting its saved
flag. I teleported to the zipline's top deck and to the stills `bb5*`
and `ck*`.

**Deviations and limits**

- I drove a headless Chrome over its debug port, because other lanes'
  browser commands closed mine twice. The Mac rebooted once mid-review.
  The opening was played three times; the W9 clock is from the last
  unbroken fresh run.
- Most stills are at medium quality in portrait. `bb1a`, `bb5*` and
  `ck*` are at high.
- I didn't beat the Titan by hand, and I didn't shoot the title in
  landscape.
- One load logged that the world kit had failed to fetch and stand-ins
  were built. Most likely my own reload cut the download off. A clean
  load logged nothing and showed the same rocks (`ck1`, `ck2`).
- Desktop stills `bb5*` and `ck*` show the touch HUD because my tool had
  left touch on. U5 is scored from `y2a` and `y3*`.

## Scores

| Category                | Score | `?` |
|-------------------------|------:|----:|
| G Graphics              | 7.50  | 0   |
| W Zone and content      | 7.83  | 0   |
| M Good and fun MMO      | 7.25  | 0   |
| A Animated and detailed | 7.25  | 0   |
| U UI and HUD            | 7.40  | 1   |
| P Polished, no slop     | 6.17  | 1   |
| **Overall**             | **7.23** | **2** |

## G: Graphics

### G1 · Look and feel · 8

Strength: A brass-and-timber freight town under sharp blue peaks, with
its own signs, lamps and machines. It holds from the title through dusk,
night and rain, and the Titan and cage-lift views are real wows.

Weakness: The style breaks where the red Heights rocks stand next to the
painted cliffs. Up close the ground and rock lose the finish the wide
shots promise.

Evidence: `01-title`, `03a`, `ck5`, `64w1`, `r2a`, `l6b`, `ck1`.

### G2 · Detail of the zone · 7

Strength: The town and the Docks are densely dressed: bunting, planters,
crates, working cranes, lit windows. The side dungeons have their own
machines, gauges and lamps.

Weakness: Cliff and wall textures blur or stretch at arm's length. Some
ground is noisy speckle, and Rivet Row has flat teal boards that look
unfinished.

Evidence: `ck3`, `t1a`, `g6a`, `28a`, `99b`, `w2f0`, `y1a`.

### G3 · Light and image · 8

Strength: Dusk, lamplit night and wet paving each change the mood of the
same street. Haze layers the peaks, and the supply beam reads against
any sky.

Weakness: Night fields and rain on dark stone go murky, and unlit rock
faces turn flat. The timber zipline decks are almost black in daylight.

Evidence: `61b`, `64w1`, `80a`, `91a`, `ck4`, `bb5d`.

### G4 · Composition · 6

Strength: Gates, towers and chimneys are placed to be seen down the
roads, and the zipline and the cages frame the zone well. Elite and boss
entries pull the camera back.

Weakness: The camera is the weak part. Near walls and in arena corners
it drops to a top-down view, sits against the hero's back or goes inside
geometry, often mid-fight.

Evidence: `bb4b`, `l6b`, `r2a`, `12e`, `59f0`, `q3f6`, `q5f1`,
`bot 0144`, `bot 0179`.

### G5 · Biomes look distinct · 8

Strength: Crate Fields, Docks, Plumb Heights, Slagworks, Rivet Row and
Arc Field each have their own ground, skyline and light. I could name
each from one still.

Weakness: Rivet Row is the least dressed. The middle bands share the
same grey-brown ground.

Evidence: `38b`, `t1a`, `u2a`, `v2f0`, `w2a`, `y2a`.

### G6 · Effects · 8

Strength: Hits, sparks, plate cracks, lasers and shock rings are bold
and match the style. Rain rings on the ground, the falling crate and its
beam all work.

Weakness: In big fights the effects, damage numbers and labels pile up
over the target. One load drew glitch bars across the ground.

Evidence: `59f4`, `u4f1`, `q6f1`, `99c`, `29a`, `v2f1`, `r1b`.

## W: Good zone, good content, good world

### W1 · First five minutes · 8

Strength: Control in 8 seconds, crate 412 walks off at 22, the first
fight is at 30 and the first payoff at 60. A crate falls from the sky
two minutes in.

Weakness: Three jobs, a tour and bounties arrive almost together. With
the films watched, the start is slower and very full of text.

Evidence: `02a`, `09b`, `13_0`, `24x`, W9 table.

### W2 · Zone depth · 9

Strength: Six level bands, a town, a course district, the Training
Vault, two side dungeons and a Titan arena. The side dungeons are not
filler: one is a working canal lock, the other a crane, a climb and a
boss.

Weakness: The side dungeons stay at levels 6 and 9, so they were trivial
at L20. The later bands lean on camps more than places.

Evidence: `33map`, `g7a`, `h2f4`, `k1a`, `l5f5`, `botrun`.

### W3 · Zone quests · 8

Strength: "Last Shift" is a 13-job story about a missing crate with a
clear reason, 12 films and a real ending. The jobs vary: scope nests,
relight relays, work a lock, power a jack.

Weakness: Levels gate the story hard; I met a wall at main jobs 4 and 5.
Mind Your Aim cost me about 100 seconds because its practice sleds steal
the target.

Evidence: `36a`, `54a`, `30b`, `63b`, `66a`, `68c`, `bot 0206`,
`bot 0397`.

### W4 · Zone enemies · 8

Strength: Each band adds kinds with their own tell and counter: mites,
Pallet Jacks, laser linemen, plated furnace workers, welders, sentries.
Rares have their own trick, such as the Riveter's drum.

Weakness: The late bands are tanky, so a long fight repeats the same
answer. The rail rifle's targets mostly stand and shoot.

Evidence: `13_2`, `45x`, `t1f3`, `u4f1`, `v5f0`, `w2f0`, `y2f0`.

### W5 · Special bosses · 8

Strength: The Warden is a proper exam: shield, quake, rings, drones,
then lamps struck in order. The Titan is huge, with a fist to break, a
jack to power and crew in the arena; Old Barnacle and the Counterweight
each have one good idea.

Weakness: The Warden stuck on a pillar for over 110 seconds in one try.
Losing to the Titan resets it to full health and phase 1, a long repeat.

Evidence: `q6f1`, `q6f2`, `r1a`, `r3f0`, `r6f2`, `s1f0`, `h2f4`, `l5f5`,
`q3f6`, `q3f14`, `bot 0339`.

### W6 · Combat activities · 8

Strength: I played supply drops, job boards, camps, a rare hunt, Vault
waves, Roll Drill and lock waves, and they feel different. Roll Drill
can be failed and teaches dodging.

Weakness: The Shifts replays and the Gauntlet I only saw through menus
and the bot. Board jobs are mostly "break N of these".

Evidence: `28f5`, `47a`, `48a`, `86a`, `87c`, `o3f0`, `h1f0`, `e2b`,
`bot 0290`.

### W7 · Non-combat activities · 8

Strength: Horse lap, hoverboard tricks, Target Rush, Physics Yard, Climb
Yard, Grapple Course and a 150 m zipline, plus the lock and crane
puzzles. The hoverboard and zipline are fun in themselves.

Weakness: The Grapple Course and Physics Yard I left unfinished: their
aim points and timing are fiddly by touch. The riding clock kept running
when I left the course.

Evidence: `74a`, `80a`, `83b`, `92b`, `97d`, `99d`, `a4c`, `bb4b`,
`bb4d`, `k2a`.

### W8 · Exploring pays · 7

Strength: 154 finds in 12 kinds, each cog with a written hint, and sets
that pay titles, scrip and a perk point. The zipline gave me a vista on
the way down.

Weakness: I found one chest of 14 and few cogs in normal play, so finds
rarely pull you off the road. The hints name a landmark but the map
doesn't help.

Evidence: `85a`, `e1c`, `e2a`, `e2c`, `bb4e`.

### W9 · Density and flow · 8

Strength: In 892 seconds I had something new every 20 to 60 seconds and
three set pieces. It ebbs: town, field, shop, elite, then dusk and a
quiet night walk.

Weakness: The first five minutes are denser than they need to be. The
practice range near minute 13 is the one flat stretch.

Evidence: W9 table; `19_0`, `24x`, `48f0`, `59f8`, `64w1`.

### W10 · Built well · 6

Strength: Roads lead somewhere, gates are named, and the Route button
draws the way. Signal posts make crossing the zone quick.

Weakness: Falling from a high bench costs the whole climb again. I
caught on walls and corners, clipped into barrels on the hoverboard, and
fast travel lands you facing the post.

Evidence: `49a`, `51t`, `64w1`, `82d`, `l2a`, `l2b`, `28a`.

### W11 · Happenings · 8

Strength: The supply drop has a beam seen across the zone, guards, a
countdown and a freighter that takes it back. Storm Drop and Storm Hour
are variants of it.

Weakness: The drop comes about every 210 seconds, so it turns into
background. It is the only regular event I met in the open.

Evidence: `24x`, `28f8`, `61b`, `29a`, `99c`, `bot 0092`, `bot 0104`.

### W12 · Pillars and signature moment · 8

Strength: Living machines, falling freight and one lost crate run
through everything. The Titan's rise and Hob ringing the bell by hand
are its own moments.

Weakness: The bell and clock payoff is behind a scrip price after the
ending. Few of the best moments happen in the first hour.

Evidence: `09b`, `r2a`, `bot 0333`, `bot 0415`, `bot 0421`, `e2d`,
`bb3e`.

## M: Good and fun MMO

### M1 · Feels alive like an MMO · 7

Strength: Townsfolk walk and react, named adventurers turn up at drops,
chat runs and answers you, and the drop happens without you.

Weakness: The adventurers are few and the chat lines are short stock
phrases. Some greetings repeat word for word.

Evidence: `29a`, `34chat`, `54a`, `ck5`, `73b`, `e1b`.

### M2 · Levels and bands · 7

Strength: Bands are signed at their gates and on the map, names carry
levels, and "!" givers show in town. Kills, jobs and boards all pay.

Weakness: The late curve is steep: level 18 needs 120,380 XP, and the
last main jobs pay 11,000 to 16,000. The zone's own pacing table adds up
to about 4.3 hours of bot play to level 20, and the bot I ran needed XP
×4.

Evidence: `ck1`, `33map`, `63b`, `b1c`, `z1f`, `botrun`.

### M3 · A hub · 8

Strength: Brasswick has quest givers, a tinker, an armourer with try-on,
a contract board, a trophy wall, a stable and a clock to repair. It is a
place worth returning to.

Weakness: Shops and boards are spread out, and several givers stand
still. Out-of-town posts have one clerk and a board each.

Evidence: `55a`, `57a`, `46a`, `ck3`, `ck6`, `bb2a`.

### M4 · Quests, chat and shops as systems · 8

Strength: I accepted, tracked, turned in, bought, sold, equipped and
used a kit without a snag. A reload mid-quest brought back place, level
and quest.

Weakness: A confirm box guards even a 12-scrip kit. The travel refusal
reads oddly: "Cannot travel now · Not in a fight".

Evidence: `42a`, `44a`, `44b`, `45a`, `43a`, `49b`, `f5t`, `f5x`.

### M5 · Loot and economy · 7

Strength: Scrip, parts, cogs, tunings and gear tiers all have a use, and
the clock is a real sink: 125, then 1,250, 9,000 and 16,500 for the
parts I saw. New armour shows on the hero.

Weakness: After the story I was 13,667 scrip short of the fourth clock
part, so the last repairs are a grind. The clock face showed no change
after a payment that I could see.

Evidence: `bb2a`, `bb3a`, `bb3e`, `90a`, `57a`, `e2c`.

### M6 · Core loop · 7

Strength: Fight, hand in, upgrade, go harder works well in the first
four levels, and my 15 minutes ended on an elite kill and a level.

Weakness: From mid-game the loop slows into camps for XP. Failing the
Titan or a Vault room pays nothing for the time.

Evidence: `60f0`, `45a`, `63b`, `o5a`, `s2x`, W9 table.

### M7 · Combat is fun · 7

Strength: Wind-ups glow, rolls and counters have clear windows, and an
arrow warns of attackers off screen. Laser lock with "Get behind cover"
and "Strike the glowing fist" say exactly what to do.

Weakness: Auto-target picks the wrong thing, worst with the pike. In the
Vault an attacker sat behind the camera, and the level gap decides more
than skill in the late bands.

Evidence: `59f4`, `t1f6`, `u4f1`, `r6f2`, `66a`, `o4f3`, `v5x`.

### M8 · Movement and mounts · 7

Strength: Running, rolling and jumping respond well. The horse is quick,
the hoverboard has a trick set with scores, and the zipline swings the
hero properly.

Weakness: Climbing is slow and a slip costs a lot. The grapple is hard
to line up on a phone, and the board clips into props.

Evidence: `80a`, `83a`, `83b`, `bb4c`, `99d`, `a3b`, `l2a`, `82d`.

### M9 · Camera controls · 7

Strength: Bow, crossbow and rail rifle go to first person when drawn,
and V switches views. On desktop right-click aim is a toggle, as asked.

Weakness: There is no jump in first person. In tight rooms I had to
fight the view as well as the enemy; the collision itself is scored in
G4 and P4.

Evidence: `91a`, `bot 0074`, `z1a`, `z1e`, `z2a`, `z2b`, `z2c`.

### M10 · Audio, coverage only · 7

Strength: The build ships 14 score files, 13 foley files and 89 voice
files, and films and speech are captioned. Mounts and the zipline have
their own loops in the code.

Weakness: I can't hear it, so weight and mix are unjudged. The room's
own audio note says it uses no samples, which is out of date.

Evidence: file counts in the prepared source; captions in `02b`, `09b`.

### M11 · World systems and return · 8

Strength: Day, night, rain and storms change the zone. After the ending
there are find sets, timed Shifts with medals, overtime bosses, the
clock, contracts and two side dungeons.

Weakness: Much of the return list is a tally to fill. The two best
leftovers, the side dungeons, don't scale to your level.

Evidence: `64w1`, `91a`, `e1c`, `e2b`, `e2c`, `bb1a`, `bot 0426`.

### M12 · Verdict: another zone? · 7

Strength: Yes. The story ends properly, the boss is worth it, and the
side dungeons made me want more of that kind.

Weakness: The Titan's full reset and the late XP grind would lose some
players before the ending. I needed checkpoints to see the last bands by
hand.

Evidence: `s1f0`, `s2x`, `e2d`, `l6b`, `botrun`.

## A: Well animated, well detailed

### A1 · Main character model · 8

Strength: Rook reads at once: red scarf, blue coat, brass shoulder
plates. Armour tiers and weapons show on the body, and the 3D preview
turns them.

Weakness: The face is stiff and a bit waxy up close. Shoulder plates
look oversized from above.

Evidence: `bb1a`, `ck1`, `57a`, `90a`, `ck2`.

### A2 · Main character motion · 7

Strength: Run, roll, jump, ride, board, ladder and zipline all have
their own poses, and the scarf follows. Tricks on the board read
clearly.

Weakness: Climbing and ledge poses are plain. In one still a leg goes
through a beam as the hero steps along a wall.

Evidence: `80a`, `83b`, `bb4b`, `j4a`, `98a`, `28a`.

### A3 · Combat animations · 7

Strength: Sword and spear swings have reach and follow-through, and
staggers and breaks show in the enemy's body. The counter feels strong.

Weakness: The bow model and its draw are plain in first person. Long
fights show the same few swings.

Evidence: `59f4`, `60f0`, `t1f4`, `q6f3`, `91a`.

### A4 · Enemy models · 8

Strength: The machines are the zone's best models: loaders, plated
furnace workers, sentries, a barnacled pump boss, a shield-bearing
Warden. Silhouettes separate them at a distance.

Weakness: Some camp robots in Rivet Row and Arc Field share a build.
Labels often cover the model in a fight.

Evidence: `59f4`, `t1f3`, `v5f0`, `h2f3`, `q6f1`, `r3f0`, `v2f1`.

### A5 · Enemy animations · 8

Strength: Tells are big and readable: the plated slam, the laser aim,
the Titan planting its fist. Early machines teach one roll and one
counter each, as the build claims.

Weakness: The Warden's chase can stall on a pillar. Small robots pop
apart in much the same way.

Evidence: `t1f5`, `t1f7`, `u4f1`, `v5f0`, `r6f2`, `q3f14`.

### A6 · NPC models · 7

Strength: The speaking cast are easy to tell apart by dress, age and
tools. Close-ups hold up in talk scenes.

Weakness: Eyes are glassy and mouths look odd when open. Ordinary
townsfolk are simpler and repeat.

Evidence: `54a`, `09b`, `bot 0068`, `ck5`, `ck6`.

### A7 · NPC animations · 6

Strength: People walk the streets, turn to you and speak. The ending
gathers the cast.

Weakness: Talk is mostly a standing pose with a moving mouth. Few people
are seen doing their job.

Evidence: `54a`, `ck5`, `ck6`, `bot 0417`, `bot 0419`.

### A8 · Mounts and creatures · 7

Strength: The horse has tack, bags and a convincing gallop, and the
board leaves a clean trail. Freighter drones cross the sky all day.

Weakness: There is little animal life beyond horses. The board sinks
into barrels.

Evidence: `80a`, `80r0`, `83b`, `ck4`, `82d`.

## U: UI and HUD well designed

### U1 · Title screen · 8

Strength: A strong picture of the zone, a clear logo and one obvious
start. It works on desktop too.

Weakness: It is calm rather than striking. I didn't check it in
landscape on a phone.

Evidence: `01-title`, `y2t`.

### U2 · Loading screen · 8

Strength: It offers a small game while you wait: a crane swings crate
412 and a tap drops it on the stack. A line of zone lore and a clear
list of what is loading sit under it.

Weakness: On a fast load it is gone in seconds. I watched it on every
load but never tapped it, so how the game plays is unjudged.

Evidence: `00-load-a`, `00-load-b`.

### U3 · HUD minimal · 6

Strength: The middle stays mostly clear, health hides out of combat, and
quest text fades to one chip. Riding and boarding swap in their own
buttons.

Weakness: A fight shows nine round controls: attack, three skills, roll,
jump, kit, swap and centre. Four of them carry word labels, and boss,
quest and toast text can overlap.

Evidence: `59f4`, `80a`, `u2f0`, `bb4b`, `bot 0134`, `bot 0299`, `99d`.

### U4 · HUD on the phone · `?`

Measured in emulation only. Portrait: attack at 292,769, roll 366,822,
jump 372,759, kit 286,845, swap 353,693, Route or Center 372,626.
Landscape: attack 764,298, roll 837,352, kit 756,375. The controls
stayed put in both.

Weakness: The count is over the seven-button budget, the kit button
touches the bottom edge in portrait, and toasts clip at the left.

Evidence: `59f0`, `bb2a`, `u2f0`, `v1f0`, `27w0`.

### U5 · HUD on desktop · 7

Strength: A real desktop layout: a hotbar with keycaps, a row of menu
keys, the minimap top right and quests beneath. Keyboard and mouse
covered everything I tried.

Weakness: Quest and hotbar text is very small at 1440 × 900. The layout
only switches after a reload.

Evidence: `bb1a`, `y2a`, `y3f`, `z1f`, `z1g`.

### U6 · Minimap · 7

Strength: Round, north-marked, with roads, gates and goal arrows; the
place name shows as you enter.

Weakness: It is small on a phone, and marks for nearby shops and finds
are hard to tell apart.

Evidence: `38b`, `bb4d`, `ck5`, `y2a`.

### U7 · World map and zone map · 8

Strength: The Freight Atlas is lovely: painted districts with level
ranges, locks on closed gates, a legend, travel and an index. I planned
a route on it and Route drew it on the ground.

Weakness: The world map is mostly a picture of towns you can't visit.
Finds hints aren't pinned.

Evidence: `33map`, `34map`, `34leg`, `33world`, `y3e`, `64w1`.

### U8 · Character and inventory · 8

Strength: Pack, gear, wear, skills, traits and tunings are clearly
split, with good icons and a turning hero. Comparing and equipping took
two taps.

Weakness: There are many layers for a phone. The world keeps running
behind the panels, and a rare killed me behind the map.

Evidence: `32pack`, `88b`, `89a`, `90a`, `90b`, `z1f`, `y3a`.

### U9 · Quest HUD and log · 8

Strength: One line says the next step, the marker says which gate, and
Route shows the way. The log counts the main story and says what level
it waits for.

Weakness: Forty-one jobs make a long list. Some step text is cut off.

Evidence: `bb4b`, `64w1`, `b1c`, `z1g`, `g7c`.

### U10 · Chat and shop UI · 7

Strength: Chat is one small icon that opens filters and quick replies.
The shop has a counter, a ×5 button and a clear receipt.

Weakness: The confirm step slows cheap buys. System lines swamp the
chat.

Evidence: `34chat`, `44a`, `44b`, `45a`, `43a`, `r8b`.

### U11 · Hints once, no dev chrome · 7

Strength: Hints came once, at the moment they were needed: ranged
weapons, supply drops, laser cover. I saw no developer panels in normal
play.

Weakness: The death card once read "−1.3561280000006946 HP". Some hints
cut off or sit under other text.

Evidence: `91a`, `24x`, `u4f1`, `o4a`, `g7c`, `27w0`.

## P: Polished and detailed, no slop

### P1 · No placeholder · 7

Strength: No grey boxes, grid floors or missing models in any band I
walked.

Weakness: The flat teal boards in Rivet Row and the bare red rock faces
look like stand-ins, though they are the shipped art.

Evidence: `ck3`, `t1a`, `y1a`, `y2b`, `ck1`.

### P2 · No slop · 6

Strength: Town, UI and machines share one hand. The two side dungeons
feel finished.

Weakness: Red rocks show striped side faces and hard facets, sandbags
float, and text is cut in several places. These sit on main roads, not
in corners.

Evidence: `ck1`, `ck2`, `u3b`, `38b`, `39a`, `w2a`, `27w0`, `j3b`.

### P3 · Every m² polished, 360° orbit · 5

Strength: A full turn in Brasswick's square holds up on every side.

Weakness: The field doesn't. In the Heights two of three views I shot
from standing spots were filled by raw rock faces, and cliff textures
smear at arm's length around the climb yard and walls.

Evidence: `ck3`, `ck4`, `ck5`, `ck6`, `ck1`, `ck2`, `bb5f`, `98a`,
`99b`.

### P4 · Physics works · 5

Strength: Falling crates, sleds, pressure plates and the crane load
behave. I never fell through the world.

Weakness: The camera enters walls, sandbags hang in the air, the board
clips into barrels, and the Warden jams on a pillar.

Evidence: `96a`, `k1a`, `38b`, `82d`, `q3f6`, `q3f14`, `u4f2`.

### P5 · Stability · 7

Strength: No errors in the first 15 minutes, a full bot run with no
stall, and saves that survive a reload anywhere. A Vault reload returns
you to the gate with finished rooms kept.

Weakness: The stuck Warden is close to a soft lock: it stayed until I
moved. The raw number on the death card is a visible bug.

Evidence: `botrun`, `f5t`, `f5x`, `p5a`, `q3f14`, `q5a`, `o4a`.

### P6 · Steady frame rate · `?`

Not measured. The Mac was shared with other lanes, and my driver held
frames between commands.

### P7 · Sanity check of done · 7

Strength: The bot took an empty save to the Titan, the hand-in and the
completion card. Death costs no gear or scrip and puts you back in about
8 seconds.

Weakness: That run had XP ×4; nobody has shown me an unboosted one. My
own unaided play stops at level 4, and my late fights began from forged
checkpoints.

Evidence: `botrun`, `bot 0411`, `bot 0415`, `e2d`, `o5a`.

## W9 timings

Fresh save, films skipped, game clock in seconds, tool pauses left out.

| Time    | What happened                        | Kind        |
|---------|--------------------------------------|-------------|
| 8       | Control                              | start       |
| 15      | First Day and Grand Tour accepted    | interaction |
| 22      | Crate 412 walks off                  | notice      |
| 28      | East gate, Crate Fields              | notice      |
| 30–42   | First mites                          | interaction |
| 48      | Signal post                          | interaction |
| 60      | Hand-in to Tally                     | interaction |
| 75      | Bounties                             | interaction |
| 85      | Docks gate, Gatecrasher sighted      | notice      |
| 92–105  | Fight, level 2                       | interaction |
| 120     | Supply drop inbound                  | notice      |
| 160–187 | Guards beaten, crate opened          | set piece   |
| 187     | Adventurer Pip Tumbler               | notice      |
| 230     | Hand-in                              | interaction |
| 252–280 | Menus, maps and chat                 | quiet       |
| 285     | Second drop                          | notice      |
| 298     | First nest scoped                    | interaction |
| 316–335 | Shop                                 | interaction |
| 338–393 | Rare Lucky Lid seen and beaten       | set piece   |
| 345     | Three board jobs paid, level 3       | interaction |
| 427     | Fast travel                          | interaction |
| 437–466 | Two new jobs, pike                   | interaction |
| 500–585 | Gatecrasher elite                    | set piece   |
| 610     | Film                                 | notice      |
| 629     | Dusk, third drop                     | notice      |
| 665     | Night                                | notice      |
| 710     | Hand-in, level 4                     | interaction |
| 745     | Weapon Range, night shift            | notice      |
| 760–868 | Practice dummies                     | flat        |
| 890     | Trainer Bow                          | interaction |

## Top five strengths

1. **Depth.** Six bands, a vault, two hand-built side dungeons, a course
   district and a Titan, with a 13-job story that ends.
2. **Readable fights.** Tells, counters and prompts such as laser cover
   and the Titan's fist teach without a manual.
3. **Flow of the first 15 minutes.** Three set pieces and something new
   every 20 to 60 seconds.
4. **Its own world.** Brass town, freight sky, dusk and rain, and
   machines with character.
5. **Things to do without a fight.** Hoverboard, zipline, horse, and the
   lock and crane puzzles.

## Top ten gaps, by how much they'd raise W and M

1. **Camera in tight places.** It goes top-down or into walls in the
   Vault, corners and high benches, and hides attackers. (M7, M9, W5,
   G4)
2. **Late XP curve.** Lift late quest pay or lower levels 12 to 19, then
   prove one unboosted run. (M2, M6, W3)
3. **Titan retry.** Keep phase progress, or start again at the last
   phase. (W5, M6, M12)
4. **Auto-target.** Make the pike and practice sleds respect the locked
   target. (M7, W3)
5. **Warden stuck on the pillar.** Fix its path and add a leash or jump.
   (W5, P4)
6. **Side dungeons don't scale.** Raise their level to the hero's after
   the story. (W2, M11)
7. **Costly falls.** Add a mid-climb rope or ladder in the High
   Workings. (W10, M8)
8. **Finds don't pull you off the road.** Pin hinted areas on the map,
   and put more finds in sight of roads. (W8, U7)
9. **People at work.** Give townsfolk jobs and more greetings, and add
   more adventurers. (M1, A7)
10. **Heights rock and close-up cliffs.** Replace the striped red faces
    and smeared cliff textures. (P2, P3, W10)

## Fix first

No P row scored 0 to 2. Broken mechanics and visible bugs:

- The Vault Warden jams on a pillar for over 110 seconds (`q3f6` to
  `q3f14`, `q5a`).
- Practice sleds steal the pike's target in Mind Your Aim (`66a` to
  `68c`).
- The death card prints "−1.3561280000006946 HP" (`o4a`).
- The camera enters geometry in arena corners (`q3f6`, `q5f1`, `u4f2`).
- Sandbags float in the first field (`38b`, `39a`).
- Text is cut or overlaps on the phone HUD (`27w0`, `g7c`, `bot 0134`).

## Verdict

Yes: this is a fun MMO zone at a solid indie bar, and in depth it goes
past that. It has a story with an end, bosses with ideas, two side
dungeons I'd replay and a first quarter of an hour that never sags for
long. What holds it at a low 7 is polish and the back half. The camera
fails where fights are tightest, one boss can jam, the Heights' rock
looks unfinished on a main road, and the late levels ask for a grind
that I only saw passed at four times the XP.

```json
{"zone": "Cratefall", "side": "cleanroom", "sha": "c4a1ff89e1abd96fb2e59e4c7a4dff92198f0817",
 "author": "opus",
 "scores": {"G1": 8, "G2": 7, "G3": 8, "G4": 6, "G5": 8, "G6": 8,
  "W1": 8, "W2": 9, "W3": 8, "W4": 8, "W5": 8, "W6": 8, "W7": 8, "W8": 7, "W9": 8, "W10": 6, "W11": 8, "W12": 8,
  "M1": 7, "M2": 7, "M3": 8, "M4": 8, "M5": 7, "M6": 7, "M7": 7, "M8": 7, "M9": 7, "M10": 7, "M11": 8, "M12": 7,
  "A1": 8, "A2": 7, "A3": 7, "A4": 8, "A5": 8, "A6": 7, "A7": 6, "A8": 7,
  "U1": 8, "U2": 8, "U3": 6, "U4": null, "U5": 7, "U6": 7, "U7": 8, "U8": 8, "U9": 8, "U10": 7, "U11": 7,
  "P1": 7, "P2": 6, "P3": 5, "P4": 5, "P5": 7, "P6": null, "P7": 7}}
```
