# Round-2 brief: Sky Reach

> Written by: Claude (the opus writer, Opus 5.6), 2026-12-22

- **Room:** Sky Reach (`sky-reach`), clean room.
- **Review:** the round-2 merged review of 2026-12-17, made at
  `e932bcdd7b436c6e29734798d21321c2eae600ac`. Overall **6.82**.
- **Author tag:** opus. **Date:** 2026-12-22. This is a refresh: it
  replaces the room's current brief.

| Category                | Score | Under 7 today                    |
|-------------------------|------:|----------------------------------|
| G Graphics              |  7.17 | G4 6                             |
| W Zone, content, world  |  7.25 | W9 6, W10 5                      |
| M Fun MMO               |  6.75 | M1 6, M5 6, M7 6, M11 5          |
| A Animated and detailed |  6.88 | A3 6, A5 6, A7 6                 |
| U UI and HUD            |  6.90 | U3 6, U5 6, U11 6                |
| P Polished, no slop     |  6.00 | P2 6, P3 5, P4 5, P5 6           |

**Weakest first:** P, then M, A and U.

**Since the review:** ten commits, all trailer, media tooling or docs.
The game's own source is unchanged, so every gap the review names is
still open and no fix below can be dropped.

## Fix first

Nothing scored 0 to 2. These are broken or near-broken, in order.

1. **The camera goes inside things.** Under Kitewick, in a tent, under
   the Orchard bridge (half the screen black), into the cliff on the low
   return below Fisher's Cove, into Oda at talking distance, and inside
   Harrow when the crossbow is drawn in melee range. The camera should
   pull in along its own line, never pass through, and ease back out.
   When a big foe is within arm's reach in first person, slide the view
   back or push the hero out of the body.
   *Check:* a bot walks and flies the whole main route plus those six
   spots, turning the view a full circle every 10 m. No frame has the
   lens inside a solid, and none is more than half covered by one
   surface for over half a second. Harrow, Grask, the Keelwarden and
   Butterhorn each get two minutes at melee range with the same result.

2. **Places that hold the player.** The board wedges under the Orchard
   bridge and did not move for 30 s. The ledge under Kitewick has no way
   back up but jumping off. The cliff below Fisher's Cove holds a player
   who pushes along it.
   *Check:* from each of the three, on foot and on the board, holding
   any direction moves the player within 1 s, and a visible way returns
   to the road within 45 s.

3. **Edges and landings on the marked way.** It is far too easy to walk
   off by accident in the first three minutes. The first board flight
   overshoots Kitewick, and from below the way up looks like the wrong
   stair. Falling is the zone's danger and stays; falling by accident on
   a marked path is not. Give paths beside a drop a rope rail, a kerb or
   a lip that stops a walk but not a jump, a dash or a knockback. Give
   the first Kitewick landing a wide catching net or brake of wind and a
   painted mark to aim at. Give the foot of the stair a lit arch that
   can be read from the landing.
   *Check:* a bot that walks the main road from Westgate to Kitewick and
   on to Goatfell with a steady 10-degree steering error falls no more
   than once in ten runs. Five first flights in five stop on the
   Kitewick landing with the stick simply held forward.

4. **The first sliver hunt has no target.** After chapter one the step
   names several sources on Goatfell and marks none. A playtester was
   still at 0 of 5 at 15:00, with two trips back to Westgate. Mark the
   nearest source on the map, the ring and in the world, make the first
   sliver certain from the first source, and space the herds at least
   25 m apart so a shove does not start a second fight.
   *Check:* a fresh hero has the first sliver within 90 s of arriving on
   Goatfell and all five within 6 minutes, without dying.

5. **Harrow cannot be finished unaided.** Neither playtester managed the
   three circling collars by hand, and his health pool felt spongy. Slow
   each collar to a near stop for 1.5 s after it flashes, add a gentle
   aim pull on touch, and trim the pool so good play ends the fight in 4
   to 6 minutes.
   *Check:* at level 12 with earned gear, ordinary touch input with no
   aim tracking frees Zephra and beats him within three tries.

6. **Continue loses things.** After a Continue, drawing the crossbow
   shows a crosshair but no hands or weapon, and the Reach's calls are
   gone.
   *Check:* save, quit and continue at four points of the story: hands,
   weapon, pump dial and the last 20 calls are there each time.

7. **Restarts may roll back.** The handoff reports that a full browser
   quit sometimes brings back an older checkpoint. The playtests did not
   see it, but late saves were not tried.
   *Check:* ten full quits, five of them within 2 s of a new objective
   and two right after the ending, all return the same quest, level,
   marks and board.

8. **The end card vanishes.** "The winds return" opens with Keep
   exploring in focus, so a player who is jumping closes it at once.
   *Check:* the card ignores all input for its first 2 s, then closes
   only on a press of its button. Jump never closes it.

9. **Oda's lecture and a broken line.** At the kite handoff her
   field-signs talk is a wall of stacked lines just when the player
   wants to fly, and in the finale the default choice loops the same
   lecture. Another line reads "Choose Take the line at the Kite Run
   pennant".
   *Check:* no speech before the first flight is longer than two short
   lines at a time, and it can be skipped whole. Colour of danger is
   taught by the first strong foe instead. In the finale the default
   choice moves the story on. The pennant line reads as a sentence.

## Five borrows

### 1. Every place a fall can leave you is finished

**Lifts:** P3 5 → 7, P1 7 → 8, P2 6 → 7 (with 2 and 4), W10 5 → 6 (with
the fixes above).

**Build:** Falling is half of this zone, so the undersides are streets,
not backs. Drop off every named place in three directions, note where
you land and what fills the view on the way, and choose the **sixteen**
worst spots. These must be among them: the ledge under Kitewick, the
foot of its stair, the underside of the Orchard bridge, the low-return
cliff, the slopes under the market deck, the Rootvault shaft and the
outer faces of the small islands round the road.

Finish each one as if it were on the main road:

- **Rock in three sizes.** Broad layers, then ledges and cracks, then
  moss, lichen and roots, so no face is one flat band. Replace the plain
  striped shaft walls and the smooth low cliff.
- **Signs that people live above.** Mooring rings, patched nets, a
  bucket on a rope, lost kites, laundry pegs, nests, the town's own
  braces and pulleys. At least five props a spot, and no two spots
  dressed the same.
- **A way back you can see.** One rope ladder, vent, winch basket or
  arrowed path, in view within 5 s of landing.
- **A reason to have fallen.** In eight of the sixteen, a small find: a
  chime, a purse of marks, or a line scratched in the wood by the last
  person who fell here.

In the same pass, across the zone: cherry trees and bushes become full
clumps instead of flat cards, the six-sided flower patches become real
petals and leaves, and a wall in front of the hero fades cleanly instead
of breaking into dots.

**Done when:**

- A full turn in eight views from all sixteen spots, portrait and
  landscape, shows no bare flat patch taller than two heroes within 10 m
  and no visible back, hole or seam.
- From each spot a player is back on the road within 45 s.
- No flat card leaves or six-sided flowers are left at Westgate, the
  Orchard or Fisher's Cove.
- At phone size, Westgate and Kitewick draw no more calls and no more
  triangles than today (about 600 and 4.1 million at most).

**Source:** Driftwood R3, the best zone on P1 (8) and level best on P3
(7). Its review: *"A full turn in Port Barnacle has no bad side, and far
regions entered cold were all finished. Backs and undersides seen from
the zipline and the water are real"*
(`ZR/cleanroom-driftwood-r3/REVIEW.md`, P3). Shape in
`driftwood-clean-room/docs/media/golden/port-barnacle-d.jpg`. Signal
Dunes R2 ties on P3 (7) with six-way orbits. The way-back rule is the
catalogue's outside bar for W10 (edges that hold, no snag), since no
zone does that well.

### 2. Blows that land, foes that answer

**Lifts:** A3 6 → 7, A5 6 → 7, M7 6 → 7, and helps P2.

**Build:** Give the fan and glaive weight, and give each foe a body that
shows what is coming and what just happened.

- **Weight.** A light hit freezes both bodies for about 0.05 s, a heavy
  or finishing hit for about 0.1 s. The target flashes, jolts back up to
  half a metre and throws a burst of its own stuff: wool, petals, sail
  scraps, stone chips. Cap the hit glow so the hero's shape is never
  lost in it.
- **Rhythm beats mashing.** Three fan strokes chain when tapped in time,
  and the third is a wide gust that breaks a guard. A dodge in the last
  0.2 s before a blow becomes a *wind-slip*: the scarf snaps, time slows
  for a breath, and the next stroke lands double.
- **Balance.** Elites and bosses carry a thin balance line under their
  health. Heavies, wind-slips and the zone's own answers (the broken
  fence, the hauling ring, the vanes) empty it. Then the foe topples for
  3 s and a finishing blow takes a visible bite of at least 8 % of the
  bar.
- **Wind-ups in the body first.** Every attack starts with its own pose
  at least 0.3 s before the painted ground mark. Butterhorn, the
  Keelwarden, Grask, the Galecaller and Harrow each get a separate pose
  for each attack.
- **Deaths of their own.** Goats tumble and roll, raiders' kites fold
  and spin them away, stone sentinels come apart block by block, wind
  sprites burst into petals. Each lasts about a second. Over an edge,
  the body falls all the way and leaves a puff in the cloud.
- **Raiders stop being one person.** Three builds (lean, broad, tall),
  four faces, and a kite pattern for each role, readable before the
  nameplate. They land one after another, 2 s apart, not all at once.

**Done when:**

- Against Butterhorn and Harrow, timed play does at least 1.8 times the
  damage per second of tapping one button.
- In five minutes of fights in each band, never more than two foes
  attack at once.
- Shown silent clips with ground marks hidden, a viewer names the attack
  before it lands in 8 of 10.
- Every foe family has its own death, and no body simply fades while
  standing.
- Three raiders in a frame are three different shapes.

**Source:** Driftwood R3, alone at the top on A3 (8) and A5 (8), level
best on M7 (7). Its review: *"Hit-stop, white flash, knockback and the
break-and-finish beat sell each blow, and the perfect dodge has its own
silhouette"* (A3); *"Wind-ups read before the ground marker does"* (A5);
*"Timed play did twice the damage of mashing"* (M7). Shape in
`driftwood-clean-room/docs/media/combat/anchor-slam-p.jpg` and
`telegraph-p.jpg`. Its own fault, the camera inside a boss, is why fix 1
comes first.

### 3. The wind turns

**Lifts:** M11 5 → 7, and helps W9.

**Build:** The sun never moves here, so the wind is the clock. Three
winds take turns over the zone, always in the same order, about twelve
minutes a round, and everyone living here plans by them. All three stay
inside the gold-to-plum evening, and nothing goes black.

- **Fair Wind** (6 min): the zone as it is now.
- **High Wind** (3 min): ribbons race, cloth stands straight out, and a
  squall crosses the zone as a curtain of warm rain and torn blossom,
  seen coming from at least 200 m. Wind rivers carry the board half as
  fast again. Updrafts throw you a third higher, onto **four high
  perches** out of reach at any other time. Wind chimes sound, so the
  hidden ones can be found by ear and by a glint.
- **Slack Wind** (3 min): sails droop, ribbons thin, the market goes
  quiet. The mist between the lowest islands clears and shows **five
  wrecks hanging in it**, each with a deck to land on, a cache and a
  short story. When the wind comes back the mist closes, with a fair
  warning.

The present wind and the time to the next one sit on the rim of the
minimap. The Belfry bell sounds 30 s before each turn. Any lit shrine
has a bell that calls the next wind, so nobody has to wait. No main
quest crossing ever closes. Each wind has one rare foe that comes only
then.

**A reason to come back.** After the ending, the journal opens on *What
the wind left*: chimes, vistas, wrecks, perches, contracts and rares
still to find, each with a count, and one of them always tracked. Wick
pins **three fresh contracts each real day**. The Kite Run shows a time
to beat, in three medals, with your best beside it.

**Done when:**

- A player who stands still at Westgate for 13 minutes sees all three
  winds and hears three bells.
- Shots of the same view in each wind can be told apart without the HUD.
- The five wrecks can be reached only in Slack and the four perches only
  in High, and a bell call opens each on demand.
- The main quest can be played start to end in every wind.
- A finished save opens on the list with something tracked, and the
  contracts change when the date does.

**Source:** Driftwood R3, level best on M11 (8). Its review: *"Day and
night, storms and a visible tide clock all change what you see and can
reach. After the ending there are boss echoes, 39 bounties, collections
and unmet happenings"* (M11). Amount from its media: two states of one
place, a countdown on the minimap and bells that call the change
(`driftwood-clean-room/docs/media/zone/stepping-sands-low-p.jpg`,
`hud/exploring-d.jpg`). The daily contracts and the tracked list answer
the weakness its review names (no daily pull, and a log that points at
nothing after the ending).

### 4. Fliers with names, a town with jobs

**Lifts:** M1 6 → 7, A7 6 → 7, W9 6 → 7, and helps P2.

**Build:** The Reach is a list of calls today, and it was empty when
playtesters opened it. Give those voices bodies in the sky.

- **Ten named fliers,** each with a level, a calling and a kite in their
  own colours. They fly real routes between Westgate, Kitewick, the
  Orchard, Goatfell and Mossback's back. They land, shop, fight a ram,
  take a contract off Wick's board and rest on a rail with their legs
  over the edge. At least two are in sight from Kitewick's square at any
  time.
- **They turn up.** One to three join each happening by name, and it can
  be won or lost with or without you. One at a time can fly as your
  wingmate until you part.
- **They talk about what is true.** Calls name something happening now
  and pin it on the map. "Where can I help?" always gets one real place.
  A level-up, a rare kill or a bad fall gets a remark. Write at least
  120 lines, and repeat none within 30 minutes.
- **Eight townsfolk with rounds.** Tam, Ilse, Corwin, Barrow and four
  others each walk a loop of three or four stops with a real action at
  each: stretch cloth, haul a line, sand a board, light a lamp, chalk
  the contract board. A loop takes three to five minutes. They look up
  when the board lands hard beside them, greet you by your last deed,
  and run for the awnings when bad weather comes.
- **Faces that hold up close.** Repaint the six people the story talks
  to most, with warm skin, drawn brows and lids, and a mouth that moves.
  Give background residents at least five shapes between them.
- **A sky that passes news.** Along the first fifteen minutes, place
  crossings and sightings so something new comes into view every 40 s: a
  flier racing past, a ferry, a rare on a ridge, smoke over the Gull,
  Mossback's shadow.

**Done when:**

- In ten minutes on the square, a bot logs at least four fliers arriving
  or leaving and at least five townsfolk at three different stops each.
- "Where can I help?" gives a place that is really active, ten times out
  of ten.
- Two fresh fifteen-minute runs each count at least 23 new things seen
  or heard, with no gap over 90 s. Loot, chat and repeats don't count.

**Source:** Signal Dunes R2, level best on M1 (7) and A7 (7), and
clearly better than Driftwood on routines, where port folk mostly stand.
Its review: *"Named adventurers and vendors walk jobs between the well,
gates and camps; caravans move on the roads … the Road Channel answers
'Where can I help?' with a pinned place; Nara joined and stayed with the
courier"* (M1). Shape in
`signal-dunes-clean-room/docs/media/features/market-life-d.jpg` and
`caravan-d.jpg`. The pace is Driftwood R3's (W9, 8): 34 and 30 notices
in 15 minutes, one per 26 to 30 s.

### 5. One line at a time, and a full desk on the desktop

**Lifts:** U3 6 → 7, U5 6 → 7, U11 6 → 7 (with fix 9).

**Build:** A quiet screen that speaks once, then stops.

- **One chip** under the minimap holds the tracked step in two lines at
  most. A happening takes the chip over, with its name and its timer in
  large figures, and hands it back when it ends.
- **One message slot,** one line, 2.5 s. Loot and marks add up into a
  single counting line. If more than three messages are waiting, the
  small ones are dropped, never stacked.
- **The middle stays empty.** Only prompts, damage numbers, the
  crosshair and the waypoint may draw in the centre of the screen. Hints
  move to the lower edge.
- **Hints once per save.** Each shows the first time it matters, alone,
  and goes when the player does the thing. A failed crossing does not
  bring it back; it stays in a How to fly page.
- **Portrait at rest** shows the chip, the minimap, one menu button, the
  Reach badge and the thumb buttons. The other menu icons open from that
  one button. Health fades 4 s after it is full and the fight is over.
  The thumb buttons never move.
- **Desktop is its own layout.** A chat window sits low on the left with
  Calls, Journey and Battle tabs, fading when quiet. A row of small
  icons over the action bar shows food, charm and the present wind with
  time left. The target frame shows level and danger colour, and a
  wingmate gets a frame. Pack, character and journal open as windows
  that leave half the world in view.

**Done when:**

- Over a recorded fifteen minutes, never more than one message and one
  hint are on screen, and the centre holds nothing but the four allowed
  things.
- No hint appears twice in one save.
- A happening starting during a quest shows one chip, not two.
- At 1440 x 900 no label is smaller than 14 px, no two panels overlap in
  a boss fight, and chat can be read without opening a menu.

**Source:** U3 from Mossgate R3, the only zone at 7: *"At rest only the
book, tracker, minimap and thumbs; HP and the large tracker fade in
quiet legs … an event can take over the next-step slot"*
(`mossgate-clean-room/docs/media/hud/exploring-p.jpg`). U5 from
Driftwood R3, level best at 8: *"hotbar with key labels and cooldowns,
target frame, XP bar, square map, tracker, party list and chat. Panels
open as windows, not blown-up phone sheets"*
(`driftwood-clean-room/docs/media/hud/exploring-d.jpg`). Driftwood's own
U3 is 6, so it is not the source for the quiet part.

## Projected scores

| Category                | Now  | Projected | What moves                 |
|-------------------------|-----:|----------:|----------------------------|
| G Graphics              | 7.17 |      7.33 | G4 6 → 7                   |
| W Zone, content, world  | 7.25 |      7.42 | W9 6 → 7, W10 5 → 6        |
| M Fun MMO               | 6.75 |      7.08 | M1 6 → 7, M7 6 → 7,        |
|                         |      |           | M11 5 → 7                  |
| A Animated and detailed | 6.88 |      7.25 | A3, A5, A7 6 → 7           |
| U UI and HUD            | 6.90 |      7.20 | U3, U5, U11 6 → 7          |
| P Polished, no slop     | 6.00 |      7.00 | P1 7 → 8, P2 6 → 7,        |
|                         |      |           | P3 5 → 7, P4 5 → 6,        |
|                         |      |           | P5 6 → 7                   |
| **Overall**             | 6.82 |  **7.21** |                            |

- **G4** comes from fix 1: every weakness the review gives is the camera
  in geometry or something blocking the view.
- **P is the tight one.** All five rows must land to make 7.00, and any
  one slipping gives 6.83. P4 is held at 6 because no zone has scored
  higher. If fixes 1 and 2 hold everywhere, P4 at 7 is the slack.
- **W10** stops at 6 for the same reason: 6 is the best any zone has.
- **M** has one point of slack: 7.00 if M11 only reaches 6.
- **P5** assumes the restart checks pass. A crash on a real iPhone would
  undo it, and no lane can see that.

## Not this round

- **A long sink for marks** (M5 stays 6): worth a borrow of its own,
  such as paying for Kitewick's repairs and watching them go up.
- **Harder puzzles** than turning a shutter: W7 is already 8.
- **The loading card:** no progress or detail, but it rarely shows and
  U2 is 7.
- **Visible losing ends for happenings:** Lantern Tide ran out with no
  result anyone could see. W11 is 7, so give it a line if cheap.
- **The one very large first download** and frame rate, heat and memory
  on an iPhone 17 Pro: these need the real phone.
- **How the sound mix feels:** coverage is good, but nobody has
  listened.
- **The minimap over stacked platforms** at Kitewick: the lit stair arch
  should be enough for now.
- **Climbing:** none was seen, but flying is the zone's movement and M8
  is 8.

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "opus",
 "review_sha": "e932bcdd7b436c6e29734798d21321c2eae600ac",
 "fix_first": ["The camera goes inside things",
               "Places that hold the player",
               "Edges and landings on the marked way",
               "The first sliver hunt has no target",
               "Harrow cannot be finished unaided",
               "Continue loses hands, crossbow and calls",
               "Restarts may roll back",
               "The end card vanishes on jump",
               "Oda's lecture and a broken line"],
 "borrows": [{"title": "Every place a fall can leave you is finished",
              "criteria": ["P3", "P1", "P2", "W10"],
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
               "P": 7.0}}
```
