# Round-3 brief: Cratefall

> Written by: Claude (Opus 5.6), author tag `opus`

- **Room:** Cratefall (`cratefall`). **Date:** 2026-12-22.
- **Review:** round 3, made at `f565b754b7a8`. Overall **7.02**.
- **This is a refresh.** The room has not been reviewed again; the
  other zones have, so the borrows are new.

| Category                 | Score | Rows under 7       |
|--------------------------|------:|--------------------|
| P Polished, no slop      |  6.50 | P2 6, P3 6, P4 6   |
| A Well animated          |  6.75 | A3 6, A6 6, A7 6   |
| U UI and HUD             |  7.10 | U3 6, U9 6         |
| G Graphics               |  7.17 | G4 6               |
| M Good and fun MMO       |  7.17 | M5 6               |
| W Good zone and content  |  7.42 | W10 6              |

**Weakest:** P, then A. They are the only two under 7, so the first
four borrows go there and the fifth to the weakest M row.

**Changed since the review** (`f565b75` to `544788c`):

- **Never stuck** (`76d15a4`, `c079258`, `876fed8`). A hero on foot who
  is wedged is moved to open ground he can reach, every teleport and
  dismount lands on open ground, and Settings has an Unstuck button.
  So the lasting soft lock under the Rock's boards and at the stable is
  covered and needs no fix here. The automatic watch does not run while
  riding, and neither spot itself was changed, so item 7 below keeps
  only the two routes.
- **Wet ground, water and exposure** (`764e729`). This improves light
  and water, which already score 8. It closes none of the review's
  gaps.
- Everything else is trailer, media and docs. The other fixes below
  still stand.

## Fix first

1. **The Lock-up Puzzle can't be finished.** In the Physics Yard the
   counter climbs to 4 of 3 and the gate stays shut. *Check:* three
   weighted plates open the gate every time, in any order; the counter
   never passes 3; taking a crate off lowers it.
2. **The scope job asks for a swap the ground forbids.** In Count the
   Holes the lookouts stand on safe ground, where the change from sword
   to bow is blocked. *Check:* from all three lookouts, sword in hand,
   one press of the swap brings up the scope and the count goes up.
3. **Two directions for one elite.** The burrow follow-up says the
   Gatecrasher is at the north gate; Odell and the map say the south
   gate, to the Docks. *Check:* every line, log entry, pin and waypoint
   about the Gatecrasher names the same gate.
4. **Quest log bars never fill.** A finished 5 of 5 draws as about 6 %.
   *Check:* 0, 2 of 6, 3 of 6 and 5 of 5 draw as 0, 33, 50 and 100 %,
   in portrait, landscape and desktop.
5. **Odell's name floats over a bench.** On arrival his nameplate and
   "!" hang beside him, not over his head. *Check:* from 3, 10 and 20 m,
   every quest giver's plate sits over their own head.
6. **Messages land on top of things.** An event banner covers the
   Character panel's header, "Quest accepted" and "Level 2" cover
   Odell's face, and in landscape the waypoint label sits on the
   tracker. *Check:* with a panel or a conversation open, banners wait
   until it closes; in landscape the label and tracker never touch over
   a full turn of the camera.
7. **Two routes that throw you off.** A missed turn on the Rock's
   switchback drops you under the boards with no way back up, and the
   corner by the stable traps the horse. *Check:* fall from each turn
   of the switchback and walk back onto it in 20 s without a menu; ride
   in and out of the stable ten times, five at a gallop, with no stop.
8. **A ride costs 85 health and nothing says why.** It happened between
   town and Plumb Heights. *Check:* find the cause; ride the road five
   times each way; any loss of health shows what hit you and from
   where.
9. **The first band is a trap for the slow and free for the rest.**
   Walking through the first camps wakes 13 to 21 robots, and a new
   player who stops to think is dead in about 18 s. A careless player
   who swings loses 9 health in 22 kills, and the Gatecrasher falls in
   24 s. *Check, at level 1:* on the road through Crate Fields no more
   than four robots are ever awake, and a robot left behind gives up;
   a hero standing still lasts 40 s with a clear way out; one camp
   fought by mashing costs 25 to 40 % of health. *At level 3:* the
   Gatecrasher takes a player who reads it 60 to 90 s and makes them
   sweep its brood at least twice; mashing alone loses. Keep the rule
   of one attacker at a time in this band.
10. **Leftovers.** The Grapple Course still calls itself "Test Course",
    and a dark ornate slab lies loose in the plaza where the game
    starts. *Check:* the course has its own yard name on every sign,
    prompt and result; the slab is gone or has a place and a use.
11. **Memory in the Titan's hall (a risk, not a crash seen).** Script
    memory reads 1.45 GB there against 554 MB in the west, and a phone
    may close the page for that. *Check:* enter, fight and leave three
    times; the peak stays under 700 MB and the third exit is within 5 %
    of the first. Then 20 minutes on a real iPhone, the Titan
    included, with no reload.

## Five borrows

### 1. A lens that never ends up in rock, a wall or a robot

**Lifts:** P4 6 → 7, G4 6 → 7, W10 6 → 7 (with fixes 7 and 8), and
half of M9 7 → 8.

**Build.** Give the camera a body, and give fights and reveals a frame.

- **It pulls in, never through.** The lens has its own size and keeps a
  hand's width off cliffs, beams, planks, stalls and robots. It pulls
  in at once when something comes between it and Rook and eases back
  out over about half a second. If it can't keep a metre and a half
  from him, it rises over his shoulder; what still stands between them
  fades.
- **It reads the hill.** Going up a slope it lifts and looks ahead up
  the road; going down it looks out over the drop. Rook never walks
  into a frame of bare ground.
- **It frames the fight.** When something attacks, the view turns to
  hold Rook and the attacker together, and never toward a wall. If the
  only clear view leaves the attacker outside, it doesn't turn and the
  edge warning does the job. The first fight, by the Blast Wall, is the
  test case.
- **It steps back for giants.** Against the six gate elites and the
  Crate Titan it pulls back with their height. In portrait, at arm's
  length, the Titan's core and the fist that is about to land are both
  in view. The boss bar stays above them, and hit numbers rise beside
  the body, two at a time at most, never over the core.
- **Four staged views, re-shot from the front:** the summit bell (it
  opens on the back of a sign now), the grapple's landing (inside a
  beam now), and first person at Pim's bench and at the scope lookouts,
  where the lens moves up to the rail and off the timber.
- **Loose things give way.** Barrels, small crates, pallets and trestles
  near camps and on the docks shift or topple when a swing, a dodge, a
  thrown robot or the horse hits them. Nothing knee-high stops a hero
  or a horse dead.

*Check:* a 10-minute scripted walk through the town's alleys, the Rock,
the Climb Yard, all six bands and their gates, sampled ten times a
second in portrait and landscape. The lens is inside something solid in
0 samples; one plain surface fills over half the frame for no longer
than half a second at a time. In 20 staged first hits, five of them
beside a wall, the attacker is in frame within 0.4 s in 19, or the edge
warning shows. In a whole Titan fight in portrait, the core or the
striking fist is visible in 95 % of wind-ups.

**Source:** the outside bar. No zone does P4 or W10 well (best is 6),
and the catalogue names Breath of the Wild: the camera pulls in rather
than clipping through, things you hit move, nothing you walk on snags.
Driftwood R3 is a warning, not a model: it scores 6 on P4 too, and the
camera inside its bosses is its third-largest gap
(`cleanroom-driftwood-r3/REVIEW.md`, G4 and P4 weaknesses). What is
worth taking from it is G4 7: a landmark on almost every horizon, and
scenes that frame faces and hands.

### 2. Ten people you would know by their shadow, and a town at work

**Lifts:** A6 6 → 7, A7 6 → 7, and part of P2 6 → 7.

**Build.** Forty residents now wear forty hats over one face, one pair
of shoulders and one shirt. Make ten of them people.

- **The ten:** Odell, Ines, Brask, Voss, Pim, Wren, Marlo Venn, Ilse
  Marrow and two more outpost givers. Each gets a head of their own
  (skull, jaw, nose, brow, age), a build of their own (Brask broad and
  upright, Pim small and quick, Odell round-backed from thirty years of
  carrying) and one thing no one else wears or carries.
- **Finish the close-up.** Mouths close and sit level, eyes hold a
  small light, the holes in Odell's rolled cuffs are gone, and hands
  have fingers that can hold a mug, a pencil or a spanner.
- **The other thirty** share at least five heads, three builds and
  three cuts of clothing, never two alike side by side.
- **They act what they say.** Each of the ten has a greeting, an offer,
  a warning, a thank-you, and one habit: Odell taps his clipboard, Voss
  sights down a blade, Pim talks with a spanner in her hand. The pose
  changes when the line does. A handed-in job gets a bigger beat than a
  greeting.
- **Say less.** The choice to accept comes after two taps at most, and
  one button goes straight to it.
- **A town on a shift.** Three rounds a player can follow from start to
  end, each with three stops or more and something done with the hands
  at each: a lamplighter at dusk, a carter from the East Gate to the
  market stalls, and a winder who tends the Mainspring. At least four
  people are always moving in the market street by day, two by night.
- **They notice.** When a supply drop crosses the sky, people in view
  stop, look up and point. When the Titan falls, the square fills for
  Rook's walk to Brask: hats up, the clock bell, a line shouted from a
  window. In rain they pull hoods up or stand under the awnings.

*Check:* a black cut-out of each of the ten, hat off, is named rightly
by someone shown the cast once, 8 of 10 or better. Six still frames of
any one conversation show three clearly different poses. Stand in the
market street for 60 s at noon: four walkers and one finished job. Set
off a drop from the square: six heads turn within 3 s. Meeting Odell to
an accepted job takes three taps.

**Source:** Driftwood R3 (clean room), best of all zones on A6 (9) and
level best on A7 (7): "a cast you would know from a shadow", and story
talk that is acted (a crown held overhead, a hug, sitting down, a laugh
over supper). See `cleanroom-driftwood-r3/REVIEW.md`, A6 and A7, and in
its repo `docs/media/features/story-the-supper-p.jpg` and
`docs/media/hud/talking-p.jpg`. Its own town is mostly idles, so the
rounds come from Signal Dunes R2 (A7 7): walkers who move between jobs,
and travellers with routes who respond (`cleanroom-signal-dunes-r2`,
A7). The room's `docs/media/remaster/every-resident.jpg` shows the one
shared face; its `clips/town-life` clip has no one crossing the street.

### 3. Blows with the body behind them, and a bow held in two hands

**Lifts:** A3 6 → 7, the other half of M9 7 → 8, and part of P2 6 → 7.

**Build.** The elite finisher already has weight. Bring that down to
the ordinary swing.

- **Swings you can read as a shape.** The three light blows start from
  three different sides, and each turns the hips and shoulders, not
  only the arm. The heavy goes back behind the shoulder, holds for a
  breath, comes over, and ends low with the blade in the ground. The
  spear lunges a full stride. At phone size, Rook's outline alone tells
  light from heavy.
- **Three answers to being hit.** Every one of the six machine families
  has a flinch for a light hit, a shove of a metre or two for a heavy,
  and a fall for a break: the mite flips onto its lid, the pallet jack
  rocks up on one track, the drone drops and drags a rotor, the welder
  staggers round its own hose, the riveter sits down, the sentry folds
  a leg.
- **Six ways to die.** Each family comes apart in its own way, in about
  a second, before the usual burst of planks: tracks run on without a
  hull, a drone spins into the ground, a sentry earths itself.
- **Less paint over the blow.** The first tenth of a second of contact
  stays clear: the flash sits at the point of contact and is no bigger
  than the robot's head, the red wash stays at the screen's edge, and
  numbers appear after the hit, off to the side.
- **First person worth looking through.** Both hands are on the bow,
  with real fingers; an arrow is on the string; drawing bends the limbs
  and brings the string to the cheek; letting go snaps it and shakes
  the frame a little. Held bows sit at an angle and cover no more than
  a quarter of a portrait screen. The crosshair closes as the draw
  fills, so ready and not ready look different. The crossbow and rifle
  get the same two hands, with a bolt or a round you see go in.
- **Back to the blade in one press,** on safe ground too.

*Check:* silhouettes of the four sword blows at mid-swing can be told
apart at 200 pixels high. A strip of ten frames for each family shows
three different reactions and its own death. In a filmed fight with
three mites, the point of contact is visible on 8 hits out of 10. In a
portrait first-person still the arrow, both hands and the string can
all be pointed to, and the weapon covers under 25 % of the screen.

**Source:** Driftwood R3, the best A3 (8) and level best on M9 (8):
"wind-up, sweep, overhead slam into a crouch", hit-stop, white flash,
knockback, and a break-and-finish beat, with "a fine harpoon model" in
true first person (`cleanroom-driftwood-r3/REVIEW.md`, A3 and M9). For
the amount, its clip `docs/media/clips/anchor-drop.mp4` fits heavy
swings that knock a bruiser flat, a leap and slam, and a last blow that
breaks it open into 6 seconds. `docs/media/hud/aiming-the-harpoon-p.jpg`
has both hands on the weapon; the room's own
`docs/media/combat/bow-draw-p.jpg` has one flat limb down the left
side.

### 4. Six walls, and ground worth crossing

**Lifts:** P3 6 → 7 and part of P2 6 → 7. It holds G2 and G5 at 7.

**Build.** The zone is a bowl, so its cliffs are in nearly every view.
Today they are one pale rock with one grain, and the ground between the
dressed spots is bare.

- **Each band cuts its own wall,** and you can tell which band you are
  in from the wall alone. Crate Fields: old hand-cut steps, grass on
  the ledges, a dry stone wall running up into it. Pallet Docks: sheer
  sawn faces with mooring rings, drains and rust runs. Plumb Heights:
  tilted orange beds with survey marks and a scaffold. The Slagworks:
  black glassed rock with slag frozen where it ran. Rivet Row: rock
  held by plates, bolts and mesh. The Arc Field: scorched faces with
  insulators and earthing straps.
- **Something made by people on every wall:** a ladder, a mine mouth, a
  hoist, a pipe, a painted level number. No stretch longer than 25 m
  goes without one, and no patch of rock repeats within one view.
- **The red hoodoos** in Plumb Heights become layered stone, a hard cap
  on a worn neck, in at least five shapes, not smooth red lumps.
- **The lanes between camps** get a trail of the yard's work every 10
  to 15 m, and each trail leads somewhere: cable from a dead lamp to a
  robot asleep on it, tracks to a tipped cart, a line of dropped bolts
  to a lid in the grass. One trail in four ends in a small find.
- **The backs.** Finish what a player sees from the wrong side: under
  the Rock's boards, behind the course signs, the wide Slagworks floor,
  the hoverboard slab, and the rock at the lens when you stand against
  it.
- **It costs nothing to draw.** The town's worst view is already over
  its limit, so swap surfaces and reuse pieces. No view ends up heavier
  than it is today.

*Check:* 32 standing spots, four in each band and eight in the west,
none of them picked for the view. At each, a full turn in eight frames,
portrait and landscape. In no frame does bare ground or one rock
pattern fill more than half the picture. Shown one frame of cliff per
band with no props or sky, a viewer names the band 5 times out of 6.
Following three trails from the road turns up at least one find. Draw
calls and triangles at the five heaviest views are no higher than
before.

**Source:** Driftwood R3, level best on P3 (7), best on G2 (8) and G5
(9): "a full turn in Port Barnacle has no bad side", backs and
undersides seen from the zipline are real, and shape, colour and light
all change between regions (`cleanroom-driftwood-r3/REVIEW.md`, P3 and
G5; in its repo `docs/media/zone/tarpot-lane-d.jpg` and
`mossback-ruins-d.jpg`). The turn-on-the-spot check is how Signal Dunes
R2, the other P3 7, was judged ("six-way orbits … hold").

### 5. Scrip you have to choose with, and gear that shows

**Lifts:** M5 6 → 7. It also answers the main complaints under M6, A1
and M12 (all 7, held).

**Build.** One good lap in the west pays 1,090 scrip at level 1, when a
first upgrade costs 90 to 150. By level 18 there are 13,800 in the
purse and nothing to want.

- **Courses pay in steps.** A first finish pays about one first-tier
  upgrade (100 to 150 scrip). Bronze, silver and gold each add a little
  more, and gold also gives something scrip can't buy: a wrap for the
  grip, a badge on the coat, a horn for the horse. Repeat laps pay
  pocket money.
- **Every buy is a choice.** On the main road, from level 2 to 18, a
  player who does the quests and one side activity per band can always
  afford one of the next upgrades and never three. A good upgrade takes
  about half the purse and some salvage the player had to go and get,
  so Pim's list also sends you somewhere.
- **The forge shows.** Rook's blade changes shape at forge tiers 2, 4
  and 6: a new edge, then a brass spine, then a lit seam down the
  middle. Spears, bows and guns carry the same three marks.
- **The plate shows.** Plate Lining goes from waist, to chest, to
  shoulders and arms over its five tiers, and Servo Boots look like
  servo boots. All of it is on the body in play, in the character panel
  and in the ending scene.
- **Try before you pay.** Pim's and Voss's counters turn Rook round in
  the new piece, beside what he wears now. Buying puts it on.
- **Things to find, not only weapons.** At least eight wearable pieces
  (gloves, goggles, belts, lamps), one from each gate elite and two
  from the rares, each with one plain effect and each visible.
- **One long thing to pay for.** From level 12 the contract board has
  three town repairs, about 2,000, 4,000 and 6,000 scrip: the dark
  lamps on the west wall, the broken carillon in the clock tower, a
  statue in the square of Rook's hardest kill. Each stays built.

*Check:* a scripted run from level 1 to 18 logs the purse at every
level, and it always holds between half and twice the price of the
cheapest next upgrade. One course at level 1 pays no more than 300 in
all, gold included. Side by side, a level-1 and a level-18 Rook, seen
from behind at play distance in portrait, differ in blade, plate and
boots. At level 20 with the Titan down, a player who bought every
upgrade has something left to save for.

**Source:** two zones. Driftwood R3 (M5 7, A1 8) for gear that shows:
the blade grows with its owner, seen at level 5, and weapons, charms,
nine boat fittings (210 to 600) and food compete for one purse
(`cleanroom-driftwood-r3/REVIEW.md`, M2, M5 and A1; in its repo
`docs/media/hud/bag-p.jpg` and `shop-p.jpg`). Mossgate R3 (M5 7) for
the price: one upgrade took 65 of 121 coins plus two kinds of found
material for +12 % damage, "an upgrade worth buying"
(`cleanroom-mossgate-r3/REVIEW.md`, M5). The long sink is this brief's
own: Driftwood ends with 5,700 coins and no use for them.

## Projected scores

| Row | Now | Then | Because of                              |
|-----|----:|-----:|-----------------------------------------|
| G4  |   6 |    7 | borrow 1                                |
| W10 |   6 |    7 | fixes 7 and 8, borrow 1                 |
| M5  |   6 |    7 | borrow 5                                |
| M9  |   7 |    8 | borrow 1 (slopes), 3 (bow, swap)        |
| A3  |   6 |    7 | borrow 3                                |
| A6  |   6 |    7 | borrow 2                                |
| A7  |   6 |    7 | borrow 2                                |
| U9  |   6 |    7 | fixes 2, 3, 4 and 6                     |
| P2  |   6 |    7 | fixes 5 and 10, borrows 2, 3 and 4      |
| P3  |   6 |    7 | borrow 4                                |
| P4  |   6 |    7 | borrow 1, fix 7                         |

| Category                |  Now | Projected |
|-------------------------|-----:|----------:|
| G Graphics              | 7.17 |      7.33 |
| W Good zone and content | 7.42 |      7.50 |
| M Good and fun MMO      | 7.17 |      7.33 |
| A Well animated         | 6.75 |      7.13 |
| U UI and HUD            | 7.10 |      7.20 |
| P Polished, no slop     | 6.50 |      7.00 |
| **Overall**             | **7.02** | **7.25** |

- **P has no slack.** It reaches 7.00 only if P2, P3 and P4 all move;
  miss one and it is 6.83. P4 is the least sure, since no zone has
  scored 7 there. P2 is next: it needs parts of three borrows.
- **P5 stays at 7.** The never-stuck work may earn an 8, but no one has
  replayed it. A crash on the phone would cost far more, which is why
  memory is on the fix list.
- **U3 stays at 6.** Fix 6 removes overlaps, not the stacking in fights.
- M6, M7, M12, W1, W4, W7 and A1 all get better and stay where they
  are. Each still has a weakness this round doesn't touch.

## Not this round

- **Message stacking in fights (U3):** tips, bounties, loot lines and
  cooldown numbers pile up. Mossgate R3 (7) is the model next time.
- **The supply crate just vanishes when opened (W11, G6):** worth a
  burst of planks and light, but both rows already score 7 or more.
- **A quiet main road (W9):** a player grinding camps gets something
  new about every 55 s, not 20 to 40. The trails in borrow 4 help some.
- **Finds you meet by chance in the fields (W8):** only the trails
  touch this. Pine Hollow R2 (8) shows how a rumour can lead to one.
- **More than kill counts in the main quest (W3).** Driftwood R3 (9) is
  the model, but it is a round of its own.
- **Night in the open fields is murky (G3):** robots lose their shape
  at about 15 m. The new exposure work changed this light, so look
  again before touching it. The room's own notes also call dusk low.
- **Con colours on nameplates (M2)** were not seen.
- **The first camps all use the same small mite (W4).**
- **A real-phone frame rate (P6) and touch feel (U4)** need Jake's
  iPhone.
- **Nobody has played the two field dungeons from end to end,** or done
  one unbroken run from level 1 to the Titan at normal speed (P7).

```json
{"room": "Cratefall", "slug": "cratefall", "author": "opus",
 "review_sha": "f565b754b7a8",
 "fix_first": [
  "Lock-up Puzzle counts 4 of 3 and stays shut",
  "Scope lookouts block the weapon swap they ask for",
  "Two gate directions for the Gatecrasher",
  "Quest log bars never fill",
  "Odell's nameplate floats over a bench",
  "Banners and labels cover panels, faces and the tracker",
  "The Rock switchback and the stable corner throw you off",
  "85 health lost on a ride with no cause shown",
  "First band: a trap for the slow, free for the rest",
  "Leftovers: Test Course label, loose slab in the plaza",
  "Memory in the Titan's hall"],
 "borrows": [
  {"title": "A lens that never ends up in rock, a wall or a robot",
   "criteria": ["P4", "G4", "W10", "M9"],
   "source": "outside"},
  {"title": "Ten people you would know by their shadow, and a town at work",
   "criteria": ["A6", "A7", "P2"],
   "source": "Driftwood R3, Signal Dunes R2"},
  {"title": "Blows with the body behind them, and a bow held in two hands",
   "criteria": ["A3", "M9", "P2"],
   "source": "Driftwood R3"},
  {"title": "Six walls, and ground worth crossing",
   "criteria": ["P3", "P2"],
   "source": "Driftwood R3, Signal Dunes R2"},
  {"title": "Scrip you have to choose with, and gear that shows",
   "criteria": ["M5"],
   "source": "Driftwood R3, Mossgate R3"}],
 "projected": {"G": 7.33, "W": 7.5, "M": 7.33, "A": 7.13, "U": 7.2,
               "P": 7.0}}
```
