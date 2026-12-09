# Round-1 brief: Nalati

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Nalati Grasslands (`nalati`),
  `~/projects/game-demos/nalati-clean-room`
- **Review:** `cleanroom-nalati/REVIEW.md`, SHA
  `62b9bfea7c548ab644e59092f26b5676d31e89f7` (merged, 2026-12-01).
  The room's `main` is now `e09e41b`: three save-file fixes since (a
  stuck-save rescue and an Unstuck button), no change to the game.
- **Catalogue:** rebuilt 2026-12-08 from each zone's newest review
  (Brasscap R2, Cratefall R3, Pine Hollow R2, Mossgate R3, Driftwood
  R2).
- **Author:** merged (from `opus.md` and `codex.md`), 2026-12-08.

| Category                              | Review | `?` |
|---------------------------------------|-------:|----:|
| G Graphics                            |   6.33 |   0 |
| W Good zone, good content, good world |   7.08 |   0 |
| M Good and fun MMO                    |   6.42 |   0 |
| A Well animated, well detailed        |   5.88 |   0 |
| U UI and HUD well designed            |   4.90 |   1 |
| P Polished and detailed, no slop      |   6.33 |   1 |
| **Overall**                           |   6.16 |   2 |

**Weakest categories:** U (4.90), then A (5.88). G and P sit at 6.33,
M at 6.42. W clears 7, but four of its rows are 6 (first five
minutes, density, built well, happenings).

**Weakest rows:** U2 loading screen 0; U3 HUD, U10 chat and shop, U11
hints 4; M1 alive, M7 combat, A1 hero, A7 NPC animation, U7 map, U8
bag, P4 physics 5.

**Keep:** the content (eleven chapters, 13 side quests, 35 foe types,
an ending card a fresh save reaches), the horse pillar (an
eighty-horse herd, the taming, Tulpar, a boss finished at a gallop),
and the day cycle that changes both the light and the spawns. This
round adds no content; it spends everything on what a player meets
every minute.

## 1. Fix first

Everything here is broken or missing at the reviewed SHA and comes
before new work. The builder confirms each is still broken first.

1. **There is no loading screen.** A cold start is a plain navy page
   and a blank canvas until the title: no art, tip or progress. Every
   player meets it every visit. Build the whole screen now: a painted
   still of the aul at first light under the snow range; a toy, asyk
   (tap or click to flick your knucklebone at a row of three standing
   bones, best run kept for the session); at least twelve lines that
   rotate every 6 s, half lore in Sarybai's voice, half practical
   tips in player words; and a bar with five named world steps that
   tick with real readiness ("Pitching the yurts", "Driving the herd
   up", "Raising the snow range", "Waking the wind", "Lighting the
   fire"), never a file name or size. Portrait, landscape and desktop
   each get their own layout. **Check:** a throttled cold load never
   shows a blank or one-colour frame for more than 0.3 s; the art is
   up, the toy answers a tap, two lines rotate and the five steps tick
   in order; a warm load still holds the first line 3 s; the hand-off
   to the live title is a fade, never a cut to black; no overlap in
   any of the three layouts.

2. **The first fights kill a level-1 player.** The Wolves at the
   Flock raid and the quest's yearling groups overlap near the corral,
   so the first hunt becomes a pull of four to six wolves; both
   reviewers died inside five minutes. Keep the bridge, the camp entry
   and the walk to Sarybai clear of roaming packs and raid spill; set
   the quest wolves at least 40 m from the raid's wolves; shorten
   pursuit so a fight can be left at the road. Only one foe attacks at
   a time at levels 1 to 3, two at most after, on foot and in the
   saddle (bosses and their summoned adds aside). **Check:** at levels
   1 and 2 no fight near the camp, corral or first hunt ground pulls
   more than three wolves; in every fight of a fresh 15-minute run,
   never more than one foe in a wind-up or strike in the same second
   before level 4 and never more than two after; ten fresh saves that
   only attack and guard on wind-ups finish the raid and the first
   wolf step without a death.

3. **Wind-ups vanish in grass and dark, and the last fights give no
   openings.** Tall grass hides the wolves and their attack marks, the
   charge lane is a flat orange slab, and deep night (23:00 to 02:00)
   swallows both. In the barrow and the chase the gilded wights and
   Altyn Khan were hard to read and cost two deaths and 40 potions.
   Press the grass flat under a mark while it shows, give the mark and
   its leading edge contrast by day and at deep night, and give every
   heavy attack of the wights and the Khan a visible recovery to punish.
   **Check:** in tall grass at dusk, a yearling's leap mark reads from
   15 m in portrait; a charge at 01:00 shows its lane before contact; a
   level-15 run through the chamber and both saddle phases that uses
   those openings finishes without a death or a trip back for potions.

4. **A level-9 night host waits where a level-3 player is sent.** The
   horse step sends a level-3 player to Kozhakhmet's yurt, where the
   ghost riders kill on a night arrival; respawn is 275 m back at the
   fire. **Check:** no foe more than two levels above the step spawns
   within 60 m of the yurt or the road to it from camp, by day or
   night; arrive at level 3 at noon and at 01:00, stay 30 s, start the
   horse step and leave the same way: nothing attacks. Ride to the
   high ridges at night and the host is there, seen coming.

5. **The climb back to the Sky Meadow can wall a player.** From a
   fire respawn the bot stood at the cliff foot below the meadow for
   900 game-seconds. The new Unstuck button frees a player but is not
   the fix: make the way a continuous, waymarked switchback with room
   for a horse to turn and a rail or blocked edge where it skirts a
   drop. **Check:** from the fire, follow the quest marker to the
   meadow five times by thumb, by day and at night: each run arrives in
   under 3 minutes with no stop longer than 2 s; after taming, ride
   down and back up the same way.

6. **Snags, stalls and unclear approaches.** The hero wedges about
   10 s on the corral fence and a camp cart and among trees and balbal
   stones in fights; small changes of grade stall the horse; the
   straight road carries a new player past the camp turn; two
   use-spots near a yurt fight over one prompt. **Check:** walk and
   sprint the camp loop, the corral and the balbal field against every
   fence, cart, trunk and stone: the hero slides along each and never
   stops more than 1 s; gallop both ways across the slopes without a
   stall; from the bridge the camp turn is signed and the elder's
   prompt opens on the first approach; with two use-spots in range the
   prompt names the one it will use and uses it.

7. **The camera ends up inside rock, wolves and the hero.** A
   dismount and bow draw beside the leopard crags buries the
   crosshair in rock; close wolf fights put the camera inside a wolf;
   the talk camera sits inside the hero's hat or quiver, and the
   elder's yurt corner fills the view. The camera pulls in or swings
   round at an obstruction, and the drawn bow keeps a clear eye point.
   **Check:** at the crags, dismount and draw ten times with your back
   to the rock face, on a slope and in a cleft; turn tight on a close
   wolf; talk to the elder beside his yurt: the crosshair, target or
   speaker is always visible and no frame shows the inside of a rock,
   a yurt, a wolf or the hero.

8. **The Rim of the Sky frames a slope of grass.** The main quest's
   vista stop, met at night, showed dark grass and an attack strip.
   Put its look point above the near slope with the river, the aul and
   the far range in frame and the landmark in the upper third; at
   night give the landmark a moon rim and lift the sky so it reads.
   Hold every other story stop that frames a view to the same rule.
   **Check:** trigger the stop at noon and at 01:00: the river and at
   least one distant landmark read in both, no foe or mark is in
   frame, and control returns facing the way on.

9. **Desktop right-click aim is a hold.** Aim rises on press and falls
   on release. **Check:** one right click enters first-person aim and
   it stays after release; a second click returns to third person;
   holstering or switching to the sabre also returns to third; the
   same holds after remounting and after closing a panel.

10. **Escape and the pointer do not let go cleanly.** From the map,
    Escape reopens Pause, and Pause does not close on Escape; a
    pointer-lock error appeared on a layout change. **Check:** with
    any one panel open (map, bag, journal, shop, dialogue, pause),
    Escape closes it back to play; Escape in play opens Pause and
    again closes it; from a panel opened inside Pause, each press
    closes one layer; pointer capture returns after a panel closes or
    the window changes shape, with no error.

11. **Bought armour never shows on the hero.** The Felt Shapan is a
    white coat in the shop and the saddlebags and its armour applies,
    but the hero stays in the blue chapan. **Check:** buy and equip it:
    the hero wears a white felt coat on foot, in the saddle, in the
    talk shot and after Continue from the title; swap it off and on and
    look and armour still agree; every body piece the shop sells
    changes the hero's look.

12. **Lost lambs are fiddly to pick up.** The pick-up fires only
    within about a metre of a small, moving lamb. **Check:** a lamb's
    prompt shows from 2.5 m on its open side, one tap takes it from
    either of two directions without circling, the count goes up once,
    and its light column shows from 60 m; all five can be found and
    handed in.

## 2. Five borrows, ranked

### Borrow 1: The first wolf teaches, every fight reads, the first ride comes early

**Lifts:** M7 5 → 7 (with Fix 2), W1 6 → 7, G6 6 → 7 (with Fix 3),
M6 6 → 7, W9 6 → 7 (with Borrow 2 and Fix 8). Con colours help M2,
which stays 6 while kills still pay little.

**Build:**

- **One wolf teaches the fight.** Sarybai's offer comes first in his
  talk and the long tale after you accept. The first wolf on the road
  out of Aq Bulaq stands alone in cropped turf in sight of the corral:
  one clear lunge to guard, then a leap to dodge, each with a one-line
  hint at its button the first time. A guard on the wind-up opens a
  short counter: a heavy sabre stroke with recoil and a hit pause that
  ends the fight faster than light swings. Check: the first fight of a
  fresh save is one wolf; the same fight won with counters is shorter
  and takes fewer hits than one won with light swings.
- **A warning from behind.** When a foe out of view winds up, a red
  arc grows on the screen edge nearest it at least 0.5 s before the
  hit. Check: with a wolf behind you, the arc shows on its side every
  time, before the bite.
- **Marks in the steppe's own hand.** Replace the flat orange strip
  with marks painted like the world: a soft-edged band or ring in red
  ochre with a felt-pattern border for a lunge, a charge lane and a
  leap's landing. Red means leave; every wind-up lasts at least 0.5 s.
  Check: no mark anywhere reads as a flat untextured strip.
- **Plates say how dangerous a foe is.** A foe's level takes a colour
  from its level against yours: grey 3 or more below, green 1 to 2
  below, yellow even, orange 1 to 2 above, red 3 or more above, a
  skull at 5 or more. A "!" goes grey when its work is 3 or more levels
  below you. Check: at level 3 a level-9 rider shows red with a skull
  and a level-1 yearling grey.
- **A reason to press more than the main button.** Each named elite
  asks for one answer the player already has: the Grey Mother howls to
  call two yearlings unless an arrow or a skill breaks the howl;
  Karabas holds his shield up until a heavy blow breaks his guard; Ak
  Bars leaps only from high rock and drops if an arrow hits her
  mid-leap. One later wolf pair splits the jobs: a lunger to guard, a
  flanker to dodge. Check: across the first hour, at least one skill
  or bow press for every ten main-button presses; each elite shows its
  tell and its answer once in a scripted test.
- **A first ride inside five minutes.** After the first hand-in, Marat
  lends a quiet camp mare for a 45 to 60 s loop with two turns and a
  ford of the river, opening onto the wild herd across the valley. The
  player steers, brings her back and goes on to the bow lesson; the
  stallion-breaking later earns a horse of their own. Check: two fresh
  15-minute runs, one portrait, one landscape: the first fight won
  with guard and dodge, the hand-in and the reins by 5:00, the bow by
  15:00, a notice every 20 to 40 s and an interaction every 1 to 2
  minutes on average.

**Source:** Cratefall R3, the only zone at 7 on fair fights: one band-1
attacker and at most two outdoors (never more than one measured at
level 1), ground rings, a red edge arc for off-screen hits, and elites
that each ask for one answer; its W1 and W9 (a notice about every
39 s) and a lakeside riding lap that took a level-1 player to 27 % of
level 2. See `cleanroom-cratefall-r3/REVIEW.md` (M7, W1, W9, M6) and
Cratefall's `docs/media/combat/telegraph-p.jpg`,
`docs/media/clips/elite-gatecrasher.mp4` and
`docs/media/clips/riding.mp4`. Mark style from Driftwood R2 (G6 8:
"Telegraph cones, rings and sectors are clear and on-style"; its
`docs/media/combat/telegraph-p.jpg`). Con colours and grey givers
from Brasscap R2 (M2 7).

### Borrow 2: Riders of other auls, steppe talk, and a raid seen from the road

**Lifts:** M1 5 → 7, M4 6 → 7, W11 6 → 7, U10 4 → 6, A7 5 → 6, and
U5 6 → 7 with Borrow 3.

**Build:**

- **Riders of other auls.** Ten to twelve named riders roam the
  valley as other adventurers would, each with a name, level, calling
  and their own coat and hat on the plate ("Aigerim of the Lower Aul,
  6, Archer"), on foot or mounted. They ride the roads, fight wolves
  and raiders in the open, race at the Running Ground and rest at the
  fire at night. They never join the player's fight, take a kill or
  touch loot. Two to four are within 150 m in the open valley at any
  time; none in the barrow. Check: a fresh 15-minute run passes at
  least five different named riders.
- **Riders nearby.** A short list of up to three nearby riders with
  name, level and what they are doing ("resting by the fire"). On
  desktop it sits at the left edge under the hero's bars; on the phone
  it lives inside the talk panel, never on the play screen.
- **Steppe talk.** A talk icon with an unread badge (on the phone the
  only sign of it on screen). The riders' lines follow what really
  happens: a storm building over Tengri's Table, a rare seen, a raid
  called, your level-up greeted ("Jaqsy! Level 4"), kokpar argued,
  proverbs traded. At least 60 lines, a new one every 60 to 120 s,
  none repeated inside 15 minutes. The player cannot type; six quick
  replies (Salem!, Rakhmet, Which way?, Need a hand?, Any news?, a
  proverb) and two emotes (hand on heart, wave) get an answer from a
  rider nearby, and "Which way?" and "Any news?" answer with where
  that rider really is or what just happened. Desktop keeps a small
  pane at the lower left; the phone gets a drawer that closes after
  8 s untouched. Check: the badge counts up in play, each reply is
  answered within 5 s, a level-up draws at least one greeting.
- **The camp keeps its own day.** Marat drives the flock out at dawn
  and back at dusk; Aruzhan and Timur run between the yurts and the
  corral by day and sit at the fire at night; Dauren closes his stall
  at dark and joins the fire. Check: across one game day each of the
  four is in at least three places.
- **The raid seen from the road.** Wolves at the Flock starts on its
  own only after the first wolf lesson. A horn sounds and a pennant
  rises over the corral, legible from the river road 120 to 150 m
  away; one 120 s countdown with direction takes the next-step line
  and the main quest comes back when it ends. At least two camp
  people react within 5 s (a shout, a run to the fence, a child pulled
  back) and at least two riders arrive. A win brings the flock back
  into the open with Marat's call and a small reward; an expiry leaves
  a lamb missing and the pen barred until the next raid. Check: follow
  the pennant from the road, win one raid and let a second expire:
  both flock states show in the world, both are reported in talk, and
  the story line comes back each time.

**Source:** Driftwood R2 (M1 8, the best): a "Crew nearby" list of
named sailors with levels and classes doing things, folk at their
trades, two NPCs on rounds, and zone chat that greets level-ups and
warns of storms; its happenings run on their own with a signal from
afar, a countdown and an expiry branch (W11 8). See
`cleanroom-driftwood-r2/REVIEW.md` (M1, M4, W11, A7, U10) and its
`docs/media/hud/crew-frame-desktop.jpg`. Cratefall R3 (M1 7, U10 7,
W11 8): named adventurers who arrive at the supply drop and never
touch the player's fights or loot, chat as an icon with a count badge,
quick replies and emotes; its `docs/media/features/adventurers-p.jpg`
and `docs/media/features/zone-chat-p.jpg`. Brasscap R2 (U10 7): chat
as an icon with a "1 for you" badge and quick replies.

### Borrow 3: A HUD that speaks only when it matters, and teaches touch once

**Lifts:** U3 4 → 6, U11 4 → 6, U6 6 → 7, U5 6 → 7 (with Borrow 2).
The phone layout findings under U4 improve; U4 stays `?` until a real
phone.

**Build:**

- **At rest, four things.** Exploring with no foe near, the screen
  shows the tracker line, the minimap with its clock, one menu button
  and the thumbs. Health and stamina fade 4 s after they are full and
  come back the moment a foe targets you, you take damage or stamina is
  spent. Check: a capture of the Wolf Meadows road at full health
  shows nothing else.
- **Seven thumb buttons at most.** On foot, in a fight, aiming the
  bow, in the saddle and at a boss, the right thumb has at most seven
  buttons: one large primary (about 18 % of landscape height) and
  every other at least 44 pt. Potions and food go to one quick slot
  that opens a small wheel; the four menu buttons fold into one menu
  button of at least 44 pt. Buttons keep their place through state
  changes and labels stay clear of the pad when the phone turns.
  Check: count the buttons in each of those five, portrait and
  landscape: never more than seven, none under 44 pt.
- **One toast slot.** Rewards, "Discovered" and "Quest updated" share
  one line under the tracker, 2.5 s each, queued, never stacked;
  nothing but prompts, combat numbers, the crosshair and the quest
  marker is drawn in the middle (30 to 70 % of the width, 22 to 75 %
  of the height). Check: kill three wolves and find a place in the
  same ten seconds: one toast at a time, nothing in the middle band.
- **One line a happening takes over.** A running happening puts its
  name, time left and distance on the tracker line; when a raid and
  the courier ride overlap, the one you joined wins; the main quest
  comes back after. Check: start the raid with the main quest tracked:
  the timer shows for the whole raid.
- **The minimap marks what is near.** Givers ("!" and "?"), the fire
  and the bounty board show as their own small marks inside its range.
  Check: at the camp crossroads the elder, the fire and the board can
  be told apart on the minimap at a glance.
- **A target frame on desktop.** The current target's name, level (in
  its danger colour) and health sit at the top of the screen; active
  skill keys and effects run along the lower edge. Check: target and
  clear a foe; the frame follows.
- **Hints once, by touch, at the moment they matter.** One line each,
  once per save and never after a reload: move (first second), look
  (first drag), guard (first wind-up), dodge (first leap), tall grass
  hides you (first crouch in grass near a sleeping wolf), draw the bow
  (when first owned), whistle (when Tulpar is first out of sight), the
  eagle (when it is first on the arm). Touch words on the phone, keys
  on desktop; the phone's pause panel shows a touch-controls card, not
  the keyboard legend. Check: a fresh 15-minute run sees each of the
  first five once, in the device's words; a reload shows none.

**Source:** Mossgate R3 (U3 7, the only zone at 7): "At rest only the
book, tracker, minimap and thumbs; HP and the large tracker fade in
quiet legs and HP comes up in combat; an event can take over the
next-step slot", and a desktop "target frame with level and health";
see `cleanroom-mossgate-r3/REVIEW.md` (U3, U5) and its
`docs/media/hud/exploring-p.jpg`. Brasscap R2 (U6 7): "!" and "?"
givers on the minimap. Hints from Cratefall R3 (U11 7: "each tip ...
appeared once, near the action that needed it, in player terms") and
Brasscap R2 (U11 7; its hint words that follow the last device and
read "Click" on a phone are why words here are fixed per device). The
seven-button budget is the rubric's own anchor for U3 to U5.

### Borrow 4: The horse, the two giants and the barrow given real form

**Lifts:** A8 6 → 7, A4 6 → 7, P1 6 → 7. G2 gains (the barrow) but
stays 6 while the open slopes and cliff bands are untouched; W5 holds
at 8 with a better-looking finale.

**Build:**

- **The horse the player sits on.** Give the head a muzzle, jaw and
  cheek that read from the front, paint the blaze into the coat rather
  than a rectangle on it, and fit the felt pad, saddle and tack to the
  body. The reins hang in a slack curve at rest and run taut from the
  bit to the hands through a turn, a gallop and a jump. Carry the new
  form to the nearest herd horses, with at least three coat patterns
  at a close pass. Check: Tulpar from the front while grazing shows
  muzzle, jaw and blaze; a ten-second portrait take from the saddle
  (gallop, turn, fence landing) keeps the reins in the hands.
- **Two giants you can tell apart.** The Captain of the Watchers
  becomes a heavy, weathered watcher with carved stone shoulders;
  Altyn Khan a rider in overlapping gold plates over felt whose crown
  and profile read at a gallop. Check: with plates hidden, a player
  names each from its silhouette in the chamber and the chase.
- **A barrow that was built.** Dress the Hall of the Forty and the
  gold chamber: irregular laid stone with carved lintels where the
  roof is borne, recesses with felt and horse tack where offerings
  were laid, and a worn threshold on the way back to the steppe; the
  stone, gold and cloth take the warm felt and blue-violet shadows of
  the world above. Check: at play height, circle both rooms: no
  brick-tile wall or painted stripe is left, and the exit and the
  chamber's focal point read from the entry.

**Source:** Cratefall R3: A8 7 ("Biscuit has a recognisable head,
saddle and tack, an articulated gallop, and landing motion over
fences"), A4 8 (each family and both marquee foes read in profile by
mass and parts), and gate and hall dressings that hold at play
distance (G2 7, P1 7). See `cleanroom-cratefall-r3/REVIEW.md` (A4,
A8, G2) and Cratefall's `docs/media/features/horse-p.jpg` and
`docs/media/combat/titan-intro-p.jpg`.

### Borrow 5: Talk that holds up close

**Lifts:** A6 6 → 7, A7 6 → 7 (after Borrow 2), G4 6 → 7 (with Fixes 7
and 8), P2 6 → 7 (with Fixes 3, 7, 8 and 11).

**Build:**

- **A talk shot.** When a conversation opens, the camera leaves the
  hero's back and frames the speaker from the chest up in the upper
  half of the screen, the hero's shoulder and kalpak at the frame's
  edge, the camp behind; when the hero answers it turns to the hero.
  Near a wall it pulls in or swings round. Check: talk to all thirteen
  named people where they stand: every face is fully in frame and no
  frame shows the inside of a hat, a quiver or felt.
- **Faces and hands that hold at that distance.** Every named person
  gets eyes with lids, brows that move, a mouth that opens with each
  line, hands with a thumb and grouped fingers, and one thing that
  says their job before the name does: Temirkhan's leather apron and
  tongs, Apa Gulzhan's bowl and herb pouch, Saule's dombra, Sarybai's
  staff and prayer beads, Dauren's ledger. Check: a still of each talk
  shot names the person's job to someone who cannot read the plate.
- **Talk with the body.** At least four talk gestures per person
  beyond the raised hand (a nod, hand on heart for a greeting,
  pointing toward the place a quest names, a laugh or a shrug), chosen
  by the line. Each main-chapter hand-in gets a reaction with the
  chapter's weight: relief, pride, grief or a laugh. Check: a
  four-line conversation shows at least three different gestures;
  each of the eleven chapter hand-ins shows a reaction pose.

**Source:** Mossgate R3 (A7 7, the only zone at 7): "the talk shot
reframes the speaker, Wren and Teasel change expression and pose at
hand-ins"; see `cleanroom-mossgate-r3/REVIEW.md` (A7) and its
`docs/media/hud/talk-p.jpg`. Brasscap R2 (A6 7): "The close-ups hold
up: Larkin's face, eyes and brows ... Fitch's apron and Kessler's hat
and porch posture name their roles before the plate does"; its
`docs/media/hud/talk-p.jpg`. G4 has no room at 7; the outside bar is
Wind Waker's framing, where "the play camera never sits inside a wall,
porch or tent".

## 3. Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; U4 and P6 stay `?` until a real phone.

| Row | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G4  |   6 |     7 | Fixes 7, 8 (camera, rim); Borrow 5 (talk)   |
| G6  |   6 |     7 | Fix 3 (grass, night); Borrow 1 (marks)      |
| W1  |   6 |     7 | Fix 2 (no pile-up); Borrow 1 (lesson, ride) |
| W9  |   6 |     7 | No death sag, ride by 5:00, riders, vista   |
| W10 |   6 |     7 | Fixes 4, 5, 6 (band, switchback, snags)     |
| W11 |   6 |     7 | Borrow 2 (horn, pennant, countdown, expiry) |
| M1  |   5 |     7 | Borrow 2 (riders, talk, camp day)           |
| M4  |   6 |     7 | Borrow 2 (a working chat)                   |
| M6  |   6 |     7 | Borrow 1 (counter pays, early ride)         |
| M7  |   5 |     7 | Fix 2 (slots); Borrow 1 (arc, marks, elites)|
| M9  |   6 |     7 | Fixes 7, 9 (crag camera, aim toggle)        |
| A1  |   5 |     6 | Fix 11 (worn armour shows)                  |
| A4  |   6 |     7 | Borrow 4 (Captain and Khan silhouettes)     |
| A6  |   6 |     7 | Borrow 5 (faces, hands, job props)          |
| A7  |   5 |     7 | Borrow 2 (camp day, raid) and 5 (gestures)  |
| A8  |   6 |     7 | Borrow 4 (horse head, tack, reins, herd)    |
| U2  |   0 |     7 | Fix 1 (toy, lines, named steps, art)        |
| U3  |   4 |     6 | Borrow 3 (rest state, one toast, one line)  |
| U5  |   6 |     7 | Borrows 2, 3 (riders list, chat, target)    |
| U6  |   6 |     7 | Borrow 3 (giver, fire, board marks)         |
| U10 |   4 |     6 | Borrow 2 (talk icon, badge, quick replies)  |
| U11 |   4 |     6 | Borrow 3 (touch hints once)                 |
| P1  |   6 |     7 | Fix 1 (no blank boot); Borrow 4 (barrow)    |
| P2  |   6 |     7 | Strip, talk camera, armour, vista fixed     |
| P4  |   5 |     6 | Fixes 6, 7 (snags, camera collision)        |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 6.33 |  6.67 |
| W        | 7.08 |  7.42 |
| M        | 6.42 |  7.00 |
| A        | 5.88 |  6.63 |
| U        | 4.90 |  6.40 |
| P        | 6.33 |  6.83 |
| Overall  | 6.16 |  6.82 |

Held back on purpose: M2 stays 6 (con colours land, but kills still
pay a tenth of a quest step); G2 stays 6 (the barrow is dressed, the
open slopes and cliff bands are not); P5 stays 7 (the night host,
cliff and Escape fixes remove its named faults, but 8 should be shown
in play, not projected). U stays the weakest category because the map
and the saddlebags are untouched; A stays under 7 because the hero's
close-up and motion are untouched.

## 4. Not this round

- The zone map: no fog, no custom pins, overlapping labels, no
  barrow layer (U7 5, U6).
- The saddlebags: no paperdoll, no side-by-side compare, unlabelled
  icons (U8 5).
- Levels from kills: a kill is worth about a tenth of a quest step
  (M2).
- Bounties beyond "kill N" and a currency sink worth saving for (W6,
  M5).
- The hero's close-up (flat face, mitt hands) and foot placement on
  slopes (A1, A2).
- A whole-valley gouache pass: bare slopes, striped cliff bands, leaf
  cards, the waterfall sheet (G1, G2, P3).
- Deep night too dark to fight in on a phone, beyond the mark contrast
  in Fix 3 (G3).
- Return reasons that reset on a clock (M11).
- The eagle hard to pick out at the mounted camera distance (A8).
- A real iPhone: touch feel (U4), frame rate and 1.4 to 2 M triangles
  (P6).

## 5. Where the drafts differed

- **The loading screen.** Opus listed it as a fix and spent Borrow 3
  on it (toy, tips, named steps); Codex made it a fix only, with a
  plainer screen (art and four stages). Kept as Fix 1 with Opus's
  fuller screen: a 0 is fix-first by rule, so a borrow slot spent on
  it duplicates the fix, and the fuller shape is what the two rooms
  at 8 have.
- **The fifth slot freed by that.** Opus's talk borrow (A6, A7), and
  Codex's horse, giants and barrow (A4, A8) and map (U6, U7) borrows,
  competed for two slots. Kept both A borrows: A is the second weakest
  category and has two rows at 5, the review's verdict names "give
  the signature horse and the barrow real form", and its gaps name
  the talk camera and dead camp life; the map is in neither the
  review's ten gaps nor its verdict. Codex's cheapest map piece (giver,
  fire and board marks on the minimap) moved into Borrow 3.
- **The first ride.** Only Codex had it (a lent mare inside five
  minutes). Kept, in Borrow 1: the review's verdict and its fourth gap
  ask for the horse in the first session.
- **Who makes it feel shared.** Opus had ten to twelve riders of other
  auls; Codex three local riders and a "Voices" panel. Kept Opus's:
  the review's M1 gap is "no other adventurers, no chat". Joined
  Codex's raid horn, pennant, countdown and expiry outcome (W11, which
  Opus left out) and his rule that replies answer with what is really
  happening.
- **The elites.** Opus gave three elites a tell and an answer; Codex a
  guard counter and a lunger-and-flanker pair. Kept both. Fixed Opus's
  "the raiders' named captain" to Karabas, and Ak Bars to "her", from
  the room's own data.
- **Con colours.** Only Opus had them, projecting M2 6 → 7. Kept the
  colours (they make the night host read as deadly) but held M2 at 6.
- **Codex's Fix 3** (grass and darkness, openings in the last fights):
  kept as a fix; the review backs it (G6, M7, P7: two deaths and 40
  potions at the end). Its off-screen warning moved to Borrow 1 beside
  the marks, which Opus had there.
- **Codex's Fix 8** (the Rim of the Sky): kept as a fix; Opus had the
  story views inside its talk borrow. The review records it as broken
  in play.
- **Codex's extras on Fixes 6, 7 and 10:** the camp turn, prompt
  conflicts, the horse stalling on grade, the camera inside a wolf,
  the talk camera, pointer capture: all kept, each in the review (W10,
  M4, P4, G4, P5). Dropped one: scrolling long lists by touch, which
  the review does not mention.
- **The attack cap.** Opus put it in Borrow 1, Codex in his fix for
  the wolf pulls. Kept it in Fix 2, since it is what stops the deaths.
- **The desktop target frame.** Only Codex had it; kept in Borrow 3
  (the review's U5 note: "No target frame, buff bar, party or chat
  panes").
- **Projections.** Opus 6.75, Codex 6.74; the merge is 6.82 because
  the freed slot lifts A twice. Codex's G2 6 → 7 and Opus's M2 6 → 7
  and P5 7 → 8 were not carried (see section 3).

```json
{"room": "Nalati", "slug": "nalati", "author": "merged",
 "review_sha": "62b9bfea7c548ab644e59092f26b5676d31e89f7",
 "fix_first": ["No loading screen",
               "Level-1 wolf pulls of four to six, no attack cap",
               "Wind-ups lost in grass and dark; no openings late",
               "Level-9 night host at the level-3 horse step",
               "Sky Meadow climb walls a respawned player",
               "Snags, horse stalls, camp turn and prompt conflicts",
               "Camera inside rock, wolves and the hero",
               "Rim of the Sky frames a slope of grass",
               "Desktop right-click aim is a hold",
               "Escape and pointer capture do not let go",
               "Bought armour never shows on the hero",
               "Lamb pick-up needs about a metre"],
 "borrows": [
  {"title": "The first wolf teaches, every fight reads, the first ride comes early",
   "criteria": ["M7", "W1", "G6", "M6", "W9"],
   "source": "Cratefall R3; Driftwood R2; Brasscap R2"},
  {"title": "Riders of other auls, steppe talk, and a raid seen from the road",
   "criteria": ["M1", "M4", "W11", "U10", "A7", "U5"],
   "source": "Driftwood R2; Cratefall R3; Brasscap R2"},
  {"title": "A HUD that speaks only when it matters, and teaches touch once",
   "criteria": ["U3", "U11", "U6", "U5"],
   "source": "Mossgate R3; Cratefall R3; Brasscap R2"},
  {"title": "The horse, the two giants and the barrow given real form",
   "criteria": ["A8", "A4", "P1"],
   "source": "Cratefall R3"},
  {"title": "Talk that holds up close",
   "criteria": ["A6", "A7", "G4", "P2"],
   "source": "Mossgate R3; Brasscap R2; outside (Wind Waker framing)"}],
 "projected": {"G": 6.67, "W": 7.42, "M": 7.0, "A": 6.63, "U": 6.4,
               "P": 6.83}}
```
