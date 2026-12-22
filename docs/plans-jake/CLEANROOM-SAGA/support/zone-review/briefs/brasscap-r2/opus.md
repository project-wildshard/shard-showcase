# Round-2 brief: Brasscap Mesa

> Written by: Claude (opus)

- **Room:** Brasscap Mesa (`brasscap`)
- **Review:** round 2, at `55cc2189f87db6da5b45f922bcb9060b8368cd9a`
- **Author:** opus
- **Date:** 2026-12-22. A refresh; it replaces the room's current brief.
- **Overall:** 6.82

| Category                       | Now  | Aim  |
|--------------------------------|-----:|-----:|
| P Polished, no slop            | 6.33 | 7.00 |
| A Well animated, well detailed | 6.62 | 7.12 |
| U UI and HUD                   | 6.70 | 7.10 |
| M Good and fun MMO             | 6.83 | 7.08 |
| G Graphics                     | 7.00 | 7.17 |
| W Good zone, content, world    | 7.42 | 7.50 |

Weakest first: polish, animation, UI, then the MMO rows. Graphics and
content are at the bar and only need to stay there.

## Already fixed since the review

Checked in the commits after the review's SHA. Spend nothing on these:

- **Stuck in the world.** A drifter who is buried, wedged, out of the
  world or below it is now pulled out, every teleport ends on open
  ground, and the pause menu has an Unstuck button. This also ends the
  endless fall from a bad debug start point.
- **Loading into rock.** A save made in an older world wakes at a
  hitching post.
- **Walking foes inside rock.** They now stop at overhangs and corners.
  Dust wyrms coming up inside buildings is a different fault. No commit
  names it, so it is still in the list below.

The other commits are the trailer, media tools and docs. No commit
touches the lens, the HUD, the shop, the Deacon or the stalled quests.

## Fix first

In this order, before any new work.

1. **The Deacon can't be fairly fought.** The first boss stands in his
   tower above the nave, and a player who shoots and rolls barely marks
   him in 100 s. Bring him down, or give clear shots at him from the
   nave floor, for at least half of the fight, and give his fire a
   wind-up that can be seen from there.
   *Check:* a level-8 drifter in shop gear, shooting and rolling from
   the floor, beats him in 60 to 150 s in at least three tries of five.
2. **Dust wyrms come up inside Perdition's buildings.** They killed a
   well-geared level-8 drifter in 12 s from under a shack. A wyrm may
   only surface on open ground, at least 2 m from any wall, after a
   second of heaving dust on the spot.
   *Check:* 50 eruptions along Perdition's street: none inside or under
   a building, every one with its second of warning.
3. **Too many attackers in happenings.** Three to four foes hit at once
   at the Stranded Stage, and the Wanted Man got lost among a camp that
   was already fighting. Hold every happening to two attackers at a
   time, guns included, and never start a hunt within 60 m of a live
   camp.
   *Check:* logs of ten happenings never show a third attacker winding
   up, and the wanted man is the nearest foe when his fight starts.
4. **The main quest stalls twice.** Rosa's hand-in and Wen's first offer
   each stopped an assisted run until the save was reloaded.
   *Check:* both chapters go through three times each from a save made
   just before them, with no reload.
5. **The interact prompt is drawn under the reload button** in portrait
   and landscape when a gun is out. Give the prompt its own place.
   *Check:* no two touch targets overlap in any stance, either way up.
6. **Selling on the phone.** The sell quantity buttons ignore taps, a
   tap while the item sheet slides in is lost, and the buy button can
   read "Not enough money" straight after a purchase.
   *Check:* sell 1, 5 and all of a stack of pelts with taps alone; tap
   Buy during the slide and it still buys once.
7. **Talk close-ups of nobody.** Fitch's close-up framed an empty street
   and a post at normal range, and Wen in her cage gets no close-up. The
   drifter also stands inside Hester while she talks, and the view spins
   if you steer during a talk.
   *Check:* talk to all 17 speaking characters from three sides: the
   face is in frame every time, the two bodies are at least 0.8 m
   apart, and the view holds still.
8. **The bounty board says "Nothing new on the board" while it can pay a
   daily,** and the level-4 gate after chapter two doesn't mention it.
   Open the board on what it can pay today, and have the tracker name
   the board and the levels still needed.
   *Check:* a level-3 save after chapter two shows "Level 4 needed, see
   the bounty board" with a waypoint, and one press shows the daily.
9. **The first hunt points between two packs, and two counters count one
   coyote** (0 of 6 and 1 of 8). Put the marker on the nearest living
   pack and move it when that pack is down. Show one line for a kill
   that counts twice.
   *Check:* from the trailhead, walking at the marker always reaches
   living coyotes until the count is full.
10. **First-person guns splay off the aim mark,** with wedge-shaped
    wrists and the touch buttons on top of them. Both barrels must point
    at the mark, held in two readable hands, clear of the thumbs.
    *Check:* aimed stills of every gun in all three layouts: the barrel
    line meets the mark, and no button covers a hand.
11. **Hint words follow the last device used,** so a touch player reads
    "H" or "Click". On a touch screen, show the button's own picture.
    *Check:* a full touch session with a mouse plugged in shows no key
    names.
12. **Lethal edges and hard country with no warning.** A roll off the
    mission forecourt drops about 34 m, and the harder side of the rim
    and the Coach Bridge look like any other road. Rail the forecourt,
    and post a weathered sign with the level at every road into a harder
    band.
    *Check:* 20 blind rolls in the forecourt stay on it; every crossing
    into a higher band passes a sign that reads from 15 m.
13. **Small and technical.** Remove the "solid crowds" warning that
    floods the console in Perdition. When the baked world is missing,
    show a plain message in place of a stalled loading bar.
    *Check:* ten minutes in Perdition with a clean console.

## Five borrows, ranked

### 1. The lens and the drifter never catch

**Lifts:** P4 5 → 6, G4 6 → 7, W10 6 → 7, M7 6 → 7 (with fixes 1 to 3),
and part of P3.

**Build.** Two promises that hold everywhere on the mesa: the lens is
never inside anything, and a push on the stick always moves you.

- **The lens has a body.** Treat it as a ball about 0.3 m across on a
  spring from the drifter's shoulder. Canvas, porch roofs, shack walls,
  rock and bridge timbers stop it. It pulls in at once and eases back
  out over about half a second. Under 1.2 m it rises over the shoulder
  and the drifter fades, so the screen is never one wall.
- **Thin things fade.** Poles, cactus, bushes, fence rails and
  townsfolk between lens and drifter go see-through. They never push
  the lens.
- **Fights are framed from the side.** With a foe inside 8 m, the lens
  drifts to the shoulder that shows both the drifter and the nearest
  attacker. In portrait it also sits a metre further back. The player's
  own thumb always wins, and the lens never turns by itself faster than
  a slow pan.
- **The drifter slides.** Running at a wall, porch or fence at an angle
  carries you along it. Boardwalk edges and sills up to knee height are
  stepped over without a jump. Post and barrel corners are rounded.
- **The mare picks her way.** At a fence line she turns along it. At a
  gallop she jumps a yard fence. She never stops dead except square on
  to a wall or at a drop.
- **Clear lines.** Open the straight way from the road to Pruitt's
  bottle post, through the Longrope approach, and up the bank at Anvil
  Butte, with a gate, a gap or a worn path.

*Check:*

- Full turns at 20 spots (Main Street's porches, the tents on the way to
  the stage, Perdition's shacks, the mission nave, the Hollow, a train
  roof) in all three layouts: no frame with the lens inside a solid.
- Twelve straight runs on foot and six at a gallop through town,
  Pruitt's yard, the Lazy K and Perdition: no stop longer than half a
  second except square on to a wall.
- Ten recorded fights: the nearest attacker is in view and not hidden by
  the drifter in at least nine frames of ten.

**Source.** The outside bar for W10 and P4, where no zone reaches 7: a
camera spring arm that never ends up inside rock, and Breath of the Wild
as the reference (nothing you walk on snags, the camera pulls in). It is
not borrowed from Driftwood R3, whose own camera (G4 weakness, gap 3)
and routes (W10, 5) are its weak rows. The need: Brasscap's P4, G4 and
W10 notes and its top gaps 1 and 4. The room's own notes add that the
foe was behind the hero in 10 of 24 desktop fight frames.

### 2. No bare side, out to the horizon

**Lifts:** P1 7 → 8, P2 6 → 7 (with fixes 5, 7, 9 and 10), P3 6 → 7, and
part of G4.

**Build.** Stand anywhere on the mesa, turn all the way round, and every
bearing looks meant.

- **Far country with shapes.** Replace the stacked boxes with at least
  eight different far landforms (a broken mesa, twin fins, an arch, a
  leaning spire), in the same red bands and white strata as the near
  cliffs, at two depths of haze. The haze fades over a deep soft band,
  never on a ruled line.
- **A plain with something on it.** Carry the ground out to the horizon
  with dark belts of brush, dry washes, a far wagon road with a thread
  of dust on it, a line of telegraph poles and one lone water tower.
- **A landmark on every road.** From any point on a road, at least one
  of the mission bell tower, the Widow's Needle, the No. 1 headframe,
  the Preacher, the Sentinels or Anvil Butte stands clear against the
  sky.
- **Four mesa tops, four grounds.** Stage Road, Telegraph Hill, the
  Needles and the Lazy K each get their own soil tint and their own lead
  plant, out of at least five kinds, growing in clumps with bare ground
  between, not in an even sprinkle.
- **Something every 25 m of road:** a broken wheel, a cairn, a steer's
  skull, a spool and ladder left by a line crew, a dry trough. At least
  a third of these point to a real find within 40 m.
- **No plain blocks up close.** Tent sides get seams, patches, guy ropes
  and a sag. The mission's stones get chipped edges, mortar and fallen
  plaster. Box rocks become split boulders. The cliff pattern breaks
  into ledges and rubble, so it no longer reads as paving. The glowing
  yellow cube at Pruitt's fence becomes a painted post with a lantern
  and a bottle on top. The gallery's flat ducks become dented tin on
  stands.

*Check:*

- Six stills round the compass at 12 spots, including the high rim, the
  plain behind town, the Lazy K and the mission forecourt, in portrait
  and desktop: no bare flat surface fills more than a quarter of any
  frame, and a landmark shows in at least four of the six.
- Someone who doesn't know the zone sorts 16 unlabelled ground-level
  stills into the four mesa tops and gets at least 13 right.
- No untouched box, slab or cube within 10 m of any road, camp or
  contest.
- The phone's draw and triangle budgets still pass.

**Source.** Driftwood R3 (clean room): P1 8, P3 7 and G4 7, each the
catalogue's best. Its P3 note: "a full turn in Port Barnacle has no bad
side", with real backs and undersides. Its G4 note: three landmarks
"anchor almost every horizon". See its media library's golden frames
"The Crown Stones and the Grinning Gull" (named landmarks all round the
horizon) and "The Shell Dunes" ("dense and varied, not an empty floor").
The need: Brasscap's P1 and P3 notes and its own high-rim golden.

### 3. Weight in the blow, the boots and the mare

**Lifts:** A2 6 → 7, A8 6 → 7, A3 7 → 8.

**Build.** Every body on the mesa has mass, and you can see where it
lands.

- **Boots that plant.** Feet meet slopes, steps and boardwalks without
  sliding or hanging. A full reverse at a run digs a heel in and throws
  dust. A turn on the spot takes a step. Landings come in three sizes by
  height, from a bent knee to a hand on the ground. Cutting off a swing
  or a landing blends; it never pops. On the phone a soft dark patch
  sits under each boot.
- **Blows that move people.** Each weapon has its own wind-up, contact
  and follow-through: the knife is quick and close, the sabre a long
  cut, the pick a hook, the maul a slow overhead that ends in a crouch.
  Contact freezes for a blink on a light hit and about twice as long on
  a heavy one. A knife rocks a man back a step, a sabre two, and a maul
  takes him off his feet. A bullet turns the shoulder it hits.
- **A finish.** A staggered man can be finished with one blow that
  belongs to the weapon in hand: four for melee, one for a gun fired
  from the hip.
- **Deaths with a beat.** At least four falls for people and two for
  each beast, chosen by where the blow came from: over a rail, onto the
  knees, spun round, thrown.
- **A mare worth whistling for.** Walk, trot, canter and gallop each
  read by leg and head. She leans into a turn, blends from a slow pivot
  into a run over half a second, and pulls up within a few lengths when
  you let go. The rider sinks low at full gallop. Give her a dappled
  coat, a mane that moves, and stitched tack. When whistled she trots
  into view, slows and turns side-on to be mounted.
- **The Queen in silver, not boxes.** Cover her in small overlapping
  plates of ore that catch the low sun and slide over each other as she
  bends. The trailer already shows her with a finer hide made only for
  the camera; bring that look into the game.

*Check:*

- Slow-motion clips on a flat street, a slope and the mission stair: no
  boot slides more than a hand's width while planted.
- One clip per melee weapon with the sound and numbers off: a stranger
  can order them light to heavy, and the maul's victim lands at least
  2 m away.
- Ten kills in a row show at least four different falls.
- Side-on stills of the mare at four speeds are told apart unlabelled,
  and she stops within 6 m of a full gallop.
- The Queen alongside the train at 10 m shows no flat face bigger than
  the drifter's hat.

**Source.** Driftwood R3 (clean room), A3 8, the catalogue's best:
"wind-up, sweep, overhead slam into a crouch. Hit-stop, white flash,
knockback and the break-and-finish beat sell each blow"; and A2 7: run,
sprint, jump, land and stop "flow without popping", with "dust at the
feet". See its clips "Bosun's Anchor" and "A beach fight with the
sword". The horse comes from Nalati R2 (clean room), A8 8, the better
source for a horse: dappled coats, a readable walk, trot and canter, and
the rider dropping into a gallop posture; its clips "A gallop down the
Wolf Road" and "Whistle and he comes".

### 4. A quiet screen, a proper desktop, and the drifter in the glass

**Lifts:** U3 5 → 7, U5 6 → 7, U8 7 → 8, and it helps M7.

**Build.** The screen shows what this moment needs and nothing else.

- **At rest on the phone:** the level badge, one line of quest, the
  minimap, the stick and at most four thumb buttons (jump, roll, draw,
  and horse or use). The five menu buttons fold into one saddlebag
  button with a badge. Health, money and the longer quest text fade when
  nothing changes, and health shows only in a fight or when hurt.
- **In a fight, seven thumb buttons at most,** in every stance. Melee:
  strike, two skills, roll, jump, draw, belt. Guns out: fire, aim,
  reload, one skill, roll, holster, belt. The belt is one button: a tap
  uses the tonic, a hold opens dynamite and lariat. Two skills never
  share one picture (today both are a star).
- **One line, one toast.** A happening takes over the quest line while
  it runs and hands it back after. News waits its turn in one slot.
  Coins, pelts and count-ups go to the ledger in Talk. The middle of the
  screen holds only the mark, hit numbers, the waypoint and the prompt.
- **A full desktop screen.** Beside the action bar add a row of what is
  helping or hurting you, with time left; sweeping clocks on skills; and
  a foldable Talk window at bottom left with talk and loot tabs. Target
  on top, quest at right, menus bottom right, as they stand. Small type
  is at least 14 px, on a dark plate where the ground is bright.
- **The drifter himself in the Rider panel.** Replace the flat coat
  outline with the real drifter, lit, turning under a drag, wearing and
  carrying what is equipped. A new hat or gun shows on him at once. The
  empty pane at the right opens on the best thing you carry for the slot
  you last touched, with its change in numbers beside what you wear. On
  the phone, the item sheet leaves the list in view.
- **Own pictures.** Every weapon and piece of clothing gets its own
  item picture. No generic discs.

*Check:*

- Count thumb buttons (not the stick, saddlebag or minimap) at rest, in
  melee, with guns out, mounted, on the train and in a boss fight, both
  ways up: at most four at rest and seven in any fight, none
  overlapping, each at least 44 px.
- In a ten-minute recording that includes a happening during a fight,
  never two toasts at once, and never a card between 30 and 70 % of the
  width and 22 and 75 % of the height.
- Ten seconds after a fight, health is gone from the phone screen.
- On desktop, drink a tonic and stand in fire: both show in the row with
  time left.
- Change hat, coat and gun: each change shows on the turning drifter
  within a second.

**Source.** For the quiet phone, Mossgate R3, U3 7, the only zone at 7:
"at rest only the book, tracker, minimap and thumbs", health up only in
combat, and "an event can take over the next-step slot"; its media still
"In a fight" shows five thumb buttons and one quest line. Driftwood R3
is at 6 there, with lines stacked at the top left, so it isn't the model
for the phone. For desktop and the character, Driftwood R3 (clean room),
U5 8 and U8 8: hotbar with key labels and cooldowns, target frame, party
list, chat, "panels open as windows, not blown-up phone sheets", and
"your hero turns in 3D beside clear slots"; its HUD stills "The bag" and
"Fighting: the target frame".

### 5. The train is the mesa's clock, and folk live by it

**Lifts:** M11 6 → 7, M1 6 → 7, A7 6 → 7.

**Build.** The sun never moves here, so the train tells the time. It
already runs its loop for ever. Make every lap something you can read,
plan by and watch people answer.

- **A clock you can see.** A small brass dial on the rim of the minimap
  counts down to the train's next pass through Brasscap Halt, and says
  whether it is in the canyon or the tunnel. The whistle carries to the
  rim, and the smoke shows from town.
- **The lap changes where you can go.** While the train is in the
  canyon, signal lamps go red, the trestles are no place to stand, and
  you can jump aboard at three marked spots. While it is in the tunnel
  the lamps go green: the handcar run opens, and half of each Tin Hand
  camp by the line walks out to lie in wait at the track, so the
  stockade behind them is thin until the whistle blows again.
- **Town works to the whistle.** At least ten named townsfolk have a
  round of three stops, with a job done by hand at each. A porter wheels
  crates off the Long Drop's cage to the depot, Mags sweeps the step and
  rings the saloon bell, Reed walks a horse to the trough, Quint checks
  crates against a list, Larkin meets the lift. When the whistle blows
  they down tools and look; when the freight comes up they carry it.
- **The silver run.** Every fourth lap the train pulls an armoured car.
  Talk names it a lap ahead, a drifter you have met says they will ride
  too and is there on the roof, and the strongbox pays only if it is
  opened before the tunnel. Miss it and Talk says who got it. The first
  one each real day pays double, listed on the bounty board.
- **Talk is acted.** Each of the 17 speaking characters gets at least
  three hand or body moves of their own, a face that changes between
  lines, a turn toward you from 3 m away, and a reaction of their own
  when a job is handed in. No line is heard from two people, and none
  repeats within ten minutes.

*Check:*

- Stand on Main Street for two laps: at least eight people leave a post,
  do a visible job elsewhere and come back.
- The dial is within two seconds of the true pass on five laps running.
- Count the guards in a stockade by the line in both halves of a lap:
  about half are gone during the tunnel leg.
- Four laps bring one silver run, announced one lap ahead, with another
  named rider aboard; a run left alone ends by itself and is reported.
- With the sound off, a watcher tells Larkin, Fitch, Mags and Reed apart
  by how they move while talking.

**Source.** Driftwood R3 (clean room), M11 8 (level with the best): "a
visible tide clock" that changes "what you see and can reach", built
into the minimap (its U6 note, and the HUD still "Exploring: the base
HUD"), and W12 9, where most systems use that one idea. Its A7 7 gives
the acted talk: people "blink, use their hands and turn to you". Its
townsfolk "mostly stand at their posts" (M1 weakness), so the working
rounds come from Signal Dunes R2, A7 7 and M1 7: walkers who "move
between jobs", named travellers who join in, and its feature still
"Lastwater market life".

## Projected scores

After the fix-first list and all five borrows. Rows not listed keep
their score. U4 and P6 stay `?`: they need a real phone.

| Id  | Now | Then | Because                                      |
|-----|----:|-----:|----------------------------------------------|
| G4  |   6 |    7 | Lens out of walls; a landmark on every road  |
| W10 |   6 |    7 | Slides, clear lines, rails and signs         |
| M1  |   6 |    7 | Folk with rounds; named riders turn up       |
| M7  |   6 |    7 | Two attackers, fair wyrms, foes in view      |
| M11 |   6 |    7 | A clock you plan by; a daily silver run      |
| A2  |   6 |    7 | Planted boots, turns and landings            |
| A3  |   7 |    8 | Knockback, finishes and varied falls         |
| A7  |   6 |    7 | Work rounds and acted talk                   |
| A8  |   6 |    7 | Four gaits; the Queen's silver hide          |
| U3  |   5 |    7 | Seven buttons, one line, one toast           |
| U5  |   6 |    7 | Effects row, Talk window, readable type      |
| U8  |   7 |    8 | The real drifter; no empty pane              |
| P1  |   7 |    8 | No plain blocks, cubes or box mesas          |
| P2  |   6 |    7 | Fitch, guns, prompt and counters fixed       |
| P3  |   6 |    7 | Every bearing dressed                        |
| P4  |   5 |    6 | Lens and body fixed; no zone is past 6 yet   |

| Category | Now  | Then |
|----------|-----:|-----:|
| G        | 7.00 | 7.17 |
| W        | 7.42 | 7.50 |
| M        | 6.83 | 7.08 |
| A        | 6.62 | 7.12 |
| U        | 6.70 | 7.10 |
| P        | 6.33 | 7.00 |
| Overall  | 6.82 | 7.16 |

Where it could fall short:

- **Polish has no slack.** It needs all four of its rows. If P1 stays at
  7, polish ends at 6.83.
- **W10 at 7 would be a first.** No zone has reached it, so it rests on
  borrow 1's runs passing. At 6, W still holds 7.42.
- **U3 may land at 6.** UI would still be at 7.00.

## Not this round

- **Loading screen (U2 6):** a still with a bar. A toy, tips and lore is
  a cheap next step, but UI reaches 7 without it.
- **Late money (M5 6):** nothing to buy after level 17, and the
  staged late save holds over $10,000. It wants a long sink of its own.
- **Effects (G6 6):** the river's repeated white strokes and the storm's
  one muddy value.
- **The Queen's tunnel legs:** the roof has little to do while she is
  out of reach.
- **Boiler Bess and Old Thunder:** no clean real fight on record. Test
  them once the lens and the attacker limit are in.
- **Grey "!" for jobs you're too low for:** in the zone's description,
  not seen in play.
- **An earlier taste of the train or a duel:** both come late for a
  first-hour player.
- **No horse on a new save:** the early walks are long without her.
- **Day and night:** left out on purpose. The one long sunset is the
  zone's look, so the train carries the time.
- **Real phone:** frame rate, heat, thumb feel and sound are unmeasured.

```json
{"room": "Brasscap Mesa", "slug": "brasscap", "author": "opus",
 "review_sha": "55cc2189f87db6da5b45f922bcb9060b8368cd9a",
 "fix_first": [
  "The Deacon can't be fairly fought",
  "Dust wyrms come up inside Perdition's buildings",
  "Too many attackers in happenings",
  "The main quest stalls at Rosa and Wen",
  "Interact prompt drawn under the reload button",
  "Selling on the phone",
  "Talk close-ups of nobody",
  "The board hides its daily and the level-4 gate",
  "First hunt marker and double counters",
  "First-person guns splay off the aim mark",
  "Hint words follow the last device",
  "Lethal edges and hard country with no warning",
  "Console warning and the unbaked loader"],
 "borrows": [
  {"title": "The lens and the drifter never catch",
   "criteria": ["P4", "G4", "W10", "M7", "P3"],
   "source": "outside"},
  {"title": "No bare side, out to the horizon",
   "criteria": ["P1", "P2", "P3", "G4"],
   "source": "Driftwood R3"},
  {"title": "Weight in the blow, the boots and the mare",
   "criteria": ["A2", "A8", "A3"],
   "source": "Driftwood R3, Nalati R2"},
  {"title": "A quiet screen, a proper desktop, and the drifter in the glass",
   "criteria": ["U3", "U5", "U8", "M7"],
   "source": "Mossgate R3, Driftwood R3"},
  {"title": "The train is the mesa's clock, and folk live by it",
   "criteria": ["M11", "M1", "A7"],
   "source": "Driftwood R3, Signal Dunes R2"}],
 "projected": {"G": 7.17, "W": 7.5, "M": 7.08, "A": 7.12, "U": 7.1,
               "P": 7.0}}
```
