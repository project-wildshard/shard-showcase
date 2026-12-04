# Mossgate, round-2 brief (opus draft)

> Written by: Claude (Opus 5.5, brief writer, a clean room)

- **Room:** Mossgate (Mossgate Hollow, "A Lamplighter's Morning"),
  slug `mossgate`, round 2, after the V2 build
- **Repo:** `~/projects/game-demos/mossgate-clean-room`
- **Review:** `ZR/cleanroom-mossgate-r2/REVIEW.md`, SHA
  `f985a3c184e6699efa2c40c6e977d073d5cd7f16` (no source change in the
  room since; only media and docs)
- **Author:** opus
- **Date:** 2026-12-04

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

The review's own reading: it is near the bar, and what stops it is
fairness and flow, not looks. So the fix-first list carries the flow
(the hole, the stalls, the boss), and the borrows go to fair fights,
clean traversal, the fight camera, the Hollow's folk and the polish of
the places a player stands longest.

## Fix first

Everything here is broken or unfair today. Each is written to be read
inside the room.

1. **The hole by the well-house.** A level-1 hero walking the south
   side of the well-house near its east end (about x 27 to 29, z -9 to
   -11) steps off the yard into the Long Stair's open cut, drops about
   5 m past the barred door into the level 18 to 20 stair, and meets
   Hushlings 18 to 20 m away. It happens in the first two or three
   minutes and kills. Inside, the arrow points through the wall. Fix:
   close the cut so the stair can only be entered by its door (a
   roof, a kerb, a wall or a grating, dressed like the well-house),
   and keep the bar shut from both sides until the stair is due;
   inside, the arrow leads up the stair to the door. **Check:** on a
   fresh save, a walker holding forward along every face of the
   well-house, and circling it at 0.5, 1 and 2 m out, never enters
   the stair; no yard ground within 3 m of the well-house lies over
   it; a hero set inside the stair before it is due follows the arrow
   out with no step into a wall.
2. **A side quest steals the tracker.** Accepting a side quest moves
   the tracker to it, and the next main giver (Fennick) loses his
   arrow and mark. Fix: the main chapter keeps the tracker unless the
   player picks another in the log, and the next main giver always
   shows on the minimap and in the world. **Check:** accept every
   Hollow side quest during chapters 1 to 4; each time the chip, the
   arrow and the minimap still point at the main step.
3. **The wick waits on luck.** After the Snuffer kill count is met,
   the step still waits on a wick that drops about one time in six.
   Fix: the wick is sure to drop by the count's last kill. **Check:**
   ten fresh runs of the step; every one ends on the count's last kill.
4. **Old Hush can't be beaten by hand.** He has 28,194 health; an
   on-level exchange did 208 damage for 124 health lost, two unaided
   level-20 tries failed, and the wins needed help. The rule of the
   fight (his cloak takes all but 30% of each blow until the Cold
   Hearth is lit, then he takes double) is taught by one toast. Fix:
   a fight of 3 to 5 minutes for a level-20 hero with the main line's
   gear who lights the hearth; and the rule told by the world, before
   the ring (a line from someone at the rest brazier) and in the fight
   (blows on the cloaked Hush glance off in a grey puff with no
   number, while the cold hearth glows and pulses until lit).
   **Check:** three fresh tries at level 20, by hand, no help: at
   least two wins, each in 3 to 5 minutes; a try that never lights
   the hearth takes over three times as long; frames before the first
   toast show the glance-off and the pulsing hearth.
5. **The Millrace retry beats the Ford brazier.** At the Ford the
   race's retry prompt takes the act key where the brazier stands, and
   a press restarts the race. Fix: a hero facing the brazier within
   its reach lights it; the retry shows only at the race's own start.
   **Check:** race finished, hero at the Ford brazier: one press
   lights it, ten times out of ten.
6. **Burrbeard's defeat talk runs while his adds still fight.** The
   talk takes control while his mosslings move and hit. Fix: his adds
   flee or fall with him, or the talk waits until no foe is within
   20 m. **Check:** beat him with three adds alive; no damage taken
   and no add moving during the talk.
7. **Mother Brindle's title.** Her boss bar reads "the Bramble Bitch"
   in a soft, storybook game. Give her a title with the Hollow's own
   gentle humour. **Check:** a sweep of every name, title, bark and
   line the game shows finds no swear word.
8. **Small breaks,** one check each:
   - The chip reads "Hush Old Hush": every chip reads as a sentence.
   - "Light the Cold Hearth with the last ember" completes with
     nothing new if the hearth was lit in the fight: the step is
     skipped or its payoff plays.
   - The chip alternates two counters: both show at once.
   - The root-lift prompt shows only within about a metre of the
     platform's centre: it shows anywhere on the platform.
   - Enter or a number key goes to a closed talk menu before chat: a
     closed talk takes no keys.
   - A phone's title says "Click or press a key to begin" over two
     lines, and a mouse page shows "Drag on the right...": every start
     line and hint uses the device's own words, on one line at 402 px.
   - The hero walks through Wren: folk are solid and he steps round.
   - The Archery Green hands over whatever ranged weapon is carried (a
     kettle lobber): the green lends its own bow for its course.
   - The first arrow from the start points across the pond: it leads
     by the walked way.
   - Granny Teasel's reward close-up shows her boots floating against
     her skirt: feet on the ground.
   - Old Hush shows flat brown for one frame: his material holds every
     frame of the fight.

## Five borrows

### 1. Two at a time

**Lifts:** M7 6 → 7, M6 7 → 8, M12 7 → 8 (with fix 4); W4 holds 8.

**Build:** Fights stay busy but fair.

- An attack turn: at most two foes wind up or strike at the hero at
  once; in the first country (levels 1 to 3), one. The rest hold at
  4 to 8 m, circle, growl and ready, and step in when a turn frees. A
  boss takes one turn and his summons share one more. Snuffers going
  for a lit brazier are not attacking the hero and don't count.
- Packs keep their size: mosslings still ambush in threes and fours.
  The cap is on turns, not numbers; a hero who stands still and only
  swings still loses.
- Any attack begun outside the view puts a mark on that edge of the
  screen at least 0.6 s before it lands, a thrown stone or a toad's
  leap as much as a swing.
- Foes give up the chase 40 m from their camp and walk home, so a
  low country's pack never trails the hero into the next.
- The gate elites, Burrbeard and Mother Brindle, are each won on the
  first or second try by a hero at their level who answers the tells.
- **Check:** a logging bot fights one camp in each band, both gate
  elites and a crowd of Road Bogles: no frame has three foes in a
  windup or a strike (in the first country, no frame has two); 20 of
  20 attacks begun out of view show an edge mark at least 0.6 s
  before contact; no chasing foe is ever more than 40 m from its
  camp; a level-7 hero by hand beats Mother Brindle within two tries
  in three fresh runs; a hero who stands still and only swings dies
  to a pack of four in the bog.

**Source:** Cratefall R3, the one room at 7 on M7. It lets one band-1
camp robot and at most two outdoor robots attack at once (bosses
aside), and its merge measured never more than one attacker at level
1; a red edge arc warns of off-screen hits and the shortest wind-up is
0.5 s. Its weakness is the lesson kept above: with the cap and no
bite, a careless attack-only bot took 22 kills from level 1 to 3 for 9
HP in all. Note: `ZR/cleanroom-cratefall-r3/REVIEW.md`, M7. Media:
`showcase-zone-clean-room/docs/media/combat/telegraph-p.jpg` (a red
floor shape, "red means leave").

### 2. Edges that hold, grades that read

**Lifts:** W10 5 → 7 (with fix 1), P4 6 → 7 (with borrow 3); A2 and
M8 hold 7 and 8.

**Build:** Every road and quest leg can be walked in one go.

- Lips: wherever a road, a quest leg or a course runs within 3 m of a
  drop of more than 2.5 m, the edge has a lip in the country's own
  dress: a dry-stone wall or a hurdle fence above ground, a hedge on
  the downs, a root rail under the hills. Glide launches and swim
  drops stay open and are marked as such (a thistle head, a jump
  stone).
- Grades: a slope the hero can't walk up that faces a road or the
  arrow either reads as a wall from 15 m (bare rock, bramble) or has a
  marked way up within 10 m (cut steps, a log ladder, a stile) that
  the arrow takes. First: the Ford climb, the Canopy Walk's foot, the
  way into Maeve's kiln yard, the weir bank, the walls on the downs
  and the sides of the Great Barrow's cutting.
- Against a wall or a bank, forward input slides the hero along it; no
  dead stop on any mapped route, on foot or on the boar.
- Bands rise with distance: no foe more than two levels above a
  country's band within 40 m of a quest goal or a course start in that
  country (the toad patrol beside the Stepping Stones first).
- **Check:** a walker follows every road and every quest leg's arrow,
  on foot and on the boar: no stall over 1 s with forward held, no
  fall over 2.5 m, no frame with the hero inside a person. Then a hand
  walk on a portrait phone through each of the six named places, each
  passed in one go. A sweep for over-level foes near goals and course
  starts finds none.

**Source:** The outside bar, since no room passes 6 on W10: a railed
or blocked lethal edge wherever a path runs beside it, no snag on a
waymarked route, and the band rising with distance from the hub, never
a 7 to 9 pack beside a 1 to 3 quest (Jake's WC D67, WC06, OB13).
Closest, Brasscap R2 (6): roads, telegraph lines and pennants lead,
the waypoint always points true, and the Longrope was crossed end to
end without a fall; its weakness, straight lines snagging on porches,
fences and sudden banks with no guidance back, is Mossgate's trap too.
Note: `ZR/cleanroom-brasscap-r2/REVIEW.md`, W10;
`ZR/CATALOGUE.md`, W10.

### 3. The lens keeps the fight

**Lifts:** G4 6 → 7, P4 6 → 7 (with borrow 2), W5 7 → 8 (with fix
4); U3 eases in fights but stays 6.

**Build:** In a fight and at its payoff, the player sees both sides.

- In a fight the lens keeps the hero and the foe he is on both in
  view, with the foe in the upper middle of a portrait phone (between
  a quarter and two thirds of the height), clear of the thumb buttons.
- The lens never enters a body. Against a foe taller than the hero
  (Burrbeard, Mother Brindle, Old Hush) it pulls back and up until the
  foe's head and the hero's feet are both in shot; where a wall
  forbids that, it comes in toward the hero, never into the foe.
- Crowns and leaves between the lens and the hero thin out while a
  fight lasts, so no fight frame is more than a fifth leaves (Mother
  Brindle's thicket first).
- Payoff shots: the fall of each elite and of Old Hush holds 2 to 3 s
  on the fallen foe with the hero in shot, from standing eye height;
  never a rock or grass.
- The fight's HUD folds: one strip for the boss (name, title and bar
  on one line at the top), one line for barks, and loot lines held
  until the fight ends.
- **Check:** on a portrait phone, a frame every 0.5 s through
  Burrbeard, Mother Brindle, a middle wave of the Thornring and Old
  Hush: hero and target both in view in at least 95% of frames, the
  target in the upper-middle band in at least 90%, the lens inside a
  body or a wall in none, leaves over a fifth of the frame in none;
  each fall's shot has the foe in the middle third.

**Source:** The outside bar, since no room passes 6 on G4 or P4:
Wind Waker framing, read concretely as "the play camera never sits
inside a wall … a fight keeps the foe and the hero in frame", and the
PS5-feel plan's spring arm that pulls in rather than clipping (Breath
of the Wild). The shape for checking it comes from Cratefall R3, whose
tell sheets follow each boss mechanic through warning, answer and
recovery at a near and a far camera, and whose Titan has "every
killing blow on screen with a 1.4 to 2.2 s tell". Note:
`ZR/CATALOGUE.md`, G4 and P4; `ZR/cleanroom-cratefall-r3/REVIEW.md`,
W5. Media: `showcase-zone-clean-room/docs/media/combat/elites/README.md`
(`titan-fist.jpg`).

### 4. A Hollow that keeps its day

**Lifts:** A7 5 → 7, A6 6 → 7, M1 7 → 8; P2 7 → 8 (with fixes 7
and 8).

**Build:** The Hollow's folk look like who they are and live a day.

- A build each: every named person in the Hollow and the Lantern
  Market (Wren, Granny Teasel, Fennick, Old Ashby, Marigold, Maeve,
  Osier, Bryony, the keeper of the Kettle and Wick, Elder Rootwhistle,
  the lift keeper) has a body, garment and hat no one else shares,
  and one thing of their trade that reads from 10 m before the name
  does: Fennick's crook and drover's coat, Maeve's sooty apron and
  rake, Osier's half-made basket, Bryony's hay fork. Teasel and
  Fennick first.
- A day each: three places through the day and night: the work post
  through the morning and afternoon, with a work loop there (raking
  the kiln, weaving, forking hay, polishing a kettle on the cart); one
  errand walk (to the well, the pond, the cart, the stable); and an
  evening seat (the inn's hearth, a doorstep, the pond bench). Wren
  walks her lamp round at dusk.
- A giver with something due to the hero waits at the post, and the
  marker and minimap follow anyone who walks.
- In talk the speaker turns to the hero and plays a gesture from a set
  of at least four (a point, a hand to the chest, a shrug, a laugh),
  picked by the line's mood and changed between lines.
- Four to six folk who give no quest: children chasing a soot sprite,
  a fisher at the pond, someone beating a rug, an old man asleep on
  the inn bench.
- The gate brazier stops being where everyone stands, so prompts and
  plates no longer fight for one spot.
- **Check:** a lineup of every named person at one scale shows no two
  alike in silhouette; a time-lapse of the yard at dawn, noon, dusk
  and night shows each named person in at least two places; a 60 s
  watch of the yard at noon counts at least six figures moving; a
  five-line talk shows at least three different gestures; ten
  hand-ins at random hours find the giver by following the marker
  within 30 s.

**Source:** Brasscap R2, best on A6 (7: "each named NPC has a role tag
and a look of their own", Fitch's apron and Kessler's hat naming their
roles before the plate does) and closest on A7 (6: townsfolk "walk,
chat in poses and move about town on routines", with turns and hand
gestures in talk). Its weaknesses shaped the checks: speech reuses a
few moves, two townsfolk gave the same line, and a giver walked off so
the waypoint chased her. The outside bar for A7 (no room passes 6) is
a WoW or GW2 hub: routines, an idle and a talk loop each, and ambient
townsfolk who aren't givers. Note: `ZR/cleanroom-brasscap-r2/REVIEW.md`,
A6 and A7; `ZR/CATALOGUE.md`, A7. Media:
`brasscap-clean-room/docs/media/hud/talk-p.jpg`,
`brasscap-clean-room/docs/media/zone/gunsmith-p.jpg`.

### 5. Every metre where the player stands

**Lifts:** P3 6 → 7; G3 and P1 hold 7 and 8 (the Cold Hearth's flat
grey goes).

**Build:** The places a player lingers off the road hold up close and
from every side.

- Eight places first: the Cold Hearth's ring, the downs' slopes
  between their stones, the ridge, the weir and its banks, the Canopy
  Walk's foot, the Ford climb, the quarry approach, and the cave
  floors of the Long Stair and the Root Halls.
- Each holds a four-heading orbit, at the hero's eye height and from a
  steep look, by day and by night: no slab forms close up, no one
  texture filling more than two fifths of a frame, no bare back.
- The Cold Hearth: lit, a warm pool from the fire falls off to a cold
  rim, with three clear values on the floor from flame to edge, worn
  flags and ash, and the ring stones lit on their fire side; unlit, it
  stays cold but readable.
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
Kitewick (four sides) and the Crown (four headings) held with no
unfinished backs, keels have strata from below, and bridge backs and
island undersides are authored "even seen in a fall". Note:
`ZR/cleanroom-sky-reach/REVIEW.md`, P3. Media:
`sky-reach-clean-room/docs/media/golden/cloud-sea-p.jpg` (the
undersides of the isles, seen from below).

## Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; a fix or borrow seldom adds more than two points, and most
here add one.

| Row | Now | After | By                                           |
|-----|----:|------:|----------------------------------------------|
| G4  |   6 |     7 | Borrow 3                                     |
| W1  |   7 |     8 | Fix 1 (the hole), first arrow                |
| W3  |   7 |     8 | Fixes 2 and 3 (tracker, wick)                |
| W5  |   7 |     8 | Fix 4 (Old Hush), borrow 3 (fall shots)      |
| W10 |   5 |     7 | Fix 1, borrow 2                              |
| M1  |   7 |     8 | Borrow 4                                     |
| M4  |   7 |     8 | Fix 2, small breaks (talk keys, lift prompt) |
| M6  |   7 |     8 | Fix 3, borrow 1                              |
| M7  |   6 |     7 | Borrow 1, borrow 3                           |
| M12 |   7 |     8 | Fixes 1 and 4, borrow 1                      |
| A6  |   6 |     7 | Borrow 4                                     |
| A7  |   5 |     7 | Borrow 4                                     |
| U9  |   7 |     8 | Fix 2, both counters, chip wording           |
| U11 |   6 |     7 | Device wording, Old Hush's rule in the world |
| P2  |   7 |     8 | Fix 7, small breaks, borrow 4 (no clones)    |
| P3  |   6 |     7 | Borrow 5                                     |
| P4  |   6 |     7 | Borrows 2 and 3, solid folk                  |
| P5  |   6 |     7 | Fix 1                                        |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 7.17 |  7.33 |
| W        | 7.33 |  7.75 |
| M        | 7.25 |  7.67 |
| A        | 6.88 |  7.25 |
| U        | 7.10 |  7.30 |
| P        | 6.67 |  7.33 |
| Overall  | 7.07 |  7.44 |

U4 and P6 stay `?` until a real phone. U3 (6) and U5 (6) are the rows
this brief leaves under 7.

## Not this round

- A fuller desktop HUD (a target frame, a bar that stays up): U5 6,
  but it pulls against the resting desktop the room chose.
- The 12-slot bag and its "Pack full! Sold..." toasts stacking with
  loot lines all session (M5, U3).
- Happenings seen from afar and the raid's hidden clock (W11 is 7).
- Caches hinted from the road (W8 is 7).
- The meadow by night too dark to see the path (G3, M11).
- The glide taught only by a toast; holding jump does nothing (M8).
- The first-person swap showing body and viewmodel for a frame (M9).
- Foes puff out rather than play a death (A3).
- Death as a toast rather than a screen (P7).
- The underground map as blobs with no height cues (U7).
- Mudlurk and bogtoad sharing one body; the greatsword held flat (A4,
  A1).
- The room's own open rows (the road back out of the market, the
  chat reply following the newest sighting, damage numbers on one
  line in a pack, the stile bowl rim).
- Frame rate and the sound itself: both wait for Jake on a phone (P6,
  M10).

```json
{"room": "Mossgate", "slug": "mossgate", "author": "opus",
 "review_sha": "f985a3c184e6699efa2c40c6e977d073d5cd7f16",
 "fix_first": ["The hole by the well-house into the Long Stair",
               "A side quest steals the main tracker",
               "The wick step waits on a random drop",
               "Old Hush can't be beaten by hand; rule in one toast",
               "Millrace retry beats the Ford brazier",
               "Burrbeard's defeat talk while his adds fight",
               "Mother Brindle's swear-word title",
               "Small breaks: chip text, prompts, device words, folk"],
 "borrows": [{"title": "Two at a time", "criteria": ["M7", "M6", "M12"],
              "source": "Cratefall R3"},
             {"title": "Edges that hold, grades that read",
              "criteria": ["W10", "P4"],
              "source": "outside (W10 bar); Brasscap R2 closest"},
             {"title": "The lens keeps the fight",
              "criteria": ["G4", "P4", "W5"],
              "source": "outside (G4, P4 bar); Cratefall R3 tell sheets"},
             {"title": "A Hollow that keeps its day",
              "criteria": ["A7", "A6", "M1"],
              "source": "Brasscap R2; outside (A7 bar)"},
             {"title": "Every metre where the player stands",
              "criteria": ["P3"], "source": "Sky Reach"}],
 "projected": {"G": 7.33, "W": 7.75, "M": 7.67, "A": 7.25, "U": 7.3,
               "P": 7.33}}
```
