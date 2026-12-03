# Round-3 brief: Cratefall

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Cratefall (the Proving Yard, Brasswick hub, levels 1 to 20)
- **Slug:** `cratefall`
- **Repo:** `~/projects/game-demos/showcase-zone-clean-room`
- **Review:** `cleanroom-cratefall-r3/REVIEW.md`, room SHA
  `f565b754b7a8` (round 3, after the remaster; media from `17710a1`,
  the same build re-shot)
- **Author:** merged
- **Date:** 2026-12-03

| Category                       | Score | `?` |
|--------------------------------|------:|----:|
| G Graphics                     |  7.17 |   0 |
| W Good zone, content, world    |  7.42 |   0 |
| M Good and fun MMO             |  7.17 |   0 |
| A Well animated, well detailed |  6.75 |   0 |
| U UI and HUD                   |  7.10 |   1 |
| P Polished, no slop            |  6.50 |   1 |
| **Overall**                    |  7.02 |   2 |

**Weakest categories:** P (6.50) and A (6.75), the only two under 7.
**Rows under 7:** G4, W10, M5, A3, A6, A7, U3, U9, P2, P3, P4 (all 6).
U4 and P6 are `?` (real phone). The room is the top zone in the
catalogue, so most borrows come from the outside bar or from the one
or two rooms that beat it on a row.

## 1. Fix first

No criterion scored 0 to 2. These are the broken mechanics, unfair
deaths and leftovers the review names, with duplicates joined. Every
item is backed by the review (its fix-first list, top gaps or a
criterion note).

1. **The Lock-up gate stays shut.** In the Physics Yard's Lock-up
   puzzle the gauge climbs past its target (it read 4 of 3) and the
   gate never opens. Check: push crates onto two plates, then the
   third; the gauge reads 2 of 3 with the gate shut, then 3 of 3 with
   the gate open and passable; a crate stacked on a filled plate adds
   nothing; reset the course and solve it again.
2. **The scope lookout blocks the swap it asks for.** Count the Holes
   asks for a blade-to-bow swap at each lookout, but the lookouts sit
   on safe ground where the swap is suppressed. Check: a fresh player
   reaches each of the three lookouts with the blade out, swaps to the
   bow, scopes the nest and gets the count, with no workaround.
3. **North gate or south gate.** The burrow follow-up sends the player
   to the "north gate" for the Gatecrasher, while Odell, the map and
   the waypoint send them south into the Pallet Docks. Check: every
   line, offer card, tracker step and pin that names the Gatecrasher's
   gate names the south gate, and following them from Brasswick leads
   to it.
4. **Quest-log bars read empty.** Every objective bar in the log draws
   nearly empty whatever the count (5 of 5 about 6 %, 2 of 6 about
   2 %). Check: 0 of 5 is empty, 2 of 6 fills a third, 5 of 5 is full
   and marked ready, in portrait, landscape and desktop.
5. **Odell up close.** His nameplate and "!" float over the bench
   beside him, and the talk camera shows holes at his rolled cuffs.
   Check: for every quest giver in town and at the six outposts, the
   plate and "!" or "?" sit over that person's head at idle, while
   talking and while turning; Odell's cuffs stay closed through his
   greeting, offer and hand-in gestures.
6. **Things drawn over other things.** A world-event banner draws over
   the Character panel's header; "Quest accepted" and "LEVEL 2" land
   over Odell's face while he talks; on a landscape phone the
   waypoint's label covers the tracker. Check: start a drop with
   Character open and hand in First Day; banners wait for the panel or
   talk to close and never cover a header, close button or face; a
   landscape sweep (874 x 402) through town, two bands and a fight
   never overlaps waypoint and tracker.
7. **No way back from under the Rock.** A missed turn on the Rock's
   switchback pins Rook between planks and rock, and only the town
   return gets him out. Check: the pocket is closed or has a clear way
   back up; ten falls from the switchback and the next landing each
   rejoin the route on foot within 20 s.
8. **Snags at the stable and the shops.** Biscuit caught on the
   stable's approach corner until a town return, and shop fronts make
   Rook run on the spot before the talk prompt shows. Check: ten
   mounted returns to Wren from different sides end with no snag; on
   foot, walking straight at each vendor and service in Brasswick
   shows the prompt before any contact.
9. **85 HP lost on a ride.** A ride from town to Plumb Heights cost
   85 HP with no visible cause. Check: ride the route five times by
   day and night; a clean ride takes no damage, and every point taken
   has a source the player saw (a robot's hit with its tell, a fall).
10. **Robots that won't let go.** A pulled robot wakes every idle one
    near it and the chain runs camp to camp: a level-1 player walking
    through the first Crate Fields camps without fighting wakes 13 to
    21 robots and, if they stop, dies in about 18 s. A supply-drop
    guard also wanders 20 m out of the beam into another pack. Check:
    walking from East Gate through the first five camps never has more
    than one camp (at most four robots) awake at once; robots that
    lose their target or stray about 25 m from their camp or drop walk
    home; a level-1 player who stops in the fields lives at least
    45 s; the last guard drawn toward a camp turns back and is cleared
    at the drop with that camp still idle.
11. **Leftovers on show.** The grapple course is still signed "TEST
    COURSE", a dark ornate slab lies loose in the plaza at spawn, and
    the title's view toggle says "click to switch" on the touch build.
    Check: the course's prompt, timer and result all carry its own
    name; the slab is gone or set into the plaza with a purpose; touch
    builds say "tap".
12. **A cut that opens on a sign's back.** Ringing the summit bell cuts
    to the back of the LEDGE sign. Check: the first frame of every
    scripted cut (summit bell, gate open, the drop, the Titan) shows
    its subject with no sign back or wall in front of it.
13. **Old stalls not re-checked.** The room's own records mark earlier
    stalls (a vault wave that stopped spawning, a pocket at the docks)
    as fixed but never re-checked. Check: a bot clears the vault's
    waves and walks the dock pocket on this build, and the result is
    written down.

## 2. Five borrows

Ranked by how much each lifts P and A, the two categories under 7,
then W and M. Together they bring every row now at 6 except U3 to 7.

### B1. Close-ups and back sides made to the wide-shot bar

**Lifts:** A6 6 → 7, P3 6 → 7, P2 6 → 7 (with B3's bow and fixes 5
and 11).

**Build:** Everything the player sees up close is made to the same
standard as the wide shots of Brasswick.

- **Talk-camera faces.** The six people seen most in the close-up
  camera (Odell, Ines, Brask, Voss, Pim and Wren) each get lids that
  wrap the eye with thickness and follow it, eyes that settle on
  Rook, a smile that reaches the cheeks, a mouth with a lit inside
  rather than a black hole, closed sleeves and cuffs, and hands with
  readable fingers. Each keeps one garment or prop that names the job
  in silhouette (Odell's work coat, Voss's apron, Pim's shop kit), and
  the nameplate gets a role line: "Yardmaster", "Armourer", "Tinker",
  "Stable Hand".
- **Rock up close.** Cliffs, quarry faces and the Slagworks floor get
  a second, smaller scale of break-up (ledges, narrow fractures,
  chipped edges, loose stones, slab seams, slag and wear along the
  work lanes), so a face at 2 m reads as rock, not a striated shell.
  The red hoodoos at the Plumb Heights fork get strata, faceted edges
  and finished backs, so they read as stone, not clay.
- **Back sides and undersides.** At Rook's height, orbit four headings
  and take one low view from a reachable landing or dip at: the
  square, the Rock boardwalk (end grain, braces and rock anchors on
  its underside), the Plumb Heights fork, the Slagworks approach and
  floor, the Titan hall and each of the eight west courses. Every
  sign has a painted back, every walkway a dressed underside, and no
  corner reads unfinished.

How to check: one sheet of the six talk-camera speakers at the
camera's own framing, each looking at Rook, with no holes, no black
mouth, fingers that read, and each named by face and workwear with
the plate hidden. One orbit board per place above, four headings and
a low view each, with no unfinished back. Three 2 m shots (a bounding
cliff, a quarry face, the Slagworks floor) that show the second scale
of detail, by day and after dark.

**Source:** Brasscap R2 for faces (A6 7): "The close-ups hold up:
Larkin's face, eyes and brows ... each named NPC has a role tag and a
look of their own" (`cleanroom-brasscap-r2/REVIEW.md`, A6; media
`brasscap-clean-room/docs/media/hud/talk-p.jpg`). Sky Reach for back
sides (P3 7, the only zone there): "Free-camera orbits of Kitewick
(four sides) and the Crown (four headings) hold up with no unfinished
backs; keels have strata from below" (`cleanroom-sky-reach/REVIEW.md`,
P3), the reason for the low view. The outside bar for slop (P2, no
zone at 7): "a first-person weapon, a talk-camera face and a rock face
up close are made to the same bar as the hero shot" (CATALOGUE P2).

### B2. A camera that keeps the way and the fight in frame

**Lifts:** P4 6 → 7, G4 6 → 7, W10 6 → 7 (with fixes 7 to 9 and 12).

**Build:** The play camera works like a spring arm with collision.
Whenever rock, a wall, a beam, a porch, a sign or a counter comes
between it and Rook, it slides in along the line to him rather than
passing through, and eases back out over about half a second once the
way is clear. It never shows the inside or back face of anything.

- **On slopes** it lifts so Rook's feet and about 10 m of ground ahead
  stay in frame going up, and keeps the horizon in the top third going
  down, instead of pointing into the hill.
- **In a fight** it holds Rook and his attacker in frame together. The
  auto-turn always picks the attacker, never the nearest wall. If the
  attacker is off screen or hidden behind Rook for more than a second,
  the camera swings toward it at no more than about 90° a second.
- **Against the big ones** (the Gatecrasher, each gate elite and the
  Titan) at melee range in portrait, it rises and widens so the
  planted fist, the lit pylon or the exposed core and Rook all show
  at once; the boss bar and damage numbers sit beside the weak spot,
  never over it.
- **In first person**, aiming close to a wall or a shop counter pulls
  the weapon back and leaves the view open. The grapple pull and the
  climb mantle keep the camera out of beams and decking.
- **Roads that lead.** On four routes (Brasswick to Tallyline Post,
  the south gate to Berth Nine, the quarry fork to Benchmark Camp, the
  Rock boardwalk to its lookout) each fork shows its next landmark (a
  gate, a mast, a quarry rig) in the play camera's view, and the
  outside of every turn over a drop is railed or blocked.

How to check: a bot lap through the Rock, the stable, the climb yard,
the grapple course and three Plumb Heights slopes logs no frame with
the camera inside solid geometry. In twenty recorded fights in bands 1
to 3 on a portrait phone, the attacker is on screen in at least 95 % of
frames. On any slope steeper than 20°, Rook's feet are in frame. At
melee range against the Titan in portrait, its core (or planted fist)
and Rook are both on screen in at least 90 % of frames. Walking the
four routes both ways, the next landmark is named at every fork before
the map is opened.

**Source:** The outside bar; no zone reaches 7 on composition, built
well or physics. Composition: Wind Waker's framing, "the play camera
never sits inside a wall, porch or tent; a fight keeps the foe and the
hero in frame" (CATALOGUE G4). Built well: "roads that lead and edges
that hold ... a railed or blocked lethal edge wherever a path runs
beside it, no snag on a waymarked route" (CATALOGUE W10). Physics: "a
camera spring arm that never ends up inside rock ... the camera pulls
in rather than clipping through" (CATALOGUE P4). The room's own notes
list a fight-camera lift that is built but off by default, waiting on
Jake; this borrow asks for the behaviour, and Jake's call decides
whether that lift is the way to get it.

### B3. Weight in Rook's hands

**Lifts:** A3 6 → 7 (also P2 with B1, and M9 and A5, already 7).

**Build:** Rook's own moves carry the hit, not only the effects.

- **Blade and spear chains.** Each melee kind has a three-hit light
  chain with three different starts (a cut, a backhand, a step-in for
  the blade; a thrust, a sweep, a driving lunge for the spear) and a
  heavier finisher that holds about 0.15 s before contact and carries
  Rook's weight into the hit. The first swing at a robot 3 to 5 m away
  closes with a lunge of up to about 3 m. Hit-stop is about 60 to
  80 ms on light hits and 120 to 150 ms on the finisher and on a
  break. On screen, Rook's arc is at least as large as its trail;
  against a robot at a wall, Rook steps aside so the contact shows.
- **Hit reactions** jolt on a light hit and shove the robot back about
  a metre on a finisher.
- **Deaths by family**, on top of the crate burst: the mite's lid
  blows and it folds; the pallet jack tips onto its forks and skids;
  the drone loses a rotor and spirals down; the welder's torch flares
  and it slumps; the riveter topples stiff; the arc sentry shorts out
  in a cyan crackle.
- **The first-person bow** in three beats: fingers seat an arrow on
  the string, the draw bends the limbs, the release snaps the string
  and the arrow is seen to leave. A modelled bow with a string and two
  hands with readable fingers take no more than about a quarter of the
  portrait width. The aimed reticle is clearly different from the
  unaimed one. Crossbow and rifle get the same hands.

How to check: a frame-stepped clip of each melee chain shows three
different starts and the finisher's hold; hit-stop is measured in
frames at both lengths. One hit and one miss recorded with damage
numbers hidden are told apart by motion alone. A sheet of six clips,
one death per family, all different. One portrait first-person frame
mid-draw shows the arrow nocked and both hands.

**Source:** Driftwood (clean room) for the chain (A3 7): "The sword
chain has distinct starts and a sweep with readable reach, ending in a
heavy finisher ... hit-stop, trails, flashes, numbers and enemy
collapse separate contact, kill and miss"
(`cleanroom-driftwood/REVIEW.md`, A3; media
`driftwood-clean-room/docs/media/combat/sword-combo-p.jpg`, and
`combat/harpoon-shot-p.jpg`, a first-person weapon held to one side).
Brasscap R2 for the lunge and the beat (A3 7): "Knife swings lunge to
close distance, impacts hold a short beat"
(`cleanroom-brasscap-r2/REVIEW.md`, A3; media
`brasscap-clean-room/docs/media/combat/knife-lunge-p.jpg`).

### B4. Brasswick on the clock

**Lifts:** A7 6 → 7 (also M1 and W12's human side, already 7 and 8).

**Build:** The town works to the shift bell and notices what Rook
does.

- **Routines.** At least twelve of the 38 residents keep a day of three
  or more stops by the clock: shutters up and crates carried to market
  in the morning, lunch on the rim of the Mainspring at midday, a
  lamplighter walking the main street at dusk, a watchman at East Gate
  and a few on benches and in doorways at night.
- **Work at the post.** Odell checks a tally at the Mainspring and
  walks back; Voss sets out a weapon at opening and puts it away at
  dusk; Pim tinkers at the bench; Wren brushes Biscuit or forks hay.
  Each has a work loop, a rest pose and a talk loop of their own. A
  greeting pauses a route and it resumes after the talk. Anyone
  holding a quest or wares for Rook can be used at every stop of the
  routine, so the waypoint never chases them.
- **Talk with the hands.** Over a six-line conversation each speaker
  uses at least three gestures beyond head motion, picked by the line
  (Odell points toward East Gate when he sends Rook there, Voss turns
  a blade in his hands, Brask folds his arms). Accept is never more
  than three taps away, with a tap that skips to the choice.
- **The town reacts.** When a CRATEFALL freighter crosses, residents in
  the square stop, look up and point within about 3 s. When the Titan
  is down, Brasswick holds an end-of-shift party: bunting, the
  clocktower bell, people round the Mainspring who cheer when Rook
  walks in.

How to check: ten minutes of game clock watching the square logs at
least twelve residents changing place; a day-to-night time-lapse shows
the lamplighter's walk and the night posts. Odell and Voss are each
used at both ends of their routines without waiting. A tap count from
the first "!" to Accept with Odell is three or fewer. After a
freighter appears, at least five residents in the square face it
within 3 s. On the completion save, the party is in the square.

**Source:** The outside bar; no zone reaches 7 on NPC animation: "A WoW
or GW2 hub: NPCs on routines (open the shop, walk to the well, sit at
night), an idle and a talk loop each, and a few ambient townsfolk who
aren't quest givers" (CATALOGUE A7). Closest room, Brasscap R2 (A7 6):
"Townsfolk walk, chat in poses and move about town on routines; Larkin
and Fitch get readable turns and hand gestures", and its warning that
a giver who walked off made the waypoint chase her
(`cleanroom-brasscap-r2/REVIEW.md`, A7; media
`brasscap-clean-room/docs/media/clips/main-street.mp4`). The tap count
is the review's gap 7 ("about eight taps to Accept").

### B5. Wear what you earn

**Lifts:** M5 6 → 7 (also A1, M6 and U8, already 7).

**Build:** Rook's progress shows on Rook, and scrip is earned in steps.

- **Three outfit slots** in the character panel: plate (chest and
  shoulders), boots and cell (the power pack on his back). Pim's plate,
  boot and cell tiers become items in these slots with the stats they
  have now. Each slot has three tiers (bands 1 and 2, bands 3 and 4,
  bands 5 and 6), and each tier changes Rook's silhouette or colours
  so it reads at 10 m in third person: canvas and leather, then
  riveted plate, then navy and brass with a glowing cell. The red
  scarf stays.
- **Loot that is gear.** Each band's gate elite drops that band's
  outfit piece the first time it is beaten; each named rare has a
  chance at a fine variant with its own trim and one extra trait. Voss
  sells the plain tier, locked by level, with price, level and stat
  change shown before buying.
- **Prices that climb.** From band 1 to band 6 the best piece costs
  about fifty times more, and Voss's best item for each band is one of
  a kind: once bought, it is gone from his counter.
- **Course purses.** The first clear of each west course pays at most
  half the price of band 1's best piece; repeats, medals and records
  pay in cogs and looks (a scarf colour, a saddle blanket for Biscuit,
  a trophy on the wall), not scrip.

How to check: on a fresh quest-first save, turning in First Day and
selling its salvage buys the entry piece or the bow at level 2, not
both. A fresh save that runs every west course before level 3 holds no
more than about twice band 1's best price. At level 18, a bot that has
bought one weapon and each tier as it came holds less than the price
of one band-6 piece. Six portrait shots of Rook at 10 m, one per tier
pair, that a viewer can tell apart. At level 10 the pack holds at
least five items that are not salvage. The bought piece still shows
after the save is reopened.

**Source:** Signal Dunes (M5 7, the only zone there): "rares drop fine
items ...; shops have tiered weapons from 60 to 3375 marks gated by
level ... with finite stock" (`cleanroom-signal-dunes/REVIEW.md`, M5;
media `signal-dunes-clean-room/docs/media/hud/shop-p.jpg` and
`hud/pack-p.jpg`). Brasscap R2 for gear that shows (A1 7): "Gear shows
(a bowler and canvas duster with better gear; a higher-tier rider
looks different)" (`cleanroom-brasscap-r2/REVIEW.md`, A1; media
`brasscap-clean-room/docs/media/hud/character-p.jpg`). The room's own
numbers: one course purse paid 1,090 scrip at level 1, and 13.8k sat
unspent at level 18 (review M5).

## 3. Projected scores

After the fix-first list and the five borrows. Rows now at 6 that the
work answers move to 7; rows at 7 or more are held, even where a fix
touches them (W7, M1, M4, P5), since each keeps other named faults or
would need a fresh play to earn 8.

| Id  | Now | After | Why                                       |
|-----|----:|------:|-------------------------------------------|
| G4  |   6 |     7 | B2 framing and landmarks; fix 12          |
| W10 |   6 |     7 | B2 roads, rails, slopes; fixes 7 to 9     |
| M5  |   6 |     7 | B5 gear loot, stepped prices, purses      |
| A3  |   6 |     7 | B3 chains, lunge, deaths, bow             |
| A6  |   6 |     7 | B1 talk-camera faces, role lines; fix 5   |
| A7  |   6 |     7 | B4 routines, work loops, gestures         |
| U9  |   6 |     7 | Fixes 2, 3, 4, 6                          |
| P2  |   6 |     7 | B1, B3's bow; fixes 5, 11                 |
| P3  |   6 |     7 | B1 orbits, undersides, rock up close      |
| P4  |   6 |     7 | B2 spring arm; fixes 7, 8                 |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 7.17 |  7.33 |
| W        | 7.42 |  7.50 |
| M        | 7.17 |  7.25 |
| A        | 6.75 |  7.13 |
| U        | 7.10 |  7.20 |
| P        | 6.50 |  7.00 |
| Overall  | 7.02 |  7.23 |

Every category reaches 7. U3 (6) is the one row left under 7.

## 4. Not this round

- **Early bite and early elites** (W1, M7, W4, W5, all 7 or more): a
  fighting player takes almost no damage in band 1 and the Gatecrasher
  fell in 24 s at level 3. The review's top gaps, left out only by the
  rule against borrowing for rows at 7; fix 10 handles the trap half.
- **HUD noise** (U3 6): tips, toasts and loot lines stack and three
  timers can show as separate lines; one chip and one toast slot would
  answer it. U is already 7.1.
- **The supply drop's ending** (W11 8, G6 7): the crate just vanishes,
  and a far-off drop keeps its line in the tracker.
- **A fresh run to the Titan** (P7 7) and **dungeons played by a
  person**: neither has been seen on this build.
- **Phone:** U4 and P6 wait on a real phone; the Titan sample's 1.45 GB
  heap is a risk, and a 74 px UI shift after a driver-made equip click
  needs real thumbs to confirm.
- **Loading screen's parts list** (U2 8), **night murk at 15 m** (G3
  8), **weather that changes play** (M11 8), **chat that reads as
  authored** (M1 7).

## Where the drafts differed

The drafts agreed on the rows to lift (G4, W10, P4, M5, A3, A6, A7,
P2, P3) and on most fixes. They split the work differently.

- **Bow and faces.** Codex joined the first-person bow with three
  workshop faces in one borrow (A3, A6, P2) and gave the quarry its own
  (P3). Opus put faces, rock and back sides together (A6, P2, P3) and
  the bow with melee chains and deaths (A3). Kept Opus's split: it
  keeps all of Rook's combat motion in one borrow and all close-up
  finish in another, and the A3 row needs more than the bow (the
  review names a small swing and generic deaths). Codex's quarry,
  boardwalk-underside and Slagworks detail and its low view went into
  B1; its hit-and-miss-with-numbers-hidden check into B3.
- **How many faces and residents.** Opus asked for twelve talk-camera
  faces and twelve residents on routines; Codex three of each. Kept six
  faces (the Brasswick speakers players meet most; the outpost clerks
  can follow) and twelve residents, since the outside bar for A7 is a
  living hub and three movers would not read as one.
- **Economy size.** Opus had four slots by four tiers plus Titan gear;
  Codex three fittings in one track. Kept visible slot gear, cut to
  three slots by three tiers, and took Codex's wallet checks (First
  Day buys one of two things; purse at most half the entry price; the
  piece survives a reload).
- **Roads.** Codex's borrow 1 was mostly route legibility (landmarks at
  forks, rails on drops); Opus's was the spring-arm camera. Joined:
  the camera is the core, with Codex's four routes as the W10 part.
- **Camera clipping** was a Codex fix-first item; it is B2's core
  here, so it is not repeated as a fix.
- **Fixes only Opus had:** "click" on touch, the loose slab at spawn
  and the re-check of old stalls (kept; U1, P1 and P5 notes back them),
  and the summit-bell cut (kept as fix 12; Codex had it inside its
  borrow).
- **Fixes only Codex had:** Odell's cuffs (kept, joined into fix 5)
  and the stray supply-drop guard (kept, joined into the leash rule of
  fix 10; the W11 note backs it).
- **Dropped:** Codex's check that the HUD returns after a phone-panel
  equip. The review saw the 74 px shift only after a driver-made click
  and says it was not shown with real thumbs, so it waits for the
  phone (Not this round).
- **Projection.** Opus raised M1, A1 and P5 to 8; Codex held them.
  Held them here: each is already 7, and 8 needs a fresh play. That
  gives 7.23 overall (Opus 7.30, Codex 7.23).

```json
{"room": "Cratefall", "slug": "cratefall", "author": "merged",
 "review_sha": "f565b754b7a8",
 "fix_first": ["Lock-up gate stays shut at 4/3",
               "Scope lookout blocks the bow swap it asks for",
               "Gatecrasher north/south gate conflict",
               "Quest-log objective bars read empty",
               "Odell's marker over a bench and holes at his cuffs",
               "Banners over panels and faces; waypoint over tracker",
               "No way back from under the Rock boardwalk",
               "Snags at the stable corner and shop fronts",
               "Unexplained 85 HP loss riding to Plumb Heights",
               "Pull chains across camps and a stray drop guard",
               "TEST COURSE, loose slab, click on touch",
               "Summit-bell cut opens on a sign's back",
               "Re-check old vault and dock stalls"],
 "borrows": [{"title": "Close-ups and back sides made to the wide-shot bar",
              "criteria": ["A6", "P3", "P2"],
              "source": "Brasscap R2, Sky Reach, outside"},
             {"title": "A camera that keeps the way and the fight in frame",
              "criteria": ["P4", "G4", "W10"],
              "source": "outside (Wind Waker, PS5 spring arm, BotW)"},
             {"title": "Weight in Rook's hands",
              "criteria": ["A3"],
              "source": "Driftwood (clean room), Brasscap R2"},
             {"title": "Brasswick on the clock",
              "criteria": ["A7"],
              "source": "outside (WoW/GW2 hub), Brasscap R2"},
             {"title": "Wear what you earn",
              "criteria": ["M5"],
              "source": "Signal Dunes, Brasscap R2"}],
 "projected": {"G": 7.33, "W": 7.5, "M": 7.25, "A": 7.13, "U": 7.2,
               "P": 7.0}}
```
