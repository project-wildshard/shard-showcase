# Round-4 brief: Cratefall

> Written by: Claude (Opus 5.6), brief writer `opus`, blind to the other draft.

- **Room:** Cratefall, clean room. **Slug:** `cratefall`.
- **Date:** 2026-12-27.
- **Review:** `cleanroom-cratefall-r4/REVIEW.md`, merged, SHA
  `c4a1ff89e1abd96fb2e59e4c7a4dff92198f0817`.
- **Overall:** 7.15.

| Category   | Score | Rows under 7                       |
|------------|------:|------------------------------------|
| G Graphics |  7.50 | G4 6                               |
| W World    |  7.50 | W10 5                              |
| M MMO      |  7.50 | none                               |
| A Animated |  7.25 | A7 6                               |
| U UI       |  7.50 | U3 6                               |
| P Polished |  5.67 | P5 4, P3 5, P4 5, P2 6             |

P is the only category under 7. Eight rows are under 7, and the fixes and
borrows below are aimed at those eight. U4 and P6 are `?` until somebody
plays on a real phone.

## Fix first

Worst first. Each is one fault, where a player meets it, and its check.

1. **The Vault doorways drop you out of the world.** On the main story path,
   the doorways into the combat hall and into the climb room have no floor
   beside the door posts, and the climb room restarts you on that line. Lay
   floor to the full width of both walls and move the restart spot well inside
   the climb room.
   *Check:* 200 walks through each doorway, at every angle and along both
   posts, at 30 and 60 fps, and 16 pushes in all directions from the restart
   spot: no falls. Test every other dungeon doorway the same way.
2. **A fall takes six seconds of black to catch.** Inside any dungeon, catch
   Rook a few metres under the floor and put him back on solid ground.
   *Check:* a forced fall in every dungeon room ends on safe floor within 2
   seconds, away from the edge it came from, with health and progress kept.
3. **The Vault Warden gets stuck behind the raised chest platform** when Rook
   stands at the back wall. Give it a way round, or over.
   *Check:* with Rook still at any of 12 spots along the back wall, the Warden
   comes within reach or attacks inside 10 seconds, every time.
4. **The pike hits the wrong thing.** The practice sleds steal its target in
   the Mind Your Aim job, and automatic targeting picks badly in packs. A
   target the player has chosen stays chosen until it dies, leaves range or
   the player changes it.
   *Check:* 20 pike attacks on a chosen target with sleds or other machines
   nearby: 20 go to the chosen one.
5. **The world goes on behind full-screen panels.** A rare killed a player who
   was reading the map. Hold the fight while the map, pack or log is open.
   *Check:* open each panel beside an awake machine for 30 seconds: no health
   lost.
6. **The death card prints a raw number,** such as "−2.9983199999989267 HP",
   when Rook had partly healed. Round it.
   *Check:* 20 deaths after part healing show whole numbers only.
7. **Course clocks and credit don't follow the player.** The riding clock runs
   on after you leave, and the Grand Tour pays for touching a yard's edge.
   *Check:* leaving the riding course ends its clock within 5 seconds, and
   each Tour stop pays only once you stand on its start deck.
8. **Sandbags float above their own shadow** in the first field.
   *Check:* every sandbag in Crate Fields touches the ground or another bag.
9. **Text is cut or covered on the phone:** job steps end in "…", hints sit
   under other text, and toasts clip at the left edge.
   *Check:* every job step, hint and toast, in portrait and landscape, shows
   whole, inside the safe area, with nothing over it.

**Human checks, last.** Only a person can do these; they aren't build work.

- Listen to the game: music, voices and hits. Nobody has heard it yet.
- Play it on a real iPhone, upright and sideways: thumb reach, and frame rate
  in the town, a camp fight and the Titan hall.

## Five borrows

### 1. Every yard holds up when you turn round

*Lifts:* P3 5 → 7, P2 6 → 7. It also helps G2 and P1, with no change claimed.

**Build.** Brasswick's square looks finished on every side. Bring the field up
to it, starting where a player walks.

- **The red rocks of Plumb Heights** are bare facets with striped sides, and
  they clash with the painted cliffs beside them. Recut them as quarried
  stone: drill marks, ledges, broken corners, rubble and grass at the foot,
  in the same painted surface as the cliffs.
- **Cliffs at arm's length** smear into a blur round the Climb Yard, the
  gates and the western edge. Give them a second, finer layer of cracks and
  grain that shows inside about 4 metres.
- **Backs and plain pieces:** finish the flat teal boards in Rivet Row, the
  backs of the seal rack and the obstacle ramps, the big plain wedge at
  Balance and the bare wall backs. Each gets the fixings, wear and stencilled
  yard numbers its front has.
- **Something to see each way:** at every stop below, each direction has a
  built thing, a worked rock face or a far landmark in it.

*Done:* pick 28 spots a player can reach on foot, four in each of the six
bands and four in the west, at least one of each four beside a cliff or the
zone's edge. Shoot eight directions at each, at eye height, with the normal
camera: 224 pictures. None shows a striped or smeared surface, an unfinished
back, a floating prop, or one bare surface filling more than half the frame.

**Source.** Signal Dunes R2, P3 and P2 (7 and 7): six-way orbits hold at two
sites, and props read from more than one side
(`cleanroom-signal-dunes-r2/REVIEW.md`, P3). Driftwood R3, P3 (7): a full
turn in the port has no bad side, and "backs and undersides seen from the
zipline and the water are real" (`cleanroom-driftwood-r3/REVIEW.md`, P3).

### 2. One whole shift, walked at normal pay

*Lifts:* W10 5 → 7 and P5 4 → 7, both with fixes 1 and 2, and P7 7 → 8. It
also helps M2, M6 and M12, with no change claimed.

**Build.** Nobody has shown the story finished at normal XP. Make it possible
without a grind, clear the road it uses, then prove it with one long walk.

- **A clean road.** Close the gaps between walls and fences where Rook
  wedges. No guide line, on the ground or on the map, runs into masonry. A
  signal mast sets you down facing the road, not the post.
- **A slip costs one step.** Falling from a high bench puts you back on the
  last bench you reached, not at the foot of the climb.
- **The story keeps pace.** Raise what main jobs pay, most of all jobs 4 and
  5 and everything after level 12, so the story and the work beside its road
  carry you to the next job's level.
- **The proof.** A walker starts from an empty save and plays all thirteen
  jobs to the completion card using only what a player has: the stick, the
  buttons, the guide marks and the signal masts. No extra XP, no skips, no
  invulnerability, no edited or restored save.

*Done:* three such walks in a row reach the completion card. In all three
there are no falls out of the world, no place that holds the walker for more
than 10 seconds, and no more than 10 minutes of extra fighting between any
two main jobs. Keep a log of level and time at each job.

**Source.** Pine Hollow R3, P7 (8) and P5 (7): a fresh walker went from level
1 to the ending "with no forged save, no skips and no teleports"
(`cleanroom-pine-hollow-r3/REVIEW.md`, P7). Driftwood R3, M2: the main path
keeps pace "with no grind". Brasscap R3, W10: a missed jump on the train is
put right. No zone passes 6 on W10, so its target is the catalogue's outside
bar: no snag on a waymarked route.

### 3. A camera that stays with the fight

*Lifts:* G4 6 → 7, P4 5 → 6. It also helps M7 and W5, with no change claimed.

**Build.** In corners the camera drops to a view of Rook's shoulders, sits
against his back or goes inside a wall. Make tight places its best case.

- When there is no room behind Rook, the camera comes closer and slides to
  the open side. It never enters a wall, rock, sign or rail, and it never
  tips into a top-down view.
- In a fight it keeps Rook and his target in the picture together. A machine
  about to strike from outside it always has its warning arrow.
- Whatever stands between the camera and the fight turns see-through: posts,
  fences, crates, the Titan's legs and the jack column while its hand winds
  up. Rook fades too if the camera has to come very close.
- The first line of every talk opens with the speaker's whole face in frame.
  Odell's first talk crops his today.

*Done:* fight for 60 seconds at each of 12 tight places, upright and
sideways: the six band gates, the well fence, the Movers sign, the arch rail,
a corner of the Vault's combat hall, the Warden's back wall and the Titan's
jack column. Sample ten pictures a second. None is inside anything, none
looks down more steeply than 50 degrees, and every strike that lands on Rook
came from a machine in view or under an arrow.

**Source.** The outside bar for P4, since no zone passes 6: Breath of the
Wild, where "the camera pulls in rather than clipping through"
(`CATALOGUE.md`, P4). Driftwood R3, G4 (7), the only zone at 7, frames its
roads with landmarks and faces well in talks, but its own camera fails in big
fights, so its share here is the talks (`cleanroom-driftwood-r3/REVIEW.md`,
G4).

### 4. Seven buttons and one line

*Lifts:* U3 6 → 7. It also helps P2, U11 and M9, with no change claimed.

**Build.** A fight shows nine round buttons, four with words on them, and
messages pile up over it.

- **Seven at most** in any fight: attack, roll, jump, three skills and the
  kit. Swapping weapons becomes a swipe across the attack button, since holding
  it already sweeps. Re-centring the view becomes a double tap on the open
  right side of the screen. Overdrive, when full, takes a skill's seat and no
  new one.
- **Every weapon keeps Jump,** the bow included; its phone layout drops it
  today.
- **Icons, not words.** A button shows its name during its first fight, then
  only its icon.
- **One line for work.** The Grand Tour's six lines fold into one: the next
  stop and how many are done. An event or a boss takes that same line while
  it lasts, then gives it back.
- **One message at a time.** Streaks, loot and notices wait their turn in one
  slot, 2.5 seconds each, and never cover an enemy's name or health.

*Done:* capture walking, a camp fight, a supply drop during a job, a gate
elite and the Titan, upright and sideways, with a sword, a pike, a bow and a
rifle. No picture has more than seven thumb buttons, more than one work line
or more than one message, no two pieces overlap, and Jump is always there.

**Source.** Mossgate R3, U3 (7), the only zone at 7: at rest only the book,
tracker, minimap and thumbs, and "an event can take over the next-step slot";
its phone fights use five to six icon-only buttons
(`cleanroom-mossgate-r3/REVIEW.md`, U3 and U4).

### 5. The town at work

*Lifts:* A7 6 → 7. It also helps M1 and M3, with no change claimed.

**Build.** People walk their rounds and stand at their posts, but few are
seen doing a job, and talk is a short loop of the same gestures.

- **Sixteen workers in eight trades,** ten in Brasswick and one at each of the
  six outposts. For example: wheel a barrow of cogs, chalk numbers on crates,
  mend a harness, sweep a step, polish the clock's brass, pass boxes hand to
  hand, ladle soup, grease a crane. Each holds a real tool and changes
  something you can see: the pile shrinks, the step comes clean.
- **Two places each.** A worker carries on between two spots, stops for a
  meal and packs up at dusk, so noon and night look different.
- **They notice.** Heads turn to a falling crate, somebody jumps clear of the
  horse, and after each main job two or three people wave or call to Rook.
- **Faces that match the words.** Odell, Ines, Brask and Tally each get four
  clear looks (pleased, worried, angry, tired), used on the line that needs
  them, with a gesture from their own trade.

*Done:* stand in the square for 30 seconds at noon: at least five people are
working in at least four trades. Every outpost shows one. In each main job's
talk no gesture plays twice, and with the text hidden a viewer names the
right look on at least 12 of the 16 faces.

**Source.** Nine Dragon R2, A7 (7): people "mend, carry, sort, serve, eat and
lean on rails" (`cleanroom-nine-dragon-r2/REVIEW.md`, A7). Brasscap R3, A7
(7): people lean, work and hammer, take off their hats and answer when their
name is read (`cleanroom-brasscap-r3/REVIEW.md`, A7).

## Projected scores

| Row | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G4  |   6 |     7 | Borrow 3: tight places framed               |
| W10 |   5 |     7 | Fixes 1 and 2, borrow 2: no gaps or snags   |
| A7  |   6 |     7 | Borrow 5: work seen, faces that act         |
| U3  |   6 |     7 | Borrow 4: seven buttons, one line           |
| P2  |   6 |     7 | Borrow 1, fixes 8 and 9                     |
| P3  |   5 |     7 | Borrow 1: 28 full turns                     |
| P4  |   5 |     6 | Borrow 3, fixes 3 and 8                     |
| P5  |   4 |     7 | Fixes 1 and 2, proved by borrow 2           |
| P7  |   7 |     8 | Borrow 2: the story at normal XP            |

| Category    |  Now | After |
|-------------|-----:|------:|
| G Graphics  | 7.50 |  7.67 |
| W World     | 7.50 |  7.67 |
| M MMO       | 7.50 |  7.50 |
| A Animated  | 7.25 |  7.38 |
| U UI        | 7.50 |  7.60 |
| P Polished  | 5.67 |  7.00 |
| **Overall** | 7.15 |  7.47 |

P reaches 7.00 with nothing to spare: if any one of its rows lands a point
lower, it ends at 6.83. The riskiest of them is P3, which asks two points from
one borrow. Outside P, the riskiest is W10, where no zone has yet passed 6. P4
stays at 6 because no zone has passed that either. M doesn't move on paper:
borrows 2 and 3 help its rows, but all of them are at 7 or 8 already.

## Not this round

- The Titan's full reset after a loss. Keeping the phase you reached is small
  and would help W5, M6 and M12: the first thing to add if there is time.
- A second machine in the mites-only first band, and a quiet moment at the
  seal stand (W4, W9).
- A first fight that teaches the counter as well as the roll (M7).
- More hand-ins at the outposts and fewer trips back to town desks (W2, W3).
- Small skill goals and clear start pads for the western courses (W7, W9).
- Side dungeons that scale after the story (W2, M11).
- Hinted finds pinned on the map, and drops that are rarer and nearer
  (W8, W11).
- The price jump on the clock's last parts (M5).
- Bigger quest and hotbar text on desktop (U5).
- Different minimap marks for goals, drops and shops (U6).
- Stiff hands and glassy eyes in close-ups (A6).
- The hoverboard clipping into barrels (P4, M8).

```json
{"room": "Cratefall", "slug": "cratefall", "author": "opus",
 "review_sha": "c4a1ff89e1abd96fb2e59e4c7a4dff92198f0817",
 "fix_first": [
  "Vault doorways drop you out of the world",
  "Falls take six seconds of black to catch",
  "Vault Warden stuck behind the chest platform",
  "Pike and practice sleds: a chosen target stays chosen",
  "The world goes on behind full-screen panels",
  "Death card prints a raw number",
  "Course clocks and Tour credit don't follow the player",
  "Sandbags float in the first field",
  "Text cut or covered on the phone",
  "Human checks: listen to it, and play on a real iPhone"],
 "borrows": [
  {"title": "Every yard holds up when you turn round",
   "criteria": ["P3", "P2"],
   "source": "Signal Dunes R2, Driftwood R3"},
  {"title": "One whole shift, walked at normal pay",
   "criteria": ["W10", "P5", "P7"],
   "source": "Pine Hollow R3, Driftwood R3, Brasscap R3, outside"},
  {"title": "A camera that stays with the fight",
   "criteria": ["G4", "P4"],
   "source": "outside, Driftwood R3"},
  {"title": "Seven buttons and one line",
   "criteria": ["U3"],
   "source": "Mossgate R3"},
  {"title": "The town at work",
   "criteria": ["A7"],
   "source": "Nine Dragon R2, Brasscap R3"}],
 "projected": {"G": 7.67, "W": 7.67, "M": 7.5, "A": 7.38, "U": 7.6,
               "P": 7.0}}
```
