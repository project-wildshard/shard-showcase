# Round-3 brief: Cratefall

> Written by: Claude (Opus 5.6, merger). Drafts by Claude (Opus 5.6)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Cratefall (`cratefall`). **Date:** 2026-12-22.
- **Review:** round 3, made at `f565b754b7a8`. Overall **7.02**, third
  of the nine rooms.
- **A refresh.** The room has not been reviewed again. This replaces its
  current brief because the other rooms moved.

| Category                 | Score | Rows under 7       |
|--------------------------|------:|--------------------|
| P Polished, no slop      |  6.50 | P2 6, P3 6, P4 6   |
| A Well animated          |  6.75 | A3 6, A6 6, A7 6   |
| U UI and HUD             |  7.10 | U3 6, U9 6         |
| G Graphics               |  7.17 | G4 6               |
| M Good and fun MMO       |  7.17 | M5 6               |
| W Good zone and content  |  7.42 | W10 6              |

**Weakest:** polish, then animation, the only two under 7. The first
four borrows go there; the fifth goes to the one weak MMO row.

## Changed since the review

`f565b754b7a8` to `544788c`:

- **Stuck heroes are rescued** (`76d15a4`, `c079258`, `876fed8`). A hero
  wedged on foot is moved to open ground, teleports and dismounts land
  on open ground, and Settings has an Unstuck button. The lasting soft
  locks under the Rock's boards and at the stable are therefore
  covered. The watch is off while riding, and neither spot was changed,
  so fix 7 keeps only the two routes.
- **Wet ground, water and exposure** (merged at `764e729`). Light
  already scores 8, so this closes no gap named below. Night in the open
  fields was not judged again.
- The rest is trailer, media tools and docs. The burrow line, the quest
  bars and the "Test course" label are unchanged on `origin/main`.

## Fix first

No row scored 0 to 2.

1. **The Lock-up Puzzle can't be finished.** In the Physics Yard the
   counter reaches 4 of 3 and the gate stays shut. *Check:* crates on
   the three plates open the gate in two different orders; the count
   never passes 3, and taking a crate off lowers it.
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
   Odell; at 3, 10 and 20 m both sit over Odell's head, and so do every
   other quest giver's.
6. **Messages land on top of things.** An event banner covers the
   Character panel's header, "Quest accepted" and "Level 2" cover
   Odell's face, and in landscape the waypoint label sits on the
   tracker. *Check:* with a panel or a conversation open, banners wait
   until it closes; over a full turn in landscape the label and the
   tracker never touch.
7. **Two routes that trap you.** A missed turn on the Rock's switchback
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
   pulling one camp never wakes the next; walking back to the East Gate
   ends the chase; standing still in a camp takes at least 30 s to kill;
   mashing through one camp costs 15 to 30 % of health. *At level 3:*
   the Gatecrasher lasts at least 60 s and must be swept clear of its
   brood twice; mashing without sweeping loses. Keep one attacker at a
   time in this band.
10. **Leftovers.** Each yard in the west, the Grapple Course included,
    announces itself as "Test course", and a dark ornate slab lies loose
    in the plaza where the game starts. *Check:* each yard is announced
    with a line of its own; the slab is gone or has a place and a use.
11. **Memory in the Titan's hall (a risk, not a crash seen).** Script
    memory read 1.45 GB there against 554 MB in the west, and a phone
    may close the page for that. *Check:* enter, fight and leave three
    times; the peak is at most half of today's, and the third exit is
    within 5 % of the first. Then 20 minutes on a real iPhone, the Titan
    included, with no reload.

## Five borrows

### 1. A clear lens on a clear road

**Lifts:** P4 6 → 7, W10 6 → 7 (with fixes 7 and 8), G4 6 → 7 (with
borrow 2).

**Build.** The view already pulls in for walls and fades people who
stand in the way. Finish the cases where it still fails, and make the
roads as clean as the view.

- **Never inside, never blank.** The lens stays outside cliffs, beams,
  planks, stalls and robots everywhere, the grapple's landing included.
  It pulls in at once and eases back over about half a second. When it
  can't keep a metre and a half from Rook, it rises over his shoulder.
- **It reads the hill.** Uphill it lifts and looks along the road;
  downhill it looks out over the drop. Rook never walks into a frame of
  bare ground.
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
- **Loose things give way.** Barrels, small crates and trestles by the
  road shift or topple when Rook, the horse or a thrown robot hits them.

*Check:* sample the view ten times a second over a scripted ten minutes
through the town's alleys, the Rock, the Climb Yard and all six bands,
in portrait and landscape: 0 samples inside anything solid, and no
plain surface over half the frame for longer than half a second. In 20
first hits, five of them beside a wall, the attacker is in frame within
0.4 s in 19, or the edge warning shows. The core or the striking fist is
in view for 95 % of the Titan's wind-ups. All three legs, both ways, on
foot and at a gallop, with the waypoint hidden: no stops, no falls.

**Source:** the outside bar. No room scores 7 on P4 or W10. The
catalogue names Breath of the Wild for P4 (the camera pulls in rather
than clipping through, what you hit moves, nothing you walk on snags)
and Wind Waker's landmark always in view, with railed edges and no
snags, for W10. Driftwood R3 is no model here: P4 6, W10 5, and the
camera inside its bosses is its third-largest gap
(`cleanroom-driftwood-r3/REVIEW.md`, P4, W10 and top gaps).

### 2. Six walls, and a landmark over each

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
  tipped cart, dropped bolts to a lid in the grass. One trail in four
  ends in a small find.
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
(9): its named landmarks "anchor almost every horizon", "a full turn in
Port Barnacle has no bad side", backs and undersides seen from the
zipline are real, and shape, colour and light all change by region
(`cleanroom-driftwood-r3/REVIEW.md`, G4, G5, P3; in its repo
`docs/media/zone/tarpot-lane-d.jpg`,
`docs/media/zone/mossback-ruins-d.jpg` and
`docs/media/clips/zipline.mp4`). The turn-on-the-spot check is how
Signal Dunes R2, the other P3 7, was judged
(`cleanroom-signal-dunes-r2/REVIEW.md`, P3).

### 3. Nine people you would know by their shadow, and a town at work

**Lifts:** A6 6 → 7, A7 6 → 7, part of P2 6 → 7.

**Build.** Some forty residents wear different hats over one face and
one pair of shoulders. Make nine of them people, and give the town a
shift to work.

- **The nine:** Odell, Ines, Brask, Voss, Pim, Wren, Tally Brock, Marlo
  Venn and Ilse Marrow. Each gets a head of their own (skull, jaw, nose,
  brow, age), a build of their own and one thing no one else wears or
  carries. Odell is round-backed with a wind-creased face, Brask broad
  and square-jawed in a captain's high collar, Pim small and quick,
  Tally peering over ledger glasses.
- **Finish the close-up.** Mouths close and sit level, eyes hold a small
  light, Odell's rolled cuffs have no holes, and hands have fingers that
  can hold a mug, a pencil or a spanner.
- **Everyone else** shares at least five heads and three builds, and no
  two alike stand side by side.
- **They act what they say.** Each of the nine has a greeting, an offer,
  a warning, a thank-you and one habit, and the pose changes when the
  line does. Odell sorts work orders, lowers them to greet you and
  points out the East Gate. Tally pencils in the nest count and turns
  the ledger round to you. At the last hand-in Brask strikes the Titan
  off the wanted sheet and hangs it on the trophy wall.
- **Say less.** The choice to accept a job comes after two taps at most.
- **Three rounds you can follow.** The town already has a lamplighter, a
  porter and a clockwinder. Each gets a round of three stops or more
  with something done by hand at each: Wim Sprocket lights the lanterns
  at dusk, Dobbin Pike carries crates from the East Gate to the stalls,
  and Tobias Crank tends the clock and the Mainspring.
- **They notice.** When a supply drop crosses the sky, people in view
  stop, look up and point. When the Titan falls, the square fills for
  Rook's walk to Brask, hats up and the clock bell ringing. In rain they
  pull hoods up or stand under the awnings.

*Check:* a black cut-out of each of the nine, hat off, is named rightly
by someone shown the cast once, 8 of 9. Six stills of any one
conversation show three clearly different poses with mouth, cuffs and
hands intact. Stand in the market street at noon for 60 s: four people
walking and one job finished. Set off a drop from the square: six heads
turn within 3 s. Meeting Odell to an accepted job takes three taps.

**Source:** Driftwood R3, best of all zones on A6 (9) and level best on
A7 (7): "a cast you would know from a shadow" of six named people whose
faces hold in close shots, and story talk that is acted, with a crown
held overhead, a hug and a laugh over supper
(`cleanroom-driftwood-r3/REVIEW.md`, A6 and A7; in its repo
`docs/media/features/story-the-supper-p.jpg` and
`docs/media/hud/talking-p.jpg`). Its open world is mostly idles, and no
one caught the rounds it has, so the rounds come from Signal Dunes R2
(A7 7): "walkers move between jobs", and travellers have routes and
respond (`cleanroom-signal-dunes-r2/REVIEW.md`, A7). The room's own
`docs/media/remaster/every-resident.jpg` shows the shared face.

### 4. Blows with the body behind them, and a bow held in two hands

**Lifts:** A3 6 → 7, part of P2 6 → 7.

**Build.** The elite finisher already has weight. Bring that down to the
ordinary swing, starting with the Shop Blade and the Trainer Bow, the
weapons a new player holds.

- **Swings you can read as a shape.** The three light blows start from
  three different sides, and each turns the hips and shoulders, not only
  the arm. The heavy goes back behind the shoulder, holds for a breath,
  comes over, stops for an instant on contact, and ends low. The spear
  lunges a full stride.
- **Two answers and a death for every family.** Each of the six machines
  has a flinch for a light hit and a shove or stagger for a heavy, and
  comes apart in its own way in about a second, before the usual burst
  of planks. The mite folds and drops its lid, the pallet jack's tracks
  run on without a hull, the drone spins into the ground, the welder
  staggers round its own hose, the riveter sits down, the sentry folds a
  leg and earths itself. When the Gatecrasher breaks, its drill drops
  before the finisher lands.
- **Less paint over the blow.** The flash sits at the point of contact
  and is no bigger than the robot's head, the red wash stays at the
  screen's edge, and numbers appear after the hit, off to the side.
- **First person worth looking through.** Both hands are on the bow,
  with real fingers, and an arrow is on the string. Drawing bends the
  limbs and brings the string to the cheek; letting go snaps it. A held
  bow covers no more than a quarter of a portrait screen, and the
  crosshair closes as the draw fills. The crossbow and the rifle get the
  same two hands, with a bolt or a round you see go in.

*Check:* the four sword blows, as outlines 200 pixels high at mid-swing,
can be told apart. A strip of ten frames for each family shows two
different reactions and its own death. In a filmed fight with three
mites, numbers hidden, the moment of contact is visible on 8 hits of 10.
In a portrait first-person still the arrow, the string and both hands
can all be pointed to.

**Source:** Driftwood R3, best on A3 (8) and level best on M9 (8):
"wind-up, sweep, overhead slam into a crouch", with hit-stop, knockback
and a break-and-finish beat, and "true first person with a fine harpoon
model" (`cleanroom-driftwood-r3/REVIEW.md`, A3 and M9). For the amount,
see `docs/media/clips/anchor-drop.mp4` and
`docs/media/hud/aiming-the-harpoon-p.jpg` in its repo, beside this
room's `docs/media/combat/bow-draw-p.jpg`, one flat limb down the left
side. Its warning: flashes, big numbers and near foes can still hide the
contact, which is why that has its own line here.

### 5. Scrip you have to choose with, and gear that shows

**Lifts:** M5 6 → 7. It also answers the main complaint under the core
loop and Rook's model (both 7, held).

**Build.** One good lap in the west pays 1,090 scrip at level 1, when a
first upgrade costs 90 to 150 and some salvage. Prices are not the
fault; the purses are.

- **Courses pay in steps.** A first finish on a course, medals and all,
  pays about two first upgrades, 300 scrip at most. Gold also gives
  something scrip can't buy: a wrap for the grip, a badge on the coat, a
  bell for the horse. Repeat laps pay pocket money.
- **Every buy is a choice.** From level 2 to 18, a player who does the
  main quest and one side activity a band can always afford one or two
  of the next upgrades and never all of them. A good one takes about
  half the purse, and its salvage comes from robots in that band.
- **The forge shows.** Rook's blade changes shape at forge tiers 2, 4
  and 6: a new edge, a brass spine, a lit seam down the middle. Spears,
  bows and guns carry the same three marks.
- **The plate shows.** Plate Lining goes from waist to chest to
  shoulders and arms over its five tiers, and Servo Boots look like
  servo boots, in play, in the character panel and in the ending.
- **Things to find that aren't weapons.** Each of the six gate elites
  drops one piece Rook wears (gloves, goggles, a belt, a lamp), with one
  plain effect.
- **Two town works to save for.** From level 12 and level 16 the
  contract board offers a repair or a monument for the square, each
  costing more than any single upgrade on sale at that level. Once paid
  for, it stands there for good.

*Check:* log the purse at every level on a scripted run from 1 to 18
with no boosts: it holds between half and twice the price of the
cheapest next upgrade. A course-first and a quest-first start can each
buy one upgrade by the first gate, not three. Seen from behind at play
distance in portrait, a level-1 and a level-18 Rook differ in blade,
plate and boots. At level 18 there is still something to save for.

**Source:** Driftwood R3 (M5 7, A1 8) for gear that shows and a purse
with rivals: "boss drops grow your blade", seen at level 5, while
weapons, charms, boat fittings and food compete
(`cleanroom-driftwood-r3/REVIEW.md`, M2, M5, A1; in its repo
`docs/media/hud/bag-p.jpg` and `shop-p.jpg`). It has no late sink (5,700
coins left over) and the clothes never change, so the town works and the
plate go past it. Mossgate R3 (M5 7) for the size of a price: one
upgrade took 65 of 121 coins plus found material, "an upgrade worth
buying" (`cleanroom-mossgate-r3/REVIEW.md`, M5).

## Projected scores

| Row | Now | Then | Because of                               |
|-----|----:|-----:|------------------------------------------|
| G4  |   6 |    7 | borrows 1 and 2                          |
| W10 |   6 |    7 | fixes 7 and 8, borrow 1                  |
| M5  |   6 |    7 | borrow 5                                 |
| A3  |   6 |    7 | borrow 4                                 |
| A6  |   6 |    7 | borrow 3                                 |
| A7  |   6 |    7 | borrow 3                                 |
| U9  |   6 |    7 | fixes 2, 3, 4 and 6                      |
| P2  |   6 |    7 | fix 5, borrows 2, 3 and 4                |
| P3  |   6 |    7 | borrow 2                                 |
| P4  |   6 |    7 | borrow 1, fix 7                          |

| Category                |      Now | Projected |
|-------------------------|---------:|----------:|
| G Graphics              |     7.17 |      7.33 |
| W Good zone and content |     7.42 |      7.50 |
| M Good and fun MMO      |     7.17 |      7.25 |
| A Well animated         |     6.75 |      7.13 |
| U UI and HUD            |     7.10 |      7.20 |
| P Polished, no slop     |     6.50 |      7.00 |
| **Overall**             | **7.02** |  **7.23** |

- **Polish has no slack.** It reaches 7.00 only if P2, P3 and P4 all
  move; miss one and it is 6.83. P4 is the least sure, since no room has
  scored 7 there.
- **M9 stays at 7.** Borrows 1 and 4 answer all four faults the review
  names, so an 8 is possible, but it is not counted.
- **P5 stays at 7.** The rescue work may earn more; no one has replayed
  it. **U3 stays at 6:** fix 6 ends overlaps, not the stacking in
  fights.
- U4 and P6 stay `?` until Jake plays on a phone.

## Not this round

- **Message stacking in fights (U3):** tips, bounties, loot lines and
  cooldown numbers pile up. Mossgate R3 (7) is the model next time.
- **The supply crate just vanishes when opened (W11, G6).** Worth a
  burst of planks and light, but both rows already score 7 or more.
- **A quiet main road (W9):** grinding camps gives something new about
  every 55 s, not every 20 to 40.
- **More than kill counts in the main quest (W3).** Driftwood R3 (9) is
  the model, but it is a round of its own.
- **Night in the open fields (G3):** look again after the exposure work
  before touching it.
- **Con colours on nameplates (M2)** were not seen, and the first camps
  all use the same small mite (W4).
- **New sky, bounce light or water work.** The last graphics round tried
  the first two and took them out again.
- **Not yet played by anyone:** the two field dungeons end to end, one
  unbroken run from level 1 to the Titan, and any of it on an iPhone.

## Where the drafts differed

**Fixes**

- **Both had ten of them:** the Lock-up, the scope job, the
  Gatecrasher's gate, the log bars, Odell's plate, overlaps, the Rock
  and the stable, the 85 health, the first camps and the "Test course"
  label. The review supports each. The label turned out wider than one
  sign: every west yard is announced with it.
- **First camps.** Codex fixed only the chain of alerts and left the
  elites for later. Opus also asked for bite. Kept both, because the
  review puts them first and second among its gaps. Opus's targets are
  eased: 30 s standing still, not 40, and 15 to 30 % for a camp, not 25
  to 40, since one attacker at a time can't meet the harder pair
  together.
- **Memory in the Titan's hall and the loose slab** (Opus only): kept.
  The review records both. The 700 MB target became "half of today's",
  since no one has measured what is reachable.
- **Camera occlusion as a fix** (Codex only): moved whole into borrow 1,
  the summit bell included.
- **Equipping a bow shifts the panel** (Codex only): dropped. The review
  saw it from a scripted click and not with real thumbs.

**Borrows**

- **1, P4 and W10 from the outside bar in both.** Opus wrote the camera,
  Codex the roads. Joined: the review's faults are half and half.
  Codex's painted marker before each blind turn became a sightline,
  since signs are already a strength.
- **2, both, from Driftwood R3.** Opus redresses all six walls; Codex
  dresses three stretches. Kept Opus's reach, because P3 is judged on
  every spot a player sees, and took Codex's near edge, landmark and far
  ridge, its work under the Rock, and its use of Driftwood's G4.
- **3, both, from Driftwood R3.** Opus wanted ten faces, a working town
  and reactions; Codex three faces with two gestures each. Three faces
  leave out what A7 is marked down for: no rounds and no reaction. Kept
  Opus's reach at nine named people, with Codex's gestures for Odell,
  Tally and Brask. The rounds go to townsfolk the room already has.
- **4, both, from Driftwood R3.** Codex did the first blade, the first
  bow, the mite and the Gatecrasher; Opus all weapons and families. Kept
  Opus's reach and Codex's order. Three reactions a family became two.
- **5, M5 in both.** Codex borrowed Mossgate R3's mixed price, but this
  room's upgrades already cost scrip and salvage, so only the size of
  that price is kept, with its course-first and quest-first check.
  Opus's visible gear is kept, since the review asks for it. Its eight
  wearables became six, its counter try-on is cut, and its three town
  repairs are two with no fixed price: the 13,800 purse came from a
  boosted save, so an ordinary one has to be measured first.

**Scores.** Opus projected 7.25 with M9 at 8; Codex 7.23 with M9 held.
Held here, for the reason above.

```json
{"room": "Cratefall", "slug": "cratefall", "author": "merged",
 "review_sha": "f565b754b7a8",
 "fix_first": [
  "Lock-up Puzzle counts 4 of 3 and stays shut",
  "Scope lookouts block the weapon swap they ask for",
  "Two gate directions for the Gatecrasher",
  "Quest-log bars never fill",
  "Odell's nameplate floats over a bench",
  "Banners and labels cover panels, faces and the tracker",
  "The Rock switchback and the stable corner trap you",
  "85 health lost on a ride with no cause shown",
  "First camps trap the slow and cost the rest nothing",
  "Leftovers: Test course label, loose slab in the plaza",
  "Memory in the Titan's hall"],
 "borrows": [
  {"title": "A clear lens on a clear road",
   "criteria": ["P4", "W10", "G4"],
   "source": "outside"},
  {"title": "Six walls, and a landmark over each",
   "criteria": ["P3", "G4", "P2"],
   "source": "Driftwood R3, Signal Dunes R2"},
  {"title": "Nine people you would know by their shadow, and a town at work",
   "criteria": ["A6", "A7", "P2"],
   "source": "Driftwood R3, Signal Dunes R2"},
  {"title": "Blows with the body behind them, and a bow held in two hands",
   "criteria": ["A3", "P2"],
   "source": "Driftwood R3"},
  {"title": "Scrip you have to choose with, and gear that shows",
   "criteria": ["M5"],
   "source": "Driftwood R3, Mossgate R3"}],
 "projected": {"G": 7.33, "W": 7.5, "M": 7.25, "A": 7.13, "U": 7.2,
               "P": 7.0}}
```
