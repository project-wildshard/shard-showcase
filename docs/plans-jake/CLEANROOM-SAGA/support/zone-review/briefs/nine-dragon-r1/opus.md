# Nine Dragon Stack: round-1 brief (opus draft)

> Written by: Claude (Opus 5.5, brief writer `opus`)

- **Room:** Nine Dragon Stack (九龍疊城), slug `nine-dragon`
- **Repo:** `~/projects/game-demos/nine-dragon-clean-room`
- **Review:** the merged round-1 review at SHA
  `344f9b5a3eadb1b6d6299730e476e523cfd19308` (since then the room has
  changed only in docs and media)
- **Scores:** overall **6.14**; G 6.50, W 6.92, M 6.25, A 6.00,
  U 5.70 (U4 `?`), P 5.50 (P6 `?`)
- **Weakest categories:** P (5.50), U (5.70), A (6.00), M (6.25).
  Every category is under 7; W is closest.
- **Author:** opus
- **Date:** 2026-12-03 (R1 redo against the catalogue rebuilt by
  ZR14)

The room's art, breadth and signature run are already there: the
dive down the Throat, nine levels that read at a glance, 22 main
quests and a three-phase dragon. What holds it back is how it plays
between the set pieces: a guide line that walks you off ledges, a
camera inside walls, ranged packs that pile on, a HUD that never goes
quiet, a map that is only a list, and a city with nobody else in it.
The fix-first list and the five borrows aim there.

## 1. Fix first

No criterion scored 0 to 2. These are the broken mechanics found in
play or confirmed in the code, in the order a player meets them.

1. **The guide line walks you off ledges and into walls.** The world
   waypoint points in a straight line at the objective, ignoring drops,
   water and buildings. A player meets it on the first errand: it
   points across buildings at Rat Alley and at the pawnshop's solid
   front, then walks you off the Coin Well's edge, off the Throat's rim
   from the Lantern Market down to the Sump, and into the Sump's black
   water. Make the waypoint follow walkable ground: streets, stairs,
   bridges, lifts and docks, naming the stair or lift when the target
   is on another level. **Check:** a bot that only follows the waypoint
   from the Taiping Ward spawn to each of the first eight main-quest
   objectives, the pawnshop and every vendor on the square arrives at
   each with zero falls of more than 3 m, zero entries into the black
   water and never more than 3 s pressed against a wall.

2. **A death on the Crown heals the dragon to full but keeps its
   phase.** While the Courier lies dead the dragon keeps healing,
   because it re-engages a dead player every frame; it ends at full
   health still in phase two. The revived Courier then lands about
   19 m below the Crown checkpoint. Make a death reset the fight one
   way, every time: the dragon back to full health and phase one, its
   adds cleared, and the Courier on solid floor at the checkpoint.
   **Check:** die three times in phase two at about 40 % of the
   dragon's health; each retry starts with the dragon at 100 % in
   phase one, and the Courier stands within 2 m of the checkpoint on
   the floor, with no drop.

3. **A required wall tap in Rat Alley is buried in a wall.** The
   "Cut the Taps" step asks you to rip out wire taps, and one sits
   inside a solid facade with no grapple point in view from the alley
   floor. Players fumble for a minute or more. Put every tap on a face
   a player can reach, and hang two or three grapple points on the
   alley's fire escapes. **Check:** from the alley floor at least two
   grapple markers light up; a fresh player reaches and rips each tap
   in under 30 s; a bot standing at each tap's interact spot never
   finds a wall between itself and the tap.

4. **The Fort Breach door loses its button to a Dragon Line dock.**
   At the drowned fort's breach the interact button calls the Dragon
   Line instead of opening the quest door, and flies the Courier about
   270 m away. Give the door and the dock their own spots, at least
   4 m apart, and when both are in reach the active quest's door wins.
   **Check:** with the fort quest active, pressing interact at the
   breach ten times opens the door ten times; the dock's prompt shows
   only when you stand at the dock.

5. **Mr. Ho the pawnbroker is behind his own shopfront.** His
   nameplate shows through solid frontage from both approaches, and
   his interact spot is behind it. Open his counter onto the street.
   **Check:** from either end of his street, a player walks up to Mr.
   Ho, sees his face and gets the prompt within 2 m, with nothing
   solid between them.

6. **Kills and experience pay while you only climb or fall.** Enemies
   that drop off a level die as falls and pay their experience to the
   Courier, so a player climbing stairs or diving a well levels up
   without a fight. Pay a kill only when the Courier caused it: a hit,
   a guandao throw over the rail or a grapple yank in the last few
   seconds. **Check:** five minutes of climbing stairs and diving wells
   with no attack pressed gives 0 kills and 0 experience; a guandao
   throw over a rail still pays the kill.

7. **Right-click aim on desktop is a hold, not a toggle.** With the
   crossbow drawn, holding the right button aims and releasing it
   drops the aim. Make the right button a toggle: one click aims, the
   next drops it, and holstering or a melee swap drops it too.
   **Check:** click and release the right button: still aimed after
   5 s; click again: back to third person.

8. **Smaller broken things met on the way.** Fix each and check it in
   one line:
   - The shop sits behind a vendor's dialogue branch that a quest can
     replace, so a vendor with a quest to give can hide the shop.
     **Check:** every vendor shows a Shop choice in every state of
     every quest.
   - A conversation can pop up mid-walk and lock movement until it is
     dismissed. **Check:** talk starts only on the interact button or
     a deliberate stop beside the speaker.
   - "Call the Dragon Line" shows at docks before the line is awake.
     **Check:** before the line is unlocked, no dock shows the button.
   - "The black water bites" stacked three times on screen. **Check:**
     a repeated message shows once, with a count.

## 2. Five borrows, ranked

### Borrow 1: Fair fights, every attacker on one budget

**Lifts:** M7 5 → 7, A5 6 → 7 (W5 and M12 hold their 7s more surely)

**Build:** The Stack already holds ordinary melee to two swinging at
once. Put every attacker on that one budget: melee, Neon Visor
gunners, casters, storm monks and elites all share it, so at most two
enemies are attacking the Courier at any moment outside the dragon's
arena (inside it, the dragon plus at most one add). The rest circle,
reload, shout and wait their turn. Make a pull wake a pack, not a
street: arriving on the Crown or at the Red Pole Den wakes the
nearest pack only.

Then make every hit readable before it lands:

- Each attack that can take more than a tenth of the Courier's health
  shows a wind-up of at least 0.6 s; an elite's or a named boss's big
  hit at least 1 s. Use the city's own marks: an ink-red circle
  painted on the paving under a slam, a gunner's visor throwing a thin
  neon sight line before the shot, a caster's talisman glyph burning
  on the ground where the lightning will fall, the Rat King lifting
  his club with a glow on it.
- When an enemy out of view starts an attack, a red ink brush-stroke
  arc lights on that edge of the screen, at least 0.5 s before the
  hit.
- Elites ask a question: each named elite has one tell a player
  learns (a charge you dodge sideways, a guard you break with the
  heavy, a pack call you answer by downing the caller first).

**How to check:** a bot standing still for 30 s in the Red Pole Den,
the Storm Temple and the Crown landing logs never more than two
enemies starting attacks in any 2 s window. In a 5-minute bot fight
log, 100 % of hits larger than a tenth of the Courier's health follow
a wind-up mark of 0.6 s or more, and 100 % of hits from off screen
follow an edge arc. Standing still on the Crown landing no longer
takes the Courier from full health to zero in 3 s.

**Source:** Cratefall R3 (M7 7, A5 7). Its game lets at most two
outdoor robots attack at once (bosses aside), and its merge measured
never more than one attacker at level 1. Orange and red ground rings
telegraph attacks, a red edge arc warns of off-screen hits, and the
boss gives a 1.4 to 2.2 s tell before every killing blow
(`cleanroom-cratefall-r3/REVIEW.md`, M7 and W5;
`showcase-zone-clean-room/docs/media/features/long-shift-wave-p.jpg`,
red markers at the screen's edges pointing to robots out of view).

### Borrow 2: A camera that never sits in a wall

**Lifts:** G4 5 → 6, P4 4 → 6 (with fixes 3 and 5), P2 5 → 6

**Build:** A city of narrow lanes, awnings and poles needs a camera
that gives way. Build a spring arm: when anything solid comes between
the camera and the Courier, the camera pulls in toward the Courier
before it can enter the wall, and eases back out over about 0.3 s once
the way is clear. Thin things (lamp posts, poles, wires, awning edges,
station lamps) fade to a clean outline instead of pushing the camera
in. In a lane too narrow for the chase distance, the camera rises to a
high over-the-shoulder angle that looks down the lane rather than
backing into a facade.

In a fight, the camera frames the Courier and the current target
together, turning to keep both in view; an elite or a boss is never
lost behind a shopfront. Enemies between the camera and the Courier
fade evenly, with no white ghosts or speckles at the foot of the
frame. In dialogue, the camera tries a few angles and picks one with a
clear view of the speaker's face, never one behind a pole or under a
roof.

**How to check:** a bot walks Rat Alley, the Rain Well stair, the
Heart Pavilion, the monorail station and three of the narrowest
backstreets, and fights Rat King Lo: 0 frames with the camera inside
geometry; during the Rat King fight the Courier and the Rat King are
both on screen in at least 95 % of frames. Every conversation's first
frame shows the speaker's face with nothing in front of it. A 360°
turn on the spot in each lane never shows the inside of a wall.

**Source:** the outside bar (no zone scores 7 on composition or
physics). The PS5-feel plan's first motion gap is a camera spring arm
that never ends up inside rock; Breath of the Wild's camera pulls in
rather than clipping; and the composition bar asks that the play
camera never sits inside a wall, porch or tent and that a fight keeps
the foe and the hero in frame (`CATALOGUE.md`, G4 and P4). Closest
today, Cratefall R3 (G4 6, P4 6), still lets the camera dig into
slopes and lose the attacker behind the frame
(`cleanroom-cratefall-r3/REVIEW.md`, G4 and P4).

### Borrow 3: Other runners in the Stack, on the ward radio

**Lifts:** M1 5 → 7, U10 4 → 6, M4 6 → 7 (with fix 8), A7 5 → 6

**Build:** The Stack is the biggest city ever built, yet the Courier
is the only one in it with a job. Add three things.

- **Other runners.** Ten to twelve named runners (couriers, hook
  hands, swords for hire, a debt collector or two) live in the Stack,
  each with a two-language name, a level, a one-line title under it
  ("Still Owes the Teahouse") and a look of their own (a hat, a
  coloured scarf, a weapon on the back). They walk the levels on
  routes that suit their level band, fight packs in their own band,
  hook and glide where the Courier would, and turn up at happenings by
  name when one starts near them. They never join the Courier's fight
  or take its kills or loot. On any level the player is on, at least
  one runner passes within view every two minutes.
- **The ward radio.** The givers already call the Courier on the
  radio; make it a chat. A radio icon sits in one corner with a count
  badge for unread lines. It opens to channels (All, This Level,
  Trade, Runners, System) where the runners talk about what is
  happening: a raid starting two levels down, a rare sighted in the
  Ghost Alleys, the typhoon signal going up, someone selling a
  crossbow. The Courier cannot type; it answers with quick replies
  ("收到 Copy", "On my way", "Thanks", "Careful down there") and a few
  emotes (a fist-to-palm salute, a bow, a wave), and runners nearby
  answer back. Radio lines are paced: at most one every 30 s at rest,
  more during a happening. System lines (loot, quests) go to the
  System channel, not onto the screen.
- **Hub routines.** Six named people on Nine Dragon Square leave their
  marks: Sergeant Lam walks the arch and back, Granny Mei pours tea
  between two tables, Clerk Wong pins a new notice on the wall, Keeper
  Tam sweeps the shrine steps. Each keeps a route of two or three stops
  and goes back to their interaction point when the Courier comes near.
  Each has a talk loop of at least three gestures that cycles with the
  lines, and steps back or flinches when a fight breaks out within
  10 m.

**How to check:** in a 15-minute session from a fresh save, the
player sees at least six different named runners and at least one at
a happening; the radio badge rises at least ten times, with no two
lines in a row the same; a quick reply gets an answer from a runner
within 10 s. On the square, six named NPCs move between stops within
any 60 s window, and every conversation shows at least three
different gestures.

**Source:** Cratefall R3 (M1 7, U10 7, M4 7). Simulated adventurers
chat about what is happening, turn up at the supply drop by name and
answer quick replies; chat is an icon with a count badge on the phone,
opening to channels with quick replies and emotes; adventurers fight,
travel and chat in the open world but never touch the player's fights
or loot (`cleanroom-cratefall-r3/REVIEW.md`, M1 and U10;
`showcase-zone-clean-room/docs/media/features/README.md`, "Simulated
adventurers" and "Zone chat": tabs all, zone, trade, group, system).
The hub routines borrow from Brasscap R2 (A7 6, the best there is):
townsfolk move about town on routines and named NPCs get hand gestures
once the talk camera pulls in (`cleanroom-brasscap-r2/REVIEW.md`,
A7), and from the outside bar for NPC animation (`CATALOGUE.md`, A7).

### Borrow 4: A HUD that goes quiet at rest

**Lifts:** U3 4 → 6, U5 6 → 7, U11 5 → 6

**Build:** The art is the best thing on the screen; let it have the
screen. Context decides what shows:

- **At rest:** the minimap, a one-line tracker under it (the step and
  its distance, no more than two lines in portrait), the waypoint and
  the thumb cluster. Health, experience and level are hidden; they
  slide in when the Courier takes or deals damage, levels up or eats,
  and fade 4 s after the fight ends.
- **One toast slot:** one line at a time, 2.5 s each; repeats merge
  with a count; loot goes to a single line that sums a fight's drops
  ("+3 items, +120 文") rather than six lines.
- **One chip under the minimap:** a happening's name and countdown
  takes it over, then gives it back; the happening and its quest share
  one counter.
- **The middle stays clear:** between 30 and 70 % of the width and
  22 and 75 % of the height, only prompts, damage numbers, the
  crossbow's sight and the waypoint.
- **The action budget:** at most seven thumb buttons in any context,
  one large attack button; the potion and weapon swap move to a quick
  wheel, so drawing the crossbow swaps buttons rather than adding
  three.
- **Hints once:** each first-time hint shows once, the first time it
  matters, and points at a real thing: the hook lesson rings the
  first grapple point in view; the umbrella hint shows the first time
  the Courier falls for more than 2 s; then they never show again.
- **Desktop:** the full MMO set on top of this: a target frame with
  the foe's name, level, health and cast bar; cooldown sweeps on the
  hotbar; a row for charm and remedy effects; the ward radio as a
  small window that collapses to its icon; rarely used actions in a
  menu, not on the bar.

**How to check:** a portrait capture on the square after 10 s at rest
shows no more than five HUD groups and no health bar, and in the
middle box only the waypoint. During the Blackout no more than one
toast line and one event chip show at any moment. With the crossbow
drawn on the phone, the cluster counts seven buttons or fewer. Each
first-time hint appears exactly once in a fresh 15-minute run. On
desktop, attacking a foe shows its target frame at once.

**Source:** Cratefall R3 (U3 6, the best there is; U5 8; U11 7).
Exploring, its portrait HUD is small: tracker top left, minimap top
right, a waypoint and the thumb cluster; HP is hidden until a fight
brings the target; context swaps the action; chat collapses to a
badge. Its desktop HUD has a hotbar with keybinds, a chat window with
tabs, a minimap with a clock and a micro-menu, and each tip appears
once, near the action that needs it
(`cleanroom-cratefall-r3/REVIEW.md`, U3, U5 and U11;
`showcase-zone-clean-room/docs/media/hud/README.md`, the quick wheel
that holds the actions not needed every second). The outside bar sets
the rest: nothing permanent and busy, one chip under the minimap, one
toast slot for 2.5 s, HP only in combat (`CATALOGUE.md`, U3).

### Borrow 5: The Stack map, a plan for every level

**Lifts:** U7 5 → 7, W10 5 → 6 (after fix 1), W8 5 → 6

**Build:** Keep the stack of nine levels as the map's first page: it
reads well as the city's spine. Tap a level and it opens to a top-down
plan in the zone's own ink style:

- streets and building blocks, the wells drawn as drops with their
  rails, the black water marked as danger;
- pins for every stair, helix, lift, cable car stop, monorail station
  and Dragon Line dock, labelled with where they lead ("↑ Taiping Ward
  via Coin Well stair");
- givers' "!" and "?", vendors, the smith, the bounty wall, dungeon
  doors and the tracked step;
- a "?" for each named place not yet found, and a light ink wash of
  fog over streets not yet walked;
- a dotted route to the tracked step along walkable streets, through
  the stair or lift when it is on another level;
- a small count per level of what is left to find there (dragon seal,
  caches, scrolls, chests: "Caches 1 / 4"), so a player knows a level
  still holds something;
- a legend, zoom and recentre; the level below can show as a faint
  outline under the current one, to see where a well drops to.

**How to check:** all nine levels have a plan with a legend. From the
map alone, a player plans the route from the spawn to Rat Alley, and
the dotted line never crosses a building or a well. Walking the
dotted route by hand to five objectives on three different levels
arrives at each with no fall. Every named place in the zone shows as a
"?" before it is found and by name after.

**Source:** Sky Reach (U7 7): a parchment map with fog, "!" and "?"
pins, a legend by altitude and filters for its stacked layers, so you
can plan a route through the cube (`cleanroom-sky-reach/REVIEW.md`,
U7; `sky-reach-clean-room/docs/media/hud/README.md`, "The map": layer
filters All, Underglow, Road, Heights). Brasscap R2 (U7 7, W8 7): a
dotted route to the tracked step, unexplored "?" marks, a full legend,
and a records page that tracks finds
(`cleanroom-brasscap-r2/REVIEW.md`, U7 and W8;
`brasscap-clean-room/docs/media/hud/README.md`, "The map").

## 3. Projected scores

After the fix-first list and the five borrows. Rows not listed keep
their review score.

| Id  | Now | After | Why                                       |
|-----|----:|------:|-------------------------------------------|
| G4  |   5 |     6 | B2: camera out of walls, fights framed    |
| W8  |   5 |     6 | B5: "?" places, finds left per level      |
| W10 |   4 |     6 | Fix 1 (routed waypoint), B5 (map route)   |
| M1  |   5 |     7 | B3: runners, radio, hub routines          |
| M4  |   6 |     7 | Fix 8 (shop always open), B3 (chat)       |
| M7  |   5 |     7 | B1: one budget, wind-ups, edge arcs       |
| M9  |   6 |     7 | Fix 7: right-click toggle                 |
| A5  |   6 |     7 | B1: readable wind-ups, elite tells        |
| A7  |   5 |     6 | B3: hub routines, talk gestures           |
| U3  |   4 |     6 | B4: quiet at rest, one toast, budget      |
| U5  |   6 |     7 | B4: target frame, cooldowns, radio window |
| U7  |   5 |     7 | B5: a plan per level, pins, fog, route    |
| U10 |   4 |     6 | B3: radio icon, badge, quick replies      |
| U11 |   5 |     6 | B4, fix 8: hints once, no dead button     |
| P2  |   5 |     6 | B2: no ghosting, nothing behind poles     |
| P4  |   4 |     6 | Fixes 3 and 5, B2 (camera collision)      |
| P5  |   6 |     7 | Fixes 2 and 4: Crown retry, breach door   |

| Category | Now  | After | ? count |
|----------|-----:|------:|--------:|
| G        | 6.50 |  6.67 |       0 |
| W        | 6.92 |  7.17 |       0 |
| M        | 6.25 |  6.75 |       0 |
| A        | 6.00 |  6.25 |       0 |
| U        | 5.70 |  6.50 |       1 |
| P        | 5.50 |  6.17 |       1 |
| Overall  | 6.14 |  6.58 |       2 |

Honest limits: U4 and P6 stay `?` until a real phone. P stays under 7
because nothing here touches the box-built backs and undersides seen
close (P3 5) or the bare slabs (P1 6). A stays near 6 because the
hero, enemy and NPC models are still blocky shared rigs. M5 and M6
stay at 6: the cash glut is not fixed this round. W9 stays at 6
although fix 1 removes two accidental falls from the opening, because
the quiet backstreets are untouched.

## 4. Not this round

- **Loading screen (U2 5):** a title on black; a screen worth watching
  (a toy, lore, tips, a landmark) is a cheap +2 but lifts one row.
- **Economy sink (M5 6, M6 6):** upgrades cost about 35k 文 while runs
  end on 75k to 137k; it needs a long sink and smaller elite payouts.
- **Con colours, grey givers, levelling pace (M2 7):** already 7;
  level 6 before the fourth main quest is fast.
- **Finds hinted in the world (W8):** glints, a riddle per level, a
  chime near a cache; the map borrow only counts them.
- **Cast shadows (G3 6):** there are none; a contact shadow under the
  Courier and enemies would seat them on the paving.
- **Model detail (A1, A4, A6):** blocky shared rigs and recoloured
  variants; a large art job for its own round.
- **Building backs and undersides (P3 5, P1 6):** a 360° orbit pass on
  every level.
- **Happenings with a fail branch and a beacon from afar (W11 7):**
  already 7.
- **Music by place (M10 7):** moods only, and nobody has listened.
- **Stair pace (M8 7):** 14 to 22 s per flight; a stair sprint or
  more lifts.
- **The phone (U4, P6):** a heap of up to 1.2 GB is a Safari risk;
  measure on the iPhone first.

```json
{"room": "Nine Dragon", "slug": "nine-dragon", "author": "opus",
 "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
 "fix_first": ["Waypoint follows walkable ground",
               "Crown death resets the dragon, respawn on the floor",
               "Rat Alley wall tap reachable, anchors in the alley",
               "Fort Breach door wins over the Dragon Line dock",
               "Mr. Ho reachable from the street",
               "No kills or XP from falls the Courier did not cause",
               "Desktop right-click aim is a toggle",
               "Shop always reachable, no mid-walk talk, no dead dock button"],
 "borrows": [{"title": "Fair fights, every attacker on one budget",
              "criteria": ["M7", "A5"], "source": "Cratefall R3"},
             {"title": "A camera that never sits in a wall",
              "criteria": ["G4", "P4", "P2"], "source": "outside"},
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
