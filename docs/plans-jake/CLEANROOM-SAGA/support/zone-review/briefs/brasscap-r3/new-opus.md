# Round-3 brief: Brasscap Mesa

> Written by: Claude

- **Room:** Brasscap Mesa (`brasscap`). **Author:** opus.
  **Date:** 2026-12-26.
- **Review:** round 3, made at
  `5244717b24a7ae473d43e263707be811fadf1738`. This is a refresh: the
  room has not been reviewed again since, but the catalogue has changed.
- **Overall 7.21.** Two rows (the phone HUD and the frame rate) are
  unscored until a real iPhone runs it.

| Category                    | Score | Rows under 7                 |
|-----------------------------|------:|------------------------------|
| P Polished, no slop         |  6.50 | P1 6, P3 6, P4 6             |
| U UI and HUD                |  6.80 | U11 4, U3 6                  |
| G Graphics                  |  7.33 | G4 6                         |
| A Well animated             |  7.38 | none                         |
| M Good and fun MMO          |  7.42 | M11 6                        |
| W Good zone, content, world |  7.83 | W8 6, W10 6                  |

Two categories are under 7: **Polish**, then **UI and HUD**. The
fix-first list alone brings UI over the line. Polish needs three or four
rows to rise, so the first two borrows go there.

## What landed since the review

Read from the commits up to `0b72e696`. None of them plainly closes a
gap the review names, so nothing drops off the list below. Three come
near:

- **Foes gain health as your arms improve** (`17a73bd4`, `4455947f`).
  This makes late sweeps less soft. Levels stay as they were, so a raid
  at level 20 still sends level 10 men.
- **The Deacon's flood comes once and can be left** (`a3d5ff4d`,
  `f9172508`). It mends an endless loop the review never met. It does
  not touch his slipping out of the portrait frame.
- **A stream of hits counts up in one number** (`c80b57e2`), for
  automatic guns only. Other guns' numbers still cover the blow.

The crank gun is new and unreviewed. It is not scored here. The frame
counter is still on by default in the newest version.

## Fix first

Nothing scored 0 to 2 in the review, and no step is impossible to
finish. These are the faults to clear before any new work, worst first.

1. **The frame counter is on for every player.** A developer's line of
   frame rate, script time and picture size sits at the bottom left all
   game, over the staged scenes too. Make it off by default, and off for
   anyone whose save has it on only because that was the default.
   *Check:* a fresh game on the plain address, in portrait, landscape
   and on a desk, shows no developer text from the title to the credits.
   It appears only after the player turns it on in Settings.
2. **The lens ends up inside the big ones.** It sits inside the Silver
   Queen for seconds, Old Thunder's underside fills the frame, and a
   post hides Ma Hobb at firing range. *Check:* play each of those three
   fights whole, in portrait and on a desk. No frame is taken from
   inside a body, and the boss is never hidden by a post for more than
   half a second.
3. **The horse slides down cliffs.** She went about 100 m down a rock
   face unharmed and stood half inside the rock at the foot. *Check:*
   ride at twelve cliff edges round the rim, at a walk and at a gallop.
   She balks or turns at every drop she could not survive. She never
   comes to rest with a leg or her belly in the ground.
4. **The race start throws you off your horse.** Starting a race and
   getting down share one key, and "Dismount" holds the prompt slot for
   the whole ride. *Check:* ride up to every mounted race and press the
   prompt. The race starts ten times out of ten. Dismount shows only
   when she stands still and nothing else is on offer.
5. **You wake up far from the fight.** Falling in the Pump House or
   under Ma Hobb's wharf puts you at the first station, a lift, a town
   and an ore cart away. The Queen's and Crowe's fights already do this
   right. *Check:* fall once in each mine, dungeon and boss fight. You
   are back at its door or last safe lamp, and can be fighting again
   within 45 seconds.
6. **Bosses are cut off.** In phone landscape the title reads "Boss of
   th...", the distance tag prints over the boss bar, the Deacon leaves
   the portrait frame for half a second in his entrance, and the top bar
   cuts Boiler Bess off at the shoulders in hers. *Check:* a still of
   every boss bar and every boss entrance, in the three layouts. The
   full title is readable, nothing overlaps, and the head is in the
   frame below the bar at every quarter second.
7. **People and pages caught half ready.** After the ending the hero
   stands inside Sato. In the roll call hands go through hats and
   chests. The rider page opens on a floating necktie or a hat. At the
   Halt there is a second and a half of black with the HUD already up.
   *Check:* play comes back from every scene with at least a metre
   between the hero and anyone else. The figure and her clothes appear
   together or not at all. The HUD never shows over black.
8. **Offers at the wrong moment.** The handcar is offered in the middle
   of the opening chase, a happening's card lands in the middle of Lou's
   fight, rustlers and a snake attack in the foot race, and the journal
   speaks of Fitch's loaned guns before he lends them. *Check:* no
   travel offer, new happening or stray foe during a chase, a race or a
   boss fight. The journal names only what has happened.
9. **Four pieces look like stand-ins.** The chest is a flat orange box
   with two black lines, the silver seam is a pile of boxes, pale bare
   slabs sit over the West Portal above a saw-tooth ground edge, and the
   rope on Old Thunder's horn is a stiff bar. Remake these four now. The
   rest of the rock is in the first piece of new work. *Check:* a still
   of each at two metres and at ten. The chest has planks, straps, a
   lock and an opening lid, the seam reads as ore in rock, the slabs
   share the cliff's paint, the ground edge is soft, and the rope hangs
   and swings.
10. **Nobody has played one version from start to end.** Run a new game
    to the credits on one build, with no saved chapters, no debug damage
    and no help, by the bot first and then by a person. *Check:* one log
    for one build, from level 1 to the roll call, with every quest,
    level and death in it. Then the same build on a real iPhone, noting
    frames, heat and any refresh.

## Five borrows

### 1. The same hand off the road as on Main Street

**Lifts:** P1 6 → 7, P3 6 → 7; holds G2 7 and P2 7 where they slip.

**Build**

Main Street is finished from every side, but a hundred steps away the
rock is plain blocks. Bring the country between the places up to the
town.

- **A family of rocks.** Replace every bare boulder and cave spike with
  about a dozen shapes, in three sizes: split sandstone, stacked ledges,
  a wind-cut hoodoo, river-rounded stones, mine spoil, dripstone and so
  on. Each carries the cliff's painted bands, a worn top edge, and a
  foot that meets the ground with drifted sand, scree or scrub. None
  stands on the ground like a dropped box.
- **Ground that changes.** The cracked canyon floor stops repeating: at
  least four grounds (cracked mud, swept sand, gravel wash, trodden
  trail) that fade into each other over a metre or more. No straight or
  toothed seam anywhere on the map.
- **A back to everything.** The long plain siding behind the shops gets
  back doors, woodpiles, washing, barrels, a privy and patched boards.
  Tunnels and the Hollow get something made or left behind every 15 m or
  less: props with tally marks, a lamp niche, a dropped lunch pail, old
  rails, a seam worked out.
- **Camps that differ.** Each canyon-floor camp gets one large thing no
  other has, seen from 60 m: a gallows crane, a tin smithy, a stolen
  carriage as a bunkhouse.
- **Within the budget.** Same low-poly, warm, painted style, and no
  higher limit on triangles.

*Check:* choose twenty spots off the marked trails by lot, four in each
of the five layers of the mesa. At each, turn a full circle in eight
stills, at eye height, on a phone and a desk. Nobody who sees the 160
pictures can point at a bare block, a repeated floor or a hard seam. A
walk through any tunnel passes something made by hand every 15 m.

**Source**

Driftwood R3, the catalogue's best on both rows (P1 8, P3 7). Its
review: "Neither lane met a grey box, stand-in or missing model on
either layer", and "Backs and undersides seen from the zipline and the
water are real"; far regions entered cold were all finished. For the
amount, see its media library, `docs/media/golden/port-barnacle-d.jpg`.
Pine Hollow R3's P1 (7) adds that finish must hold "even on the
transport routes". Pine Hollow is no model for P3 (6: torn rock near the
lens). The room's own need shows in
`docs/media/golden/west-portal-d.jpg` and
`docs/media/hud/storm-card-l.jpg`, where bare cubes stand beside good
tents.

### 2. A lens that rides like a good horse, in a world that gives

**Lifts:** P4 6 → 7, G4 6 → 7; protects M7 7 and M9 8.

**Build**

The fix-first list mends three fights. This makes the rule hold
everywhere, and lets the world answer when you touch it.

- **Never inside.** The lens is a thing with a size, on an arm. When a
  wall, post, banner, animal or boss comes between it and the hero, the
  arm shortens quickly and lengthens again slowly. It stops before rock,
  never in it. Thin things such as posts, rails and lamp irons fade out
  instead of pushing it.
- **Room for the big ones.** Beside anything larger than a coach, the
  arm goes longer and lower, and the picture holds both the hero and the
  part of the beast that will strike next.
- **Level on a ledge.** On an edge, stair or slope the lens stays near
  the horizon. It never tips to look down on a hat unless the player
  tips it. Indoors it settles by itself in a corner that shows the door.
  On the train it looks along the cars through a curve.
- **No bodies in bodies.** People, horses and foes keep a step apart.
  The hero slides along posts, troughs and fence corners instead of
  stopping, and stops running when a wall stops her.
- **Things answer.** At least fifteen kinds of common thing react when
  hit, ridden into or shot: bottles, barrels, crates, hanging signs,
  lanterns, washing, saloon doors, chairs, buckets, ore carts,
  tumbleweed, fence rails. They fall, swing or roll, and come to rest
  without a shiver.

*Check:* a bot walks and rides every street, room, tunnel and rim trail
with a random turn of the lens every two seconds, for an hour. It counts
frames where the lens is inside anything (none), frames where something
other than the hero fills over half the picture (under 1 in 200), and
places where a held stick gives no movement for two seconds (none on a
marked trail). A person hits each of the fifteen kinds once and sees it
move.

**Source**

The outside bar, because no room does P4 well (the best is 6
everywhere): the catalogue's Breath of the Wild line, "things you hit
move, nothing you walk on snags, and the camera pulls in rather than
clipping through", and the PS5-feel plan's spring arm "that never ends
up inside rock". For framing, Driftwood R3 (G4 7, the only 7): its
landmarks "anchor almost every horizon" and its cutscenes "frame faces
and hands well". Take that part only; its review says its own lens fails
inside big bosses. Pine Hollow R3 was looked at and left: P4 6 and G4 6,
"the camera pushes into porch walls".

### 3. One voice at a time in a gunfight

**Lifts:** U3 6 → 7, supports U11 4 → 7; helps G6 and M7 hold.

**Build**

The HUD is quiet on the road and shouts in a fight: red edge, big ring,
"Get clear", the boss's line, two health bars, a goal and a caption, all
at once in the top half. Give the fight the same manners as the ride.

- **Four places, one thing in each.** Top left is the small map and one
  line of goal. Top middle is one bar, the boss's or the foe's you are
  hitting, never both. Low middle is one caption. One slot on the side
  takes toasts. Whatever arrives second waits its turn or is dropped.
- **An order.** Danger beats the boss's rule, which beats the caption,
  which beats loot and levels. Loot, level and journal lines wait until
  four seconds after the last blow, then show one by one for 2.5 seconds
  each.
- **The boss's rule takes the goal's line.** While the rule shows, the
  goal is gone. No distance tag is drawn within a finger's width of a
  bar.
- **Red at the rim only.** The red edge covers at most the outer tenth
  of the screen, on the side the danger comes from, and is gone in half
  a second. The ring stays on the ground, and the ground under it can
  still be seen. "Get clear" shows only for a blow that would take a
  third of your health or more.
- **The middle is for shooting.** Nothing but the crosshair, prompts and
  numbers between 30 and 70 % of the width and 22 and 75 % of the
  height. Hit numbers rise beside the foe, not over the blow.
- **Eyes behind you.** With a gun drawn, a thin ring round the crosshair
  or the shrunken map still tells where unseen foes stand.
- **Quiet again.** Five seconds after a fight, health, bars and fight
  buttons have faded in all three layouts.

*Check:* film the Lazy K siege, the raid on Main Street, the Deacon and
the Silver Queen in portrait, landscape and on a desk. Step through at
four frames a second. No frame holds more than four pieces of text, two
texts never touch, no title is cut short, and the clear middle is clear.
In a quiet minute on the rim no more than the map, one goal line and the
thumb buttons are left.

**Source**

Mossgate R3, the only zone at 7 on U3: "At rest only the book, tracker,
minimap and thumbs; HP and the large tracker fade in quiet legs and HP
comes up in combat; an event can take over the next-step slot." Its
shape in a fight: `docs/media/hud/fight-p.jpg` in its library, with one
health bar, one quest line, one map, and the foe's plate over the foe.
Its weakness (loot lines three deep) is why the waiting order is spelled
out above. The newest rooms are no help here: Driftwood R3 has U3 6, and
Pine Hollow R3 has U3 5, because "text piles up at the moments that
matter".

### 4. The way goes by the door

**Lifts:** W10 6 → 7; helps U9, M3 and M6 hold their 7, 8 and 7.

**Build**

The mark is a straight line on a mesa with five floors, so it points
into walls. Players lost minutes looking for Ada, for Fitch's porch and
for the ladder under the wharf. Make the mark know the way.

- **Next turn, not the end.** The mark stands on the next thing you must
  reach: the street corner, the stair foot, the lift, the ladder, the
  usable door. The line under the goal says it in words with its
  distance: "By the Long Drop, 60 m". When you pass it, it moves on
  once. It never flips back and forth, and never stands behind a wall
  you cannot go through.
- **Drawn where you look.** The small map draws the same way as a dotted
  trail, through doors and along stairs. In first person a clear arrow
  at the edge of the picture shows it too. On horseback the way avoids
  ladders and logs, and says where to leave her.
- **Somebody at the counter.** In shop hours the seller is at the
  counter, or a hand bell on it brings them within five seconds. A
  painted sign over each door names the trade, and each counter says
  whose it is.
- **A landmark for every road.** From every fork on the rim and the
  canyon floor you can see at least one of four things: the Long Drop's
  tower, the mission's bell tower, the Widow's Needle, the train's
  smoke. Fingerposts at the forks name each arm and its levels.
- **Aboard without the wait.** Beside the line, the wait for the train
  is never over 30 seconds: pull a signal and she slows, ride alongside,
  or take the handcar.
- **Edges and levels.** Any trail beside a deadly drop has a rail, a
  rope or a lip. A foe four or more levels above the place's band is
  seen or heard before it can reach you.

*Check:* with a fresh game, a bot that only walks at the mark finishes
the way from the lift to Ada in under 60 seconds and from Ada to Fitch
in under
40. It reaches every main quest goal and every shop from ten starting
    points
each without stopping for more than three seconds. A log shows that no
mark changes its mind twice within ten seconds. Two people new to the
game find Fitch without asking.

**Source**

The outside bar, because no room does W10 well (best 6): the catalogue's
Wind Waker rule of "a landmark always in view", a railed lethal edge and
no snag on a waymarked route. The nearest working pieces are Signal
Dunes R2, where "the HUD names every turn", and Pine Hollow R3 (W10 6,
U6 7), whose round map has "a facing wedge and the guide line, good
enough to recover your way". Both also show what to avoid: Pine Hollow's
line "cut through logs a horse cannot jump", and Driftwood R3's mark
flipped about once a second at a stair for over 80 s (W10 5). Hence the
rule that it moves on once.

### 5. The storm glass

**Lifts:** M11 6 → 7, W8 6 → 7; helps W11 and G5.

**Build**

The sun never moves here, and that stays. So the mesa keeps time by its
weather, and the weather changes where you can go and what you can find.

- **A clock you can read.** A brass storm glass hangs by the telegraph
  office, and a small one sits on the rim of the round map. It shows the
  weather now, the next one, and the minutes left. The telegraph clerk
  calls each change a minute ahead.
- **Three weathers in a round of about 20 minutes.** *Clear:* as today,
  the longest. *Dust:* the storm that exists, now 3 to 4 minutes long,
  with its wall seen coming up the canyon. *Dry lightning:* new, about 3
  minutes, a violet sky, no rain, strikes on the high rim and thunder
  down the shafts. Each has its own light, sound and lines from people
  in the street.
- **Dust uncovers.** The wind scours sand off three buried places: a
  lost siding with a freight car, a wagon train in the gulch, a stair
  down to a shut mine. Each can be entered only from the storm's height
  until four minutes after it. Then the sand drifts back and puts you
  outside, unhurt. Each holds one small task and one thing found nowhere
  else.
- **Lightning points.** Silver answers it. For those minutes, hidden
  seams and lost strongboxes hum and glint, seen from about 40 m, and
  outlaws in tin keep off the high rim.
- **True rumours.** At least twelve people each know one rumour about
  one hidden thing, with a landmark and, for some, a weather: "When the
  dust lifts, look where the rails stop." The journal keeps them in the
  speaker's words. The map does not pin the spot; it gets a mark only
  when you have opened it. A sign that can be seen stands within 25 m of
  each: a cairn, a boot on a post, a scrape in the paint.
- **Worth the walk.** A hidden chest pays for its level band, at least a
  third of what a bounty there pays, and at least half of them hold a
  thing and not only money: a fitting, a hat, a page, a tonic recipe. No
  more $13 for somebody with thousands.
- **A reason tomorrow.** The records page counts places uncovered,
  rumours proved and storms ridden out. The first storm of each day
  uncovers a different one of the three places first.

*Check:* wait one full round and see three weathers, each at the minute
the glass said. All three buried places can be entered during their time
and at no other, and nobody is ever trapped in one. Someone who has
never seen the map follows three rumours to their finds by words and
signs alone, each in under six minutes. In fifteen minutes away from the
main story a player meets at least two finds. No chest on a list of all
of them pays less than a third of a bounty in its band.

**Source**

Two of the newest reviews. The clock is from Driftwood R3 (M11 8, joint
best): "Day and night, storms and a visible tide clock all change what
you see and can reach", with a countdown on the minimap and three
minutes to dig four spots before the sea returns
(`docs/media/features/cache-d.jpg`, and "Low-Tide Treasure" in its
features README). The rumours are from Pine Hollow R3 (W8 7, joint
best): "Townsfolk tell rumours, the journal keeps them, and they are
true", with 24 caches. Its fault is turned round here: walking near one
there "pins it on the map, which takes the search out of the hint".
Cratefall R3 (M11 8) was weighed too, but its weather "mostly changes
mood rather than play".

## Projected scores

Rows not listed keep their score.

| Row | Now | Then | Why                                             |
|-----|----:|-----:|-------------------------------------------------|
| U11 |   4 |    7 | Fix 1 and 8: no dev text, hints at their moment |
| P1  |   6 |    7 | Fix 9 and borrow 1                              |
| P3  |   6 |    7 | Borrow 1                                        |
| P4  |   6 |    7 | Fix 2, 3 and 7, borrow 2                        |
| P7  |   7 |    8 | Fix 10: one whole run on one build              |
| G4  |   6 |    7 | Fix 2 and 6, borrow 2                           |
| U3  |   6 |    7 | Fix 6 and borrow 3                              |
| W10 |   6 |    7 | Fix 5 and borrow 4                              |
| W8  |   6 |    7 | Borrow 5                                        |
| M11 |   6 |    7 | Borrow 5                                        |

| Category                    |      Now |     Then |
|-----------------------------|---------:|---------:|
| P Polished, no slop         |     6.50 |     7.17 |
| U UI and HUD                |     6.80 |     7.20 |
| G Graphics                  |     7.33 |     7.50 |
| A Well animated             |     7.38 |     7.38 |
| M Good and fun MMO          |     7.42 |     7.50 |
| W Good zone, content, world |     7.83 |     8.00 |
| **Overall**                 | **7.21** | **7.46** |

**How sure.** P4 and W10 are the bold ones: no zone has scored 7 on
either. If both stay at 6, Polish is exactly 7.00, W is 7.92 and the
overall is 7.42, so every category still reaches 7. Polish has no more
slack than that: it then needs P1, P3 and the whole run all to land.
U11's three points come from one default and some timing, not from a
borrow.

## Not this round

- **Boss moments that are off.** Crowe's shut valve, the ride on Old
  Thunder and hanging from Bess's tender are built and switched off. The
  bosses are at 8 and the room's notes say the bot loses two of them
  with weak gear. They need balancing, or dropping for good.
- **Day and night.** The zone is one long sunset by design. The storm
  glass gives the world a clock without breaking that.
- **The dead ride to the Queen.** 88 seconds of dark tunnel with nothing
  to do. Worth a task on the cars, but the density row is already at 8.
- **Crowds.** Three to ten foes roused at once strain the rule of two
  attackers. Borrow 3 clears the view; the count itself is for later.
- **Levels from the story.** The first hand-in pays 800 XP against 150
  from fights, and the main quests alone reach the cap.
- **Happenings with no cost.** Nobody on Main Street speaks of a lost
  raid, and at level 20 it still sends level 10 men.
- **Races.** No line between gates, and one gate hides behind the ranch
  house.
- **Shops.** No way to sell all pelts at once, and three taps an item.
- **Tracker.** It holds one job, so side work vanishes until the journal
  is opened.
- **Faces and twins.** Hard hair and mouths up close, and a few bodies
  shared by the sixty in the line.
- **Drifters.** They ride the roads but do no job of their own.
- **Loading.** The title picture again, with no tip, and 42 seconds on a
  slow line by the room's own count.
- **The crank gun.** New since the review. It wants a person's verdict.
- **Sound.** Nobody has listened to the voices or the music yet.

```json
{"room": "Brasscap Mesa", "slug": "brasscap", "author": "opus",
 "review_sha": "5244717b24a7ae473d43e263707be811fadf1738",
 "fix_first": [
  "Frame counter off by default",
  "Lens out of the Queen, Old Thunder and posts",
  "The horse balks at cliffs",
  "Race start no longer dismounts",
  "Wake up near the fight",
  "Boss titles and entrances fit the frame",
  "No people or pages caught half ready",
  "No offers in a chase, race or boss fight",
  "Remake the chest, seam, portal and rope",
  "One whole run on one build"],
 "borrows": [
  {"title": "The same hand off the road as on Main Street",
   "criteria": ["P1", "P3"], "source": "Driftwood R3"},
  {"title": "A lens that rides like a good horse, in a world that gives",
   "criteria": ["P4", "G4"], "source": "outside"},
  {"title": "One voice at a time in a gunfight",
   "criteria": ["U3", "U11"], "source": "Mossgate R3"},
  {"title": "The way goes by the door",
   "criteria": ["W10"], "source": "outside"},
  {"title": "The storm glass",
   "criteria": ["M11", "W8"], "source": "Driftwood R3 and Pine Hollow R3"}],
 "projected": {"G": 7.5, "W": 8.0, "M": 7.5, "A": 7.38, "U": 7.2,
               "P": 7.17}}
```
