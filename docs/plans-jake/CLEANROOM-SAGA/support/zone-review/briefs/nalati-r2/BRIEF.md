# Round-2 brief: Nalati

> Written by: Claude (Opus 5.6, merger), 2026-12-26. Drafts by Claude
> (Opus 5.6) and Codex (GPT 6.3 Astra), each blind.
> Renewed 2027-01-01 against Nine Dragon R3 and Cratefall R4.

| Field      | Value                                               |
|------------|-----------------------------------------------------|
| Room       | Nalati Grasslands (slug `nalati`)                   |
| Review     | `cleanroom-nalati-r2/REVIEW.md`, 2026-12-15         |
| Review SHA | `08bc26a5523cfcd8e3a98497c584637227e9974e`          |
| Overall    | 6.26, last of the nine clean rooms                  |
| Categories | P 5.83, A 6.00, U 6.00, M 6.25, G 6.33, W 7.17      |
| Under 7    | P, A, U, M, G, weakest first; W is over             |

**Since the review:** 14 commits, all docs, trailer media and media
tools. None touches the game, so no gap below is already fixed. The
trailer's cleaner lance and duel hits were staged for its camera only.

**Keep:** the horse, the ride from a borrowed mare to the golden Khan,
the light, the Veil's secret, and riding that forgives a bad rider. The
last push made every riding quest pass for a clumsy scripted rider and
fail for an idle one. That must still be true at the end.

## Fix first

No polish criterion scored 0 to 2. Confirm each of these is still
broken, then clear them before new work.

1. **Mount means Mount.** The game opens facing away from Marat, the
   tracker says only "Here", the lent mare wanders, her prompt flickers
   between Mount and Whistle, and pressing Mount can open Marat's small
   talk. One player lost 2.5 minutes.
   *Check:* the first frame holds Marat and the mare, the tracker names
   him, and she stands until first ridden. On five fresh starts with
   both in reach, the first press mounts, inside 60 s.
2. **"Taken on the run" can be finished.** At night or on a slope the
   horse arrives at a walk or stops 8 m short, and nothing says how fast
   he must be coming.
   *Check:* the step shows the pace it needs and his pace now. Whistle
   on flat ground and on a slope, by day and by night: each time he
   passes within reach at that pace within 4 s, and the mount counts.
3. **Get down and camp steps always work.** The Sky Circuit's prompt
   replaces "Get down" at the start line. Camp prompts crowd out "Pitch
   your yurt" and the elder's hand-in.
   *Check:* dismount on the start line, pitch the yurt in a crowd and
   finish the elder's step, all without riding away first.
4. **A quick press never starts a ride.** Talk lists races and courier
   jobs above Farewell.
   *Check:* double-tapping out of every such talk starts nothing. A race
   or a courier job needs its own second yes.
5. **The lens stays outside things.** It goes fully into rock and spray
   behind the Veil and hides the rider and the puzzle, pushes into yurt
   walls, and cuts off the Guardian's upper body. The room's own riding
   bot flagged 249 and 637 bad frames in two long runs.
   *Check:* work all three basin controls by sight, upright and
   sideways. See the Guardian's whole wind-up from both edges of his
   floor. Two full bot runs report no frame inside a solid or spray.
6. **Nothing holds a rider.** The Coiling Dragon climb jams about 30 m
   short of the top, some approaches from Panlong circle a spruce, the
   Lotus rise and the wrong fork at the ford stall a rider, and Sky
   Meadow's east edge holds him until Rest and Unstuck.
   *Check:* six assisted climbs from Panlong all arrive, and pressing
   into the east edge then steering away frees him. No circling, no stop
   over 2 s, no Unstuck.
7. **Nothing covers Strike.** Sideways, target plates and event marks
   draw over the main attack button.
   *Check:* in the flock attack with a foe under the thumb, ten presses
   give ten strikes and nothing overlaps the button in either
   orientation.
8. **The barrow has its own map.** Underground, the minimap shows the
   grass above.
   *Check:* from door to Guardian and back it shows the rooms, passages,
   gap, exit and your facing, and the valley returns on the way out.
9. **The chasm warns you.** The barrow's gap has no tell, and each fall
   costs a quarter of your health.
   *Check:* the edge reads from 8 m (broken planks, light from below).
   Two misses each put you back on firm ground at the lip with no
   health lost.
10. **A wounded wolf stays wounded.** In chapter two a hurt wolf flees,
    resets from 4 to 38 health and is lost in the grass, and the step
    drifts.
    *Check:* one you follow never heals, and it turns or leaves a trail
    you can see. The tracker says when it has left the hunt. Five runs
    each finish in 3 minutes.
11. **Two attackers at most.** A passing patrol joins a fight already
    under way, and raiders and ghosts crowd the remount for the Khan's
    chase.
    *Check:* draw a patrol through a pair, then replay the breakout. A
    third foe never commits, off screen included, and the way to your
    horse stays clear.
12. **The bow is drawn from the saddle.** Mounted, the drawn bow stays
    on the rider's back in third person. The weapon wheel can open on
    another weapon, and right click aims only while held unless a
    setting is changed.
    *Check:* on foot, at a walk and at a gallop, drawing goes to first
    person with the bow in both hands, and putting it away or taking a
    blade swings back over the shoulder. Hit a target behind you at a
    gallop. On a new desktop save one right click aims and the next
    ends it.

Then ride one save from level 1 to the ending and on into free play,
with no skips, boosts or stitched saves, one death and one closed and
reopened page on the way.

## Five borrows

Ranked by how much each lifts the weak categories.

### 1. Mountain stone and wayposts worth riding up to

Lifts P1 6 → 7, P2 6 → 7, P3 5 → 6, G2 6 → 7, G4 5 → 6, G6 6 → 7.

**Build:**

The horse, the felt and the grass are finished work. The rock, the
barrow, the forge and the markers must look made by the same hand.

- **One family of mountain rock.** Six to eight large forms with tilted
  beds, cracks, ledges and lichen, a turf lip on top and scree at the
  foot. They replace every stacked-box cliff, in the order a rider meets
  them: the Coiling Dragon, the Snow Lotus ravine and the Veil, the
  crags, the passes. Finish the backs, because the road doubles back
  past them.
- **A barrow of rooms, not one wall.** Its rooms share one flat brick
  today. Give each at least two materials and its own look: a carved
  base and fitted courses, packed earth and larch logs, painted plaster
  and felt, soot above the lamps.
- **A forge that works.** A stitched awning on a pegged frame, a hearth,
  an anvil on a stump and hung tools, in place of a flat canopy over a
  box.
- **No glowing columns.** Race gates become pairs of poles with ribbons
  and horsetail that stream in the wind. A find is marked by a small
  cairn with a tied ribbon. The same poles mark the ford's right fork
  and each switchback.
- **Something ahead at every bend.** From each turn of the main roads
  the next pole or one of the great shapes (the snow peak, the falls,
  the ribbon pole, the great mound) stands against clear sky or ground.
- **Weather that frames the giant.** The brightest rain falls behind the
  Storm Walker, and lightning throws his outline, so he never disappears
  while you ride at him.

*How to check it:*

- Turn a full circle at 12 places, six of them on the passes and in the
  barrow, with eight pictures each. None shows a plain box, a bare
  one-texture wall, floating trim or a blank back.
- Ride the main road both ways and name the thing ahead at every bend.
- The horse shows through every race gate, and the giant's raised arm
  reads through one whole lightning warning.
- Memory while riding stays under the room's own 1,200 MB cap. It was
  at 1,177 at its last check, so new rock replaces old.

**Source:** *Driftwood R3*, best in the catalogue on G4 (7) and P1 (8),
and level best on G2 (8) and P3 (7): a full turn in its port "has no bad
side", backs and undersides are real, and landmarks "anchor almost every
horizon" (its review, G4 and P3; `docs/media/golden/port-barnacle-p.jpg`
in its repo). *Brasscap R3*, level best on G6 (8), for weather and dust
that shape a view and a tell that still reads through them. Pine Hollow
R3 and Brasscap R3 sit at 6 on G4 and P3, so neither leads here.

### 2. Fights that bite, read and land

Lifts A3 5 → 7, M7 5 → 7, A5 6 → 7, A2 5 → 6.

**Build:**

Riding stays easy. The teeth go into the fights, on foot and from the
saddle.

- **Weight in every blow.** The sabre gets a shoulder wind-up, a passing
  cut and a recovery over the saddle. The lance is braced under the arm
  and kicks back. Contact holds both bodies for about two frames, longer
  for a heavy blow.
- **The blade meets what it hurts.** The easy aim from the saddle leans
  the rider and turns the cut toward the foe before contact. Damage
  never lands off the blade's line.
- **Bodies that answer.** A wolf buckles, a raider pitches sideways out
  of the saddle, a stone warrior rocks and sheds a piece. Each of the
  seven families gets one flinch, one stagger and one fall of its own,
  and the body lies there for 2 s.
- **Seen above the grass.** Grass still hides wolves until they commit.
  Then the stems part and head and shoulders show for at least half a
  second before the bite. A blow from off screen gets a mark at that
  edge, for the next foe to strike and no other.
- **You can see when to press.** As a blow comes that can be turned, a
  ring on that foe goes from red to blue and the Guard button lights. A
  guard or dodge in that moment opens him, and the next press is a
  counter with its own cut. A foe nearly down takes a finishing blow. It
  works on foot with sabre and spear from the first fight, not from a
  later level. A blow that can't be turned stays red: get clear. The
  first foe to teach it stands alone and waits until you have done it.
- **The lance has its own timing.** Held at the right distance, it stops
  a charge.
- **A flask is a choice.** It gives back about a third of your health,
  not all of it, with a short wait before the next.
- **Weight on foot.** He plants the outside boot on a sharp turn, brakes
  in two steps, bends his knees on landing, and leans in uphill with a
  shorter stride.

*How to check it:*

- Against the same pair at your level, compare three runs that only
  press Strike with three that time it. Timed play costs at least a
  quarter less health.
- Over ten fights with mixed families, the ring goes blue before every
  blow a guard can turn and before no other. A first-time player lands a
  counter within the first three fights.
- A level-3 rider who stands in a level-10 foe's blows falls.
- Step through a mounted pass on each side. Every hit shows blade on
  body, and a clean miss hurts nobody.
- With the numbers hidden, a viewer can tell hit, stagger and death for
  each family.
- Film a sharp turn, a stop, a landing and a climb. No planted foot
  slides.
- The clumsy scripted rider still passes every riding quest.

**Source:** *Brasscap R3*, level best on A3 (8): the blade is "on the
target twelve frames into the cut" and through it nineteen later, then a
stagger and a fallen body (`docs/media/clips/maul-quake.mp4` in its
repo); and on A2 (7), a run that "has weight and changes with slope".
*Nine Dragon R3*, best on M7 (8): "a ring that turns blue when to press,
off-screen arrows, then Counter, Throw and Finish", and on a phone "the
parry button lights with the cue" (`docs/media/clips/phone-wide.mp4` in
its repo). Two of its faults to avoid: three warning arrows piling up
behind you, and a parry lesson given in the middle of a fight.
*Driftwood R3*, level best on A5 (8) and at 7 on M7: wind-ups read
before the ground mark does, and timed play "did twice the damage of
mashing". *Cratefall R4*, level best on A5 (8): even its smallest foes
"flash, get thrown, fold their legs and break apart". *Pine Hollow R3*
(A5, 7) warns against letting the painted mark speak before the body.

### 3. A quiet screen that speaks once

Lifts U6 5 → 7, U3 5 → 6, U5 6 → 7, U9 6 → 7, U11 6 → 7.

**Build:**

- **At rest, very little.** The next step in one line, the minimap, the
  horse's pace when mounted, and the thumb buttons. Health and the foe's
  bar come with a fight and go after it. The balance strip for a bucking
  horse moves off the rider.
- **One place for news.** Loot, places, levels and new skills wait their
  turn in one slot at the edge, 2.5 s each. Speech has one line, low
  down. When a quest starts, the giver's line, its title and the new
  step come one after another, never together. While a foe is after you,
  lessons and chapter news wait.
- **An alarm takes the tracker.** When the flock is attacked, a horn
  sounds, a lamb breaks from the flock, and the clock and the count take
  the quest's line until it ends, won or lost. Then the quest comes
  back.
- **A step you can act on.** The line names a person or a place you can
  ride to, never "Here", and the journal says the same. In a fight it
  shrinks to the step and the distance but stays. The journal counts the
  chapters done and says what level the next one is meant for.
- **A minimap that stays.** It is there in a fight, in the saddle and on
  every layout, and shows foes, people, the exit and a hollow mark for a
  place nearby you have not found.
- **A desk that stays in the saddle.** On a wide screen: a bar with keys
  and cooldowns, the foe's frame with its level, a line toward the next
  level, the minimap and the tracker. None of it vanishes when you ride.
- **Each lesson once.** It shows in a safe moment and goes when you use
  the thing. No key letters ever show on a touch screen.

*How to check it:*

- In a flock attack, set off loot, speech and a new skill together,
  upright, sideways and on a desk. No two boxes overlap and nothing but
  prompts and hit numbers crosses the middle.
- In any other fight the step and its distance can still be read, and the
  journal shows the chapter count and the next one's level.
- Win one attack and let one run out. The tracker shows the clock, then
  the result, then the old step.
- The minimap is on screen on foot, mounted, in a fight and underground,
  on all three layouts.
- Open and close three panels: no lesson comes back.

**Source:** *Mossgate R3*, level best on U3 (7): at rest "only the
book, tracker, minimap and thumbs", health comes up in combat and an
event can take the next-step slot (`docs/media/hud/exploring-p.jpg` in
its repo). *Nine Dragon R3*, the other 7 on U3, "fades to almost
nothing when you walk", but a speaker's line, a story title and the new
tracker fill its middle for three seconds when a story starts: hence
one after another. *Cratefall R4*, best on U9 (8): "in a fight the chip
still gives the step and the distance", and its log "says what level it
waits for". *Pine Hollow R3*, level best on U6 (7): people, enemies, a
facing wedge and a guide line, and a different view underground; its own
U3 (5) shows what happens when loot, chat and speech speak together.
*Driftwood R3*, level best on U5 (8), for the desktop bar and the foe's
frame.

### 4. Levels you can read and a purse worth filling

Lifts M2 5 → 7, M4 6 → 7, M5 6 → 7, M6 6 → 7, U10 4 → 6.

**Build:**

- **Ground that climbs.** Each hunting ground shows its level range as
  you ride in. The first meadows step from lone yearlings to a pair to a
  harder pack inside the first eight minutes.
- **Danger by colour.** A foe's name takes its colour from the gap
  between his level and yours. A giver you are too young for shows a
  grey mark and the level he wants, and it turns gold when you reach it.
- **Levels from fighting.** Up to level 10, kills on the story's path
  give at least half of what you earn toward a level, with no grinding.
  Peaceful work pays more in tenge, tack and story.
- **Three things to save for.** The 30-tenge Boar Spear by minute
  fifteen, a saddle near 90 that lengthens the horse's burst, and a
  fitted set near 300 that shows on horse and rider. A fang sells for
  enough to matter.
- **Trade in two taps.** Walking up to the smith offers Trade beside
  Talk. A row shows its price, how many you own and how it compares with
  what you wear. One button sells spare pelts and fangs and keeps back
  what a contract needs. The last sale can be undone.
- **Riders' calls.** One small icon with a count opens a log of who said
  what. The count rises only for lines meant for you, and it never opens
  itself. A few one-tap answers do something: mark the sighting, say you
  are coming, thank the caller.

*How to check it:*

- From a fresh save, a first-time player sells pelts and buys the spear
  within 15 minutes, then stops a charge the sabre could not reach.
- A save that plays only the story reaches each chapter at its level,
  and the log of what it earned shows the kills' share.
- Buy one thing, sell the spares and undo a sale in under 15 s, standing
  at the stall. Trying to overspend takes nothing.
- One reply sets a pin on the right spot and clears one call. The log
  still holds the line after a reload.

**Source:** *Brasscap R3*, level best on M5 (8): "money with somewhere
to go", with an early goal and late treats, exact balances, and on U10
(7) a badge that "counts only lines meant for you". *Pine Hollow R3*, M2
(7), M5 (7) and M6 (7): levels 1 to 4 in 22 minutes, names coloured by
level, and an early purchase that raised health at once. Its chat (U10,
5) opens itself in a fight, which is the thing to avoid. Brasscap's own
M2 note, 800 XP from a hand-in against 150 from fights, is why the
kills' share is a check.

### 5. A camp that works, and hands that give you the reins

Lifts A6 6 → 7, A7 5 → 6, M1 6 → 7, W1 6 → 7.

**Build:**

- **Faces of their own.** Marat, Sarybai, Temirkhan and Saule each get
  their own head, build, age and way of standing, good enough for a
  close shot, with a mouth that moves, eyes that find you and two
  gestures nobody else uses.
- **Things pass from hand to hand.** Marat checks a ewe, leads the mare
  over and puts the rein in your palm. The sabre is offered hilt first.
  No gift is a line of text over two still bodies.
- **The corral gets its cheer.** As the twelfth sheep goes in, Sarybai
  pulls the gate shut, the flock settles, someone calls out and the
  reward shows.
- **A day's work.** At least six people of Aq Bulaq have a job by day
  and another at dusk: milking, beating felt, shoeing, stirring the
  kettle, playing the dombra. Hands touch the thing they work on. They
  turn to speak, then go back to it. Someone is always at the trading
  stall by day.
- **The camp notices a fight.** When wolves come at the flock, people
  drop what they hold: some take cover, one runs to help, the rest turn
  to watch. Then they go back to work, and two of them have a line about
  how you did, won or lost.
- **Two riders with errands.** Named, with a level each, they pass
  between pasture and camp. One brings strays home. The other rides to
  the horn, fights beside you and leaves. What they say comes from what
  just happened.

*How to check it:*

- Watch the camp for 90 s without touching anything, by day and at dusk.
  Three people do visible work, one walks to another post, and no two
  stand in the same pose.
- Start a flock attack and stand still. Everyone in sight of it reacts
  within 3 s and is back at work within 30 s of its end. Win one and lose
  one: the lines differ.
- In silent close shots with the names hidden, a player who has met the
  four names all four.
- From a fresh start the twelfth sheep shuts the gate, and the cheer and
  the next step come within 4 s, by minute five.
- In fifteen minutes the player meets both riders, one of them busy with
  something that is not about the player.

**Source:** *Driftwood R3*, best on A6 (9): a cast "you would know from
a shadow" whose faces hold in close shots; and on A7 (7) and W1 (8),
story talk that is acted and a first hand-in inside five minutes.
*Brasscap R3*, level best on A7 and M1 (7): people who "lean, work,
hammer" and named drifters on the roads. *Nine Dragon R3*, level best on
both too: people "duck when a fight starts, and talk about what you did"
(`docs/media/clips/the-jian.mp4` in its repo). *Pine Hollow R3*, M1 (7):
named hunters who ride to the horn and are already fighting when you
arrive.

## Projected scores

After the fix-first list and all five borrows. Rows not named hold.

| Category    |  Now | After | What changes                         |
|-------------|-----:|------:|--------------------------------------|
| G Graphics  | 6.33 |  6.83 | G2, G6 6 → 7; G4 5 → 6               |
| W World     | 7.17 |  7.25 | W1 6 → 7                             |
| M MMO       | 6.25 |  7.00 | M2, M7 5 → 7;                        |
|             |      |       | M1, M4, M5, M6, M9 6 → 7             |
| A Animation | 6.00 |  6.75 | A3 5 → 7; A2, A7 5 → 6;              |
|             |      |       | A5, A6 6 → 7                         |
| U UI        | 6.00 |  6.80 | U6 5 → 7; U3 5 → 6; U10 4 → 6;       |
|             |      |       | U5, U9, U11 6 → 7                    |
| P Polish    | 5.83 |  6.67 | P1, P2, P5 6 → 7; P3, P4 5 → 6       |
| **Overall** | 6.26 |  6.88 |                                      |

- **From the fix-first list alone:** P4 and P5 (1 to 6, 9), M9 (12) and
  part of G4, U6, U9, W1, M4 and M7.
- **Held on purpose.** P4 and W10 stay at 6 because no zone has reached
  7 on either. G4 and U3 stop at 6: one zone has 7 on G4 and two on U3.
  M7 stops at 7, one under the best: fixes 10 and 11 and borrow 2 answer
  each gap the review names, but a person must still tune the
  difficulty. A2 and A7 gain one point, not two. P7 stays at 7 until a
  reviewer sees the unbroken run.
- U4 and P6 stay unscored until the game is played on a real phone.

## Not this round

- **The loading screen** (U2, 6): named steps and something to play
  with. Cheap, and first in line if time is left.
- **Rare foes with new outlines** (A4, 6), and new first-person hands.
- **The length of the day.** Light already scores 7.
- **Kokpar.** Touchy to tune, and not played in the review.
- **Longer quest steps, a daily reason to return, and hints for hoards
  and petroglyphs.** Those rows are at 7.
- **The Khan's chase**, where his health sits at 59 % until you catch
  him. Bosses score 8.
- **A wider map when sideways, and manes as flat cards.** At 7 and 8.
- **The level cap.** The zone was asked for 1 to 15 and runs to 20.
  Moving the finale is its own pass.
- **Questions waiting on Jake:** whether the lent mare may gallop, and
  the slower night canter early on.

## Where the drafts differed

**Fixes.**

- *Both had* 1 to 10. Opus split the opening from the Mount prompt, and
  the Veil from the other camera faults; joined here. The Guardian and
  the yurt walls (Codex) are in the review's G4.
- *Two attackers* was a Codex fix and a line in Opus's combat borrow.
  Kept as a fix: the review says patrols broke the limit twice.
- *The saddle bow* was a Codex fix and half of Opus's fifth borrow. Kept
  as a fix: it is a named miss with a clear pass or fail. Moving it here
  freed a borrow. M9 goes to 7, not Opus's 8.
- *Blade and damage* (Codex) moved into borrow 2, where the swings are
  rebuilt anyway.
- *The corral's cheer* (Opus) moved into borrow 5. The review calls it
  missing, not broken.
- *The unbroken run* was in both. It closes the list as proof and no
  longer raises P7.
- *The chasm:* Opus allowed a small health cost, Codex none. None.
- *Riders circling a spruce* (Codex) isn't in the review. It is in the
  room's own open-work list, so it stays in fix 6.

**Borrows.**

- *Rock and markers, combat, the quiet screen and the camp* were in
  both. Opus's texts carried more of the review's gaps, and Codex's had
  the tighter checks; each merged one uses both.
- *Levels and the purse* was Codex's fourth borrow. Opus had put it
  inside combat. Kept apart, because it answers four MMO rows and an
  eight-part combat borrow would not ship whole.
- *The talk log and trade* sat with the HUD in Opus and with the purse
  in Codex. Kept with the purse, so U10 is built once. The desktop bar
  stayed with the HUD.
- *One rider, from the first step to the shot* (Opus) isn't a borrow of
  its own. Its bow is fix 12, and its footwork is in borrow 2.
- *Cut for size from Opus:* six riders and ten workers (now two and
  six), the 40 m rule for bare grass, the loading toy, five name
  colours, three flasks per rest, and new outlines for every rare.
- *Codex's rule that peaceful work pays no levels* became half from
  kills: the horse is this zone's heart and should still count.

**Sources.** Codex took none from the newest Pine Hollow review but the
minimap. Opus used it for levels, the core loop and riders too, and the
review bears that out (M1, M2, M5 and M6 at 7).

**Projection.** Opus had 7.05 and Codex 7.06. Both took A2, A7, G4 and
M7 from 5 to 7, the best any zone has on each, and Codex took P4 to 7,
which no zone has reached. Recomputed, it was 6.87. The renewal takes M7
from 6 to 7, now that one zone has 8 and borrow 2 has its cue: 6.88.

```json
{"room": "Nalati", "slug": "nalati", "author": "merged",
 "review_sha": "08bc26a5523cfcd8e3a98497c584637227e9974e",
 "fix_first": ["Mount means Mount",
               "Taken on the run can be finished",
               "Get down and camp steps always work",
               "A quick press never starts a ride",
               "The lens stays outside things",
               "Nothing holds a rider",
               "Nothing covers Strike",
               "The barrow has its own map",
               "The chasm warns you",
               "A wounded wolf stays wounded",
               "Two attackers at most",
               "The bow is drawn from the saddle"],
 "borrows": [{"title": "Mountain stone and wayposts worth riding up to",
              "criteria": ["P1", "P2", "P3", "G2", "G4", "G6"],
              "source": "Driftwood R3, Brasscap R3"},
             {"title": "Fights that bite, read and land",
              "criteria": ["A3", "M7", "A5", "A2"],
              "source": "Brasscap R3, Nine Dragon R3, Driftwood R3, Cratefall R4"},
             {"title": "A quiet screen that speaks once",
              "criteria": ["U6", "U3", "U5", "U9", "U11"],
              "source": "Mossgate R3, Nine Dragon R3, Cratefall R4, Pine Hollow R3, Driftwood R3"},
             {"title": "Levels you can read and a purse worth filling",
              "criteria": ["M2", "M4", "M5", "M6", "U10"],
              "source": "Brasscap R3, Pine Hollow R3"},
             {"title": "A camp that works, and hands that give you the reins",
              "criteria": ["A6", "A7", "M1", "W1"],
              "source": "Driftwood R3, Brasscap R3, Nine Dragon R3, Pine Hollow R3"}],
 "projected": {"G": 6.83, "W": 7.25, "M": 7.0, "A": 6.75, "U": 6.8,
               "P": 6.67}}
```
