# Round-2 brief: Sky Reach

> Written by: Claude (Opus 5.6, merger). Drafts by Claude (Opus 5.6)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Sky Reach (`sky-reach`), clean room.
- **Review:** the round-2 merged review of 2026-12-17, made at
  `e932bcdd7b436c6e29734798d21321c2eae600ac`. Overall **6.82**, tied
  fifth of the nine clean rooms.
- **Date:** 2026-12-22. A refresh: it replaces the room's current brief.

| Category                | Score | Under 7 today           |
|-------------------------|------:|-------------------------|
| G Graphics              |  7.17 | G4 6                    |
| W Zone, content, world  |  7.25 | W9 6, W10 5             |
| M Fun MMO               |  6.75 | M1 6, M5 6, M7 6, M11 5 |
| A Animated and detailed |  6.88 | A3 6, A5 6, A7 6        |
| U UI and HUD            |  6.90 | U3 6, U5 6, U11 6       |
| P Polished, no slop     |  6.00 | P2 6, P3 5, P4 5, P5 6  |

**Weakest first:** P, then M, A and U.

**Since the review:** ten commits, all documents, trailer and capture
tools. The game itself is unchanged, so no commit fixes a gap and every
item below still stands.

**Keep:** flying, Kitewick as a hub that flies, the painted evening
look, the bosses' own answers (fence, vane, hauling ring) and the
ending.

## Fix first

Nothing scored 0 to 2. Confirm each is still broken, then fix in order.

1. **The camera goes inside things.** It enters the ground under
   Kitewick, a tent, the deck of the Orchard bridge (half the screen
   black), the cliff on the low return below Fisher's Cove, Oda at
   talking distance, and Harrow when the crossbow is drawn at melee
   range. Pull in smoothly along the camera's own line, never pass
   through, and ease back out. With a big foe at arm's reach in first
   person, keep the lens outside its body. The starting kite and the
   lamp posts should not block the view either.
   *Check:* walk and fly the main route, both interiors and those six
   spots, turning a full circle every 10 m. The lens is never inside a
   solid, and one surface never covers more than half the screen for
   over half a second. Two minutes at contact range with Harrow, Grask,
   the Keelwarden and Butterhorn give the same result.

2. **Places that hold the player.** The board wedges under the Orchard
   bridge and did not move for 30 s. The ledge under Kitewick has no way
   off but jumping. The cliff below Fisher's Cove holds a player who
   pushes along it.
   *Check:* at all three, on foot and on the board, slow and at cruise
   speed, the player is moving again within 2 s, and a visible way leads
   back to the road within 45 s.

3. **Edges and the first landing.** Both reviewers fell or overshot
   early. The first board flight carries past Kitewick, the dock's first
   view points past the stair, and from below the marker shows the top
   of a stair whose foot is hard to find. Falling is this zone's danger
   and stays; falling by accident on a marked path does not. Give paths
   beside a drop a rope rail, kerb or lip that stops a walk but not a
   jump, dash or knockback. Give the first dock a catching net or a
   brake of wind, with a painted mark to aim at. Frame the lit foot of
   the stair from the landing, and hold the marker there until the
   player is on it.
   *Check:* ten walks from Westgate through Kitewick to Goatfell with a
   steady 10-degree steering error give at most one fall in all. Five
   first flights in five stop on the dock with the stick held forward.
   The marker never flips on the stair.

4. **The first sliver hunt has no target.** On Goatfell the step names
   several sources and marks none; one reviewer was still at 0 of 5
   after fifteen minutes. Overlapping herds turn one fight into two.
   Mark the nearest source suited to the player's level, make the first
   sliver certain, and space the first herds so a shove does not start a
   second fight.
   *Check:* a fresh hero has one sliver within 90 s of reaching Goatfell
   and all five within 6 minutes, with no trip back to Westgate.

5. **Harrow is not finished unaided.** Neither reviewer beat the fight
   without help: the three circling collars were too hard to hit, and
   the health pool felt spongy. Show which collar is live, slow it for
   long enough to fit a full pump and a release, add a gentle aim pull
   on touch, and trim the pool.
   *Check:* at level 12 with earned gear and ordinary touch input, a
   player frees Zephra and wins within three tries, and the winning
   fight lasts 4 to 6 minutes. Death and retry work in the same run.

6. **Continue loses the crossbow and the calls.** After a Continue,
   drawing the crossbow shows a crosshair with no hands or weapon, and
   the Reach's list of calls is empty.
   *Check:* save with the crossbow drawn and again with it stowed, with
   one call read and one unread. After Continue, the hands, pump dial
   and crossbow appear, it fires and holsters, and both calls and the
   badge are as they were.

7. **Continue may restore an older save.** The room's own notes report
   this after a full browser quit. The reviewers did not see it, but did
   not try late or instant saves.
   *Check:* ten full quits on one profile and address, five within 2 s
   of a new objective and two right after the ending, restore the same
   quest, level, marks, board and rewards, with nothing paid twice.

8. **The end card vanishes.** "The winds return" opens with Keep
   exploring in focus, so a player who is jumping closes it at once.
   *Check:* hold and tap jump through the ending. The card stays until
   its button is chosen on purpose.

9. **Oda's lecture and one broken line.** Before the first flight her
   field-signs talk is a wall of stacked lines, and in the finale it is
   the default choice and loops. One quest line reads "Choose Take the
   line at the Kite Run pennant".
   *Check:* before the first flight she says at most two short lines at
   a time, and the talk can be skipped whole. In the finale the first
   choice moves the ride on. The pennant line reads as a sentence.

10. **A lost Lantern Tide shows nothing.** One ran out with no result
    the player could see.
    *Check:* let one expire with a shrine dark and finish another. Each
    ends in its own visible result, clears its timer and gives its own
    outcome.

## Five borrows

### 1. Finish what a fall shows you

**Lifts:** P3 5 → 7, P2 6 → 7 (with borrows 2 and 4), W10 5 → 6 (with
fixes 2 and 3).

**Build:** Falling is half of this zone, so the undersides are streets,
not backs. Finish **twelve** places as if they stood on the main road.
Eight are known: the ledge under Kitewick, the foot of its stair, the
slopes under the market deck, the underside of the Orchard bridge, the
low-return cliff below Fisher's Cove, the Rootvault shaft, the cliffs
seen on the way down from Westgate, and the outer faces of the small
islands round the road. Find the other four by dropping off every named
place in three directions and picking the worst.

At each one:

- **Rock in three sizes:** broad layers, then ledges and cracks, then
  moss, lichen and roots. No flat bands, no smooth cliff.
- **Signs that people live above:** the town's own timbers, lashings and
  brass braces carried down to the foot, mooring rings, patched nets, a
  bucket on a rope, a lost kite, a nest. At least five props a place, no
  two places dressed alike. The bridge gets real rope anchors and a
  finished underside.
- **A way back you can see:** a rope ladder, vent, winch basket or
  arrowed path, in view within 5 s of landing.
- **A reason to have fallen,** in six of the twelve: a chime, a purse of
  marks, or a line scratched in the wood by the last person who fell.

In the same pass, across the zone: cherry trees and bushes become full
clumps instead of flat cards, the six-sided flower patches get real
petals and leaves, and anything in front of the hero fades cleanly
instead of breaking into dots.

**Done when:**

- Eight views round a full turn at all twelve places, in portrait and
  landscape, show no bare face taller than two heroes within 10 m, no
  hole, no seam and no visible back.
- From each place a player is back on the road within 45 s.
- No card leaves or six-sided flowers are left at Westgate, the Orchard
  or Fisher's Cove.
- Westgate and Kitewick draw no more than they do today at phone size
  (about 600 calls and 4.1 million triangles at most).

**Source:** Driftwood R3, level best on P3 (7). Its review: *"A full
turn in Port Barnacle has no bad side, and far regions entered cold were
all finished. Backs and undersides seen from the zipline and the water
are real"* (`ZR/cleanroom-driftwood-r3/REVIEW.md`, P3). Shape in
`driftwood-clean-room/docs/media/golden/port-barnacle-d.jpg`. Signal
Dunes R2 ties at 7. The visible way back follows the outside bar for
W10, since no zone does that well (Driftwood R3 is 5 there).

### 2. Blows that land, foes that answer

**Lifts:** A3 6 → 7, A5 6 → 7, M7 6 → 7, and helps P2.

**Build:** Give the fan and glaive weight, and give each foe a body that
shows what is coming and what just happened.

- **Weight you can see.** The game already freezes for a moment on a
  hit, but no reviewer noticed. Make it read: a clear stop, longer on a
  finisher, a flash on the foe, a jolt backwards, and a burst of the
  foe's own stuff (wool, petals, sailcloth, stone chips). Cap the glow
  so it never hides the hero.
- **Rhythm beats mashing.** Three fan strokes read as set, sweep and
  planted finish. Tapped in time, the third staggers the target; mashed,
  it does not. A dodge in the last 0.2 s before a blow becomes a
  **wind-slip:** the scarf snaps, time slows for a breath, and the next
  stroke lands double. A full-pump crossbow bolt has its own release and
  its own hit.
- **Openings that pay.** When an elite or boss is caught by its own
  answer (the broken fence, the hauling ring, the vanes) or by a
  wind-slip into a finisher, it topples or kneels, and the next finisher
  takes at least 8 % of its bar in one visible bite.
- **The body warns first.** Every attack has its own pose at least 0.3 s
  before its mark on the ground, and a recovery the player can punish.
  Butterhorn, the Keelwarden, Grask, the Galecaller and Harrow have a
  separate pose for each attack.
- **Deaths of their own.** Goats tumble, raiders' kites fold and spin
  them away, stone sentinels come apart block by block, wind sprites
  burst into petals. Each lasts about a second. Over an edge, the body
  falls all the way and leaves a puff in the cloud.
- **Raiders stop being one person.** Three builds, four faces, and a
  sail cut for each role that can be read before the nameplate. They
  land one after another, 2 s apart.

**Done when:**

- Against Butterhorn and Harrow, at the same level and gear, timed play
  does at least 1.8 times the damage of tapping one button over 30 s.
- Never more than two foes attack at once, in five minutes of fights in
  each band.
- With ground marks hidden, a viewer of silent clips names the attack
  before it lands in 8 of 10.
- Every foe family has its own death, and none fades while standing.
- Three raiders in one frame are three different shapes.

**Source:** Driftwood R3, alone at the top on A3 (8) and A5 (8), level
best on M7 (7). Its review: *"Hit-stop, white flash, knockback and the
break-and-finish beat sell each blow, and the perfect dodge has its own
silhouette"* (A3); *"Wind-ups read before the ground marker does"* (A5);
*"Timed play did twice the damage of mashing against Rustjaw"* (M7).
Shape in `driftwood-clean-room/docs/media/combat/anchor-slam-p.jpg` and
`telegraph-p.jpg`. Its own M7 weakness is a camera inside the boss, so
fix 1 comes first.

### 3. The wind turns

**Lifts:** M11 5 → 7, and helps W9.

**Build:** The sun never moves here, so the wind is the clock. Three
winds take turns over the whole zone, always in the same order, twelve
minutes a round. All stay inside the gold-to-plum evening, nothing goes
black, and the wind is always drawn.

- **Fair Wind** (6 min): the zone as it is now. The Lantern Tide always
  falls inside it, never across a turn.
- **High Wind** (3 min): ribbons race, cloth stands straight out, and a
  curtain of warm rain and torn blossom crosses the zone, seen coming
  from at least 200 m. Wind rivers carry the board half as fast again,
  and updrafts throw you up to **three high perches** out of reach at
  any other time.
- **Slack Wind** (3 min): sails droop, the market goes quiet, and the
  mist between the lowest islands clears to show **three wrecks hanging
  in it**, each with a deck to land on, a cache and a short story.

A deep bell sounds 30 s before each turn, and windsocks start to swing.
The present wind and the time left sit on the rim of the minimap. A wind
board on Kitewick's dock shows what comes next, and there a player can
call the next wind, so nobody has to wait. No main quest crossing ever
closes, and a rider already on a perch or a wreck when the wind turns
gets a safe way off. Each wind has one rare foe of its own.

**A reason to come back.** After the ending, the same board and the
journal open on *What the wind left:* chimes, vistas, wrecks, perches,
contracts and rares still to find, each with a count, and one always
tracked. Wick pins **three fresh contracts each real day**. Brisa's post
run shows the time to beat before the start, with your best beside it.

**Done when:**

- A player who stands at Westgate for 14 minutes from a fresh start sees
  all three winds and hears three bells.
- Shots of one view in each wind can be told apart without the HUD.
- The wrecks can be reached only in Slack and the perches only in High,
  and the wind board opens each on demand.
- The main quest plays start to end in every wind.
- A finished save opens on the list with something tracked, and the
  daily contracts change with the date.

**Source:** Driftwood R3, level best on M11 (8). Its review: *"Day and
night, storms and a visible tide clock all change what you see and can
reach. After the ending there are boss echoes, 39 bounties, collections
and unmet happenings"* (M11). Shape: two states of one place, a clock
built into the minimap, a bell that calls the change
(`driftwood-clean-room/docs/media/zone/stepping-sands-low-p.jpg`,
`hud/exploring-d.jpg`). The daily contracts and tracked list answer the
weakness its review names: no daily pull, and a log that points at
nothing after the ending.

### 4. Fliers with names, a town with jobs

**Lifts:** M1 6 → 7, A7 6 → 7, W9 6 → 7, and helps P2.

**Build:** Give the Reach's voices bodies in the sky, and give the town
work that a visitor can catch happening.

- **Eight named fliers,** each with a level, a calling and a kite in
  their own colours. They fly real routes between Westgate, Kitewick,
  the Orchard, Goatfell and Mossback's back. They land, shop, fight a
  ram, take a contract off Wick's board and rest on a rail.
- **They turn up.** One to three join each happening by name, and it can
  be won or lost without you. One at a time can fly with you on an
  errand, then peel away at the dock.
- **They say what is true.** Calls name something happening now and pin
  it on the map. "Where can I help?" always gets one real place. A
  level-up, a rare kill or a bad fall gets a remark. Write at least 120
  lines, with none repeated inside 30 minutes.
- **Six townsfolk with rounds,** Tam, Ilse, Corwin and Barrow among
  them. Each walks three or four stops with a real action at each:
  stretch cloth, haul and secure a line, sand a board, light a lamp,
  chalk the contract board. A round takes 90 s to 2 minutes, so a
  passer-by sees it. They stop to talk and then go back to work, look up
  when a board lands hard beside them, and run for the awnings in rain.
- **Faces that hold up close.** Repaint the six people the story talks
  to most, Oda and Corwin first: warm skin, drawn brows and lids, a
  mouth that moves. Give background residents at least five shapes.
- **A sky that passes news.** Along the first fifteen minutes, place
  sightings so something new comes into view about every 40 s: a flier
  racing past, a ferry, a rare on a ridge, smoke over the Cinder Gull,
  Mossback's shadow.

**Done when:**

- In ten minutes on Kitewick's square, at least four fliers arrive or
  leave, two townsfolk are at work at any moment, and all six are seen
  at three stops each.
- Interrupt a worker, and the job resumes when the talk ends.
- "Where can I help?" gives a place that is really active, ten times in
  ten.
- Two fresh fifteen-minute runs each count at least 23 new things seen
  or heard, with no gap over 90 s. Loot, chat and repeats don't count.

**Source:** Signal Dunes R2, level best on M1 (7) and A7 (7). Its
review: *"Named adventurers and vendors walk jobs between the well,
gates and camps … the Road Channel answers 'Where can I help?' with a
pinned place; Nara joined and stayed with the courier"* (M1). Shape in
`signal-dunes-clean-room/docs/media/features/market-life-d.jpg` and
`caravan-d.jpg`. Driftwood R3 ties on both rows but is the weaker model
here: *"Work rounds and lamplighting are in the code, but neither lane
caught one"* (A7), which is why these rounds are short. Its cast of
eight sets the number, and its repeating chat (M1) sets the line count.
The pace is Driftwood R3's (W9, 8): a notice every 26 to 30 s.

### 5. One line at a time, and a full desk on the desktop

**Lifts:** U3 6 → 7, U5 6 → 7, U11 6 → 7 (with fix 9).

**Build:** A quiet screen that says one thing, then stops.

- **One chip** under the minimap holds the tracked step in two lines at
  most. A happening takes the chip over with its name, tally and a large
  timer, and hands the same step back when it ends or you leave.
- **One message slot,** one line, up to 2.5 s. Loot and marks add up
  into one counting line. Small messages are dropped, never stacked.
- **The middle stays empty** but for prompts, damage numbers, the
  crosshair and the waypoint. Hints move to the lower edge.
- **Hints once per save.** Each shows the first time it matters, alone,
  and goes when the player does the thing. A failed crossing or a
  Continue does not bring it back; it stays in a How to fly page.
- **Portrait at rest** shows the chip, the minimap, one menu button with
  the Reach's badge, and the thumb buttons, which never move. The other
  menu icons open from that button. Health shows in a fight and fades
  4 s after it is full again.
- **Desktop gets its own layout.** A chat window sits low on the left
  with Calls, Journey and Battle, fading when quiet. Small icons over
  the action bar show food, charm and wind with time left. Pack,
  character and journal open as windows that leave the world in view.

**Done when:**

- Over a recorded fifteen minutes there is never more than one message
  and one hint, and the middle holds only the four allowed things.
- A happening during a quest shows one chip, not two, and the step comes
  back after it.
- No hint appears twice in one save, a fall and a Continue included.
- At 402 x 874 and 874 x 402 nothing overlaps the thumbs or a boss's
  title, also after rotating in mid-flight.
- At 1440 x 900 no label is smaller than 14 px, no panels overlap in a
  boss fight, and chat can be read without opening a menu.

**Source:** U3 from Mossgate R3, the only zone at 7: *"At rest only the
book, tracker, minimap and thumbs; HP and the large tracker fade in
quiet legs … an event can take over the next-step slot"*
(`mossgate-clean-room/docs/media/hud/exploring-p.jpg`). U5 from
Driftwood R3, level best at 8: *"hotbar with key labels and cooldowns,
target frame, XP bar, square map, tracker, party list and chat. Panels
open as windows, not blown-up phone sheets"*
(`driftwood-clean-room/docs/media/hud/exploring-d.jpg`). Driftwood's own
U3 is 6, its portrait lines stack, so it is not the model for the quiet
part; its desktop text is small, hence the 14 px floor.

## Projected scores

| Category                | Now  | Projected | What moves              |
|-------------------------|-----:|----------:|-------------------------|
| G Graphics              | 7.17 |      7.33 | G4 6 → 7                |
| W Zone, content, world  | 7.25 |      7.42 | W9 6 → 7, W10 5 → 6     |
| M Fun MMO               | 6.75 |      7.08 | M1, M7 6 → 7, M11 5 → 7 |
| A Animated and detailed | 6.88 |      7.25 | A3, A5, A7 6 → 7        |
| U UI and HUD            | 6.90 |      7.20 | U3, U5, U11 6 → 7       |
| P Polished, no slop     | 6.00 |      6.83 | P2 6 → 7, P3 5 → 7,     |
|                         |      |           | P4 5 → 6, P5 6 → 7      |
| **Overall**             | 6.82 |  **7.19** |                         |

- **P stops just under 7.** Both drafts projected 7.00, one by taking P4
  to 7 and the other by taking P1 to 8. No zone has passed 6 on P4, and
  only Driftwood R3 has an 8 on P1, so neither is counted. Either one
  would bring P to 7.00.
- **G4** comes from fixes 1 and 3: nearly every weakness the review
  gives is the lens in geometry, something blocking the view, or the
  dock's first framing.
- **W10** stops at 6, the best any zone has.
- **M11** needs the winds and the after-ending list together. With the
  winds alone it is 6, and M is 7.00.
- **P5** assumes the restart checks pass. A crash on a real iPhone would
  undo it, and no lane can see that.

## Not this round

- A long sink for marks, and richer drops (M5 stays 6).
- Harder puzzles than turning a shutter: W7 is already 8.
- A loading card with progress and detail: U2 is 7.
- Real or asynchronous other players.
- A day and night cycle: the low, still sun is the zone's own rule.
- The minimap over stacked platforms at Kitewick; the lit stair foot
  should be enough for now.
- Climbing: flying is the zone's movement, and M8 is 8.
- The one large first download, and frame rate, heat and memory on a
  real iPhone.
- How the sound mix feels: nobody has listened yet.

## Where the drafts differed

The drafts agreed on all five subjects and on the source zone of each.
They differed in size and in a few parts.

**Fixes**

- **Lantern Tide's missing result:** Codex only; Opus left it for later.
  Kept, last: the review's W11 supports it and it is small.
- **Rails and the 10-degree walk:** mostly Opus; Codex asked for blind
  drops to be protected. Kept, since easy falls are the review's first
  gap.
- **Hands, crossbow and calls after Continue:** two fixes in Codex, one
  in Opus. Joined.
- **Snags and landings:** one fix in Codex, two in Opus. Kept as two,
  because their checks differ.
- **Harrow's length:** Opus only. Kept; the review calls the pool
  spongy.
- Nothing was dropped as unsupported.

**Borrows**

- **Undersides:** Opus asked for sixteen places, Codex four. Twelve: the
  eight the review's notes point to, and four to be found. Four would
  not move P3 by two points. Opus's P1 lift is not counted.
- **Combat:** Opus's fuller version, with Codex's set, sweep and finish,
  the crossbow hit and the same-gear comparison. Opus's new balance bar
  is dropped: the bosses already have their own answers, and the HUD is
  being thinned. Its freeze lengths are dropped too, because the game
  already has a freeze of about that length that nobody noticed. Codex's
  50 % bonus for timed play was below the source's amount (double).
- **Wind:** Opus's three winds over the whole zone, not Codex's one
  cloud front at Kitewick, because the gap is a world that never
  changes. Four perches and five wrecks are cut to three of each. Kept
  from Codex: the dock's wind board, the windsocks and safety for riders
  already committed. Opus's shrine bells are dropped, because the
  shrines already ring for the Lantern Tide. The Tide has its own
  twelve-minute clock, so the brief says where it falls.
- **The time to beat:** both drafts put it on the Kite Run. The wind
  steers that ride, so it moves to Brisa's post run, the room's timed
  race.
- **Fliers and town:** Opus's ten fliers and eight townsfolk are cut to
  eight and six; Codex's two and two would be too few to notice. Rounds
  use nearly Codex's short length, because reviewers of other zones
  missed long ones. The interrupted job comes from Codex.
- **Faces and raiders:** Codex put both with the undersides. They sit
  with the people and the fights, as Opus had them.
- **Density (W9):** Opus only; Codex left it out. Kept inside the fliers
  borrow with a count, since the review measured it under the bar.
- **Desktop HUD (U5):** Opus only; Codex left it out. Kept, since it is
  the review's tenth gap, the same pass touches it, and Driftwood R3 is
  a new and strong model.

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "merged",
 "review_sha": "e932bcdd7b436c6e29734798d21321c2eae600ac",
 "fix_first": ["The camera goes inside things",
               "Places that hold the player",
               "Edges and the first landing",
               "The first sliver hunt has no target",
               "Harrow is not finished unaided",
               "Continue loses the crossbow and the calls",
               "Continue may restore an older save",
               "The end card vanishes",
               "Oda's lecture and one broken line",
               "A lost Lantern Tide shows nothing"],
 "borrows": [{"title": "Finish what a fall shows you",
              "criteria": ["P3", "P2", "W10"],
              "source": "Driftwood R3"},
             {"title": "Blows that land, foes that answer",
              "criteria": ["A3", "A5", "M7", "P2"],
              "source": "Driftwood R3"},
             {"title": "The wind turns",
              "criteria": ["M11", "W9"],
              "source": "Driftwood R3"},
             {"title": "Fliers with names, a town with jobs",
              "criteria": ["M1", "A7", "W9", "P2"],
              "source": "Signal Dunes R2"},
             {"title": "One line at a time, and a full desk on the desktop",
              "criteria": ["U3", "U5", "U11"],
              "source": "Mossgate R3 and Driftwood R3"}],
 "projected": {"G": 7.33, "W": 7.42, "M": 7.08, "A": 7.25, "U": 7.2,
               "P": 6.83}}
```
