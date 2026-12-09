# Round-1 brief: Nalati Grasslands (clean room)

> Written by: Claude (opus brief writer)

- **Room:** Nalati Grasslands (`nalati`),
  `~/projects/game-demos/nalati-clean-room`
- **Review SHA:** `62b9bfea7c548ab644e59092f26b5676d31e89f7` (merged
  review, 2026-12-01). The room's `main` is now `e09e41b`: three
  save-file fixes since (a stuck-save rescue and an Unstuck button),
  no change to the game itself.
- **Author:** opus
- **Date:** 2026-12-08
- **Catalogue:** rebuilt 2026-12-08 from each zone's newest review.

| Category                              | Review | `?` |
|---------------------------------------|-------:|----:|
| G Graphics                            |   6.33 |   0 |
| W Good zone, good content, good world |   7.08 |   0 |
| M Good and fun MMO                    |   6.42 |   0 |
| A Well animated, well detailed        |   5.88 |   0 |
| U UI and HUD well designed            |   4.90 |   1 |
| P Polished and detailed, no slop      |   6.33 |   1 |
| **Overall**                           |   6.16 |   2 |

**Weakest categories:** U (4.90), then A (5.88). G, P and M sit just
over 6. W is already 7.08, but four of its rows are 6 (first five
minutes, density, built well, happenings).

**Weakest rows:** U2 loading screen 0; U3 HUD, U10 chat and shop, U11
hints all 4; M1 alive, M7 combat, A1 hero model, A7 NPC animation, U7
map, U8 bag, P4 physics all 5.

**Where it stands:** the content is near the bar (eleven chapters, 35
foe types, a horse pillar, a real ending), so this brief spends
nothing on more content. It spends the five borrows on what a player
meets every minute: fights that are fair and readable, a steppe that
feels shared, a loading screen, a quiet HUD that teaches touch, and
conversations that hold up close.

## 1. Fix first

Everything here is broken or missing today and comes before any new
work. Words only; each item says what is wrong, where a player meets
it, and the check that shows it is fixed.

1. **There is no loading screen.** On a cold start the page is a
   plain navy fill and a blank canvas until the title appears: no
   art, no progress, no tip. Every player meets it on every visit.
   Borrow 3 below says what to build. **Check:** a cold load on a
   throttled connection never shows a blank or single-colour frame
   for more than 0.3 s; the loading screen is up from the first
   paint until the title is ready.

2. **The first fights kill a level-1 player before teaching
   anything.** The Wolves at the Flock raid and the quest's yearling
   groups overlap, so the first hunt near the corral becomes a pull
   of four to six wolves; a new player dies inside the first five
   minutes and spends the next stretch walking back from the fire.
   **Check:** at level 1 and 2, no fight near the camp, the corral or
   the first hunt ground pulls more than three wolves, and the quest
   wolves stand at least 40 m apart from the raid's wolves; a fresh
   save that only attacks and guards on wind-ups finishes the raid
   and the first wolf step without dying (ten fresh runs, no death).

3. **A level-9 night host waits where a level-3 player is sent.**
   The step that sends you to Kozhakhmet the Horse-Master's yurt
   lands a level-3 player among level-9 ghost riders on any night
   visit, and death sends the player 275 m back to the camp fire.
   **Check:** no foe more than two levels above the step's level
   spawns within 60 m of the Horse-Master's yurt or the road to it
   from the camp, by day or night; the night host rides on ridges
   further out. Arrive at the yurt at 01:00 at level 3: nothing
   attacks within 30 s.

4. **The climb back to the Sky Meadow can wall a player.** From a
   camp-fire respawn, the way back up to the Sky Meadow stalls at the
   cliff foot below it (an automated thumb run stood there for 15
   game-minutes). The new stuck-save rescue frees a player but is not
   the fix: the route itself must hold. **Check:** from the camp fire,
   follow the quest marker to the Sky Meadow by thumb, five times, at
   night and by day: every run reaches the meadow in under 3 minutes
   with no stop longer than 2 s.

5. **Snags on walked routes.** The hero wedges for about 10 s on the
   corral fence and a cart in the camp, and wedges among trees and
   between the balbal stones during fights. **Check:** walk and
   sprint the camp loop, the corral side and the balbal field
   against every fence, cart, trunk and stone: the hero slides along
   each and never stops for more than 1 s.

6. **The camera buries the crosshair after a dismount at the
   crags.** Jumping off Tulpar and drawing the bow beside the crag
   face puts the first-person camera inside the rock; the crosshair
   and the leopard are lost. **Check:** at the leopard crags,
   dismount and draw the bow ten times with your back to the rock
   face, at a slope and in a cleft: the crosshair and the target are
   visible every time, and no frame shows the inside of a rock, a
   yurt or the hero.

7. **Desktop right-click aim is a hold, not a toggle.** Aim rises
   while the right button is down and falls on release. **Check:**
   one right click enters first-person aim and it stays after the
   button is released; a second right click returns to third person;
   holstering or switching to the sabre also returns to third person.

8. **Escape does not close panels cleanly on desktop.** From the map,
   Escape reopens the pause panel; the pause panel does not close on
   Escape. **Check:** with any one panel open (map, bag, journal,
   shop, dialogue, pause), Escape closes that panel and returns to
   play; Escape in play opens pause, and Escape again closes it.

9. **Bought armour never shows on the hero.** The Felt Shapan is a
   white coat in the shop and the saddlebags, and its armour applies,
   but the hero stays in the blue chapan. **Check:** buy and equip
   the Felt Shapan: the hero wears a white felt coat in third person,
   in the dialogue shot and on the title over a continued save; every
   body piece the shop sells changes the hero's look.

10. **Lost lambs are fiddly to pick up.** The pick-up only fires
    within about a metre of the lamb. **Check:** a lamb's prompt
    shows from 2.5 m, one tap takes it, and its light column shows
    from 60 m.

## 2. Five borrows, ranked

### Borrow 1: Fights you can read before they start, and survive at level 1

**Lifts:** M7 5 → 7, W1 6 → 7, G6 6 → 7, M2 6 → 7 (and with Fix 2,
W9 6 → 7).

**Build:**

- **Who may strike at once.** At levels 1 to 3 only one foe attacks
  at a time; the rest circle, growl and wait their turn. Everywhere
  else, on foot or in the saddle, at most two attack at once (bosses
  and their summoned adds aside). Check: in every fight of a fresh
  15-minute run, count the foes in a wind-up or a strike in the same
  second: never more than one before level 4, never more than two
  after.
- **A warning from behind.** When a foe outside the view winds up,
  a red arc grows on the screen edge nearest it, at least 0.5 s
  before the hit lands. Check: stand with a wolf behind you; the arc
  shows on the right edge for its side every time, before the bite.
- **Ground marks in the steppe's own hand.** Replace the flat orange
  strip with marks painted like the rest of the world: a soft-edged
  band or ring in red ochre with a felt-pattern border for a lunge, a
  charge lane, a leap's landing. They sit on top of the grass (the
  grass under a mark is pressed flat while it shows), red means
  leave, and every wind-up lasts at least 0.5 s. Check: in tall
  grass, a yearling's leap mark is visible from 15 m in portrait at
  dusk; no mark reads as a flat untextured strip.
- **One foe teaches the fight.** The first wolf on the road out of
  Aq Bulaq stands alone. Its first wind-up shows a one-line "Guard"
  prompt at the guard button; its first leap shows "Dodge". Check:
  the first fight of a fresh save is one wolf, and both prompts
  appear once.
- **Plates say how dangerous a foe is.** A foe's level on its plate
  takes a colour from its level against yours: grey 3 or more below,
  green 1 to 2 below, yellow even, orange 1 to 2 above, red 3 or more
  above (with a skull at 5 or more). A "!" over a giver goes grey
  when the work is 3 or more levels below you. Check: at level 3 a
  level-9 rider shows red with a skull; a level-1 yearling shows
  grey.
- **A reason to press more than the main button.** Each named elite
  of the wolf, raider and leopard bands asks for one answer the
  player already has: the Grey Mother howls to call two yearlings
  unless the howl is broken by a skill or an arrow; the raiders' named
  captain holds his shield up until a heavy blow breaks his guard; Ak
  Bars leaps only from high rock and drops if an arrow hits him
  mid-leap. Check: across the first hour's fights, at least one skill
  or bow press for every ten main-button presses, and each of those
  three elites shows its tell and its answer once in a scripted test.

**Source:** Cratefall R3 (M7 7, the only zone at 7): an attack-slot
cap (one band-1 camp robot and at most two outdoor robots at once,
never more than one attacker measured at level 1), ground rings for
wind-ups, a red edge arc for off-screen hits, and elites that each
ask for a specific answer. See `cleanroom-cratefall-r3/REVIEW.md`,
M7, and Cratefall's `docs/media/combat/telegraph-p.jpg` ("Red floor
shapes mean leave; each attack has its own wind-up pose; the shortest
is 0.5 s"). Telegraph look from Driftwood R2 (G6 8: "Telegraph cones,
rings and sectors are clear and on-style"; its
`docs/media/combat/telegraph-p.jpg`). Con colours and grey or yellow
givers from Brasscap R2 (M2 7: "plates show each foe's level with con
colours").

### Borrow 2: Other riders on the summer pasture, and steppe talk

**Lifts:** M1 5 → 7, M4 6 → 7, U10 4 → 6, U5 6 → 7, A7 5 → 6.

**Build:**

- **Riders of other auls.** Ten to twelve named riders roam the
  valley as other adventurers would: each with a name, a level, a
  calling and a title on the plate ("Aigerim of the Lower Aul, 6,
  Archer"), their own coat and hat, on foot or mounted. They ride the
  roads, fight wolves and raiders in the open, race at the Running
  Ground, rest at the fire at night, and turn up at a happening (at
  least two of them at each Wolves at the Flock, stampede and storm
  front). They never join the player's fight, take a kill or touch
  loot. Amount: in the open valley two to four are within 150 m of
  the player at any time; none inside the barrow. Check: in a fresh
  15-minute run the player passes at least five different named
  riders, and at least two arrive at the first raid.
- **Riders nearby.** A short list of up to three nearby riders, each
  with name, level and what they are doing ("on the way to the
  Wolves at the Flock", "resting by the fire"). On desktop it sits
  at the left edge under the hero's bars; on the phone it lives
  inside the talk panel, never on the play screen.
- **Steppe talk.** A talk icon with an unread badge (on the phone
  the only sign of it on screen). Opening it shows the zone's lines:
  riders warn of a storm building over Tengri's Table, call out a
  rare, greet your level-up ("Jaqsy! Level 4"), argue about kokpar,
  trade proverbs. The player cannot type; six quick replies (Salem!,
  Rakhmet, Which way?, Need a hand?, Any news?, a proverb) and two
  emotes (hand on heart, wave) get an answer from a rider nearby.
  Amount: at least 60 lines, a new line every 60 to 120 s in play,
  none repeated inside 15 minutes. On desktop the panel can stay
  open as a small pane at the lower left; on the phone it is a
  drawer that closes itself after 8 s without a touch. Check: the
  badge counts up during play, each quick reply gets an answer
  within 5 s, and a level-up draws at least one greeting.
- **The camp keeps its own day.** Three camp people keep a round:
  the shepherd drives the flock out at dawn and back at dusk; the two
  children run between the yurts and the corral by day and sit at
  the fire at night; the trader closes at dark and joins the fire.
  When wolves raid the corral, at least two camp people react within
  5 s (shout, run to the fence, pull a child back). Check: watch
  the camp across one game day: those three are in at least three
  places each; during a raid two people visibly react.

**Source:** Driftwood R2 (M1 8, the best): a "Crew nearby" list of
named sailors with levels and classes doing things, folk at their
trades, two NPCs on rounds, and zone chat that greets level-ups and
warns of storms; see `cleanroom-driftwood-r2/REVIEW.md`, M1, and
Driftwood's `docs/media/hud/crew-frame-desktop.jpg` (three named crew
with level and task at the left, the zone channel with six quick
replies at the lower left, a happening timer at the top). Cratefall
R3 (M1 7, U10 7): named adventurers who arrive at the supply drop and
"never join the player's party or touch their fights or loot", chat
as an icon with a count badge, quick replies and emotes; Cratefall's
`docs/media/features/adventurers-p.jpg` and `zone-chat-p.jpg`.
Brasscap R2 (U10 7): chat as an icon with a "1 for you" badge and
quick replies.

### Borrow 3: A loading screen worth watching

**Lifts:** U2 0 → 7.

**Build:** From the first paint until the title is ready, show a
painted still of the valley (the aul at first light under the snow
range, in the game's own palette) with four things over it:

- **A toy:** asyk, the knucklebone game. Tap to flick your asyk at a
  row of three standing bones; a counter keeps the best run for the
  session. It works by touch and mouse and stops the moment the title
  is ready.
- **Words from the steppe:** at least twelve lines that rotate every
  6 s, half lore in Sarybai's voice ("The Khan sleeps in gold. Do not
  wake him for gold."), half practical tips in player terms (guard
  on the wind-up, tall grass hides you from wolves, whistle and
  Tulpar comes).
- **Named steps:** a progress bar with five named world steps that
  tick in order ("Pitching the yurts", "Driving the herd up",
  "Raising the snow range", "Waking the wind", "Lighting the fire"),
  each with its own tick, and no file names or sizes shown.
- **One layout per screen:** portrait, landscape and desktop each
  place the art, the toy, the line and the bar without overlap.

The first tip stays up long enough to read (at least 3 s on a warm
load) and the screen hands over to the live title with a fade, never
a cut to black. **Check:** a throttled cold load shows the art, the
toy answers a tap, at least two lines rotate, and the five steps tick
in order; a warm load still shows the first line for 3 s; portrait,
landscape and desktop captures have no overlap.

**Source:** Cratefall R3 (U2 8): "a crate-stacking mini-game, zone
lore, rotating practical tips, a landmark from the opening behind it,
and per-part progress"; its weak point is a parts list with file
sizes, which this build leaves out. See
`cleanroom-cratefall-r3/REVIEW.md`, U2, and Cratefall's
`docs/media/features/loading-p.jpg`. Driftwood R2 (U2 8): a framed
illustration, a skip-a-stone mini-game, lore tips and "a checklist of
named world steps ('Raising the islands', 'Waking the tide')"; its
weak point (it vanishes on a warm load before the tip is read) is
why the build holds the first line for 3 s.

### Borrow 4: A HUD that speaks only when it matters, and teaches touch once

**Lifts:** U3 4 → 6, U11 4 → 6 (and the phone layout findings under
U4, which stays unscored until a real phone).

**Build:**

- **At rest, only four things.** Exploring with no foe near, the
  screen shows the tracker line, the minimap with its clock, one
  menu button and the thumbs (stick, primary, and no more than three
  context buttons such as whistle, mount and bow). Health and
  stamina fade out 4 s after they are full and come back the moment
  a foe targets you, you take damage or stamina is spent. Check: a
  capture of the Wolf Meadows road at full health shows nothing else.
- **Seven thumb buttons at most.** In every context (on foot, in a
  fight, aiming the bow, in the saddle, at a boss) the right thumb
  has at most seven buttons, one large primary and every other at
  least 44 pt. Potions and food go to one quick slot that opens a
  small wheel; the four menu buttons fold into one menu button (bag,
  journal, map, settings inside) of at least 44 pt. Check: count the
  buttons in a capture of each of those five contexts, portrait and
  landscape: never more than seven, none under 44 pt.
- **One toast slot.** Rewards, "Discovered" and "Quest updated" use
  one line under the tracker, 2.5 s each, queued rather than stacked;
  nothing but prompts, combat numbers, the crosshair and the quest
  marker is drawn in the middle of the screen (30 to 70 % of the
  width, 22 to 75 % of the height). Check: kill three wolves and
  discover a place in the same ten seconds: never more than one toast
  on screen, and nothing in the middle band.
- **One chip that a happening takes over.** While a happening runs,
  its name, time left and distance take the tracker line, and the
  main quest comes back when it ends. Check: start the Wolves at the
  Flock with the main quest tracked: the timer is visible for the
  whole raid.
- **Hints once, by touch, at the moment they matter.** One-line
  hints, each shown once per save and never again after a reload:
  move (first second), look (first drag), guard (first wolf
  wind-up), dodge (first leap), tall grass hides you (first time
  crouched in grass near a sleeping wolf), draw the bow (when it is
  first owned), whistle (when Tulpar is first out of sight), the
  eagle (when it is first on the arm). They use touch words on the
  phone and keys on desktop. The pause panel on the phone shows a
  touch-controls card, not the keyboard legend. Check: a fresh
  15-minute run sees each of the first five hints exactly once, in
  the right words for the device; a reload shows none again.

**Source:** Mossgate R3 (U3 7, the only zone at 7): "At rest only the
book, tracker, minimap and thumbs; HP and the large tracker fade in
quiet legs and HP comes up in combat; an event can take over the
next-step slot"; see `cleanroom-mossgate-r3/REVIEW.md`, U3, and
Mossgate's `docs/media/hud/exploring-p.jpg` ("health, experience and
acorns come up only in a fight or when they change"). Hints from
Cratefall R3 (U11 7: "Each tip ... appeared once, near the action
that needed it, in player terms") and Brasscap R2 (U11 7: coach hints
once, when they matter; its weak point, hint words that follow the
last device and read "Click" on a phone, is why the build fixes the
words per device). The button budget is the rubric's own anchor for
U3 to U5.

### Borrow 5: Conversations and story views that hold up close

**Lifts:** A6 6 → 7, A7 6 → 7 (after Borrow 2), G4 6 → 7, P2 6 → 7
(with Fixes 6 and 9 and Borrow 1).

**Build:**

- **A talk shot.** When a conversation opens, the camera leaves the
  hero's back and frames the speaker from the chest up in the upper
  half of the screen, the hero's shoulder and kalpak at the frame's
  edge, the camp behind. When the hero answers, the shot turns to
  the hero. The camera never ends inside the hero, the speaker or a
  yurt: near a wall it pulls in or swings round. Check: talk to all
  thirteen named people where they stand; in every shot the
  speaker's face is fully in frame and no frame shows the inside of
  a hat, a quiver or felt.
- **Faces and hands that hold at that distance.** Every named person
  gets eyes with lids, brows that move, a mouth that opens with each
  line, hands with a thumb and grouped fingers, and one thing of
  their own that says their job before the name does: the smith's
  leather apron and tongs, the healer's bowl and herb pouch, the
  bard's dombra, Sarybai's staff and prayer beads, the trader's
  ledger. Check: a still of each talk shot names the person's job to
  someone who cannot read the plate.
- **Talk with the body.** At least four talk gestures per person
  beyond a raised hand (a nod, hand on heart for a greeting, pointing
  toward the place a quest names, a laugh or a shrug), picked by the
  line. On every main-chapter hand-in the giver reacts with the
  chapter's weight: relief, pride, grief or a laugh. Check: a
  four-line conversation shows at least three different gestures;
  each of the eleven chapter hand-ins shows a reaction pose.
- **Views the story stops for.** Each main-quest beat that stops to
  look (the Rim of the Sky, the first sight of the herd on the Sky
  Meadow, the first sight of the great mound) holds a framed shot of
  2 to 3 s with its landmark in the upper third and the road or the
  hero at the edge, never a telegraph, a foe or a slope of grass
  filling it. At night the landmark gets a moon rim and a sky lift so
  it reads. Check: trigger each beat at noon and at 01:00: in all six
  captures the landmark is the brightest shape and fills at least a
  fifth of the frame width.

**Source:** Mossgate R3 (A7 7, the only zone at 7): "the talk shot
reframes the speaker, Wren and Teasel change expression and pose at
hand-ins"; see `cleanroom-mossgate-r3/REVIEW.md`, A7, and Mossgate's
`docs/media/hud/talk-p.jpg` ("the camera leaves the hero's back and
frames the speaker above the box from the first frame"). Brasscap R2
(A6 7): "The close-ups hold up: Larkin's face, eyes and brows, star,
vest buttons and buckle; Fitch's apron and Kessler's hat and porch
posture name their roles before the plate does"; its
`docs/media/hud/talk-p.jpg`. For the views, the catalogue's outside
bar for G4 (no room at 7): Wind Waker framing, "the play camera never
sits inside a wall, porch or tent", and a framed landmark from every
road.

## 3. Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; every other row keeps the review's score. U4 and P6 stay `?`
until Jake plays on a phone.

| Row | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G4  |   6 |     7 | Fix 6 (crag clip), Borrow 5 (talk, views)   |
| G6  |   6 |     7 | Borrow 1 (on-style marks above the grass)   |
| W1  |   6 |     7 | Fix 2 (no five-wolf pull), Borrow 1 (lesson)|
| W9  |   6 |     7 | No death sag; riders met on the road        |
| W10 |   6 |     7 | Fixes 3, 4, 5 (band, cliff route, snags)    |
| M1  |   5 |     7 | Borrow 2 (riders, talk, camp rounds)        |
| M2  |   6 |     7 | Borrow 1 (con colours, grey givers)         |
| M4  |   6 |     7 | Borrow 2 (a working chat)                   |
| M7  |   5 |     7 | Borrow 1 (slots, edge arc, marks, answers)  |
| M9  |   6 |     7 | Fixes 6 and 7, Borrow 5 (talk shot)         |
| A1  |   5 |     6 | Fix 9 (worn armour shows)                   |
| A6  |   6 |     7 | Borrow 5 (faces, hands, job props)          |
| A7  |   5 |     7 | Borrow 2 (rounds) and Borrow 5 (gestures)   |
| U2  |   0 |     7 | Borrow 3                                    |
| U3  |   4 |     6 | Borrow 4 (rest state, one toast, one chip)  |
| U5  |   6 |     7 | Borrow 2 (riders list, chat pane on desktop)|
| U10 |   4 |     6 | Borrow 2 (talk icon, badge, quick replies)  |
| U11 |   4 |     6 | Borrow 4 (touch hints once)                 |
| P2  |   6 |     7 | Orange strip, talk camera, armour, vista    |
| P4  |   5 |     6 | Fixes 5 and 6 (snags, crag camera)          |
| P5  |   7 |     8 | Fixes 3, 4, 8 (night host, cliff, Escape)   |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 6.33 |  6.67 |
| W        | 7.08 |  7.33 |
| M        | 6.42 |  7.00 |
| A        | 5.88 |  6.38 |
| U        | 4.90 |  6.30 |
| P        | 6.33 |  6.83 |
| Overall  | 6.16 |  6.75 |

The biggest single lift is the loading screen (U2 from 0), cheap to
build. A stays under 7 because the horse, the herd and the slab
giants are untouched this round (below); U stays under 7 because the
map, minimap and bag are untouched.

## 4. Not this round

- Happenings seen from across the valley: a beacon over the raid, a
  call from afar, a visible result on success or expiry (W11 6).
- The horse in the first session: a led ride or a look into the herd
  before the foot hunt, bow drill and climb chain (W12, M6, W9).
- The horse's form: a blocky head from the front, a rectangle blaze,
  reins that do not follow the hands; the herd reads as toys up close
  (A8 6).
- The Captain and Altyn Khan are slabs, the barrow is brick tiles and
  red stripes (A4, G2, P1, W5).
- The zone map: no fog, no custom pins, overlapping labels; the
  minimap has no marks for givers, the board or hoards (U6, U7).
- The saddlebags: no paperdoll, no side-by-side compare, unlabelled
  icons (U8 5).
- Bounties beyond "kill N" and a currency sink worth saving for (W6,
  M5).
- Levels from kills: a kill is worth a tenth of a quest step today
  (M2).
- Return reasons that reset on a clock, beyond local checklists
  (M11).
- Deep night (23:00 to 02:00) is too dark to fight in on a phone
  (G3).
- The hero's close-up (flat face, mitt hands) beyond the armour fix
  (A1).
- A real iPhone: touch feel (U4), frame rate and 1.4 to 2 M triangles
  (P6), and the room's own known landscape tag-under-button overlap.

```json
{"room": "Nalati", "slug": "nalati", "author": "opus",
 "review_sha": "62b9bfea7c548ab644e59092f26b5676d31e89f7",
 "fix_first": ["No loading screen",
               "Level-1 wolf pulls of four to six",
               "Level-9 night host at the level-3 horse step",
               "Sky Meadow cliff walls a respawned player",
               "Snags at the corral, carts, trees and balbals",
               "Crag dismount-to-bow camera inside rock",
               "Desktop right-click aim is a hold",
               "Escape does not close panels",
               "Bought armour never shows on the hero",
               "Lamb pick-up needs about a metre"],
 "borrows": [
  {"title": "Fights you can read before they start, and survive at level 1",
   "criteria": ["M7", "W1", "G6", "M2"],
   "source": "Cratefall R3; Driftwood R2; Brasscap R2"},
  {"title": "Other riders on the summer pasture, and steppe talk",
   "criteria": ["M1", "M4", "U10", "U5", "A7"],
   "source": "Driftwood R2; Cratefall R3; Brasscap R2"},
  {"title": "A loading screen worth watching",
   "criteria": ["U2"],
   "source": "Cratefall R3; Driftwood R2"},
  {"title": "A HUD that speaks only when it matters, and teaches touch once",
   "criteria": ["U3", "U11"],
   "source": "Mossgate R3; Cratefall R3; Brasscap R2"},
  {"title": "Conversations and story views that hold up close",
   "criteria": ["A6", "A7", "G4", "P2"],
   "source": "Mossgate R3; Brasscap R2; outside (Wind Waker framing)"}],
 "projected": {"G": 6.67, "W": 7.33, "M": 7.0, "A": 6.38, "U": 6.3,
               "P": 6.83}}
```
