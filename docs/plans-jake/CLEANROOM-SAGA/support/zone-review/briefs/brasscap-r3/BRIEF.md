# Round-3 brief: Brasscap Mesa

> Written by: Claude (Opus 5.6, merger), 2026-12-26. Drafts by Claude
> (Opus 5.6) and Codex (GPT 6.3 Astra), each blind.
> Renewed 2027-01-01 against Nine Dragon R3 and Cratefall R4.

- **Room:** Brasscap Mesa (`brasscap`).
- **Reviewed at:** `5244717b24a7ae473d43e263707be811fadf1738`. This is a
  refresh: the room has not been reviewed again, but the catalogue has
  changed. It replaces the brief of 2026-12-25.
- **Overall:** 7.21, third of the nine clean rooms.
  U4 and P6 are unscored; both need a real iPhone.

| Category  | Score | Rows under 7     |
|-----------|------:|------------------|
| Polish    |  6.50 | P1 6, P3 6, P4 6 |
| UI        |  6.80 | U11 4, U3 6      |
| Graphics  |  7.33 | G4 6             |
| Animation |  7.38 | none             |
| MMO       |  7.42 | M11 6            |
| World     |  7.83 | W8 6, W10 6      |

**Weakest:** Polish, then UI, the only two under 7.

**Keep as it is:** the thirteen chapters, the roll call and its Here
button, the train-roof opening, the ore cart, Main Street, the one-line
boss rules, the two-click aim on a desk, and the long gold light.

## Since the review

Read from the commits up to `0b72e696`. None closes a gap the review
names, so nothing drops off the list below. Four come near:

- **The Deacon's flood comes once and can be left** (`a3d5ff4d`,
  `f9172508`). It mends an endless loop the review never met. His
  slipping out of the portrait frame is a different fault, and stays.
- **Foes gain health as your arms improve** (`17a73bd4`, `4455947f`,
  `39c99052`). Levels are untouched, so a raid at level 20 still sends
  level 10 men, and shooters from the next band still join in.
- **An automatic gun's hits count up in one number** (`c80b57e2`). Other
  guns' numbers still cover the blow.
- **The bot now gives the Queen's last blow and takes side quests**
  (`12d1cb8d`, `0b72e696`). That helps the whole run in fix 11.

Checked at `0b72e696`: the frame counter is still on by default, and the
three unfinished boss moments are still off. The crank gun is new and
unreviewed, and is not scored here.

## Fix first

Nothing scored 0 to 2, and no step is impossible to finish. In order:
what a player meets most comes first. Confirm each is still broken.

1. **A clean start.** A developer's line of frame rate, script time and
   picture size sits at the bottom left of every new game, over the
   staged scenes too. Turn it off by default, and off in old saves that
   have it on only because that was the default. At the Halt there is a
   second and a half of black with the controls already up, and the
   first goal card covers the edge of the caption band.

   *Check:* a fresh game on the plain address, in portrait, landscape
   and on a desk, at 4 seconds, after a reload and after Continue: no
   developer text, no controls over black, no card over a caption. The
   switch still works in Settings.

2. **The lens ends up inside things.** It sits inside the Silver Queen
   for seconds, Old Thunder's underside fills the frame, a post hides Ma
   Hobb at firing range, the race banner fills the view, and on a ledge
   or slope the lens tips down at the hero's hat. Give the lens a size
   and an arm: it shortens quickly before rock or a body and lengthens
   slowly, thin posts and banners fade, and beside anything larger than
   a coach the arm goes longer and lower. It stays near the horizon
   unless the player tips it. A post that fades still stops a bullet.

   *Check:* play those three fights whole, in portrait and on a desk: no
   frame from inside a body, and the boss never hidden for over half a
   second. Then a bot walks and rides the streets, rooms, tunnels and
   rim trails for an hour, turning the lens at random every two seconds:
   no frame inside anything solid. On ten ledges and slopes, Crowe's
   cavern among them, the ground ahead stays in view.

3. **The mare slides down cliffs.** She went about 100 m down a rock
   face unharmed and stood half in the rock at the foot. She also hangs
   on fence corners.

   *Check:* twelve drops round the rim, head on and at a slant, at a
   walk and at a gallop. She balks or turns at every one she could not
   survive, and never comes to rest with a leg or her belly in the
   ground. She passes both corners of a ranch fence and jumps its low
   part without sticking.

4. **The race start throws you off your horse.** It shares a key with
   Dismount, which holds the prompt slot for the whole ride.

   *Check:* ten mounted starts, five by key and five by thumb: the race
   begins every time with the rider still up. Dismount shows only when
   she stands still and nothing else is on offer.

5. **You wake up far from the fight.** Die in the Pump House or under Ma
   Hobb's wharf and you stand at the first station, a lift, a town and
   an ore cart away. The Queen's and Crowe's fights already do it right.

   *Check:* die once in each mine, dungeon and boss fight. You wake on
   safe ground no more than a 30-second walk from that fight, with no
   lift or cart to ride again, and the same after a reload.

6. **Bosses are cut off at their best.** In phone landscape the titles
   are clipped ("Boss of th..."), and the distance tag prints over the
   boss bar. In portrait the Deacon leaves the frame for half a second
   and Sam's eyes sit at the bottom of his own cut. The top bar cuts
   Boiler Bess off at the shoulders in landscape and on a desk.

   *Check:* a still every quarter second of every boss entrance, and of
   Sam's cut, in the three layouts. The head is in frame and below the
   bar in each. Every title is whole, on two lines if it must be, and
   nothing prints over a boss bar.

7. **People and pages caught half ready.** After the ending the hero
   stands inside Sato. In the roll call hands go through hats and
   chests. The rider page opens on a floating necktie or a hat. A train
   ran the hero down in the middle of a talk with Ada.

   *Check:* play comes back from every scene with at least a metre
   between the hero and anyone else. All sixty answers are clean from
   the front. Ten openings of the rider page, cold and warm, show the
   whole figure or none of it. A train passes during Ada's talk and
   touches nobody. While there, trade through Fitch's talk and open the
   bag at once and after half a second: one reviewer once got a paused
   game and no bag. It could not be repeated, so leave it if it holds.

8. **Offers at the wrong moment.** The handcar is offered in the middle
   of the opening chase, a happening's card lands in the middle of Lou's
   fight, rustlers and a snake attack in the foot race, and the journal
   speaks of Fitch's guns before he lends them.

   *Check:* no travel offer, new happening or stray foe during a chase,
   a race, a duel or a boss fight. The handcar lesson comes once, at the
   first one you can use. The journal names only what has happened.

9. **Pieces that look like stand-ins.** The chest is a flat orange box
   with two black lines, the silver seam is a pile of boxes, pale bare
   slabs sit over the West Portal above a saw-tooth ground edge, and the
   rope on Old Thunder's horn is a stiff bar. Remake these now; the
   boulders and cave spikes are in the first borrow.

   *Check:* a still of each at arm's length, at ten metres and from
   behind. The chest has planks, straps, a catch and a lid that opens.
   The seam runs through broken stone. The slabs share the cliff's
   paint, the ground edge is soft, and the rope sags and swings through
   a full turn.

10. **Crowds past the rule.** Three to ten foes are roused at once,
    level 8 and 9 shooters join a fight beside a level 4 man, and the
    blade swings at men it cannot reach across a gap.

    *Check:* ten pulls, two of them at the Lazy K. Never more than two
    foes between wind-up and blow, never more than five roused, and
    nobody from a harder band. On roofs and decks the blade never picks
    a man out of reach. Skirting Lou's land does not start his entrance.

11. **Nobody has played one build from start to end.** A new game to the
    credits and on into free play, with no chapter saves, no debug
    damage and no help: the bot first, then a person.

    *Check:* one log, one build number, thirteen chapters, with each
    quest, level and death in it, and one restart and Continue on the
    way. Then the same build on a real iPhone, in both orientations:
    frame times on Main Street and in the coach fight, heat, sound and
    missed taps.

## Five borrows

Ranked: Polish and UI first, then the rows that hold back World and MMO.

### 1. No wrong side to the mesa

*Lifts:* P1 6 → 7 (with fix 9), P3 6 → 7. Holds G2 and P2, which slip in
the same places.

**Build.** Main Street holds up in a full turn, but a hundred steps away
the rock is plain blocks. Bring the country between the places up to the
town.

- **A family of rocks.** Replace every bare boulder and cave spike with
  about a dozen shapes in three sizes: split sandstone, stacked ledges,
  a wind-cut hoodoo, river-rounded stones, mine spoil, dripstone in
  uneven clusters. Each carries the cliff's painted bands and a worn top
  edge, and its foot meets the ground in sand, scree or scrub.
- **Ground that changes.** The cracked canyon floor stops repeating. At
  least four grounds (cracked mud, swept sand, gravel wash, trodden
  trail) fade into each other over a metre or more, and change where the
  use of the land changes.
- **Backs that show who works there.** Behind the shops, delivery doors
  with worn thresholds, loading skids, wheel ruts, a woodpile, washing
  and a privy. Above the river, two old high-water lines through broken
  ledges and driftwood. At the West Portal, timbers that bear on the
  rock, and the spoil they dug out.
- **Tunnels somebody dug.** In the tunnels and the Hollow, something
  made or left behind every 15 m or so: props with tally marks, a lamp
  niche, a dropped lunch pail, a worked-out seam.
- **Camps that differ.** Each canyon-floor camp gets one large thing no
  other has, seen from 60 m: a gallows crane, a tin smithy, a stolen
  carriage as a bunkhouse.
- **Within the budget.** The same faceted, warm, painted style, and no
  higher limit on triangles.

*How to check:* choose twenty spots off the marked trails by lot, spread
over the rim, the river floor, the backs of the shops and the
underground. At each, turn a full circle in eight stills at eye height,
at phone and at desk detail. Then look back from the telegraph wire and
up from the water. No picture shows a bare block, a hard ground edge, an
unfinished back or a support that lands on nothing, and no single plain
wall fills more than a third of one.

**Source.** Driftwood R3, the best on both rows (P1 8, P3 7): "a full
turn in Port Barnacle has no bad side, and far regions entered cold were
all finished. Backs and undersides seen from the zipline and the water
are real." See `docs/media/golden/port-barnacle-d.jpg` in its library.
Pine Hollow R3 was looked at: its P1 (7) praises finish "even on the
transport routes", but its P3 is 6. The room's need shows in its own
`docs/media/golden/west-portal-d.jpg`.

### 2. One voice in a gunfight

*Lifts:* U3 6 → 7 (with fix 6). Helps G6 and M7 hold.

**Build.** The HUD is quiet on the road and shouts in a fight: a red
edge, a big ring, "Get clear", the boss's line, two health bars and a
goal, all in the top half. Give the fight the manners of the ride.

- **One line, with an order.** The line under the small map belongs to
  the job. In a boss fight the rule of the fight takes it. A blow you
  must dodge takes it from both. When the danger has passed, the line it
  pushed out comes back.
- **One bar.** The boss's or the foe's you are hitting, never both. No
  distance tag within a finger's width of it.
- **The rest waits.** Loot, level and journal lines wait until four
  seconds after the last blow, then show one at a time for two and a
  half seconds.
- **Red at the rim only.** A narrow wedge on the side the danger comes
  from, gone in half a second. The ring stays on the ground, and the
  ground under it can be seen. "Get clear" shows only for a blow worth a
  third of your health or more.
- **The middle is for shooting.** Nothing there but the crosshair, a
  prompt and hit numbers, and the numbers rise beside the foe, not over
  the blow. Result and timer cards go to the side.
- **Eyes behind you.** With a gun drawn, a thin ring round the crosshair
  still tells where unseen foes stand.
- **Quiet again.** Five seconds after a fight, health, bars and fight
  buttons have faded in all three layouts. No thumb button moves.

*How to check:* film the siege of the Lazy K, the raid on Main Street,
the Deacon and the Silver Queen in portrait, landscape and on a desk,
and step through at four frames a second. No frame holds two
instructions or two bars, no two texts touch, and the middle is clear.
Set off a dodge warning while aiming at the Queen's coil and while
backing along Hobb's burning planks: you can read one instruction, see
the whole target and its tell, and see the job return afterwards.

**Source.** Mossgate R3, joint best on U3 (7): "At rest only the book,
tracker, minimap and thumbs; HP and the large tracker fade in quiet
legs and HP comes up in combat; an event can take over the
next-step slot." In a fight: `docs/media/hud/fight-p.jpg` in its
library, one health bar, one quest line, one map, and the foe's plate
over the foe. Its loot lines "stack three deep", which is why the
waiting order is spelled out. Nine Dragon R3 (7) "fades to almost
nothing when you walk", but its "notices stack at the moment something
starts", so it adds nothing to the build. Driftwood R3 and Cratefall R4
have 6, and Pine Hollow R3 has 5 because "text piles up at the moments
that matter".

### 3. The way goes by the door

*Lifts:* W10 6 → 7 (with fixes 5 and 10). Helps U9, M3 and M6 hold, and
P4 by removing the snags.

**Build.** The mark is a straight line on a mesa with five floors, so it
points into walls. Players lost minutes looking for Ada, for Fitch's
porch and for the ladder under the wharf. Make the mark know the way.

- **Next turn, not the end.** The mark stands on the next thing you must
  reach: the street corner, the stair foot, the lift, the ladder, the
  usable door. The line under the goal says it with its distance: "By
  the Long Drop, 60 m". When you pass it, it moves on once. It never
  flips back and forth, and never stands behind a wall you cannot pass.
  It turns to the person only when the approach is clear.
- **It names the climb.** Where the way goes up or down, the mark stands
  at the foot of it and the line says the move: climb, jump, ladder,
  lift, wire. The distance is counted along the way, so it only falls
  while you go right, and a hop on the spot does not change it.
- **Ask, and the ground answers.** One press on the goal line, or a key
  on a desk, turns the view to the next turn and stamps up to six
  hoofprints along the way there for four seconds. Nothing trails you
  the rest of the time.
- **Everywhere, and with a gun drawn.** It works indoors, in the butte
  and from the water, and in first person a clear arrow stays at the
  edge. The small map draws the same way. On horseback it avoids ladders
  and logs, and says where to leave her.
- **Somebody at the counter.** In shop hours the seller is there, or a
  hand bell brings them within five seconds. A painted sign over each
  door names the trade.
- **A landmark for every road.** From every fork on the rim and the
  canyon floor you can see one of four things: the Long Drop's tower,
  the mission's bell tower, the Widow's Needle, the train's smoke.
  Fingerposts name each arm and its levels.
- **Nothing on the way grabs you.** Posts, the trough and fence corners
  let you slide past, with a horse's width between them. The high
  boxcar's handhold can be reached from either side. A path beside a
  deadly drop has a rail, a rope or a lip.
- **Aboard without the wait.** Pull a signal and the train slows for
  you, or take the handcar: never over 30 seconds beside the line.

*How to check:* a bot that only walks at the mark goes from the lift to
Ada in under 60 seconds and from Ada to Fitch in under 60. It reaches
every main goal and every shop from ten starting points each, never
stopped for more than three seconds, and no mark changes its mind twice
in ten seconds. Miss one turn on purpose on each of four routes, both
ways: the next cue brings you back. Ask at sixteen turns in a row, in
town, in the butte and by the river: no print leads into a wall. Two
people new to the game find Fitch without asking.

**Source.** Cratefall R4 for the press and the prints. Its W10 is 5, for
two doorways that drop you out of the world, but this part held: it
"turns you to the next leg and draws it on the ground: 16 legs in a row
round the western courses never met a wall". See
`docs/media/hud/route-p.jpg` in its library: up to six marks, four
seconds. The rest is the outside bar, as no room does W10 well (best 6):
the catalogue's Wind Waker rule of a landmark always in view, a railed
lethal edge, no snag on a marked route, and level bands that rise with
distance. Other reviews show what to avoid. Nine Dragon R3 (W10 6): the
arrow "ends under a shelf 2.3 m up, nothing says it is a jump, and the
distance flickers between 4 and 16 m as you hop". Pine Hollow R3 (W10 6):
the guide line "cut through logs a horse cannot jump", and a marker "led
into a wall". Driftwood R3 (W10 5): the mark flipped about once a second
at a stair for over 80 seconds. Mossgate R3 shows one part done well:
"fingerpost plates name every arm with its levels".

### 4. Eighteen true rumours

*Lifts:* W8 6 → 7. Helps M1 and M5 hold.

**Build.** There are 31 chests and 56 finds, but nothing in the world
points at them, and a chest pays $13 to a rider with $5,900. Give people
something to say, and give the walk something at its end.

- **Eighteen of the chests that exist get a spoken clue:** six on the
  tops, six in the canyon, six underground. Each comes from somebody
  with a reason to know, and names a landmark. A bunkhouse lodger:
  "Count three bunks from the stove. The fellow who slept there wore
  spurs to bed."
- **The journal keeps it** in the speaker's words until the chest is
  opened. The map does not pin it, however near you stand; it gets its
  mark only when you have opened it. The page is in three parts, tops,
  canyon and underground, each with its count ("2 of 6"), so you always
  know how high to look.
- **A sign on the spot.** Within 25 m of each, something you can see if
  you know to look: heel scars on the third bedstead, a boot on a post,
  a cairn, a scrape in the paint.
- **A thing, not only money.** Each of the eighteen holds something to
  wear, use or keep, and a line on whose it was: engraved spurs and a
  pay slip with a name, a gun fitting, a hat, a tonic recipe.
- **One find opens another.** Six of the eighteen things say something
  themselves: the name on the pay slip is a man who still works the
  pumps, and he knows the next place. At least three of the six lead to
  another layer. What they say goes in the journal like any rumour.
- **Pay by the country.** Every chest pays at least a third of what a
  bounty pays in its band. The records page counts rumours proved.

*How to check:* somebody who has never seen the map follows one rumour
in each of the three layers, by words and signs alone, after closing and
reopening the journal, each in under six minutes. The lid opens, the
thing is in the bags, and the count goes up once, also after a reload
and when the chest was opened before the rumour was heard. Each of the
six things leads to its next chest with no other help. In the first
hour, away from the main story, a player hears at least two. A list of
all 31 shows none under a third of its bounty.

**Source.** Pine Hollow R3 (W8 7) for the rumours: "Townsfolk tell
rumours, the journal keeps them, and they are true: the lodge hint led
to the Smuggler's Crate, 40 silver and a recipe", with 24 caches, six to
a realm. Its fault is turned round here: walking near a cache there "pins
it on the map, which takes the search out of the hint". Nine Dragon R3
(W8 8, the best) for the chain and the counts: "Every district counts its
viewpoints and hidden things", and turning over a resident's photograph
"paid twelve coins and pointed at another door". Its fault is turned
round too: "The count gives no hint of where or how high to look."

### 5. The storm glass

*Lifts:* M11 6 → 7. Helps G5 and W11 hold.

**Build.** The sun never moves here, and that stays. So the mesa keeps
time by its weather, and the weather changes where you can go.

- **A clock you can read.** A brass storm glass hangs by the telegraph
  office, and a small one sits on the rim of the round map. It shows the
  weather now, the next one, and the minutes left. The telegraph clerk
  calls each change a minute ahead.
- **Three weathers in a round of about 20 minutes.** *Clear:* as today,
  and the longest. *Dust:* the storm that exists, now three to four
  minutes, its wall seen coming up the canyon. *Dry lightning:* new,
  about three minutes, a violet sky and no rain, strikes on the high rim
  and thunder down the shafts. Each has its own light, sound and lines
  from people in the street.
- **Dust uncovers.** The wind scours the sand off three buried places: a
  lost siding with a freight car, a wagon train in the gulch, a stair
  down to a shut mine. Each is open from the storm's height until four
  minutes after it, and holds one small task and one thing found nowhere
  else. Fifteen seconds before it closes you hear it. The sand waits
  until you are clear.
- **Lightning points.** Silver answers it. For those minutes hidden
  seams and lost strongboxes hum and glint from about 40 m, and outlaws
  in tin keep off the high rim.
- **It never holds up the story.** No job waits for a weather, no
  weather starts in a staged scene, a duel or a boss fight, and the long
  way round is always open.
- **A reason tomorrow.** The first storm of each day uncovers a
  different one of the three first, and the records page counts places
  uncovered and storms ridden out.

*How to check:* stand on one spot for two full rounds: each weather
comes at the minute the glass said, both times. All three buried places
can be entered in their time and at no other. Stay inside one past its
time: nobody is trapped or hurt. Finish a story job without once waiting
for the glass. The phone's drawing limits are not raised.

**Source.** Driftwood R3 (M11 8, joint best): "Day and night, storms and
a visible tide clock all change what you see and can reach." The clock
sits on the small map, and a happening gives three minutes to dig four
spots before the sea returns
(`docs/media/features/low-tide-treasure-p.jpg` in its library). Pine
Hollow R3 (M11 7) has showers but, like this room, a sun that never
moves. Cratefall R4 (M11 8, joint best) was weighed and left: its storm
"gives the same roads another purpose", as the dust does here, but much
of its return list "is a tally to fill".

## Projected scores

If every check passes. Only rows a fix or a borrow really touches move.

| Row | Now | After | What moves it                               |
|-----|----:|------:|---------------------------------------------|
| P1  |   6 |     7 | Fix 9, borrow 1                             |
| P3  |   6 |     7 | Borrow 1                                    |
| P4  |   6 |     7 | Fixes 2, 3 and 7, and borrow 3's snags      |
| U3  |   6 |     7 | Borrow 2, fixes 1 and 6                     |
| U11 |   4 |     7 | Fixes 1 and 8: no dev text, hints on time   |
| G4  |   6 |     7 | Fixes 2 and 6                               |
| M11 |   6 |     7 | Borrow 5                                    |
| W8  |   6 |     7 | Borrow 4                                    |
| W10 |   6 |     7 | Borrow 3, fixes 5 and 10                    |

| Category    |      Now |    After |
|-------------|---------:|---------:|
| Polish      |     6.50 |     7.00 |
| UI          |     6.80 |     7.20 |
| Graphics    |     7.33 |     7.50 |
| Animation   |     7.38 |     7.38 |
| MMO         |     7.42 |     7.50 |
| World       |     7.83 |     8.00 |
| **Overall** | **7.21** | **7.43** |

**How sure.** P4 and W10 are the bold ones: no zone has scored 7 on
either. If both stay at 6, Polish is 6.83, World 7.92 and the overall
7.39. Polish reaches 7 only if all three of its rows land. U11's three
points come from one default and some timing, not from a borrow.

**Held on purpose.** P7 stays at 7: a clean whole run could earn an 8,
but the run is proof, not work, and it is not made yet. U8, U9, M6, M7,
M8 and P2 are helped and not raised. U4 and P6 stay unscored.

## Not this round

- **Boss moments that are off:** Crowe's shut valve, the ride on Old
  Thunder and hanging from Bess's tender, until each can be won with
  ordinary gear. The bosses are at 8 already.
- **A moving sun.** The zone is one long sunset by design.
- **The dead ride to the Queen:** 88 seconds of dark tunnel.
- **Common things that react when hit.** The best next step on physics
  once the lens and the bodies are right.
- **Levels from the story, not the fights.** Measure it in the whole run
  first, now that foes are tougher.
- **Happenings with no cost,** and a raid that sends level 10 men at
  level 20.
- **Races** with no line between gates, and the gallery's short prompt.
- **Shops:** no way to sell all pelts at once.
- **The desk:** a small hot bar, one job in the tracker, no running
  chat.
- **Faces and twins** among the sixty; drifters with no work of their
  own.
- **Loading:** the title picture again, no tip, 42 seconds on a slow
  line.
- **The crank gun and the sound:** both want a person's verdict.

## Where the drafts differed

**Borrows.** Both drafts chose the same first subject (the bare sides),
the way to the door, the quiet fight, exploring and a world clock.

- **The lens** (Opus's second borrow; a fix in Codex's): kept as fix 2,
  with Opus's arm and hour-long bot walk. Every camera fault the review
  names is a repair, and that freed a slot. Opus's fifteen kinds of
  thing that react when hit were left for later: the review names no
  such fault here.
- **Exploring** (Codex's own borrow; inside Opus's storm glass): kept
  apart, so that each has its own check. Codex's eighteen clues in
  chests that exist, with Opus's sign within 25 m and floor on pay.
- **The clock:** Opus's storm glass over Codex's lantern shift. Codex's
  three minutes of blue dusk move a light the zone's own description
  holds still, and the review's complaint is also that weather is "dust
  or no dust". Codex's rules were kept: a warning sound, nobody caught
  by the closing, the story never waits, and two rounds watched from one
  spot.
- **The bare sides:** Opus's rock, ground, tunnels and camps, with
  Codex's backs that show use and its views from the wire and the water.
- **The quiet fight:** Codex's order of one line that gives way and
  comes back, with Opus's rim, clear middle and waiting list.
- **The way:** Opus's mark, counter and landmarks, with Codex's missed
  turns and boxcar. Codex counted P4 here; most of it is counted under
  the fixes instead.

**Fixes only one draft had, or placed elsewhere**

- **Waking near the fight:** a fix in Opus, inside a borrow in Codex.
  Kept as a fix, at Codex's 30 seconds over Opus's 45.
- **Crowds and the blade's reach:** Codex, inside a borrow and a fix;
  Opus left crowds for later. Kept as fix 10. The review names both, and
  it ranks crowds third of its gaps.
- **Happenings and stray foes at the wrong moment:** Opus. Kept.
- **Ada's talk on the rails:** Codex. Kept; the review names it.
- **The bag after Fitch:** Codex. Kept as one line, since the review
  could not repeat it in eight tries.

No fix was dropped for want of support in the review.

**Scores.** U11 is Opus's 7 over Codex's 6: both faults the review names
are removed, and its hints already "come once, in plain words". P7 is
Codex's 7 over Opus's 8.

```json
{"room": "Brasscap Mesa", "slug": "brasscap", "author": "merged",
 "review_sha": "5244717b24a7ae473d43e263707be811fadf1738",
 "fix_first": [
  "A clean start, frame counter off by default",
  "Lens out of beasts, posts and the hero's hat",
  "The mare balks at cliffs",
  "The race start no longer dismounts",
  "Wake up near the fight",
  "Boss titles whole and faces in frame",
  "No people or pages caught half ready",
  "No offers in a chase, race or boss fight",
  "Remake the chest, seam, portal and rope",
  "Fair crowds, and a blade that knows its reach",
  "One whole run on one build"],
 "borrows": [
  {"title": "No wrong side to the mesa",
   "criteria": ["P1", "P3"], "source": "Driftwood R3"},
  {"title": "One voice in a gunfight",
   "criteria": ["U3"], "source": "Mossgate R3"},
  {"title": "The way goes by the door",
   "criteria": ["W10"], "source": "outside, Cratefall R4"},
  {"title": "Eighteen true rumours",
   "criteria": ["W8"], "source": "Pine Hollow R3, Nine Dragon R3"},
  {"title": "The storm glass",
   "criteria": ["M11"], "source": "Driftwood R3"}],
 "projected": {"G": 7.50, "W": 8.00, "M": 7.50, "A": 7.38, "U": 7.20,
               "P": 7.00}}
```
