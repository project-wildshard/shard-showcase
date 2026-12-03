# Round-1 brief: Nine Dragon

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Nine Dragon Stack (九龍疊城), slug `nine-dragon`
- **Repo:** `~/projects/game-demos/nine-dragon-clean-room`
- **Review:** the merged round-1 review at SHA
  `344f9b5a3eadb1b6d6299730e476e523cfd19308` (the room has changed
  only in docs and media since)
- **Scores:** overall **6.14**; G 6.50, W 6.92, M 6.25, A 6.00,
  U 5.70 (U4 `?`), P 5.50 (P6 `?`)
- **Weakest categories:** P (5.50), U (5.70), A (6.00), M (6.25).
  Every category is under 7; W is closest.
- **Date:** 2026-12-03 (a redo of round 1 against the catalogue
  rebuilt from each zone's newest review)

The art, the breadth and the signature run are already there: the
dive down the Throat, nine levels that read at a glance, 22 main
quests and a three-phase dragon. What holds the room back is how it
plays between the set pieces: a guide line that walks you off ledges,
interactables inside walls, a camera inside walls, ranged packs that
pile on, a HUD that never goes quiet, a map that is only a list, and
a city with nobody else in it. The fix-first list and the five
borrows aim there.

## 1. Fix first

No criterion scored 0 to 2. These are the broken mechanics the review
found in play or confirmed in the code, in the order a player meets
them. Fair fights (untelegraphed off-screen damage, ranged and cast
attacks outside the attacker budget) are broken too; they are built
in borrow 1 so that the budget and the tells land together.

1. **The guide line walks you off ledges and into walls.** The world
   waypoint is a straight line to the objective: on the first errand
   it points at the square's centre rather than at Sergeant Lam 30 m
   behind it, then across buildings at Rat Alley and at the
   pawnshop's solid front; later it walks you off the Coin Well's
   edge, off the Throat's rim from the Lantern Market down to the
   Sump, and into the Sump's black water. Make the waypoint follow
   walkable ground (streets, stairs, bridges, lifts, docks) to the
   next turn, naming the stair or lift when the target is on another
   level, and resume from the landing after a deliberate dive. Draw
   well edges and the black water on the minimap as danger. Rail or
   block each lethal edge a through route runs beside, and clear the
   barrels and low props the Courier snags on along those routes.
   **Check:** from a fresh arrival the first marker leads to Lam. A
   bot that only follows the waypoint from the spawn to each of the
   first eight main-quest objectives, the pawnshop, every vendor on
   the square, the Heart Pavilion, the Seer from the Lantern Market
   and the Fort Breach arrives at each with zero falls of more than
   3 m, zero entries into the black water and never more than 3 s
   pressed against a wall or prop.

2. **A death on the Crown heals the dragon to full but keeps its
   phase.** While the Courier lies dead the dragon keeps healing, so
   it ends at full health still in its later phase, and the revived
   Courier lands about 19 m below the Crown checkpoint. Make a death
   reset the fight one way, every time: the dragon at full health in
   phase one, its adds and hazards cleared, and the Courier on solid
   floor at the checkpoint, re-entering by choice. **Check:** die
   three times in phase two at about 40 % of the dragon's health and
   once in phase three; each retry opens with a full bar in phase
   one, and the Courier stands within 2 m of the checkpoint on the
   floor, with no drop.

3. **A required wall tap in Rat Alley is buried in a wall.** The "Cut
   the Taps" step asks you to rip out wire taps, and one sits inside a
   solid facade with no grapple point in view from the alley floor;
   the hook lesson before it never marks a first anchor either. Put
   every tap on a face a player can reach, hang two or three grapple
   points on the alley's fire escapes, and let the hook lesson ring
   the first anchor in view. **Check:** from the alley floor at least
   two grapple markers light up; a fresh player reaches and rips each
   tap in under 30 s and triggers Rat King Lo; a bot at each tap's
   interact spot never finds a wall between itself and the tap.

4. **The Fort Breach door loses its button to a Dragon Line dock.**
   At the drowned fort's breach the interact button calls the Dragon
   Line instead of opening the quest door and flies the Courier about
   270 m away. Give the door and the dock their own spots at least
   4 m apart, each with its own prompt; when both are in reach, the
   active quest's door wins. **Check:** with the fort quest active,
   pressing interact at the breach ten times opens the door ten
   times; the dock's prompt shows only at the dock.

5. **Mr. Ho the pawnbroker is behind his own shopfront.** His
   nameplate shows through solid frontage from both approaches, and
   his interact spot is behind it. Open his counter onto the street.
   **Check:** from either end of his street a player walks up to Mr.
   Ho, sees his face, gets the prompt within 2 m with nothing solid
   between them, and completes a buy and a sell.

6. **Kills and experience pay while you only climb or fall.** Enemies
   that drop off a level die as falls and pay their experience to the
   Courier, so a player climbing stairs or diving a well levels up
   without a fight. Pay a kill only when the Courier caused it: a hit,
   a guandao throw over the rail, a grapple yank in the last few
   seconds. **Check:** five minutes of climbing the Rain Well stair
   and diving the Throat past a live pack with no attack pressed
   gives 0 kills, 0 kill loot and 0 experience; knocking a foe over a
   rail still pays the kill once; ordinary band fights still take a
   fresh Courier to level 20.

7. **Right-click aim on desktop is a hold, not a toggle.** With the
   crossbow drawn, releasing the right button drops the aim. Make it
   a toggle: one click aims, the next drops it, and holstering or a
   melee swap drops it too; a fresh draw starts with aim off.
   **Check:** click and release: still aimed after 5 s; click again:
   back to third person.

8. **Quests, shops and travel that get in the way.** Fix each and
   check it in one line:
   - A quest can replace a vendor's dialogue branch and hide the
     shop. **Check:** at Granny Mei's teahouse, buy and sell with a
     quest on offer, one active and a hand-in pending.
   - Some turn-ins fire before the player reaches the choice.
     **Check:** a hand-in with a choice pays once, after the choice.
   - A conversation can pop up mid-walk and lock movement. **Check:**
     walking past a talk prompt never opens it; talk starts only on
     the interact button.
   - "Call the Dragon Line" shows at docks before the line is awake.
     **Check:** no dock shows the button before it is unlocked.

9. **Notices and counters that pile up.** The level-up banner covers a
   loot line, "The black water bites" stacked three times, and in the
   Blackout the event counter and the quest counter look like one job.
   **Check:** a repeated message shows once, with a count; no banner
   covers a choice, a loot line or a control; trigger the Blackout
   with its quest tracked and level up while loot lands: one
   labelled counter for one action, or the active step on the HUD
   and the other count in its own panel.

After the fixes, run the main story end to end from level 1 by hand
with ordinary controls, with a deliberate Throat dive and umbrella
landing, a Crown death and retry, the ending card and a reload of the
finished save.

## 2. Five borrows, ranked

### Borrow 1: Fair fights, every attacker on one budget

**Lifts:** M7 5 → 7, A5 6 → 7 (W5 and M12 hold their 7s more surely)

**Build:** The Stack already holds ordinary melee to two swinging at
once. Put every attacker on that one budget: melee, Neon Visor
gunners, casters, storm monks, elites and the dragon's adds all share
it, so at most two enemies are attacking the Courier at any moment
(in the dragon's arena, the dragon plus at most one add). The rest
circle, reload, shout and wait their turn. A direct attack needs a
clear line to the Courier. A pull wakes a pack, not a street:
arriving on the Crown or at the Red Pole Den wakes the nearest pack
only.

Then make every hit readable before it lands:

- Each attack that can take more than a tenth of the Courier's health
  shows a wind-up of at least 0.6 s; a signature move at least 0.8 s;
  an elite's or a named boss's big hit at least 1 s. Use the city's
  own marks: a gunner shoulders the weapon and its visor paints a
  thin neon line down the firing lane; a caster raises a ward and a
  talisman glyph burns on the paving where the lightning will fall;
  an ink-red circle spreads under a slam.
- When an enemy out of view starts an attack, a red ink brush-stroke
  arc lights on that edge of the screen at least 0.5 s before the
  hit.
- Each named elite asks one question with one answer and one opening.
  Rat King Lo draws his club back for a committed swing; dodge it and
  the club sticks in the paving for at least 1.2 s, close enough to
  punish with the jian or the crossbow. Others: a charge you dodge
  sideways, a guard you break with the heavy, a pack call you answer
  by downing the caller first.

**How to check:** a bot standing still for 30 s at the Rain Well
stair, the Red Pole Den, the Storm Temple and the Crown landing logs
never more than two enemies starting attacks in any 2 s window. In a
5-minute bot fight log, every hit larger than a tenth of the
Courier's health follows a wind-up mark of 0.6 s or more, and every
hit from off screen follows an edge arc. Standing still on the Crown
landing no longer takes the Courier from full health to zero in 3 s.
With sound off in portrait, a player reads and evades each signature
move three times running and lands a hit in Lo's opening with each
weapon; a missed dodge still costs health.

**Source:** Cratefall R3 (M7 7, A5 7). At most two outdoor robots
attack at once (bosses aside), and its merge measured never more than
one attacker at level 1; orange and red ground rings telegraph
attacks, a red edge arc warns of off-screen hits, the Titan gives a
1.4 to 2.2 s tell before every killing blow, and each elite asks for
a specific answer (`cleanroom-cratefall-r3/REVIEW.md`, M7, A5 and
W5).

### Borrow 2: A camera that never sits in a wall

**Lifts:** G4 5 → 6, P2 5 → 6, P4 4 → 6 (with fixes 1, 3 and 5)

**Build:** A city of narrow lanes, awnings and poles needs a camera
that gives way. Build a spring arm: when anything solid comes between
the camera and the Courier, the camera pulls in toward the Courier
before it can enter the wall, and eases back out over about 0.3 s
once the way is clear. Thin things (lamp posts, poles, wires, awning
edges, station lamps) fade to a clean outline instead of pushing the
camera in. In a lane too narrow for the chase distance, the camera
rises to a high over-the-shoulder angle that looks down the lane
rather than backing into a facade.

In a fight the camera frames the Courier and the current target
together, turning to keep both in view; an elite or a boss is never
lost behind a shopfront. Enemies between the camera and the Courier
fade evenly, with no white ghosts or speckles over the foot of the
frame. In dialogue the camera tries a few angles and picks one with
a clear view of the speaker's face, never one behind a pole or under
a roof.

**How to check:** a bot walks and sprints Rat Alley, the Rain Well
stair, the Heart Pavilion, the monorail station and three of the
narrowest backstreets in both directions, and fights Rat King Lo
against the storefront: 0 frames with the camera inside geometry;
during the Rat King fight the Courier and the Rat King are both on
screen in at least 95 % of frames. A 360° turn on the spot in each
lane never shows the inside of a wall. Every conversation's first
frame shows the speaker's face with nothing in front of it, and no
lamp covers more than a tenth of the monorail view.

**Source:** the outside bar (no zone scores 7 on composition or
physics): a camera spring arm that never ends up inside rock, Breath
of the Wild's camera that pulls in rather than clipping, a play
camera never inside a wall and a fight that keeps foe and hero in
frame (`CATALOGUE.md`, G4 and P4). The closest zone, Cratefall R3
(G4 6, P4 6), still digs into slopes
(`cleanroom-cratefall-r3/REVIEW.md`, G4 and P4).

### Borrow 3: Other runners in the Stack, on the ward radio

**Lifts:** M1 5 → 7, U10 4 → 6, M4 6 → 7 (with fix 8), A7 5 → 6

**Build:** The Stack is the biggest city ever built, yet the Courier
is the only one in it with a job. Add three things.

- **Other runners.** Ten to twelve named runners (couriers, wire
  menders, lantern runners, watch volunteers, a debt collector or
  two) live in the Stack, each with a two-language name, a level, a
  one-line title under it ("Still Owes the Teahouse") and a look of
  their own (a hat, a coloured scarf, a weapon on the back). They
  walk the levels on routes that suit their level band, fight packs
  in their own band, hook and glide where the Courier would, and
  turn up by name at a happening that starts near them. They never
  join the Courier's fight or take its kills or loot. On any level
  the player is on, at least one runner passes within view every two
  minutes.
- **The ward radio.** The givers already call the Courier on the
  radio; make it a chat. A radio icon sits in one corner with a count
  badge for unread lines. It opens to channels (All, This Level,
  Trade, Runners, System) where runners call out what is really
  happening: a raid starting two levels down, a rare sighted in the
  Ghost Alleys, the lights back after the Blackout, someone selling a
  crossbow. A call about something that has ended stops pointing
  there. The Courier cannot type; it answers with quick replies
  ("收到 Copy", "Where?", "On my way", "Thanks") and a few emotes (a
  fist-to-palm salute, a bow, a wave), and the runner who called
  answers back. Lines are paced: at most one every 30 s at rest, more
  during a happening. Loot and quest lines go to the System channel,
  not onto the screen.
- **Hub routines.** Six named people on Nine Dragon Square leave
  their marks: Sergeant Lam walks the arch and back, Granny Mei pours
  tea between two tables, Clerk Wong pins a new notice on the wall,
  Keeper Tam sweeps the shrine steps. Each keeps a route of two or
  three stops and goes back to their interaction point when the
  Courier comes near; each has a talk loop of at least three gestures
  that cycles with the lines, and steps back or flinches when a fight
  breaks out within 10 m.

**How to check:** in a 15-minute session from a fresh save the
player sees at least six different named runners, at least one of
them at the place it called about; the radio badge rises at least
ten times with no two lines in a row the same; a quick reply gets an
answer within 10 s. On the square, six named people move between
stops in any 60 s window, and every conversation shows at least three
different gestures.

**Source:** Cratefall R3 (M1 7, U10 7). Simulated adventurers chat
about what is happening, turn up at the supply drop by name and
answer quick replies; chat is an icon with a count badge, opening to
tabs (all, zone, trade, group, system) with quick replies and emotes;
the player cannot type (`cleanroom-cratefall-r3/REVIEW.md`, M1 and
U10; `showcase-zone-clean-room/docs/media/features/README.md`,
"Simulated adventurers" and "Zone chat"). The hub routines come from
Brasscap R2 (A7 6, the best there is: townsfolk on routines, hand
gestures once the talk camera pulls in) and the outside bar for NPC
animation (`CATALOGUE.md`, A7).

### Borrow 4: A HUD that goes quiet at rest

**Lifts:** U3 4 → 6, U5 6 → 7, U11 5 → 6 (with fixes 3, 8 and 9)

**Build:** The art is the best thing on the screen; let it have the
screen. Context decides what shows:

- **At rest:** the minimap, one short tracker line under it (the step
  and its distance, no more than two lines in portrait), the waypoint
  and the thumb cluster. Health, experience and level are hidden;
  they slide in when the Courier takes or deals damage, levels up or
  eats, and fade 4 s after the fight ends. Level and experience live
  in the Bag.
- **One toast slot:** one line at a time, 2.5 s each; repeats merge
  with a count; a fight's loot becomes one line ("+3 items, +120 文")
  and the full list goes to the Bag.
- **One chip under the minimap:** a happening's name and countdown
  takes it over, then hands it back.
- **The middle stays clear:** between 30 and 70 % of the width and 22
  and 75 % of the height, only prompts, damage numbers, the
  crossbow's sight and the waypoint.
- **The action budget:** at most seven thumb buttons in any context,
  one large attack button, and the right-thumb buttons keep their
  places when the crossbow is drawn or holstered: aim, reload and
  fire take over existing slots, and the potion and weapon swap move
  to a quick wheel.
- **Hints once:** each first-time hint shows once, the first time it
  matters, and points at a real thing (the umbrella hint the first
  time the Courier falls for more than 2 s), then never again.
- **Desktop:** the full MMO set on top: a target frame with the foe's
  name, level, health and cast bar; cooldown sweeps on the hotbar; a
  row for charm and remedy effects; the ward radio as a small window
  that collapses to its icon; rarely used actions in a menu, not on
  the bar.

**How to check:** a portrait capture on the square after 10 s at rest
shows no more than five HUD groups and no health bar, and only the
waypoint in the middle box. During the Blackout, with a level-up and
loot landing, no more than one toast line and one chip show at any
moment. With the crossbow drawn on the phone the cluster counts seven
buttons or fewer, and attack, jump and dodge keep their centres in
both orientations. Each first-time hint appears exactly once in a
fresh 15-minute run. On desktop, attacking a foe shows its target
frame at once, and combat health and the edge arc stay easy to see.

**Source:** Cratefall R3 (U3 6, the best there is; U5 8; U11 7):
exploring, its portrait HUD is a tracker, a minimap, a waypoint and
the thumb cluster, HP hidden until a fight, chat collapsed to a
badge; desktop has a hotbar with keybinds and a tabbed chat window;
each tip appears once near the action (`cleanroom-cratefall-r3/
REVIEW.md`, U3, U5 and U11). The outside bar sets the rest: one chip
under the minimap, one toast slot for 2.5 s, HP only in combat,
right-thumb buttons that never move (`CATALOGUE.md`, U3).

### Borrow 5: The Stack map, a plan for every level

**Lifts:** U7 5 → 7, W10 4 → 6 (with fix 1), W8 5 → 6

**Build:** Keep the stack of nine levels as the map's first page: it
reads well as the city's spine. Tap a level and it opens to a
top-down plan in the zone's own ink style:

- streets and building blocks, the wells drawn as drops with their
  rails, the black water marked as danger;
- pins for every stair, helix, lift, cable car stop, monorail station
  and Dragon Line dock, labelled with where they lead ("↑ Taiping
  Ward via Coin Well stair");
- givers' "!" and "?", vendors, the smith, the bounty wall, dungeon
  doors and the tracked step;
- a "?" for each named place not yet found, and a light ink wash of
  fog over streets not yet walked;
- a dotted route to the tracked step along walkable streets, through
  the stair or lift when it is on another level;
- a count per level of what is left to find there (dragon seal,
  caches, scrolls, chests: "Caches 1 / 4");
- a legend, zoom and recentre, with the level below as a faint
  outline under the current one, to see where a well drops to.

**How to check:** all nine levels have a plan with a legend. From the
map alone a player plans the route from the spawn to Rat Alley, and
the dotted line never crosses a building or a well. Walking the
dotted route by hand to five objectives on three levels arrives at
each with no fall. Every named place shows as a "?" before it is
found and by name after, and each level's find count drops when a
find there is picked up.

**Source:** Sky Reach (U7 7): a parchment map with fog, "!" and "?"
pins, a legend by altitude and filters for its stacked layers, to
plan a route through the cube (`cleanroom-sky-reach/REVIEW.md`, U7;
`sky-reach-clean-room/docs/media/hud/README.md`, "The map"). Brasscap
R2 (U7 7, W8 7): a dotted route to the tracked step, unexplored "?"
marks, a full legend and a records page that tracks finds
(`cleanroom-brasscap-r2/REVIEW.md`, U7 and W8).

## 3. Projected scores

After the fix-first list and the five borrows. Rows not listed keep
their review score.

| Id  | Now | After | Why                                      |
|-----|----:|------:|------------------------------------------|
| G4  |   5 |     6 | B2: camera out of walls, fights framed   |
| W8  |   5 |     6 | B5: "?" places, finds left per level     |
| W10 |   4 |     6 | Fix 1 (routed waypoint, rails), B5 route |
| M1  |   5 |     7 | B3: runners, radio, hub routines         |
| M4  |   6 |     7 | Fix 8 (shop, turn-ins, talk), B3 chat    |
| M7  |   5 |     7 | B1: one budget, wind-ups, edge arcs      |
| M9  |   6 |     7 | Fix 7: right-click toggle                |
| A5  |   6 |     7 | B1: readable wind-ups, elite openings    |
| A7  |   5 |     6 | B3: hub routines, talk gestures          |
| U3  |   4 |     6 | B4: quiet at rest, one toast, one chip   |
| U5  |   6 |     7 | B4: target frame, cooldowns, radio       |
| U7  |   5 |     7 | B5: a plan per level, pins, fog, route   |
| U10 |   4 |     6 | B3: radio icon, badge, quick replies     |
| U11 |   5 |     6 | B4, fixes 3 and 8: hints once, no dead   |
|     |     |       | dock button                              |
| P2  |   5 |     6 | B2: no ghosting, nothing behind poles    |
| P4  |   4 |     6 | Fixes 1, 3 and 5, B2 (camera collision)  |
| P5  |   6 |     7 | Fixes 2 and 4: Crown retry, breach door  |

| Category | Now  | After | ? count |
|----------|-----:|------:|--------:|
| G        | 6.50 |  6.67 |       0 |
| W        | 6.92 |  7.17 |       0 |
| M        | 6.25 |  6.75 |       0 |
| A        | 6.00 |  6.25 |       0 |
| U        | 5.70 |  6.50 |       1 |
| P        | 5.50 |  6.17 |       1 |
| Overall  | 6.14 |  6.58 |       2 |

Overall is the mean of the six unrounded category means. Honest
limits: U4 and P6 stay `?` until a real phone. P stays under 7
because nothing here touches the box-built backs and undersides seen
close (P3 5) or the bare slabs (P1 6). A stays near 6 because the
hero, enemy and NPC models are still blocky shared rigs. M5 and M6
stay at 6: the cash glut is not fixed this round. W9 stays at 6: fix
1 removes two accidental falls from the opening, and nothing here
fills the quiet backstreets. U6 and U9 stay at 7 although the
minimap gains danger edges and the waypoint routes true; a point
there would be generous before it is seen.

## 4. Not this round

- **Backstreets worth a stop (W8 5, W9 6):** a trail of clues to one
  find on each level, two optional 20–60 s detours on the opening
  route, and every cache checked reachable; the next round's first
  borrow if W9 stays at 6.
- **Landmark-led routes with the waypoint hidden (W10, G4):** a sign
  or lit landmark at every turn of three journeys; fix 1 and the map
  carry W10 this round.
- **Loading screen (U2 5):** a title on black; a screen worth
  watching is a cheap +2 but lifts one row.
- **Economy sink (M5 6, M6 6):** upgrades cost about 35k 文 while runs
  end on 75k to 137k; it needs a long sink and smaller elite payouts.
- **Con colours, grey givers, levelling pace (M2 7):** already 7;
  level 6 before the fourth main quest is fast.
- **Cast shadows (G3 6):** there are none; a contact shadow under the
  Courier and enemies would seat them on the paving.
- **Model detail (A1, A4, A6):** blocky shared rigs and recoloured
  variants; a large art job for its own round.
- **Building backs and undersides (P3 5, P1 6):** a 360° orbit pass on
  every level.
- **Happenings with a fail branch and a beacon from afar (W11 7):**
  already 7.
- **Music by place (M10 7):** moods only, and nobody has listened.
- **The phone (U4, P6):** a heap of up to 1.2 GB is a Safari risk;
  measure on the iPhone first.

## Where the drafts differed

- **Camera spring arm (Opus borrow 2; Codex fix-first).** Both saw it.
  Kept as a borrow: the review lists it as a top gap, not a fix-first
  item, and only the outside bar sets its shape. Codex's checks (both
  directions, the teahouse talk, the monorail lamp) joined the Build.
- **Attacker budget and off-screen warnings (Codex fix-first; Opus
  borrow 1).** Kept in borrow 1, where the budget, the wind-ups and the
  edge arc land as one system. Codex's tells (the gunner's painted
  lane, the caster's ward, Lo's club stuck for 1.2 s as an opening),
  its 0.8 s bar for signature moves and its sound-off check joined
  the Build.
- **The Stack map (Opus borrow 5) over landmarks and safe footing
  (Codex borrow 1).** Kept the map: U (5.70) is the second-weakest
  category and U7 gains two, while the map's route and fix 1 carry
  W10 and G4. Codex's rails beside lethal edges and its snag clearing
  moved into fix 1; the landmark pass went to Not this round.
- **Backstreets worth a stop (Codex borrow 3).** Dropped to Not this
  round: it lifts W8 and W9 in W, the strongest category, while the
  map lifts U7 and still counts finds per level for W8.
- **Hub routines (Opus, inside borrow 3; Codex, Not this round).**
  Kept: A7 is 5 in a 6.00 category, and the A7 outside bar asks for
  exactly routines and a talk loop.
- **Radio size.** Opus had ten to twelve runners and five channels;
  Codex three named callers and two replies. Kept Opus's amount (the
  source shows named adventurers across the zone and five tabs) and
  Codex's rules that a caller is met at the place they called about
  and an expired call stops pointing there.
- **Fix-first additions from Codex, kept:** the first marker at Lam
  and well and water edges on the minimap (fix 1; review W1, U6),
  the hook lesson marking a first anchor (fix 3; review W1, U11),
  turn-ins that fire before the choice (fix 8; review M4), and
  notices and counters that pile up (fix 9; review U3, W11).
- **Dropped from Codex:** "after the ending, use Walk the Stack and
  accept one endgame bounty" as a fix: the review saw it work, so it
  is a regression check in the end-to-end run, not a fix.
- **Not-this-round lines from Opus, dropped:** finds hinted in the
  world (now inside the backstreets line) and stair pace (M8 already
  7).

```json
{"room": "Nine Dragon", "slug": "nine-dragon", "author": "merged",
 "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
 "fix_first": ["Waypoint follows walkable ground, edges railed",
               "Crown death resets the dragon, respawn on the floor",
               "Rat Alley wall tap reachable, anchors in the alley",
               "Fort Breach door wins over the Dragon Line dock",
               "Mr. Ho reachable from the street",
               "No kills or XP from falls the Courier did not cause",
               "Desktop right-click aim is a toggle",
               "Shop always reachable, turn-ins after the choice, no mid-walk talk, no dead dock button",
               "Notices and counters do not pile up"],
 "borrows": [{"title": "Fair fights, every attacker on one budget",
              "criteria": ["M7", "A5"], "source": "Cratefall R3"},
             {"title": "A camera that never sits in a wall",
              "criteria": ["G4", "P2", "P4"], "source": "outside"},
             {"title": "Other runners in the Stack, on the ward radio",
              "criteria": ["M1", "U10", "M4", "A7"],
              "source": "Cratefall R3; Brasscap R2 and outside (A7)"},
             {"title": "A HUD that goes quiet at rest",
              "criteria": ["U3", "U5", "U11"],
              "source": "Cratefall R3 and outside"},
             {"title": "The Stack map, a plan for every level",
              "criteria": ["U7", "W10", "W8"],
              "source": "Sky Reach and Brasscap R2"}],
 "projected": {"G": 6.67, "W": 7.17, "M": 6.75, "A": 6.25, "U": 6.5,
               "P": 6.17}}
```
