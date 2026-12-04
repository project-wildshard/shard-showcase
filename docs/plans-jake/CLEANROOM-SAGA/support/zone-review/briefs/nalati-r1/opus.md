# Round-1 brief: Nalati Grasslands (opus draft)

> Written by: Claude (Opus 5.5, brief writer, a clean room)

- **Room:** Nalati Grasslands (`nalati`), repo
  `~/projects/game-demos/nalati-clean-room`
- **Review SHA:** `62b9bfea7c548ab644e59092f26b5676d31e89f7` (merged
  review of 2026-12-01). The room's head today, `723f679`, adds only
  media and docs on top of it; the game is unchanged.
- **Scores (merged):** overall **6.16**; G 6.33, W 7.08, M 6.42,
  A 5.88, U 4.90, P 6.33 (U4 and P6 `?`).
- **Weakest categories:** U (4.90) by a distance, then A (5.88). G, P
  and M sit between 6.3 and 6.5; W already clears 7.
- **Author:** opus
- **Date:** 2026-12-04
- **Round:** 1 (redo against the catalogue rebuilt 2026-12-04)

The aim: U and A up toward 7, and M across it, without touching what
already works (the eleven-chapter story, the hub, the day cycle, the
three bosses, the ending). The first fights, the empty-feeling steppe
and the busy HUD are the three things that cost this zone the most.

## 1. Fix first

Broken or near-broken things, before any new work. The first fight's
fairness (both players died at level 1 inside five minutes) is the
first borrow below; it is not repeated here.

1. **There is no loading screen.** From opening the page to the title,
   the player sees a blank dark-navy page with nothing on it: no art,
   no words, no progress. Build a real loading card in the zone's own
   look: a painted plate of the valley (river, yurts, the snow range),
   one line of steppe lore, one practical tip in player words, and a
   progress bar that moves through named stages in the world's voice
   (for example "Pitching the yurts", "Driving the herd up", "Hanging
   the sky"). It hands straight to the live title. **Check:** on a cold
   load with an empty cache at 402x874, the card is up within 0.5 s of
   the first paint, shows art, a lore line, a tip and a bar that passes
   at least three named stages; at no moment is the page blank for more
   than 0.3 s. Same in landscape and on desktop.

2. **The night host kills a level-3 player on the horse step.** The
   main quest sends a level-3 player up to the Horse-Master's yurt on
   the Sky Meadow; at night the level-9 ghost riders of the host ride
   right there, kill on arrival, and the player wakes 275 m back at the
   camp fire, and dies again on the next night return. Move the host's
   ride well away from the yurt and from the road that leads to it, or
   hold the host back from that meadow until the chapter that sends the
   player against it. Make it a rule for the whole main quest: no foe
   more than three levels above a step's intended level spawns within
   50 m of that step's path, by day or by night. **Check:** a level-3
   save sent to the Horse-Master at 23:00 game time, three nights in a
   row, arrives and talks with no ghost rider coming within 40 m; a
   script walks every main-quest step's path at noon and at midnight and
   lists no foe band over the three-level margin within 50 m.

3. **The way back up to the Sky Meadow can wall a player, and the
   camp snags.** From a camp-fire respawn the zone's own bot stood
   blocked at the cliff foot below the Sky Meadow for 900 game-seconds.
   In the camp, the hero wedged on the corral fence and a cart for
   about ten seconds, and fights wedged among trees and between balbal
   stones. Give the climb from camp to the meadow one clear, readable
   way up (a herders' track or switchback a thumb can hold), and clear
   the collision around the corral, carts, trees and standing stones so
   that nothing on or beside a route stops the hero. **Check:** from a
   camp-fire respawn, ten bot runs and one run by hand on touch reach
   the Horse-Master in under two minutes on foot with no block; walking
   a lap of the corral and the camp carts with the stick held never
   stalls the hero for more than one second; a fight among the balbals
   never pins the hero for more than one second.

4. **The camera goes inside things.** Three places: after dismounting
   and drawing the bow on the crags, the first-person view sat inside
   rock until the crosshair was buried; in conversation the camera sits
   inside the hero's hat or quiver; in a close fight it clipped into a
   wolf. The camera must pull in in front of whatever is behind it
   rather than pass through it, the first-person eye must always start
   in open air, and the talk camera must frame the speaker's face over
   the hero's shoulder with the hero's head clear of the lens.
   **Check:** dismount and draw the bow at twenty spots on the crags:
   the crosshair is over open view every time, with no frame inside
   geometry after the swap; talk to every named person in the camp: in
   each shot the speaker's face is unobstructed and no part of the hero
   is cut by the near edge of the view; a staged fight with a wolf at
   point-blank range shows no frame with the camera inside the wolf.

5. **Desktop aim is a hold, not a toggle.** With a ranged weapon drawn,
   right-click raises the aim only while the button is held and drops
   it on release. Make one right-click raise the aim and the next one
   lower it, with "hold to aim" as a setting. **Check:** on desktop with
   the bow drawn, press and release right-click once: the view stays in
   aim; press and release again: it leaves aim. With the setting
   switched to hold, the old behaviour returns.

6. **Escape does not close panels cleanly on desktop.** From the map,
   Escape reopens the pause panel instead of returning to play; from
   pause, Escape does nothing. Escape closes the top panel and returns
   to play; from play with nothing open it opens pause; from pause it
   closes pause. **Check:** open map, Escape: play, no panel. Open
   pause, Escape: play. Open bag, then map from it, Escape twice: play.

7. **Bought armour never shows on the hero.** The felt coat (a white
   felt coat in the shop and the bag) changes the stats, but the hero
   stays in the blue coat; only weapons show on the body. Every worn
   item (coat, hat, boots, belt or sash, whatever the slots are) must
   change the hero's model, in the world and in the bag's preview.
   **Check:** buy and equip the 20-tenge felt coat: the hero's coat is
   white felt in third person, in first-person sleeves where the bow
   shows them, and in the bag; equip each armour item in the game in
   turn: every one changes the look.

8. **Lost lambs need the hero within a metre to pick up.** Finding a
   lamb by its column of light and then circling it to touch it is
   fiddly. Pick a lamb up from about 2.5 m, or show a prompt from 4 m.
   **Check:** walking past a lamb at 2 m on foot, and riding past at
   3 m, picks it up without stopping.

## 2. Five borrows, ranked

### Borrow 1. The first hunt teaches, and fights stay fair

**Lifts:** M7 5 → 7, W1 6 → 7, U11 4 → 6, G6 6 → 7.

**Build:**

The opening teaches a herder to fight wolves before it tests them.

- **One wolf at a time at the start.** While the player is level 1 or
  2, at most one wolf attacks at once and at most three know the player
  is there; the others circle at 6 to 10 m, howl and wait their turn,
  which is how a pack hunts anyway. From level 3, at most two attack at
  once, on foot and in the saddle alike (bosses aside). The first
  hunt's wolves sit in groups of two or three, at least 30 m apart, so
  one pull never drags in the next group. The wolves of the corral raid
  near camp are levels 1 to 2 and obey the same cap.
- **One lone yearling first.** On the way from the camp to the first
  hunt, one yearling dozes alone by the road. The first time the
  player meets it, the game teaches the fight on it: guard on its
  windup, dodge its leap, then cut.
- **A reason to guard.** A guard timed in the last moments of a wolf's
  windup knocks the wolf down and open for about 1.5 s, and every blow
  in that window lands double, with a short line the first time ("He's
  down: strike!"). The first skill is taught the first time it can be
  used, on a target that makes it worth using.
- **Attacks you can see in the grass.** Replace the flat orange strip
  under a charging foe with a painted ground mark in the zone's palette
  (a brushed ochre crescent or lane that fills toward the moment of the
  hit and flares red at the strike). Wolf windups at levels 1 to 4 last
  at least 0.6 s. Tall grass within about 4 m of a foe that is fighting
  the player bows down, so the foe and its mark always show; out of a
  fight the grass still hides you and them.
- **Warnings from behind.** A red arc at the edge of the screen points
  at any foe winding up an attack outside the view, at least 0.5 s
  before it lands.
- **Hints once, in thumb words.** Six short hints, each shown once, the
  first time it matters, one at a time in the toast slot: getting
  around (stick, sprint at the rim), guard on the windup, dodge, tall
  grass (crouch to hide, and the wolves hide too), the bow (draw, drag
  to aim), and the horse (whistle, gallop). On a phone they speak of
  thumbs and buttons; on desktop of keys. The pause panel on a phone
  shows the touch controls, not the keyboard legend.

**How to check:**

- Ten fresh level-1 saves run by a bot that only presses the main
  attack: the combat log never shows more than one wolf attacking at
  once before level 3, never more than two after, and at least eight of
  the ten runs finish the first hunt and the corral raid with no death.
- The same fights run by a bot that guards on windups take at most half
  the damage of the attack-only bot.
- A fresh run by hand on touch reaches level 2 inside five minutes with
  no death.
- A frame capture of every wolf windup in the first hunt shows the
  ground mark and the wolf in view through the grass; a wolf attacking
  from behind shows the edge arc before the hit.
- Each of the six hints fires exactly once in a 15-minute opening and
  never again on a second run of the same save.

**Source:** Cratefall R3 (M7 7, the only zone at 7; U11 7). Its merged
review: "the game lets one band-1 camp robot and at most two outdoor
robots attack at once (bosses aside) ... Orange and red ground rings
telegraph attacks, a red edge arc warns of off-screen hits"; and for
hints, "Each tip (Getting around, Fighting, Skills, Night shift, Two
weapons, Ranged weapons) appeared once, near the action that needed
it". Shape and amount: six tips, a cap of one attacker at the first
band, two after. Its own weakness says the cap alone is not enough
(walking through camps woke a dozen mites that queued up), hence the
"at most three aware" rule here. The edge markers show in
`showcase-zone-clean-room/docs/media/features/long-shift-wave-p.jpg`
("red markers at the screen's edges pointing to robots out of view").
The guard-into-counter window is Mossgate R2's shape ("It missed and
is open: every blow lands double").

### Borrow 2. Other riders on the steppe, and a light chat

**Lifts:** M1 5 → 7 (with borrow 4), U10 4 → 6, M4 6 → 7,
W11 6 → 7 (with borrow 3), W9 6 → 7 (with borrows 1 and 4).

**Build:**

The steppe is not empty: other herders, hunters and travellers ride
it, and they talk.

- **Named riders.** Six to eight named riders of the steppe, each with
  a level (spread from 2 to 14 across the bands), a title under the
  name in the zone's own voice (a horse trader from a lower aul, two
  young eagle hunters, a kokpar rider, a pilgrim to the stone warriors,
  a wolf-hunter), their own look and horse. They ride the roads, fight
  wolves and boars at their own level in the distance, rest at the
  camp fire, water their horses at the river and race on the race
  grounds. They never join the player's fights or take the player's
  kills or loot.
- **A light chat.** Chat is one icon with a count badge, never an open
  window on a phone. It opens to a sheet with an all, a zone and a
  system tab and six quick replies plus a few emotes (a greeting,
  thanks, "on my way", "well ridden", a wave, a bow from the saddle).
  The player cannot type; riders answer a reply within about five
  seconds. On desktop the same sheet can stay as a small pane in the
  lower left that fades when quiet.
- **They talk about the world.** Riders' lines react to what is going
  on: dusk coming and the stones waking, a storm building over the
  Table, the herd running, a happening starting, the player's level-up
  or a race medal, and later the Khan's fall. Write enough lines that
  none repeats within a 15-minute session.
- **Happenings you can see from afar, and that leave a mark.** Each of
  the five happenings raises a signal visible from at least 200 m (a
  shepherd's horn and a column of dust over the flock for the wolf
  raid, a dust wall for the stampede, pale lights along the ridge for
  the ghost procession, smoke for the caravan ambush; the storm already
  shows). At least one named rider rides to each happening within a
  minute of its start and fights beside it at a distance. On success,
  riders cheer in chat and the reward lands; on expiry something stays
  changed until the next dawn (a lamb missing from the corral and the
  shepherd's line about it, a burnt cart on the caravan road).
- **Race boards.** Each race lists the riders' best times beside the
  player's, so a medal is beaten against people.

**How to check:**

- In a 15-minute fresh opening by hand: at least five times a named
  rider is within 40 m of the player; the chat badge lights at least
  six times; at least two lines refer to something the player did or
  saw; no line repeats.
- A quick reply gets a rider's answer within five seconds, every time
  in ten tries.
- From the camp, the wolf raid's signal is visible in a capture taken
  200 m away; a named rider is at the raid within 60 s of its start.
- Letting the raid expire leaves a lamb missing from the corral until
  the next dawn; winning it shows the riders' cheer in chat.
- Every race board lists at least five rider times.

**Source:** Cratefall R3 (M1 7, M4 7, U10 7, W11 8). Merged review, M1:
"Simulated adventurers chat about what is happening, turn up at the
supply drop by name (Dace Morrow, Hollis Brae) and answer quick
replies; Kestrel reacted to a level-up". U10: "Chat is an icon with a
count badge on the phone, opening to channels with quick replies and
emotes". W11: the supply drop's "light beam seen across the zone, a
countdown ... named adventurers arriving". Media:
`showcase-zone-clean-room/docs/media/features/adventurers-p.jpg` and
`features/zone-chat-p.jpg` (tabs, adventurers' lines, four quick
replies and emotes; "the zone's adventurers answer"). Its weaknesses
("the chat replies become recognisable as authored", and Mossgate R2's
"few walk the roads, and their lines repeat") set the no-repeat and
on-the-road rules here. Mossgate R2's chat sheet (six quick replies on
number keys) sets the reply count.

### Borrow 3. A HUD that rests, one timer chip, a minimap that tells

**Lifts:** U3 4 → 6, U6 6 → 7, W11 6 → 7 (with borrow 2); the phone
layout (U4) stays unscored until it is played on an iPhone.

**Build:**

When nothing is happening, the steppe fills the screen.

- **At rest** (exploring at full health, not sprinting): only the
  minimap with its clock, one quest line beside it, one menu glyph,
  the chat icon, and on a phone the stick and the pad. Health and
  stamina appear when hurt, in a fight, while sprinting or galloping,
  or when they change, and fade three seconds after. The level badge
  shows when it changes and in the character screen.
- **One menu glyph.** The four small menu buttons become one glyph of
  at least 44 pt that opens a sheet with the bag, the quest log, the
  map and the pause panel.
- **One toast slot.** One notice at a time, 2.5 s each, in a band at
  the top of the screen; loot of the same kind merges into one line
  ("+3 wolf pelts"). "Discovered" and "Quest updated" are one-line
  notices in that band, never a banner across the middle. Nothing is
  drawn between 30 % and 70 % of the width and 22 % and 75 % of the
  height except prompts, combat numbers, the crosshair and the
  waypoint.
- **One timer chip under the minimap.** Any timed thing (a happening,
  a race, the courier ride) takes over one chip under the minimap:
  its name, time left, an arrow and the metres to it. It shows even
  while the main quest is tracked. If two timers run, the nearer one
  shows and the chip counts the other.
- **A pad inside the thumb budget.** At most seven thumb buttons in any
  state, the mounted boss fight in landscape and a stocked potion
  included; one large primary (about 18 % of a landscape phone's
  height), every other button at least 44 pt, icons only. Things used
  less than once a minute (potion, whistle, eagle, emotes) live in a
  quick wheel off one button. No floating name plate draws under a
  pad button in landscape.
- **A minimap that tells you what is near.** At least 100 px on a
  phone. Marks for a yellow "!" giver and a "?" turn-in, the bounty
  board, the camp fire, a running happening, and found hoards and
  petroglyph stones; an edge arrow when the goal is off the disc; the
  level band of the ground you stand on as a small badge.

**How to check:**

- Captures at rest at 402x874, 874x402 and 1440x900: at most four HUD
  items outside the thumb area, and no health bar.
- A 15-minute opening with a frame grab every two seconds: nothing in
  the middle box but prompts, combat numbers, the crosshair and the
  waypoint; never more than one toast on screen.
- The largest pad count over every state (on foot, bow drawn, mounted,
  boss, potion stocked) in portrait and landscape is seven or fewer;
  every menu and pad button measures at least 44 pt.
- With the main quest tracked, the wolf raid's time left and direction
  show in the chip for its whole run.
- Standing in the camp, the minimap shows every giver with a quest for
  the player, the board and the fire.

**Source:** the outside bar (no zone reaches 7 on U3; best 6). Jake's
own HUD rulings: nothing permanent and busy, one chip under the minimap
that an activity takes over, one toast slot for 2.5 s, HP only in
combat, chat as an icon with a badge, right-thumb buttons that never
move; the rubric's anchors for a 7 (seven thumb buttons, an 18 %
primary, 44 pt, the middle box, rare actions in a menu). Closest today,
Mossgate R2's resting HUD:
`mossgate-clean-room/docs/media/hud/exploring-p.jpg` ("the menu glyph,
the minimap, one objective line and the waypoint ... health,
experience and acorns come up only in a fight or when they change");
Cratefall R3's notice lane, `hud/busy-fight-p.jpg` ("The notice lane
shows one thing at a time"), and its quick wheel for rare actions. The
minimap marks follow Mossgate R2 (U6 8): "lit and cold fires, red foe
dots, the hero's heading, a level badge for the band, the goal ring,
edge arrows".

### Borrow 4. Aq Bulaq keeps its day

**Lifts:** A7 5 → 7, M1 5 → 7 (with borrow 2).

**Build:**

The camp lives by the sun, like a real summer aul. The day already
runs 24 minutes; give the people of Aq Bulaq a routine across it.

- **Each named person has at least three places across the day** and
  walks between them, never jumps. Dawn: mares milked at the tether
  line, the shepherd leads the sheep out, smoke from every yurt. Day:
  the smith at the forge, the trader's rugs out, the children run to
  the river and back, the tack maker stitches in the shade. Dusk: the
  herd and the flock come in, people gather at the fire, the bard
  plays. Night: most go into their yurts and the door flaps drop; one
  night-watch walks the corral with a torch.
- **Four to six camp folk who are not quest givers** go about errands:
  carrying water from the river, beating felt, hanging meat to dry,
  riding in from the herd, sitting with an elder.
- **An idle and a talk loop each.** Every named person has their own
  idle at each place and a talk loop with at least three gestures, not
  one raised hand; they turn their head to the player within about
  5 m.
- **They react.** When wolves raid the corral, the children run into a
  yurt, the hunter takes up his bow and shoots, the elder calls out,
  and afterwards they come back and talk about it. When the player
  rides in on the tamed horse for the first time, people turn to look.
- **Givers stay findable.** A person the tracked step needs keeps to a
  spot the tracker and minimap point at, and at night sits by the fire
  rather than vanishing behind a closed flap.

**How to check:**

- Captures of the camp from the same spot at 06:00, 12:00, 18:00 and
  00:00 game time: at least nine of the thirteen named people stand in
  a different place in each one.
- Over one full game day, at least twenty walks between places by
  named people, and the camp folk visible on errands in every capture.
- During the corral raid, at least three camp people change what they
  are doing within three seconds of it starting.
- From entering the camp at any hour, the giver for the tracked step is
  reached in under fifteen seconds.
- A conversation with each named person shows at least three distinct
  gestures.

**Source:** the outside bar (no zone reaches 7 on A7; best 6): a WoW or
GW2 hub, with NPCs on routines (open the shop, walk to the well, sit at
night), an idle and a talk loop each, and a few ambient townsfolk who
aren't quest givers. Closest today, Brasscap R2 (A7 6): "Townsfolk
walk, chat in poses and move about town on routines"; its weakness
("Larkin walked off between visits so the waypoint chased her") is why
givers stay findable here. The room's own `docs/media/features/
camp-life-p.jpg` caption names the gap: "each at a fixed place with a
job".

### Borrow 5. Tulpar and the herd come alive

**Lifts:** A8 6 → 7 (8 if the head holds in a close orbit); keeps the
signature (W12 8) from being undercut up close.

**Build:**

The horse is the heart of the zone, so he must be the best-made and
best-moving thing in it.

- **His form.** A real horse's head and neck: a tapering muzzle with
  nostrils, a jaw and cheek, eyes, and ears that turn; the blaze
  painted with soft edges, not a hard rectangle. Mane and tail in locks
  that sway with the gait. Legs with joints and hooves, not boxes. The
  herd shares the body with at least six coats and three mane or size
  variants.
- **Reins and tack that follow.** The reins run from the bit to the
  rider's hands at every gait; with no rider they hang over the neck,
  never folding into a V. Tack won from races and kokpar ranks shows on
  him: saddle cloth, bridle tassels, a breastplate, ribbons in the mane,
  in the world and in the bag's preview.
- **Life standing still.** Tulpar cycles at least six idles: grazing,
  lifting his head to look at the rider within 10 m, ear flicks, tail
  swishes, a shake and snort, pawing, shifting weight, nosing the
  rider's shoulder when the rider stands at his head. He answers the
  whistle with his head up and a call before he sets off.
- **Life in motion.** At a gallop he banks into turns and his head
  nods with the stride, with dust from the hooves; he side-steps and
  snorts when a wolf comes close; the rearing at brinks stays.
- **The herd as a herd.** Horses graze in loose groups with a lead mare
  and a stallion, never in step with each other; heads come up when a
  wolf or a galloping rider comes near, and the group moves off
  together.

**How to check:**

- A 20-second orbit of a standing, riderless Tulpar at 3 m shows at
  least four different idles, no flat slab faces on the head from the
  front, and reins that never pass through the neck.
- A figure-eight at a gallop shows a visible bank in each turn.
- Every piece of tack in the game, once won, shows on him.
- A capture of twenty herd horses shows no two in the same pose; a
  gallop past at 15 m lifts the nearest heads and moves the group.

**Source:** Mossgate R2 (A8 8, the best in the catalogue). Merged
review: "The boar is the best-animated thing in the zone: it grazes,
notices, backs off, paws, charges, skids, sniffs and shows hearts, and
wears a saddle and packs once tamed. Ridden, it banks into curves, and
the wild and loaner boars read as kin." Shape and amount: about seven
behaviours standing, tack that shows, banking ridden.
`mossgate-clean-room/docs/media/clips/boar.mp4` (7 s, the mount flat
out up the meadow, bending into a turn) and `features/boar-ride-p.jpg`.
The room's own NEXT.md names the head, blaze and reins.

## 3. Projected scores

After the fix-first list and the five borrows. A borrow seldom adds
more than two points, and a played fun score is Jake's to give.

| Cat | Now  | After | Criteria changed                         |
|-----|-----:|------:|------------------------------------------|
| G   | 6.33 |  6.50 | G6 6→7 (b1)                              |
| W   | 7.08 |  7.42 | W1 6→7 (b1), W9 6→7 (b1, b2, b4),        |
|     |      |       | W10 6→7 (fix 2, 3), W11 6→7 (b2, b3)     |
| M   | 6.42 |  6.92 | M1 5→7 (b2, b4), M4 6→7 (b2),            |
|     |      |       | M7 5→7 (b1), M9 6→7 (fix 4, 5)           |
| A   | 5.88 |  6.38 | A1 5→6 (fix 7), A7 5→7 (b4), A8 6→7 (b5) |
| U   | 4.90 |  6.20 | U2 0→6 (fix 1), U3 4→6 (b3),             |
|     |      |       | U6 6→7 (b3), U10 4→6 (b2), U11 4→6 (b1)  |
| P   | 6.33 |  6.67 | P2 6→7 (fix 4, 7; b1), P4 5→6 (fix 3, 4) |
| All | 6.16 |  6.68 |                                          |

U4 and P6 stay `?` until the zone is played on an iPhone. Every other
criterion keeps its merged score.

Why these and not more:

- **G6** rises for the readable telegraph and grass; water and the
  waterfall are still simple sheets.
- **W10** reaches 7 only if the three-level margin rule holds for every
  main-quest step; the camp turn's facing cues are still missing.
- **M9** reaches 7 because all three faults (hold aim, talk camera,
  crag swap) are on the fix list; the D35 swap itself already works.
- **U2** at 6: a decent painted card with stages; it needs a reason to
  watch to reach 8.
- **U8** stays 5 even with armour showing: there is still no figure,
  no side-by-side compare.
- **P2** rises because three of its four named bad corners (the orange
  strip, the talk camera, armour that never shows) are fixed; the night
  vista stays.

## 4. Not this round

- The horse arrives late: a led ride or the herd up close before the
  foot hunt, bow drill and climb chain would lift W9 and M6; it is a
  quest-order change with no source to borrow.
- Zone map: no fog, no custom pins, labels overlapping, small in
  landscape (U7 5).
- Con colours relative to the player and more of a level from kills
  (M2 6).
- A currency sink: 3,205 tenge late with nothing worth buying (M5 6).
- Bounties beyond "kill N" (W6 7, already at the bar).
- The barrow's brick tiles and square pillars, the slab Captain and the
  boxy Altyn Khan (G2, A4, P1, W5).
- The Rim of the Sky vista landing on a dark grass slope at night (G4).
- A character figure and side-by-side compare in the bag (U8 5).
- A desktop target frame and buff row (U5 6).
- The elder's 40 s of typed dialogue before any play (W1, W3).
- Deep night (23:00 to 02:00) too dark on a phone; a very saturated
  sunset (G3 7).
- Close-up hero and NPC faces and mitt hands (A1, A6).
- The graphics setting applying grass, herd and tree density only on
  the next start.
- A headless pointer-lock error when switching viewports (seen only in
  a test browser).

```json
{"room": "Nalati", "slug": "nalati", "author": "opus",
 "review_sha": "62b9bfea7c548ab644e59092f26b5676d31e89f7",
 "fix_first": ["A real loading screen",
               "Night host off the level-3 horse step",
               "Clear way up to the Sky Meadow; camp snags",
               "Camera never inside geometry",
               "Desktop right-click aim toggles",
               "Escape closes panels cleanly",
               "Worn armour shows on the hero",
               "Lamb pick-up from 2.5 m"],
 "borrows": [{"title": "The first hunt teaches, and fights stay fair",
              "criteria": ["M7", "W1", "U11", "G6"],
              "source": "Cratefall R3"},
             {"title": "Other riders on the steppe, and a light chat",
              "criteria": ["M1", "U10", "M4", "W11", "W9"],
              "source": "Cratefall R3"},
             {"title": "A HUD that rests, one timer chip, a minimap that tells",
              "criteria": ["U3", "U6", "W11"],
              "source": "outside"},
             {"title": "Aq Bulaq keeps its day",
              "criteria": ["A7", "M1"],
              "source": "outside"},
             {"title": "Tulpar and the herd come alive",
              "criteria": ["A8"],
              "source": "Mossgate R2"}],
 "projected": {"G": 6.5, "W": 7.42, "M": 6.92, "A": 6.38, "U": 6.2,
               "P": 6.67}}
```
