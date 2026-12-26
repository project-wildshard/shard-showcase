# Round-3 brief: Cratefall

> Written by: Claude (Opus 5.6), one writer, 2026-12-26. Replaces the
> merged brief of 2026-12-22; opus.md and codex.md beside it are that
> version's drafts.

- **Room:** Cratefall (`cratefall`). **Author:** opus.
  **Date:** 2026-12-26.
- **Review:** round 3, made at `f565b754b7a8`. Overall **7.02**.
- **Why again:** Brasscap was rebuilt and re-reviewed on 2026-12-25 and
  now leads the catalogue on loot and economy. This room itself has not
  been reviewed again.

| Category                 | Score | Rows under 7       |
|--------------------------|------:|--------------------|
| P Polished, no slop      |  6.50 | P2 6, P3 6, P4 6   |
| A Well animated          |  6.75 | A3 6, A6 6, A7 6   |
| U UI and HUD             |  7.10 | U3 6, U9 6         |
| G Graphics               |  7.17 | G4 6               |
| M Good and fun MMO       |  7.17 | M5 6               |
| W Good zone and content  |  7.42 | W10 6              |

**Weakest:** polish, then animation, the only two under 7. Borrows 1 to
4 go there; borrow 5 goes to the one weak MMO row.

## Changed since the review

`f565b754b7a8` to `9d4e0be`. No game code has changed since the
2026-12-22 brief.

- **Stuck heroes are rescued** (`76d15a4`, `c079258`, `876fed8`): a
  hero wedged on foot is moved to open ground, and Settings has an
  Unstuck button. That ends the lasting soft locks under the Rock's
  boards and at the stable, so no fix is spent on being stuck for good.
  Neither spot was changed, so fix 7 keeps the two routes.
- **Wet ground, water and exposure** (merged at `764e729`). Light
  already scores 8, so this closes no gap named below.
- The rest is trailer, media tools and docs. Read in the source on
  `origin/main`: the "north gate" line, the quest-bar rule, the "Test
  course" label and the course pay are all still as reviewed. The other
  fixes were not re-checked, so the builder confirms each first.

## Fix first

No row scored 0 to 2.

1. **The Lock-up Puzzle miscounts.** In the Physics Yard the counter
   reached 4 of 3 with the gate shut. The gate wants two crates and the
   ball held down together, while the counter adds one each time a plate
   is pressed. *Check:* the number shown is the plates held down now; it
   falls when a crate comes off and never passes 3; two crates and the
   ball open the gate in three different orders.
2. **The scope job asks for a swap the ground forbids.** In Count the
   Holes the lookouts stand on safe ground, where changing from sword to
   bow is blocked. *Check:* at all three lookouts, sword in hand, one
   press brings up the scope and one nest is counted; the job then hands
   in at Tallyline Post.
3. **Two directions for one elite.** The burrow follow-up sends you to
   the north gate for the Gatecrasher; Odell and the map say the south
   gate, to the Docks. *Check:* every line, log entry, tracker step and
   pin says south, and following them reaches the fight.
4. **Quest-log bars never fill.** A finished 5 of 5 draws as about 6 %.
   *Check:* 0 of 5, 2 of 6 and 5 of 5 draw as empty, a third and full,
   in portrait, landscape and desktop.
5. **Odell's name floats over a bench.** On arrival the nameplate and
   "!" hang beside Odell. *Check:* walk in from the start and circle
   Odell; at 3, 10 and 20 m both sit overhead, and so do every other
   quest giver's.
6. **Messages land on top of things.** An event banner covers the
   Character panel's header, "Quest accepted" and "Level 2" cover
   Odell's face, and in landscape the waypoint label sits on the
   tracker. *Check:* with a panel or a conversation open, banners wait
   until it closes; over a full turn in landscape the label and the
   tracker never touch.
7. **Two routes that catch you.** A missed turn on the Rock's switchback
   drops you under the boards with no walk back, and the corner by the
   stable catches the horse. *Check:* fall from each turn and walk back
   onto the boards within 20 s with no menu and no rescue; ride in and
   out of the stable ten times, five at a gallop, without a stop.
8. **A ride cost 85 health and nothing said why.** It happened between
   town and Plumb Heights. *Check:* find the cause, then ride the road
   five times each way, by day and by night; a clear road costs nothing,
   and any loss shows what hit you and from where.
9. **The first camps trap the slow and cost the rest nothing.** Walking
   through wakes 13 to 21 robots, and a level-1 hero who stops is dead
   in about 18 s. One who just swings loses 9 health over 22 kills, and
   the Gatecrasher falls in 24 s at level 3. *Check, at level 1:*
   pulling one camp never wakes the next; standing still in a camp takes
   at least 30 s to kill; mashing through one camp costs 15 to 30 % of
   health. *At level 3:* the Gatecrasher lasts at least 60 s, and
   mashing without sweeping its brood loses. Keep one attacker at a time
   in this band.
10. **Leftovers.** Each yard in the west announces itself as "Test
    course", and a dark ornate slab lies loose in the plaza where the
    game starts. *Check:* each yard has a line of its own; the slab is
    gone or has a place and a use.
11. **Memory in the Titan's hall (a risk, not a crash seen).** Script
    memory read 1.45 GB there against 554 MB in the west, and a phone
    may close the page for that. *Check:* enter, fight and leave three
    times; the peak is at most half of today's, and the third exit is
    within 5 % of the first. Then 20 minutes on a real iPhone, the Titan
    included, with no reload.

## Five borrows

### 1. A clear lens on a clear road

**Lifts:** W10 6 → 7 (with fixes 7 and 8), G4 6 → 7 (with borrow 4),
and aims at P4 (6, held; see the projection).

**Build.** The view already pulls in for walls and fades people who
stand in the way. Finish the cases where it still fails, and make the
roads as clean as the view.

- **Never inside, never blank.** The lens stays outside cliffs, beams,
  planks, stalls and robots everywhere, the grapple's landing included.
  It pulls in at once and eases back over about half a second. When it
  can't keep a metre and a half from Rook, it rises over his shoulder;
  it never tips to look straight down at his head.
- **It reads the hill.** Uphill it lifts and looks along the road;
  downhill it looks out over the drop.
- **It frames the fight.** When something attacks, the view turns to
  hold Rook and the attacker together, never toward a wall. If no clear
  view holds both, it stays put and the edge warning does the job. The
  first fight, by the Blast Wall, is the test case.
- **It steps back for giants.** Against the six gate elites and the
  Crate Titan it pulls back with their height. In portrait at arm's
  length the Titan's core and the fist about to land are both in view,
  the boss bar sits above them, and hit numbers rise beside the body.
- **First person starts clear.** At the range, at Pim's bench and at the
  scope lookouts the lens moves up to the rail and off the timber. The
  summit bell is in view from its first beat, not the back of a sign.
- **Roads that never catch you.** Three legs are walked and ridden until
  nothing snags: East Gate to Tallyline Post, the south Docks gate to
  Berth Nine, and Berth Nine to Benchmark Camp. A rail runs wherever the
  road skirts a drop that hurts, and the next gate or mast shows after
  every blind turn. Voss's counter, Pim's door and the stable can be
  walked straight up to until their prompt shows.

*Check:* sample the view ten times a second over a scripted ten minutes
through the town's alleys, the Rock, the Climb Yard and all six bands,
in portrait and landscape: 0 samples inside anything solid, and no plain
surface over half the frame for longer than half a second. In 20 first
hits, five of them beside a wall, the attacker is in frame within 0.4 s
in 19, or the edge warning shows. All three legs, both ways, on foot and
at a gallop, with the waypoint hidden: no stops, no falls.

**Source:** the outside bar. No zone scores 7 on P4 or W10. The
catalogue names Breath of the Wild for P4 (the camera pulls in rather
than clipping through, nothing you walk on snags) and Wind Waker's
landmark always in view, with railed edges and no snags, for W10. The
two newest reviews are warnings, not models: Brasscap R3's lens "sits
inside the Queen for seconds" and tips down onto the hero's hat
(`cleanroom-brasscap-r3/REVIEW.md`, G4 and M9), and in Driftwood R3 "the
camera fails in the big fights" (`cleanroom-driftwood-r3/REVIEW.md`,
G4).

### 2. Nine people you would know by their shadow, and a town that acts

**Lifts:** A6 6 → 7, A7 6 → 7, part of P2 6 → 7.

**Build.** Some forty residents wear different hats over one face and
one pair of shoulders. Make nine of them people, and give the town
things to do with its hands.

- **The nine:** Odell, Ines, Brask, Voss, Pim, Wren, Tally Brock, Marlo
  Venn and Ilse Marrow. Each gets a head of their own (skull, jaw, nose,
  brow, age), a build of their own and one thing no one else wears or
  carries. Odell is round-backed with a wind-creased face, Brask broad
  and square-jawed in a captain's high collar, Pim small and quick,
  Tally peering over ledger glasses.
- **Finish the close-up.** Lids wrap the eye and the eyes rest on Rook,
  mouths close and sit level, Odell's rolled cuffs have no holes, and
  hands have fingers that can hold a mug, a pencil or a spanner.
- **Everyone else** shares at least five heads and three builds, and no
  two alike stand side by side.
- **They act what they say.** Each of the nine has a greeting, an offer,
  a warning, a thank-you and one habit, and the pose changes when the
  line does. Odell sorts work orders and points out the East Gate; Tally
  pencils in the nest count and turns the ledger round to you. The
  choice to accept a job comes after two taps at most.
- **Work you can watch.** Ten townsfolk work at something: sweeping,
  hammering, stacking loaves, mending a strap. Three of them walk a
  round of three stops with a job at each: Wim Sprocket lights the
  lanterns at dusk, Dobbin Pike carries crates from the East Gate to the
  stalls, and Tobias Crank tends the clock and the Mainspring.
- **They notice.** When a supply drop crosses the sky, people in view
  stop, look up and point.
- **The night the Titan falls.** After the Titan is beaten the whole
  yard knocks off: stalls pulled back, benches and lamps out, the clock
  ringing, Voss pouring, Pim up on a crate, pairs dancing round the
  Mainspring, others clapping Rook through to Brask, who strikes the
  Titan off the wanted sheet. At least twelve people do at least five
  different things, and it lasts until morning so you can walk through
  it.

*Check:* a black cut-out of each of the nine, hat off, is named rightly
by someone shown the cast once, 8 of 9. Six stills of any one
conversation show three clearly different poses with eyes, mouth, cuffs
and hands intact, and no hand passing through a body or a hat. Stand in
the market street at noon for 60 s: four people walking, four working,
one job finished. Set off a drop from the square: six heads turn within
3 s. The Titan's night shows its twelve people and five actions. Meeting
Odell to an accepted job takes three taps.

**Source:** two rooms, with a third for the rounds. For the faces,
Driftwood R3 (A6 9, best of all): "a cast you would know from a shadow",
with faces that hold up in close shots
(`cleanroom-driftwood-r3/REVIEW.md`, A6; in its repo
`docs/media/hud/talking-p.jpg`). For the acting, Brasscap R3 (A7 7,
level best and newest): people "lean, work, hammer, take off their
hats", and its homecoming is "a street of paired dancers, clapping
onlookers and a fiddler up on a crate"
(`cleanroom-brasscap-r3/REVIEW.md`, A7; in its repo
`docs/media/clips/homecoming.mp4`). Its slips are written into the
check: hands through hats, listeners all in one pose. The walked rounds
follow Signal Dunes R2 (A7 7), whose "walkers move between jobs"
(`cleanroom-signal-dunes-r2/REVIEW.md`, A7). The shared face shows in
this room's `docs/media/remaster/every-resident.jpg`.

### 3. Blows with the body behind them, and weapons worked by hand

**Lifts:** A3 6 → 7, part of P2 6 → 7.

**Build.** The elite finisher already has weight. Bring that down to the
ordinary swing, starting with the Shop Blade and the Trainer Bow, the
weapons a new player holds.

- **Swings you can read as a shape.** The three light blows start from
  three different sides, and each turns the hips and shoulders, not only
  the arm. The edge meets the robot about a fifth of a second in, stops
  for an instant, then carries on through it for about a third of a
  second more. The heavy goes back behind the shoulder, holds for a
  breath, comes over and ends low. The spear lunges a full stride.
- **Machines fall the way they were hit.** Each of the six families has
  a flinch for a light hit and a shove or stagger for a heavy, leans or
  topples away from the blow, and comes apart in its own way in about a
  second, before the usual burst of planks. The mite folds and drops its
  lid, the pallet jack's tracks run on without a hull, the drone spins
  into the ground, the welder staggers round its own hose, the riveter
  sits down, the sentry folds a leg and earths itself.
- **Less paint over the blow.** The flash sits at the point of contact
  and is no bigger than the robot's head, the red wash stays at the
  screen's edge, and numbers appear after the hit, off to the side.
- **First person worth looking through.** Both hands are on the bow,
  with real fingers and a cuffed sleeve, and an arrow is on the string.
  Drawing bends the limbs and brings the string to the cheek; letting go
  snaps it. A held weapon covers no more than a quarter of a portrait
  screen, and the crosshair closes as the draw fills.
- **Every shot is reloaded by a hand you see.** The next arrow comes up
  to the string, the crossbow is cranked and a bolt laid in, the rifle's
  bolt is worked and a case jumps out.

*Check:* the four sword blows, as outlines 200 pixels high at mid-swing,
can be told apart. A strip of ten frames for each family shows two
different reactions and its own death, and struck from the left it falls
to the right. In a filmed fight with three mites, numbers hidden, the
moment of contact is visible on 8 hits of 10. In a portrait first-person
still the arrow, the string and both hands can all be pointed to.

**Source:** Brasscap R3 and Driftwood R3, level best on A3 (8). Brasscap
gives the amounts: the blade "is on the target twelve frames into the
cut and through it nineteen frames later" (read here as 60 frames a
second, which the review does not say), "the lever gun is worked by
hand", and "bodies fall by the blow" (`cleanroom-brasscap-r3/REVIEW.md`,
A3 and A5; in its repo `docs/media/clips/maul-quake.mp4` and
`docs/media/combat/lever-rifle-p.jpg`). Driftwood gives the shape of the
heavy: "wind-up, sweep, overhead slam into a crouch"
(`cleanroom-driftwood-r3/REVIEW.md`, A3). Both warn that big numbers
hide the hit, and Brasscap that first-person arms can end up as "thick
plain sleeves". Today's bow is this room's
`docs/media/combat/bow-draw-p.jpg`, a flat limb down the left side.

### 4. Six walls, and a landmark over each

**Lifts:** P3 6 → 7, G4 6 → 7 (with borrow 1), part of P2 6 → 7.

**Build.** The zone is a bowl, so its cliffs end nearly every view.
Today they are one pale rock with one grain, and the ground between the
dressed spots is bare.

- **Each band cuts its own wall.** Crate Fields: old hand-cut steps,
  grass on the ledges, a dry stone wall running up into it. Pallet
  Docks: sheer sawn faces with mooring rings, drains and rust runs.
  Plumb Heights: tilted orange beds with survey marks and a scaffold.
  The Slagworks: black glassed rock with slag frozen where it ran. Rivet
  Row: rock held by plates, bolts and mesh. The Arc Field: scorched
  faces with insulators and earthing straps.
- **Something made by people on every wall:** a ladder, a mine mouth, a
  hoist, a pipe, a painted level number. No stretch longer than 25 m
  goes without one, and no patch of rock repeats within one view.
- **A landmark over the wall.** From each band's road the eye always has
  one: the Great Stack, the lattice crane, the Great Plumb, the furnace
  stacks, the slipway hammerhead, the Great Coil. Each road view has a
  near edge, that landmark, and the far ridge behind it.
- **The red hoodoos** in Plumb Heights become layered stone, a hard cap
  on a worn neck, in at least five shapes.
- **The lanes between camps** carry a trace of the yard's work every 15
  m or so: cable from a dead lamp to a robot asleep on it, tracks to a
  tipped cart, dropped bolts to a lid in the grass.
- **The backs.** Finish what a player sees from the wrong side: under
  the Rock's boards (braces, footings, worn steps), behind the course
  signs, the wide Slagworks floor and the hoverboard slab.
- **It costs nothing to draw.** The town's worst view is already over
  its limit, so swap surfaces and reuse pieces.

*Check:* 32 standing spots, four in each band and eight in the west,
none picked for the view. At each, a full turn in eight frames, portrait
and landscape: in no frame does bare ground or one rock pattern fill
more than half the picture, and from every band's road the landmark is
in view on the way in. Shown one frame of cliff per band with no props
or sky, a viewer names the band 5 times out of 6. The five heaviest
views draw no more than before.

**Source:** Driftwood R3, level best on P3 (7), best on G4 (7) and G5
(9): its landmarks "anchor almost every horizon", "a full turn in Port
Barnacle has no bad side", and shape, colour and light all change by
region (`cleanroom-driftwood-r3/REVIEW.md`, G4, G5, P3; in its repo
`docs/media/zone/port-upper-town-d.jpg`). Turning on the spot is how
Signal Dunes R2, the other P3 7, was judged
(`cleanroom-signal-dunes-r2/REVIEW.md`, P3). Brasscap R3 is not used: P3
and G4 are both 6 there, and "off the line it thins".

### 5. Scrip you have to choose with, and gear that shows

**Lifts:** M5 6 → 7. It also answers the main complaint under the core
loop and Rook's model (both 7, held).

**Build.** One gold lap in the west pays 1,090 scrip at level 1, when a
first upgrade costs 90 to 150 and some salvage. Prices are not the
fault; the purses are.

- **Courses pay in steps.** A course's first run, with every medal and
  any cache on it, pays 150 scrip at most: one first upgrade, not a
  shopping trip. Gold gives something scrip can't buy: a wrap for the
  grip, a badge on the coat, a bell for the horse. Repeat runs pay
  pocket money.
- **An early want.** From the first visit Voss and Pim each hold up one
  thing just out of reach, with its price and what it changes. Pinned,
  it stays on a short list of wants in the Character panel.
- **Every buy is a choice.** On the main quest and one side job a band,
  the purse always buys one or two of the upgrades and weapons open to
  you, and never all of them.
- **What you buy shows.** Rook's blade changes at forge tiers 2, 4 and
  6: a new edge, a brass spine, a lit seam. Plate Lining goes from waist
  to chest to shoulders over its tiers, and Servo Boots look like servo
  boots, in play, in the character panel and in the ending.
- **Things to find that aren't weapons.** Each of the six gate elites
  drops one piece Rook wears, with one plain effect: the Gatecrasher's
  hazard-striped gauntlets, Big Pallet's hook belt, Plumb Line Prime's
  survey goggles, Shift Boss Slag's heat apron, Old Reliable's riveted
  shoulder, Foreman Unit 7's lamp.
- **The town wants something too.** The tower clock "has never once been
  right". Tobias Crank takes scrip to mend it in five steps, opening at
  levels 4, 8, 12, 15 and 18, each priced like the forge tier nearest
  that level. Every step shows from the square: scaffold, new gear
  train, gilded hands, a face lit at night, and last a true hour struck
  across the zone. Pim will also cut a name into a blade, for vanity's
  price.

*Check:* any one course, run first at level 1 for gold, buys one
upgrade, not two. Log the purse at every level from 2 to 18 on a
scripted run with no boosts: it buys at least one thing on sale at each,
and never everything. Seen from behind at play distance in portrait, a
level-1 and a level-18 Rook differ in blade, plate and boots, and each
elite's piece can be picked out. A player who buys every upgrade on the
way reaches 18 with the clock unfinished.

**Source:** Brasscap R3 (M5 8, best of all; A1 8): "money with somewhere
to go", with a $90 gun as an early goal, dear late guns, "a name cut
into it", hats and coats that show, and "a list of wants for you and the
town" (`cleanroom-brasscap-r3/REVIEW.md`, M5 and A1; in its repo
`docs/media/hud/character-p.jpg` and `docs/media/hud/shop-p.jpg`). The
five steps follow its railway car done up in five (M3). Its late fault
is answered here: "story rewards outrun the shops", with over $7,000
left at the end, hence the purse check and the clock's dear last steps.
From Driftwood R3 (A1 8) comes the blade that visibly grows.

## Projected scores

| Row | Now | Then | Because of                               |
|-----|----:|-----:|------------------------------------------|
| G4  |   6 |    7 | borrows 1 and 4                          |
| W10 |   6 |    7 | fixes 7 and 8, borrow 1                  |
| M5  |   6 |    7 | borrow 5                                 |
| A3  |   6 |    7 | borrow 3                                 |
| A6  |   6 |    7 | borrow 2                                 |
| A7  |   6 |    7 | borrow 2                                 |
| U9  |   6 |    7 | fixes 2, 3, 4 and 6                      |
| P2  |   6 |    7 | fix 5, borrows 2, 3 and 4                |
| P3  |   6 |    7 | borrow 4                                 |

| Category                |      Now | Projected |
|-------------------------|---------:|----------:|
| G Graphics              |     7.17 |      7.33 |
| W Good zone and content |     7.42 |      7.50 |
| M Good and fun MMO      |     7.17 |      7.25 |
| A Well animated         |     6.75 |      7.13 |
| U UI and HUD            |     7.10 |      7.20 |
| P Polished, no slop     |     6.50 |      6.83 |
| **Overall**             | **7.02** |  **7.21** |

- **P4 is held at 6.** Borrow 1 aims straight at it, but no zone has
  scored 7 there, the two newest included. If the ten-minute lens check
  passes, P4 is 7, polish 7.00 and the overall 7.23.
- **W10 at 7 is the next least sure.** No zone has that either, but one
  of this room's two reviewers already gave it, and the faults named are
  few and local.
- **M5 stops at 7,** a point short of its source, since loot stays
  mostly weapons. **A1, M6, M7, M9 and W5 stay where they are:** all are
  7 or more and none is counted on to move.
- **U3 stays at 6:** fix 6 ends overlaps, not the stacking in fights.
- U4 and P6 stay `?` until Jake plays on a phone.

## Not this round

- **Message stacking in fights (U3):** tips, bounties, loot lines and
  cooldown numbers pile up. Mossgate R3 (7) is the model next time.
- **The supply crate just vanishes when opened (W11, G6).** Worth a
  burst of planks and light, but both rows already score 7 or more.
- **A quiet main road (W9):** grinding camps gives something new about
  every 55 s, not every 20 to 40.
- **More than kill counts in the main quest (W3).** Brasscap R3 and
  Driftwood R3 (both 9) are the models, but it is a round of its own.
- **Loose props that topple when ridden into (P4):** the review marks
  nothing down for it.
- **New sky, bounce light or water work.** The last graphics round tried
  the first two and took them out again.
- **The fight camera's lift over the hero** is built and off by default,
  and the room's notes leave that choice to the owner. Borrow 1 asks for
  a lift only when the view is blocked, so the choice stays open.
- **Not yet played by anyone:** the two field dungeons end to end, one
  unbroken run from level 1 to the Titan, and any of it on an iPhone.

## What changed from the 2026-12-22 brief

**Kept**

- All eleven fixes: nothing in the game has changed since that brief.
- Borrow 1 (lens and roads), still from the outside bar, since no zone
  reaches 7 on P4 or W10 even now.
- The six walls, now borrow 4, still from Driftwood R3: the rebuilt
  Brasscap scores 6 on both rows it aims at.
- The nine people, the swings and the visible gear as ideas.

**Changed**

- **Fix 1 had the wrong check.** It asked for crates on three plates;
  the puzzle takes two crates and the ball. The fault is the counter,
  which counts presses and not plates held.
- **Fix 9** puts its "costs 15 to 30 %" check in the room's copy, which
  had only the trap half. Too little bite is the review's first gap.
- **The town's acting (A7) now comes from Brasscap R3,** with Signal
  Dunes R2 kept for the rounds. It adds people working with their hands,
  and gives the Titan's night dancing and jobs in place of a crowd with
  its hats up. "Lids wrap the eye" comes from the room's own list of
  open faults.
- **The blows (A3) add Brasscap R3 beside Driftwood R3:** timings for
  the light cut, machines that fall the way they were hit, and reloads
  done by hand.
- **The economy (M5) moves from Driftwood R3 and Mossgate R3, both 7,
  to Brasscap R3, now 8.** A course's first clear pays 150 at most, not
  300, because 300 still bought two or three first upgrades. The list of
  wants and the name on the blade are new.
- **Order:** the people move from third to second and the walls from
  second to fourth, because the people lift two rows of a category under
  7 and the walls one.
- **Polish is projected at 6.83, not 7.00,** with P4 held; the overall
  is 7.21, not 7.23.

**Dropped**

- **"The purse stays between half and twice the cheapest next
  upgrade".** One fair course reward at level 1 can break it. "Buys at
  least one thing, never everything" tests the same choice.
- **Two town works on the contract board**, replaced by the five-step
  clock: it starts at level 4, not 12, and shows from the square.
- **Loose things that give way**, the trails that end in a find, and the
  Mossgate price example: none answers a fault the review names.

```json
{"room": "Cratefall", "slug": "cratefall", "author": "opus",
 "review_sha": "f565b754b7a8",
 "fix_first": [
  "Lock-up Puzzle counts presses and reads 4 of 3",
  "Scope lookouts block the weapon swap they ask for",
  "Two gate directions for the Gatecrasher",
  "Quest-log bars never fill",
  "Odell's nameplate floats over a bench",
  "Banners and labels cover panels, faces and the tracker",
  "The Rock switchback and the stable corner catch you",
  "85 health lost on a ride with no cause shown",
  "First camps trap the slow and cost the rest nothing",
  "Leftovers: Test course label, loose slab in the plaza",
  "Memory in the Titan's hall"],
 "borrows": [
  {"title": "A clear lens on a clear road",
   "criteria": ["P4", "W10", "G4"],
   "source": "outside"},
  {"title": "Nine people you would know by their shadow, and a town that acts",
   "criteria": ["A6", "A7", "P2"],
   "source": "Driftwood R3, Brasscap R3, Signal Dunes R2"},
  {"title": "Blows with the body behind them, and weapons worked by hand",
   "criteria": ["A3", "P2"],
   "source": "Brasscap R3, Driftwood R3"},
  {"title": "Six walls, and a landmark over each",
   "criteria": ["P3", "G4", "P2"],
   "source": "Driftwood R3, Signal Dunes R2"},
  {"title": "Scrip you have to choose with, and gear that shows",
   "criteria": ["M5"],
   "source": "Brasscap R3, Driftwood R3"}],
 "projected": {"G": 7.33, "W": 7.5, "M": 7.25, "A": 7.13, "U": 7.2,
               "P": 6.83}}
```
