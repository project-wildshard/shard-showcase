# Signal Dunes, round 1 brief (opus draft)

> Written by: Claude (opus brief writer, blind to the other draft)

| Field      | Value                                              |
|------------|----------------------------------------------------|
| Room       | Signal Dunes (`signal-dunes`)                      |
| Repo       | `~/projects/game-demos/signal-dunes-clean-room`    |
| Review SHA | `5c253924807a27d7f932311493db604990b2aacf`         |
| Author     | opus                                               |
| Round      | R1 (redo against the ZR14 catalogue)               |
| Date       | 2026-12-03                                         |

| Category                      | Score | `?` |
|-------------------------------|------:|----:|
| G Graphics                    |  6.00 |   0 |
| W Zone, content, world        |  6.92 |   0 |
| M Good and fun MMO            |  6.25 |   0 |
| A Animated and detailed       |  5.50 |   0 |
| U UI and HUD                  |  5.50 |   1 |
| P Polished, no slop           |  5.50 |   1 |
| **Overall**                   |  5.94 |   2 |

**Weakest categories:** A, U and P (5.50 each), then G (6.00) and M
(6.25). Every category is under 7. The lowest rows: U2 0, U3 4, A7 4,
and a row of 5s in the things a player meets every minute (M7 fair
fights, G4, P3 and P4 camera, W10 routes, M1 and U10 the missing other
people).

The review's verdict, in one line: the content is there (a written
ten-chapter quest, a real hub, biomes that read, a mountain that
walks); the minute-to-minute is not (unfair fights before you are
taught to fight, a camera that hides the hero, a slow camel, pins
through walls, a busy HUD, no loading screen). Fairness and the camera
first.

## 1. Fix first

Everything here is broken or missing today. Each item is standalone.

1. **There is no loading screen.** From a cold start the player stares
   at a flat dark brown page for 4 to 8 seconds before the title fades
   in. Build a loading screen worth looking at: a painted or rendered
   frame of the Sleeper on the skyline over the Salt Road at dawn, the
   zone's name, one line of Lastwater lore that changes each visit, a
   practical tip that rotates every 4 to 5 seconds (drink from the
   waterskin, crack the lash at a rock lip, draw the bow to aim, dodge
   out of a red ring), progress named in player words (the sand, the
   town, the people, the creatures, the Sleeper), and a small toy to
   fiddle with while it loads (a dune you drag a finger across to push
   sand, or a lash to crack at a paper kite). Check: a cold load at
   phone size shows the screen from the first painted frame to the
   title, with no frame of bare background colour after the first
   200 ms; on a slow load the tip changes at least twice and the
   progress moves through every named part.
   - *Source (strip before the room):* Cratefall R3 U2 8, a stacking
     toy, lore, rotating tips, a landmark behind and per-part
     progress;
     `~/projects/game-demos/showcase-zone-clean-room/docs/media/features/README.md`,
     "Install and loading".
2. **The spawn is not safe.** At the Broken Caravan, skitterers reach
   and kill an idle level-1 hero in about 40 seconds, before any
   control has been taught. Check: a level-1 hero left idle at the
   wreck for 120 s from New Game takes no damage; the wreck's
   skitterers attack only once the player has moved and been shown
   the attack.
3. **A level-1 hero dies on the main road.** Between the wreck and
   Lastwater, four level-3 jackals and a rare Pale Howler meet a
   level-1 hero on the Salt Road (a death at about 2:04). Check: no
   pack above level 2 and no rare within 30 m of the Salt Road between
   the wreck and Lastwater's gate; a careless attack-only bot at level
   1 walks the road to the gate without dying in five runs.
4. **The Singer set piece can kill you.** A Gilt Finback killed the
   hero during the mandatory Singer ride. Check: no hostile can hit
   the hero while she is hooked on or riding the Singer in a main
   quest step; five rides end with the hero alive.
5. **Desktop aim is a hold, not a toggle.** On desktop, right-click
   aim drops as soon as the button is released. Check: on desktop,
   one right click with a bow or rifle drawn enters first-person aim
   and it stays after release; a second right click leaves it. Touch
   is unchanged.
6. **"Stop tracking" on the main quest does nothing.** The journal
   offers the button and the quest stays Tracked. Check: either the
   button is not shown for the main quest, or pressing it untracks it
   and the tracker changes at once.
7. **The Dry Run is offered too early.** Hask says "You rode Patience
   to the Erg and back" before the hero has ever mounted her. Check:
   the offer appears only after the hero has ridden Patience out of
   the pen, or its line no longer claims a ride that has not happened.
8. **Old Nettle's shop prompt hides his talk prompt.** At his stall,
   with the main step "Talk to Old Nettle" active, the player gets the
   shop and cannot find the talk; the bounty board also answers only
   when faced. Check: at Nettle's stall, while a step needs him, the
   first prompt is Talk and the shop is one more tap; the board's
   prompt shows from any side within 3 m.
9. **Gold pins point through walls.** The waypoint to Old Nettle runs
   across the well into his stall wall (four tries to reach him), and
   the line out of Patience's pen runs into the rails. Check: a bot
   that only follows the waypoint arrow reaches Nettle from the plaza
   and leaves the pen with no stop longer than 1 s and no backtrack.
10. **The camel stalls and throws you.** On open dunes the camel drops
    to 0 to 0.5 m/s for 4 to 10 s (five times on one race leg) and
    throws the rider; its default trot (5.5 m/s) is also slower than
    the hero runs (6.4 m/s). Check: over five race legs on open sand,
    the camel never stays under 2 m/s for more than 1 s and never
    throws the rider; its trot is at least the hero's run speed.
11. **The Dry Run restarts on foot after a death.** After dying in the
    race, "Go!" fires while the hero stands at the respawn pool with
    no camel. Check: a death ends the race with a fail line, and a
    retry starts mounted at the pen.
12. **Old Clatter is gone after he kills you.** After a death to him
    he is missing from the world. Check: return to his lair after a
    death; he is there within a minute.
13. **The boss roar is silent.** Uzur-Tor asks for a sound the game
    does not have, at two moments, and a warning lands in the console.
    Check: a full boss fight logs no unknown-sound warning and the
    roar is heard at both moments.
14. **Two distance labels overprint.** When two quests share a target,
    two waypoint distance labels draw on top of each other. Check: one
    label per target, listing both quests if needed.
15. **The finale camera sits inside the boss.** The last shot of the
    Uzur-Tor fight is taken from inside its mesh. Check: every frame
    of the finale shows the hero and the boss from outside, with no
    frame where the camera is inside a mesh.

## 2. Five borrows, ranked

### Borrow 1: At most two at your throat, and every blow told

Lifts **M7 5 → 7, W1 6 → 7, U11 6 → 7, M12 6 → 7** (with borrow 2).

**Build:** Make fights fair by rule, not by placement.

- An attack-slot cap: outdoors, at most two hostiles may be attacking
  the hero at once, and only one in the level 1 to 3 country (the
  Salt Road, the Open Sand round Lastwater and the near Erg). The
  others circle at 6 to 10 m, hiss, posture, kick sand and wait their
  turn. Bosses and their own adds are exempt; an elite counts as two.
- Every attack that can land has a tell: its own wind-up pose and a
  red ground shape for at least 0.5 s (at least 1 s for elites and
  named foes), and a red edge arc for any attacker off screen.
- Teach the fight before the first fight: at the wreck, one-line
  hints, each shown once, in player words, near the moment that needs
  them (move, attack, dodge out of red, drink from the waterskin, lock
  on), then the skitterers come. Later hints (the lash, the bow, the
  camel) stay as they are, and a locked skill is never shown on the
  HUD as a padlock.
- An elite is a soft gate, not an ambush: Old Clatter and the other
  named elites take at least 20 s to kill a full-health hero of their
  band's level who stands still, and each killing blow is one the
  player saw coming.

Check: a bot logs the number of hostiles attacking each second over a
fresh 15-minute run, the Rib Walk and Captain Rusk; it never reads
more than two outdoors, or more than one in the level 1 to 3 country.
Every hit in that log has a tell that started at least 0.5 s before
it. A careless attack-only bot gets from New Game to Lastwater with no
death in five runs. The first fight shows the move, attack and dodge
hints before the first skitterer attacks.

**Source:** Cratefall R3, M7 7: "the game lets one band-1 camp robot
and at most two outdoor robots attack at once (bosses aside), and this
merge measured never more than one attacker at level 1. Orange and red
ground rings telegraph attacks, a red edge arc warns of off-screen
hits" (`ZR/cleanroom-cratefall-r3/REVIEW.md`, M7). Its shortest tell
is 0.5 s
(`~/projects/game-demos/showcase-zone-clean-room/docs/media/combat/README.md`,
"A telegraph: red means leave"). Hints once, near the action, in
player terms: Cratefall R3 U11 7 and Brasscap R2 U11 7 ("Under fire,
keep moving").

### Borrow 2: A camera that never hides the hero

Lifts **G4 5 → 6, P3 5 → 6, P4 5 → 6, M12 6 → 7** (with borrow 1).

**Build:** A spring-arm camera that pulls in rather than clipping, and
thin things that fade rather than block.

- When rock, a wall, a cart or a stall stands between the camera and
  the hero, the camera slides in along its arm to just in front of it
  within one frame, then eases back out over about 0.4 s once it
  clears; it never ends a frame inside a mesh.
- Thin, light things fade instead: Lastwater's awnings, shade sails,
  bunting, lantern strings, palm fronds, cart canopies and stall cloth
  drop to about 30 % opacity while they cover the hero, and come back
  as she leaves them. Large foes (golems, Old Clatter, Uzur-Tor's
  legs) fade the same way when they fill more than half the frame.
- In a fight, the camera keeps the locked target and the hero in frame
  together; if the target is behind the hero, it swings round over
  about 0.5 s rather than leaving it off screen. Talk shots, the whip
  pull up a cliff and every cutscene pick their angle from outside
  the nearest geometry.

Check: a scripted walk and orbit through Lastwater's stalls, Old
Nettle's corner, the first cart fight, the whip pull up Lastwater
Rock, the Undercroft halls and the whole Uzur-Tor fight records, for
each frame, whether the line from camera to hero is clear or crosses
only faded geometry: no frame with the camera inside a mesh, and under
2 % of frames with a solid wall over the hero. In a recorded fight
with lock on, the locked target is on screen at least 90 % of the
time.

**Source:** No room does this well (G4 and P4 best 6; P3 best 7, Sky
Reach, from authored backs, not the play camera). Outside bar from the
catalogue: "a camera spring arm that never ends up inside rock … The
reference is Breath of the Wild: … the camera pulls in rather than
clipping through", and for G4 "the play camera never sits inside a
wall, porch or tent; a fight keeps the foe and the hero in frame"
(`ZR/CATALOGUE.md`, G4 and P4). Closest today, Cratefall R3 P4 6,
still shows the miss: "the grapple camera clipped into a beam …
first-person views can put a wall across nearly the whole frame"
(`ZR/cleanroom-cratefall-r3/REVIEW.md`, P4).

### Borrow 3: Other signal-chasers, and a chat that answers

Lifts **M1 5 → 7, M4 6 → 7, U10 5 → 7, U5 6 → 7**.

**Build:** The desert is not empty of other people who came for the
signal. Add simulated adventurers and a light chat, both in the
zone's own voice.

- Eight to ten named wanderers, each with a level, a title line under
  the name in the zone's dry voice (for example "Twice Buried" or
  "Owes Dalia Water"), a look from the same robes and wraps as the
  town, and a band they work in. Two to four are in sight on the Salt
  Road and in Lastwater at most times. They walk between Lastwater and
  their band, drink at the well, fight skitterers and jackals in their
  own bands, rest in the shade, and turn up by name at happenings (a
  Caravan Under Attack, a raider toll, a sandstorm front). They never
  join the hero's fights, take her kills or touch her loot.
- Chat is an icon with a count badge, never an open window on the
  phone at rest. Tapped, it opens a drawer with tabs (All, Zone,
  Trade, System). Wanderers talk about what is going on (a Singer
  breach seen from the Erg, the caravan being hit, a rare Pale Howler,
  a level-up they notice: "Water to you, sand-walker"), about one line
  every 30 to 90 s and never more. The player cannot type: quick
  replies ("Water and shade", "On my way", "Thanks", "Sand take it")
  and a few emotes (a bow, a wave, a shrug), and wanderers answer some
  of them.
- On desktop, the same chat as a small tabbed window over the combat
  log at the bottom left, collapsible to its icon.

Check: in 10 minutes in Lastwater and on the Salt Road, at least three
different named wanderers are seen. At a Caravan Under Attack, at
least one arrives by name and a chat line names the event. The badge
counts unread lines and clears on open. A quick reply gets a
wanderer's answer within 5 s at least half the time. No chat text is
drawn in the middle of the screen at rest.

**Source:** Cratefall R3, M1 7: "Simulated adventurers chat about what
is happening, turn up at the supply drop by name … and answer quick
replies; Kestrel reacted to a level-up"; U10 7: "Chat is an icon with
a count badge on the phone, opening to channels with quick replies and
emotes" (`ZR/cleanroom-cratefall-r3/REVIEW.md`, M1 and U10). Media:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/features/README.md`,
"Simulated adventurers" (a named level-4 adventurer with a title on
the field road; "they never join the player's party or touch their
fights or loot") and "Zone chat" (tabs all, zone, trade, group,
system; quick replies and emotes). Its U5 8 adds the desktop chat
window with tabs.

### Borrow 4: Lastwater at work

Lifts **A7 4 → 6** (and supports M1).

**Build:** The town's people stop standing at their posts.

- Each named NPC gets a small routine of two or three stops on a loop
  of 3 to 5 minutes, tied to their job: Dalia Fenn carries jars to
  the well and back, Hask leads a camel round the pen and checks its
  feet, Old Nettle soaks hide at a vat then braids at his bench, Per
  Onnoway walks to the tablet wall and back with a rubbing, Tamsin
  walks the gate and the wall, Brask works his grindstone. When the
  sky mood is night, the town lights lanterns and sits at braziers.
- Every NPC has an idle loop and a talk loop: they turn to face the
  hero within 0.5 s of a conversation starting (Imra Voss included,
  who today talks with her back turned) and use at least two gestures
  across a three-line exchange (a point toward the place named, a hand
  to the chest, a shrug, a nod).
- Six to ten townsfolk who are not quest givers do a task on a loop:
  water carriers in line at the well, a child chasing a paper kite,
  two traders haggling at a stall, a sweeper clearing sand off the
  plaza, a rider unloading a caravan.
- A routine never hides a giver: an NPC with a step for the hero stops
  and waits when the hero comes within 15 m, and the pin follows them.

Check: over 5 minutes in the plaza, every named NPC leaves and returns
to their post at least once; each conversation starts with the
speaker facing the hero within 0.5 s and shows at least two distinct
gestures in three lines; at least six non-giver townsfolk are seen at
a task; a bot with a pending step finds the giver on the first try.

**Source:** No room does this well (A7 best 6). Outside bar: "A WoW or
GW2 hub: NPCs on routines (open the shop, walk to the well, sit at
night), an idle and a talk loop each, and a few ambient townsfolk who
aren't quest givers" (`ZR/CATALOGUE.md`, A7). Closest today, Brasscap
R2 A7 6: "Townsfolk walk, chat in poses and move about town on
routines; Larkin and Fitch get readable turns and hand gestures once
the talk camera pulls in", with the warning that "Larkin walked off
between visits so the waypoint chased her"
(`ZR/cleanroom-brasscap-r2/REVIEW.md`, A7).

### Borrow 5: A quiet HUD that speaks when something changes

Lifts **U3 4 → 6** (and supports U4, U5 and U11).

**Build:** At rest the screen belongs to the desert.

- At rest, show only: the tracked step (one line, a second line only
  when a happening is live), the minimap with one chip under it that a
  happening or the race takes over, the waypoint, the stick and the
  action cluster. Health, water and marks show when they change and
  in a fight, and fade 3 s after.
- The four menu buttons fold into one menu button (or a wheel from
  the cluster) holding pack, journal, chart, chat and settings;
  anything used less than once a minute lives there.
- In a fight, at most seven thumb buttons: one large primary and the
  rest at least 44 pt; no padlocks (a skill appears when it is
  learned). Riding shows the ride's buttons, not the fight cluster.
- One toast slot, 2.5 s each, queued; discovery, level and chapter
  banners go in a top band and wait until a fight ends, never between
  30 % and 70 % of the width and 22 % and 75 % of the height, which
  belongs to prompts, combat numbers, the crosshair and the waypoint.

Check: a capture at rest in Lastwater in portrait shows no health bar,
no marks and one menu button. A layout probe in portrait and landscape
counts at most seven thumb buttons in a fight, none under 44 pt and no
padlock. Forcing a level-up, a discovery and three loot lines in one
second shows them one at a time, none in the middle box. A capture
riding Patience shows no blade or skill buttons.

**Source:** No room does this well (U3 best 6). Outside bar: Jake's
own rulings, "nothing permanent and busy, one chip under the minimap
that an activity takes over, one toast slot for 2.5 s, HP only in
combat, chat as an icon with a badge, and right-thumb buttons that
never move" (`ZR/CATALOGUE.md`, U3), with the rubric's U3 to U5
anchors (`ZR/RUBRIC.md`). Closest today, Cratefall R3 U3 6: "HP is
hidden until a fight brings the target … context swaps the action …
chat collapses to a badge"; its "notice lane shows one thing at a
time and the feed two", and its quick wheel holds "the actions that
are not needed every second"
(`~/projects/game-demos/showcase-zone-clean-room/docs/media/hud/README.md`,
"A busy fight" and the quick wheel).

## 3. Projected scores

After the fix-first list and the five borrows. Unchanged criteria keep
their review score.

| Id  | Now | After | Why                                             |
|-----|----:|------:|-------------------------------------------------|
| G4  |   5 |     6 | Borrow 2: no camera in walls; target in frame   |
| W1  |   6 |     7 | Fixes 2, 3; borrow 1 teaches the fight first    |
| W10 |   5 |     6 | Fixes 8, 9, 10: pins route, prompts, no stalls  |
| M1  |   5 |     7 | Borrow 3 wanderers and chat; borrow 4 routines  |
| M4  |   6 |     7 | Borrow 3 chat; fix 6 Stop tracking              |
| M7  |   5 |     7 | Borrow 1: two-attacker cap, tells, elite floor  |
| M8  |   6 |     7 | Fix 10: camel no slower than a run, no stalls   |
| M9  |   6 |     7 | Fix 5: desktop right-click aim toggles          |
| M12 |   6 |     7 | Fairer fights and a camera that shows the hero  |
| A7  |   4 |     6 | Borrow 4: routines, turn to face, gestures      |
| U2  |   0 |     6 | Fix 1: a loading screen; short loads hide it    |
| U3  |   4 |     6 | Borrow 5: quiet at rest, one toast, no padlocks |
| U5  |   6 |     7 | Borrow 3 chat window; borrow 5 quiet rules      |
| U10 |   5 |     7 | Borrow 3: chat icon, badge, tabs, replies       |
| U11 |   6 |     7 | Borrow 1: the fight taught once, at the wreck   |
| P3  |   5 |     6 | Borrow 2: camera never ends inside geometry     |
| P4  |   5 |     6 | Borrow 2; fix 10 no camel throws                |
| P5  |   6 |     7 | Fixes 7, 8, 11, 12, 13, 14: the six small bugs  |

| Category                      |  Now | After | `?` |
|-------------------------------|-----:|------:|----:|
| G Graphics                    | 6.00 |  6.17 |   0 |
| W Zone, content, world        | 6.92 |  7.08 |   0 |
| M Good and fun MMO            | 6.25 |  6.92 |   0 |
| A Animated and detailed       | 5.50 |  5.75 |   0 |
| U UI and HUD                  | 5.50 |  6.70 |   1 |
| P Polished, no slop           | 5.50 |  6.00 |   1 |
| **Overall**                   | 5.94 |  6.44 |   2 |

A stays the weakest category: borrow 4 lifts only A7, and the hero's
motion and the NPC and enemy bodies are a modelling round of their own
(below). U4 and P6 stay `?` until the room is played on a phone. U2 is
held at 6, not 7 or 8, because a 4 to 8 s load barely shows whatever
is built.

## 4. Not this round

- The boss is safe at range (zero damage through legs and heart); W5
  is already 7, so a threat in those phases waits.
- A "zone complete" card with time, level, kills, finds and deaths,
  and a fresh unboosted run to the boss on record (P7 5).
- A character sheet with the hero's model and stat totals, and an
  item glyph per weapon type (U8 5).
- Con colours as a hue scale and grey or yellow "!" givers by level
  (M2 6).
- A day and night clock under the chapter moods (M11 6).
- Foot placement on slopes, the ledge finish after the whip pull, and
  the cape clipping through the body (A2 5).
- NPC and hero faces and hands; one parametric body for everyone
  (A6 5, A1 6).
- Textured golems and wardens, and rares with their own shape, not a
  tint (A4 6).
- The thin Glass Flats, the boxy Wormgrave spire base, the flat Cantor
  mural room, box houses with black-slab windows (G2, P1, P2).
- Town pacing: minutes 6 to 12 are back-to-back talks; a short fight,
  toy or find between them (W9 6).
- The caravan smoke you can't see from town, and the wagons' state
  during the defence (W11 7, W6 6).
- No arena, wave mode or repeatable contract that changes the fight
  (W6 6).
- Lightning over the Glass Flats and the Glassfall barely read (G6 6).

```json
{"room": "Signal Dunes", "slug": "signal-dunes", "author": "opus",
 "review_sha": "5c253924807a27d7f932311493db604990b2aacf",
 "fix_first": ["No loading screen", "Spawn not safe",
               "Level-1 death to a level-3 pack on the Salt Road",
               "Death inside the Singer set piece",
               "Desktop aim is a hold, not a toggle",
               "Main-quest Stop tracking does nothing",
               "Dry Run offered before riding",
               "Nettle's shop prompt hides his talk prompt",
               "Pins point through walls",
               "Camel stalls, throws and trots slower than a run",
               "Dry Run restarts on foot after a death",
               "Old Clatter gone after killing you",
               "Boss roar silent (unknown sound)",
               "Two distance labels overprint",
               "Finale camera inside the boss"],
 "borrows": [
  {"title": "At most two at your throat, and every blow told",
   "criteria": ["M7", "W1", "U11", "M12"], "source": "Cratefall R3"},
  {"title": "A camera that never hides the hero",
   "criteria": ["G4", "P3", "P4", "M12"], "source": "outside"},
  {"title": "Other signal-chasers, and a chat that answers",
   "criteria": ["M1", "M4", "U10", "U5"], "source": "Cratefall R3"},
  {"title": "Lastwater at work",
   "criteria": ["A7", "M1"], "source": "outside"},
  {"title": "A quiet HUD that speaks when something changes",
   "criteria": ["U3", "U5", "U11"], "source": "outside"}],
 "projected": {"G": 6.17, "W": 7.08, "M": 6.92, "A": 5.75, "U": 6.7,
               "P": 6.0}}
```
