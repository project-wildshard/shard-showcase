# Round-1 brief: Cratefall

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

| Field        | Value                                                 |
|--------------|-------------------------------------------------------|
| Room         | Cratefall: The Proving Yard                           |
| Slug         | `cratefall`                                           |
| Review SHA   | 26d30fcb348449077632d7ba2daedcae1879bcee              |
| Room head    | 7b216f4 (adds only the review file; game unchanged)   |
| Overall      | 7.07 / 10, 2 criteria `?` (U4, P6)                    |
| Categories   | G 7.67, W 7.42, M 7.17, A 6.88, U 6.80, P 6.50        |
| Weakest      | P 6.50, U 6.80, A 6.88 (all under 7)                  |
| Under 7      | U3 5, U11 5; W9, W10, M2, M7, A2, A7, U6, P3, P4, P7  |
|              | at 6                                                  |
| Author       | merged (from `opus.md` and `codex.md`)                |
| Date         | 2026-12-01                                            |

Cratefall is the best room in the set, so most of its gaps have no
better room to copy. Where it is already best and still under 7 (W9,
W10, M7, A7, U3, P4) the borrows aim at the outside bar; where another
room is level or ahead (M2, U6, U11, P7) they borrow that room's
shape. No criterion scored 0 to 2; the fix-first list is the broken
mechanics the review names.

## 1. Fix first

Everything here is broken or unfair today. Fix all of it before the
borrows. Each item says what is wrong, where a player meets it, and
the check that proves it fixed.

1. **The camera ends up inside rock and loses the hero.** The follow
   camera goes inside the crags in Rivet Row (mid-fight, so the fight
   is played blind), into the bend of the Rock's squeeze cave, inside
   the weapons stall, against the container walls of Pallet Docks and
   between the Crate Titan's legs. Give it a spring arm that pulls in
   toward Rook before the lens would cross anything solid and eases
   back out as space opens; thin props it cannot avoid fade.
   *Check:* at each of those five places, turn the camera through
   eight headings (40 frames): in every frame Rook is on screen with
   at least half the body visible, and no frame is more than half
   filled by one wall or rock face. Walk the squeeze cave both ways
   and fight one full Titan phase at melee range: no frame from
   inside a surface.
2. **A split frame on desktop aim (re-check).** One desktop frame on
   entering aim was half first-person bow at a wall, half third-person
   clock plaza. It may be a capture caught mid-change; settle it.
   *Check:* ten right-click aims at a wall on desktop, recorded at 60
   frames a second: no frame shows two views at once, and a second
   right click always returns to third person.
3. **A frame-rate counter shows to every player.** A green FPS number
   sits beside the minimap on a fresh save, in every layout. Make it
   off by default and reachable only from the developer mode.
   *Check:* a fresh save and a Continue from the title, each in phone
   portrait, phone landscape and desktop, show no frame-rate number or
   other debug overlay, before and after opening settings.
4. **Fights pile three, four or more robots on Rook.** The first gate
   road (it ends in a death), the gate camp, the supply-drop guards
   with a camp beside them and Foreman Unit 7 with his sentries all
   put more than two attackers on Rook at once. Allow at most two
   attackers at any moment across every nearby group, an elite or a
   boss counting as one of the two. A robot holds its place from its
   wind-up through the strike, a shot in flight included; the rest
   circle 6 to 8 m out and wait their turn. Every strike has a
   visible wind-up, and an attacker off screen shows a warning on the
   screen edge that reads over the hit effects.
   *Check:* a bot fights each of those four set-ups three times in
   portrait and logs every wind-up: the count of robots winding up or
   striking at Rook at once never goes above two in any of the twelve
   fights, and every off-screen wind-up has an edge warning.
5. **Gate elites kill before they teach.** Shift Boss Slag downed a
   level-12 Rook in the first exchange after taking about 9 % of its
   health, and Gatecrasher's road does the same to a newcomer. Each
   gate elite opens with its signature move, telegraphed for at least
   a full second, with a safe lane Rook can walk into from where the
   fight starts.
   *Check:* for every gate elite, a bot at the band's top level, full
   health and ordinary gear takes the opening combo without dodging
   and is still up with at least a quarter of its health; a second
   run walks out of the first attack with no roll.
6. **Foreman Unit 7 pulls into a live sentry camp.** In both test
   runs the elite fight merged with the Arc Sentry camp beside it when
   approached from the side. Give the elite its own ground: no
   ordinary camp within 30 m of where its fight starts, or the camp
   holds its ground when the elite engages.
   *Check:* engage the Foreman ten times, from the road and from the
   side: no sentry joins the fight.
7. **Walks snag.** The fence on the path to the weapon range, the
   Blast Wall where players cut across, the Tallyline Signal Post that
   catches the hero, the boulder in Plumb Heights that wedges Rook,
   the narrow container alleys of Pallet Docks, the Physics Yard's
   blocked rear, the Rock's bend and the Gauntlet's porch (a walk from
   the threshold into the first court stuck where a hand route worked)
   all catch or block. Each gets a gap, a step, a ramp, a slimmer
   collider or a route round it; the Physics Yard's blocked rear is
   marked as a dead end at the last fork.
   *Check:* each of the eight spots is walked and sprinted ten times
   in both directions, one pass at an angle: no stuck event (speed
   under 0.5 m/s for over a second with the stick held), and Rook can
   back away from every contact. Three clean Gauntlet entries by hand
   and three by bot, wave one starting once per entry.
8. **The band gates can be walked round at level 1.** The zone's own
   test notes say so, from an earlier build; re-check first. Each gate
   holds until its level is reached: walls, cliffs or rails close
   every way round.
   *Check:* a level-1 bot tries every route past each gate (the road,
   both flanks, ledges, jumps and the traversal toys) and none reaches
   the band beyond; at the gate's level the road opens.
9. **The quest tracker jumps to the newest quest and once went
   blank.** Odell hands First Day on the Yard and The Grand Tour
   together; the tracker follows The Grand Tour, 183 m the other way,
   and on the walk back it once showed nothing. Keep the tracked
   quest when a new one is accepted (the main line wins if nothing
   was tracked), make a Track choice take effect at once, hand the
   chosen quest back when a course or event ends, and never leave the
   tracker empty while a quest is active.
   *Check:* on a fresh save, accept both of Odell's jobs; the tracker
   still shows First Day. Do the camp, walk back through the gate and
   reload on the way: the tracker is never blank and still on First
   Day.
10. **Bounties pay themselves while saying "Ready at the board".**
    Three bounties paid out mid-fight while the text pointed at the
    Tallyline Post board. Hold a finished bounty as ready until the
    player claims it at the board, as the text already says.
    *Check:* finish a bounty out of town: scrip and trophy counts do
    not change until the claim at the board, and change exactly once
    there, across a reload too.
11. **Waste Not completes the moment it is taken.** Salvage already
    in the pack finishes it on accept. Show the salvage already held
    as the starting count, and finish the job only when the player
    hands it in.
    *Check:* accept once with enough salvage in the pack and once with
    none; each finishes only at the hand-in, for one payout each.
12. **Stale timers and badges stay on the HUD.** The Lock-up Puzzle
    timer follows Rook out of the course and into the Rock's cave, and
    "Tuning found, 2 waiting" sat on the HUD for more than ten minutes
    without saying what to do. A course timer goes when Rook leaves
    its course, finishes or fails. A new tuning gets one short notice
    in its own words ("Fit it at the tinker"), then lives as a count
    in the pack that leads to the tinker.
    *Check:* start the Lock-up Puzzle and walk 30 m away: the timer is
    gone within 3 s. Pick up two tunings: the notice is gone within
    60 s, and after a reload the pack still shows two waiting with
    the way to the tinker.
13. **Text prints over text.** "OUT OF TIME" printed over "BROKEN" in
    the vault, and "GOLD CRATE" and "SET COMPLETE" landed under the
    Tuning badge. No two HUD text items may overlap, and nothing
    covers a combat tell, a prompt or an action button.
    *Check:* trigger both pairs on purpose, then a level-up during a
    supply-drop alert, in all three layouts: one readable line at a
    time. A 15-minute fresh session logging every HUD text box each
    second finds no two boxes intersecting.
14. **Falls through the Training Vault floor are caught, not cured.**
    A safety net catches falls through the vault floor, but the cause
    was never found. Find the hole and close it.
    *Check:* fifty bot runs through all four vault rooms, walking,
    jumping and rolling both ways over every seam, and again after a
    death and a reload, log no fall and no safety-net catch.

## 2. Five borrows, ranked

### Borrow 1: A HUD that goes quiet, and a day that ebbs

Lifts U3 5 → 7, U11 5 → 7 (with fix-first 3, 12, 13), U10 7 → 8,
W9 6 → 7.

**Build.** A fresh save prints about sixteen HUD lines a minute, seven
of them chat, and the longest quiet is 17 s. Make the yard's HUD speak
only when something changes, and let the first quarter hour breathe
between its big beats.

- **At rest.** After 8 s with nothing changing and no fight, the
  player sees only the minimap with the place name, one chip under
  it, the chat icon, the menu glyph and (on touch) the stick and the
  action cluster. Health and energy hide when full and 3 s out of a
  fight; they return on any damage, fight or spend. The streak meter
  shows only in a fight. The fight buttons keep the same slots through
  quests, drops and courses.
- **One chip under the minimap.** One line: the tracked step and its
  count ("Break 5 Crate Mites 2/5"). An activity the player has
  joined (a supply-drop countdown, a course timer, a channel, a
  storm-beacon count) takes the chip over while it runs and hands it
  back when it ends. Counts show minutes until the last 30 s, then
  seconds. A quest's title shows for 8 s when it changes, then folds
  away.
- **One toast slot.** One line for 2.5 s in the top band of the screen
  (above 22 % of its height), never in the middle box (30 to 70 % of
  the width, 22 to 75 % of the height). Toasts queue, identical ones
  merge, and three waiting fold into one. Loot is one summary toast
  when the fight ends ("+52 scrip, 3 parts, 1 cog"), never a line per
  pickup.
- **Chat lives behind its icon.** No chat lines print on the HUD. The
  badge counts only lines that matter to the player (a reply, a
  "grats" on their level, a call about a happening nearby) and clears
  when chat is opened, so it is a number, never a steady "9+". Out of
  a happening, zone chat runs at about two lines a minute; around a
  supply drop, a night elite or a level-up it bursts to four to six
  and settles. No line repeats in a 60-minute session. The Group and
  Trade quick replies either do what they say or are not offered.
- **Hints, one at a time.** At most one hint on screen and at most one
  every 45 s in the first ten minutes, each shown once ever. A hint
  the player has already acted on is dropped unshown. Words follow
  the last input used: thumbs on touch, keys and mouse on desktop.
- **The day ebbs.** The first supply drop stays the first big beat,
  six to eight minutes into a normal first route, its beam and the
  passing freighter calling it from afar. After it, set pieces (its
  reclaim, a second drop, the night shift clocking on, a night elite
  sighted) come at least 5 minutes apart, each followed by 60 to 90 s
  in which nothing new is announced. A second drop is not called
  until 5 minutes after the first ends, and the night shift never
  clocks on within 2 minutes of a drop. After the first return to the
  clock plaza, 25 to 40 s pass with no prompt the player must answer.
- **Things to see instead of read.** The quiet walks carry the new
  sights: the range's folding dummy can be seen from the path, and the
  first Signal Post's lamp is framed at the turn before it.
- **Desktop follows the same rules.** The tracker and the chat window
  fade to their headers after 8 s with nothing new.

*Check.* A bot plays a fresh save for 15 game minutes in phone
portrait, twice, and logs every HUD text line with its game time:

- no more than four HUD text lines a minute on average, counting
  toasts, chat previews, loot and hints (combat numbers excluded);
- at least three windows of 45 s or more with no new HUD text;
- a new thing to see or hear about (a place, an NPC, an event, a
  sighting, a reveal; loot, chat and repeats excluded) at a median
  gap of 20 to 40 s, and an interaction at a median of 1 to 2 min;
- one major set piece in the first 5 to 15 minutes, and set pieces at
  least 5 minutes apart (a drop's arrival and its end count as one);
- a rest frame (town, 10 s idle, full health) in all three layouts
  shows nothing beyond the "At rest" list and nothing in the middle
  box;
- at the 15-minute mark the chat badge reads under 5, no hint fired
  twice, and the fight buttons sat in the same slots in every frame.

**Source.** The outside bar for U3: Jake's own HUD rulings (nothing
permanent and busy; one chip under the minimap that an activity takes
over; one toast slot for 2.5 s; HP only in combat; chat as an icon
with a badge; thumb buttons that never move), with Genshin's phone HUD
as the picture of how little shows at rest (`ZR/CATALOGUE.md` U3).
Closest in the set, Driftwood (engine), U3 5: "Exploring shows a
minimap, one quest chip and a coin count; VITALS appears only in
combat". Hints from Brasscap (U11 7, `ZR/cleanroom-brasscap/REVIEW.md`
U11): "Hints come once, in context, and match the device". The ebb is
W9's outside bar (GW2: a notice every 20 to 40 s, an interaction every
1 to 2 min, a set piece every 5 to 15 min) and its closest room,
Brasscap: "It ebbs: menus and the fence are calm, then a camp, then a
race or the wire." Cratefall's own noise is in its
`docs/media/hud/busy-fight.jpg`.

### Borrow 2: A guide that follows the road

Lifts W10 6 → 7 (with fix-first 7, 8), U6 6 → 7, U9 7 → 8 (with
fix-first 9).

**Build.** The guide line and the quest arrow run straight through
fences, buildings and course walls, so the next objective is clear but
the next turn is not. Make the way to the next step a route a player
can follow without thinking.

- **The guide follows the walk.** The guide line on the ground runs
  along the roads and paths Rook can actually walk, round buildings,
  through gates and over bridges, and leads to the next reachable turn
  or doorway before the final point. The distance shown is the walking
  distance. Leaving the line re-routes it within a second, and a wrong
  branch is led back within one turn. A small chevron marks each turn
  within 30 m ahead. In the Rock's cave the entrance and the bend are
  the turns; the glow stays the secret's only clue.
- **A landmark at every doubt.** Every junction where the way is not
  obvious gets one yard sign or lamp the player can read at least 8 m
  before the turn.
- **The same route on both maps.** The minimap draws the route as a
  dotted line and the zone map draws it end to end, so a glance at the
  minimap says which side of town or which gate the next step lies
  through. Tapping the minimap opens the zone map centred on the
  route.
- **The minimap works indoors and up close.** In the Training Vault,
  the Titan's hall and the caves the minimap draws the room's plan,
  Rook's heading and the exits instead of a black disc. In portrait it
  zooms in by itself when the next point is within 40 m, so close-set
  points pull apart, and the next turn wins over nearby pins.
- **Walls read as walls, edges hold.** A barrier that is not a way out
  looks closed from 20 m (a fence with a sign, a solid hoarding);
  every course marks its way out with the same gate sign as its way
  in. Wherever a road or a guided path runs beside a drop that would
  hurt or kill, a rail, a wall or a crate stack closes it. Each locked
  band gate has a safe place to stop on the near side, out of reach
  of the pack beyond.

*Check.* A bot follows the guide on foot, at a run and at a sprint, on
these legs: the clock plaza to the first east camp through the gate;
the plaza to the weapon range through the fence opening; Tallyline
Post to the Pallet Docks gate; the Docks up the ramp to Plumb Heights;
the Physics Yard front to its signed exit; the Rock's approach to the
mouth of the squeeze; and the plaza to every main-line step:

- zero stuck events and zero guide lines through a solid wall;
- the walked path never leaves the guide line by more than 4 m, and
  the shown distance is within 10 % of the distance walked;
- on each leg, starting up the wrong branch is led back within one
  turn;
- in the Training Vault and the Titan's hall a minimap frame shows the
  room's walls and exits;
- with a step tracked on the far side of town, a minimap frame shows
  the dotted route leaving by the right gate;
- no guided leg runs beside an open lethal drop.

**Source.** The outside bar for W10 (no room above 6): roads that
lead and edges that hold; no snag on a waymarked route; a railed or
blocked lethal edge wherever a path runs beside it; Wind Waker's rule
of a landmark always in view (`ZR/CATALOGUE.md` W10). Level with
Cratefall at 6 is Nalati (clean room), `ZR/cleanroom-nalati/REVIEW.md`
W10: "Roads lead between places, the river road, bridge and
switchback carry the big climbs". The minimap and map route come from
Brasscap (U6 7, U9 7), `ZR/cleanroom-brasscap/REVIEW.md` U6: "tapping
it opens the map, and it showed which side of town held the next
step"; its dotted route to a labelled pin is in
`brasscap-clean-room/docs/media/hud/map-p.jpg` (a straight line there;
this brief asks for one that follows the roads).

### Borrow 3: Clocking off, a finish worth reaching

Lifts P7 6 → 8.

**Build.** After the Crate Titan falls and Cratefall is handed in, the
game shows a banner and a strongbox, then play carries on at the
armoury. Give the run a finish the player will remember, and prove it
can be reached from a fresh save.

- **The shift closes.** On the Cratefall hand-in the clock plaza's bell
  rings once, and a stamped Proving Yard completion card fills the
  screen in the yard's own voice and brass-orange palette: a small
  kicker line, a big headline, two or three lines of epilogue about
  Brasswick and the yard, and a two-by-two tally of four earned
  numbers (final level, Signal Posts registered, course medals, Tally
  Book finds out of 155). One line under the tally names what is still
  out there (finds left, the Long Shift, Overtime, the night elites)
  and where to find it: the After Hours page of the Tally Book. One
  large Continue button returns to the plaza. The card works in all
  three layouts.
- **The yard answers.** On the first walk back into Brasswick after
  the Titan: a Titan trophy hangs on the trophy wall, the clock plaza
  is hung with bunting for the rest of that in-game day, Odell and the
  other two givers each have one new line about it, the simulated
  adventurers post two or three congratulations in chat once, and a
  title shows under Rook's name.
- **The title screen remembers.** The returning card on the title
  screen shows the zone as complete, and Continue restores the
  finished save with the trophy, the title and the completed Tally
  Book entry in place.
- **A run you can trust.** The zone's own test tools gain one run
  that starts from a new level-1 save with no forged state and goes
  through all six bands, the Training Vault, the Gauntlet, the Titan,
  the strongbox and the hand-in without stopping, reporting its time,
  deaths and level on the way. An XP boost, if used, is named in the
  report.

*Check.*

- The full fresh run reaches the completion card in one go, and its
  report names the boost (or none), the time, every death and the
  final level;
- one death on the way returns Rook to a safe post at full health,
  nothing earned is lost, and the run still completes;
- the card's four numbers match the finished save, and it is captured
  in phone portrait, phone landscape and desktop;
- after a reload, the title card says complete, Continue lands in
  Brasswick with the trophy on the wall, and there was exactly one
  trophy and one payout.

**Source.** Nalati (clean room), P7 8, the best in the set:
`ZR/cleanroom-nalati/REVIEW.md` P7: "Both reached the end from a fresh
level-1 save with no forged state … got the ending card with level,
tales, places and keepsakes. Death woke the hero by the fire, and the
title's continue restored the finished save." The card's shape
(kicker, headline, short epilogue, a two-by-two tally, one button) is
in `nalati-clean-room/docs/media/hud/ending-p.jpg`, with `ending-l.jpg`
and `ending-d.jpg` for the other layouts.

### Borrow 4: Levelled by fighting, read at a glance

Lifts M2 6 → 8 (with fix-first 4 and 5 for the early threat).

**Build.** The yard is levelled by fighting, but today quest XP
carries the climb (the first camp gave 72 XP, Odell's hand-in 260),
early fights are no threat, a robot's colour does not say how
dangerous it is, and no grey "!" was seen. Make kills the only engine
of levelling, and make danger readable from the nameplate.

- **Kills carry the levels.** All level XP comes from robot kills.
  Quests, courses, secrets and discoveries keep their worth in scrip,
  parts, medals, weapons and unlocks. The first camp outside the east
  gate (four to six on-level Crate Mites) takes a level-1 Rook to
  level 2 on its own, before Odell's hand-in. Reaching 20 stays a long
  grind of hours: move XP to kills, do not add it.
- **Each gate is reachable without repeating a spawn.** Tune each
  band's main jobs, plus one optional on-level camp near its gate, so
  a player doing them arrives at the gate's level without farming the
  same camp twice.
- **Grey kills fade.** A robot four or more levels below Rook gives
  little or no XP, so the next band calls.
- **Con colours on every nameplate.** The level badge and name are
  coloured by the robot's level against Rook's: grey four or more
  below, green two or three below, yellow within one, orange two or
  three above, red four or more above. The level number stays
  readable, and orange and red also differ by chevron count, so the
  colours do not carry the meaning alone. Rares and night-shift
  robots keep their own mark (a ring or a badge on the plate), never a
  text colour, so the con colour always reads.
- **Grey and yellow "!".** A giver whose next job is above Rook's level
  shows a grey "!" with the level it needs, and turns yellow at the
  level-up that opens it.
- **A band banner on entry.** Crossing into a band shows its name and
  levels once in the toast slot ("Pallet Docks, levels 4 to 6"), in
  the band's con colour against Rook's level.

*Check.*

- On a fresh save, Rook reaches level 2 at the first camp before
  speaking to Odell again;
- an XP log by source from level 1 to the top of the second band, then
  one band check in each later band, shows every level point from
  kills;
- a player doing each band's main jobs and its optional camp meets
  every gate's level with no camp cleared twice;
- a frame at level 5 with robots of levels 1, 3, 5, 7 and 9 in view
  shows five different nameplate colours in order, orange and red
  with different chevrons;
- at level 1 in Brasswick a giver with a higher-tier job shows a grey
  "!" with its level, and turns yellow at the level-up that opens it;
- a bot's time from level 1 to level 20 stays within 15 % of today's.

**Source.** Mossgate, M2 7 (Brasscap and Nine Dragon (clean room) are
level): `ZR/cleanroom-mossgate/REVIEW.md` M2: "Levels come from kills
(the first mossling pack gave level 2 and a bigger health pool), every
region banners its band ('LEVELS 1-3 Dewfall Meadow'), nameplates
carry levels and con colours (red, orange, yellow, green, grey by
level gap), and Old Ashby and Fennick show a grey '!' at level 1 while
Wren's is yellow." Its weakness, that "quests also give xp, so kills
are not the only source" and quest-only play arrives a level short, is
why this borrow goes further: Jake's own bar is levels 1 to 20 "from
kills only" (`ZR/WHAT-GOOD-LOOKS-LIKE.md`). The coloured plate on a
level-18 ram is in `mossgate-clean-room/docs/media/hud/fight-p.jpg`.

### Borrow 5: Brasswick on a clock

Lifts A7 6 → 8. M1 and M3 hold at 8 (spreading the givers clears M3's
crowded "!").

**Build.** Brasswick has people and porters on routes, but its
shopkeepers and givers barely move, the talk pose repeats, and nobody
reacts to Rook or to the yard's happenings. Put the town on the yard's
clock.

- **Daily rounds.** Every named Brasswick NPC (the three givers, the
  armourer, the tinker, the stable hand, the board clerk and the
  others with a name) has a round of at least three stops across the
  day: open up at dawn (shutters up, awning out), a work loop by day
  (hammering at the forge, sweeping the step, counting crates, oiling
  a robot arm), somewhere to be at dusk (the clock plaza, a bench, the
  tavern door) and a lit window or a night post after dark. Shops
  never close: a vendor off the counter walks back to it within 3 s
  when Rook comes within 6 m.
- **Townsfolk with jobs.** At least twelve ambient townsfolk, porters
  included, who give no quests and each have a job to watch: a
  lamp-lighter who lights the street lamps one by one at dusk,
  sweepers, a crane hand, children chasing a toy drone, a pair on a
  bench at night.
- **Reactions.** Within 5 m a named NPC turns head and shoulders to
  Rook, and nods or waves the first time each in-game day. When the
  supply drop's beam rises, at least six people in the street stop
  and look or point at it within 3 s. When rain starts, at least half
  the street moves under awnings within 20 s. When the night shift
  clocks on, two stalls pull their shutters half down and the
  lamp-lighter's round begins.
- **Talking with the hands.** Each conversation close-up picks from at
  least four talk gestures (a point, a shrug, hands on hips, a lean on
  the counter) by the line's mood, never the same one twice in a row,
  with a blink and a head turn between lines.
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
ambient townsfolk who aren't quest givers" (`ZR/CATALOGUE.md` A7).
Cratefall's own closest shape, porters on routes and adventurers who
walk to the live drop, is in its `docs/media/clips/town-life.mp4`; its
weakness, `ZR/cleanroom-cratefall/REVIEW.md` A7: "No reactions to the
player beyond the conversation camera, the close-up talk pose barely
moves and repeats".

## 3. Projected scores

After the fix-first list and the five borrows. A criterion moves one
point when its named weakness is cleared, two when a borrow also
builds the full shape of its bar. Unchanged criteria keep the review's
score; U4 and P6 stay `?` until a real phone.

| Id  | Criterion            | Now | After | By                         |
|-----|----------------------|----:|------:|----------------------------|
| W9  | Density and flow     |   6 |     7 | borrow 1                   |
| W10 | Built well           |   6 |     7 | borrow 2, fix 7, 8         |
| M2  | Levels and bands     |   6 |     8 | borrow 4                   |
| M4  | Systems work         |   7 |     8 | fix 9, 10, 11              |
| M7  | Combat fair, fun     |   6 |     7 | fix 4, 5, 6                |
| M9  | Camera controls      |   7 |     8 | fix 1, 2                   |
| A7  | NPC animations       |   6 |     8 | borrow 5                   |
| U3  | HUD minimal          |   5 |     7 | borrow 1, fix 12, 13       |
| U6  | Minimap              |   6 |     7 | borrow 2                   |
| U9  | Quest HUD and log    |   7 |     8 | borrow 2, fix 9            |
| U10 | Chat and shop UI     |   7 |     8 | borrow 1                   |
| U11 | Hints, no dev chrome |   5 |     7 | borrow 1, fix 3            |
| P4  | Physics works        |   6 |     7 | fix 1, 7                   |
| P5  | Stability            |   7 |     8 | fix 7, 14                  |
| P7  | Sanity check of done |   6 |     8 | borrow 3                   |

| Category | Now  | After | `?` |
|----------|-----:|------:|----:|
| G        | 7.67 |  7.67 |   0 |
| W        | 7.42 |  7.58 |   0 |
| M        | 7.17 |  7.58 |   0 |
| A        | 6.88 |  7.13 |   0 |
| U        | 6.80 |  7.50 |   1 |
| P        | 6.50 |  7.17 |   1 |
| Overall  | 7.07 |  7.44 |   2 |

Every category ends at 7 or above. Held on purpose: G4 (the camera fix
clears half its weakness; the west yards' barrier-cut backs remain),
M6 (early fights are still little threat), M12, U5 and W5. A stays the
thinnest, with A2 still 6.

## 4. Not this round

- The west courses on bare concrete pads and the backs of the Physics
  Yard and hoverboard park (W7, G2, P1, P3): an art pass to dress them
  like Brasswick and tie two or three to the combat path.
- Close-up rock and cliff faces with one stretched texture (G1, G2,
  P3, and the blurry cliff from the road that still holds W10 at 7).
- Rook's motion: foot planting on slopes and turns where body and
  camera swing at different speeds (A2).
- A bow drawn at the hip stays over the shoulder; whether the
  first-person rule covers the hip draw is an open ruling, not a bug
  (M9).
- Armour that never shows on Rook's body, level 1 to 20 (A1).
- The Titan's silhouette lost at its feet in the fight (W5, A5): a
  boss camera that frames its upper body.
- Rares far too common, Arc Field all sentries, night forms a tint,
  not a new shape (W4, A4).
- Scrip floods (1,658 by level 3) with little to spend it on early
  (M5).
- Buying and selling through two different-looking views (U10, M4).
- Effects stacking to noise in a crowd (G6, A3); the attacker cap
  should ease most of it, so re-check first.
- Tally Book hints that read alike ("Low down, tucked in beside
  something, south of…") (W8).
- No world map beyond the zone (U7): there is no world by design.
- Touch feel and phone frame rate (U4, P6): need Jake on a real phone.

## 5. Where the drafts differed

- **Borrow 5: Brasswick on a clock (opus, A7) over Rook's weight
  changes (codex, A2). Kept A7.** Both rows are 6, but A2's source,
  Nine Dragon (clean room) at 7, names the same shape Cratefall
  already has (starts, stops, a scarf that follows the turn) and the
  same weakness (a stiff run, the camera outpacing the ground), and
  one of the two Cratefall drafts already scored A2 at 7, so the
  borrow could buy one point at most. A7 has no room above 6, the
  outside bar is concrete (routines, a talk loop, ambient townsfolk,
  reactions), every named weakness in the review is answerable, and
  it also clears M3's crowded givers and feeds M1. A2 is in "Not this
  round".
- **Borrow 4: kills only (codex) over 60 % from kills (opus). Kept
  codex's.** Jake's own bar is levels 1 to 20 from kills only, the
  zone's own description says "levelled by fighting", and the
  source's one weakness is that quests still give XP. Kept opus's
  first-camp level 2, grey-kill fade, band banner and the 15 % pace
  check, and codex's chevrons, grey "!" with the level, and one
  optional camp per gate.
- **Snags: a fix (codex) rather than part of the guide borrow (opus).
  Moved to fix-first 7.** Rook wedged in a boulder and stuck on a
  porch is broken, not a borrow. Borrow 2 joins opus's road-following
  line, map route and indoor minimap with codex's named test legs,
  junction landmarks, wrong-branch recovery and a safe stop at locked
  gates.
- **Gauntlet entry (codex only). Kept,** folded into fix-first 7: the
  review names the porch tripping the navigation bot where a hand
  route worked.
- **Hip draw must go first person (codex, in its camera fix).
  Dropped from fix-first.** The review reads it as an open question
  of how the first-person rule's "drawn" is meant, not a fault; it is
  in "Not this round". The split-frame re-check both drafts had stays.
- **Elite in the attacker cap: one of the two (codex) over a token of
  its own (opus). Kept codex's;** the bar is at most two attackers at
  once. Codex's off-screen edge warning is kept; the review's top gap
  asks for it.
- **Bounties: hold for the board (codex) over "choose one" (opus).
  Kept codex's,** so the words already on screen come true and the
  payouts leave the fight.
- **Vault minimap (codex, in its vault fix).** Moved to borrow 2's
  indoor minimap. Codex's check that a vault checkpoint reload brings
  back the outdoor camps is dropped: the review says that happened on
  a developer path only.
- **Borrow 1:** opus's chat rate, hint rule and set-piece spacing are
  joined with codex's quiet plaza window, sightlines on the long
  walks, fixed fight-button slots and first-drop timing. Opus's
  smallest-text rule for desktop is dropped: U5 is already 7.
- **Borrow 3:** opus's "the yard answers" and title-screen memory are
  joined with codex's bell, its four stats (Signal Posts and medals in
  place of jobs done and trophies) and its pointer to After Hours,
  which the zone's own playtest found hard to find (review, M11).
- **Projections.** Recomputed for the merged set, not averaged: W10
  held at 7 (opus 8) because the blurry cliffs remain; G4 and M6 held
  (opus 8); M9 and P5 raised to 8 (neither draft moved them) because
  their review weaknesses are the camera and the vault floor, both in
  fix-first.

```json
{"room": "Cratefall", "slug": "cratefall", "author": "merged",
 "review_sha": "26d30fcb348449077632d7ba2daedcae1879bcee",
 "fix_first": ["Camera inside rock loses the hero",
               "Split frame on desktop aim (re-check)",
               "FPS counter on for every player",
               "More than two attackers at once",
               "Gate elites kill before they teach",
               "Foreman Unit 7 pulls the sentry camp",
               "Walks snag, Gauntlet porch included",
               "Band gates walked round at level 1",
               "Quest tracker jumps to newest and goes blank",
               "Bounties self-pay while pointing at the board",
               "Waste Not completes on accept",
               "Stale course timer and Tuning badge",
               "HUD text prints over text",
               "Falls through the vault floor"],
 "borrows": [{"title": "A HUD that goes quiet, and a day that ebbs",
              "criteria": ["U3", "U11", "U10", "W9"],
              "source": "outside; Driftwood (engine), Brasscap"},
             {"title": "A guide that follows the road",
              "criteria": ["W10", "U6", "U9"],
              "source": "outside; Nalati (clean room), Brasscap"},
             {"title": "Clocking off, a finish worth reaching",
              "criteria": ["P7"],
              "source": "Nalati (clean room)"},
             {"title": "Levelled by fighting, read at a glance",
              "criteria": ["M2"],
              "source": "Mossgate"},
             {"title": "Brasswick on a clock",
              "criteria": ["A7"],
              "source": "outside (WoW/GW2 hub)"}],
 "projected": {"G": 7.67, "W": 7.58, "M": 7.58, "A": 7.13, "U": 7.5,
               "P": 7.17}}
```
