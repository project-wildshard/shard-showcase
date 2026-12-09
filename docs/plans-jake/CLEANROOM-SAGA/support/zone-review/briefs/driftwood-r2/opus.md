# Round 2 brief: Driftwood Isle (clean room)

> Written by: Claude (Opus 5.5, author tag `opus`)

- **Room:** Driftwood Isle (`driftwood`), repo
  `~/projects/game-demos/driftwood-clean-room`
- **Round:** 2, after the V2 remaster; built from a fresh review
- **Review:** `ZR/cleanroom-driftwood-r2/REVIEW.md`, SHA
  `dca81c89a4da23c703b4d48c9bb3ecdd11f89099`, merged 2026-12-08
- **Overall:** 6.68 (2 `?`: U4, P6)
- **Categories:** G 7.00, W 6.92, M 7.00, A 6.50, U 7.00, P 5.67
- **Weakest categories:** P Polished (5.67), A Animated (6.50), W Zone
  (6.92). Weakest criteria: P7 4, W10 5, M7 5, P4 5, then the 6s: G2,
  G4, W5, W9, M2, M6, M12, A2, A3, A5, A7, U3, U9, P2, P3, P5.
- **Author:** opus
- **Date:** 2026-12-08

`ZR` is `docs/plans-jake/CLEANROOM-SAGA/support/zone-review` in
shard-showcase.

## The round-1 brief: what is still open

Read after the review, only to say what carried over. Of its fix-first
list, the shop, the loading screen, the desktop aim toggle and the chat
are done (M4 8, U2 8, M9 8, U10 7). Still open: Keeper Fitch (now
waiting on the cottage roof with no prompt) and the lookout stair
(several tries for both reviewers). Of its five borrows, sailors and
happenings (M1 8, W11 8) and the Sandpiper fittings (M5 7) landed; the
quiet touch HUD landed but the mouse-mode HUD did not (U3 6). Two are
still the biggest lifts and come back below in a new shape: **fair
fights** (the edge arc and telegraphs landed; the two-attacker cap did
not hold, M7 5) and **routes and a camera that never snag** (G4 6, P4 5,
W10 5).

## Fix first

Everything here is broken in play today. Do it all before any borrow.

1. **No route into the Trench.**
   - *Wrong:* in the main quest's dive into the Trench (The Drowned
     Court), the objective sits below the Dry Deep floor with nothing
     to walk. The zone map draws a straight line across the floor from
     the Emberroot Forge to the Court, where no path exists, and the
     tracker gives no leg. The only way in is to sail back up, find a
     spot on the open sea nobody points to, and dive about 240 m.
   - *Where:* the step after the Forge, on the Deep floor.
   - *Fix:* either a real way down from the Deep floor (a breach into
     the Trench mouth, walked or ridden) or a told leg: "Surface and
     dive at the Drowned Court buoy", with a buoy or light on the sea
     at the dive point, the map's route drawn through the surface, and
     a tracker leg for each part.
   - *Check:* from the step's start on the Deep floor, a player who
     only follows the tracker legs reaches the Trench entry in under 4
     minutes with no teleport, and the room's input-only story bot
     does the same from the level-16 save.

2. **The walk to the throne sockets stalls.**
   - *Wrong:* setting the Tide Crown's pieces needs a walk onto the
     dais that stalled for the story bot and for two approaches by
     hand; it had to be staged.
   - *Where:* the Throne of Tides, the last quest step before Old
     Hunger.
   - *Check:* from the arena's entrance, the bot and a hand player
     reach every socket's prompt on the first approach, each prompt
     shows within 2 m, and nothing on the dais steps stops the hero
     for more than a second.

3. **Required stops out of reach.**
   - *Wrong:* at Lighthouse Rock the step's marker (The Dark Lamp)
     stands on a ledge above a rock face; the bot could not leave the
     face for 4 minutes. Keeper Fitch waits on the cottage roof, 36 m
     up, with no talk prompt until he goes back to his post.
   - *Where:* the lighthouse leg of the early main quest.
   - *Fix:* every quest marker and every giver a step needs stands on
     ground the hero can walk to from the previous leg, and a giver
     who wanders keeps a talk prompt wherever he stands.
   - *Check:* a bot walks to the target of every main and side quest
     step, from the step before, with no teleport: zero unreachable
     targets, and Fitch answers within 2 s of a prompt at any point of
     his round.

4. **The last two bosses wall a fair player.**
   - *Wrong:* the Pearl Warden (13,481 HP with adds) and Old Hunger
     (17,420 HP, about 130 light hits) beat a level-matched hero on
     almost every recorded try: the room's fair bot 0 of 8 and 0 of 3,
     a hand player 0 of 6. The two wins needed near-perfect bot
     dodging and 10 and 15 coconuts supplied.
   - *Where:* the Drowned Court and the Throne of Tides.
   - *Fix:* tune HP, damage and the coconut supply so a fresh run's
     hero can win at level (the shape of each fight is borrow 2).
   - *Check:* at the level a fresh run arrives, with the weapon and
     the coconut count a fresh run holds on arrival (log both), the
     room's fair bot at skill 0.6 wins at least 3 of 4 against each,
     and each win lasts 90 to 240 s.

5. **Old Hunger hits a hero held on the throne.**
   - *Wrong:* while the hero is locked seated on the throne, Old
     Hunger's slam lands from out of frame.
   - *Where:* the Throne of Tides, Old Hunger's phase change.
   - *Check:* ten throne sittings: no damage taken while seated, or
     every hit that can land is telegraphed in frame at least 1 s
     before.

6. **The Sandpiper runs aground again and again.**
   - *Wrong:* at low tide the boat grounds on sandbars ("the Sandpiper
     is aground; wading out to whistle her off", three times in two
     minutes), beaches by Port Barnacle and sticks on the shoal.
   - *Where:* the camp channel, Gullwing Shoals, Port Barnacle's
     approach.
   - *Fix:* the sailing lanes between settlements stay deep enough at
     every tide, a "shoal ahead" warning comes before the keel touches,
     and reverse throttle frees a grounded boat.
   - *Check:* sail camp to Port Barnacle to Lighthouse Rock at the
     lowest tide: zero groundings on the lane; a deliberate beaching
     frees in at most 2 s with no wading.

7. **An elite on the first quest's route kills new players.**
   - *Wrong:* Old Pincer (a level-3 elite, 290 HP) sits about 10 m
     from a plank the boat quest sends you to fetch; both fresh runs
     died to him in their first two to five minutes, and his slam
     reaches through bushes. With packs of three crabs on the stair,
     each fresh run died about five times in 15 minutes.
   - *Where:* the west beach, the first boat quest.
   - *Fix:* move his tidepool at least 40 m from any level 1 to 3
     objective, give it an edge the eye reads (claw-raked sand, a ring
     of shells, a warning sign by a castaway), and let his slam stop
     at solid cover.
   - *Check:* two fresh runs to the first sail: zero deaths to Old
     Pincer unless the player walks into his marked pool; at most two
     deaths in the first 15 minutes.

## Five borrows, ranked

### 1. Fair fights: two at a time, the rest wait their turn

Lifts M7 5 → 7, M6 6 → 7, M2 6 → 7 (W1 and W4 hold their 7 with fewer
deaths).

**Build:** At most two foes attack the hero at once, and only one while
the hero is level 1 to 3. The others hold at 6 to 10 m, circling,
snapping claws, pacing, so the player sees them waiting. A boss counts
as one of the two: while the Pearl Warden is attacking, at most one of
her adds may. Keep the red edge arc for attacks from off screen, and
show it at least 0.6 s before the hit. Make danger readable before a
fight starts: a foe's level dot and nameplate take con colours a player
can read at 20 m (grey, green, yellow, orange, red), an elite wears a
gold-ringed plate and a skull, and a quest giver whose quest is below
the hero's level shows a grey "!". Crab packs on the meadow stair are
two crabs, never three. The first band should still bite a player who
stands still, but not kill one who fights back.

*Check:* a bot that logs every attack start over a fresh 15-minute run
from the beach records at most one attacker at a time at levels 1 to
3, and at most two after; at most two deaths in that window; an elite
reads as an elite (gold ring, skull, con colour) in a still taken from
30 m.

**Source:** Cratefall R3 (M7 7, the only room at 7). Its game lets one
band-1 camp robot and at most two outdoor robots attack at once, bosses
aside, and the merge measured never more than one attacker at level 1;
red edge arcs warn of off-screen hits, and elites hold the band gates
as soft gates. Its weakness is the reverse of Driftwood's (the first
band has no bite for a player who fights back), so keep the bite for
one who stands still. Note: `ZR/cleanroom-cratefall-r3/REVIEW.md`, M7;
media: `showcase-zone-clean-room/docs/media/combat/telegraph-p.jpg`.

### 2. Bosses you answer, not outlast

Lifts W5 6 → 8, M12 6 → 7, P7 4 → 7 (with fix-first items 1, 2, 4
and 5).

**Build:** Give the Pearl Warden and Old Hunger each one named answer,
a window the player learns and then uses, so the fight is a skill check
and not a long trade of hits. The shapes:

- **A punish window.** Once per cycle the boss over-commits and is
  stuck for about 2.5 s, marked by a glow and a word on screen
  ("Beached!" when the Warden's lunge buries her snout in the court's
  sand; "Lure low!" when Old Hunger drops his lure to the throne's
  rim). Hits in the window deal about 1.3 times the damage and three
  times the stagger, and a full punish knocks the boss down for a
  moment.
- **Named phases.** Two or three per boss, each with a banner name and
  a change you can see (the Warden's plates shed; the arena floods).
- **A breather.** Between phases, one thing in the arena that heals
  once if the player reaches it: a giant clam that opens on the
  court's floor, a spring of fresh water at the throne's foot. It
  marks the end of a phase and gives the player a beat.
- **Fight at the hero's height.** The Warden changes depth only when
  her next attack is telegraphed where the hero can follow; she never
  strikes from a depth the hero cannot reach in time.

Every killing blow is telegraphed on screen 1.4 to 2.2 s before it
lands. Aim for a fight of 2 to 4 minutes for a player who uses the
windows.

*Check:* the room's fair bot at skill 0.6, at the level and with the
gear a fresh run holds, wins at least 3 of 4 tries against each boss
in 120 to 240 s; a careless bot that only attacks and never uses the
window or dodges loses every try; then a fresh run from the beach
reaches the "Tide Crown is whole" card with no forged save.

**Source:** Cratefall R3 (W5 8) and Mossgate R3 (W5 8). Cratefall's
final boss has three named phases, a planted fist that stays down for
2.6 s at x1.3 damage and x3 stagger (a full punish topples it), a
shield broken by a pylon and an exposed-core window: a competent bot
won in 221 s with no deaths while a careless one died five times
without moving its bar, every killing blow on screen with a 1.4 to
2.2 s tell. Mossgate's final boss adds a rest fire in the arena to
heal at, and fell to ordinary inputs at level in about 2:36. Notes:
`ZR/cleanroom-cratefall-r3/REVIEW.md` W5, `ZR/cleanroom-mossgate-r3/
REVIEW.md` W5; media: `showcase-zone-clean-room/docs/media/clips/
titan-fist.mp4` (10 s).

### 3. A camera that pulls in and edges that hold

Lifts G4 6 → 7, P4 5 → 6, W10 5 → 7 (with fix-first items 1, 3 and
6), P3 6 → 7.

**Build:** Two halves, one rule: nothing the player walks or looks
through ever snags.

- **Camera.** The follow camera pulls in before it reaches scenery and
  never sits inside rock, a crate, a palm, a tent or the hero's head.
  When it cannot pull in far enough, it rises over the hero or fades
  the prop between. In a fight it keeps the hero and the foe in frame;
  in talk it frames the speaker's face, never the nearest awning. In
  the Deep it never holds on a rock face for more than a second.
- **Edges and joins.** Any step up to 0.5 m and any slope up to 45°
  walks without a jump. Every dock and pier has steps or a ladder down
  to the water and boards from the water in one input. The lookout
  stair meets its platform flush. Shores that look walkable are
  walkable; the rest look like cliffs. The places the hero wedged
  (behind the camp shack, the Deep floor near the Forge Riser, the
  Shell Dunes canyon) are opened or blocked off cleanly.

*Check:* over a 15-minute fresh run and the late-game saves, a count
of frames with the camera inside a solid is zero; a bot walks every
waymarked route leg, every dock and every shore landing with no jump
and no stall over 5 s; the room's snag audit scores islands 6 of 6 and
the Dry Deep 9 of 9; a 360° orbit at the camp, the lookout and the
throne shows no prop interiors.

**Source:** the outside bar (no room reaches 7 on G4, W10 or P4).
Breath of the Wild's rule: things you walk on never snag, and the
camera pulls in rather than clipping through; Wind Waker's framing
from every road and edge. Closest room: Cratefall R3 (P4 6, W10 6),
whose bot walked every leg asked of it without sticking and whose
collisions held through long sessions. Notes: `ZR/CATALOGUE.md` G4,
W10, P4; `ZR/cleanroom-cratefall-r3/REVIEW.md` W10, P4.

### 4. Hits with weight

Lifts A3 6 → 7, A5 6 → 7 (and M7 holds its 7).

**Build:** Make every blow land in the body, not only in the numbers.

- **Hero side.** A short freeze on contact: about 60 ms on a light hit,
  120 ms on a heavy or a finisher, with a small screen shake on heavies
  only. Light swings lunge up to 1.5 m to close on the target so the
  blade never cuts empty air at a crab or a gull. The sword's full
  swing and the anchor's slam knock small foes back 1 to 2 m.
- **Foe side.** Each family winds up with its body at the same moment
  as its floor telegraph or before it: the crab raises both claws, the
  gull pulls up and folds its wings before the dive, the Warden coils.
  A hit makes a visible flinch (0.2 to 0.3 s) on every foe, a stagger
  pose on a heavy, and a death has a beat (a pose and a burst, at least
  0.6 s) before the body goes.

*Check:* in a 10 s clip of a crab fight, stepped frame by frame, every
landed hit shows a held frame and a flinch; a heavy moves a crab at
least 1 m; with the floor telegraphs switched off for a test, a player
can still read when a crab, a gull and the Warden will strike from the
body alone.

**Source:** Mossgate R3 (A3 7, A5 7) and Brasscap R2 (A3 7). Mossgate's
staff chains and greatsword heavies land with hitstop, shake and a red
hurt edge, and foes stagger and circle; Brasscap's knife swings lunge
to close distance and impacts hold a short beat. Cratefall R3 (A5 7)
shows foe movement families: the mite's gather and leap, the drone's
hover and dive. Notes: `ZR/cleanroom-mossgate-r3/REVIEW.md` A3, A5;
`ZR/cleanroom-brasscap-r2/REVIEW.md` A3; media:
`mossgate-clean-room/docs/media/clips/staff-fight.mp4` (7 s),
`mossgate-clean-room/docs/media/clips/greatsword.mp4` (6 s).

### 5. The Dry Deep: a light for every place, something on every walk

Lifts G2 6 → 7, P2 6 → 7, W9 6 → 7 (and W5's arenas, G5 7 → 8 on the
side).

**Build:** The world under the sea is the zone's signature and its
bluest, emptiest half. Give it the same variety the surface has.

- **One light key per place.** No two neighbouring Deep places share a
  key colour. For example: the Shell Dunes warm pearl and peach, the
  Bonefields bone-white with a cold green glow, the Emberroot Forge
  orange from its seams, the Stormglass Quarry violet crystal light,
  Glasswater Falls bright cyan, Anglers' Hollow dark with lure-lights.
  Each place gets one shape of its own on the skyline (a spine of ribs,
  a forge stack, a crystal spire) tall enough to see from the next
  place over.
- **Something on every walk.** Between hubs, no stretch of floor longer
  than about 50 m without a thing to notice: a wreck caught on a ridge,
  a shoal of fish under the ceiling, a lit find, a castaway's camp, a
  vista over a drop. The Trench's 240 m descent passes something every
  30 m or so (ledges with glow, a school of jellies, a sunken mast to
  haul along with the harpoon).
- **Finds the world points at.** In Lanternroot, folk name places in
  rumours ("the drowned bell under the Fleet's third mast"); the
  journal records the rumour; the spot shows a light or a sign from
  30 m.
- **Dressed arenas.** Admiral Maw's courtyard inside the Maelstrom Keep
  and the Sunken Palace get worked stone, banners, wreckage and lit
  water walls, not plain tiled walls and slabs on a void.

*Check:* a still at each Deep place, side by side, shows no two
neighbours in the same key colour; a timed 15-minute walk across the Deep from
Lanternroot logs a notice at least every 40 s and no gap over 90 s; the
Trench descent logs at least eight things passed; a hand player finds a
rumoured spot from the rumour alone.

**Source:** Brasscap R2 (G5 8, G3 8): its two underground worlds read
apart by light, the amber lantern cavern and the blue crystal cavern,
each lit its own way by a dark cave light model. Pine Hollow R2 (W8 8)
for finds a rumour names and the journal records; Mossgate R3 (W9 7)
for the cadence, a notice every 23 to 35 s in both fresh runs. Notes:
`ZR/cleanroom-brasscap-r2/REVIEW.md` G5, G3;
`ZR/cleanroom-pine-hollow-r2/REVIEW.md` W8; media:
`brasscap-clean-room/docs/media/golden/hollow-d.jpg` beside
`driftwood-clean-room/docs/media/golden/bonefields-d.jpg`.

## Projected scores

After the fix-first list and the five borrows. Unchanged criteria keep
their review score.

| Id  | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G2  |   6 |     7 | borrow 5: Deep places dressed and lit       |
| G4  |   6 |     7 | borrow 3: camera never inside scenery       |
| G5  |   7 |     8 | borrow 5: a key colour per Deep place       |
| W3  |   7 |     8 | fixes 1-3: the guided path holds            |
| W5  |   6 |     8 | fix 7, borrow 2: no accident, answered      |
| W9  |   6 |     7 | borrow 5: the Deep walks have notices       |
| W10 |   5 |     7 | fixes 1, 3, 6 and borrow 3                  |
| M2  |   6 |     7 | borrow 1: con colours, grey "!"             |
| M6  |   6 |     7 | fix 4, 7 and borrow 1: an even curve        |
| M7  |   5 |     7 | borrow 1, 4; fix 5                          |
| M12 |   6 |     7 | a finishable story with fair bosses         |
| A3  |   6 |     7 | borrow 4: hitstop, lunge, knockback         |
| A5  |   6 |     7 | borrow 4: body windups, flinch, deaths      |
| U7  |   7 |     8 | fix 1: the map draws the real Trench route  |
| U9  |   6 |     7 | fix 1: a tracker leg for every step         |
| P2  |   6 |     7 | borrow 5: no empty Trench or palace void    |
| P3  |   6 |     7 | borrow 3: no prop interiors in the orbit    |
| P4  |   5 |     6 | fix 5, 6 and borrow 3                       |
| P5  |   6 |     7 | fixes 1-3: no step strands a player         |
| P7  |   4 |     7 | fixes 1, 2, 4; borrow 2: fresh run to card  |

| Category   |  Now | After |
|------------|-----:|------:|
| G Graphics | 7.00 |  7.50 |
| W Zone     | 6.92 |  7.42 |
| M MMO      | 7.00 |  7.42 |
| A Animated | 6.50 |  6.75 |
| U UI, HUD  | 7.00 |  7.20 |
| P Polished | 5.67 |  6.83 |
| Overall    | 6.68 |  7.19 |

U4 and P6 stay `?` until a real iPhone. A and P stay under 7: A2 and A7
(hero starts and stops, NPC talk motion) are untouched here, and P4
reaches only 6, where no room has passed it.

## Not this round

- Mouse-mode HUD at phone width and on desktop: always-on HP, stacked
  chips, the always-open chat panel, clipped bag and dialogue (U3, U5,
  U8, M4).
- Hero starts, stops and feet on slopes (A2).
- NPC talk motion and reactions at hand-ins (A7).
- Human foes and sailors that share the hero's body (A4, A6).
- The harpoon's first-person viewmodel, a plain yellow box (P1, M9).
- Discovery XP that levels the hero before the first kill (M2).
- Late-game gold with nothing to buy at 2,793 sand dollars (M5).
- Happenings that blur into "reach the pillar before the timer" (W6).
- The surface sea, rock and texture gap points in the room's own look
  list (G2, G3).
- A real-iPhone play for touch feel, frame rate and sound (U4, P6,
  M10).

```json
{"room": "Driftwood Isle", "slug": "driftwood", "author": "opus",
 "review_sha": "dca81c89a4da23c703b4d48c9bb3ecdd11f89099",
 "fix_first": ["No route into the Trench",
               "Throne-socket walk stalls",
               "Required stops out of reach (Dark Lamp ledge, Fitch)",
               "Pearl Warden and Old Hunger wall a fair player",
               "Old Hunger hits a hero held on the throne",
               "Sandpiper grounds at low tide",
               "Old Pincer on the first quest's route"],
 "borrows": [
  {"title": "Fair fights: two at a time, the rest wait their turn",
   "criteria": ["M7", "M6", "M2"], "source": "Cratefall R3"},
  {"title": "Bosses you answer, not outlast",
   "criteria": ["W5", "M12", "P7"],
   "source": "Cratefall R3, Mossgate R3"},
  {"title": "A camera that pulls in and edges that hold",
   "criteria": ["G4", "P4", "W10", "P3"], "source": "outside"},
  {"title": "Hits with weight",
   "criteria": ["A3", "A5"], "source": "Mossgate R3, Brasscap R2"},
  {"title": "The Dry Deep: a light for every place, something on every walk",
   "criteria": ["G2", "P2", "W9"],
   "source": "Brasscap R2, Pine Hollow R2, Mossgate R3"}],
 "projected": {"G": 7.5, "W": 7.42, "M": 7.42, "A": 6.75, "U": 7.2,
               "P": 6.83}}
```
