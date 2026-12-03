# Round-1 brief: Signal Dunes

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

| Field      | Value                                              |
|------------|----------------------------------------------------|
| Room       | Signal Dunes (`signal-dunes`)                      |
| Repo       | `~/projects/game-demos/signal-dunes-clean-room`    |
| Review SHA | `5c253924807a27d7f932311493db604990b2aacf`         |
| Author     | merged (from `opus.md` and `codex.md`)             |
| Round      | R1, redo against the catalogue rebuilt by ZR14     |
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

**Weakest:** A, U and P (5.50 each), then G (6.00) and M (6.25); every
category is under 7. The lowest rows are U2 0, U3 4 and A7 4, then a
row of 5s the player meets every minute: M7 fair fights, G4, P3 and P4
camera, W10 routes, M1 and U10 the missing other people.

The review in one line: the content is there (a written ten-chapter
quest, a real hub, biomes that read, a mountain that walks); the
minute-to-minute is not (unfair fights before you are taught to fight,
a camera that hides the hero, a slow camel, pins through walls, a busy
HUD, no loading screen). Fairness and the camera first.

## 1. Fix first

Everything here is broken or missing today; confirm each is still
broken before fixing it. Words only; each item stands alone.

1. **There is no loading screen.** From a cold start the player stares
   at a flat dark brown page for 4 to 8 seconds before the title fades
   in. Build one worth looking at, from the first painted frame: the
   Sleeper on the skyline over the Salt Road at dawn with a short
   caravan line, the zone's name, one line of Lastwater lore that
   changes each visit, a practical tip that rotates every 4 to 5 s
   (drink from the waterskin, crack the lash at a rock lip, draw the
   bow to aim, dodge out of red), progress named in player words and
   tied to the real load stages (the sand, the town, the people, the
   creatures, the Sleeper), and a small toy to touch while it loads (a
   dune you drag a finger through, or a lash to crack at a paper kite).
   Check: on a throttled cold load at phone size, no frame of bare
   background after the first 200 ms, the tip changes at least twice
   and the progress passes every named stage; a warm load opens the
   title as soon as it is ready.
2. **The spawn is not safe.** At the Broken Caravan, skitterers reach
   and kill an idle level-1 hero in about 40 s, before any control has
   been taught. Keep Imra and the starting pocket safe. Check: from New
   Game, idle 120 s at the wreck and take no damage; the wreck's
   skitterers attack only after the player has moved and been shown
   the attack.
3. **A level-1 hero dies on the main road.** Between the wreck and
   Lastwater, four level-3 jackals and a rare Pale Howler meet a
   level-1 hero (a death at about 2:04). Check: no pack above level 2
   and no rare within 30 m of the Salt Road between the wreck and the
   gate; a careless attack-only bot at level 1 walks the road to the
   gate without dying in five runs.
4. **The Singer ride can kill you.** A Gilt Finback killed the hero
   during the required Singer ride. Keep the hook, the mount and the
   ride line clear of outside attacks through the dismount. Check: five
   rides with the rare alive nearby end with the hero alive and no
   incoming hit from hooking to dismount.
5. **Old Clatter kills unseen, then vanishes; Rusk joins by accident.**
   Old Clatter killed a full level-6 hero in about 10 s and was gone
   from the world after the death; Captain Rusk joined a nearby
   Redwall fight before the player sought him out. Show Clatter's
   emergence with a tell long enough to back off, bring him back after
   a death, and keep Rusk out of nearby fights until his marked
   encounter. Check: return to Clatter's lair after a death and he is
   there within a minute; clear the Redwall pack near Rusk with Rusk
   out of combat, then enter his encounter on purpose and it starts.
6. **The camel is slower than your feet, stalls and throws you.** The
   trot (5.5 m/s) loses to the run (6.4 m/s); on open dunes the camel
   drops to 0 to 0.5 m/s for 4 to 10 s (five times on one race leg) and
   throws the rider. The first thumb move after a straight road can be
   pulled off course by the camera's own yaw. Make the trot at least
   7.5 m/s on firm sand, keep a stamina gallop, and let the first stick
   input steer. Check: 30 m at a steady trot in 4 s or less; over five
   race legs the camel never stays under 2 m/s for more than 1 s and
   never throws the rider; ride out of the pen and finish three laps
   including the dune bend, holding forward on the marked course.
7. **The Dry Run is out of order.** Hask says "You rode Patience to the
   Erg and back" before the hero has ever mounted her, and after a
   death in the race "Go!" fires while she stands on foot at the
   respawn pool. Check in one save: an unlocked but unridden camel gets
   first-ride lines; the ride to the Erg and back earns Hask's line and
   opens the race; a death mid-race ends that attempt with a fail line;
   a retry starts one fresh countdown, mounted, at the start.
8. **Old Nettle's shop hides his talk; the board answers only when
   faced.** With the step "Talk to Old Nettle" active, the player gets
   the shop and cannot find the talk. Check: at his stall, while a step
   needs him, Talk and Shop are both selectable from one standing spot
   with Talk first; the board's prompt shows from any side within 3 m
   of its marked approach.
9. **Gold pins point through walls.** The waypoint to Old Nettle runs
   across the well into his stall wall (four tries to reach him), and
   the line out of Patience's pen runs into the rails. Lead pins
   through real entrances and leave room to stand at the street side
   of stalls. Check: a bot that only follows the arrow reaches Nettle
   from both sides of the well and leaves the pen with no stop over 1 s
   and no backtrack.
10. **Desktop aim is a hold, not a toggle.** Right-click aim drops when
    the button is released. Check: with the bow or rifle out, one
    right click enters first-person aim and it stays after release; a
    second click leaves it; holstering or switching to the blade
    restores third person; touch aim still enters and exits.
11. **Tracking and dialogue choices don't stick.** "Stop tracking" on
    the main quest leaves it Tracked; a Caravan Under Attack can push
    the main step out of the capped tracker; some dialogue choices
    loop back or advance the step anyway. Check: stop and re-track the
    main quest and the journal, tracker and marker agree each time; with
    the main quest tracked, trigger the caravan event and the next
    story step stays shown; at a multi-choice main-quest talk, a
    question returns to the choices once and agreeing advances once.
12. **Labels and panels overprint or clip.** Two quests at one target
    draw two distance labels on top of each other; toasts stack over
    open panels; a chapter title overprints the tracker; the desktop
    Chart can open clipped at the zone edge. Check: one label per
    target, listing both quests; open the Pack during a level-up and a
    discovery and every panel control stays visible; open and recentre
    the Chart from a zone edge in all three layouts.
13. **The finale camera sits inside the boss.** The last shot of the
    Uzur-Tor fight is taken from inside its body. Check: finish the
    crown strike from each side; every frame of the finale shows the
    hero and the falling boss from outside.
14. **The boss roar is silent.** Uzur-Tor asks for a sound the game
    does not have, at two moments, and a warning lands in the console.
    Check: a full boss fight logs no unknown-sound warning and the roar
    is heard at both moments.
15. **Uzur-Tor is safe at range.** A bot broke all four leg cores and
    both heart cores from range taking zero damage, and the rear cores
    and the climb are hard to read from close to a leg. Make the
    existing stomp and sweep reach the firing ground with a readable
    warning and a clear escape; show each rear core from a reachable
    firing angle; cue the first whip anchor from the ground and the next
    from each ledge; give the climb shrug a visible tell. Check: with
    ordinary quest gear, standing still and firing draws a hit in both
    ranged phases, moving on the tell avoids it, and the crown is
    reached in one unbroken fight.
16. **Ledges, cape and falls.** The whip mantle snaps the pelvis over
    the lip before the legs plant, the cape cuts through limbs and
    props, and a straight 25 m drop off Lastwater Rock costs nothing.
    Plant the feet before handing back control, keep the cape clear in
    turns, and give the straight drop a consequence. Check: a whip
    mantle, a quick about-face beside an awning, and the rock drop
    against the intended slide descent, which still carries the player
    down safely.

**Done when** each check passes and a fresh level-1 save reaches the
epilogue with ordinary play and earned gear, through the whip, Singer
and slide steps, with one deliberate death on the way and Continue
after the epilogue.

## 2. Five borrows, ranked

### Borrow 1: At most two at your throat, and every blow told

Lifts **M7 5 → 7, W1 6 → 7, U11 6 → 7, M12 6 → 7** (with borrow 2).

**Build:** Make fights fair by rule, not by placement.

- An attack-slot cap: outdoors, at most two hostiles may attack the
  hero at once, and only one in the level 1 to 3 country (the Salt
  Road, the Open Sand round Lastwater and the near Erg). The others
  circle at 6 to 10 m, hiss, posture, kick sand and wait their turn.
  Bosses and their own adds are exempt; an elite counts as two. Enemies
  that chase a retreating hero peel off once she leaves their ground.
- Every attack that can land has a tell: its own wind-up pose and a red
  ground shape for at least 0.5 s (at least 1 s for elites and named
  foes), and a red edge arc for any attacker off screen.
- Teach the fight before the first fight: at the wreck, one-line hints,
  each shown once, in player words, near the moment that needs them
  (move, attack, dodge out of red, lock on, then drink from the
  waterskin once healing is available), and only then do the
  skitterers come. A locked skill is never shown as a padlock.
- An elite is a soft gate, not an ambush: Old Clatter and the other
  named elites take at least 20 s to kill a full-health hero of their
  band's level who stands still, and each killing blow is one the
  player saw coming.

Check: a bot logs the number of hostiles attacking each second over a
fresh 15-minute run, the Rib Walk and Captain Rusk's approach; it never
reads more than two outdoors, or more than one in the level 1 to 3
country. Every hit in that log has a tell that started at least 0.5 s
before it. A careless attack-only bot gets from New Game to Lastwater
with no death in five runs. The move, attack and dodge hints show
before the first skitterer attacks.

**Source:** Cratefall R3, M7 7: "the game lets one band-1 camp robot
and at most two outdoor robots attack at once (bosses aside), and this
merge measured never more than one attacker at level 1. Orange and red
ground rings telegraph attacks, a red edge arc warns of off-screen
hits" (`ZR/cleanroom-cratefall-r3/REVIEW.md`, M7). Its shortest tell
is 0.5 s
(`~/projects/game-demos/showcase-zone-clean-room/docs/media/combat/README.md`,
"A telegraph: red means leave"). Hints once, near the action, in player
terms: Cratefall R3 U11 7 and Brasscap R2 U11 7 ("Under fire, keep
moving"). Both drafts asked for this; codex put it in fix-first.

### Borrow 2: A camera that never hides the hero

Lifts **G4 5 → 6, P3 5 → 6, P4 5 → 6, M12 6 → 7** (with borrow 1).

**Build:** A camera arm that pulls in rather than clipping, thin things
that fade rather than block, and framings chosen from outside the
nearest geometry.

- When rock, a wall, a cart or a stall stands between the camera and
  the hero, the camera slides in along its arm to just in front of it
  within one frame, then eases back out over about 0.4 s once it
  clears; it never ends a frame inside a mesh.
- Thin, light things fade instead: Lastwater's awnings, shade sails,
  bunting, lantern strings, palm fronds, cart canopies and stall cloth
  drop to about 30 % opacity while they cover the hero and come back as
  she leaves. Large foes (golems, Glasslings, Old Clatter, Uzur-Tor's
  legs) fade the same way when they fill more than half the frame.
- In a fight the camera keeps the locked target and the hero in frame
  together; if the target is behind her it swings round over about
  0.5 s rather than leaving it off screen.
- The same clearance holds through every hand-off: the whip mantle,
  mounting Patience, the Singer crest and the crown climb settle on the
  rider, the usable lip or the next anchor, never on a rock face. Talk
  shots, the saddle banner and every cutscene pick their angle from
  outside the nearest geometry; at the Narrows bend the default view
  looks down the passage, not into a cliff.

Check: a scripted walk and orbit through Lastwater's stalls, Old
Nettle's corner, the first cart fight at the wreck, the whip pull up
Lastwater Rock, a close Glassling fight, the Undercroft halls and the
whole Uzur-Tor fight records, per frame, whether the line from camera
to hero is clear or crosses only faded geometry: no frame with the
camera inside a mesh, and under 2 % of frames with a solid wall over
the hero. With lock on, the locked target is on screen at least 90 %
of a recorded fight. In both phone layouts, ride the Singer through a
crest and finish the crown climb with no snap into rock.

**Source:** Outside bar; no room does G4 or P4 well (best 6). The
catalogue's P4: "a camera spring arm that never ends up inside rock …
The reference is Breath of the Wild: … the camera pulls in rather than
clipping through"; its G4: "the play camera never sits inside a wall,
porch or tent; a fight keeps the foe and the hero in frame"
(`ZR/CATALOGUE.md`, G4 and P4). Closest today, Cratefall R3 P4 6,
still shows the miss ("the grapple camera clipped into a beam"),
`ZR/cleanroom-cratefall-r3/REVIEW.md`, P4. Both drafts asked for this;
the transitions and the Narrows line are codex's.

### Borrow 3: Other signal-chasers, and a chat that answers

Lifts **M1 5 → 7, M4 6 → 7, U10 5 → 7**.

**Build:** The desert is not empty of other people who came for the
signal. Add simulated wanderers and a light chat, in the zone's voice.

- Eight named wanderers, each with a level, a title line under the
  name in the zone's dry voice (for example "Twice Buried" or "Owes
  Dalia Water"), robes and wraps from the town's own wardrobe, and a
  band they work in. Two to four are in sight on the Salt Road and in
  Lastwater at most times. They walk between Lastwater and their band,
  drink at the well, fight skitterers and jackals in their own bands,
  rest in the shade, and run their own errands while the player is
  elsewhere. They never join the hero's fights, take her kills or touch
  her loot.
- They turn up by name at happenings. At a Caravan Under Attack, at
  least one is on the road before it ends and says so in chat; after
  it, a different named wanderer gives a different line for a saved
  caravan and for a lost one.
- Chat on the phone is an icon with an unread count, never an open
  window at rest. Tapped, it opens a drawer with tabs (All, Zone,
  Trade, System). Wanderers talk about what is going on (a Singer
  breach seen from the Erg, the caravan being hit, a rare Pale Howler,
  a level-up they notice: "Water to you, sand-walker"), about one line
  every 30 to 90 s and never more. The player cannot type: quick
  replies ("Water and shade", "On my way", "Thanks", "Sand take it")
  and a few emotes (a bow, a wave, a shrug), and the wanderer addressed
  answers in character. The last exchange survives Continue.
- On desktop, the same chat is a small tabbed window over the combat
  log at the bottom left, collapsible to its icon.

Check: in 10 minutes in Lastwater and on the Salt Road, at least three
different named wanderers are seen. Let one caravan event expire from
town and save another: a wanderer arrives by name, a chat line names
the event, and the two outcomes get different lines. The count clears
on reading. A quick reply gets an answer within 5 s at least half the
time. No chat text is drawn in the middle of the screen at rest.

**Source:** Cratefall R3, M1 7: "Simulated adventurers chat about what
is happening, turn up at the supply drop by name … and answer quick
replies; Kestrel reacted to a level-up"; U10 7: "Chat is an icon with a
count badge on the phone, opening to channels with quick replies and
emotes" (`ZR/cleanroom-cratefall-r3/REVIEW.md`, M1 and U10). Media:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/features/README.md`,
"Simulated adventurers" (a named level-4 adventurer with a title on the
field road; "they never join the player's party or touch their fights
or loot") and "Zone chat" (tabs all, zone, trade, group, system; quick
replies and emotes). Both drafts asked for this; the saved-or-lost
follow-up and the reply surviving Continue are codex's.

### Borrow 4: Lastwater at work

Lifts **A7 4 → 6** (and supports M1).

**Build:** The town's people stop standing at their posts.

- Each named NPC gets a work loop at their post and one gesture they
  use to talk: Dalia Fenn draws and caps a skin and rests a hand on the
  stopper to speak; Old Nettle soaks hide at a vat, then braids a lash
  at his bench and sets it down to answer; Hask checks a camel's feet;
  Brask works his grindstone; Per walks to the tablet wall and back
  with a rubbing; Tamsin walks the gate and the wall. Each has one
  short walk away from the post and back on a loop of 3 to 5 minutes.
  When the sky mood is night, lanterns are lit and people sit at
  braziers.
- Every NPC has an idle loop and a talk loop: they turn to face the
  hero within 0.5 s of a conversation starting (Imra Voss at the wreck
  included, who today talks with her back turned), use at least two
  gestures across a three-line exchange (a point toward the place
  named, a hand to the chest, a shrug, a nod), and go back to their
  task when it closes.
- Six to ten townsfolk who give no quest do a task on a loop: two well
  carriers walk between the shade and the pool on staggered 45 to 75 s
  trips, set their jars down and greet each other in passing; a child
  chases a paper kite; two traders haggle at a stall; a sweeper clears
  sand off the plaza; a rider unloads a caravan.
- A routine never hides a giver: an NPC with a step for the hero stops
  and waits when she comes within 15 m, and the pin follows them. No
  carrier blocks the route round the well.

Check: over 5 minutes in the plaza with the HUD closed, every named NPC
leaves and returns to their post at least once and both carriers finish
a trip; each conversation starts with the speaker facing the hero
within 0.5 s (approach Imra from behind) and shows at least two
distinct gestures in three lines, and the speaker resumes the task
after; at least six non-giver townsfolk are seen at a task; a bot with
a pending step finds the giver on the first try.

**Source:** Outside bar; no room does A7 well (best 6). The catalogue:
"A WoW or GW2 hub: NPCs on routines (open the shop, walk to the well,
sit at night), an idle and a talk loop each, and a few ambient
townsfolk who aren't quest givers" (`ZR/CATALOGUE.md`, A7). Closest
today, Brasscap R2 A7 6: "Townsfolk walk, chat in poses and move about
town on routines", with the warning that "Larkin walked off between
visits so the waypoint chased her"
(`ZR/cleanroom-brasscap-r2/REVIEW.md`, A7). Both drafts asked for this;
the work loops and the carriers' timing are codex's, the routines,
gestures and the stop-for-a-giver rule opus's.

### Borrow 5: A quiet HUD that speaks when something changes

Lifts **U3 4 → 6** (and supports U5 and U11).

**Build:** At rest the screen belongs to the desert.

- At rest, show only: the tracked step (one line; a second only while
  a happening is live), the minimap with one chip under it that the
  next story step holds while travelling and a happening, the race or a
  timer takes over while engaged (the story step stays a tap away), the
  waypoint, the stick and the action cluster. Health, water and marks
  show when they change and in a fight, and fade 3 s after.
- The four menu buttons fold into one menu holding pack, journal,
  chart, chat and settings; anything used less than once a minute
  lives there.
- In a fight, at most seven thumb buttons in fixed slots that never
  move: one primary about 18 % of landscape height and the rest at
  least 44 pt; no padlocks (a skill appears when it is learned).
  Riding shows the ride's buttons, not the fight cluster; aiming and
  the boss keep the same slots.
- One toast slot, 2.5 s each, queued; discovery, level and chapter
  banners go in a top band and wait until a fight ends, never between
  30 % and 70 % of the width and 22 % and 75 % of the height, which
  belongs to prompts, combat numbers, the crosshair and the waypoint.
- Desktop keeps its keyed hotbar and uses the same chip and toast
  rules.

Check: a capture at rest in Lastwater in portrait shows no health bar,
no marks and one menu button. In portrait and landscape, go from
walking to riding, bow aim, melee and a level-up mid-fight: count at
most seven thumb buttons, none under 44 pt, no padlock, slots inside
the safe area and unmoved. Forcing a level-up, a discovery and three
loot lines in one second shows them one at a time, none in the middle
box, at phone and desktop sizes. A capture riding Patience shows no
blade or skill buttons.

**Source:** Outside bar; no room does U3 well (best 6). Jake's
rulings: "nothing permanent and busy, one chip under the minimap that
an activity takes over, one toast slot for 2.5 s, HP only in combat,
chat as an icon with a badge, and right-thumb buttons that never move"
(`ZR/CATALOGUE.md`, U3), with the rubric's U3 to U5 anchors
(`ZR/RUBRIC.md`). Closest today, Cratefall R3 U3 6: "HP is hidden
until a fight brings the target … chat collapses to a badge"
(`~/projects/game-demos/showcase-zone-clean-room/docs/media/hud/README.md`,
"A busy fight" and the quick wheel). Both drafts asked for this.

## 3. Projected scores

After the fix-first list and the five borrows, conditional on the
checks passing. Unchanged criteria keep their review score.

| Id  | Now | After | Why                                             |
|-----|----:|------:|-------------------------------------------------|
| G4  |   5 |     6 | Borrow 2: no camera in walls; target in frame   |
| W1  |   6 |     7 | Fixes 2, 3; borrow 1 teaches the fight first    |
| W10 |   5 |     6 | Fixes 6, 8, 9: pins, prompts, no camel stalls   |
| M1  |   5 |     7 | Borrow 3 wanderers and chat; borrow 4 routines  |
| M4  |   6 |     7 | Borrow 3 chat; fix 11 tracking and choices      |
| M7  |   5 |     7 | Borrow 1 cap, tells, elite floor; fixes 4, 5    |
| M8  |   6 |     7 | Fix 6: camel faster than a run, no stalls       |
| M9  |   6 |     7 | Fix 10: desktop right-click aim toggles         |
| M12 |   6 |     7 | Fairer fights and a camera that shows the hero  |
| A2  |   5 |     6 | Fix 16: mantle plants, cape clear; slopes stay  |
| A7  |   4 |     6 | Borrow 4: routines, turn to face, gestures      |
| U2  |   0 |     6 | Fix 1; held at 6 because a 4-8 s load is brief  |
| U3  |   4 |     6 | Borrow 5: quiet at rest, one toast, no padlocks |
| U10 |   5 |     7 | Borrow 3: chat icon, count, tabs, replies       |
| U11 |   6 |     7 | Borrow 1: the fight taught once, at the wreck   |
| P3  |   5 |     6 | Borrow 2: camera never ends inside geometry     |
| P4  |   5 |     6 | Borrow 2; fixes 6 and 16                        |
| P5  |   6 |     7 | Fixes 5, 7, 8, 11, 14: the six small bugs       |
| P7  |   5 |     6 | Done-when: a fresh level-1 run to the epilogue  |

| Category                      |  Now | After | `?` |
|-------------------------------|-----:|------:|----:|
| G Graphics                    | 6.00 |  6.17 |   0 |
| W Zone, content, world        | 6.92 |  7.00 |   0 |
| M Good and fun MMO            | 6.25 |  6.92 |   0 |
| A Animated and detailed       | 5.50 |  5.88 |   0 |
| U UI and HUD                  | 5.50 |  6.60 |   1 |
| P Polished, no slop           | 5.50 |  6.17 |   1 |
| **Overall**                   | 5.94 |  6.45 |   2 |

A stays weakest: the borrows lift only A7, and the bodies, faces and
foot placement on slopes are a modelling round of their own. U5 and U9
are held at 6 and 7 although the chat window and fix 11 touch them,
and W5 at 7 although fix 15 adds threat, until a run shows it. U4 and
P6 stay `?` until the room is played on a phone.

## 4. Not this round

- Town pacing: minutes 6 to 12 are back-to-back talks; a short optional
  fight or find between them (W9 6).
- An arena, wave mode or repeatable contract that changes the fight;
  the caravan defence's wave and wagon state (W6 6).
- The caravan smoke you can't see from town (W11 7).
- A "zone complete" card with time, level, kills, finds and deaths
  (P7).
- A character sheet with the hero's model and stat totals, and an item
  glyph per weapon type (U8 5).
- Con colours as a hue scale and grey or yellow "!" givers by level
  (M2 6).
- A day and night clock under the chapter moods (M11 6).
- Foot placement on slopes; NPC and hero faces and hands; one
  parametric body for everyone (A2, A6 5, A1 6).
- Textured golems and wardens, and rares with their own shape, not a
  tint (A4 6).
- The thin Glass Flats, the boxy Wormgrave spire base, the flat Cantor
  mural room, box houses with black-slab windows (G2, P1, P2).
- Lightning over the Glass Flats and the Glassfall barely read (G6 6).
- The full audio mix and sustained phone frame rate (M10, P6).

## Where the drafts differed

- **Fair fights, borrow or fix.** Codex put the attack cap, tells and
  teaching in fix-first and spent a borrow on a two-wave cistern watch
  (W6, W9, M7, A5). Opus made fair fights borrow 1. Kept opus's: the
  cap is a whole system with its own numbers, taken from the one room
  that scores M7 7, and M is a weakest category; the cistern mostly
  lifts W, which is already 6.92. Codex's safe spawn and road went into
  fixes 2 and 3; its "pursuers peel off" joined borrow 1. The cistern
  moved to Not this round (town pacing and wave mode).
- **Camera, borrow or fix.** Codex split it: fight and finale clearance
  in fix-first, road framing toward landmarks as a borrow. Opus made
  the spring arm and fades borrow 2. Kept opus's borrow, since the
  review puts G4's loss on the play camera, not on the designed views;
  added codex's hand-off clearance (mantle, mount, Singer, crown) and
  the Narrows line, and kept only the finale as a fix (13).
- **Chat amount.** Opus: eight to ten wanderers and a tabbed chat;
  codex: two named drovers and a two-tab drawer. Kept opus's amount
  (eight, two to four in sight), which matches the source's shape of
  several named adventurers seen across the zone; joined codex's
  saved-or-lost follow-up and the exchange surviving Continue.
- **Lastwater at work.** Joined: opus's routines, facing, gestures and
  the wait-for-the-player rule; codex's per-NPC work loops, resume
  after talk and the carriers' 45 to 75 s trips.
- **HUD.** Joined: codex's chip that holds the story step, the 18 %
  primary and fixed slots, opus's one menu, padlock rule and ride
  cluster.
- **Loading screen.** Both had it; joined opus's toy, lore and named
  stages with codex's caravan line, stages tied to the real load and
  the warm-boot check.
- **Fixes only one draft had, all kept, all backed by the review:**
  codex's boss safe at range (fix 15; review top gap 5, opus had it in
  Not this round), mantle, cape and free fall (fix 16; A2 and P4 notes),
  Rusk joining by accident and Clatter's tell (fix 5; W5 and M7),
  the happening pushing the main step and dialogue loops (fix 11; U9
  and W3), the clipped Chart and toasts over panels (fix 12; U7 and
  U3), and the camel's first-input yaw (fix 6; M8). No item was dropped.
- **Camel speed.** Opus: trot at least the run (6.4 m/s); codex:
  7.5 m/s. Kept codex's, so the mount clearly beats the feet.
- **Projections.** Recomputed for this set: W loses codex's W6 and W9
  lifts (no cistern); A gains A2 from fix 16; P gains P7 from the
  fresh-run done-when. Overall 6.45.

```json
{"room": "Signal Dunes", "slug": "signal-dunes", "author": "merged",
 "review_sha": "5c253924807a27d7f932311493db604990b2aacf",
 "fix_first": ["No loading screen", "Spawn not safe",
               "Level-1 death to a level-3 pack on the Salt Road",
               "Death inside the Singer ride",
               "Old Clatter unseen and gone; Rusk joins by accident",
               "Camel slower than a run, stalls and throws",
               "Dry Run out of order",
               "Nettle's shop hides his talk; board only when faced",
               "Pins point through walls",
               "Desktop aim is a hold, not a toggle",
               "Tracking and dialogue choices don't stick",
               "Labels and panels overprint or clip",
               "Finale camera inside the boss",
               "Boss roar silent",
               "Uzur-Tor safe at range",
               "Mantle snap, cape clipping, free 25 m drop"],
 "borrows": [
  {"title": "At most two at your throat, and every blow told",
   "criteria": ["M7", "W1", "U11", "M12"], "source": "Cratefall R3"},
  {"title": "A camera that never hides the hero",
   "criteria": ["G4", "P3", "P4", "M12"], "source": "outside"},
  {"title": "Other signal-chasers, and a chat that answers",
   "criteria": ["M1", "M4", "U10"], "source": "Cratefall R3"},
  {"title": "Lastwater at work",
   "criteria": ["A7", "M1"], "source": "outside"},
  {"title": "A quiet HUD that speaks when something changes",
   "criteria": ["U3", "U5", "U11"], "source": "outside"}],
 "projected": {"G": 6.17, "W": 7.0, "M": 6.92, "A": 5.88, "U": 6.6,
               "P": 6.17}}
```
