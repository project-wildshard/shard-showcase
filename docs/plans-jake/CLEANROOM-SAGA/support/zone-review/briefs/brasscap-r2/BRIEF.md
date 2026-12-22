# Round-2 brief: Brasscap Mesa

> Written by: Claude (Opus 5.6, merger). Drafts by Claude (Opus 5.6)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Brasscap Mesa (`brasscap`)
- **Review:** round 2, at `55cc2189f87db6da5b45f922bcb9060b8368cd9a`
- **Date:** 2026-12-22. A refresh; it replaces the room's current brief.
- **Overall:** 6.82, tied fifth of the nine rooms

| Category                       | Now  | Aim  |
|--------------------------------|-----:|-----:|
| P Polished, no slop            | 6.33 | 7.00 |
| A Well animated, well detailed | 6.62 | 7.00 |
| U UI and HUD                   | 6.70 | 7.10 |
| M Good and fun MMO             | 6.83 | 7.08 |
| G Graphics                     | 7.00 | 7.17 |
| W Good zone, content, world    | 7.42 | 7.42 |

Weakest first: polish, animation, UI. Keep the long sunset, the train,
the Silver Queen, the canyon crossings and the town.

## Already fixed since the review

Read in the commits after the review's SHA. Spend nothing on these:

- **Stuck in the world.** `9cdeecd` and `524b204`: a drifter who is
  buried, wedged or under the world is pulled out, every teleport and
  ride ends on open ground, and the pause menu has an Unstuck button.
  The endless fall from a bad test start ends the same way.
- **Loading into rock.** `9cdeecd`: a save from an older world wakes at
  a hitching post.
- **Foes inside rock.** `1cf6dd7`: walkers stop at overhangs and
  corners. `56b7058`: a wyrm no longer sticks under a low shelf. Neither
  touches where wyrms come up in Perdition, so that is still fix 2.

The Queen's finer hide (`0826da9`) is made for the trailer's recording
only, so the game still has the boxes. No commit changes the lens, the
HUD, the shop, the Deacon or the stalled quests.

## Fix first

In this order, before new work. No polish row scored 0 to 2. The lens
and the snags are broken too; they are big enough to be borrow 1, which
starts as soon as fixes 1 to 3 are in.

1. **The Deacon can't be fairly fought.** The first boss stands in his
   tower above the nave, and a player who shoots and rolls barely marks
   him in 100 s. Bring him down, or open clear shots at him from the
   nave floor, for at least half the fight, with a wind-up before he
   fires that can be seen from there.
   *Check:* a drifter of level 6 to 8 in shop gear, shooting and rolling
   from the floor, marks him in the first cycle and beats him in 60 to
   150 s in at least three tries of five.
2. **Dust wyrms come up inside Perdition's buildings.** They killed a
   well-geared level-8 drifter in 12 s from under a shack. A wyrm may
   surface only on open ground, at least 2 m from any wall, after a full
   second of heaving dust on the exact spot.
   *Check:* 50 eruptions along Perdition's street, some baited from
   doorways: none in or under a building, each with its second of dust.
3. **Too many attackers in happenings.** The two-attacker limit leaks:
   three to four foes hit at once at the Stranded Stage, and the Wanted
   Man got lost in a camp that was already fighting. Share one limit of
   two across a happening and every camp near it, guns included. Never
   start a hunt within 60 m of a live camp.
   *Check:* logs of ten happenings never show a third attacker winding
   up, and the wanted man is the nearest foe when his fight starts.
4. **The main quest stalls twice.** Rosa's hand-in and Wen's first offer
   each stopped an assisted run until the save was reloaded.
   *Check:* both go through three times each from a save made just
   before them, in one session, and the next objective takes over.
5. **The interact prompt is drawn under the reload button** in both
   phone layouts when a gun is out. Give it a place of its own.
   *Check:* no two touch targets overlap in any stance, either way up;
   the prompt and reload each answer their own tap.
6. **Taps that do nothing.** The shop's sell-quantity buttons ignore
   taps, a tap while the item sheet slides in is lost, and the buy
   button can read "Not enough money" straight after a purchase. A chest
   by the western coyotes gave nothing on the first try in a fight.
   *Check:* sell 1, 5 and all of a stack of pelts by taps alone; a tap
   on Buy during the slide buys once; one tap on that chest pays once,
   or says why it can't open yet.
7. **Talk close-ups of nobody.** Fitch's close-up framed an empty street
   and a post at normal range, and Wen in her cage gets none. The
   drifter stands inside Hester while she talks, and the view spins if
   you steer during a talk.
   *Check:* talk to all 17 speaking characters from three sides: the
   face is in frame every time, or a clear wider shot is used; the two
   bodies are at least 0.8 m apart; the view holds still and look
   control comes back after.
8. **The bounty board says "Nothing new on the board" while it can pay a
   daily,** and the level-4 gate after chapter two doesn't mention it.
   Open the board on what it can pay today, and have the tracker name
   the board and the level still needed.
   *Check:* a level-3 save after chapter two shows "Level 4 needed, see
   the bounty board" with a waypoint, and one press shows the daily.
9. **The first hunt points between two packs, and two counters count one
   coyote** (0 of 6 and 1 of 8). Mark the nearest living pack, and move
   the mark when that pack is down. Show one count on screen; other
   credit goes in the journal.
   *Check:* from the trailhead, walking at the mark always reaches
   living coyotes until the count is full.
10. **First-person guns splay off the aim mark,** with wedge-shaped
    wrists, and the touch buttons sit on them. Both barrels point at the
    mark, held in two readable hands, clear of the thumbs.
    *Check:* aimed stills of every gun, on foot and mounted, in all
    three layouts: the barrel line meets the mark, no button covers a
    hand.
11. **Hint words follow the last device used,** so a touch player reads
    "H" or "Click", and travel text assumes a horse you don't own yet.
    On a touch screen, show the button's own picture.
    *Check:* a full touch session with a mouse plugged in shows no key
    names, and a new save is never told about a horse.
12. **Lethal edges and hard country with no warning.** A roll off the
    mission forecourt drops about 34 m, and the harder side of the rim
    and the Coach Bridge look like any other road. Rail the forecourt,
    and post a weathered sign with the level at every road into a harder
    band, with room to turn back.
    *Check:* 20 blind rolls in the forecourt stay on it; every crossing
    into a higher band passes a sign that reads from 15 m, before
    anything there attacks.
13. **Small and technical.** Remove the "solid crowds" warning that
    floods the console in Perdition. When the baked world is missing,
    say so and how to make it, in place of a stalled loading bar. A test
    player fell off the Queen's train twice; find out if that was the
    game.
    *Check:* ten minutes in Perdition with a clean console; a full
    circuit on the roof, walking and rolling, with no fall.

## Five borrows, ranked

### 1. The lens and the drifter never catch

**Lifts:** P4 5 → 6; G4 6 → 7 (with borrow 2); M7 6 → 7 (with fixes 1
to 3); part of P3 and W10.

**Build.** Two promises that hold everywhere on the mesa: the lens is
never inside anything, and a push on the stick always moves you.

- **The lens has a body.** Treat it as a ball about 0.3 m across on a
  spring from the drifter's shoulder. Canvas, porch roofs, shack walls,
  rock and bridge timbers all stop it. It pulls in at once and eases
  back out over about half a second. Under 1.2 m it rises over the
  shoulder and the drifter fades, so the screen is never one wall.
- **Thin things fade.** Poles, cactus, bushes, rails and townsfolk
  between lens and drifter go see-through. They never push the lens.
- **Fights are framed from the side.** With a foe inside 8 m, the lens
  drifts to the shoulder that shows both the drifter and the nearest
  attacker; in portrait it also sits a metre further back. The player's
  thumb always wins, the lens never turns by itself faster than a slow
  pan, and holstering hands back the heading you had.
- **The drifter slides.** Running at a wall, porch or fence at an angle
  carries you along it. Boardwalk edges and sills up to knee height are
  stepped over without a jump. Post and barrel corners are rounded.
- **The mare picks her way.** At a fence line she turns along it; at a
  gallop she jumps a yard fence. She stops dead only square on to a wall
  or at a drop.
- **Clear lines.** Open the straight way from the road to Pruitt's
  bottle post, through the Longrope approach and up the bank at Anvil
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

**Source.** The catalogue's outside bar for P4 and W10, where no zone
reaches 7: a camera spring arm that never ends up inside rock, and
Breath of the Wild (nothing you walk on snags, the camera pulls in).
Driftwood R3 was looked at first and is no model here: its P4 is 6 and
W10 5, and its G4 weakness is "The camera fails in the big fights". The
need: Brasscap's P4, G4 and W10 notes and its top gaps 1 and 4. The
room's own notes put the foe behind the hero in 10 of 24 desktop fight
frames.

### 2. No bare side, out to the horizon

**Lifts:** P1 7 → 8; P3 6 → 7; G4 6 → 7 (with borrow 1); P2 6 → 7 (with
fixes 5, 7, 9 and 10).

**Build.** Stand anywhere on the mesa, turn all the way round, and every
bearing looks meant. Finish three approaches first, one on each layer,
then carry the same care outward.

- **Three framed arrivals.** On the high rim, a broken shelf and clumps
  of scrub run out toward a stepped far mesa. On the Perdition road, the
  last bend and the boardwalk posts frame the town and the railroad
  below. At the Mother Lode, rails and timbers lead to an opening lit by
  silver veins. Each reads without a label, and holds when you turn
  round and walk back: backs and undersides are dressed.
- **Far country with shapes.** Replace the stacked boxes with at least
  eight different far landforms (a broken mesa, twin fins, an arch, a
  leaning spire) in the near cliffs' red bands and white strata, at two
  depths of haze. The haze fades over a deep soft band, never on a ruled
  line.
- **A plain with something on it.** Carry the ground to the horizon with
  dark belts of brush, dry washes, a far wagon road with a thread of
  dust, a line of telegraph poles and one lone water tower.
- **A landmark on every road.** From any point on a mesa road at least
  one of the mission bell tower, the Widow's Needle, the No. 1
  headframe, the Preacher, the Sentinels or Anvil Butte stands clear
  against the sky.
- **Four mesa tops, four grounds.** Stage Road, Telegraph Hill, the
  Needles and the Lazy K each get their own soil tint and lead plant,
  from at least five kinds, in clumps with bare ground between.
- **No plain blocks up close.** Tent sides get seams, patches, guy ropes
  and a sag. The mission's stones get chipped edges, mortar and fallen
  plaster. Box rocks become split boulders. The cliff pattern breaks
  into ledges and rubble, so it no longer reads as paving. The glowing
  yellow cube at Pruitt's fence becomes a painted post with a lantern,
  and the gallery's flat ducks become dented tin on stands.

*Check:*

- Walk each of the three approaches for ten seconds, portrait and
  landscape, with the normal camera: the destination or its landmark
  reads at the bend or the landing.
- Six stills round the compass at 12 spots, including the high rim, the
  plain behind town, the Lazy K and the mission forecourt, in portrait
  and desktop: no bare flat surface fills more than a quarter of any
  frame, and a landmark shows in at least four of the six.
- Someone new to the zone sorts 16 unlabelled ground-level stills into
  the four mesa tops and gets at least 13 right.
- No untouched box, slab or cube within 10 m of a road, camp or contest,
  and the phone's draw and triangle budgets still pass.

**Source.** Driftwood R3 (clean room), the catalogue's best on all
three: P1 8, P3 7 (level with Signal Dunes R2) and G4 7. Its P3 note:
"A full turn in Port Barnacle has no bad side ... Backs and undersides
seen from the zipline and the water are real." Its G4 note: three
landmarks "anchor almost every horizon". Media: its golden frame "The
Crown Stones and the Grinning Gull" (named landmarks all round the
horizon) and its clip "Down the Twin Palms zipline", eight seconds with
the landmark "ahead all the way".

### 3. Weight in the mare, the Queen and the drifter's boots

**Lifts:** A8 6 → 7, A2 6 → 7; firms up A3 at 7.

**Build.** Every body on the mesa has mass, and you can see where it
lands.

- **A mare worth whistling for.** Walk, trot, canter and gallop each
  read by leg and head. She leans into a turn, blends from a slow pivot
  into a run over half a second with planted steps, and pulls up within
  a few lengths when you let go. The rider sinks low at full gallop, and
  reins and saddlebags follow the motion. Give her a dappled coat, a
  mane that moves and stitched tack. Whistled for, she trots into view,
  slows and turns side-on to be mounted.
- **The Queen in silver, not boxes.** Cover her in small overlapping
  plates of ore that catch the low sun and slide over each other. When
  she rises, turns and dives, the head leads and the bend travels down
  the body to the tail. This is for the fight as played from the roof,
  not for a film camera.
- **Boots that plant.** Feet meet slopes, steps and boardwalks without
  sliding or hanging. A full reverse at a run digs a heel in and throws
  dust; a turn on the spot takes a step. Landings come in three sizes by
  height. Cutting off a swing or a landing blends, never pops. On the
  phone a soft dark patch sits under each boot.
- **Blows that move people.** A knife rocks a man back a step, a sabre
  two, and a maul takes him off his feet; a bullet turns the shoulder it
  hits. People have at least four falls and beasts two, chosen by where
  the blow came from.

*Check:*

- Side-on stills of the mare at four speeds are told apart unlabelled
  with the HUD off, and she stops within 6 m of a full gallop.
- Ten seconds on the roof with the Queen at 10 m, from both sides of the
  train: no flat face bigger than the drifter's hat, no gap at a joint,
  and the tail follows the bend after the head.
- Slow-motion clips on a flat street, a slope and the mission stair: no
  boot slides more than a hand's width while planted.
- Ten kills in a row show at least four different falls, and the maul's
  victim lands at least 2 m away.

**Source.** Driftwood R3 (clean room) for the body: A2 7, "Run, sprint,
jump, land and stop flow without popping ... with dust at the feet", and
A3 8, the catalogue's best; its clip "Bosun's Anchor" has "heavy swings
that knock a Barnacle Bruiser flat". Its mounts (A8 8) are a manta and a
boat, so the horse comes from Nalati R2 (clean room), also A8 8:
"dappled coats ... a readable walk, trot and canter ... the rider
dropping into a gallop posture" (clips "A gallop down the Wolf Road" and
"Whistle and he comes"). The serpent comes from Signal Dunes R2, A8 8: a
great worm that "breaches, rolls its plates ... and lets its tail cross
the frame long after the head" (clip "Riding the Singer").

### 4. A quiet screen, a full desktop, and the drifter in the glass

**Lifts:** U3 5 → 7, U5 6 → 7, U8 7 → 8; helps M7.

**Build.** The screen shows what this moment needs and nothing else.

- **At rest on the phone:** the level badge, one line of quest, the
  minimap, the stick and at most four thumb buttons (jump, roll, draw,
  and horse or use). The five menu buttons fold into one saddlebag
  button with a badge. Health shows only in a fight or when hurt.
- **In a fight, seven thumb buttons at most,** in every stance, in
  places that never move; a slot changes its action when you draw, ride
  or talk. Melee: strike, two skills, roll, jump, draw, belt. Guns out:
  fire, aim, reload, one skill, roll, holster, belt. There is one fire
  button, about 18% of a landscape phone's height. The belt is one
  button: a tap drinks the tonic, a hold opens dynamite and lariat.
- **One line, one toast.** A happening takes over the quest line with
  its timer and tally, then hands it back. News waits its turn in one
  slot, about 2.5 s each. Coins, pelts and count-ups go to the ledger in
  Talk. The middle of the screen holds only the mark, hit numbers, the
  waypoint and the prompt.
- **A full desktop screen.** Beside the action bar, add a row of what is
  helping or hurting you with time left, sweeping clocks on skills, and
  a foldable Talk window at bottom left with talk and loot tabs. Windows
  fit their content. Type is at least 14 px, on a dark plate where the
  ground is bright.
- **The drifter himself in the Rider panel.** Replace the flat coat
  outline with the real drifter, lit, turning under a drag, wearing and
  carrying what is equipped. The empty pane opens on the best thing you
  carry for the slot you last touched, beside what you wear. On the
  phone, the item sheet leaves the list in view. Every weapon and piece
  of clothing gets its own picture.

*Check:*

- Count thumb buttons (not the stick, saddlebag or minimap) at rest, in
  melee, with guns out, mounted, on the train and with the Queen, both
  ways up: at most four at rest and seven in any fight, none
  overlapping, each at least 44 pt.
- In a ten-minute recording with a happening during a fight: never two
  toasts at once, never a card between 30 and 70% of the width and 22
  and 75% of the height, and the quest line comes back after.
- Ten seconds after a fight, with full health, health is gone from the
  phone screen.
- At 1440x900, drink a tonic and stand in fire: both show in the row
  with time left. Key labels read on pale sand and in the mine.
- Change hat, coat and gun: each shows on the turning drifter within a
  second.

**Source.** For the quiet phone, Mossgate R3 (clean room), U3 7, the
only zone at 7: "At rest only the book, tracker, minimap and thumbs ...
an event can take over the next-step slot" (HUD stills "Walking into the
Hollow" and "In a fight"). Driftwood R3 is at 6 there, with lines
stacked at the top left. For the desktop and the character, Driftwood R3
(clean room), U5 8 and U8 8, the latter the catalogue's best: "hotbar
with key labels and cooldowns, target frame ... Panels open as windows,
not blown-up phone sheets", and "Your hero turns in 3D beside clear
slots, stats and items" (HUD stills "Fighting: the target frame" and
"The bag").

### 5. The train is the mesa's clock, and folk live by it

**Lifts:** M11 6 → 7, M1 6 → 7, A7 6 → 7.

**Build.** The sun never moves here, so the train tells the time. It
already runs its loop for ever. Make each lap something you can read,
plan by and watch people answer.

- **A clock you can see.** A small brass dial on the rim of the minimap
  counts down to the train's next pass through Brasscap Halt, and shows
  whether it is in the canyon or the tunnel. The whistle carries to the
  rim, and the smoke shows from town. When you drive the train the dial
  follows you, and it stops for a story fight.
- **The lap changes where you can go.** With the train in the canyon,
  signal lamps burn red, and three marked spots by the line let you jump
  aboard. With it in the tunnel they burn green and the handcar run
  opens.
- **The silver run.** About once in ten minutes the train pulls an
  armoured car. Talk names it a lap ahead, and its strongbox pays only
  if it is opened before the tunnel. Miss it and Talk says who got it.
  The first one each real day pays double, posted on the bounty board.
- **Town works to the whistle.** The rounds people already walk become
  work you can see: at least eight named townsfolk do a job by hand at
  each stop. A porter wheels crates off the Long Drop's cage, Reed walks
  a horse to the trough, Quint checks crates against a list. When the
  whistle blows they look up; when freight comes up they carry it.
- **Riders who join in.** Two of the named riders have business between
  the livery, the telegraph line and the stage road. One brings news
  back from the road. The other calls out the Stranded Stage when it is
  near, fights in it beside you, and rides on after. Both greet you in
  their own words, and one is on the roof for a silver run.
- **Talk is acted.** Each of the 17 speaking characters gets at least
  two hand or body moves of their own, a face that changes between
  lines, and a reaction of their own to a finished job. Start with two
  scenes every player meets: Larkin looks down and marks the quarry on a
  wanted notice, and Fitch checks the action on the borrowed gun and
  sets it down. No line is heard from two people.

*Check:*

- The dial is within two seconds of the true pass on five laps running.
- In ten minutes one silver run comes, announced a lap ahead; left
  alone, it ends by itself and is reported.
- Stand on Main Street for two laps: at least eight people leave a post,
  do a visible job elsewhere and come back, and both riders pass.
- Reach the Stranded Stage with a rider near: they call it out, join the
  fight and leave when it ends. It also runs and ends with you away.
- With the sound off, a watcher tells Larkin, Fitch, Quint and Reed
  apart by how they move while talking.

**Source.** Driftwood R3 (clean room), M11 8, level with the best: "a
visible tide clock" that changes "what you see and can reach", built
into its minimap (HUD still "Exploring: the base HUD"). Its A7 7: "Story
talk is acted ... People blink, use their hands and turn to you" (clip
"Somebody is on the Throne"). Its M1 7: named adventurers who "fight,
chat and react to what happens near you". Its own townsfolk "mostly
stand at their posts", so the working rounds come from Signal Dunes R2,
A7 7 and M1 7: "walkers move between jobs", and travellers who "can
respond or join" (feature still "Lastwater market life").

## Projected scores

Recomputed for these five, after the fix-first list. Rows not listed
keep their score. U4 and P6 stay `?`: they need a real phone.

| Id  | Now | Then | Because                                    |
|-----|----:|-----:|--------------------------------------------|
| G4  |   6 |    7 | Lens out of walls; framed roads            |
| M1  |   6 |    7 | Work you can see; riders who join in       |
| M7  |   6 |    7 | Two attackers, fair wyrms and Deacon       |
| M11 |   6 |    7 | A clock you plan by; the silver run        |
| A2  |   6 |    7 | Planted boots, turns and landings          |
| A7  |   6 |    7 | Work by hand and acted talk                |
| A8  |   6 |    7 | Four gaits; the Queen's silver hide        |
| U3  |   5 |    7 | Seven buttons, one line, one toast         |
| U5  |   6 |    7 | Effects row, Talk window, readable type    |
| U8  |   7 |    8 | The real drifter; no empty pane            |
| P1  |   7 |    8 | No plain blocks, cubes or box mesas        |
| P2  |   6 |    7 | Fitch, guns, prompt and counters fixed     |
| P3  |   6 |    7 | Every bearing dressed                      |
| P4  |   5 |    6 | Lens and body fixed; no zone is past 6 yet |

| Category | Now  | Then |
|----------|-----:|-----:|
| G        | 7.00 | 7.17 |
| W        | 7.42 | 7.42 |
| M        | 6.83 | 7.08 |
| A        | 6.62 | 7.00 |
| U        | 6.70 | 7.10 |
| P        | 6.33 | 7.00 |
| Overall  | 6.82 | 7.13 |

Where it could fall short:

- **Polish and animation have no slack.** Polish needs all four of its
  rows; if P1 stays at 7 it ends at 6.83. Animation needs all three.
- **U3 is a two-point jump** that only one zone has reached. At 6, UI
  would still be at 7.00.
- **W10 is held at 6.** The fixes and borrow 1 answer every fault its
  note names, but no zone has reached 7. If it does, W is 7.50.

## Not this round

- **Late money:** a paid fitting on a gun you own, at Fitch's bench. The
  best next step for the MMO rows.
- **Loading screen:** a still with a bar; it wants tips, lore or a toy.
- **The Queen's tunnel legs:** the roof has little to do while she is
  out of reach.
- **Effects:** the river's repeated white strokes, the storm's one muddy
  value.
- **Finishing blows** for each weapon.
- **Boiler Bess and Old Thunder:** test both again once the lens and the
  attacker limit are in.
- **Hinted finds:** clues to caches and vistas before their prompt.
- **An earlier taste of the train or a duel,** and an earlier horse.
- **Grey "!" for jobs you're too low for:** not seen in play.
- **Day and night:** left out on purpose; the one long sunset is the
  zone's look.
- **Real phone:** frame rate, heat, thumb feel and sound are unmeasured.

## Where the drafts differed

**Borrows**

- **Lens and snags.** Opus made them a borrow; Codex put them in fix
  first (its items 1 and 2) and spent the slot elsewhere. Kept as
  borrow 1: they are the review's gaps 1 and 4, touch the weakest
  category, and need a build with a bar, not a one-line repair. Codex's
  heading-on-holster line is in it.
- **Views.** Both had it, from Driftwood R3. Opus dressed the whole
  mesa; Codex dressed three approaches, one a layer. Joined: Codex's
  three come first, then Opus's wider pass, because P1 and P3 are judged
  on every bearing. Opus's "something every 25 m of road" is cut to keep
  it in size.
- **Weight.** Both had the mare and the Queen; only Opus had the
  drifter's boots and blows. Kept the boots, since animation can't reach
  7 without A2. Trimmed the blows to knockback and falls, as A3 is
  already at 7, and left A3 at 7 where Opus had 8. Codex had A8 at 8;
  held at 7, one honest step. Sources: Nalati R2 for the horse (Opus),
  Signal Dunes R2 for the serpent (Codex).
- **HUD.** Both had it, from Mossgate R3 and Driftwood R3. Joined
  Opus's button lists and character panel with Codex's fixed slots,
  button size and toast time. Only Opus had the 3D drifter; kept, since
  the empty desktop pane is the same piece of work.
- **People and the train clock.** Both had acted talk and working folk.
  Only Opus had the clock, kept because it is the one route to M11 that
  leaves the sunset alone. From Codex: the Larkin and Fitch beats and
  the rider who joins the Stranded Stage. Cut: Opus's camps that empty
  by lap, and ten workers became eight. The rounds and riders already
  exist in the room, so the text builds on them.
- **Fitch's workbench (M5).** Only Codex. Not kept: it lifts the MMO
  rows, which reach 7.08 without it, and none of the three weakest. The
  room's round-1 notes also list late gear already on sale. First in
  line for next round.

**Fixes**

- **From Opus only:** none; Codex had every one, some inside larger
  items.
- **From Codex only, kept:** the western coyote chest (review W8), hints
  about a horse you don't own (U11), and falls off the Queen's roof, as
  a question, because the review says the game's part is unclear (P4).
- **Dropped, not in the review as faults:** Boiler Bess's crew fire (the
  room's notes only; now under "Not this round"), a hand-in with full
  bags (the room records it fixed in round 1), and reboarding the train
  after a death.
- **Dropped, already fixed:** Codex's check on bad test starts; the
  rescue in `9cdeecd` and `524b204` ends the fall.
- **Warning time for wyrms:** Opus 1 s, Codex 0.7 s. Kept 1 s, since the
  review found no fair read at all.

**Scores.** Opus projected 7.16, Codex 7.13. The merged 7.13 is its own
sum: it holds W10 at 6 and P4 at 6, where Codex had both at 7 and Opus
had W10 at 7.

```json
{"room": "Brasscap Mesa", "slug": "brasscap", "author": "merged",
 "review_sha": "55cc2189f87db6da5b45f922bcb9060b8368cd9a",
 "fix_first": [
  "The Deacon can't be fairly fought",
  "Dust wyrms come up inside Perdition's buildings",
  "Too many attackers in happenings",
  "The main quest stalls at Rosa and Wen",
  "Interact prompt drawn under the reload button",
  "Taps that do nothing in the shop and at a chest",
  "Talk close-ups of nobody",
  "The board hides its daily and the level-4 gate",
  "First hunt marker and double counters",
  "First-person guns splay off the aim mark",
  "Hint words follow the last device",
  "Lethal edges and hard country with no warning",
  "Console warning, the unbaked loader and roof falls"],
 "borrows": [
  {"title": "The lens and the drifter never catch",
   "criteria": ["P4", "G4", "M7", "P3", "W10"],
   "source": "outside"},
  {"title": "No bare side, out to the horizon",
   "criteria": ["P1", "P3", "G4", "P2"],
   "source": "Driftwood R3"},
  {"title": "Weight in the mare, the Queen and the drifter's boots",
   "criteria": ["A8", "A2", "A3"],
   "source": "Driftwood R3, Nalati R2, Signal Dunes R2"},
  {"title": "A quiet screen, a full desktop, and the drifter in the glass",
   "criteria": ["U3", "U5", "U8", "M7"],
   "source": "Mossgate R3, Driftwood R3"},
  {"title": "The train is the mesa's clock, and folk live by it",
   "criteria": ["M11", "M1", "A7"],
   "source": "Driftwood R3, Signal Dunes R2"}],
 "projected": {"G": 7.17, "W": 7.42, "M": 7.08, "A": 7.0, "U": 7.1,
               "P": 7.0}}
```
