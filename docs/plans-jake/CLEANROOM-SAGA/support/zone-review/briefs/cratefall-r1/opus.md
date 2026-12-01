# Cratefall, round-1 brief (opus draft)

> Written by: Claude (Opus 5.5), author tag `opus`, 2026-12-01.

| Field        | Value                                                 |
|--------------|-------------------------------------------------------|
| Room         | Cratefall: The Proving Yard                           |
| Slug         | `cratefall`                                           |
| Review SHA   | 26d30fcb348449077632d7ba2daedcae1879bcee (room)       |
| Review file  | `cleanroom-cratefall/REVIEW.md` at dbe62494           |
| Overall      | 7.07 / 10, 2 criteria `?` (U4, P6)                    |
| Categories   | G 7.67, W 7.42, M 7.17, A 6.88, U 6.80, P 6.50        |
| Weakest      | P 6.50, U 6.80, A 6.88 (all under 7)                  |
| Under 7      | U3 5, U11 5; W9, W10, M2, M7, A2, A7, U6, P3, P4, P7  |
|              | at 6                                                  |
| Author       | opus                                                  |
| Date         | 2026-12-01                                            |

The room has moved on since the review (its head is now 7b216f4,
2026-12-01). Re-check each fix-first item against the current build
before fixing it; some may already be gone.

Cratefall is the best room in the set, so most of its gaps have no
better room to copy. Where it is already best and still under 7 (W9,
W10, M7, A7, U3, P4), the borrows below aim at the outside bar. Where
another room is level with it or ahead (M2, U6, U11, P7), they borrow
that room's shape.

## 1. Fix first

Everything here is broken or unfair today. Fix all of it before the
borrows. Each item is in words only; the check is what proves it.

1. **The camera ends up inside rock and loses the hero.** The follow
   camera ends up inside the crags in Rivet Row (mid-fight, so the fight
   is played blind), in the bend of the Rock's squeeze cave, inside the
   weapons stall, against the container walls in Pallet Docks and
   between the Crate Titan's legs. Give the camera a spring arm that
   pulls in toward the hero before it would pass through anything solid,
   and fades thin props it cannot avoid. *Check:* a bot stands at each
   of those five places and turns the camera through eight headings. In
   all 40 frames the hero is on screen and at least half of the hero's
   body is visible, and no frame is more than half filled by one wall or
   rock face.
2. **A frame-rate counter shows to every player.** A green FPS number
   sits beside the minimap on a fresh save, in every layout. Make it
   off by default and reachable only from the developer mode.
   *Check:* a fresh save in phone portrait, phone landscape and
   desktop shows no frame-rate number anywhere, before and after
   opening settings.
3. **Fights pile three, four or more robots on you.** The first
   gate road, the gate camp, the supply-drop guards with a camp
   beside them, and Foreman Unit 7 with his sentries all put more
   than two attackers on Rook at once; the first gate approach
   ends in a death. Give ordinary robots two attack tokens: at most
   two may wind up or strike at Rook at any moment, and the rest
   circle at 6 to 8 m, posture and wait their turn. An elite or a
   boss holds one token of its own.
   *Check:* a bot fights each of those four set-ups three times and
   logs every wind-up. The count of robots winding up or striking at
   Rook at once never goes above two in any of the twelve fights.
4. **The first exchange with an elite kills before you can learn
   it.** Shift Boss Slag downed a level-12 Rook in the first exchange
   after Rook had done about 9 % of its health, and the gate elite on
   the first band's road does the same to a newcomer. Each gate elite
   opens with its signature move, telegraphed for at least a second,
   and its first full combo leaves an at-band hero at full health
   standing.
   *Check:* for every gate elite, a bot at the band's top level and
   full health takes the opening combo without dodging and is still
   up with at least a quarter of its health.
5. **Foreman Unit 7 pulls into a live sentry camp.** In two test runs
   out of two, the elite fight merged with the Arc Sentry camp beside
   it. Give the elite its own ground: no ordinary camp within 30 m of
   where its fight starts, or the camp leashes off when the elite
   engages. *Check:* engaging the Foreman ten times never pulls a sentry
   into the fight.
6. **The quest tracker jumps to the newest quest and once went
   blank.** Odell hands First Day on the Yard and The Grand Tour
   together; the tracker follows The Grand Tour, 183 m the other way.
   On the walk back it once showed nothing. Keep the tracked quest
   when a new one is accepted (the main line wins if nothing was
   tracked), and never leave the tracker empty while any quest is
   active.
   *Check:* accept both of Odell's jobs on a fresh save; the tracker
   still shows First Day on the Yard. Walk the whole of that job and
   back; the tracker is never blank.
7. **Bounties pay themselves while saying "Ready at the board".**
   Three bounties paid out mid-fight while the text pointed at the
   Tallyline Post board. Choose one: pay on the spot and say "paid",
   or hold the payout for the board. Words and behaviour must agree.
   *Check:* finish a bounty in the field; the text names what
   actually happens, and the scrip count changes only when it says
   it will.
8. **Waste Not completes the moment it is taken.** Salvage already
   in the pack finishes it on accept. Count only salvage gathered
   after accepting, or show it as already done before the offer.
   *Check:* with ten salvage in the pack, accept Waste Not; its
   counter starts at zero.
9. **Stale timers and badges stay on the HUD.** The Lock-up Puzzle
   timer stays up after you leave the course (it was still showing
   inside the Rock's cave), and "Tuning found, 2 waiting" sat on the
   HUD for more than ten minutes without saying what to do. A course
   timer leaves within 3 s of leaving its course. Any badge says the
   action in its own words ("Fit it at the tinker") and goes when
   the player has seen it in the panel or after 60 s.
   *Check:* start the Lock-up Puzzle and walk 30 m away: the timer is
   gone within 3 s. Pick up a tuning: its badge names what to do and
   is gone 60 s later.
10. **Text prints over text.** "OUT OF TIME" printed over "BROKEN" in
    the vault, and "GOLD CRATE" and "SET COMPLETE" landed under the
    Tuning badge. No two HUD text items may overlap.
    *Check:* a 15-minute fresh-save session logs the screen box of
    every HUD text item each second; no two boxes intersect in any
    sample.
11. **The band gates can be walked round at level 1.** The room's own
    test notes say the band gates can be bypassed. Each gate holds
    until its level is reached: walls, cliffs or rails close every way
    round.
    *Check:* a level-1 bot tries every route past each gate (the road
    and both flanks) and none reaches the band beyond.
12. **Falls through the vault floor are caught, not cured.** A safety
    net catches falls through the Training Vault's floor, but the
    cause is not known. Find the hole and close it.
    *Check:* fifty bot runs through all four vault rooms log no
    safety-net catch.
13. **A split frame on desktop aim (re-check).** One desktop frame
    on entering aim was half first-person bow, half third-person
    plaza. It may be a capture caught mid-change. Settle it.
    *Check:* record ten right-click aims on desktop at 60 frames a
    second; no frame shows two views at once.

## 2. Five borrows, ranked

### Borrow 1: A HUD that goes quiet, and a day that ebbs

Lifts U3 5 → 7, U11 5 → 7 (with fix-first 2), U10 7 → 8, W9 6 → 7,
M12 7 → 8 (with fix-first 1 and 3). M1 holds at 8.

**Build.** Today a fresh save prints about sixteen HUD lines a minute,
seven of them chat, and the longest quiet is 17 s. Make the yard's HUD
speak only when something changes, and let the first quarter hour
breathe between its big beats.

- **At rest.** After 8 s with nothing changing, a player who is not
  in a fight sees only: the minimap with the place name, one chip
  under it, the chat icon, the menu glyph and (on touch) the stick and
  the action cluster. Health and energy hide when full and out of a
  fight for 4 s; they come back on any damage, any fight or any
  spend. The streak meter shows only in a fight.
- **One chip under the minimap.** It holds one line: the tracked
  step and its count ("Break 5 Crate Mites 2/5"). Any activity takes
  the chip over while it runs (a supply-drop countdown, a course
  timer, a channel, a storm-beacon count) and hands it back when it
  ends. Counts show minutes until the last 30 s; only then seconds.
  The quest's title shows for 8 s when it changes, then folds away.
- **One toast slot.** One line, 2.5 s, in the top band of the screen
  (above 22 % of the height), never between 30 and 70 % of the width
  and 22 and 75 % of the height. Toasts queue; three waiting fold
  into one. Loot is one summary toast when the fight ends ("+52
  scrip, 3 parts, 1 cog"), never a line per pickup.
- **Chat lives behind its icon.** No chat lines are printed on the
  HUD. The badge counts only lines that matter to the player (a
  reply, a "grats" on their level, a call about a happening near
  them) and clears when chat is opened, so it is a number, never a
  steady "9+". Out of a happening, zone chat runs at about two lines
  a minute; around a supply drop, a night elite or a level-up it
  bursts to four to six lines and settles again. No line repeats in
  a 60-minute session. The Group and Trade quick replies either do
  what they say or are not offered.
- **Hints, one at a time.** At most one hint on screen, at most one
  every 45 s in the first ten minutes, each once ever. A hint the
  player has already acted on is dropped unshown. Words follow the
  last input used: thumbs on touch, keys and mouse on desktop.
- **The day ebbs.** In the first 15 minutes, set pieces (the first
  supply drop, its reclaim, a second drop, the night shift clocking
  on, a night elite sighted) are at least 5 minutes apart, and each
  is followed by 60 to 90 s in which nothing new is announced: the
  walk back from a drop is quiet. A second drop is not called until
  5 minutes after the first one ends, and the night shift never
  clocks on within 2 minutes of a drop.
- **Desktop follows the same rules.** The tracker and the chat window
  fade to their headers after 8 s with nothing new; no HUD text is
  smaller than 13 px at 1440 x 900.

*Check.* A bot plays a fresh save for 15 game minutes in phone
portrait and logs every HUD text line with its game time:

- no more than four HUD text lines a minute on average, counting
  toasts, chat previews, loot and hints (combat numbers excluded);
- at least three windows of 45 s or more with no new HUD text;
- a new thing to see or hear about (a place, an NPC, an event, a
  sighting, a reveal) every 20 to 40 s at the median;
- set pieces at least 5 minutes apart;
- a rest frame (town, 10 s idle, full health) at all three layouts
  shows no more than the items listed under "At rest", and nothing
  in the middle box;
- the chat badge reads under 5 at the 15-minute mark, and no hint
  fired twice.

**Source.** The outside bar for U3: Jake's own HUD rulings (nothing
permanent and busy; one chip under the minimap that an activity takes
over; one toast slot for 2.5 s; HP only in combat; chat as an icon
with a badge), with Genshin's phone HUD as the picture of how little
shows at rest. Closest in the set: Driftwood (engine), U3 5,
`ZR/wildshard-driftwood/REVIEW.md` U3: "Exploring shows a minimap, one
quest chip and a coin count; VITALS appears only in combat". Hints
from Brasscap (U11 7), `ZR/cleanroom-brasscap/REVIEW.md` U11: "Hints
come once, in context, and match the device". The ebb from W9's
outside bar (GW2 §4.4: a notice every 20 to 40 s, a set piece every 5
to 15 min) and its closest room, Brasscap: "It ebbs: menus and the
fence are calm, then a camp, then a race or the wire." Cratefall's own
noise is in its `docs/media/hud/busy-fight.jpg`.

### Borrow 2: A guide that follows the road, and walks that never snag

Lifts W10 6 → 8 (with fix-first 11), U9 7 → 8 (with fix-first 6),
U6 6 → 7, P4 6 → 7 (with fix-first 1).

**Build.** The guide line and the quest arrow run straight through
fences, buildings and course walls, and the walks snag. Make the way
to the next step a route a player can follow without thinking, and
make every waymarked route clean.

- **The guide follows the walk.** The guide line on the ground runs
  along the roads and paths a player can actually walk, round
  buildings, through gates and over the bridges, to the tracked
  step. The distance shown is the walking distance. Leaving the line
  re-routes it within a second. A small chevron marks each turn on
  the route within 30 m ahead.
- **The same route on both maps.** The minimap draws the route as a
  dotted line and the zone map draws it end to end, so a glance at
  the minimap says which side of town or which gate the next step
  lies through. Tapping the minimap opens the zone map centred on
  the route.
- **The minimap works indoors and up close.** Inside the Training
  Vault, the Titan's hall and the caves, the minimap draws the
  room's plan and the exits instead of a black disc. In portrait it
  zooms in by itself when the next point is within 40 m, so close-set
  points pull apart.
- **No snags on a waymarked route.** Fix every snag the yard has: the
  fence on the path to the weapon range, the Blast Wall where players
  cut across, the signal post that catches the hero, the boulder in
  Plumb Heights that wedges Rook, the narrow container alleys of
  Pallet Docks, the Physics Yard's blocked rear and the Rock's bend.
  Each gets a gap, a step, a ramp, a slimmer collider, or a route
  that goes round it.
- **Walls read as walls, exits as exits.** A barrier that is not a
  way out looks closed from 20 m (a fence with a sign, a solid
  hoarding), and every course has its way out marked with the same
  gate sign as its way in.
- **Edges hold.** Wherever a road or a waymarked path runs beside a
  drop that would hurt or kill, a rail, a wall or a crate stack
  closes it.

*Check.* A bot follows the guide line from Brasswick's clock plaza to
every quest step of the main line, to each outpost, to each band's
camps and to each of the west courses, at a run and at a sprint:

- zero stuck events on any route (speed under 0.5 m/s for over a
  second while the stick is held);
- the walked path never leaves the guide line by more than 4 m, and
  the shown distance is within 10 % of the distance walked;
- in the Training Vault and the Titan's hall the minimap shows the
  room's walls and exits;
- the seven snag spots named above are each walked through ten
  times without a stuck event;
- with a step tracked on the far side of town, a minimap frame
  shows the dotted route leaving by the right gate.

**Source.** The outside bar for W10 (no room above 6): roads that lead
and edges that hold; no snag on a waymarked route; a railed or blocked
lethal edge wherever a path runs beside it; Wind Waker's rule of a
landmark always in view. Level with Cratefall at 6 is Nalati (clean
room), `ZR/cleanroom-nalati/REVIEW.md` W10: "Roads lead between places,
the river road, bridge and switchback carry the big climbs". The
minimap and map route come from Brasscap (U6 7, U7 7),
`ZR/cleanroom-brasscap/REVIEW.md` U6: "tapping it opens the map, and
it showed which side of town held the next step", with the tracked
objective drawn as a labelled pin and a dotted route in
`brasscap-clean-room/docs/media/hud/map-p.jpg` (Brasscap's route is a
straight dotted line; this brief asks for one that follows the
roads).

### Borrow 3: Clocking off, a finish worth reaching

Lifts P7 6 → 8. M6 holds at 7 here (see borrow 4).

**Build.** After the Crate Titan falls and Cratefall is handed in, the
game shows a banner and a strongbox, then play carries on at the
armoury. Give the run a finish the player will remember, and prove it
can be reached from a fresh save.

- **The finish card.** Straight after the Cratefall hand-in, a
  full-screen card in the yard's own voice and brass-orange palette:
  a small kicker line, a big headline, two or three lines of
  epilogue about Brasswick and the Proving Yard, and a two-by-two
  tally of four numbers (level reached, jobs done, Tally Book finds
  out of 155, contract trophies). One line under the tally names
  what is still out there (finds left, the Long Shift, Overtime,
  the night elites). One large button to carry on. The card works in
  all three layouts.
- **The yard answers.** On the first walk back into Brasswick after
  the Titan: a Titan trophy hangs on the trophy wall, the clock plaza
  is hung with bunting for the rest of that in-game day, Odell and
  the other two givers each have a new line about it, simulated
  adventurers post two or three congratulations in chat once, and a
  title shows under Rook's name.
- **The title screen remembers.** The returning card on the title
  screen shows the zone as complete, and Continue restores the
  finished save with the trophy and title in place.
- **A run you can trust.** The room's own test tools gain one run that
  starts from a new level-1 save with no forged state (a stated XP
  boost is allowed) and goes through every band, the Training Vault,
  the Gauntlet and the Titan to the finish card without stopping,
  reporting its time, deaths and level on the way.

*Check.*

- The full fresh run reaches the finish card in one go and its report
  names the boost, the time, every death and the final level;
- a death on the way returns Rook to a safe post at full health and
  nothing is lost;
- the finish card is captured at phone portrait, phone landscape
  and desktop with all four numbers filled;
- after a reload, the title card says complete and Continue lands in
  Brasswick with the trophy on the wall.

**Source.** Nalati (clean room), P7 8, the best in the set:
`ZR/cleanroom-nalati/REVIEW.md` P7: "Both reached the end from a fresh
level-1 save with no forged state … got the ending card with level,
tales, places and keepsakes. Death woke the hero by the fire, and the
title's continue restored the finished save." The card's shape
(kicker, headline, three-line epilogue, a two-by-two tally, one
button, a thank-you line) is in
`nalati-clean-room/docs/media/hud/ending-p.jpg`, with `ending-l.jpg`
and `ending-d.jpg` for the other layouts.

### Borrow 4: Levelled by fighting, read at a glance

Lifts M2 6 → 8, M6 7 → 8 (with fix-first 3 and 4).

**Build.** The yard's own description says Levels 1 to 20 come from
fighting, but quest XP carries the climb today (the first camp gave 72
XP, Odell's hand-in 260), early fights are no threat, a robot's colour
does not say how dangerous it is, and no grey "!" was seen. Make kills
the engine of levelling, and make danger readable from the nameplate.

- **Kills carry the levels.** The first camp outside the east gate (the
  first five or so Crate Mites) takes a level-1 hero to level 2 on its
  own, before any hand-in. From level 1 to level 9, kills give at
  least 60 % of the XP a player earns on the main line. A quest
  hand-in pays about one camp's worth of XP at most; its real reward
  is scrip, a part or a weapon. The total time to level 20 stays a
  long grind of hours: move XP from quests to kills, do not add it.
- **Grey kills fade.** A robot four or more levels below Rook gives
  little or no XP, so the next band calls.
- **Con colours on every nameplate.** The robot's level and name are
  coloured by its level against Rook's: grey four or more below,
  green two or three below, yellow within one, orange two or three
  above, red four or more above. Rares and night-shift robots keep
  their own mark (a ring or a badge on the plate), not a text colour,
  so the con colour always reads.
- **Grey and yellow "!".** Every giver whose next job is above Rook's
  level shows a grey "!", and turns yellow on the level-up that
  opens it.
- **A band banner on entry.** Crossing into a band shows its name and
  levels once in the toast slot ("Pallet Docks, levels 4 to 6"), in
  the con colour of the band against Rook's level.

*Check.*

- On a fresh save, Rook reaches level 2 at the first camp before
  speaking to Odell again;
- an XP log over the main line from level 1 to level 9 shows at least
  60 % of the XP from kills;
- a frame at level 5 with robots of levels 1, 3, 5, 7 and 9 in view
  shows five different nameplate colours in order;
- at level 1 in Brasswick the givers with higher-tier jobs show a
  grey "!", and one turns yellow at the level-up that opens its job;
- a bot's time from level 1 to level 20 stays within 15 % of today's.

**Source.** Mossgate, M2 7 (Brasscap and Nine Dragon (clean room) are
level): `ZR/cleanroom-mossgate/REVIEW.md` M2: "Levels come from kills
(the first mossling pack gave level 2 and a bigger health pool), every
region banners its band ('LEVELS 1-3 Dewfall Meadow'), nameplates
carry levels and con colours (red, orange, yellow, green, grey by
level gap), and Old Ashby and Fennick show a grey '!' at level 1 while
Wren's is yellow." Brasscap's pace for the same rule,
`ZR/cleanroom-brasscap/REVIEW.md` M2: "level 1 to 3 in 13 minutes …
region banners name the band ('Telegraph Hill, Lv 1-3')". The coloured
plate on a level-18 ram is in
`mossgate-clean-room/docs/media/hud/fight-p.jpg`.

### Borrow 5: Brasswick on a clock

Lifts A7 6 → 8. M1 and M3 hold at 8 (the givers' spread clears
M3's crowded "!").

**Build.** Brasswick has 38 people and porters on routes, but its
shopkeepers and givers barely move, the talk pose repeats, and nobody
reacts to the player or the yard's happenings. Put the town on the
yard's clock.

- **Daily rounds.** Every named Brasswick NPC (the three givers, the
  armourer, the tinker, the stable hand, the board clerk and the
  others with a name) has a round of at least three stops across the
  day: open up at dawn (shutters up, awning out), a work loop by day
  (hammering at the forge, sweeping the step, counting crates, oiling
  a robot arm), somewhere to be at dusk (the clock plaza, a bench, the
  tavern door) and a lit window or a night post after dark. Shops
  never close: a vendor off the counter walks back to it within 3 s
  when Rook comes within 6 m.
- **Townsfolk with jobs.** At least twelve ambient townsfolk who give
  no quests and each have a job you can watch: a lamp-lighter who
  lights the street lamps one by one at dusk, sweepers, a crane hand,
  children chasing a toy drone, a pair on a bench at night, porters
  as now.
- **Reactions.** Within 5 m, a named NPC turns its head and shoulders
  to Rook, and nods or waves the first time each in-game day. When the
  supply drop's beam rises, at least six people in the street stop
  and look or point at it within 3 s. When rain starts, at least half
  of the street moves under awnings within 20 s. When the night shift
  clocks on, two stalls pull their shutters half down and the
  lamp-lighter's round begins.
- **Talking with the hands.** Each conversation close-up chooses from
  at least four talk gestures (a point, a shrug, hands on hips, a lean
  on the counter) by the line's mood, never the same one twice in a
  row, with a blink and a head turn between lines.
- **Givers apart.** The three quest givers each have their own post at
  least 5 m from the others, so their nameplates and "!" never overlap
  from 15 m away.

*Check.*

- A time-lapse of the clock plaza (one frame per in-game hour over a
  full day) shows each named NPC in at least three different places;
- a bot walks past ten named NPCs; each turns toward Rook within 5 m;
- at the first supply drop, a frame of Brasswick's main street shows
  six or more people facing the beam;
- in ten conversations no gesture repeats back to back;
- from 15 m in front of the givers, no two nameplates touch.

**Source.** The outside bar for A7 (no room above 6; Cratefall is the
best at 6): a WoW or GW2 hub, "NPCs on routines (open the shop, walk
to the well, sit at night), an idle and a talk loop each, and a few
ambient townsfolk who aren't quest givers", from `ZR/CATALOGUE.md` A7.
Cratefall's own closest shape, porters on routes and adventurers who
walk to the live drop, is in its `docs/media/clips/town-life.mp4`; its
weakness, `ZR/cleanroom-cratefall/REVIEW.md` A7: "No reactions to the
player beyond the conversation camera, the close-up talk pose barely
moves and repeats".

## 3. Projected scores

After the fix-first list and the five borrows. Unchanged criteria keep
the review's score; U4 and P6 stay `?` until a real phone.

| Id  | Criterion            | Now | After | By                         |
|-----|----------------------|----:|------:|----------------------------|
| G4  | Composition          |   7 |     8 | fix 1 (camera)             |
| W9  | Density and flow     |   6 |     7 | borrow 1                   |
| W10 | Built well           |   6 |     8 | borrow 2, fix 11           |
| M2  | Levels and bands     |   6 |     8 | borrow 4                   |
| M4  | Systems work         |   7 |     8 | fix 6, 7, 8                |
| M6  | Core loop            |   7 |     8 | borrow 4, fix 3, 4         |
| M7  | Combat fair, fun     |   6 |     7 | fix 3, 4, 5                |
| M12 | Verdict              |   7 |     8 | borrow 1, fix 1, 3         |
| A7  | NPC animations       |   6 |     8 | borrow 5                   |
| U3  | HUD minimal          |   5 |     7 | borrow 1, fix 9, 10        |
| U6  | Minimap              |   6 |     7 | borrow 2                   |
| U9  | Quest HUD and log    |   7 |     8 | borrow 2, fix 6            |
| U10 | Chat and shop UI     |   7 |     8 | borrow 1                   |
| U11 | Hints, no dev chrome |   5 |     7 | borrow 1, fix 2            |
| P4  | Physics works        |   6 |     7 | fix 1, borrow 2            |
| P7  | Sanity check of done |   6 |     8 | borrow 3                   |

| Category | Now  | After | `?` |
|----------|-----:|------:|----:|
| G        | 7.67 |  7.83 |   0 |
| W        | 7.42 |  7.67 |   0 |
| M        | 7.17 |  7.67 |   0 |
| A        | 6.88 |  7.13 |   0 |
| U        | 6.80 |  7.50 |   1 |
| P        | 6.50 |  7.00 |   1 |
| Overall  | 7.07 |  7.47 |   2 |

Every category ends at 7 or above. A stays the thinnest (A2 is still
6), and P only reaches 7 because P7 and the camera move; P3 is
untouched.

## 4. Not this round

- The west courses on bare concrete pads and the backs of the
  Physics Yard and hoverboard park (P3, P1, G2, W7): an art pass to
  dress them like Brasswick.
- Close-up rock and cliff faces with one stretched texture (G1, G2,
  P3).
- Rook's motion: foot planting on slopes and turns where body and
  camera swing at different speeds (A2 6); the shape to borrow later
  is clean starts, stops and turn states.
- A bow drawn at the hip stays over the shoulder; the first-person
  rule asks for first person on the draw too (M9).
- Armour that never shows on Rook's body, level 1 to 20 (A1).
- The Titan's silhouette lost at its feet in the fight (W5, A5): a
  boss camera that frames its upper body.
- Rares far too common, Arc Field all sentries, night forms a tint,
  not a new shape (W4, A4).
- Scrip floods (1,658 by level 3) with little to spend it on early
  (M5).
- Effects stacking to noise in a crowd (G6, A3); the attacker cap
  should ease most of it, so re-check first.
- No world map beyond the zone (U7): there is no world by design.
- Touch feel and phone frame rate (U4, P6): need Jake on a real
  phone.

```json
{"room": "Cratefall", "slug": "cratefall", "author": "opus",
 "review_sha": "26d30fcb348449077632d7ba2daedcae1879bcee",
 "fix_first": ["Camera inside rock loses the hero",
               "FPS counter on for every player",
               "More than two attackers at once",
               "Elite first exchange kills before it teaches",
               "Foreman Unit 7 pulls the sentry camp",
               "Quest tracker jumps to newest and goes blank",
               "Bounties self-pay while pointing at the board",
               "Waste Not completes on accept",
               "Stale course timer and Tuning badge",
               "HUD text prints over text",
               "Band gates walked round at level 1",
               "Falls through the vault floor",
               "Split frame on desktop aim (re-check)"],
 "borrows": [{"title": "A HUD that goes quiet, and a day that ebbs",
              "criteria": ["U3", "U11", "U10", "W9", "M12"],
              "source":
                "outside; Driftwood (engine), Brasscap"},
             {"title":
                "A guide that follows the road, and walks that never snag",
              "criteria": ["W10", "U9", "U6", "P4"],
              "source": "outside; Nalati (clean room), Brasscap"},
             {"title": "Clocking off, a finish worth reaching",
              "criteria": ["P7"],
              "source": "Nalati (clean room)"},
             {"title": "Levelled by fighting, read at a glance",
              "criteria": ["M2", "M6"],
              "source": "Mossgate, Brasscap"},
             {"title": "Brasswick on a clock",
              "criteria": ["A7"],
              "source": "outside (WoW/GW2 hub)"}],
 "projected": {"G": 7.83, "W": 7.67, "M": 7.67, "A": 7.13, "U": 7.5,
               "P": 7.0}}
```
