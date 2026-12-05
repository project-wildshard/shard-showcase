# Round-2 brief: Mossgate

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Mossgate (Mossgate Hollow, "A Lamplighter's Morning"),
  slug `mossgate`, round 2, after the V2 build
- **Repo:** `~/projects/game-demos/mossgate-clean-room`
- **Review:** `ZR/cleanroom-mossgate-r2/REVIEW.md`, SHA
  `f985a3c184e6699efa2c40c6e977d073d5cd7f16`
- **Author:** merged (from `opus.md` and `codex.md`)
- **Date:** 2026-12-05

| Category                       | Score | `?` |
|--------------------------------|------:|----:|
| G Graphics                     |  7.17 |   0 |
| W Good zone, content, world    |  7.33 |   0 |
| M Good and fun MMO             |  7.25 |   0 |
| A Well animated, well detailed |  6.88 |   0 |
| U UI and HUD                   |  7.10 |   1 |
| P Polished, no slop            |  6.67 |   1 |
| **Overall**                    |  7.07 |   2 |

**Weakest categories:** P (6.67) and A (6.88), the two under 7. Rows
under 7: W10 5, A7 5, G4 6, M7 6, A6 6, U3 6, U5 6, U11 6, P3 6, P4 6,
P5 6. No row scored 0 to 2.

The review's reading: the zone is near the bar, and what stops it is
fairness and flow, not looks. So the fix-first list carries the flow
(the hole, the stalls, the boss, the prompt clashes), and the borrows
go to fair fights, clean traversal, the fight's camera and screen, the
Hollow's folk, and the finish of the places a player stands longest.

## Fix first

Everything here is broken or unfair today. Confirm each is still
broken before fixing it; each is written to be read inside the room.

1. **The hole by the well-house.** A level-1 hero walking the south
   side of the well-house near its east end (about x 27 to 29, z -9 to
   -11) steps off the yard into the Long Stair's open cut, drops about
   5 m past the barred door into the level 18 to 20 stair, and meets
   Hushlings 18 to 20 m away, in the first two or three minutes.
   Inside, the arrow points through the wall. Fix: close the cut so
   the stair is entered only by its door (a roof, a kerb, a wall or a
   grating dressed like the well-house); keep the bar shut from both
   sides until the stair is due; inside, the arrow leads up the stair
   to the door. **Check:** on a fresh save, a walker holding forward
   along every face of the well-house, and circling it at 0.5, 1 and
   2 m out, never enters the stair; walking, jumping and rolling at the
   cut from the south and east all stay in the Hollow; a hero set
   inside before the stair is due follows the arrow out with no step
   into a wall; once it is due, walk in and out by the door.
2. **A side quest steals the tracker.** Accepting a side quest moves
   the tracker to it, and the next main giver (Fennick) loses his
   arrow and mark. Fix: the main chapter keeps the tracker unless the
   player picks another in the log, and the next main giver always
   shows on the minimap and in the world. **Check:** accept every
   Hollow side quest during chapters 1 to 4; each time the chip, the
   arrow and the minimap still point at the main step, and still do
   after a reload; track a side quest by hand, hand it in, and the
   chapter's marker comes back.
3. **The wick waits on luck.** After the Snuffer kill count is met,
   the step still waits on a wick that drops about one time in six.
   Fix: the wick is sure to drop by the count's last kill and is kept
   through a death and a reload. **Check:** ten fresh runs of the
   step, including one where every earlier drop misses; every one
   ends on the count's last kill.
4. **Old Hush can't be beaten by hand.** He has 28,194 health; an
   on-level exchange did 208 damage for 124 health lost, and no
   unaided level-20 try won. The rule of the fight (his cloak takes
   all but 30% of each blow until the Cold Hearth is lit, then he
   takes double) is taught by one toast. Fix: a fight of 3 to 5
   minutes for a level-20 hero with the main line's gear and food who
   lights the hearth and answers his tells; the rule told by the
   world, before the ring (a short repeatable line from someone at the
   rest brazier) and in the fight (blows on the cloaked Hush glance
   off in a grey puff with no number, while the cold hearth glows and
   pulses until lit, and the cloak visibly gives when the flame
   catches). The hero and the lens stay outside his body and skirt,
   and his material holds every frame. If the hearth was lit in the
   fight, the closing "light the Cold Hearth" step credits that act
   once or plays its payoff, never completes with nothing new.
   **Check:** three fresh tries at level 20 by hand from earned saves:
   at least two wins, each in 3 to 5 minutes; a try that never lights
   the hearth takes over three times as long; frames before the first
   toast show the glance-off and the pulsing hearth; circling him at
   melee reach, no frame has the hero or the lens inside him.
5. **The Millrace retry beats the Ford brazier.** At the Ford the
   race's retry prompt takes the act key where the brazier stands, and
   a press restarts the race. Fix: a hero facing the brazier within
   its reach lights it; the retry shows only at the race's own start
   and runs only on a deliberate press there. **Check:** race
   finished, hero at the Ford brazier from the pool and from the path:
   one press lights it, ten times out of ten.
6. **Burrbeard's defeat talk runs while his adds still fight.** The
   talk takes control while his mosslings move and hit. Fix: his adds
   flee or fall with him, and any pending hit is cancelled, before the
   talk takes control. **Check:** beat him with three adds alive, one
   mid-windup: no damage taken and no add moving during the talk; the
   hero acts normally when it ends.
7. **Mother Brindle's title.** Her boss bar reads "the Bramble Bitch"
   in a soft, storybook game. Give her a title with the Hollow's own
   gentle humour. **Check:** the banner, the boss bar and any bounty or
   trophy that repeats her title show the new one; a sweep of every
   name, title, bark and line the game shows finds no swear word.
8. **Courses and the lift.** The Archery Green hands over whatever
   ranged weapon is carried (a kettle lobber); the Boar Run gives no
   way back to a missed gate; the root-lift prompt shows only within
   about a metre of the platform's centre. Fix: the green lends its
   own bow for its course and gives the carried weapon back on finish
   or quit; a missed gate gets a bearing until it is passed; the lift
   prompt shows and works anywhere on the platform, edges included.
   **Check:** start the green with a kettle carried: a bow is lent, a
   shot scores, the kettle is back after; skip a Boar Run gate and
   follow the bearing back to it; board the lift at each edge and ride.
9. **Keys go to the wrong panel.** Enter or a number key goes to a
   closed talk menu before chat. Fix: a closed talk takes no keys; the
   panel on screen takes them. **Check:** close a talk, open chat, send
   a numbered reply; reopen the talk and its own choices take the
   same keys.
10. **Bodies and the aim swap.** The hero walks through Wren; with a
    free cursor the first right click only captures the mouse, so aim
    needs a second; the swap to first person shows body and viewmodel
    together for a frame. Fix: folk are solid and the hero steps round
    them; one right click draws and one stows from either cursor
    state; the swap is clean. **Check:** walk into every Hollow figure:
    no frame inside one; on desktop, from a free and from a captured
    cursor, each right click changes aim once, with no frame showing
    both bodies.
11. **Teasel and the epilogue.** Granny Teasel's reward close-up shows
    her boots floating against her skirt, and the epilogue cuts to the
    same figure for her lines and Fennick's. Fix: her feet on the
    ground or a footrest; each line cuts to its own speaker from its
    first frame. **Check:** both scenes in portrait and landscape.
12. **Small breaks,** one check each:
    - The chip reads "Hush Old Hush": every chip reads as a sentence.
    - The chip alternates two counters: both show at once.
    - A phone's title says "Click or press a key to begin" over two
      lines, and a mouse page shows "Drag on the right...": every start
      line and hint uses the device's own words, on one line at 402 px.
    - The first arrow from the start points across the pond: it leads
      by the walked way.

## Five borrows

### 1. Two at a time

**Lifts:** M7 6 → 7, M6 7 → 8 (with fix 3), M12 7 → 8 (with fixes 1
and 4); W4 holds 8.

**Build:** Fights stay busy but fair.

- An attack turn: at most two foes wind up or strike at the hero at
  once; in the first country (levels 1 to 3), one. A turn runs from
  the windup to the last frame that can hurt. The rest hold at 4 to
  8 m, circle, skitter or growl, and step in when a turn frees. A boss
  takes one turn and his summons share one more. Snuffers going for a
  lit brazier are not attacking the hero and don't count.
- Packs keep their size: mosslings still ambush in threes and fours.
  The cap is on turns, not numbers; a hero who stands still and only
  swings still loses.
- A committed strike shows where it will land on the ground. Any
  attack begun outside the view puts a mark on that edge of the screen
  at least 0.6 s before it lands, and the mark follows if the player
  turns during the windup; a thrown stone or a toad's leap as much as
  a swing. Both read with the sound off.
- Foes give up the chase 40 m from their camp and walk home, so a low
  country's pack never trails the hero into the next.
- Mother Brindle gets one clear lunge and a full beat open after a
  clean dodge, so her body tells the player when to go in. She and
  Burrbeard are each won on the first or second try by a hero at their
  level who answers the tells.
- **Check:** a logging bot fights the first meadow camp, one camp in
  each later band, Burrbeard with adds, Mother Brindle, a bogtoad pack,
  a glowmoth pull, a crowd of Road Bogles and Old Hush with Snuffers:
  no frame has three foes in a windup or a strike (in the first
  country, no frame has two); 20 of 20 attacks begun out of view show
  an edge mark at least 0.6 s before contact, including when the hero
  turns away mid-windup; no chasing foe is ever more than 40 m from
  its camp; a level-7 hero by hand beats Mother Brindle within two
  tries in three fresh runs; a hero who stands still and only swings
  dies to a pack of four in the bog.

**Source:** Cratefall R3, the one room at 7 on M7. It lets one band-1
camp foe and at most two outdoor foes attack at once (bosses aside),
and its merge measured never more than one attacker at level 1; a red
edge arc warns of off-screen hits, rings telegraph, and its elite tell
sheets show warning, answer and recovery. Its weakness is the lesson
kept above: with the cap and no bite, a careless attack-only bot took
22 kills from level 1 to 3 for 9 HP in all. Note:
`ZR/cleanroom-cratefall-r3/REVIEW.md`, M7. Media:
`showcase-zone-clean-room/docs/media/combat/telegraph-p.jpg`,
`showcase-zone-clean-room/docs/media/combat/elites/README.md`.

### 2. Edges that hold, grades that read

**Lifts:** W10 5 → 7 (with fix 1), P4 6 → 7 (with borrow 3 and fix
10); A2 and M8 hold 7 and 8.

**Build:** Every road and quest leg can be walked in one go.

- Lips: wherever a road, a quest leg or a course runs within 3 m of a
  drop of more than 2.5 m, the edge has a lip in the country's own
  dress: a dry-stone wall or a hurdle fence above ground, a hedge on
  the downs, a root rail under the hills. Glide launches and swim drops
  stay open and are marked as such (a thistle head, a jump stone).
- Grades: a slope the hero can't walk up that faces a road or the
  arrow either reads as a wall from 15 m (bare rock, bramble) or has a
  marked way up within 10 m (cut steps, a log ladder, a stile) that the
  arrow takes. Each misleading turn gets one cue before the grade
  stops the player: a willow rail toward the Ford's uphill path, pale
  tied cloth leading to the first Canopy Walk ladder, warm kiln light
  at the lane into Maeve's yard, a cut-stone gap through the walls on
  the downs. First: the Ford climb, the Canopy Walk's foot, Maeve's
  kiln yard, the weir bank, the downs' walls and the way to the Great
  Barrow.
- Against a wall or a bank, forward input slides the hero along it; no
  dead stop on any mapped route, on foot or on the boar. Any low
  pocket beside a route has a walkable way out.
- Bands rise with distance: no foe more than two levels above a
  country's band within 40 m of a quest goal or a course start in that
  country (the toad patrol beside the Stepping Stones first).
- **Check:** a walker follows every road and every quest leg's arrow,
  out and back, on foot and on the boar: no stall over 1 s with
  forward held, no fall over 2.5 m, and a next cue in view before each
  turn. A fresh chapter route above and below ground finds no arrow
  pointing at the wrong layer. A hand walk on a portrait phone passes
  each of the six named places in one go. A sweep for over-level foes
  near goals and course starts finds none.

**Source:** The outside bar, since no room passes 6 on W10: a railed
or blocked lethal edge wherever a path runs beside it, no snag on a
waymarked route, and the band rising with distance from the hub, never
a 7 to 9 pack beside a 1 to 3 quest. Closest, Brasscap R2 (6): roads,
telegraph lines and pennants lead, the waypoint always points true,
and its long bridge was crossed end to end without a fall; its
weakness, straight lines snagging on porches, fences and sudden banks,
is Mossgate's trap too. Note: `ZR/CATALOGUE.md`, W10 and P4;
`ZR/cleanroom-brasscap-r2/REVIEW.md`, W10.

### 3. The lens and the screen keep the fight

**Lifts:** G4 6 → 7, U3 6 → 7, P4 6 → 7 (with borrow 2), W5 7 → 8
(with fix 4); M7 is helped (foes out from under the thumbs).

**Build:** In a fight and at its payoff, the player sees both sides
and little else.

- In a fight the lens keeps the hero and the foe he is on both in
  view, with the foe in the upper middle of a portrait phone (between
  a quarter and two thirds of the height), clear of the thumb buttons.
- The lens never enters a body or a bank. Against a foe taller than
  the hero (Burrbeard, Mother Brindle, Old Hush) it pulls back and up
  until the foe's head and the hero's feet are both in shot; where a
  wall forbids that, it comes in toward the hero, never into the foe.
  At the weir and the Canopy Walk's foot it recovers a view of the
  route within a second.
- Crowns and leaves between the lens and the hero thin out while a
  fight lasts, so no fight frame is more than a fifth leaves (Mother
  Brindle's thicket first; her warning on the ground stays visible).
  In the Cold Hearth, Old Hush, the hero and the hearth bowl share the
  frame when the fight asks the player to read all three.
- Payoff shots: the fall of each elite and of Old Hush holds 2 to 3 s
  on the fallen foe with the hero in shot, from standing eye height,
  and ends with the way ahead in frame; never a rock or grass.
- The screen folds in a fight: one strip for the boss (name, title and
  bar on one line at the top), one line for barks, one toast slot that
  holds a notice for 2.5 s, loot lines held until the fight ends, and
  repeated full-pack sales joined into one line with the acorn total.
  Fingerposts and prompt plates sit off the middle of the screen.
- **Check:** on a portrait phone and in landscape, a frame every 0.5 s
  through Burrbeard, Mother Brindle, a middle wave of the Thornring and
  Old Hush: hero and target both in view in at least 95% of frames,
  the target in the upper-middle band in at least 90%, the lens inside
  a body or a wall in none, leaves over a fifth of the frame in none;
  each fall's shot has the foe in the middle third. In a Thornring
  pull with a full bag and a level-up together, count one boss strip,
  one bark line and one toast at a time.

**Source:** The outside bar, since no room passes 6 on G4 or P4: the
play camera never sits inside a wall and a fight keeps the foe and the
hero in frame (Wind Waker framing), and a spring arm that pulls in
rather than clipping (Breath of the Wild). U3's outside bar is Jake's
HUD rulings: one chip, one toast slot for 2.5 s, HP only in combat.
The checking shape comes from Cratefall R3: its elite tell sheets
follow each boss mechanic through warning, answer and recovery, and
its staged busy fight raises five notices at once. Note:
`ZR/CATALOGUE.md`, G4, P4 and U3; `ZR/cleanroom-cratefall-r3/REVIEW.md`,
W5 and U3. Media:
`showcase-zone-clean-room/docs/media/combat/elites/README.md`
(`titan-fist.jpg`), `showcase-zone-clean-room/docs/media/hud/README.md`
(A busy fight).

### 4. A Hollow that keeps its day

**Lifts:** A7 5 → 7, A6 6 → 7; P2 7 → 8 (with fixes 7 and 11); M1
helped but held at 7.

**Build:** The Hollow's folk look like who they are and live a day.

- A build each: every named person in the Hollow and the Lantern
  Market (Wren, Granny Teasel, Fennick, Old Ashby, Marigold, Maeve,
  Osier, Bryony, the keeper of the Kettle and Wick, Elder Rootwhistle,
  the lift keeper) has a body, garment and hat no one else shares, and
  one thing of their trade that reads from 10 m before the name does.
  Teasel and Fennick first, with their own proportions and heads:
  Teasel a short folded shawl with a washing peg tucked in it, Fennick
  a drover's shoulder cape, a crook and a lead rope at his belt. Maeve
  keeps her sooty apron and rake in view when she turns to talk;
  Osier has a half-made basket, Bryony a hay fork.
- A day each: three places through the day and night: the work post
  through the morning and afternoon, with a work loop there (raking the
  kiln and stacking fuel, weaving, forking hay, pegging and folding
  washing, polishing a kettle on the cart); one errand walk (Fennick
  from the gate to check the sty latch; others to the well, the pond,
  the cart, the stable); and an evening seat (the inn's hearth, a
  doorstep, the pond bench). Wren walks her lamp round at dusk.
- A giver with something due to the hero waits at the post, and the
  marker and minimap follow anyone who walks. A task yields to talk
  and resumes after it.
- In talk the speaker turns to the hero and plays a gesture from a set
  of at least four (a point, a hand to the chest, a shrug, a laugh),
  picked by the line's mood and changed between lines.
- Four to six folk who give no quest: children chasing a soot sprite,
  a fisher at the pond, someone beating a rug, an old man asleep on
  the inn bench.
- The gate brazier stops being where everyone stands, so prompts and
  plates no longer fight for one spot.
- **Check:** a lineup of every named person at one scale shows no two
  alike in silhouette; with plates hidden at follow distance, Teasel,
  Fennick and Maeve are told apart by shape or tools, and in the
  epilogue Teasel and Fennick are named before the captions; a
  time-lapse of the yard at dawn, noon, dusk and night shows each named
  person in at least two places; a 60 s watch of the yard at noon
  counts at least six figures moving; a five-line talk shows at least
  three different gestures; ten hand-ins at random hours find the giver
  by following the marker within 30 s.

**Source:** Brasscap R2, best on A6 (7: each named NPC has a role tag
and a look of their own, an apron and a hat naming roles before the
plate does) and closest on A7 (6: townsfolk walk, chat in poses and
move about town on routines, with turns and hand gestures in talk).
Its weaknesses shaped the checks: speech reuses a few moves, two
townsfolk gave the same line, and a giver walked off so the waypoint
chased her. The outside bar for A7 (no room passes 6) is a WoW or GW2
hub: routines, an idle and a talk loop each, and ambient townsfolk who
aren't givers. Note: `ZR/cleanroom-brasscap-r2/REVIEW.md`, A6 and A7;
`ZR/CATALOGUE.md`, A7. Media:
`brasscap-clean-room/docs/media/hud/talk-p.jpg`,
`brasscap-clean-room/docs/media/zone/gunsmith-p.jpg`.

### 5. Every metre where the player stands

**Lifts:** P3 6 → 7; G3 and P1 hold 7 and 8 (the Cold Hearth's flat
grey goes).

**Build:** The places a player lingers off the road hold up close and
from every side.

- Eight places first: the Cold Hearth's ring, the downs' slopes
  between their stones, the ridge, the weir and its banks, the Canopy
  Walk's foot, the Ford climb, the quarry approach, and the cave floors
  of the Long Stair and the Root Halls.
- Each holds a four-heading orbit, at the hero's eye height and from a
  steep look, by day and by night, asleep and woken: no slab forms
  close up, no one texture filling more than two fifths of a frame, no
  bare back. The ink-and-wash look goes on backs as well as fronts:
  broken moss at the weir's wet edge, roots and lashings behind the
  Canopy Walk's ladder, leaf shapes under Mother Brindle's canopy.
- The Cold Hearth: lit, a warm pool from the fire falls off to a cold
  rim, with three clear values on the floor from flame to edge, worn
  setts and ash where the light falls, and the ring stones lit on their
  fire side; unlit, it stays cold but readable.
- The downs and the ridge: something to read every 30 to 40 m on the
  slope itself, not only on the road (gorse, a sheep track, a barrow
  hump, a fallen stone, a hare's form), each country in its own
  palette so the two never look alike.
- Banks that fill the view when the lens comes close are painted with
  the same pigment and pencil as the far land.
- **Check:** an orbit board of the eight places, four headings, two
  heights, day and night (128 frames), each marked pass or fail, with
  none failing; the lit Cold Hearth's floor shows three distinct
  values; on the downs and the ridge, a walker 20 m off the road is
  never more than 40 m from the nearest feature.

**Source:** Sky Reach, the one room at 7 on P3: free-camera orbits of
its village (four sides) and its high landmark (four headings) held
with no unfinished backs; keels have strata from below, and bridge
backs and island undersides are authored even seen in a fall. Note:
`ZR/cleanroom-sky-reach/REVIEW.md`, P3. Media:
`sky-reach-clean-room/docs/media/golden/cloud-sea-p.jpg` (the isles'
undersides from below),
`sky-reach-clean-room/docs/media/golden/README.md`.

## Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; most add one point, and none more than two.

| Row | Now | After | By                                          |
|-----|----:|------:|---------------------------------------------|
| G4  |   6 |     7 | Borrow 3                                    |
| W1  |   7 |     8 | Fix 1 (the hole), the first arrow           |
| W3  |   7 |     8 | Fixes 2 and 3 (tracker, wick)               |
| W5  |   7 |     8 | Fixes 4 and 6, borrow 3 (fall shots)        |
| W10 |   5 |     7 | Fix 1, borrow 2                             |
| M4  |   7 |     8 | Fixes 2, 8 and 9 (tracker, lift, keys)      |
| M6  |   7 |     8 | Fix 3, borrow 1                             |
| M7  |   6 |     7 | Borrows 1 and 3                             |
| M12 |   7 |     8 | Fixes 1 and 4, borrow 1                     |
| A6  |   6 |     7 | Borrow 4, fix 11                            |
| A7  |   5 |     7 | Borrow 4                                    |
| U3  |   6 |     7 | Borrow 3 (one toast, folded fight screen)   |
| U9  |   7 |     8 | Fixes 2 and 4, chip wording, both counters  |
| U11 |   6 |     7 | Device words, Old Hush's rule in the world  |
| P2  |   7 |     8 | Fixes 7, 8, 11, borrow 4 (no clones)        |
| P3  |   6 |     7 | Borrow 5                                    |
| P4  |   6 |     7 | Borrows 2 and 3, fix 10 (solid folk)        |
| P5  |   6 |     7 | Fix 1                                       |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 7.17 |  7.33 |
| W        | 7.33 |  7.75 |
| M        | 7.25 |  7.58 |
| A        | 6.88 |  7.25 |
| U        | 7.10 |  7.40 |
| P        | 6.67 |  7.33 |
| Overall  | 7.07 |  7.44 |

U4 and P6 stay `?` until a real phone. U5 (6) is the one row this
brief leaves under 7. M1 stays 7: the folk's day helps, but the roads'
adventurers are still scripted and few.

## Not this round

- A full desktop MMO HUD (a target frame, a party frame, a bar that
  stays up): U5 6, but it pulls against the resting desktop the room
  chose, and U is already over 7.
- A bigger starting bag or a rebalance of acorn sinks (M5 is 7); this
  round only joins the sale lines.
- Happenings signalled from afar and the raid's hidden clock (W11 is
  7); caches hinted from the road (W8 is 7).
- The meadow by night too dark to see the path (G3, M11).
- The glide taught only by a toast; holding jump does nothing (M8).
- Foes puff out rather than play a death (A3); death as a toast rather
  than a screen (P7).
- The underground map as blobs with no height cues (U7).
- Mudlurk and bogtoad sharing one body; the greatsword held flat (A4,
  A1).
- More bosses, courses or chapters, and a whole-zone material pass
  beyond the eight places.
- The room's own open rows (the road back out of the market, the chat
  reply following the newest sighting, damage numbers on one line in a
  pack, the stile bowl rim).
- Frame rate and the sound itself: both wait for Jake on a phone (P6,
  M10).

## Where the drafts differed

- **Fifth borrow.** Opus spent it on P3 (an orbit board of eight
  places, from Sky Reach); Codex spent it on the HUD (U3, U5, U11: one
  notice slot, a desktop keyed strip and target frame) and folded P3
  into its camera borrow. Kept Opus's P3 borrow: P is the weakest
  category and P3 needs a full pass, not a rider. Kept Codex's one
  toast slot and joined sale lines by folding them into borrow 3,
  beside Opus's folded fight screen, which lifts U3; U11 comes from the
  fix-first list's device words and Old Hush's rule. Codex's desktop
  HUD (U5) went to Not this round: U is already over 7.
- **Borrow 3.** Opus's camera borrow, joined with Codex's lines: the
  hero, Old Hush and the hearth bowl framed together, a fall shot that
  ends on the way ahead, and route recovery at the weir and the Canopy
  Walk. Codex's close-surface work moved to borrow 5.
- **Borrow 1.** Same borrow in both; added Codex's ground mark, the
  edge cue that follows a turn, readable with sound off, and Mother
  Brindle's one clear lunge with a beat open after a dodge.
- **Borrow 2.** Same borrow in both; added Codex's named cues at each
  misleading turn (willow rail, tied cloth, kiln light, cut-stone gap),
  the out-and-back walk, low pockets with a way out, and the
  wrong-layer arrow check.
- **Borrow 4.** Opus wanted every named person rebuilt with a day of
  three places and four to six ambient folk; Codex wanted three (Teasel,
  Fennick, Maeve) and two background villagers. Kept Opus's amount,
  since A7 at 5 needs the outside bar's ambient townsfolk, with Codex's
  concrete trade cues, the task that yields to talk, and the
  silhouette test before the epilogue's captions.
- **Fix-first, Codex only:** the Boar Run's missed gate (M8), the
  Archery Green giving the weapon back, the right-click aim needing two
  presses from a free cursor (M9), the epilogue cutting to one figure
  for two speakers (A6, A7), Old Hush's camera clipping, and a fresh
  route through a death to the end card. All kept; the review supports
  each. The end-to-end route went into the room brief's done line.
- **Fix-first, Opus only:** the alternating counters, the "Hush Old
  Hush" chip, the Cold Hearth step that completes with nothing new,
  the device words, the first arrow across the pond, Old Hush's
  one-frame flat material. All kept; the review supports each.
  Opus's first-person swap frame (in its Not this round) moved into
  fix 10 beside Codex's right-click fix, since both live in the swap.
- **Old Hush's length.** Opus asked 3 to 5 minutes, Codex 2 to 4.
  Kept 3 to 5: the one win seen took about 320 s with help, and a final
  boss should feel long.
- **Dropped:** nothing; every fix in both drafts is in the review.
- **Projection.** Opus had M1 7 → 8 from the folk's day; held at 7 here,
  since M1's weakness is also the roads' scripted adventurers. Opus had
  U3 at 6; U3 now rises with the folded screen. Codex had M at 7.33
  and W at 7.50, counting fewer fix-first lifts; recomputed row by row.

```json
{"room": "Mossgate", "slug": "mossgate", "author": "merged",
 "review_sha": "f985a3c184e6699efa2c40c6e977d073d5cd7f16",
 "fix_first": ["The hole by the well-house into the Long Stair",
               "A side quest steals the main tracker",
               "The wick step waits on a random drop",
               "Old Hush can't be beaten by hand; rule in one toast",
               "Millrace retry beats the Ford brazier",
               "Burrbeard's defeat talk while his adds fight",
               "Mother Brindle's swear-word title",
               "Courses and the lift: green's bow, Boar Run gate, lift",
               "Keys go to a closed talk before chat",
               "Bodies and the aim swap: solid folk, one right click",
               "Teasel's floating boots; epilogue speaker cuts",
               "Small breaks: chip text, counters, device words, arrow"],
 "borrows": [{"title": "Two at a time", "criteria": ["M7", "M6", "M12"],
              "source": "Cratefall R3"},
             {"title": "Edges that hold, grades that read",
              "criteria": ["W10", "P4"],
              "source": "outside (W10 bar); Brasscap R2 closest"},
             {"title": "The lens and the screen keep the fight",
              "criteria": ["G4", "U3", "P4", "W5"],
              "source": "outside (G4, P4, U3 bars); Cratefall R3 shape"},
             {"title": "A Hollow that keeps its day",
              "criteria": ["A7", "A6"],
              "source": "Brasscap R2; outside (A7 bar)"},
             {"title": "Every metre where the player stands",
              "criteria": ["P3"], "source": "Sky Reach"}],
 "projected": {"G": 7.33, "W": 7.75, "M": 7.58, "A": 7.25, "U": 7.4,
               "P": 7.33}}
```
