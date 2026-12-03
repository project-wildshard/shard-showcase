# Round-1 brief: Nalati Grasslands (opus draft)

> Written by: Claude (Opus 5.5, brief writer lane `opus`)

- **Room:** Nalati Grasslands (`nalati`), clean room
- **Review:** the merged round-1 review at SHA
  `62b9bfea7c548ab644e59092f26b5676d31e89f7` (the room has changed only
  in its media and docs since)
- **Round:** R1, a redo against the catalogue rebuilt on 2026-12-03
- **Author:** opus
- **Date:** 2026-12-03

| Category                              | Score | `?` |
|---------------------------------------|------:|----:|
| G Graphics                            |  6.33 |   0 |
| W Good zone, good content, good world |  7.08 |   0 |
| M Good and fun MMO                    |  6.42 |   0 |
| A Well animated, well detailed        |  5.88 |   0 |
| U UI and HUD well designed            |  4.90 |   1 |
| P Polished and detailed, no slop      |  6.33 |   1 |
| **Overall**                           |  6.16 |   2 |

**Weakest categories:** U (4.90), then A (5.88), then G and P (6.33)
and M (6.42). W is the only category at 7 or more. The lowest rows
are U2 (0), U3, U10 and U11 (4), and M1, M7, A1, A7 and P4 (5).

## 1. Fix first

Everything here is broken or near broken, and comes before any new
work. Each entry stands alone.

### 1.1 There is no loading screen

- **Wrong:** from the first paint until the title appears, the page is
  a plain dark fill with nothing on it: no art, no words, no progress.
- **Where a player meets it:** every cold start, on every device; on a
  phone on a slow connection it is the first thing they see.
- **Fix:** a loading screen drawn from the very first paint, before
  the game's code arrives. Behind it, a painted view of the valley
  with the snow range under a warm low sun. Over it: the zone's name,
  a short lore line that rotates (the herd, the storms, the king who
  sleeps in gold, the stone men who wake at dusk; eight to twelve
  lines), and a practical tip that rotates every five to six seconds
  (written for touch on a phone, for keys on a desktop). Progress in
  three to five named parts, in the world's words rather than file
  sizes ("the valley", "the people of Aq Bulaq", "the herd", "the
  sky"), each with its own bar. And a small one-thumb toy to play while
  it loads: a game of asyk, flicking a knucklebone at a row of bones
  and counting the ones knocked out of the ring.
- **Check:** on a throttled first load, the painted screen shows
  within half a second of opening the page; every part's bar moves to
  full; the tip changes at least once; a tap on the toy flicks a bone
  and the count goes up; the screen hands to the live title with no
  blank frame between.
- **Source:** Cratefall R3, U2 8: a crate-stacking toy, zone lore,
  rotating tips, a landmark behind and per-part progress (its review's
  U2 note; `docs/media/features/loading-p.jpg` in
  `showcase-zone-clean-room` at `17710a1`). Its weakness, a parts list
  in megabytes and file counts, is left out on purpose.

### 1.2 The night host waits at the horse step

- **Wrong:** the level-9 riders of the night host ride past the
  Horse-Master's yurt, which is exactly where the story sends a
  level-3 player for the horse. Arriving there at night kills them,
  and they wake 275 m back at camp, so every night return repeats it.
- **Where:** the Horse-Master's yurt and the running ground beside it,
  after dark, at the step that sends you there.
- **Fix:** the yurt and its approach are safe ground. Move the host's
  ride so it never comes within 80 m of the yurt or the road up to it,
  or hold it off that ground until the player is level 8.
- **Check:** a level-3 hero arrives at the yurt three times at night
  (22:00, 00:00, 03:00 by the game clock) and meets no foe above level
  5 within 80 m; the step is finished without a fight.

### 1.3 Walled at the cliff below the Sky Meadow

- **Wrong:** waking at the camp fire after a death, the way back up to
  the Sky Meadow is not clear: a thumb-driven run stood at the cliff
  foot for fifteen minutes of game time and never got up. Separately,
  the hero wedges for about ten seconds between the corral fence and a
  cart in camp.
- **Where:** the cliff foot below the Sky Meadow, with the quest
  marker above it; the corral corner in Aq Bulaq.
- **Fix:** a clear way up that a player can see from the cliff foot (a
  marked path, a cairn line or a switchback), and a tracker that leads
  to the way up rather than the straight line to the marker. Clear the
  gap at the corral so the hero slides along the fence and the cart.
- **Check:** from a camp respawn, five runs reach the Sky Meadow in
  under three minutes each, by hand on touch and by the game's own
  bot; walking the corral fence end to end never stops the hero.

### 1.4 The camera goes inside things

- **Wrong:** the play camera ends up inside the scenery or the hero:
  after a dismount and a bow draw at the crag, first person sits
  inside the rock and buries the crosshair; the talk camera sits inside
  the hero's hat or quiver; the camera clipped into a wolf in a fight;
  and the Rim of the Sky look-out, a main-quest beat, framed a dark
  slope of grass and a warning strip at night.
- **Where:** the leopard crags, any conversation, close fights in
  camp, and the Rim of the Sky.
- **Fix:** the third-person camera pulls in rather than passing
  through rock, wood, felt, the hero or a foe. First person always sits
  at the hero's eyes with the near plane clear of the face of a cliff.
  The talk camera frames the speaker over the hero's shoulder from a
  spot that is checked clear. The look-out sets its own view down the
  valley to the camp, by day or night, lit well enough to read.
- **Check:** ten dismount-and-draw swaps against the crag face with
  the crosshair in clear view every time; every named person talked to
  in camp with no frame showing the inside of the hero; the look-out
  at noon and at midnight both show the valley, the roads and the camp.

### 1.5 Right-click aim is a hold on desktop

- **Wrong:** on a desktop, aiming the bow lasts only while the right
  button is held; letting go drops the aim.
- **Where:** any bow or javelin aim with a mouse.
- **Fix:** right-click is a toggle: one click raises the aim and it
  stays up after the release; the next right-click, a holster or a
  melee swing lowers it.
- **Check:** press and release the right button: still aimed after
  two seconds; click again: back in third person.

### 1.6 Escape fights the panels

- **Wrong:** on a desktop, Escape from the map reopens the pause
  panel, and Escape does not close the pause panel.
- **Where:** any open panel on a desktop.
- **Fix:** Escape closes the topmost panel; with nothing open it opens
  pause; in pause it closes pause.
- **Check:** map, Escape (map shut, play); pause, Escape (pause shut,
  play); bag over map, Escape twice (both shut, play).

### 1.7 Bought armour never shows on the hero

- **Wrong:** the Felt Shapan is a white coat in the shop and the bag,
  and it adds its armour, but the hero stays in the blue chapan. Only
  weapons show on the body.
- **Where:** after buying and wearing any coat, hat or boots.
- **Fix:** every worn clothing slot changes the hero's model.
- **Check:** buy and wear the Felt Shapan: the hero is in a white coat
  in play, in the dialogue close-up and after a reload from the title.

### 1.8 The opening wolves kill a level-1 player

- **Wrong:** a new player is killed inside five minutes: the raid on
  the flock and the roaming yearling packs overlap, so the first fight
  can be five wolves at once, before guard or dodge has been taught.
- **Where:** the corral and the meadow edge near camp, from minute 3.
- **Fix:** the quest's wolves and the raid stand apart from the roaming
  packs (at least 40 m between groups at level 1 to 3), and no group
  near camp is larger than three.
- **Check:** from a fresh save, an attack-only run (it never guards or
  dodges) finishes the raid and the six-wolf step with no death and
  never below a quarter of its health.

### 1.9 The lambs are hard to pick up

- **Wrong:** a lost lamb is picked up only within about a metre, so
  finding one means circling it.
- **Where:** the Five Lost Lambs side quest.
- **Fix:** the pick-up prompt shows within three metres.
- **Check:** walk past each lamb at two and a half metres: the prompt
  shows and the lamb is taken in one tap.

## 2. Five borrows

### Borrow 1: Fair fights you can read through the grass

**Lifts:** M7 5 → 7, W1 6 → 7, G6 6 → 7, M2 6 → 7.

**Build:** Make every fight fair, readable in tall grass, and a
question the sabre alone cannot answer.

- **One at a time at first.** At levels 1 to 4, one foe attacks at a
  time; the rest of the pack circles at five to eight metres, growls
  and feints, and steps in only when the first falls back. Above that,
  at most two attack at once on foot and two at the gallop, bosses
  aside.
- **Warnings drawn in the world's own paint.** Each attack's warning
  is a brushed shape on the ground in the warm palette (an amber lane
  for a charge, a ring for a pounce) that fills toward red at the
  moment of the hit, at least half a second before it. It sits above
  the grass so tall grass never hides it, and the grass bends flat
  within three metres of a fight so the foe's wind-up pose shows.
- **Warnings from behind.** Any attacker winding up outside the view
  draws a red arc at the screen edge on its side, from the start of
  the wind-up to the hit.
- **Know what you face.** Each name plate's level takes the colour of
  the gap to yours: grey three or more below, green one or two below,
  gold level, orange one or two above, red three or more above, with a
  skull at five above.
- **An answer for each family.** Each foe family has one move the
  attack button does not solve. A boar's charge knocks you down unless
  you sidestep it, and a sidestep leaves its flank open for a stagger.
  A leopard's pounce from above is caught on a guard and answered with
  a counter. A raider at the gallop is unseated by a javelin or a
  levelled spear. A stone warrior's hide cracks only to the axe's
  heavy blow. A guard timed on the glow staggers any foe for a beat.

**Check:** in ten fights at levels 1 to 4, never more than one foe
swinging at once; a portrait capture in Wolf Meadows grass shows a
wolf's warning shape and wind-up at ten metres; every wind-up from
outside the view draws the edge arc; a level-3 hero sees a red plate
on a level-9 foe; for each family, a fight that uses its answer ends
in at most half the time of a fight that only presses attack.

**Source:** Cratefall R3, M7 7 (its catalogue "Best"): one band-1
attacker and at most two outdoors, orange and red ground rings, a red
edge arc for off-screen hits, and elites that each ask for a specific
answer ("sweep the brood, overload the pylon, strike the planted
fist"); the media caption "A telegraph: red means leave" in
`docs/media/combat/README.md` (`showcase-zone-clean-room`, `17710a1`)
says the shortest wind-up is 0.5 s. Con colours from Brasscap R2, M2
7: "plates show each foe's level with con colours".

### Borrow 2: Riders of other auls, and a valley chat

**Lifts:** M1 5 → 7, M4 6 → 7, U10 4 → 6, U5 6 → 7, A7 5 → 6 (with
borrow 5).

**Build:** Make the valley feel shared with other people.

- **The riders.** Five to eight named riders from other auls and the
  road, each with a name and a short title under it, a level that
  fits the band where they ride, their own horse and their own look.
  They travel between the camp, the roads and the places that fit
  their level, fight their own foes in the open, rest at the fire at
  night, and turn up at a happening while it runs (borrow 5). They
  never join the player's fight, take a kill the player's quest
  counts, or touch the player's loot.
- **The chat.** One small chat icon in a bottom corner with a count
  badge; nothing else on the screen. It opens a drawer with tabs (all,
  valley, trade, system). The riders talk about what is really going
  on: wolves at the flock now, a storm building over the high table,
  the host on the ridge tonight, kokpar at the running ground, a
  rare boar seen at the shallows. At most one line a minute while
  nothing happens, more during a happening. The player cannot type:
  four quick replies (a greeting, thanks, on my way, well ridden) and
  three emotes (a wave, a hand on the heart, a raised whip), and
  nearby riders answer within a few seconds.
- **On a desktop,** a small chat pane bottom left with the same tabs,
  folded by default to one line.
- **Loot and XP lines** go to the system tab, not the screen.

**Check:** in the first five minutes from a fresh save, at least two
named riders seen in the open; a chat line names a happening within
30 s of its start; a quick reply is answered inside ten seconds; at
least one rider arrives at every happening seen; the chat badge counts
up while the drawer is shut and clears when it opens.

**Source:** Cratefall R3, M1 7 (the only 7): "simulated adventurers
chat about what is happening, turn up at the supply drop by name …
and answer quick replies"; U10 7: "chat is an icon with a count badge
on the phone, opening to channels with quick replies and emotes"; U5
8 has a chat window with tabs on desktop. Media:
`docs/media/features/zone-chat-p.jpg` and `adventurers-p.jpg` in
`showcase-zone-clean-room` at `17710a1` (four named adventurers, five
tabs, four quick replies). Brasscap R2 U10 7 is the second shape: an
icon with a "1 for you" badge and Talk quick replies.

### Borrow 3: A quiet HUD that teaches each thing once

**Lifts:** U3 4 → 6, U11 4 → 6, and the phone layout (unscored until
it is played on the phone).

**Build:** Show only what the moment needs, and teach touch play the
first time it matters.

- **At rest** (no foe near, full health), the screen holds: the
  tracked step top left, the minimap top right with one chip slot under
  it, one menu glyph (the four menu buttons fold into it), the chat
  icon, the stick, and the attack button with at most three others.
  Health and stamina show when a foe turns on you, when you are hurt
  or when stamina is spent, and fade three seconds after both are full
  and quiet.
- **One toast slot:** one line at a time, two and a half seconds each,
  queued; "Discovered" and "Quest updated" become a line near the top,
  not a banner across the middle. A level-up may be big, for two
  seconds.
- **The middle is the game's:** between 30 and 70 % of the width and
  22 and 75 % of the height, nothing but prompts, damage numbers, the
  crosshair and the waypoint.
- **A seven-button fight.** In any fight, on foot or mounted, at most
  seven thumb buttons: one large attack (about 18 % of a landscape
  phone's height), every other at least 44 points; the potion, the
  whistle and the eagle come from a context slot or a small wheel. The
  buttons never move. Menu buttons are at least 44 points.
- **Hints once.** Six to eight short tips over the first twenty
  minutes, each shown once, beside the control it means, the first
  time it matters: move and look, guard on the glow, dodge, the grass
  hides you, draw the bow, cast the eagle, whistle for your horse.
  Words follow the device: touch words on a phone, keys on a desktop.
  The pause panel shows the touch controls on a phone.

**Check:** a portrait capture exploring at full health counts at most
eight HUD items; a capture in a fight counts at most seven thumb
buttons, the same in landscape and mounted; two toasts never show at
once; the middle box is empty in a capture of a discovery; each tip
appears once in a fresh run and not again after a reload.

**Source:** the outside bar, since no zone reaches 7 on U3: Jake's
own HUD rulings (one chip under the minimap, one toast slot for 2.5 s,
HP only in combat, chat as an icon with a badge, thumb buttons that
never move) and the rubric's U3–U5 anchors (seven buttons, an 18 %
primary, 44 pt, the middle box). Closest room: Cratefall R3 U3 6
("HP is hidden until a fight brings the target … chat collapses to a
badge"). Hints: Cratefall R3 and Brasscap R2, U11 7 ("each tip …
appeared once, near the action that needed it, in player terms").
Room's own capture for the gap: `docs/media/hud/explore-p.jpg` (full
bars, four menu buttons and eleven pad buttons at rest).

### Borrow 4: A rider's sheet, and gear you can see

**Lifts:** A1 5 → 6, U8 5 → 7, M5 6 → 7.

**Build:** Make what you wear show, and make it worth buying.

- **It shows.** Every coat, hat, boots and belt changes the hero, and
  saddle cloth and bridle change the horse. Across the levels there
  are at least three clearly different coats and three hats (a felt
  herder's coat, a quilted rider's chapan, a festival coat with gold
  braid; a fur kalpak, a fox-fur hat, a snow-leopard hat), each with
  its own outline and colour, not a tint.
- **The rider's sheet.** The bag splits into two pages. The Rider
  page has the hero's own figure in the middle, turning slowly, with
  the clothing slots down one side and the weapon and tack slots down
  the other. The Saddlebags page keeps the item grid. Each item card
  has a name, a line of flavour, and green or red changes against what
  you wear; the shop shows the same comparison. A third page keeps the
  records: places found, petroglyphs, hoards, race medals, kokpar
  rank, bounties.
- **Something to save for.** Goods in tiers from about 50 to about
  3,000 tenge, unlocked by level and in short stock, so the tenge you
  hold at levels 6, 10 and 14 each has a coat, hat or piece of tack
  worth buying that also shows.

**Check:** buy and wear a coat and a hat: both show on the hero in
play, in the Rider page and after a reload; every item card shows its
changes against what you wear; at levels 6, 10 and 14 the shops each
hold at least one visible upgrade the player can afford and has not
yet bought.

**Source:** Brasscap R2, A1 7 ("gear shows: a bowler and canvas
duster with better gear; a higher-tier rider looks different") and U8
7 ("slots by body and weapon, item cards with flavour text and green
stat deltas against what you wear … a compare layout in the vendor
and a records page"); its own weakness was a flat silhouette for the
figure, so this borrow asks for the hero's own model. Media:
`docs/media/hud/character-p.jpg` in `brasscap-clean-room` at
`origin/main` (`55cc218`). The tiered sink is Signal Dunes, M5 7:
"tiered weapons from 60 to 3375 marks gated by level … with finite
stock".

### Borrow 5: Happenings you see from across the valley

**Lifts:** W11 6 → 8, W9 6 → 7, M1 (with borrow 2), A7 5 → 6 (with
borrow 2).

**Build:** The five happenings (the raid on the flock, the stampede,
the caravan ambush, the storm front, the ghost procession) each get a
signal, a clock, a fail branch and a result you can see.

- **A signal from afar,** before any words, seen from 250 m or more
  on the valley floor: crows wheeling over the flock and the shepherd's
  horn; a wall of dust for the stampede; black smoke from a burning
  cart for the ambush; the storm as it already builds; pale lights
  strung along the ridge for the procession.
- **One headline line,** then the chip under the minimap: the
  happening's name, a countdown of two to three minutes, an arrow and
  the distance, and how many are left. It takes over the chip slot and
  stays while the main quest stays tracked.
- **A result you can see,** until the next dawn: fail the flock and
  one lamb is gone from the corral and the shepherd says so; fail the
  ambush and the burnt cart stays on the road; save the caravan and
  its trader sets up at the camp for a day with stock of his own.
- **The camp reacts:** in a raid the shepherd runs for the corral and
  the children run into a yurt; after it they come back out.
- **Cadence:** outside the camp, a happening starts every five to
  eight minutes of play, never two at once, so a fifteen-minute
  session meets at least two.

**Check:** in a fresh fifteen-minute run, at least two happenings
start; a capture from 250 m shows the signal before the headline; the
chip shows a counting clock while the main quest stays tracked; one
happening is won and one left to expire, and both results are visible
at the place afterwards.

**Source:** Cratefall R3, W11 8: "a freighter crosses the sky, a
headline, a light beam seen across the zone, a countdown in the
tracker, 'Guarded, N left', named adventurers arriving … it pulled a
player back across the map to open it with 25 s left"; its own
weakness, a muted end, is why this borrow asks for a visible result.
Media: `docs/media/features/zone-event-p.jpg` in
`showcase-zone-clean-room` at `17710a1` (a 2:30 countdown chip under
the bounty line). Brasscap R2, W11 8, adds a fail branch on expiry and
a light pillar over the target, with timers of 1:51 and 2:25.

## 3. Projected scores

After the fix-first list and the five borrows. Rows not listed keep
their review score.

| Id  | Now | After | Why                                          |
|-----|----:|------:|----------------------------------------------|
| G4  |   6 |     7 | 1.4: no camera inside things; framed look-out|
| G6  |   6 |     7 | B1: warnings in the world's paint            |
| W1  |   6 |     7 | 1.8, B1, B3: a fair first fight, taught      |
| W9  |   6 |     7 | B5 cadence and B2 riders add notices         |
| W10 |   6 |     7 | 1.2, 1.3: safe horse step, a way up, no wedge|
| W11 |   6 |     8 | B5: signal, clock, fail branch, result       |
| M1  |   5 |     7 | B2 riders and chat, B5 arrivals              |
| M2  |   6 |     7 | B1 con colours                               |
| M4  |   6 |     7 | B2: chat exists as a system                  |
| M5  |   6 |     7 | B4: visible goods and a tiered sink          |
| M7  |   5 |     7 | B1: one attacker, warnings, answers          |
| M9  |   6 |     7 | 1.4, 1.5: toggle aim, no clip on the swap    |
| A1  |   5 |     6 | 1.7, B4: gear shows; faces and hands remain  |
| A7  |   5 |     6 | B2 riders on routes, B5 camp reactions       |
| U2  |   0 |     7 | 1.1: a loading screen to the shape above     |
| U3  |   4 |     6 | B3: quiet at rest, one toast slot            |
| U5  |   6 |     7 | B2: chat pane on desktop                     |
| U8  |   5 |     7 | B4: rider page, deltas, records              |
| U10 |   4 |     6 | B2: chat icon, badge, quick replies          |
| U11 |   4 |     6 | B3: hints once, in touch words               |
| P4  |   5 |     6 | 1.3, 1.4: no wedge, no camera clip           |
| P5  |   7 |     8 | 1.2, 1.3, 1.6: no death trap, no wall, Escape|

| Category | Now  | After | `?` |
|----------|-----:|------:|----:|
| G        | 6.33 |  6.67 |   0 |
| W        | 7.08 |  7.50 |   0 |
| M        | 6.42 |  7.08 |   0 |
| A        | 5.88 |  6.13 |   0 |
| U        | 4.90 |  6.50 |   1 |
| P        | 6.33 |  6.67 |   1 |
| Overall  | 6.16 |  6.76 |   2 |

A stays the weakest-but-one category: none of the borrows rebuilds the
horse, the herd, the giants or the faces, so A4, A6 and A8 stay at 6.
U4 and P6 stay `?` until the game is played on a real phone.

## 4. Not this round

- The horse arrives late: a led ride or a run beside the herd in the
  first session would lift the signature early (W12, W1, M6).
- The signature horse and the herd are the blockiest models, with a
  boxy head and reins that do not follow the hands (A8).
- The Captain and Altyn Khan are slab giants and the barrow is brick
  boxes and red stripes (A4, W5, G2, P1).
- Faces, mitt hands and close-ups of the hero and NPCs fall below the
  landscape shots (A1, A6, P2).
- NPC errands and day-and-night routines in camp, beyond the reactions
  in borrow 5 (A7, M1).
- The minimap has no icons for givers, hoards or the board, and the
  phone minimap is small (U6).
- The zone map has no fog, no route to the tracked step, and
  overlapping labels (U7).
- XP leans on quests (23 to 44 per kill against 160 to 260 per step),
  so levels do not come from kills (M2).
- Nothing resets on a clock, so once complete there is little pull
  back (M11).
- Bounties are mostly "kill N", and the first counts the same wolves
  as the story (W6).
- The elder's opening talk takes about 40 s before any play (W1, W3).
- Deep night is too dark on a phone and the sunset grade very
  saturated (G3).
- Painted cliff stripes, flat grass cards and bare slopes away from
  the camp (G2, P3).
- Nearby people and use-spots fight for one prompt when circling a
  yurt (M4).
- Frame rate, touch feel and safe areas on the real iPhone, and
  1.4 to 2 M triangles at phone size (P6, U4).

```json
{"room": "Nalati", "slug": "nalati", "author": "opus",
 "review_sha": "62b9bfea7c548ab644e59092f26b5676d31e89f7",
 "fix_first": ["No loading screen",
               "Night host at the level-3 horse step",
               "Walled at the Sky Meadow cliff; corral wedge",
               "Camera inside rock, the hero and foes; look-out frame",
               "Right-click aim is a hold on desktop",
               "Escape fights the panels",
               "Bought armour never shows on the hero",
               "Opening wolves kill a level-1 player",
               "Lamb pick-up needs a metre"],
 "borrows": [{"title": "Fair fights you can read through the grass",
              "criteria": ["M7", "W1", "G6", "M2"],
              "source": "Cratefall R3 (M7); Brasscap R2 (M2)"},
             {"title": "Riders of other auls, and a valley chat",
              "criteria": ["M1", "M4", "U10", "U5", "A7"],
              "source": "Cratefall R3 (M1, U10, U5); Brasscap R2 (U10)"},
             {"title": "A quiet HUD that teaches each thing once",
              "criteria": ["U3", "U11", "U4"],
              "source": "outside bar (U3); Cratefall R3, Brasscap R2 (U11)"},
             {"title": "A rider's sheet, and gear you can see",
              "criteria": ["A1", "U8", "M5"],
              "source": "Brasscap R2 (A1, U8); Signal Dunes (M5)"},
             {"title": "Happenings you see from across the valley",
              "criteria": ["W11", "W9", "M1", "A7"],
              "source": "Cratefall R3 (W11); Brasscap R2 (W11)"}],
 "projected": {"G": 6.67, "W": 7.5, "M": 7.08, "A": 6.13, "U": 6.5,
               "P": 6.67}}
```
