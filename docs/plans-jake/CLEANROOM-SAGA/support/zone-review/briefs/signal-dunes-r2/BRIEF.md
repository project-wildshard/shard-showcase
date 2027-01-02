# Round-2 brief: Signal Dunes

> Written by: Claude (Opus 5.6, merger), 2026-12-26. Drafts by Claude
> (Opus 5.6) and Codex (GPT 6.3 Astra), each blind.
> Renewed 2027-01-01 against Nine Dragon R3 and Cratefall R4.

| Field      | Value                                                 |
|------------|-------------------------------------------------------|
| Room       | Signal Dunes (`signal-dunes`)                         |
| Review SHA | `2cbb10ae537464a17e0d3399ecfb03529de80792`            |
| Overall    | 7.10, fifth of the nine rooms with a current review   |
| Categories | P 6.50, M 7.00, U 7.20, A 7.25, G 7.33, W 7.33        |
| Weakest    | P (the only one under 7), then M                      |
| Under 7    | W10 5, P4 5; G4, M2, M7, M8, A2, U3, U6, P7 all 6     |
| Unscored   | U4 and P6, until Jake plays it on a phone             |
| Author     | merged                                                |

**Since the review: nothing a player meets has changed.** The 14 commits
up to `bc7f998` touch only documents, the media library and the trailer
tools; no game file differs. `659ecb4` ("the slide on the slope, the
Finback dodged") and `b6e7d5c` ("the slide stays on the sand") restage
trailer shots. Every gap below is still open, and none was dropped.

**The aim.** The big moments already score 8. What holds the room back
is the ground between them: one clean road from the first step to the
credits, a lens that stays out of the rock, sand that carries you,
fights that reward reading, and a quieter screen. No new chapters,
bosses or places.

## Fix first

No criterion scored 0 to 2. These are broken, unfair or misleading.
Confirm each is still broken, then fix them in this order, before the
borrows.

1. **The camel sticks in Lastwater.** It catches on the east wall and
   its pots, and takes several tries to line up with the pen gate, until
   the caravan rescue runs out of time.
   *Check:* five rides from the pen to the rescue through each town
   gate, some walking and some galloping, brushing both sides of the
   gate. No stop over one second, no backing up, no dismounting, and
   every ride arrives with time on the clock.
2. **The route mark changes its mind.** In the erg it flips between
   "windward shoulder", "low sand" and "dune's nose" while the distance
   grows from 87 to 152 m, and the mark in the world disagrees with the
   quest chip. At Lastwater the first cue points beside a gap in the
   south wall that is not a way in.
   *Check:* follow the mark alone from ten scattered points in the erg,
   missing one turn on purpose. A turn once passed never comes back, and
   the route distance left never grows by more than 10 m except after
   the missed turn. Chip and Chart give the same route distance, and the
   mark in the world says it is the distance to the next turn. The south
   gap is a real way in or plainly shut.
3. **Loose banks trap you.** The drawn foot route to Old Clatter crosses
   a bank that slides the courier back to the same shelf while Finbacks
   attack.
   *Check:* ten walks along the drawn route arrive without one slide
   back. No drawn foot route crosses sand too steep to climb, and every
   shelf beside one has a firm way off it.
4. **The mountain's crown.** After the last lash landing the crown
   prompt shows only when the courier faces it exactly, and one climber
   was thrown off four times in three minutes. *Check:* the prompt shows
   within half a second in 20 landings out of 20, whichever way the
   courier faces. The warning before each shrug can be seen from every
   hold, and a courier who heeds it stays on, ten times out of ten.
   After a miss a hold is within reach.
5. **The first road kills new players.** At minute 3 a level 8 Horned
   Strider, which notices you from 24 m, joins two level 3 jackals on a
   level 1 or 2 hero. The respawn is then an empty 200 m walk. Dune rays
   are deadly at level 3 and hard to hit.
   *Check:* the strider's whole patrol stays more than 24 m from the
   marked road. Ten new games reach the town gate and never have three
   foes roused at once. A death past First Sight resumes at First Sight.
   A level 3 hero with the starting bow downs a dune ray without dying
   in eight tries out of ten.
6. **The lens goes inside things.** Golem crystal, Wormgrave ribs, a
   pole and the boss's rock bury the fight. *Check:* one full turn each
   way, locked on, against a rib, a golem and the crown. The lens is
   inside something in no frame. (Borrow 2 goes further.)
7. **A lost caravan just vanishes.** The line leaves the tracker and
   nothing says what happened.
   *Check:* lose one while away and one while there, and win one. Each
   gives one distinct result, naming what was lost or saved; the Road
   Channel keeps it, and the earlier job's bearing comes back.
8. **The lash lesson catches the wrong thing.** "Catch the loop" can
   grab a cliff ledge 26 m up instead of the load. *Check:* 20 casts
   from every side of the yard, with the ledge in view, all catch the
   load. After the lesson the ledge can be caught again.
9. **Talking is fussy.** The prompt stays hidden inside 2 m until the
   hero faces the person exactly, the talk key once opened Hask's shop
   instead of his quest, and Nettle is marked through a wall. *Check:*
   the prompt shows for the nearest person you can reach within 2 m at
   any facing, by key and by tap. A waiting quest comes before trade,
   which is a separate choice. Each giver's mark leads to the side you
   can reach.
10. **Mouse words on a phone.** Touch players were told to press LMB and
    RMB.
    *Check:* swap between touch and mouse twice during the first
    lessons. Each hint names the control last used, and a touch start
    never shows a mouse or keyboard word.

## Five borrows, ranked

### 1. One unaided road, from the wreck to the credits

*Lifts:* P7 6 → 7.

**Build.** Nobody has yet been seen to go from New Game to the ending
without help. Make that the thing this round proves, and mend whatever
stops it.

- **One courier walks it all.** A test player starts at New Game and
  uses only the controls a person has: no edited save, no jump across
  the map, no given level or gear, no outside healing, no turning of the
  courier. It plays all ten chapters, Dead Air to The Long Signal, then
  the Heart, the three talks, the ledger and the credits, and carries on
  into free roam.
- **Two whole runs on one build,** one in portrait and one in landscape,
  each in a single save, with at most three deaths each. It meets each
  chapter inside that chapter's level band without going back to grind.
- **A log a person can read:** for each chapter the time taken, the
  level on arrival, each death with its cause, and the longest spell
  with no progress. A spell over 60 seconds is treated as a fault in the
  game first and in the test player second.
- **A finale that is quick to try again.** Broken cores already stay
  broken; keep that. Show on return which part of the mountain is still
  whole, and light the first lash hold you can use. The walk back takes
  30 seconds at most, and a fall during the crown climb costs one stage
  of the climb, not all of it.
- **Continue works anywhere.** Quit and reload once in every chapter,
  one of those times with a finished job not yet handed in. It is still
  there, and pays exactly once.

*Check:* both logs end in free roam with no outside help listed. Then
fight the finale from the earned Chapter 9 save with real inputs, dying
once on purpose at the legs, the chest and the crown. Each death comes
back as above.

**Source.** Pine Hollow R3, P7 at 8, the catalogue's best: a fresh
walker went from level 1 to the last boss at 15 and the ending "with no
forged save, no skips and no teleports, with one death on the way", and
Continue restored a pending hand-in
(`cleanroom-pine-hollow-r3/REVIEW.md`, P7;
`pine-hollow-clean-room/docs/media/features/the-ending-p.jpg`). That run
was a bot's, with one targeting correction; nobody has done it by hand.

### 2. A lens that stays out of the rock, in a world that gives way

*Lifts:* P4 5 → 6, G4 6 → 7 (and helps M7).

**Build.**

- **The lens pulls in, never through.** When something comes between it
  and the courier it slides in or steps to the clearer shoulder, then
  eases back out when the way is open. Thin things (poles, feathers,
  ropes, awnings) fade while they are in the way. A wall at its back
  never tips it into a steep look down on the courier's head.
- **Big foes get room.** Against golems, Mother Carrion, Rusk, the
  Cantor and the mountain's legs the lens stands further back and
  higher, so the courier's whole body and the foe's striking limb are
  both in view.
- **The crown climb faces out.** The lens swings off the rock to show
  the courier, the next hold and the desert far below. It should be the
  best view in the game, and today it is bare stone.
- **The saddle shows the road.** On Patience the lens sits behind and to
  one side, with her legs and the road ahead in view, not her rump.
- **Talks show faces.** Every named person's first talk has a clear line
  to both faces, Imra's past her tent frame first of all.
- **The next landmark is always in sight.** From each of the four road
  gates one landmark (the mountain, the palms, an arch, the ribs) stands
  clear in the frame within five seconds of walking. From each marked
  turn you can see the next pennant or stake, in firm sand.
- **Things give way.** Pots, crates, baskets and stools topple or slide
  when the courier or a camel hits them. Foes stop a body's width short,
  so a warden no longer stands inside the hero.

*Check:* fight locked on in six tight places (two among the ribs, two
with golems, the Red Gate slot, the Hall of Wardens), turning the lens
all the way round each way. Courier and target are both visible, not
just centred, in 95 frames of 100. The lens is inside something in none,
and never tips itself more than 45 degrees down. Repeat on the crown
climb and in every named person's first talk. Gallop through the market:
at least ten props move and Patience never stops dead. Walk and ride all
four roads both ways and see the next marker after every turn.

**Source.** The outside bar for P4, where no zone passes 6: a spring arm
that never ends up inside rock, then props and bodies that react, after
Breath of the Wild; and for the road, Wind Waker's landmark always in
view (`CATALOGUE.md`, P4 and W10). For framing, Driftwood R3, G4 at 7
and the only zone there: its landmarks "anchor almost every horizon" and
its cutscenes "frame faces and hands well"
(`cleanroom-driftwood-r3/REVIEW.md`, G4). Its lens still fails in the
big fights, so the fight checks here are set above it. The rule on
looking down answers a fault both newest reviews found: Nine Dragon R3's
lens "climbs to a steep look-down" in fights, and Cratefall R4's "drops
to a top-down view of shoulders" at corners (G4, 6 in both).

### 3. Sand that carries you

*Lifts:* M8 6 → 7, A2 6 → 7 (and, with fixes 1 to 3, W10 5 → 6).

**Build.** The run, the surf, the lash and the saddle are each good
alone. Join them, so a player crosses the desert without stopping.

- **The slide lasts as long as the slope.** One press holds until the
  sand flattens, a jump or a second press; today it drops to a walk
  after a second. It steers, it is visibly faster the steeper it gets,
  up to about 15 m/s on the Razor, and a crest left at speed throws the
  courier at least 12 m. Landing on a down slope goes straight back into
  the slide.
- **Height buys the next leg.** From three high places, the Razor one of
  them, the way down offers a choice at speed: hold the low line and run
  out long, or spend the speed on a second crest that throws you up to a
  ledge or a view you can't reach on foot. Either way the ride covers at
  least 100 m.
- **Loose sand tells the truth.** Sand too steep to climb looks
  different: paler, and streaming. Pushing up it slows you, then turns
  into a slide you can steer, never a snap downhill.
- **A safe way down from every vista.** A slide face, a soft drift or a
  lash hold sits under each view that invites a jump. The watch-post's
  26 m drop, which cost 80 of 145 health, comes first.
- **A camel worth calling.** The whistle brings Patience within reach in
  about four seconds. Her easy pace on a road beats the courier's own
  run, about 8 m/s against 6.5 (she walks at 3.3 now). The gallop stays
  as it is.
- **A race you can read.** In the Dry Run the rideable bank is marked
  before the trough, early enough to take it at a gallop.
- **A body that knows the slope.** Uphill, a short stride and a forward
  lean; downhill, braced and leaning back; across, the lower leg long.
  The surf crouch carries through launch and landing. On a long lash the
  hands take the weight and a boot sets before the courier stands, with
  no hanging pause at release. Feet stay on the sand and don't skate.

*Check:* from the Razor's crest through Threadneedle Arch to the Bone
Road: run, surf, launch, land, whistle, ride. Five passes out of five
have no stop over one second and no second press to keep the slide.
From each of the three high places, take both lines three times: the low
one runs its 100 m, the high one lands on its ledge. Three laps of the
Dry Run finish with no stall against a bank. The five highest vistas
each have a way down costing at most a tenth of health.
Stepped frames on gentle, middling and steep sand show both boots within
a hand's width of the ground, and no standing frame in the middle of a
slide.

**Source.** For height as fuel, Nine Dragon R3, M8 at 9, the catalogue's
best: its moves are "quick and sure", and a player "learned to trade
height for a second lift" (`cleanroom-nine-dragon-r3/REVIEW.md`, M8;
`nine-dragon-clean-room/docs/media/clips/lantern-wind.mp4`). It has no
mount of its own, so the chain and the whistle stay Driftwood R3's, M8
at 8: run, sprint, jump, glide, climb and zipline "all chain", and its
boat comes when called
(`driftwood-clean-room/docs/media/clips/zipline.mp4`). The speed is Sky
Reach R2's, also 8, a board at 15 to 16 m/s. For the body, Brasscap R3,
A2 at 7, level with the catalogue's best: "the run has weight and
changes with slope, a committed crouch carries through the roll", and
its horse answers a whistle in about three seconds
(`cleanroom-brasscap-r3/REVIEW.md`, A2 and M8).

### 4. Read it, answer it, and know who's ready for you

*Lifts:* M7 6 → 7, M2 6 → 7 (and steadies W1).

**Build.** The warnings are first class and the game already limits how
many foes strike at once. What is missing is room to read them, a reward
for doing it, and levels that speak.

- **Two press, the rest wait.** Count everything together: wild animals,
  flyers, raiders, storm-born rares and a caravan's attackers. A strike
  counts from its first windup until its blow, shot or wake has passed.
  At most two at any moment, and one until level 3. A waiting jackal
  circles outside its own leap, and a waiting ray banks visibly away.
- **The moment shows.** As a blow comes, a mark on the foe closes in and
  changes colour when it is time to press. One word beside it names the
  answer, such as dodge or jump, and that pad lights under the thumb.
  When two warnings are up, the blow that lands first is bright and the
  other is dim.
- **Timing beats mashing.** A dodge in the last moment already slows time
  for a blink. Make it pay: the foe stands open for about two seconds,
  it shows, and one strong answer is offered, a heavy cut or a lash that
  throws it down. A player who reads the warnings does about twice the
  damage of one who only presses strike.
- **Leaders who last.** At level, Rusk and the Cantor each take at least
  a minute. Pressing strike and nothing else loses to both.
- **The strong stand at gates.** The level 8 strider becomes a named old
  beast posted beside a side road, its level showing from 40 m. You
  choose that fight; it never comes to the main road.
- **Marks over every giver.** A gold "!" means work for you now. A grey
  "!" means not yet, and walking up says "Come back at level 6". A "?"
  means come and be paid. The same marks show on the Chart, the small
  map and the bounty board, and Imra explains them once.
- **Fighting levels you.** From level 1 to 5 at least a third of all
  experience comes from kills and hunts, and the end of Chapter 2 still
  finds the player at about level 4.

*Check:* record every strike in 30 mixed fights, five of them during a
happening and one a wild pack pulled into a rescue. No instant has more
than two strikes under way, shots in flight included, or more than one
below level 3. Press only when the mark changes, in 20 blows from five
kinds of foe: at least 18 miss the courier and open the foe. In no frame
are two marks bright. Fight Rusk and the Cantor twice at level, once
reading and once mashing, and note time, damage and result. Walk
Lastwater at levels 1, 5 and 10: the marks change to match.

**Source.** Nine Dragon R3, M7 at 8, the catalogue's best and the only
zone there: "a ring that turns blue when to press, off-screen arrows,
then Counter, Throw and Finish"; on a phone the pad lights with the cue
(`cleanroom-nine-dragon-r3/REVIEW.md`, M7 and U4;
`nine-dragon-clean-room/docs/media/clips/phone-wide.mp4`). Its warnings
can pile up three deep and nobody could confirm a cap, hence the one
bright mark, and the cap and the pay stay Driftwood R3's, M7 at 7:
"timed play did twice the damage of mashing against Rustjaw, and at most
two foes attack at once" (`cleanroom-driftwood-r3/REVIEW.md`, M7). The
softer start is Cratefall R3's, where the merge measured never more than
one attacker at level 1; its warning, that a first band can lose all its
bite, is why the cap here lifts at level 3. For the marks, Cratefall R4,
M2 at 7: grey and yellow "!" givers show in town, and "a grey job became
a reason to level" (`cleanroom-cratefall-r4/REVIEW.md`, M2).

### 5. A quiet screen with a small round map

*Lifts:* U3 6 → 7, U6 6 → 7 (and helps W10 and U9).

**Build.** At rest the phone screen is good. In a fight captions,
tracker, event card, boss bar, warning and toast all speak at once, and
a phone player has no small map at all.

- **A brass sand-glass of a map on the phone.** Round, top right, in
  portrait and landscape, at most a quarter of the portrait width. It
  shows roads, walls and the gaps in them, firm sand, water, buildings,
  people, foes, the giver marks, one route line and a wedge for where
  you face. The compass moves into its rim. In the Undercroft it shows
  the level you are on. A tap opens the Chart.
- **It answers "which side, which way, how high".** Standing at the town
  wall you see both sides of it and the nearest gate. A goal off the map
  sits as an arrow on the rim. Goal, event and shop differ in shape, not
  only colour, and a mark well above or below you says so.
- **Readable on bright sand, and when it matters.** Dark lines on pale
  ground, checked at noon on the flats. It stays up when the bow or
  rifle is drawn. Where more than four dots would overlap it shows one
  with a number, and the followed person or place is always drawn on
  top.
- **One line of purpose.** A single slot holds the job. A rescue or a
  race takes that slot over, with its clock and its bearing, then gives
  it back when it ends or is dismissed. Never both.
- **Warnings go to the edge.** "A jackal gathers to leap · left" becomes
  a mark on the left edge with the creature's sign, brighter as the
  strike nears. Words stay as an option for players who want captions.
- **The middle belongs to the desert.** Between 30 and 70 % of the width
  and 22 and 75 % of the height, only prompts, the mark on a striking
  foe, damage numbers, the reticle and the waypoint are drawn.
- **Health comes and goes.** It appears with the first threat and fades
  five seconds after the last, unless you are hurt.
- **One toast at a time,** 2.5 seconds each. Loot joins into one line.
  In a fight everything but danger waits until it's over. When a job or
  an event begins, the speaker's line, its title and its new line in the
  slot come one after another, never together.
- **Thumbs stay put.** The controls keep their places, with at most
  seven pads in a fight.

*Check:* capture every second of a rare fight in a sandstorm, a caravan
rescue with another job tracked, the Cantor and the leg fight, in
portrait and in landscape. No frame has more than the one slot, one
target bar and one toast, and none has a caption in the middle. Do the
same for the five seconds after taking each of five jobs. Health is gone
from ten safe scenes out of ten. Starting outside the south wall, a
player finds a real gate, then Nettle, from the small map alone.

**Source.** Mossgate R3, U3 at 7, level with the best: at rest just the
menu, tracker, small map and thumbs, health only in combat, and "an
event can take over the next-step slot"
(`mossgate-clean-room/docs/media/hud/exploring-p.jpg`, `fight-p.jpg`).
Nine Dragon R3, the other 7, "fades to almost nothing when you walk",
but its notices "stack at the moment something starts", which the rule
on beginnings answers (`cleanroom-nine-dragon-r3/REVIEW.md`, U3).
The map is Pine Hollow R3's, U6 at 7, level with the best: roads, water,
buildings, people, enemies, a facing wedge and the guide line, and a
side view inside. The goal arrows on the rim are Cratefall R4's, also 7
(`cleanroom-cratefall-r4/REVIEW.md`, U6). The other rules answer what
the reviews held against these maps: Pine Hollow's takes two fifths of
the portrait width and knots up in town; Brasscap's is brown on brown
and leaves the screen when a gun is drawn; Cratefall's can't show both
sides of its town wall and its marks are near-identical diamonds; Nine
Dragon's doesn't say whether a mark is on your street or a roof above.

## Projected scores

| Category | Now  | After | What changes                             |
|----------|-----:|------:|------------------------------------------|
| P        | 6.50 |  6.83 | P4 5 → 6, P7 6 → 7                       |
| M        | 7.00 |  7.25 | M2 6 → 7, M7 6 → 7, M8 6 → 7             |
| U        | 7.20 |  7.40 | U3 6 → 7, U6 6 → 7                       |
| A        | 7.25 |  7.38 | A2 6 → 7                                 |
| G        | 7.33 |  7.50 | G4 6 → 7                                 |
| W        | 7.33 |  7.42 | W10 5 → 6                                |
| Overall  | 7.10 |  7.30 |                                          |

Polish stops just short of 7. P4 and W10 are held at 6 because no zone
has passed that. P7 is held at 7 because the room's own test players
have twice stopped in the finale; if both unaided runs land as written,
8 is earned, polish reaches 7.00 and the overall 7.32. The other fixes
mend rows already at 7 or 8 (W1, W11, M3, M4, U9, U11, P5) and raise
none. U4 and P6 stay out of the sums until Jake plays on a phone.

## Not this round

- The open erg between sites is thin, and the Undercroft walls, glass
  trees and road gates are plainer than the rest (G2, P2, P3).
- Jackals and striders are simpler than the other creatures, and
  townsfolk share one body (A4, A6).
- Caches aren't hinted: one of two players found none in 15 minutes (W8,
  already 7).
- Every blade has the same dagger icon in the Pack, and the comparison
  falls below the fold in portrait (U8, already 7).
- Chapter 2 crosses the same town several times (W3, already 8).
- No long sink for marks was seen, and the economy check is open (M5).
- No trace of other players: ghosts, notes or shared times (M1).
- The orange wedge and red ground shapes for danger are crude (G6).
- The large first download and its cost on a phone (P6) need a device.

## Where the drafts differed

The two agreed on nine of the ten fixes and on the shape of all five
borrows. What differed, and what was kept:

- **Fixes.** Codex listed the close camera as a fix and Opus only as a
  borrow; it is in the review's own fix-first list, so it is fix 6, and
  borrow 2 goes further. Opus split the route mark, Old Clatter and the
  south wall gap in three, Codex joined them; they are now two, the mark
  and the loose banks. Codex's slide, Dry Run and watch-post fix moved
  to borrow 3: the review calls them weak, not broken. Every item kept
  is in the review; none was dropped as unsupported.
- **The camera borrow.** Codex led with sightlines along the road, Opus
  with the lens. Both are in borrow 2, lens first, since P4 and G4 turn
  on it. Codex's rope along Old Clatter's drop was left out: fix 3 moves
  the route instead.
- **P4 and W10.** Codex projected 7 for both, Opus 6. Kept 6: no zone
  has passed it.
- **P7.** Opus projected 8, Codex 7. Kept 7, with the case for 8 stated.
- **What the room already has.** Opus asked for a finale that keeps
  broken cores and for a cap of two strikes; the room's build has both.
  So borrow 1 keeps the first and adds a quick way back, and borrow 4
  puts its weight on waiting foes, one count for everything and a paid
  dodge.
- **Marks and levels (M2).** Opus had them, Codex deferred them. Kept:
  the review names the missing marks and MMO is the second-weakest
  category. The share of experience from fighting came down from half to
  a third, because the zones at 7 lean on hand-ins too and half could
  force grinding.
- **Elites.** Opus wanted longer fights with all nine hunts, Codex none.
  Kept for Rusk and the Cantor, the two the review saw die fast.
- **Movement.** Opus borrowed from the two zones at 8, Codex from
  Brasscap. Both kept: the chain from the first, the body from the
  second. Opus's catch in mid-fall, pennant course with a best time and
  faster gallop were cut; the review likes the gallop, and the Dry Run
  is already the race.
- **The ending.** Opus's list of what is still out there was cut: the
  review saw the ending and free roam work.
- **Small map.** Opus's crowd rule and Codex's fixed thumbs were both
  kept. The contrast and stay-up rules are the merger's, from the
  Brasscap R3 review.

```json
{"room": "Signal Dunes", "slug": "signal-dunes", "author": "merged",
 "review_sha": "2cbb10ae537464a17e0d3399ecfb03529de80792",
 "fix_first": ["Camel sticks in Lastwater",
               "Route mark changes its mind",
               "Loose banks trap you",
               "Crown prompt hides and the climb throws you",
               "First road kills new players",
               "Lens goes inside things",
               "Lost caravan vanishes",
               "Lash lesson catches the wrong ledge",
               "Talk prompt is fussy",
               "Mouse words on a phone"],
 "borrows": [
  {"title": "One unaided road, from the wreck to the credits",
   "criteria": ["P7"], "source": "Pine Hollow R3"},
  {"title": "A lens that stays out of the rock, in a world that gives way",
   "criteria": ["P4", "G4"], "source": "outside, Driftwood R3"},
  {"title": "Sand that carries you",
   "criteria": ["M8", "A2", "W10"],
   "source": "Nine Dragon R3, Driftwood R3, Sky Reach R2, Brasscap R3"},
  {"title": "Read it, answer it, and know who's ready for you",
   "criteria": ["M7", "M2"],
   "source": "Nine Dragon R3, Driftwood R3, Cratefall R3 and R4"},
  {"title": "A quiet screen with a small round map",
   "criteria": ["U3", "U6"],
   "source": "Mossgate R3, Nine Dragon R3, Pine Hollow R3, Cratefall R4"}],
 "projected": {"G": 7.5, "W": 7.42, "M": 7.25, "A": 7.38, "U": 7.4,
               "P": 6.83}}
```
