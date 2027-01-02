# Round-4 brief: Cratefall

> Written by: Claude (Opus 5.6, merger). Drafts by Claude (Opus 5.6)
> and Codex (GPT 6.3 Astra), each blind.
> Renewed 2027-01-01 against Nine Dragon R3.

- **Room:** Cratefall, clean room. **Slug:** `cratefall`.
- **Date:** 2026-12-27.
- **Review:** `cleanroom-cratefall-r4/REVIEW.md`, merged, SHA
  `c4a1ff89e1abd96fb2e59e4c7a4dff92198f0817`.
- **Overall:** 7.15.

| Category   | Score | Rows under 7           |
|------------|------:|------------------------|
| G Graphics |  7.50 | G4 6                   |
| W World    |  7.50 | W10 5                  |
| M MMO      |  7.50 | none                   |
| A Animated |  7.25 | A7 6                   |
| U UI       |  7.50 | U3 6                   |
| P Polished |  5.67 | P5 4, P3 5, P4 5, P2 6 |

P is the only category under 7. U4 and P6 are `?` until somebody plays on a
real phone.

## Fix first

Worst first. Each has the check that shows it is fixed.

1. **The Vault doorways drop you out of the world.** On the main story path,
   the doorways into the combat hall and the climb room have no floor beside
   the door posts, and the climb room restarts you on that line. Lay floor to
   the full width of both walls, and move the restart spot well inside the
   climb room.
   *Check:* 200 walks through each doorway, at every angle and along both
   posts, at 30 and 60 fps, plus 16 pushes of the touch stick in all
   directions from the restart spot: no falls. Test every other dungeon
   doorway the same way.
2. **A fall takes about six seconds of black to catch.** Inside a dungeon,
   catch Rook a few metres under the floor.
   *Check:* a forced fall in every dungeon room ends on safe floor within 2
   seconds, away from the edge, with health and cleared rooms kept.
3. **The Vault Warden gets stuck behind the raised chest platform** while Rook
   stands at the back wall. Give it a way round, or over.
   *Check:* with Rook still at any of 12 spots along that wall, the Warden
   reaches or attacks him inside 10 seconds, every time.
4. **The camera goes inside solid things** at the well fence, the Movers sign,
   the arch rail and the corners of the Vault's combat hall.
   *Check:* a slow full orbit at each of the four never shows the inside of
   anything.
5. **The pike hits the wrong thing.** Practice sleds steal its target in Mind
   Your Aim. A target the player has chosen stays chosen until it dies, leaves
   range or the player changes it.
   *Check:* 20 pike attacks on a chosen target with sleds nearer: all 20 go to
   the chosen one.
6. **The fight goes on behind full-screen panels.** A rare killed a player who
   was reading the map. Hold the fight while the map, pack or log is open.
   *Check:* open each panel beside an awake machine for 30 seconds: no health
   lost.
7. **Things float and sink.** Sandbags hang above their own shadow in the
   first field, and the hoverboard sinks into barrels.
   *Check:* every sandbag in Crate Fields touches the ground or another bag,
   and ten straight and ten glancing board hits leave the deck clear.
8. **Courses pay and time the wrong thing.** The riding clock runs on after
   you leave, the Grand Tour pays for touching a yard's edge, and waiting out
   the trick timer at zero points still earns the board.
   *Check:* leaving the riding course stops its clock within 5 seconds, a Tour
   stop pays only from its start deck, and zero points earns nothing.
9. **The death card prints a raw number,** such as "−2.9983199999989267 HP",
   when Rook had partly healed.
   *Check:* 20 deaths after part healing show whole numbers only.
10. **The phone layout loses text and a button.** Job steps end in "…", hints
    sit under other text, toasts clip at the left, the kit button touches the
    bottom edge, and there is no Jump button with a bow drawn.
    *Check:* in portrait and landscape every job step, hint, toast and button
    shows whole inside the safe area with nothing over it, and Jump is there
    with every weapon.

**Human checks, last.** Only a person can do these; they aren't build work.

- Listen to town, a fight and the ending: speech and hits clear over the
  music. Nobody has heard the game yet.
- Play it on a real iPhone, upright and sideways: thumb reach, and frame rate
  in rainy Brasswick, a camp fight and the Titan hall.

## Five borrows

### 1. One whole shift, at normal pay

*Lifts:* P5 4 → 7 and W10 5 → 6 (both with fixes 1 and 2), P7 7 → 8,
M12 7 → 8. It also helps M2, M6 and W5, with no change claimed.

**Build.** At normal XP the story has been finished only on an earlier build,
by a bot that reads the game's own data. Clear its road, take out the grind,
make every loss cost one step, then prove it with one long walk.

- **A clean road.** Close the gaps between walls and fences where Rook
  wedges, the trophy wall's turn and the Climb Yard's rim first. No guide
  line, on the ground or the map, runs into masonry. A signal mast sets you
  down facing the road, not the post.
- **The story keeps pace.** Raise what main jobs pay, or lower what levels
  need: at main jobs 4 and 5, and at levels 12 to 19. The longest wait today
  is after the Vault. Outpost jobs may fill a gap; bare camps may not.
- **A loss costs one step.** Falling from a high bench puts you back on the
  last bench you reached. Losing to the Titan in the story starts the next
  try at the phase you had reached, with Rook at full health and the Titan at
  that phase's starting health. The harder after-hours Titan still runs whole.
- **A reload costs no more than a loss.** Closing the game in the middle of a
  fight brings Rook back to that same fight, ready to start it, with XP, pack
  and cleared rooms kept. With the Titan it is the phase he had reached.
- **The proof.** A walker starts from an empty save and plays all thirteen
  jobs to the completion card with only what a player has: the stick, the
  buttons, the guide marks and the signal masts. No extra XP, skips,
  invulnerability, or edited or restored save. Four times in each walk it
  closes the game in mid-fight and opens it again: in a camp, at a band gate,
  with the Warden and with the Titan.

*Done:* two such walks in a row reach the completion card. In both there are
no falls out of the world, no place holds the walker for more than 10 seconds,
and no gap between main jobs needs more than 10 minutes of camps. All eight
reloads come back to the fight they left, with no job, XP or item lost. Each
walk logs level and time at every job. Separately, a run from all six outpost
masts to their band gates never reverses or pushes into stone, and a loss in
the Titan's second phase and one in its third each restart in that phase.

**Source.** Pine Hollow R3, P7 (8) and P5 (7): a fresh walker went from level
1 to the ending "with no forged save, no skips and no teleports"
(`cleanroom-pine-hollow-r3/REVIEW.md`, P7). Driftwood R3, M2 (7): "the main
path keeps pace", "with no grind". Brasscap R3, W10 (6): "a missed jump on the
train is put right", the shape for a loss that costs one step. Nine Dragon R3,
P5 (8), the best of any zone: reloads in a roof fight, in a boss fight and
after a death there "each came back to the same fight or prompt with XP kept"
(`cleanroom-nine-dragon-r3/REVIEW.md`, P5); here only reloads between rooms
and during jobs were seen. The snag test is the catalogue's outside bar for
W10. The Titan retry comes from this room's own review (gap 4); no source
review describes a phase restart.

### 2. Every yard holds up when you turn round

*Lifts:* P3 5 → 6, P2 6 → 7 (with fixes 7 and 10). It also helps G2 and P1,
with no change claimed.

**Build.** Brasswick's square looks finished on every side. Bring the field up
to it, starting where a player walks.

- **The red rocks of Plumb Heights** are bare facets with striped sides that
  clash with the painted cliffs beside them. Recut them as quarried stone:
  the cliffs' painted layers carried round every side, drill holes, chipped
  seams, split ledges, rubble and grass at the foot.
- **Cliffs at arm's length** smear round the Climb Yard, the gates and the
  western edge. Give them a second, finer layer of cracks and grain that shows
  inside about 4 metres.
- **Backs and plain pieces:** finish the flat teal boards in Rivet Row, the
  backs of the seal rack and obstacle ramps, the big plain wedge at Balance
  and the bare wall backs, with the fixings, wear and stencilled yard numbers
  their fronts have.

*Done:* pick 28 spots a player can reach on foot, four in each of the six
bands and four in the west, at least one of each four beside a cliff or the
zone's edge. Shoot eight directions at each, at eye height, with the normal
camera: 224 pictures. None shows a striped or smeared surface, an unfinished
back, a floating prop, or one bare surface filling more than half the frame.

**Source.** Signal Dunes R2, P3 (7): "six-way orbits" hold at two sites, with
landforms on every side and props readable "from more than one side"
(`cleanroom-signal-dunes-r2/REVIEW.md`, P3). Driftwood R3, P3 (7): a full turn
in the port "has no bad side", and "backs and undersides ... are real"
(`cleanroom-driftwood-r3/REVIEW.md`, P3).

### 3. A camera that stays with the fight

*Lifts:* G4 6 → 7, P4 5 → 6 (with fixes 3, 4 and 7). It also helps M7 and W5,
with no change claimed.

**Build.** In corners the camera drops to a view of Rook's shoulders or sits
against his back, and legs and columns hide the blow that is coming. Make
tight places its best case.

- When there is no room behind Rook, the camera pulls in and slides to the
  open side before a wall, leg or column hides a windup. It never tips into a
  top-down view.
- In a fight it keeps Rook and the striking machine in the picture together.
  A machine about to strike from outside it always has its warning arrow.
- Whatever still stands between the camera and the fight turns see-through:
  posts, fences, crates, the Titan's legs and the jack column.
- When the target falls or the goal changes, it lets go and the player turns
  freely.
- Every talk opens with the speaker's whole face in frame. Odell's first talk
  crops his today.

*Done:* fight for 60 seconds at each of 12 tight places, upright and sideways,
among them the six band gates, a combat-hall corner, the Warden's back wall
and the Titan's jack column. Sample ten pictures a second. None is inside
anything, none looks down more steeply than 50 degrees, and every strike that
lands on Rook came from a machine in view or under an arrow.

**Source.** The outside bar for P4, since no zone passes 6: Breath of the
Wild, where "the camera pulls in rather than clipping through"
(`CATALOGUE.md`, P4). Driftwood R3, G4 (7), the only zone at 7: cutscenes
"frame faces and hands well", though its camera also "fails in the big fights"
(`cleanroom-driftwood-r3/REVIEW.md`, G4).

### 4. Seven buttons and one line

*Lifts:* U3 6 → 7. It also helps P2, U9 and U11, with no change claimed.

**Build.** A fight shows nine round buttons, four with words on them, and
messages pile up over it.

- **Seven at most** in any fight: attack, roll, jump, three skills and the
  repair kit. Swapping weapons and re-centring the view move into the quick
  wheel, opened by holding a button that is already there. Overdrive, when
  full, takes a skill's place and adds no new one.
- **Icons, not words.** A button shows its name during its first fight, then
  only its icon.
- **One line for work.** The Grand Tour's six lines fold into its next stop
  and how many are done; all six stay in the log. An event or a boss takes
  that line while it lasts, then gives it back.
- **One message at a time.** Streaks, loot and notices wait their turn in one
  slot and never cover an enemy's name or health. The worst moment is when
  something starts: a speaker's line, a new job's title and the work line
  come one after another, never together.

*Done:* capture walking, a camp fight, a supply drop during the Grand Tour, a
gate elite and the Titan, upright and sideways, with a sword, a pike, a bow
and a rifle, and with a kit and Overdrive ready. Take one picture a second for
the first five seconds after each job, event and boss starts. No picture has
more than seven round buttons, one work line or one message, and no two pieces
overlap.

**Source.** The two zones at 7. Mossgate R3, U3: "an event can take over the
next-step slot"; its phone fights use "five to six icon-only thumb buttons"
(`cleanroom-mossgate-r3/REVIEW.md`, U3 and U4). Nine Dragon R3, U3 and U4:
"seven buttons in a fight, icons only, nothing moves", so seven is enough for
a full set of moves. Its one real fault is the trap to avoid: "notices stack
at the moment something starts", for about three seconds
(`cleanroom-nine-dragon-r3/REVIEW.md`, U3 and U4).

### 5. The town at work

*Lifts:* A7 6 → 7. It also helps M1 and M3, with no change claimed.

**Build.** People walk their rounds and stand at their posts, but few are seen
doing a job, and talk is a short loop of the same gestures.

- **Sixteen workers,** ten in Brasswick and one at each of the six outposts.
  Wren buckles a saddle, Voss tests a blade's balance, Tally stamps freight
  slips; others wheel a barrow of cogs, chalk numbers on crates, polish the
  clock's brass, pass boxes hand to hand or grease a crane. Each holds a real
  tool and changes something you can see. Speak to one and they answer from
  the job, tool still in hand, not from the standing pose everyone shares.
- **They notice.** At an alarm or a falling crate they freeze, look, then go
  back to work. After each main job two or three people wave or call to Rook.
- **Faces that match the words.** Odell, Ines, Brask and Tally each get four
  clear looks (pleased, worried, angry, tired), used on the line that needs
  them, with a gesture from their own trade.

*Done:* stand in the square for 30 seconds at noon: at least five people are
working in at least four trades. Every outpost shows one. Talk to all sixteen:
none puts the job down or drops into the shared pose. Set off an alarm:
all of them react and resume. In each main job's talk no gesture plays twice,
and with the text hidden a viewer names the right look on at least 12 of the
16 faces.

**Source.** Nine Dragon R3, A7 (7): people "cook, sweep, queue, sell, pray,
eat noodles and turn to watch a fight or take cover from it", and a man with a
pole on his shoulders "talks with it still there"
(`cleanroom-nine-dragon-r3/REVIEW.md`, A7). Brasscap R3, A7 (7): people "lean,
work, hammer, take off their hats and answer when their name is read"
(`cleanroom-brasscap-r3/REVIEW.md`, A7).

## Projected scores

| Row | Now | After | Why                                          |
|-----|----:|------:|----------------------------------------------|
| G4  |   6 |     7 | Fix 4, borrow 3: tight places framed         |
| W10 |   5 |     6 | Fixes 1 and 2, borrow 1: no gaps, no snags   |
| M12 |   7 |     8 | Borrow 1: no late grind, no full Titan reset |
| A7  |   6 |     7 | Borrow 5: work seen, faces that act          |
| U3  |   6 |     7 | Borrow 4: seven buttons, one line            |
| P2  |   6 |     7 | Borrow 2, fixes 7 and 10                     |
| P3  |   5 |     6 | Borrow 2: 28 full turns                      |
| P4  |   5 |     6 | Fixes 3, 4 and 7, borrow 3                   |
| P5  |   4 |     7 | Fixes 1 and 2, proved by borrow 1            |
| P7  |   7 |     8 | Borrow 1: the story at normal XP             |

| Category    |  Now | After |
|-------------|-----:|------:|
| G Graphics  | 7.50 |  7.67 |
| W World     | 7.50 |  7.58 |
| M MMO       | 7.50 |  7.58 |
| A Animated  | 7.25 |  7.38 |
| U UI        | 7.50 |  7.60 |
| P Polished  | 5.67 |  6.83 |
| **Overall** | 7.15 |  7.44 |

Both drafts projected 7.47 with P at 7.00. This is lower on purpose:

- **W10 stops at 6,** not 7. No zone has passed 6, and the reviewers walked
  little of the field unaided, so a fresh walk will find snags nobody listed.
- **P3 stops at 6,** not 7. Two points from one borrow is a lot, across seven
  districts; only two zones hold a 7.
- **P4 stops at 6,** as in the Opus draft. No zone has passed 6 there either,
  and the camera is the hard part.
- **M12 rises to 8,** which neither draft claimed. The review names three
  things that would lose players: the Titan's full reset, the late grind and
  desk returns. Borrow 1 removes two. One reviewer had scored it 8 without
  meeting the grind, and the review gives that as why the 8 didn't stand.

**P ends one point short of 7.** One more point on P3 or P4 closes it, so
borrows 2 and 3 are where extra care pays. P5 at 7 and P7 at 8 rest on
the two whole walks; without them they are 6 and 7, and P is 6.50. The one
zone at 8 on P5 got there on hours of clean play in three runs, so 7 stands
even with the reloads added.

## The Titan retry and the late XP curve

Both go into borrow 1. Neither belongs in Fix first or Not this round.

- **Not Fix first.** Both work as built; nothing is broken, and the review's
  own fix-first list has neither.
- **Late XP (gap 3): core of borrow 1.** It is what stands between the story
  and an honest proof. The review asks for the raise and the unboosted run
  together, and P7 can't pass 7 without that run. Codex would time the run
  before changing pay. The evidence is already enough to act: level 18 needs
  120,380 XP against main jobs that pay 11,000 to 16,000, and the review marks
  a wall at jobs 4 and 5. The room's own economy notes measure 35 to 41
  minutes from the Vault's payment to the next main job. The walk then tunes
  the numbers.
- **Titan retry (gap 4): one line of borrow 1.** Both drafts left it out.
  Its rows (W5, M6, M12) are all at 7 or more, yet Opus called it small and
  the first thing to add. Two things outweigh that. The Opus reviewer
  fought it by hand from a staged start, reached phase 2 and lost three
  times, so it stands between a real player and the ending that borrow 1
  exists to reach. And with the grind gone too, it moves M12. It is too
  small to be a borrow of its own.

## Not this round

- A second machine in the mites-only first band, and a quiet moment at the
  seal stand (W4, W9).
- A first fight that teaches the counter as well as the roll (M7).
- More hand-ins at the outposts and fewer trips back to town desks (W2, W3).
- Small skill goals and start pads for the western courses (W7, W9).
- Side dungeons that scale after the story (W2, M11).
- Hinted finds pinned on the map, and drops that are rarer and nearer
  (W8, W11).
- The price jump on the clock's last parts (M5).
- Bigger quest and hotbar text on desktop (U5), and different minimap marks
  for goals, drops and shops (U6).
- Stiff hands and glassy eyes in close-ups (A6).

## Where the drafts differed

**Fixes.** Every item in both lists is supported by the review; none was
dropped.

- **Camera in solid things:** Codex had it as a fix, Opus only inside a
  borrow. Kept as fix 4, because the review's fix-first list has it; borrow 3
  is what the camera does in a fight.
- **Hoverboard in barrels:** Codex only; Opus left it out. Kept, joined to the
  sandbags.
- **Zero-point board:** Codex only. **Grand Tour credit:** Opus only. Both
  kept, joined to the riding clock.
- **Bow Jump button:** a fix in Codex, part of a borrow in Opus. Kept as a
  fix: a missing button is a fault.
- **Attacked behind the map:** Opus holds the fight; Codex warns and returns
  to play. Kept Opus's: it covers every panel and has the plainer check.

**Borrows.** The drafts agreed on all five themes, so the choices are in size
and shape.

- **The road and the story:** Codex's borrow was the road alone, with a run
  from each mast; Opus's was the whole story. Joined, on Opus's frame. Two
  walks, not Opus's three: at normal XP each takes hours, and fix 1 tests the
  doorways directly.
- **Rock and backs:** Codex named three sites and 18 views; Opus the whole
  field and 224. Kept Opus's reach, since P3 is scored on the field, with
  Codex's stone detail.
- **Camera:** Opus's rules and 12 places, plus Codex's early slide and its
  release when the target falls.
- **Buttons:** Opus swapped weapons with a swipe on attack and re-centred with
  a double tap; Codex used the quick wheel. Kept the wheel: the game has one,
  and hidden gestures on the attack button invite mistakes.
- **The town:** Opus's sixteen workers and four faces, with Codex's three
  named people and the freeze at an alarm. Dropped Opus's second work spots,
  meals and dusk pack-up, which A7 doesn't need to reach 7.

**Scores and the two open gaps:** see the two sections above.

```json
{"room": "Cratefall", "slug": "cratefall", "author": "merged",
 "review_sha": "c4a1ff89e1abd96fb2e59e4c7a4dff92198f0817",
 "fix_first": [
  "Vault doorways drop you out of the world",
  "Falls take six seconds of black to catch",
  "Vault Warden stuck behind the chest platform",
  "Camera goes inside solid things",
  "Pike and practice sleds: a chosen target stays chosen",
  "The fight goes on behind full-screen panels",
  "Sandbags float and the hoverboard sinks into barrels",
  "Courses pay and time the wrong thing",
  "Death card prints a raw number",
  "Phone text cut or covered, and no Jump with a bow",
  "Human checks: listen to it, and play on a real iPhone"],
 "borrows": [
  {"title": "One whole shift, at normal pay",
   "criteria": ["P5", "W10", "P7", "M12"],
   "source": "Pine Hollow R3, Driftwood R3, Brasscap R3, Nine Dragon R3, outside"},
  {"title": "Every yard holds up when you turn round",
   "criteria": ["P3", "P2"],
   "source": "Signal Dunes R2, Driftwood R3"},
  {"title": "A camera that stays with the fight",
   "criteria": ["G4", "P4"],
   "source": "outside, Driftwood R3"},
  {"title": "Seven buttons and one line",
   "criteria": ["U3"],
   "source": "Mossgate R3, Nine Dragon R3"},
  {"title": "The town at work",
   "criteria": ["A7"],
   "source": "Nine Dragon R3, Brasscap R3"}],
 "projected": {"G": 7.67, "W": 7.58, "M": 7.58, "A": 7.38, "U": 7.6,
               "P": 6.83}}
```
