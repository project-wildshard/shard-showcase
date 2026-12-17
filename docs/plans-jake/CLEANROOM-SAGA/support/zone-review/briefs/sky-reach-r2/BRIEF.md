# Round-2 brief: Sky Reach

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

| Field   | Value                                                     |
|---------|-----------------------------------------------------------|
| Room    | Sky Reach (`sky-reach`), V2 full remake; this builds V3   |
| Review  | `cleanroom-sky-reach-r2/REVIEW.md`, merged 2026-12-17     |
| SHA     | `e932bcdd7b436c6e29734798d21321c2eae600ac` (game d5d15e8) |
| Overall | 6.82, fourth of nine (R1 was 5.84)                        |
| G W M   | 7.17, 7.25, 6.75                                          |
| A U P   | 6.88, 6.90, 6.00                                          |
| Weakest | P 6.00, then M 6.75, A 6.88, U 6.90                       |
| Author  | merged (from `opus.md` and `codex.md`)                    |
| Date    | 2026-12-17                                                |

The aim is every category at 7 or more, polish first. Graphics and
world already clear 7; polish is a full point short and the MMO feel,
animation and HUD sit just under. The lowest rows are built well,
every seen square metre and physics (W10, P3, P4 at 5) and world
systems (M11 at 5), then G4, M1, M5, M7, A3, A5, A7, U3, U5, U11, P2
and P5 at 6.

Keep what works: flying is the game (the board, wind rivers, gust
vents, the dive and catch, the Kite Run, Kitewick on its line),
Kitewick is a real hub, the ten-chapter arc runs from Oda's paper kite
to banking the whole town home, and the painted gold-and-plum sky
reads from the first frame. Nothing below may slow the board, shrink
the sky, dull the light or move the sun: the zone's own description
fixes a golden hour that never ends.

## Fix first

No criterion scored 0 to 2. These are the broken mechanics, the steps
a player can't finish and the review's fix-first list, each with the
check that shows it is fixed. Confirm each is still broken before
fixing it.

1. **The end card closes on the jump key.** When "The winds return"
   card appears after the town comes home, its "Keep exploring" button
   takes focus, so one press of Space dismisses the card the instant
   it shows. Check: hold and tap Space for three seconds after the
   card appears; the card and its run stats stay up. A deliberate tap
   or click on Keep exploring, or Enter once the card has been up for
   1.5 s, closes it and returns to the world exactly once.

2. **First person loses its hands and crossbow after Continue.** After
   a Continue, drawing the bellows crossbow shows only the crosshair.
   Check: draw, pump, fire, holster and draw again after a fresh
   start, after a same-tab reload and Continue, and after a full
   browser quit and Continue, from a save made with the crossbow out
   and one made with melee out; hands, crossbow and pump dial show
   every time. On desktop one right click still enters aim and a
   second leaves it, also right after Continue.

3. **The board wedges under the Orchard bridge.** The board flies into
   the gap under the Orchard rope bridge (near -155, 235, 13), stops
   dead for 30 s, and the camera sits half inside the deck. Make the
   underside shed a glancing board into clear air. Check: drive the
   board at the underside from eight headings, low from both ends and
   from the side, at slow and full speed; every run is moving again
   within 2 s, the camera is never inside the deck, and a dive and
   catch still works from there.

4. **The ledge under Kitewick has no way back up.** A walker who drops
   off the market lands on a ledge whose only exit is a jump into the
   cloud sea, and the foot of the east stair can't be read from below.
   Check: from the ledge, the under-market return and the low dock,
   reach the market on foot within 45 s by a visible cue, at each of
   Kitewick's story berths.

5. **The first arrival at Kitewick overshoots.** At the end of the
   first wind crossing the board carries past an unmarked stop, then
   the player hunts for the bottom of the stairs. Check: five fresh
   runs, from three approach angles and one late brake, each stop on
   the landing first time and reach the foot of the stairs within
   20 s of landing.

6. **The first sliver hunt stalls.** Right after chapter one, the step
   to gather windglass slivers at Goatfell names several sources but
   marks none, and the herds sit so close that one shove carries the
   player into the next. A fresh player was at 0 of 5 at the
   15-minute mark after two trips back to Westgate. Check: every
   source shows on the map and minimap with a waypoint to the
   nearest; the foes that count are marked; a kill over the edge
   still credits its sliver; at least 15 m between the edges of two
   herds; the count and next target survive leaving combat and a
   death; a fresh unaided run has its first sliver within two minutes
   of reaching Goatfell and 5 of 5 by 15:00 on the game clock.

7. **The final boss can't be finished unaided.** Harrow's pool (8,712
   HP against hits of 30 to 50) is about two hundred landed hits, and
   the circling collars in his second act could not be hit by hand
   without tracking help. Check: at level 12 with the gear the story
   gives, the first act takes 60 to 150 s of landed hits; a hit in his
   recovery after the dash lane takes a visible chunk (about a
   twentieth of the bar); each collar slows at a marked point once a
   lap for at least 1.5 s, with a safe place to line up and another
   chance after a miss, and one full-pump bolt breaks it; a first win
   takes 5 to 8 minutes. A forced fall or death gives a signposted
   retry that restores a playable arena. Three hand attempts with only
   the aim help any player has: at least two wins, on phone and on
   desktop.

8. **Oda's talk walls the opening and loops in the finale.** At the
   start her field-signs talk stacks paragraphs between the kite
   handoff and control; in the epilogue her first, default choice is
   "Ask how to read the field signs", which loops the lecture. Check:
   from the kite handoff to control takes at most three short boxes of
   two lines and 20 s, and the rest of the signs are taught in the
   first fight; in the epilogue, from the ending and after a Continue,
   taking the default choice moves on to the ride and farewell, and
   the lecture is a later choice that never repeats itself.

9. **The Reach's calls are empty.** The calls list was empty in fresh
   play, and after a restart the calls that had come were gone. Check:
   a world notice that belongs in Calls appears there once with the
   right unread badge; mark one read, leave one unread, then reload
   and fully quit and reopen the browser; Continue shows the same
   history and badge, and the next call arrives once.

10. **A broken dialogue line.** A choice reads "Choose Take the line at
    the Kite Run pennant". At the pennant, the invitation reads as
    someone offering the Warden the line, and the choice has its own
    label. Check: no dialogue or choice text anywhere has "Choose"
    followed by a capitalised verb; taking the line and asking Maren
    each do what their labels say, and taking it puts the player in
    control of the banking town.

11. **Saves late in a run.** An older checkpoint came back after a
    full browser quit in earlier builds; it did not show this time,
    but quitting right after a new objective or at the ending was not
    tried. Check: quit right after a new objective appears and right
    after the end card, five times each, comparing a same-tab reload,
    a tab close and reopen and a full browser quit, both at once and
    after the save settles; Continue restores the same chapter, step,
    level, board, marks and reward state every time, with no reward
    paid twice.

12. **Prove done.** Every end-to-end run so far used save fixtures,
    workshop starts, a route bot or aim tracking for the late game.
    Check: one recorded run on a fresh profile at phone size, from
    level 1 through all ten chapters to "The winds return", with
    earned gear, ordinary inputs and the player's own kite-line
    handoff, including a death and retry, a Continue, the three
    collars and a deliberately dismissed end card; no fixtures,
    workshop starts, save edits, debug helpers or extra aim help. Its
    log has the time, level and deaths per chapter.

## What carries over from round 1

Each item of the brief V2 built from, judged on the round-2 review.

- **Closed:** the board by minute 12 (it now comes at 1:50);
  Butterhorn as a fair soft gate; the Crown floor seam; no happening
  during a boss; Zephra's release is a working act; the desktop
  right-click aim toggle; side quests keep the main quest tracked;
  quest items out of the sell list; the two-attacker cap, telegraphs
  and off-screen warning; the hero model (A1 8).
- **Still open, here:** the windglass hunt and overlapping herds (fix
  6); Harrow's length and the collar act (fix 7); a fall during Harrow
  (unverified, fix 7); snags at the edges (fixes 3 to 5, borrow 1);
  the bot falling on the Belfry glide and Gale Road (borrow 1's
  check); hits that white out (borrow 3); edges and a camera that
  pulls in (borrow 1); Kitewick's rounds and other sky-farers (borrow
  4); a quiet HUD (borrow 5); cloned raiders and plastic faces (borrow
  2); a level 1 to victory run (fix 12).
- **Left for later:** the loading screen's toy, lore line and named
  steps (half done; U2 is already 7).

## Five borrows

### 1. Edges that hold, and a camera that pulls in

Lifts W10 5 → 7, P4 5 → 7, G4 6 → 7, P3 5 → 6 (to 7 with borrow 2);
M9 7 → 8 with fixes 2 and 7.

**Build.** Falling is the danger in this sky, so the open edges stay
open; what changes is that a marked route never drops you by surprise,
nothing you fly or walk on traps you, and the camera never goes into
the world.

- **Wind-wards on marked routes.** Every edge beside a waymarked path
  (bridges, stairs, the market rim, dock edges, ledge paths on quest
  legs) gets a rail, a rope, a low wall, a cloth windbreak or a
  visible cyan wind lip that pushes a walker back. On foot, an
  unmarked edge makes the hero teeter for about 0.4 s before stepping
  off, unless the player jumps or is on the board; a deliberate dive
  still carries into a catch. After a fall the tracker's next leg
  points to a landing reachable from the current height, and the
  story objective holds. Check: the route walker covers every
  waymarked leg of the first two chapters hugging the outer side and
  never falls, and crosses the Belfry glide and the Gale Road unaided.
- **No traps.** Anything the board can fly under has room to fly out
  or is closed to the ground; if the hero has not moved for 2 s while
  input is held, it is eased free to the nearest open space. Hero and
  townsfolk have bodies that never overlap, in talk too. Check: a run
  at full board speed into every bridge underside and island support
  on the first three chapters' routes: no stall over 2 s.
- **A way up from every low shelf.** Every ledge, shelf and underside
  a player can land on has a way back that is not a fall: a rope
  ladder, a vine, a gust vent, a lift, each marked by a wind ribbon.
  Check: list the ten lowest standable places under Kitewick and the
  main islands; from each, a waymarked path is reached on foot within
  45 s.
- **Landings that catch.** Every dock, pad and stop a waypoint sends a
  board to shows the dock and the turn to the next leg before the
  player leaves the wind, and has a cyan brake ring that slows the
  board to walking speed within 6 to 8 m with a safe runout; the next
  leg (a stair foot, a door) is in view from where you stop. Check:
  arrive at Kitewick and three other docks five times each on the
  board; every arrival stops on the pad.
- **A camera that pulls in.** The third-person camera pulls in toward
  the hero rather than entering a wall, tent, bridge deck, cliff or
  foe, then eases back out; thin things (lamp posts, kite strings, the
  starting kite) fade cleanly rather than block, and no big occluder
  is shown as a stipple over the hero. In a fight the camera keeps the
  hero and the foe (or its next tell) in frame. In first person at
  melee range the camera stays at the hero's eye and a big foe's body
  never fills the lens from inside. Bloom never hides a fighter, a
  warning or a landing edge. Check: in a 15-minute run in portrait,
  landscape and desktop that visits the ledge under Kitewick, the
  foot of the east stair, the Orchard bridge underside, the low
  return cliff, a market tent, the Rootvault and Harrow at melee
  range, the camera is inside geometry in under 0.5 % of frames, and a
  screenshot at each of those spots shows the hero.

**Source.** The outside bar (no zone reaches 7 on W10, P4 or G4): Wind
Waker and Breath of the Wild, as the catalogue puts it, "a railed or
blocked lethal edge wherever a path runs beside it, no snag on a
waymarked route", and "a camera spring arm that never ends up inside
rock … the camera pulls in rather than clipping through". Closest
rooms: Brasscap R2, W10 6 ("the Longrope deck was crossed end to end
without a fall"; `cleanroom-brasscap-r2/REVIEW.md`, W10), and
Cratefall R3, P4 6 (`cleanroom-cratefall-r3/REVIEW.md`, P4).

### 2. Every seen square metre finished, nothing plastic

Lifts P3 6 → 7 (after borrow 1), P2 6 → 7, A4 7 → 8.

**Build.** This world is seen from below as often as from above: every
fall, dive, low line and recovery shows the undersides. Finish them in
the same storybook paint as the paths, and take out the few things
that read as stand-ins.

- **Undersides and recovery views.** The underside of every bridge
  (the Orchard bridge with visible cross-bracing and clear air under
  it), Kitewick's belly and the ledge under the town (the same worked
  timber, lashings and worn brass as the deck above), the long cliff
  on the low return (shaped rock, warm reflected light), the
  Rootvault shaft walls (its compass-stone and lantern language
  carried down, so the way out reads from below), the shoulders round
  Goatfell and the outer faces of the islands seen while falling get
  painted rock strata, hanging roots and moss, brass and timber
  bracing, nests, drip lanterns or kite wreckage. No plain banded face
  larger than about 8 by 8 m without a break. Check: a six-way orbit
  (six shots, 60 degrees apart, HUD off) at eight of these places, and
  one moving approach from below at four of them, one into the sun;
  no flat face fills more than a fifth of any frame, and the exit or
  landing reads before the turn.
- **Foliage.** The card-flat blossom on the cherry trees becomes
  clustered crowns with depth, and the hexagon flower clumps at
  Fisher's Cove become loose clusters of petals and stems; both keep
  their outline when the render lowers its resolution. Check: a close
  shot and a 30 m shot of each, in portrait.
- **Faces.** Oda, Maren, Tam, Ilse, Corwin, Suli, Pim and Brisa get
  painted eyes and brows, cheek colour and matte skin with no plastic
  sheen. Check: a one-metre close-up of each in the talk camera holds.
- **Raiders by outline.** The kite raiders become at least four builds
  that differ in body, wing and weapon (for example a rigger on a wide
  wing, a gunner with a long bellows gun, a boarder with grapnels and
  a captain under a crimson sail), with two faces each. Background
  townsfolk get at least six body and outfit builds. Check: with
  nameplates hidden, four raider kinds named correctly from
  silhouettes at 30 m.
- **No cost to the frame.** Check: frame time, draw calls and
  triangles at the eight orbit places, measured before and after, are
  no worse.

**Source.** Signal Dunes R2, P3 7 and P2 7: "Six-way orbits at the Salt
Road gate and in Wormgrave hold … views round the well, the repaired
wagon and ledge routes have readable props from more than one side"
(`cleanroom-signal-dunes-r2/REVIEW.md`, P3). Mossgate R3, P2 7: "One
style held from title to end card" (`cleanroom-mossgate-r3/REVIEW.md`,
P2). For the raiders, Cratefall R3, A4 8: "Every family has its own
silhouette and story" (`cleanroom-cratefall-r3/REVIEW.md`, A4).

### 3. Hits with weight, and foes that teach their answer

Lifts M7 6 → 7, A3 6 → 7, A5 6 → 7; G6 helped (no white-out).

**Build.** The fan and the glaive should feel like they move air and
bodies, every common foe should show its own answer, and every foe
should fall in its own way.

- **Three foes, three answers.** A Cragram plants its feet, charges
  and skids far enough to show a flank; a Rootling gathers itself,
  leaps, then takes a beat to pull free; a Kite Raider shows a
  committed glide and a soft landing. Each has a held windup of at
  least 0.5 s before each attack and a readable recovery. Check: in
  three fights against each, a player can name the counter from the
  windup.
- **Hit-stop and recoil.** A landed fan or glaive hit freezes the
  frame for 50 to 80 ms, a finisher or counter (the ram reversal, a
  charge into a fence) for 100 to 120 ms; the foe recoils for about
  0.2 s and slides 0.5 to 1.5 m; small foes stagger on the third hit.
  The fan is quick to first contact; the glaive commits longer and
  hits harder. A miss gives no hit feedback. Check: frame-step a clip
  of ten hits; every landed hit shows the pause and the recoil.
- **Contact you can see.** A burst of torn paper and wind at the point
  of contact, sized to the hit, in the gold and cyan of the style. No
  hit flash covers more than a tenth of the screen or hides the hero
  or the next threat, in any fight, Harrow included. Check: the
  brightest frame of a Harrow fight keeps the hero readable.
- **A string with a turn.** The fan's three-hit string ends in a gust
  finisher that throws a light foe 4 to 6 m (off an edge if there is
  one). Holding the button plays the string at an even rhythm; a tap
  on the turn, when the fan glints, adds the finisher, so mashing is
  never the best play on a phone. Check: in a log of 20 strings, the
  timed ones deal more and throw further.
- **Punishes that show.** A hit in a foe's recovery after a
  telegraphed attack deals three times the damage, shows a large
  number, and the target frame drops a chunk with a trailing bar; the
  same goes for Harrow's punish windows and a collar strike. Check:
  one punish on an elite is visible on the bar.
- **Deaths, not fades.** Each family dies its own way, for at least
  0.6 s: rams tumble and roll, the small wind sprites burst into
  ribbons, raiders' kites tear and they spiral down into the cloud,
  root creatures fold into the ground, sentinels crumble. Check: one
  clip per family.
- **Fair crowds.** Raiders land one after another, at most two at a
  time on the deck; a third circles until one is down. One committed
  attacker at a time on the starter route. A hit on the hero from a
  small foe shoves at most 2 m, so it never pushes the hero into the
  next herd. Check: across a raider landing, the log never shows a
  third attacker.

**Source.** Cratefall R3, M7 7: "the game lets one band-1 camp robot
and at most two outdoor robots attack at once … hits are crunchy with
streak multipliers, and elites and the Titan each ask for a specific
answer"; A5 7: "the mite's gather and leap, the drone's hover and
dive … deaths break apart" (`cleanroom-cratefall-r3/REVIEW.md`, M7,
A5). Mossgate R3, A3 7: "hitstop and a red hurt edge; a short hit
pause, stagger, rising numbers"; Signal Dunes R2, A3 7: "The mallet
commits longer and heavier than the sword"
(`cleanroom-mossgate-r3/REVIEW.md` and
`cleanroom-signal-dunes-r2/REVIEW.md`, A3).

### 4. The sky keeps its own time, and other sky-farers are out in it

Lifts M11 5 → 7, M1 6 → 7, A7 6 → 7, W9 6 → 7 (with fix 6), G6 7 → 8.

**Build.** The sun stays low and still, as this sky's golden hour
should; what moves is the wind and the weather, and the Reach has
other people in it.

- **A wind clock.** A cycle of about 20 minutes with four turns, shown
  as one line under the minimap ("Squall in 2:10") and on the zone
  map: Fair (the gold sky), Squall, Clearing, and Lantern Tide folded
  in as the cycle's evening turn, when cloud cover dims the sky and
  Kitewick lights its lanterns, with cyan wind and warm lamps keeping
  edges, tells and targets clear. The clock runs while the Warden is
  elsewhere in the zone and keeps its phase through Continue. Check:
  from one fixed view, four screenshots of the four turns; the line
  under the minimap counts down to each, and the phase is the same
  after a Continue.
- **Squalls you see coming.** A windsock turns and a wharf call warns
  a minute ahead; a plum storm wall is visible from across the zone
  and crosses it in about three minutes: painted rain strokes,
  lightning on the high islands, crosswinds on the bridges, wind
  rivers that run a third faster downwind and reroute round the
  storm, and glowing bridges that flicker. The marked crossing stays
  usable throughout. Check: during a squall the board downwind is
  measurably faster and one wind river takes a different line.
- **A clearing that opens a route.** After a squall the cloud sea
  drops 15 to 20 m for about three minutes and bares a low route with
  a cache or a rare on it, then rises again; it never strands the
  player (the low route always has a way up). Check: one find that
  can only be reached in the clearing.
- **Other sky-farers.** Six to eight named sky-farers (a name, a
  level, a kite colour and a calling such as Rigger or Bellows-gunner)
  ride the wind rivers on boards, fight at camps, land at docks and
  rest in Kitewick; two to four are in view near the main routes at
  any time. The Reach gets a "Sky-farers nearby" list with what each
  is doing ("Tilda Varrow, 7 Rigger, chasing the Crimson Kite"), and
  they send calls about what is happening: congratulations on a level,
  a squall warning, a rare spotted, a joke, a flight one of them has
  just set out on, with one-tap replies; one forecast question gets a
  useful bearing back. Check: in 15 minutes, count sky-farers seen and
  calls received: at least five of each; follow one setting out and
  read its call about that flight.
- **Kitewick at work.** Ten named townsfolk follow a three-stop round
  on the wind clock (stall, dock, tavern or workshop) with gestures
  that match the work; at the Lantern turn a wharf worker ties off a
  line and lights a dock lamp; in a squall they pull in awnings, tie
  down kites and shelter. Check: in one full cycle ten townsfolk change
  post, and a squall screenshot shows the awnings in.
- **Reasons to come back.** After the ending: the clearing's low
  route, a saved best time to beat on the Kite Run, and the next
  rotating contract from Wick, all kept through Continue. Check: after
  the ending, do all three; the record and the next contract survive a
  Continue.

**Source.** Driftwood R2, M11 8 and M1 8: "a planet tide that exposes
routes ('High tide, low in 2:55' under the minimap), roaming storm
fronts"; "A 'Crew nearby' list of named sailors with levels and
classes … Zone chat says grats on your level, warns of storms"
(`cleanroom-driftwood-r2/REVIEW.md`, M1, M11, G6). Its weakness is a
warning: the tide stranded the boat, so the clearing here is short and
never strands. The rounds and shelter: Mossgate R3, A7 7, "Travellers
walk through the yard and queue at shops … the wet spirit shivers and
settles in the shelter scene", and Signal Dunes R2, A7 7, "walkers
move between jobs" (`cleanroom-mossgate-r3/REVIEW.md`,
`cleanroom-signal-dunes-r2/REVIEW.md`, A7).

### 5. One quiet HUD on the phone, a full MMO HUD on desktop

Lifts U3 6 → 7, U5 6 → 7, U11 6 → 7 (with fix 8).

**Build.** On the phone the HUD steps back; on desktop it becomes the
full HUD of an online sky game.

- **One slot each.** One toast at a time, one line, 2.5 s, queued,
  with repeated loot combined; loot and level lines go to a small feed
  by the minimap that fades. One chip under the minimap that an
  activity takes over (the wind clock, an event timer, a race time):
  the tracked step and the event timer take turns in it rather than
  stacking. Check: in 30 frames sampled from a busy fight with an
  event running, never more than one toast and one chip.
- **A clear middle.** Between 30 and 70 % of the width and 22 and 75 %
  of the height, only prompts, combat numbers, the crosshair and the
  waypoint. Hint cards sit in the top band. Check: 30 frames from
  exploring, fighting and a failed crossing; nothing else in the
  middle.
- **Portrait rest.** The column of five menu icons folds into one menu
  button (a kite knot) that opens a tray; the Reach badge is the only
  call alert. HP shows on damage and in combat and fades within 4 s
  after the fight ends. At most seven fight buttons on fixed,
  safe-area thumb positions, every secondary at least 44 pt. Check: a
  portrait screenshot at rest shows the minimap, one tracker line, the
  menu button and the thumbs, nothing else; the thumb positions don't
  move through exploring, the board, aiming and a boss.
- **Hints once.** Each hint shows the first time and never again, with
  a replayable field-signs entry in the log; after a failed crossing a
  hint repeats at most once per session; a return notice clears when a
  newer one comes. Check: fail the same crossing three times; the hint
  shows once.
- **Desktop at 1440 by 900.** A chat window bottom left with Calls,
  Sky-farers and Battle tabs that collapses to an icon; HP, stamina
  and XP bars above the hotbar with its key hints; buffs and effects
  (fittings, wind boons, soaked in a squall) as small icons with
  timers beside HP; a target frame with level and con colour; a boss
  bar top centre; the minimap with the wind clock and a tracker under
  it with room for an event or a second objective; a micro-menu bottom
  right with its keys. Labels at least 13 px. Phone and desktop share
  the same call history and tracked goal. Check: at 402 × 874,
  874 × 402 and 1440 × 900, in exploring, boarding, dialogue, aiming,
  a boss and a timed event, no HUD parts overlap and the middle stays
  clear; one desktop fight screenshot shows every desktop part.

**Source.** Mossgate R3, U3 7: "At rest only the book, tracker,
minimap and thumbs; HP and the large tracker fade in quiet legs and HP
comes up in combat; an event can take over the next-step slot"
(`cleanroom-mossgate-r3/REVIEW.md`, U3). Cratefall R3, U5 8: "hotbar
with keybinds, HP, energy and XP bars, a chat window with tabs, the
tracker on the right, a minimap with clock and a micro-menu bottom
right, reading like GW2"; U11 7: "Each tip … appeared once, near the
action that needed it" (`cleanroom-cratefall-r3/REVIEW.md`, U5, U11).
Thumb sizes: the catalogue's U4 outside bar (Genshin on a phone).

## Projected scores

After the fix-first list and the five borrows. Only changed criteria
are listed; every other criterion keeps its review score. U4 and P6
stay `?` and out of the means.

| Id  | Now | Then | Why                                          |
|-----|----:|-----:|----------------------------------------------|
| G4  |   6 |    7 | Borrow 1: the camera pulls in                |
| G6  |   7 |    8 | Borrow 4 squalls; borrow 3 caps the flash    |
| W9  |   6 |    7 | Fix 6 ends the stall; sky-farers and calls   |
| W10 |   5 |    7 | Fixes 3 to 5; borrow 1 wards and landings    |
| M1  |   6 |    7 | Borrow 4: sky-farers, calls, rounds          |
| M4  |   7 |    8 | Fixes 8 to 10: calls, the text, Oda's loop   |
| M7  |   6 |    7 | Borrow 3; fix 7 (Harrow)                     |
| M9  |   7 |    8 | Fixes 2 and 7; borrow 1 (no lens in a boss)  |
| M11 |   5 |    7 | Borrow 4: weather, wind clock, return loops  |
| A3  |   6 |    7 | Borrow 3: hit-stop, recoil, contact          |
| A4  |   7 |    8 | Borrow 2: four raider builds                 |
| A5  |   6 |    7 | Borrow 3: windups, deaths                    |
| A7  |   6 |    7 | Borrow 4: ten rounds, squall shelter         |
| U3  |   6 |    7 | Borrow 5: one toast, one chip, clear middle  |
| U5  |   6 |    7 | Borrow 5: chat window, bars, buffs           |
| U11 |   6 |    7 | Fix 8; borrow 5 hints once                   |
| P2  |   6 |    7 | Borrow 2: faces, foliage, no stipple         |
| P3  |   5 |    7 | Borrows 1 and 2: undersides, six-way orbits  |
| P4  |   5 |    7 | Fixes 3 and 4; borrow 1                      |
| P5  |   6 |    7 | Fixes 2, 3, 4, 9 and 11                      |

| Cat | Now  | Then | Sum                     |
|-----|-----:|-----:|-------------------------|
| G   | 7.17 | 7.50 | 45 / 6                  |
| W   | 7.25 | 7.50 | 90 / 12                 |
| M   | 6.75 | 7.25 | 87 / 12                 |
| A   | 6.88 | 7.38 | 59 / 8                  |
| U   | 6.90 | 7.20 | 72 / 10                 |
| P   | 6.00 | 7.00 | 42 / 6                  |
| All | 6.82 | 7.30 | mean of the six         |

The risk is in P: P4 and W10 at 7 would be the best in any room (none
is above 6), and P reaches 7 only if borrows 1 and 2 both land in
full; with one cut, P stays near 6.7. M11 at 7 rests on weather, the
wind clock's Lantern turn and three return loops under a fixed sun;
if a true night is required it is 6. U5 could reach 8 if the desktop
HUD lands whole; it is held at 7.

## Not this round

- A true day and night: the zone's own description fixes a golden hour
  that never ends; the wind clock's Lantern turn is the change instead.
  Jake can rule.
- Loot and economy (M5 6): hinted caches off the line that pay marks
  and a fitting part, and a later fitting tier as a long sink.
- The loading screen's toy, lore line and named steps (U2 already 7).
- Climbing for the hero (A2 7, M8 8).
- The minimap stacking Kitewick's layers on top of each other (U6 7).
- Item comparison and what a stat does (U8 7).
- New islands, chapters, a replacement finale or online services.
- Splitting the 7.28 MB main chunk and phone frame rate (P6 `?`).
- Audio mix and cue weight, unheard until Jake listens (M10 7).

## Where the drafts differed

- **Edges and the camera: a borrow, not a fix.** Codex put the edge
  rails, landings and camera clearance in fix first (its 1 and 4);
  Opus made them borrow 1 from the outside bar. Kept as borrow 1: the
  review lists them as its top two gaps, not in its fix-first list,
  and they are the room's three lowest rows (W10, P4, G4). Codex's
  specific parts (the late brake, return legs at the current height,
  Oda and the Warden spaced in talk, bloom on edges, the east stair
  and the Rootvault in the camera check) are folded in, and its
  first-arrival overshoot stays a fix (5).
- **Caches that pay for a fitting (Codex borrow 5, M5 and W9).** Left
  for a later round: it lifts two 6s by one each, where borrow 1 lifts
  three 5s and a 6 in the weakest category; W9 is lifted by fix 6 and
  borrow 4 anyway. Its "best time on the Kite Run" and "next contract"
  survive as return loops in borrow 4.
- **Day and night.** Codex proposed a 15-minute day with a short
  plum-blue night; Opus a wind clock under a fixed sun. Kept the wind
  clock: the zone's own description and look doc fix "a golden hour
  that never ends" and "the sun stays put". Codex's forecast on the
  map, the clock running while away and keeping its phase through
  Continue, the windsock and wharf warning and the through route kept
  open are joined into it.
- **Undersides (borrow 2).** Both had it; Opus's version also takes
  the faces and the cloned raiders. Codex's iPhone frame target is
  dropped as a check, since P6 stays `?` until a real phone; a
  before-and-after frame-time guard stands in.
- **Hits (borrow 3).** Joined: Opus's hit-stop, finisher, punishes and
  deaths, with Codex's three foes that each teach an answer, the fan
  against glaive commitment and a miss without feedback.
- **HUD (borrow 5).** Joined: Opus's slots and clear middle, with
  Codex's thumb sizes, the three screen sizes and shared call history.
  Codex projected U5 to 8; held at 7 here.
- **Harrow's length (fix 7).** Opus asked 6 to 10 minutes, Codex 4 to
  6; merged at 60 to 150 s for the first act (the round-1 bar) and 5
  to 8 minutes for a first win. Codex's "make Zephra's release read as
  required" is dropped: the review finds the release working.
- **Oda's opening wall (fix 8).** Only Opus had it; kept, the review
  names it under W1 and U11.
- **Projected W.** Opus's table gave 7.33 with both W9 and W10 raised;
  the sum is 90 / 12 = 7.50.

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "merged",
 "review_sha": "e932bcdd7b436c6e29734798d21321c2eae600ac",
 "fix_first": ["The end card closes on the jump key",
               "First person loses its hands and crossbow after Continue",
               "The board wedges under the Orchard bridge",
               "The ledge under Kitewick has no way back up",
               "The first arrival at Kitewick overshoots",
               "The first sliver hunt stalls",
               "The final boss can't be finished unaided",
               "Oda's talk walls the opening and loops in the finale",
               "The Reach's calls are empty",
               "A broken dialogue line",
               "Saves late in a run",
               "Prove done: one unaided run from level 1 to the end card"],
 "borrows": [{"title": "Edges that hold, and a camera that pulls in",
              "criteria": ["W10", "P4", "G4", "P3"],
              "source": "outside (Wind Waker, Breath of the Wild); Brasscap R2, Cratefall R3"},
             {"title": "Every seen square metre finished, nothing plastic",
              "criteria": ["P3", "P2", "A4"],
              "source": "Signal Dunes R2, Mossgate R3, Cratefall R3"},
             {"title": "Hits with weight, and foes that teach their answer",
              "criteria": ["M7", "A3", "A5"],
              "source": "Cratefall R3, Mossgate R3, Signal Dunes R2"},
             {"title": "The sky keeps its own time, and other sky-farers are out in it",
              "criteria": ["M11", "M1", "A7", "W9", "G6"],
              "source": "Driftwood R2, Mossgate R3, Signal Dunes R2"},
             {"title": "One quiet HUD on the phone, a full MMO HUD on desktop",
              "criteria": ["U3", "U5", "U11"],
              "source": "Mossgate R3, Cratefall R3"}],
 "projected": {"G": 7.5, "W": 7.5, "M": 7.25, "A": 7.38, "U": 7.2,
               "P": 7.0}}
```
