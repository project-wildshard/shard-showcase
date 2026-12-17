# Round-2 brief: Sky Reach

> Written by: Claude (the opus writer, Opus 5.5)

| Field    | Value                                                    |
|----------|----------------------------------------------------------|
| Room     | Sky Reach (`sky-reach`), V2 full remake                  |
| Review   | `cleanroom-sky-reach-r2/REVIEW.md`, merged 2026-12-17    |
| SHA      | `e932bcdd7b436c6e29734798d21321c2eae600ac` (game d5d15e8)|
| Overall  | 6.82 (R1 was 5.84)                                       |
| G W M    | 7.17, 7.25, 6.75                                         |
| A U P    | 6.88, 6.90, 6.00                                         |
| Weakest  | P 6.00, then M 6.75, A 6.88, U 6.90                      |
| Author   | opus                                                     |
| Date     | 2026-12-17                                               |
| Builds   | V3                                                       |

The aim is every category at 7 or more, polish first. Graphics and
world already clear 7; polish is a full point short, and the MMO feel,
animation and HUD sit just under. The weakest rows are built well and
physics (W10, P4, P3 at 5) and world systems (M11 at 5).

Keep what works: flying is the game (the board, wind rivers, gust
vents, the dive and catch, Kitewick on its line), Kitewick is a real
hub, and the gold-and-plum painted look reads from the first frame.
Nothing below may slow the board, shrink the sky or dull the light.

## Fix first

Everything broken before any new work. No criterion scored 0 to 2;
these are the broken mechanics, the steps a player can't finish and
the review's fix-first list.

1. **The end card closes on the jump key.** What: when "The winds
   return" card appears after the town comes home, its "Keep
   exploring" button takes focus, so one press of Space (jump)
   dismisses the card the instant it shows. Where: the end of the main
   quest. Check: press Space ten times in the three seconds after the
   card appears; it is still up. Only a deliberate tap or click on
   Keep exploring (or Enter after the card has been up for 1.5 s)
   closes it.

2. **First person loses its hands and crossbow after Continue.** What:
   after a Continue, drawing the bellows crossbow shows only the
   crosshair. Where: any ranged draw after loading a save. Check: draw
   the crossbow after a fresh start, after a same-tab reload and
   Continue, and after a full browser quit and Continue; the hands,
   the crossbow and its pump dial show in all three.

3. **The board wedges under the Orchard bridge.** What: the board
   flies into the gap under the Orchard rope bridge (near -155, 235,
   13), stops dead for 30 s, and the camera sits half inside the deck.
   Where: the low line under the bridge on the way to Kitewick. Check:
   drive the board into the bridge's underside from eight headings at
   full speed; every run is moving again within 2 s and the camera is
   never inside the deck.

4. **The ledge under Kitewick has no way back up.** What: a walker who
   drops off the market lands on a ledge under the town whose only
   exit is jumping into the cloud sea. Where: under Kitewick's market.
   Check: from the ledge, reach the market on foot within 45 s without
   falling.

5. **The first arrival at Kitewick overshoots.** What: at the end of
   the first wind crossing the board's momentum carries the player past
   an unmarked stop, then they hunt for the bottom of the stairs.
   Where: the first arrival at Kitewick, about four minutes in. Check:
   five fresh runs each stop on the landing on the first try and reach
   the foot of the stairs within 20 s of landing.

6. **The first sliver hunt stalls.** What: right after chapter one, the
   step to gather windglass slivers at Goatfell names several sources
   but marks none, and the herds sit so close that one shove pushes
   the player into the next. A fresh player was at 0 of 5 at the
   15-minute mark after two trips back to Westgate. Where: Goatfell,
   chapter two. Check: every source shows on the map and minimap with
   a waypoint to the nearest; the first source tried drops a sliver;
   at least 15 m between the edges of two herds; a fresh hand-played
   run has 5 of 5 by 15:00 on the game clock.

7. **The final boss can't be finished unaided.** What: Harrow's pool
   (8,712 HP against hits of 30 to 50) is about two hundred landed
   hits, and the circling collars in his second act could not be hit
   by hand without tracking help. Where: the Storm Crown, all three
   acts. Check: at level 12 with the gear the story gives, the first
   act takes two to three minutes of landed hits; a hit in his
   recovery after the dash lane takes a visible chunk (about a
   twentieth of the bar); each collar slows at a marked point once a
   lap for at least 1.5 s, and one full-pump bolt breaks it; the whole
   fight runs 6 to 10 minutes. Three hand attempts with only the aim
   help any player has: at least two wins.

8. **Oda's talk loops in the finale and walls the opening.** What: in
   the finale her first, default choice is "Ask how to read the field
   signs", which loops her lecture; at the start the same talk stacks
   paragraphs between the kite handoff and control. Where: Westgate at
   the start, and the epilogue. Check: in the epilogue, confirming the
   default choice three times moves the story on, and the lecture is
   the last choice once heard; from the kite handoff to control takes
   at most three short boxes of two lines and 20 s, and the rest of the
   signs are taught in the first fight.

9. **The Reach's calls are empty.** What: the calls list was empty in
   fresh play, and after a restart the calls that had come were gone.
   Where: the Reach (the chat icon). Check: at least one call in the
   first three minutes and one every two to four minutes while
   playing; the list is the same before a full browser quit and after
   Continue.

10. **A broken dialogue line.** What: a choice reads "Choose Take the
    line at the Kite Run pennant". Check: no dialogue or choice text
    anywhere has "Choose" followed by a capitalised verb.

11. **Saves late in a run.** What: an older checkpoint was restored
    after a full browser quit in earlier builds; it did not show this
    time, but quitting right after a new objective or at the ending was
    not tried. Check: quit the browser right after a new objective
    appears, and right after the end card, five times each; Continue
    restores the same quest step, level, marks and board every time,
    with no reward paid twice.

12. **Prove done.** What: every end-to-end run so far used save
    fixtures, workshop starts, a route bot or tracking help for the
    late game. Check: one recorded run on a fresh profile from level 1
    to "The winds return" card with no fixtures, no workshop starts, no
    debug helpers and no extra aim help; its log has the time, level
    and deaths per chapter.

## The round-1 brief: what carries over

Status per item of the brief V2 built from, judged on the round-2
review alone.

Fixes:

- Windglass per kill, board by minute 12: the board now comes at
  1:50, closed; the windglass hunt still stalls, open as fix 6.
- Butterhorn and pulls near the level-2 route: Butterhorn is now a
  fair soft gate; herds that overlap stay open, in fix 6.
- Crown floor seam: not seen, closed as far as played.
- No happening during a boss: not seen, closed as far as played.
- A fall during Harrow returns to the rim: not reported, unverified.
- Zephra required, phase one in 60 to 150 s: the act exists, but
  Harrow is spongy and the collars untrackable; open as fix 7.
- Desktop right-click aim toggle: closed.
- Side quests keep the main quest tracked: not reported, closed.
- Quest items in a sell list: not reported, closed.
- No snag at the basket or stalls; the glaive clears her head: new
  snags (the ledge, the bridge, the hero inside Oda); open as fixes 3
  and 4 and borrow 1.
- A loading screen with a toy, lore and named steps: half done (a
  painted card with a status line); still open, left for a later round
  (U2 is already 7).
- The bot crosses the Belfry glide and the Gale Road: the room's bot
  still fell to Fisher's Cove twice; open, in borrow 1's check.
- A recorded level 1 to victory run: open as fix 12.

Borrows:

- Fair fights: the two-attacker cap, telegraphs and off-screen
  chevron hold, closed; "hits tint, never white out" is still open,
  in borrow 4.
- Edges that hold, a camera that pulls in: open, borrow 1.
- Kitewick lives: open (townsfolk hold their posts, no other
  sky-farers), borrow 3.
- A quiet HUD: open, borrow 5.
- Props and figures up close: the hero is done (A1 8); cloned raiders
  and plastic faces stay open, borrow 2.

## Five borrows

### 1. Edges that hold, and a camera that pulls in

Lifts W10 5 → 7, P4 5 → 7, G4 6 → 7, P3 5 → 6 (with borrow 2 to 7);
M8 holds at 8.

**Build.** Falling is the danger in this sky, so the open edges stay
open; what changes is that a marked route never drops you by surprise,
nothing you fly or walk on traps you, and the camera never goes into
the world.

- **Wind-wards on marked routes.** Every edge beside a waymarked path
  (bridges, stairs, the market rim, dock edges, ledge paths on quest
  legs) gets a rail, a rope, a low wall, a cloth windbreak or a
  visible cyan wind lip that pushes a walker back. On foot, an
  unmarked edge makes the hero teeter for about 0.4 s before stepping
  off, unless the player jumps or is on the board. Check: the route
  bot walks every waymarked leg of the first two chapters hugging the
  outer side and never falls; it also crosses the Belfry glide and the
  Gale Road unaided.
- **No traps.** Anything the board can fly under has room to fly out,
  or is closed to the ground; if the hero has not moved for 2 s while
  input is held, it is eased free to the nearest open space. Hero and
  townsfolk have bodies that never overlap (no clipping into Oda).
  Check: a bot run at full board speed into every bridge underside and
  island support on the first three chapters' routes: no stall over
  2 s.
- **A way up from every low shelf.** Every ledge, shelf and underside
  a player can land on has a way back that is not a fall: a rope
  ladder, a vine, a gust vent, a lift, each marked by a wind ribbon.
  Check: list the ten lowest standable places under Kitewick and the
  main islands; from each, a waymarked path is reached on foot within
  45 s.
- **Landings that catch.** Every dock, pad and stop the waypoint sends
  a board to has a cyan brake ring that slows the board to walking
  speed within 6 to 8 m, and the next leg (a stair foot, a door) is in
  view from where you stop. Check: arrive at Kitewick and three other
  docks five times each on the board; every arrival stops on the pad.
- **A camera that pulls in.** The third-person camera pulls in toward
  the hero rather than entering a wall, tent, bridge deck, cliff or
  foe; thin things (lamp posts, kite strings, the starting kite) fade
  cleanly rather than block, and no big occluder is shown as a stipple
  over the hero. In a fight the camera keeps the hero and the foe in
  frame. In first person at melee range the camera stays at the
  hero's eye and a big foe's body never fills the lens from inside.
  Check: in a 15-minute run that visits the ledge under Kitewick, the
  Orchard bridge underside, the low return cliff, a market tent and
  Harrow at melee range, the camera is inside geometry in under 0.5 %
  of frames, and a screenshot at each of those five spots shows the
  hero.

**Source.** The outside bar (no zone reaches 7 on W10, P4 or G4):
Wind Waker and Breath of the Wild, as the catalogue puts it, "a railed
or blocked lethal edge wherever a path runs beside it, no snag on a
waymarked route", and "a camera spring arm that never ends up inside
rock … the camera pulls in rather than clipping through". Closest
rooms: Brasscap R2, W10 6 ("the Longrope deck was crossed end to end
without a fall"; `cleanroom-brasscap-r2/REVIEW.md`, W10), and
Cratefall R3, W10 and P4 6 ("the zone's bot walked every leg asked of
it without sticking", the outpost mast as a way home;
`cleanroom-cratefall-r3/REVIEW.md`, W10, P4).

### 2. Every seen square metre finished, nothing plastic

Lifts P3 5 → 7 (with borrow 1), P2 6 → 7, A4 7 → 8; A6 holds at 7.

**Build.** This world is seen from below as often as from above: every
fall, dive and low line shows the undersides. Finish them in the same
storybook paint as the paths, and take out the few things that read as
stand-ins.

- **Undersides and recovery views.** The underside of every bridge,
  Kitewick's belly, the ledge under the town, the long cliff on the low
  return, the Rootvault shaft walls, the shoulders round Goatfell and
  the outer faces of the islands seen while falling get painted rock
  strata, hanging roots and moss, brass and timber bracing, nests,
  drip lanterns or kite wreckage. No plain banded face larger than
  about 8 by 8 m without a break. Check: a six-way orbit (six shots,
  60 degrees apart, HUD off) at eight of these places; no flat face
  fills more than a fifth of any frame.
- **Foliage.** The card-flat blossom on the cherry trees becomes
  clustered crowns with depth, and the hexagon flower clumps at
  Fisher's Cove become loose clusters of petals and stems; both keep
  their outline when the render lowers its resolution. Check: a
  close shot and a 30 m shot of each, in portrait.
- **Faces.** Oda, Maren, Tam, Ilse, Corwin, Suli, Pim and Brisa get
  painted eyes and brows, cheek colour and matte skin with no plastic
  sheen. Check: a one-metre close-up of each in the talk camera holds.
- **Raiders by outline.** The kite raiders become at least four builds
  that differ in body, wing and weapon (for example a rigger on a wide
  wing, a gunner with a long bellows gun, a boarder with grapnels, and
  a captain under a crimson sail), with two faces each. Background
  townsfolk get at least six body and outfit builds. Check: with
  nameplates hidden, four raider kinds named correctly from
  silhouettes at 30 m.

**Source.** Signal Dunes R2, P3 7 and P2 7: "Six-way orbits at the
Salt Road gate and in Wormgrave hold … views round the well, the
repaired wagon and ledge routes have readable props from more than one
side" (`cleanroom-signal-dunes-r2/REVIEW.md`, P3; its orbit montage).
Mossgate R3, P2 7: "One style held from title to end card"
(`cleanroom-mossgate-r3/REVIEW.md`, P2). For the raiders, Cratefall
R3, A4 8: "Every family has its own silhouette and story"
(`cleanroom-cratefall-r3/REVIEW.md`, A4).

### 3. The sky keeps its own time, and other sky-farers are out in it

Lifts M11 5 → 7, M1 6 → 7, A7 6 → 7, W9 6 → 7, G6 7 → 8.

**Build.** The sun stays low and still, as this sky's golden hour
should; what moves is the wind and the weather, and the Reach has
other people in it.

- **A wind clock.** A cycle of about 20 minutes with four turns, shown
  as one line under the minimap ("Squall in 2:10"): Fair (the gold
  sky), Squall, Clearing, and Lantern Tide folded in as the cycle's
  evening turn. Check: from one fixed view, four screenshots of the
  four turns; the line under the minimap counts down to each.
- **Squalls you see coming.** A plum storm wall is visible from across
  the zone a minute before it arrives and crosses the zone in about
  three minutes: painted rain strokes, lightning on the high islands,
  crosswinds on the bridges, wind rivers that run a third faster
  downwind and reroute round the storm, and glowing bridges that
  flicker. Check: during a squall, the board downwind is measurably
  faster, and one wind river takes a different line.
- **A clearing that opens a route.** After a squall the cloud sea
  drops 15 to 20 m for about three minutes and bares a low route with
  a cache or a rare on it, then rises again; it never strands the
  player (the low route always has a way up). Check: one find that can
  only be reached in the clearing.
- **Other sky-farers.** Six to eight named sky-farers (a name, a
  level, a kite colour and a calling such as Rigger or Bellows-gunner)
  ride the wind rivers on boards, fight at camps, land at docks and
  rest in Kitewick; two to four are in view near the main routes at
  any time. The Reach gets a "Sky-farers nearby" list with what each
  is doing ("Tilda Varrow, 7 Rigger, chasing the Crimson Kite"), and
  they send calls: congratulations on a level, a squall warning, a
  rare spotted, a joke, with one-tap replies. Check: in 15 minutes,
  count sky-farers seen and calls received: at least five of each.
- **Kitewick at work.** Ten named townsfolk follow a three-stop round
  on the wind clock (stall, dock, tavern or workshop); in a squall
  they pull in awnings, tie down kites and shelter; in the clearing
  some go down to the low dock. Check: in one full cycle, ten
  townsfolk change post, and a squall screenshot shows the awnings in.

**Source.** Driftwood R2, M11 8 and M1 8: "A 15-minute day with a
short blue night, a planet tide that exposes routes ('High tide, low
in 2:55' under the minimap), roaming storm fronts"; "A 'Crew nearby'
list of named sailors with levels and classes … sailors in boats at
sea … Zone chat says grats on your level, warns of storms"; G6 8: "A
storm front sailed into had rain, a lightning bolt and a waterspout"
(`cleanroom-driftwood-r2/REVIEW.md`, M1, M11, G6;
`~/projects/game-demos/driftwood-clean-room/docs/media/features/`
`storm-front-p.jpg` and `day-dawn-p.jpg` to `day-night-p.jpg`). Its
weakness is a warning: the tide stranded the boat for minutes, so the
clearing here is short and never strands. The rounds and the squall
shelter from Mossgate R3, A7 7: "Travellers walk through the yard and
queue at shops … the wet spirit shivers and settles in the shelter
scene" (`cleanroom-mossgate-r3/REVIEW.md`, A7).

### 4. Hits with weight

Lifts M7 6 → 7, A3 6 → 7, A5 6 → 7; W5 holds at 8.

**Build.** The fan and the glaive should feel like they move air and
bodies, and every foe should fall in its own way.

- **Hit-stop and recoil.** A landed fan or glaive hit freezes the
  frame for 50 to 80 ms, a finisher or counter (the ram reversal, a
  charge into a fence) for 100 to 120 ms; the foe recoils for about
  0.2 s and slides 0.5 to 1.5 m; small foes stagger on the third hit.
  Check: frame-step a clip of ten hits; every landed hit shows the
  pause and the recoil.
- **Contact you can see.** A burst of torn paper and wind at the point
  of contact, sized to the hit, in the gold and cyan of the style. No
  hit flash covers more than a tenth of the screen or hides the hero,
  in any fight, the boss included. Check: the brightest frame of a
  Harrow fight keeps the hero readable.
- **A string with a turn.** The fan's three-hit string ends in a gust
  finisher that throws a light foe 4 to 6 m (off an edge if there is
  one). Holding the button plays the string at an even rhythm; a tap on
  the turn, when the fan glints, adds the finisher, so mashing is never
  the best play on a phone. Check: in a log of 20 strings, the timed
  ones deal more and throw further.
- **Punishes that show.** A hit in a foe's recovery after a telegraphed
  attack deals three times the damage, shows a large number, and the
  target frame drops a chunk with a trailing bar. Check: one punish on
  an elite is visible on the bar.
- **Deaths, not fades.** Each family dies its own way, for at least
  0.6 s: rams tumble and roll, the small wind sprites burst into
  ribbons, raiders' kites tear and they spiral down into the cloud,
  root creatures fold into the ground, sentinels crumble. Small foes
  get a held windup pose of at least 0.5 s before each attack. Check:
  one clip per family.
- **Fair crowds.** Raiders land at most two at a time; a third circles
  until one is down. A hit on the hero from a small foe shoves at most
  2 m, so it never pushes the hero into the next herd. Check: across a
  raider landing, the log never shows a third attacker.

**Source.** Cratefall R3, M7 7: "the game lets one band-1 camp robot
and at most two outdoor robots attack at once … hits are crunchy with
streak multipliers, and elites and the Titan each ask for a specific
answer"; A5 7: "deaths break apart" (`cleanroom-cratefall-r3/REVIEW.md`,
M7, A5; `~/projects/game-demos/showcase-zone-clean-room/docs/media/`
`clips/sword-string-finisher.mp4`). Mossgate R3, A3 7: "hitstop and a
red hurt edge; a short hit pause, stagger, rising numbers"
(`cleanroom-mossgate-r3/REVIEW.md`, A3).

### 5. One quiet HUD, and a desktop MMO HUD

Lifts U3 6 → 7, U5 6 → 7, U11 6 → 7 (with fix 8).

**Build.** On the phone the HUD steps back; on desktop it becomes the
full HUD of an online sky game.

- **One slot each.** One toast at a time, one line, 2.5 s, queued;
  loot and level lines go to a small feed by the minimap that fades.
  One chip under the minimap that an activity takes over (the wind
  clock, an event timer, a race time): the tracked step and the event
  timer take turns in it rather than stacking. Check: in 30 frames
  sampled from a busy fight with an event running, never more than
  one toast and one chip.
- **A clear middle.** Between 30 and 70 % of the width and 22 and 75 %
  of the height, only prompts, combat numbers, the crosshair and the
  waypoint. Hint cards sit in the top band. Check: 30 frames from
  exploring, fighting and a failed crossing; nothing else in the
  middle.
- **Portrait rest.** The column of five menu icons folds into one menu
  button (a kite knot) that opens a tray. HP shows on damage and in
  combat and fades 4 s after the fight ends. Check: a portrait
  screenshot at rest shows the minimap, one tracker line, the menu
  button and the thumbs, nothing else.
- **Hints once.** Each hint shows the first time and never again; after
  a failed crossing a hint repeats at most once per session; a return
  notice clears when a newer one comes. Check: fail the same crossing
  three times; the hint shows once.
- **Desktop at 1440 by 900.** A chat window bottom left with Calls,
  Sky-farers and Battle tabs that collapses to an icon; HP, stamina
  and XP bars above the hotbar with its key hints; buffs and effects
  (fittings, wind boons, soaked in a squall) as small icons with
  timers beside HP; a target frame with level and con colour; a boss
  bar top centre; the minimap with the wind clock; a micro-menu
  bottom right with its keys. Labels at least 13 px. Check: one desktop
  screenshot in a fight shows every part, none overlapping, the middle
  clear.

**Source.** Mossgate R3, U3 7: "At rest only the book, tracker,
minimap and thumbs; HP and the large tracker fade in quiet legs and HP
comes up in combat; an event can take over the next-step slot"
(`cleanroom-mossgate-r3/REVIEW.md`, U3). Cratefall R3, U5 8: "hotbar
with keybinds, HP, energy and XP bars, a chat window with tabs, the
tracker on the right, a minimap with clock and a micro-menu bottom
right, reading like GW2"; U11 7: "Each tip appeared once, near the
action that needed it" (`cleanroom-cratefall-r3/REVIEW.md`, U5;
`~/projects/game-demos/showcase-zone-clean-room/docs/media/hud/`
`exploring-d.jpg`, `fighting-d.jpg`, `menu-tray-d.jpg`).

## Projected scores

After the fix-first list and the five borrows. Only changed criteria
are listed; every other criterion keeps its review score.

| Id  | Now | Then | Why                                          |
|-----|----:|-----:|----------------------------------------------|
| G4  |   6 |    7 | Borrow 1: the camera pulls in                |
| G6  |   7 |    8 | Borrow 3 squalls; borrow 4 caps the flash    |
| W9  |   6 |    7 | Fix 6 ends the stall; squalls, sky-farers    |
| W10 |   5 |    7 | Fixes 3 to 5; borrow 1 wards and landings    |
| M1  |   6 |    7 | Borrow 3: sky-farers, calls, rounds          |
| M4  |   7 |    8 | Fixes 8 to 10: calls, text, Oda's loop       |
| M7  |   6 |    7 | Borrow 4; fix 7 (Harrow)                     |
| M9  |   7 |    8 | Fix 2; borrow 1 (no lens inside the boss)    |
| M11 |   5 |    7 | Borrow 3: weather and the wind clock         |
| A3  |   6 |    7 | Borrow 4: hit-stop, recoil, contact          |
| A4  |   7 |    8 | Borrow 2: four raider builds                 |
| A5  |   6 |    7 | Borrow 4: deaths, windups                    |
| A7  |   6 |    7 | Borrow 3: ten rounds, squall shelter         |
| U3  |   6 |    7 | Borrow 5: one toast, one chip, clear middle  |
| U5  |   6 |    7 | Borrow 5: chat window, bars, buffs           |
| U11 |   6 |    7 | Fix 8; borrow 5 hints once                   |
| P2  |   6 |    7 | Borrow 2: faces, foliage, no stipple         |
| P3  |   5 |    7 | Borrows 1 and 2: undersides, six-way orbits  |
| P4  |   5 |    7 | Fixes 3 and 4; borrow 1                      |
| P5  |   6 |    7 | Fixes 2, 3, 4, 9 and 11                      |

| Cat | Now  | Then |
|-----|-----:|-----:|
| G   | 7.17 | 7.50 |
| W   | 7.25 | 7.33 |
| M   | 6.75 | 7.25 |
| A   | 6.88 | 7.38 |
| U   | 6.90 | 7.20 |
| P   | 6.00 | 7.00 |
| All | 6.82 | 7.28 |

U4 and P6 stay `?` until Jake plays on a phone. The risk is in P: P4
and W10 at 7 would be the best in any room (no room is above 6), and
P reaches 7 only if borrows 1 and 2 both land in full. If one of them
is cut, P stays near 6.7.

## Not this round

- A true day and night: this sky's own brief fixes the sun low and
  still; the wind clock gives the change instead. Jake can rule.
- Loot and economy (M5 6): a long sink and a bag worth caring about.
- The loading screen's toy, lore line and named steps (U2 already 7).
- Hinted caches that pay more than a view (W8 already 7).
- A time to beat on the Kite Run (W7 already 8).
- Climbing for the hero (A2 7, M8 8).
- The minimap stacking Kitewick's layers on top of each other (U6 7).
- Item comparison and what a stat does (U8 7).
- Splitting the 7.28 MB main chunk and phone frame rate (P6 `?`).
- Audio mix and cue weight, unheard until Jake listens (M10 7).

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "opus",
 "review_sha": "e932bcdd7b436c6e29734798d21321c2eae600ac",
 "fix_first": ["The end card closes on the jump key",
               "First person loses its hands and crossbow after Continue",
               "The board wedges under the Orchard bridge",
               "The ledge under Kitewick has no way back up",
               "The first arrival at Kitewick overshoots",
               "The first sliver hunt stalls",
               "The final boss can't be finished unaided",
               "Oda's talk loops in the finale and walls the opening",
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
             {"title": "The sky keeps its own time, and other sky-farers are out in it",
              "criteria": ["M11", "M1", "A7", "W9", "G6"],
              "source": "Driftwood R2, Mossgate R3"},
             {"title": "Hits with weight",
              "criteria": ["M7", "A3", "A5"],
              "source": "Cratefall R3, Mossgate R3"},
             {"title": "One quiet HUD, and a desktop MMO HUD",
              "criteria": ["U3", "U5", "U11"],
              "source": "Mossgate R3, Cratefall R3"}],
 "projected": {"G": 7.5, "W": 7.33, "M": 7.25, "A": 7.38, "U": 7.2,
               "P": 7.0}}
```
