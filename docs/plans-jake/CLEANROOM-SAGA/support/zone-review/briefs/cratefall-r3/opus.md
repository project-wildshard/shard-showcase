# Cratefall, round 3 brief: opus draft

> Written by: Claude (opus writer, blind to the codex draft)

- **Room:** Cratefall (the Proving Yard, Brasswick hub, levels 1 to 20)
- **Repo:** `~/projects/game-demos/showcase-zone-clean-room`
- **Review:** `cleanroom-cratefall-r3/REVIEW.md`, room SHA
  `f565b754b7a8` (media from `17710a1`, the same build re-shot)
- **Author:** opus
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
**Criteria under 7:** G4, W10, M5, A3, A6, A7, U3, U9, P2, P3, P4 (all
6). U4 and P6 are `?` (real phone). The room is the top-scoring zone in
the catalogue, so most of its own rows are already the best there is;
the borrows below come mostly from the outside bar and from the two or
three rooms that beat it on a row.

## 1. Fix first

No criterion scored 0 to 2. These are the broken mechanics, traps and
leftovers the review names. Each is short work and most move a row on
their own.

1. **The Lock-up gate stays shut.** In the Physics Yard's Lock-up
   Puzzle the counter climbs past its target (it read 4 of 3) and the
   gate never opens. Check: push the crates onto the plates by hand;
   the counter stops at its target, the gate opens at that moment, and
   no count above the target can be shown.
2. **The scope lookout blocks the swap it asks for.** Count the Holes
   asks the player to swap from blade to bow at each lookout, but the
   lookouts sit on safe ground where the swap is suppressed. Check: at
   each of the three lookouts a fresh player swaps to the bow, scopes
   the nest and gets the count, with no workaround.
3. **North gate or south gate.** The burrow follow-up tells the player
   to go to the "north gate" for the Gatecrasher, while Odell, the map
   and the waypoint send them to the south gate into the Pallet Docks.
   Check: every line, offer card, tracker step and pin that names the
   Gatecrasher's gate names the same gate, the one the waypoint leads
   to.
4. **Quest-log bars read empty.** Every objective bar in the quest log
   draws almost empty whatever the count: 5 of 5 shows a sliver of
   about 6 %, 2 of 6 about 2 %. Check: 5 of 5 fills the bar, 2 of 6
   fills a third of it, in portrait, landscape and desktop.
5. **Odell's "!" floats over a bench.** His nameplate and yellow "!"
   hang over the bench beside him, not over his head, on the first
   thing a new player is told to walk to. Check: for every quest giver
   in town and at the six outposts, the plate and the "!" or "?" sit
   above that person's head at idle, while talking and while turning.
6. **Banners over panels and faces.** A world-event banner draws over
   the Character panel's header, and "Quest accepted" and "LEVEL 2"
   land over Odell's face while he is still talking. Check: with a
   panel or a conversation open, banners wait in their slot and show
   after it closes; nothing draws over a panel header or a speaker's
   face.
7. **The waypoint covers the tracker in landscape.** On a landscape
   phone the waypoint's distance label lies over the tracked-quest
   lines. Check: a landscape sweep (874 x 402) through town, the first
   two bands and a fight shows the label and the tracker never
   overlapping.
8. **No way back from under the Rock.** A missed turn on the Rock's
   switchback drops the player under the boardwalk, pinned between
   planks and rock, and the only way out is the town return. Check:
   the pocket is closed or has a clear way back up; ten bot falls from
   the switchback each get back to the route on foot within 20 s.
9. **Biscuit stuck at the stable.** Riding back to the stable, the
   horse caught on the approach corner and could not get free without
   the town return. Check: ten mounted returns to the stable from
   different sides end at Wren with no snag.
10. **85 HP lost on a ride.** A ride from town to Plumb Heights cost 85
    HP with nothing seen to cause it. Check: ride that route five
    times by day and night; every point of damage has a source the
    player can see (a robot's hit with its number, a fall), or none is
    taken.
11. **The Crate Fields hesitation trap.** A level-1 player who walks
    through the first camps without fighting wakes a crowd of 13 to 21
    robots, because a robot that is pulled wakes every idle robot near
    it and the chain runs camp to camp; one attacks at a time, but if
    the player stops they die in about 18 s, which is how a new player
    dies first. Check: walking from East Gate through the first five
    camps without fighting never has more than one camp (at most four
    robots) awake at once; robots that lose their target or stray past
    about 25 m from their camp walk home; a level-1 player who stops in
    the fields lives at least 45 s.
12. **Shop fronts catch Rook.** Approaching some shop fronts and loose
    approaches in town, Rook runs on the spot against the frontage
    before the talk prompt shows. Check: walking straight at each
    vendor and service in Brasswick from the street, the prompt shows
    before any contact, and Rook never runs in place.
13. **Leftovers on show.** The grapple course is still signed "TEST
    COURSE", and a dark ornate slab lies loose in the plaza at spawn.
    Check: the course carries its own name in the room's lettering, and
    the slab is gone or set into the plaza as something with a purpose.
14. **A cut that opens on a sign's back.** Ringing the summit bell cuts
    to a view that opens on the back of the LEDGE sign. Check: the
    first frame of every scripted cut (summit bell, gate open, the
    drop, the Titan) shows its subject, with no sign back or wall in
    front of it.
15. **"Click" on a phone.** The title's view toggle says "click to
    switch" on the touch build. Check: touch builds say "tap".
16. **Old stalls not re-checked.** The room's own records mark earlier
    stalls (a vault wave that stopped spawning, a pocket at the docks)
    as fixed but never re-checked. Check: a bot clears the vault's
    waves and walks the dock pocket on this build, and the result is
    written down.

## 2. Five borrows

Ranked by how much each lifts A and P, the two categories under 7,
and then W and M.

### B1. A camera that keeps the fight in frame

**Lifts:** G4 6 → 7, P4 6 → 7, W10 6 → 7 (with fix-first 8, 9, 12).

**Build:** The play camera works like a spring arm with collision:
whenever rock, a wall, a beam, a porch, a sign or a counter comes
between it and Rook, it slides in along the line to him rather than
passing through, and eases back out over about half a second once the
way is clear. It never shows the inside or the back face of anything.

- **On slopes**, it lifts so Rook's feet and about 10 m of ground ahead
  stay in frame going up, and keeps the horizon in the top third going
  down, instead of pointing into the hill.
- **In a fight**, it holds Rook and the robot attacking him in frame
  together. The auto-turn always picks the attacker, never the nearest
  wall. If the attacker is off screen or hidden behind Rook for more
  than a second, the camera swings toward it at no more than about 90°
  a second; when the red off-screen arc shows, the camera follows it.
- **Against the big ones** (the Gatecrasher, every gate elite and the
  Titan) at melee range, it rises and widens so the planted fist, the
  lit pylon or the exposed core and Rook all show at once. Damage
  numbers on a boss float beside its weak spot, never over it.
- **In first person**, drawing a bow, crossbow or rifle close to a wall
  or a shop counter pulls the weapon back and leaves the view open,
  instead of a near surface filling the frame.
- **The grapple and the climb** keep the camera out of beams and
  decking during the pull and the mantle.

How to check: a bot lap through the Rock, the stable, the Climb Yard,
the grapple course and three Plumb Heights slopes logs no frame with
the camera inside solid geometry. In twenty recorded fights in bands 1
to 3 on a portrait phone, the current attacker is on screen in at least
95 % of frames. On any slope steeper than 20°, Rook's feet are in
frame. At melee range against the Titan in portrait, its core (or fist
when planted) and Rook are both on screen in at least 90 % of frames.

**Source:** The outside bar, as no zone reaches 7 on composition, built
well or physics. Composition: Wind Waker's framing, "the play camera
never sits inside a wall, porch or tent; a fight keeps the foe and the
hero in frame" (CATALOGUE G4). Physics: the PS5-feel plan's order, "a
camera spring arm that never ends up inside rock", and Breath of the
Wild, "the camera pulls in rather than clipping through" (CATALOGUE
P4). Closest room: Sky Reach's "fall camera that frames the hero with
the island undersides" (`cleanroom-sky-reach/REVIEW.md`, G4), whose
weakness (a camera inside near occluders) is the same as this room's.
Note for the merger: the room's own `docs/NEXT.md` lists a fight-camera
lift that is built but off by default, waiting on Jake (owner step 5).
This borrow asks for the behaviour; Jake's call decides whether that
lift is the way to get it.

### B2. Close-ups and back sides made to the wide-shot bar

**Lifts:** A6 6 → 7, P2 6 → 7 (with B4's bow and fix-first 5, 13),
P3 6 → 7.

**Build:** Everything the player sees up close is made to the same
standard as the hero shots of Brasswick.

- **Talk-camera faces.** About twelve people are seen in the close-up
  camera most: Odell, Ines, Brask, Voss, Pim, Wren and the giver or
  clerk at each of the six outposts. Each gets lids that wrap the eye
  with thickness, eyes that turn to find Rook, a smile that reaches
  the cheeks and lower lids, a mouth with a lit inside rather than a
  black hole, closed sleeves and cuffs with no gaps, and hands with
  readable fingers.
- **Role at a glance.** Each named person keeps one garment or prop
  that names the job (Voss's apron, Odell's work kit), and gets a role
  line under the name on the plate: "Yardmaster", "Armourer",
  "Tinker", "Stable Hand", "Post Clerk".
- **Rock up close.** Cliffs, quarry faces and the Slagworks floor get
  a second, smaller scale of break-up (fractures, chipped edges, loose
  stones on ledges), so a rock face at 2 m reads as rock rather than a
  striated shell. The red hoodoos in Plumb Heights get strata and
  faceted edges so they read as stone, not clay.
- **Back sides.** At play height, orbit (eight headings each) the
  square, the six outposts, the eight west courses, the Rock and the
  Titan hall. Every sign has a painted back, every walkway has a
  dressed underside or none you can reach, and no corner reads
  unfinished.

How to check: one sheet of every talk-camera speaker at the camera's
own framing, each looking at Rook, with no holes, no black mouth and
fingers that read. An orbit board of eight headings for each of the
seventeen places above, with no unfinished back. Three 2 m shots (a
bounding cliff, a quarry face, the Slagworks floor) that show the
second scale of detail.

**Source:** Brasscap R2 for faces (A6 7): "The close-ups hold up:
Larkin's face, eyes and brows ... each named NPC has a role tag and a
look of their own" (`cleanroom-brasscap-r2/REVIEW.md`, A6; media
`brasscap-clean-room/docs/media/hud/talk-p.jpg`). Sky Reach for back
sides (P3 7, the only zone there): "Free-camera orbits of Kitewick
(four sides) and the Crown (four headings) hold up with no unfinished
backs" (`cleanroom-sky-reach/REVIEW.md`, P3). The outside bar for slop
(P2, no zone at 7): "One style from the wide shot to the close-up: a
first-person weapon, a talk-camera face and a rock face up close are
made to the same bar as the hero shot" (CATALOGUE P2). The room's own
`docs/NEXT.md` already lists Odell's lids, gaze and smile as its top
open graphics item, and the Slagworks floor's missing small fracture
as its third.

### B3. Wear what you earn

**Lifts:** M5 6 → 7, A1 7 → 8 (also M6 and U8, already 7).

**Build:** Rook's progress shows on Rook, and scrip is earned in steps.

- **Four outfit slots** round Rook in the character panel: plate
  (chest and shoulders), boots, cell (the power pack on his back) and
  gauntlets. Pim's plate, cell and boot tiers become items in these
  slots, with the stats they have now. Each slot has four tiers (bands
  1 and 2, bands 3 and 4, bands 5 and 6, and one from the Titan), and
  each tier changes Rook's silhouette or colours so it reads at 10 m in
  third person: canvas and leather, then riveted plate, then navy and
  brass, then a cyan-glowing cell. The red scarf stays.
- **Loot that is gear.** Each of the six gate elites drops one outfit
  piece of its band's tier, every time it is first beaten. Each named
  rare has a chance at a fine variant of a piece, with its own trim and
  one extra trait. Voss sells the plain tier of each piece, locked by
  level.
- **Prices that climb.** The best weapon or piece in each band costs
  about one band's worth of play; from band 1 to band 6, prices rise
  about fifty times over. Voss's best item for the band is one of a
  kind: once bought, it is gone from his counter.
- **Course purses.** The first clear of each west course pays at most
  the price of band 1's best weapon. Repeats, medals and records pay in
  cogs and looks instead (a scarf colour, a saddle blanket for Biscuit,
  a trophy on the wall), not scrip.

How to check: a fresh save that runs every west course before level 3
holds no more than about twice band 1's best weapon price. At level 18,
a bot that has bought one weapon and each outfit tier as it came holds
less than the price of one band-6 item. Eight portrait shots of Rook at
10 m, one per tier set, that a viewer can tell apart. At level 10 the
pack holds at least five items that are not salvage.

**Source:** Signal Dunes for the economy (M5 7, the only zone there):
"rares drop fine items ...; shops have tiered weapons from 60 to 3375
marks gated by level ... with finite stock"
(`cleanroom-signal-dunes/REVIEW.md`, M5; media
`signal-dunes-clean-room/docs/media/hud/shop-p.jpg`, weapons and garb
with prices and a compare card, and `hud/pack-p.jpg`, garb and charm
slots). Brasscap R2 for gear that shows (A1 7): "Gear shows (a bowler
and canvas duster with better gear; a higher-tier rider looks
different)" (`cleanroom-brasscap-r2/REVIEW.md`, A1; media
`brasscap-clean-room/docs/media/hud/character-p.jpg`, the rider sheet
with hat, coat, boots and charm slots round the drifter). The room's
own numbers: one course purse paid 1,090 scrip at level 1, and 13.8k
sat unspent at level 18 (review M5).

### B4. Weight in Rook's hands

**Lifts:** A3 6 → 7 (also P2 with B2, and A5 and M9, already 7).

**Build:** Rook's own moves carry the hit, not only the effects.

- **Blade and spear chains.** Each melee kind has a three-hit light
  chain with three different starts (a cut, a backhand, a step-in for
  the blade; a thrust, a sweep, a driving lunge for the spear) and a
  heavier finisher that holds about 0.15 s before contact. The first
  swing at a robot 3 to 5 m away closes with a short lunge of up to
  about 3 m. Hit-stop is about 60 to 80 ms on light hits and 120 to
  150 ms on the finisher and on a break. On screen, Rook's arc is at
  least as large as its trail. Against a robot at a wall, Rook steps
  to the side so the contact shows.
- **Hit reactions** jolt on a light hit and shove the robot back about
  a metre on a finisher.
- **Deaths by family**, each in the yard's own terms, on top of the
  crate burst: the mite's lid blows and it folds up; the pallet jack
  tips onto its forks and skids; the drone loses a rotor and spirals
  down; the welder's torch flares and it slumps; the riveter topples
  stiff; the arc sentry shorts out in a cyan crackle.
- **The first-person bow** is rebuilt: a modelled bow with a string, an
  arrow nocked from draw to release, two hands with fingers on the grip
  and the string, the whole taking no more than about a quarter of the
  portrait width. The draw pulls the string back, the release snaps it
  and the arrow is seen to leave. The aimed reticle is clearly
  different from the unaimed one. Crossbow and rifle get the same
  hands.

How to check: a frame-stepped clip of each melee chain shows three
different starts and the finisher's hold; hit-stop is measured in
frames at both lengths. A sheet of six clips, one death per family,
all different. One first-person frame mid-draw shows the arrow nocked
and both hands, in portrait.

**Source:** Driftwood (clean room) for the chain (A3 7): "The sword
chain has distinct starts and a sweep with readable reach, ending in a
heavy finisher with a whirl ... hit-stop, trails, flashes, numbers and
enemy collapse separate contact, kill and miss"
(`cleanroom-driftwood/REVIEW.md`, A3; media
`driftwood-clean-room/docs/media/combat/sword-combo-p.jpg`, the third
hit of a combo, and `combat/harpoon-shot-p.jpg`, a first-person weapon
held to one side). Brasscap R2 for the lunge and the beat (A3 7):
"Knife swings lunge to close distance, impacts hold a short beat"
(`cleanroom-brasscap-r2/REVIEW.md`, A3; media
`brasscap-clean-room/docs/media/combat/knife-lunge-p.jpg`). Brasscap's
own weakness, "deaths fold to the ground without much of a beat", is
why the deaths here are per family.

### B5. Brasswick on the clock

**Lifts:** A7 6 → 7, M1 7 → 8 (also W12's human side, already 8).

**Build:** The town works to the shift bell, and it notices what Rook
does.

- **Routines.** At least twelve of the 38 residents keep a day of three
  or more stops by the clock: shutters up and crates carried to the
  market in the morning, lunch on the rim of the Mainspring at midday,
  a lamplighter walking the main street at dusk, a watchman at East
  Gate and a few on benches and in doorways at night.
- **Work at the post.** Voss, Pim and Wren work when nobody is talking
  to them (hammering at the counter, tinkering at the bench, brushing
  Biscuit or forking hay), each with its own idle loop and talk loop.
  Anyone holding a quest for Rook stays at their post, so the waypoint
  never chases them.
- **Talk with the hands.** Over a six-line conversation each speaker
  uses at least three gestures beyond head motion, picked by the line:
  Odell points toward East Gate when he sends Rook there, Voss turns a
  blade in his hands, Brask folds his arms. Accept is never more than
  three taps away, with a tap that skips to the choice.
- **The town reacts.** When a CRATEFALL freighter crosses, residents in
  the square stop, look up and point within about 3 s. When a gate
  elite falls, a resident in the square says so and its trophy goes up
  on the wall. When the Titan is down, Brasswick holds an end-of-shift
  party: bunting, the clocktower bell, people gathered round the
  Mainspring who cheer when Rook walks in.

How to check: ten minutes of game clock watching the square logs at
least twelve residents changing place; a day-to-night time-lapse shows
the lamplighter's walk and the night posts. A tap count from the first
"!" to Accept with Odell is three or fewer. After a drop's freighter
appears, at least five residents in the square face it within 3 s. On
the completion save, the party is in the square.

**Source:** The outside bar, as no zone reaches 7 on NPC animation:
"A WoW or GW2 hub: NPCs on routines (open the shop, walk to the well,
sit at night), an idle and a talk loop each, and a few ambient
townsfolk who aren't quest givers" (CATALOGUE A7). Closest room,
Brasscap R2 (A7 6): "Townsfolk walk, chat in poses and move about town
on routines; Larkin and Fitch get readable turns and hand gestures once
the talk camera pulls in", and its warning, "Larkin walked off between
visits so the waypoint chased her" (`cleanroom-brasscap-r2/REVIEW.md`,
A7; media `brasscap-clean-room/docs/media/clips/main-street.mp4`, 8 s
of the town at walking pace). The tap count is the review's gap 7
("about eight taps to Accept").

## 3. Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; every other row keeps its review score.

| Id  | Now | After | Why                                        |
|-----|----:|------:|--------------------------------------------|
| G4  |   6 |     7 | B1 framing; fix 14 (cut cameras)           |
| W10 |   6 |     7 | B1 slopes; fixes 8, 9, 10, 12              |
| M1  |   7 |     8 | B5 routines and a town that reacts         |
| M5  |   6 |     7 | B3 gear loot, stepped prices, purses       |
| A1  |   7 |     8 | B3 outfit tiers that show on Rook          |
| A3  |   6 |     7 | B4 chains, lunge, deaths, first-person bow |
| A6  |   6 |     7 | B2 talk-camera faces and role lines        |
| A7  |   6 |     7 | B5 routines, work loops, gestures          |
| U9  |   6 |     7 | Fixes 2, 3, 4, 7                           |
| P2  |   6 |     7 | B2, B4's bow; fixes 5, 13                  |
| P3  |   6 |     7 | B2 orbits and rock up close                |
| P4  |   6 |     7 | B1 spring arm; fixes 8, 9                  |
| P5  |   7 |     8 | Fixes 8, 9, 16 (soft locks gone, checked)  |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 7.17 |  7.33 |
| W        | 7.42 |  7.50 |
| M        | 7.17 |  7.33 |
| A        | 6.75 |  7.25 |
| U        | 7.10 |  7.20 |
| P        | 6.50 |  7.17 |
| Overall  | 7.02 |  7.30 |

Every category clears 7. The rows left alone that would still move
with this work (W7 from fix 1 and 13, M4 from fixes 2 to 6 and B5's tap
count, U8 from B3's slots) are held at 7 to stay honest: each has other
named faults the brief does not touch.

## 4. Not this round

- **Early bite and early elites** (W1, M7, W4, W5, all 7 or more): the
  first band costs a fighting player almost nothing and the Gatecrasher
  fell in 24 s at level 3. The review's top two gaps; left out only by
  the rule against spending a borrow on rows at 7, and the strongest
  candidate if the merger wants a sixth item. Fix 11 handles the trap
  half.
- **The supply drop's ending** (W11 8, G6 7): the crate just vanishes
  when opened, and a far-off drop keeps its line in the tracker.
- **HUD noise** (U3 6): tips, toasts and loot lines stack, and three
  timers can show as separate lines; one chip and one toast slot would
  answer it. U is already 7.1, so A, P and M came first.
- **Dungeons played by a person:** neither the Drowned Locks nor the
  High Workings has been played through by a person (room's own note).
- **A fresh run to the Titan** (P7 7): no unbroken, unboosted run has
  been seen on this build.
- **Phone:** U4 and P6 wait on a real phone; the Titan sample's 1.45
  GB heap is a phone risk to watch.
- **A 74 px UI shift** after a driver-made equip click, not seen with
  real thumbs; worth a look on the phone.
- **Loading screen's parts list** (U2 8): sizes and file counts take
  the lower third.
- **Night murk** (G3 8): robots lose shape at about 15 m in the open
  fields at night.
- **Weather that changes play** (M11 8): rain and storm change mood,
  not the routes.
- **Chat that reads as authored** (M1): replies become recognisable.

```json
{"room": "Cratefall", "slug": "cratefall", "author": "opus",
 "review_sha": "f565b754b7a8",
 "fix_first": ["Lock-up gate stays shut at 4/3",
               "Scope lookout blocks the bow swap it asks for",
               "Gatecrasher north/south gate conflict",
               "Quest-log objective bars read empty",
               "Odell's plate and ! over a bench",
               "Banners over panel headers and talking faces",
               "Waypoint label over tracker in landscape",
               "No way back from under the Rock boardwalk",
               "Biscuit stuck at the stable corner",
               "Unexplained 85 HP loss riding to Plumb Heights",
               "Crate Fields hesitation trap (pull chain)",
               "Shop fronts catch Rook before the prompt",
               "TEST COURSE sign and loose slab at spawn",
               "Summit-bell cut opens on a sign's back",
               "Title says click on touch",
               "Re-check old vault and dock stalls"],
 "borrows": [{"title": "A camera that keeps the fight in frame",
              "criteria": ["G4", "P4", "W10"],
              "source": "outside (Wind Waker, PS5 spring arm, BotW)"},
             {"title": "Close-ups and back sides made to the wide-shot bar",
              "criteria": ["A6", "P2", "P3"],
              "source": "Brasscap R2, Sky Reach, outside"},
             {"title": "Wear what you earn",
              "criteria": ["M5", "A1"],
              "source": "Signal Dunes, Brasscap R2"},
             {"title": "Weight in Rook's hands",
              "criteria": ["A3"],
              "source": "Driftwood (clean room), Brasscap R2"},
             {"title": "Brasswick on the clock",
              "criteria": ["A7", "M1"],
              "source": "outside (WoW/GW2 hub), Brasscap R2"}],
 "projected": {"G": 7.33, "W": 7.5, "M": 7.33, "A": 7.25, "U": 7.2,
               "P": 7.17}}
```
