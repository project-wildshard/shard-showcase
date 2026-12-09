# Round-2 brief: Driftwood

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Driftwood Isle (`driftwood`), repo
  `~/projects/game-demos/driftwood-clean-room`
- **Round:** 2, after the V2 remaster
- **Review:** `ZR/cleanroom-driftwood-r2/REVIEW.md`, SHA
  `dca81c89a4da23c703b4d48c9bb3ecdd11f89099`, merged 2026-12-08
- **Overall:** 6.68 (2 `?`: U4, P6)
- **Categories:** G 7.00, W 6.92, M 7.00, A 6.50, U 7.00, P 5.67
- **Weakest categories:** P Polished (5.67), A Animated (6.50), W Zone
  (6.92). Weakest criteria: P7 4, W10 5, M7 5, P4 5, then the 6s: G2,
  G4, W5, W9, M2, M6, M12, A2, A3, A5, A7, U3, U9, P2, P3, P5.
- **Author:** merged
- **Date:** 2026-12-08

`ZR` is `docs/plans-jake/CLEANROOM-SAGA/support/zone-review` in
shard-showcase. The aim is 7 in every category. A reaches 7 only if
all four of its 6s (A2, A3, A5, A7) move, which shapes the borrows.

## Fix first

Everything here is broken in play today. Confirm each is still broken,
then fix it, before any borrow.

1. **No route into the Trench.**
   - *Wrong:* in the main quest's dive into the Trench (The Drowned
     Court), the objective sits below the Dry Deep floor with nothing
     to walk. The zone map draws a straight line across the floor from
     the Emberroot Forge to the Court, where no path exists, and the
     tracker gives no leg. The only way in is to go back up, find an
     unmarked spot on the open sea and dive about 240 m.
   - *Where:* the step after the Forge, on the Deep floor.
   - *Fix:* either a real way down from the Deep floor (a breach into
     the Trench mouth, walked or ridden) or a told route: a tracker leg
     for each part ("Ride up to the surface", "Sail to the Drowned
     Court buoy", "Dive"), a buoy or light on the sea over the dive
     point, and the map's route drawn through the surface on the
     matching layer.
   - *Check:* from the step's start on the Deep floor, a player who
     follows only the tracker legs reaches the Trench entry in under 4
     minutes with no teleport, and the input-only story bot does the
     same from the level-16 save.

2. **The walk to the throne sockets stalls.**
   - *Wrong:* setting the Tide Crown's pieces needs a walk onto the
     dais that stalled for the story bot and for two approaches by
     hand; it had to be staged.
   - *Where:* the Throne of Tides, the last step before Old Hunger.
   - *Fix:* a walkable approach to the dais and a clear standing spot
     at each socket.
   - *Check:* from the arena's entrance, the bot and a hand player
     reach every socket's prompt on the first approach, each prompt
     shows within 2 m, and nothing on the dais steps holds the hero for
     more than a second.

3. **Required stops out of reach.**
   - *Wrong:* at Lighthouse Rock the step's marker (The Dark Lamp)
     stands on a ledge above a rock face the bot could not leave for 4
     minutes, and Keeper Fitch waits on the cottage roof, 36 m up, with
     no talk prompt until he goes back to his post.
   - *Where:* the lighthouse leg of the early main quest.
   - *Fix:* every quest marker and every giver a step needs stands on
     ground the hero can walk to from the previous leg by a marked
     footpath, and a giver who wanders keeps a talk prompt wherever he
     stands.
   - *Check:* a bot walks to the target of every main and side quest
     step from the step before, with no teleport: zero unreachable
     targets. Fitch answers within 2 s of a prompt at any point of his
     round.

4. **The tracker lags the step.**
   - *Wrong:* the leg label still reads "Walk to the foot of the meadow
     stair" after the turn-in, the lighthouse line names planks while
     the route sends the hero up for sailcloth, and "Pests cleared 0/5"
     gives no hint where the pests are.
   - *Where:* the opening quests at the camp, the meadow and Lighthouse
     Rock.
   - *Fix:* the tracker and journal name the active pickup or target
     area the moment the objective changes; a count objective shows its
     area on the minimap.
   - *Check:* on every step of the first three main quests and the
     pest quest, the tracker's text matches the live objective within
     1 s of each change, and every count objective has a marked area.

5. **The last two bosses wall a fair player.**
   - *Wrong:* the Pearl Warden (13,481 HP with adds) and Old Hunger
     (17,420 HP, about 130 light hits) beat a level-matched hero on
     almost every recorded try: the fair bot 0 of 8 and 0 of 3, a hand
     player 0 of 6. The two wins needed near-perfect dodging and 10 and
     15 coconuts supplied.
   - *Where:* the Drowned Court and the Throne of Tides.
   - *Fix:* tune HP, damage and recovery around a weapon earned or
     clearly offered on the story route and at most six coconuts a
     fresh run can hold on arrival (the shape of each fight is borrow
     1).
   - *Check:* at the level a fresh run arrives, with the weapon and
     coconut count it holds (log both), the fair bot at skill 0.6 wins
     at least 3 of 4 tries against each boss, each win lasting 90 to
     240 s.

6. **Hits a player cannot answer.**
   - *Wrong:* while the hero is locked seated on the throne, Old
     Hunger's slam lands from out of frame; the Pearl Warden warns of
     strikes from a depth the hero cannot reach in time.
   - *Where:* the Throne of Tides' phase change; the Drowned Court.
   - *Fix:* hand back movement and camera before the first warning at
     the throne; the Warden changes depth only when her next attack is
     telegraphed where the hero can follow, and from either end of the
     arena there is time to reach a safe depth.
   - *Check:* ten throne sittings: no damage taken while seated. Ten
     Warden depth changes in portrait and landscape: each warning and a
     usable escape fit before the hit.

7. **An elite on the first quest's route kills new players.**
   - *Wrong:* Old Pincer (a level-3 elite, 290 HP) sits about 10 m from
     a plank the boat quest sends you to fetch; both fresh runs died to
     him in their first two to five minutes, and his slam reaches
     through bushes. "Lv 3 Old Pincer" shows no con colour readable in
     play.
   - *Where:* the west beach, the first boat quest.
   - *Fix:* move his tidepool at least 40 m from any level 1 to 3
     objective, give it an edge the eye reads (claw-raked sand, a ring
     of shells, a castaway's warning sign), let his slam stop at solid
     cover, and make him read as an elite: a gold-ringed plate, a skull
     and a con colour readable at 20 m.
   - *Check:* two fresh runs at level 1 walk the plank route twice: zero
     deaths to Old Pincer unless the player walks into his marked pool;
     in a still from 30 m he reads as an elite.

8. **Too many attackers at once.**
   - *Wrong:* three crabs attack at once on the meadow stair, gull
     reinforcements pile on from out of the melee plane in the camp
     event, and the Warden plus two adds took 452 HP in about 10 s. Each
     fresh run died about five times in its first 15 minutes.
   - *Where:* the meadow stair, the camp happening, the Drowned Court.
   - *Fix:* at most one foe attacks the hero at a time on the starter
     path (levels 1 to 3) and at most two elsewhere, a boss counting as
     one of the two; the others hold at 6 to 10 m, circling and
     snapping, so the player sees them waiting. Stair packs are two
     crabs, never three. The red edge arc for off-screen attacks shows
     at least 0.6 s before the hit, and real damage lines up with the
     visible warning. The first band still bites a player who stands
     still.
   - *Check:* a bot that logs every attack start over a fresh 15-minute
     run from the beach records at most one attacker at a time at
     levels 1 to 3 and at most two after, and at most two deaths in the
     window.

9. **The Sandpiper runs aground again and again.**
   - *Wrong:* at low tide the boat grounds on sandbars ("the Sandpiper
     is aground; wading out to whistle her off", three times in two
     minutes), beaches by Port Barnacle and sticks on the shoal.
   - *Where:* the camp channel, the Stepping Sands, Gullwing Shoals,
     Port Barnacle's approach.
   - *Fix:* marked sailing lanes between settlements stay deep enough
     at every tide, a "shoal ahead" warning comes before the keel
     touches, and reverse throttle frees a grounded boat.
   - *Check:* sail camp to Port Barnacle to Lighthouse Rock at the
     lowest tide: zero groundings in the lane; a deliberate beaching at
     each landing frees in at most 2 s with no wading.

10. **The hero wedges on shores, stairs and the Deep floor.**
    - *Wrong:* the dock and wade-to-walk joins take several tries, the
      lookout stair's lip drops the hero on a sideways move, shores that
      look walkable need a hop, and the hero wedged behind the camp
      shack, on the Deep floor near the Forge Riser (the bot for 4
      minutes) and in the Shell Dunes pit. The snag audit gives islands
      4 of 6 and the Dry Deep 7 of 9.
    - *Fix:* any step up to 0.5 m and any slope up to 45° walks without
      a jump; every dock and pier has steps or a ladder to the water and
      boards from it in one input; the lookout stair meets its platform
      flush; shores that look walkable are walkable and the rest look
      like cliffs; the wedge spots are opened or blocked off cleanly.
    - *Check:* a bot walks every waymarked route leg, every dock and
      every shore landing both ways, at both tides, with no jump and no
      stall over 5 s; the snag audit gives islands 6 of 6 and the Dry
      Deep 9 of 9.

11. **Screens that break at phone width with a mouse.**
    - *Wrong:* in mouse mode at phone width the dialogue squeezes into
      a one-word column with the quest card over its buttons, the bag's
      right column is clipped ("Driftwood S"), and one hint runs off
      both screen edges.
    - *Where:* Nana's quest offer, the bag, the first hints.
    - *Check:* at 402 px wide in mouse mode, open Nana's offer, the bag
      and each first hint: every choice is clickable, nothing overlaps
      a button, and all text fits the screen.

**The list is done when** a fresh level-1 run, by ordinary inputs with
earned gear and supplies, gets the boat in the first 15 minutes and
follows the story to the "Tide Crown is whole" card with no forged save
and no teleport, logging one death and restart, one save and continue,
and the return to play after Keep exploring.

## Five borrows, ranked

### 1. Bosses you answer, not outlast

W5 6 → 7, M7 5 → 7 (with fixes 5, 6 and 8 and borrow 2), M12 6 → 7,
P7 4 → 7 (with fixes 1, 2 and 5), A5 6 → 7 (with borrow 2).

**Build:** Give the Pearl Warden and Old Hunger each a learned answer,
so the fight is a skill check and not a long trade of hits.

- **A posed punish window,** once per cycle in every phase. The boss
  over-commits and is stuck for 2.5 to 3 s, posed in its body and
  marked by a glow and a word on screen: after a missed lunge the
  Warden buries her snout in the court's sand with her plated gills
  spread ("Beached!"); in the rim phase one of Old Hunger's tentacles
  rears back and catches on the stone rim; after the flood the angler
  turns broadside with its eye exposed after a missed charge, its lure
  dropped low ("Lure low!"). Hits in the window deal about 1.3 times
  the damage and three times the stagger, and a full punish knocks the
  boss down for a moment.
- **Named phases,** two or three per boss, each with a banner name and
  a change you can see (the Warden's plates shed; the arena floods).
- **A breather** between phases: one thing in the arena that heals once
  if the player reaches it, such as a giant clam that opens on the
  court's floor or a spring of fresh water at the throne's foot.
- **Body and floor agree.** Every big swing shows at least 1.4 s of
  body tell (the Warden fans her fins before a lunge), every killing
  blow is on screen 1.4 to 2.2 s before it lands, and the floor
  warning and the body mark the same moment and place. Carry the same
  pose-then-impact rule into the crab's pinch and the gull's dive so a
  player learns it from the start.

*Check:* the fair bot at skill 0.6, with the gear a fresh run holds,
wins at least 3 of 4 tries against each boss in 120 to 240 s; a
careless bot that only attacks and never dodges or uses the window
loses every try; a portrait recording shows a dodge then a punish in
every phase.

**Source:** Cratefall R3 (W5 8, M7 7) and Mossgate R3 (W5 8). The
Crate Titan has three named phases, a planted fist that stays down for
2.6 s glowing amber at x1.3 damage and x3 stagger (a full punish
topples it), a pylon-broken shield and an exposed-core window; a
competent bot won in 221 s with no deaths while a careless one died
five times without moving its bar, every killing blow on screen with a
1.4 to 2.2 s tell. Old Hush adds a rest fire to heal at and fell to
ordinary inputs at level in about 2:36. Notes:
`ZR/cleanroom-cratefall-r3/REVIEW.md` W5, M7;
`ZR/cleanroom-mossgate-r3/REVIEW.md` W5; media:
`showcase-zone-clean-room/docs/media/clips/titan-fist.mp4` (10 s,
README: "the fist planted for 2.6 s").

### 2. Hits with weight

A3 6 → 7, A5 6 → 7 (with borrow 1); M7 holds 7.

**Build:** Make every blow land in the body, not only in the numbers.

- **Hero side.** A short freeze on contact: about 60 ms on a light hit
  and 120 ms on a heavy or a finisher, with a small screen shake on
  heavies only. Light swings lunge up to 1.5 m to close on the target,
  so the blade never cuts empty air at a crab or a gull; a swing that
  truly misses carries on through at speed. The sword's full swing and
  the anchor's slam knock small foes back 1 to 2 m.
- **Foe side.** Each family winds up with its body at the same moment
  as its floor warning or before it: the crab raises both claws, the
  gull pulls up and folds its wings before the dive, the Warden coils.
  Every foe flinches visibly (0.2 to 0.3 s) when hit, takes a stagger
  pose on a heavy, and dies with a beat (a pose and a burst, at least
  0.6 s) before the body goes.

*Check:* in a 10 s clip of a crab fight stepped frame by frame, every
landed hit shows a held frame and a flinch; a heavy moves a crab at
least 1 m; with the floor warnings switched off for a test, a player
can still tell from the body alone when a crab, a gull and the Warden
will strike.

**Source:** Mossgate R3 (A3 7, A5 7), Brasscap R2 (A3 7), Cratefall R3
(A5 7). Mossgate's staff chains and greatsword heavies land with
hitstop, a short hit pause and stagger, and its foes stagger and
circle; Brasscap's knife swings lunge to close distance and impacts
hold a short beat (its weakness, little knockback, is why the knockback
is asked for here); Cratefall's foe families each move their own way
(the mite's gather and leap, the drone's hover and dive). Notes:
`ZR/cleanroom-mossgate-r3/REVIEW.md` A3, A5;
`ZR/cleanroom-brasscap-r2/REVIEW.md` A3; media:
`mossgate-clean-room/docs/media/clips/greatsword.mp4` (6 s, a charged
hit and a whiff in one take), `.../clips/staff-fight.mp4`.

### 3. A camera that pulls in and frames the way

G4 6 → 7, P3 6 → 7, P4 5 → 7 (with fixes 6, 7, 9 and 10 and borrow 2).

**Build:** Nothing the player looks through ever snags, and every road
shows where it goes.

- **Pull in, never clip.** The follow camera eases in before it reaches
  scenery and never sits inside rock, a crate, a palm, a tent, a
  crystal or the hero's head; where it cannot pull in far enough it
  rises over the hero or fades the prop between, and it restores its
  distance smoothly once clear. In a fight it keeps the hero and the
  foe (or its warning) in frame; in talk it frames the speaker's face,
  never the nearest awning; in the Deep it never holds on a rock face
  for more than a second.
- **One framed view per approach.** The camp-to-meadow path, the
  lighthouse climb, the Port Barnacle landing and the Sunken Palace
  approach each get one view at walking or swimming height that shows
  the next landmark. The backs and undersides a player sees on rounding
  the lookout, the quay and the palace columns are finished.
- **A world that gives.** Loose things near the hubs (crates, barrels,
  buoys, floats, hanging nets; at least 30 across the camp, Port
  Barnacle and Lanternroot) move when hit or rolled into and settle
  within 2 s, and never block a path.

*Check:* over a 15-minute fresh run and the late-game saves, frames
with the camera inside a solid: zero. At each of the four approaches,
walk both ways and turn through four headings at close and normal
distance: the next landmark is in frame, with no prop interiors. A 360°
orbit at the camp, the lookout and the throne shows no unfinished
backs. A melee lap at the Maelstrom Keep, the Sunken Palace and the
throne keeps hero and foe in frame throughout.

**Source:** the outside bar; no room reaches 7 on G4 or P4. Wind
Waker's framing, a landmark in view from every road and edge, held in
a 360° orbit; the PS5-feel order for physics, a camera that pulls in
rather than clipping through, then things you hit that move. Closest
room: Cratefall R3 (P4 6: collisions held through long sessions, crates
moved under pushing, debris settles). Notes: `ZR/CATALOGUE.md` G4, P4;
`ZR/cleanroom-cratefall-r3/REVIEW.md` P4.

### 4. The Dry Deep: a light for every place, something on every walk

G2 6 → 7, G5 7 → 8, P2 6 → 7 (and W5's arenas, W9 held at 7 below the
sea).

**Build:** The world under the sea is the zone's signature and its
bluest, emptiest half. Give it the variety the surface has.

- **One light key per place.** No two neighbouring Deep places share a
  key colour: for example the Shell Dunes warm pearl and peach, the
  Bonefields bone-white with a cold green glow, the Emberroot Forge
  orange from its seams, the Stormglass Quarry violet crystal light,
  Glasswater Falls bright cyan, Anglers' Hollow dark with lure-lights.
  Floor and walls take separate values, so forms sit in the light. Each
  place gets one skyline shape of its own (a spine of ribs, a forge
  stack, a crystal spire) tall enough to see from the next place over.
- **Something on every walk.** Between hubs, no stretch of floor longer
  than about 50 m without a thing to notice: a wreck caught on a ridge,
  a shoal under the ceiling, a lit find, a castaway's camp, a view over
  a drop. Lead from Lanternroot toward the Forge Riser with shell lamps
  and hanging root silhouettes. Break the Trench's 240 m descent into
  three readable bands of overhanging shelves with life gathered on
  them, something passed about every 30 m (glowing ledges, a school of
  jellies, a sunken mast to haul along with the harpoon).
- **Dressed arenas.** Admiral Maw's courtyard in the Maelstrom Keep
  gets battered moorings, salt-streaked worked stone, banners and lit
  water walls; the Sunken Palace gets two ranks of carved, coral-grown
  columns and a floor and walls that read apart, so swimmers read at
  fight depth. Keep sightlines and dodge lanes clear.

*Check:* a still at each Deep place, side by side, shows no two
neighbours in one key colour; a timed 15-minute walk across the Deep
from Lanternroot logs a notice at least every 40 s on average and no
gap over 90 s; the Trench descent logs at least eight things passed;
arrival, close and backward stills at the Keep and the Palace in
portrait show a landmark and finished surfaces.

**Source:** Brasscap R2 (G5 8, G3 8): its two underground worlds read
apart by light, the amber lantern cavern and the blue crystal cavern,
under a dark cave light model. Mossgate R3 (G2 7, P2 7, W9 7): dressing
at walking scale repeated across places in one style, and a notice
every 23 to 35 s in both fresh runs. Notes:
`ZR/cleanroom-brasscap-r2/REVIEW.md` G5, G3;
`ZR/cleanroom-mossgate-r3/REVIEW.md` G2, W9; media:
`brasscap-clean-room/docs/media/golden/hollow-d.jpg` beside
`driftwood-clean-room/docs/media/golden/bonefields-d.jpg`,
`mossgate-clean-room/docs/media/zone/hollow-from-above-p.jpg`.

### 5. Starts, stops and hand-ins with weight

A2 6 → 7, A7 6 → 7.

**Build:**

- **The castaway's feet.** A planted first step on a start, a distinct
  brake on a stop and a weight shift on a hard reverse; feet that meet
  the ground on the meadow grade and the camp slope; no height jump
  where the lookout stair meets its deck, and no sideways scoot on
  narrow edges.
- **Givers who work and react.** Nana, Pip and Fitch each get one work
  idle and one hand-in reaction of their own: Nana lowers her kettle
  and beams, Pip straightens the bounty ledger and stamps it, Fitch
  lifts a shutter to check the lamp. In talk they shift weight and
  gesture with the line instead of holding one pose. Givers met later
  get at least the reaction.

*Check:* portrait recordings at normal speed of a start-turn-stop on
the meadow grade and on the lookout stair show planted feet and a
visible brake; an approach and a hand-in for each of the three givers
shows the idle and the reaction, and no two givers share a reaction.

**Source:** Mossgate R3 (A2 7, A7 7) and Cratefall R3 (A2 7).
Mossgate's hero has clear starts and a hard stop at a wall, and Wren
and Teasel change expression and pose at hand-ins while travellers
queue at shops; Cratefall's starts and stops show acceleration and its
climbs are each a distinct motion. Notes:
`ZR/cleanroom-mossgate-r3/REVIEW.md` A2, A7;
`ZR/cleanroom-cratefall-r3/REVIEW.md` A2.

## Projected scores

After the fix-first list and the five borrows. Unchanged criteria keep
their review score.

| Id  | Now | After | Why                                       |
|-----|----:|------:|-------------------------------------------|
| G2  |   6 |     7 | borrow 4: Deep places and arenas dressed  |
| G4  |   6 |     7 | borrow 3: no clipping, framed approaches  |
| G5  |   7 |     8 | borrow 4: a key colour per Deep place     |
| W3  |   7 |     8 | fixes 1-4: the guided path holds          |
| W5  |   6 |     7 | fix 7, borrow 1: no accident, answered    |
| W9  |   6 |     7 | fixes 7-10 cut the deaths and groundings  |
| W10 |   5 |     7 | fixes 1, 3, 7, 9, 10 and borrow 3         |
| M6  |   6 |     7 | fixes 5, 7, 8: an even curve              |
| M7  |   5 |     7 | fixes 6, 8; borrows 1 and 2               |
| M12 |   6 |     7 | a finishable story with fair bosses       |
| A2  |   6 |     7 | borrow 5: starts, stops, feet             |
| A3  |   6 |     7 | borrow 2: hitstop, lunge, knockback       |
| A5  |   6 |     7 | borrows 1, 2: body tells, flinch, deaths  |
| A7  |   6 |     7 | borrow 5: work idles, hand-in reactions   |
| U7  |   7 |     8 | fix 1: the map draws the real route       |
| U9  |   6 |     7 | fixes 1, 4: the tracker names the step    |
| P2  |   6 |     7 | borrow 4: no empty Trench or palace void  |
| P3  |   6 |     7 | borrow 3: finished backs in the orbit     |
| P4  |   5 |     7 | fixes 6, 7, 9, 10; borrows 2, 3           |
| P5  |   6 |     7 | fixes 1-3, 10: no step strands a player   |
| P7  |   4 |     7 | fixes 1, 2, 5: a fresh run to the card    |

| Category   |  Now | After |
|------------|-----:|------:|
| G Graphics | 7.00 |  7.50 |
| W Zone     | 6.92 |  7.33 |
| M MMO      | 7.00 |  7.33 |
| A Animated | 6.50 |  7.00 |
| U UI, HUD  | 7.00 |  7.20 |
| P Polished | 5.67 |  7.00 |
| Overall    | 6.68 |  7.23 |

U4 and P6 stay `?` until a real iPhone. The least certain numbers:
P4 7 (no room has passed 6; it needs zero camera clips, zero snags and
props that react, all at once; at 6, P is 6.83 and the overall 7.20),
W9 7 (re-time two fresh runs after the fixes; the long gaps came from
deaths, walks back and low-tide approaches) and P7 7 (only once a whole
fresh run is recorded to the card).

## Not this round

- Mouse-mode HUD crowding: always-on HP, stacked chips, the always-open
  desktop chat panel (U3, U5).
- Discovery XP that levels the hero before the first kill, and grey "!"
  for low quests (M2).
- Human foes and townsfolk that share the hero's body (A4, A6).
- The harpoon's first-person viewmodel, a plain yellow box (P1, M9).
- Late-game gold with nothing to buy; cheap early fittings (M5).
- Happenings that blur into "reach the pillar before the timer" (W6).
- New sights along the surface crossings between the Stepping Sands,
  Lighthouse Rock and Stiltwick (W9), if the re-timed runs still miss.
- Deep finds the world points at through rumours (W8).
- Slab rock at Port Barnacle and a grey night beach (G2, G3 surface).
- A real-iPhone play for touch feel, frame rate and sound (U4, P6,
  M10).

## Where the drafts differed

- **The attack cap.** Opus made it borrow 1 (with con colours and a
  grey "!"); Codex put it in fix-first. Kept as fix 8: the review names
  the deaths it causes (about five per fresh run, more than two
  attackers in both), and as a fix it frees a slot for A. The elite's
  con colour went into fix 7; the grey "!" went to Not this round.
- **Snags on shores, stairs and the Deep floor.** Opus folded them into
  its camera borrow; Codex listed them as a fix. Kept as fix 10: the bot
  wedged for 4 minutes (P5), which is a broken step, not a polish gap.
- **Camera clipping.** Codex listed it as a fix; Opus made it a borrow.
  Kept as borrow 3, joined with Codex's framed-approach views: it is a
  quality bar with an outside source, and the review scores it under G4
  and P3, not as a lock.
- **The Warden's depth.** Opus put it in its boss borrow; Codex in a
  fix. Kept in fix 6 beside the throne slam: both are hits a player
  cannot answer (M7, P4).
- **Stale tracker text** (Codex only). Kept as fix 4; U9 names all
  three cases.
- **Phone-width screens in mouse mode.** Codex fixed them; Opus left
  them for later. Kept the narrow part as fix 11 (the quest card over
  the dialogue buttons, the clipped bag, a hint off screen: M4, U8,
  U11); the wider HUD crowding stays Not this round.
- **Boss win bar.** Opus asked for 3 of 4 wins in 90 to 240 s; Codex
  for 2 of 3 in 90 to 150 s with at most six coconuts. Kept 3 of 4,
  Codex's coconut cap and his weapon-on-the-route rule, and a 90 to
  240 s window, which the two winning source bosses (221 s, 2:36) sit
  inside.
- **Density.** Codex made surface crossing sights a borrow of their
  own (W9); Opus put "something on every walk" in its Deep borrow.
  Kept Opus's, inside borrow 4: the review's quiet gaps came from
  deaths, walks back and groundings that fixes 7 to 10 remove, and the
  slot buys more on A. The surface sights are Not this round.
- **Hero and NPC motion (A2, A7).** Codex had them; Opus left them for
  later. Kept as borrow 5: A cannot reach 7 unless all four of its 6s
  move, and Opus's borrows left it at 6.75.
- **Deep dressing.** Both drafts had it. Joined Opus's light key per
  place and walk cadence with Codex's Forge lead-in, three Trench bands
  and the palace's columns and value split.
- **Props that react** (neither draft). The merger added one line to
  borrow 3 from the catalogue's P4 outside bar, since Codex projected P4
  7 from the camera alone and the bar asks for things that move.

```json
{"room": "Driftwood", "slug": "driftwood", "author": "merged",
 "review_sha": "dca81c89a4da23c703b4d48c9bb3ecdd11f89099",
 "fix_first": ["No route into the Trench",
               "Throne-socket walk stalls",
               "Required stops out of reach (Dark Lamp ledge, Fitch)",
               "Tracker lags the step",
               "Pearl Warden and Old Hunger wall a fair player",
               "Hits a player cannot answer (throne slam, Warden depth)",
               "Old Pincer on the first quest's route",
               "Too many attackers at once",
               "Sandpiper grounds at low tide",
               "Wedges on shores, stairs and the Deep floor",
               "Phone-width screens break in mouse mode"],
 "borrows": [
  {"title": "Bosses you answer, not outlast",
   "criteria": ["W5", "M7", "M12", "P7", "A5"],
   "source": "Cratefall R3, Mossgate R3"},
  {"title": "Hits with weight",
   "criteria": ["A3", "A5"],
   "source": "Mossgate R3, Brasscap R2, Cratefall R3"},
  {"title": "A camera that pulls in and frames the way",
   "criteria": ["G4", "P3", "P4"], "source": "outside"},
  {"title": "The Dry Deep: a light for every place, something on every walk",
   "criteria": ["G2", "G5", "P2"],
   "source": "Brasscap R2, Mossgate R3"},
  {"title": "Starts, stops and hand-ins with weight",
   "criteria": ["A2", "A7"], "source": "Mossgate R3, Cratefall R3"}],
 "projected": {"G": 7.5, "W": 7.33, "M": 7.33, "A": 7.0, "U": 7.2,
               "P": 7.0}}
```
