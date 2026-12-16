# Round-1 brief: Nine Dragon Stack

> Written by: Claude (Opus 5.5, brief writer `opus`)

- **Room:** Nine Dragon Stack (九龍疊城), slug `nine-dragon`
- **Repo:** `~/projects/game-demos/nine-dragon-clean-room`
- **Review:** `cleanroom-nine-dragon/REVIEW.md`, merged, at
  `344f9b5a3eadb1b6d6299730e476e523cfd19308`
- **Author:** opus
- **Date:** 2026-12-15
- **Round:** 1. This is what the room's first build run (V2) works
  from.

| Category                     | Score |
|------------------------------|------:|
| G Graphics                   |  6.50 |
| W Good zone, content, world  |  6.92 |
| M Good and fun MMO           |  6.25 |
| A Well animated, detailed    |  6.00 |
| U UI and HUD                 |  5.70 |
| P Polished, no slop          |  5.50 |
| **Overall**                  |  6.14 |

**Weakest categories:** P (5.50), U (5.70), A (6.00), then M (6.25).
The rows under 5 are W10 4, U3 4, U10 4 and P4 4.

**Since the review.** The room has had no build run since this SHA,
only saves and unstuck work, media and docs. Read against the review's
gaps:

- *Fixed:* the Crown respawn that dropped the Courier 19 m below its
  checkpoint. The final fight's checkpoint now sits inside the pagoda
  hub's rim ("Saves: a loaded game always starts on open ground",
  `b0f0ff5`). No fix is spent on it; the check below stays.
- *Fixed, not in the review:* the Dragon Line's level-1 landing put the
  Courier inside a box; it now lands on open ground (`dbbad7c`).
- *Added:* an Unstuck button in Settings and a no-progress watch that
  frees a trapped Courier (`b0f0ff5`, `dbbad7c`, `ac07246`). These make
  a trap recoverable; they do not fix any trap the review names.
- *Not fixed:* the dragon's heal on a player death is unchanged (it
  still heals 15 % each frame the dead Courier stays engaged), and
  nothing touched the waypoint, the Rat Alley tap, the Fort Breach
  interact, Mr. Ho, the falling-kill XP or the desktop aim hold.

## 1. Fix first

Everything here is broken today. Fix it before any borrow; each comes
with the check that shows it is done.

1. **The waypoint walks the Courier off ledges and into the black
   water.** It points in a straight line at the target, so following it
   walks you off the Coin Well, off the Throat's rim from the Lantern
   Market down to the Sump, into the Sump's black water, and into solid
   shopfronts on the way to Rat Alley and the pawnshop. The first
   waypoint also points at the middle of the square, not at Sergeant
   Lam 30 m behind the Courier. Make the waypoint and the tracker's
   distance follow walkable ground: streets, stairs, bridges, lifts and
   rides. Point the first one at Lam. *Check:* a bot that only steers
   along the waypoint, from a new save, reaches each of the first eight
   main-quest targets with no fall of more than 3 m it did not choose,
   no step into water, and no stall of more than 3 s against a wall.
2. **Dying on the Crown heals the dragon to full while it stays in
   phase two.** While the dead Courier is still engaged, the dragon
   heals 15 % every frame, so it climbs back to full health and keeps
   its phase. On a player death, set the dragon's health and phase
   together: either a small fixed heal that keeps its phase, or full
   health back in phase one, never full health in a later phase.
   *Check:* die to the dragon in phase two at or below half health;
   when you return, the bar and the phase agree with the rule, and it
   holds over three deaths in a row. The respawn still lands on the hub
   floor (a fall of 0 m).
3. **A required wall tap in Rat Alley sits inside a solid wall.** The
   second wire tap of "Cut the Taps" is buried in a facade's collider,
   and no grapple anchor is in view from inside the alley. Move the tap
   onto a face the Courier can stand at, and hang one or two grapple
   anchors on the alley's fire escapes. *Check:* a new player, by hand,
   reaches and rips all three taps within 60 s of entering the alley;
   from inside the alley at least two anchors light the grapple
   reticle.
4. **At the Fort Breach the interact key takes the wrong target.** The
   quest door shares its interact spot with a Dragon Line dock, so
   pressing interact at the door flies the Courier about 270 m away.
   Give the door and the dock separate spots, let the quest step win
   where they overlap, and name the target in the prompt. *Check:*
   standing at the breach door, interact opens the door ten times out
   of ten, and the prompt names the door.
5. **Mr. Ho the pawnbroker is walled in.** His nameplate shows through
   solid frontage on both approaches to the pawnshop, and he can't be
   reached. Put him at an open counter facing the street. *Check:*
   walk up to him from either approach and talk, by hand.
6. **Kills and XP land while the Courier is only falling or
   climbing.** Enemies left on a level below the Courier die as falls,
   and every death pays XP. Only kills the Courier causes pay XP and
   count toward quests and bounties; enemies left behind on another
   level stay alive or vanish quietly. *Check:* climb a full stair
   flight and freefall the Throat from The Leap; the kill count and XP
   don't change.
7. **Right-click aim on desktop is a hold.** Make it a toggle by
   default: one right click enters first-person aim, the next leaves
   it. *Check:* two right clicks go into first person and back out
   with the camera blend measured 0 to 1 to 0; holding is not needed.
8. **"Call the Dragon Line" shows before the Dragon Line works.** A
   prompt for a system that is still asleep is a dead button. Show it
   only once the line can be called. *Check:* on a new save, the prompt
   never appears before the line wakes, and every time it appears,
   pressing it calls the line.

## 2. Five borrows, ranked

### 1. Routes, not bearings: a walked route and a drawn plan of every street

Lifts: U7 5 → 7, U6 7 → 8, W10 5 → 6 (after fix 1), W9 6 → 7.
Supports W1, U9 and M6 by taking the friction out of the road between
payoffs.

**Build.** The Stack is nine cities stacked; a player needs to see the
city they stand in as a plan, and the way to the next one.

- *The map shows a plan of each level.* Tapping a level in the
  existing stack view opens a top-down ink plan of that whole level:
  streets and alleys, the wells as hatched voids, the black water,
  stairs, lifts, cable cars and Dragon Line docks as their own glyphs,
  and every named place written on it in two languages. The stack view
  stays as the way between levels.
- *Fog lifts as you walk.* Streets you haven't walked sit under a pale
  wash; walking a street inks it in. Named places you haven't found
  show as a faint "?" only once someone has told you about them.
- *A legend of eight symbols or fewer:* quest, giver, vendor, way
  between levels (stair, lift, cable car, dock), well or drop, water,
  dragon seal found, you.
- *Pins and search.* Tap anywhere on the plan to drop one pin, which
  the waypoint then follows. A "Find a place" search lists every place
  you have discovered and tracks it on a tap.
- *The tracked step is routed.* The map draws the walked route to the
  tracked target as a dotted ink line, and the tracker reads like
  "212 m by route · up the Coin Well stair". When the target is on
  another level, the line names the way between levels to take next.
- *The minimap shows danger and height.* Well edges and the black water
  are drawn as red-ink hatching. A marker on another level shows a
  small up or down arrow instead of sitting on the rim. The next 60 m
  of the route is drawn as the same dotted line.
- *Edges that hold.* Wherever a street, bridge or stair runs beside a
  well or the water, it has a rail, a lip or a balustrade. The places
  meant for jumping off (The Leap and any other dive point) keep a gap,
  marked by a lantern or banner so you can tell a jump-off from an
  edge.

*Check:* the map opens to the current level's plan in one tap from the
HUD; the route distance on the map agrees with the tracker within 5 %;
every discovered place can be found by search and tracked; on a
15-minute run from a new save, every waypoint-led walk follows the
dotted route with no unplanned fall (the fix 1 bot check, now on the
map too); a walk of every street beside a well finds a rail or a marked
jump-off along its whole length.

**Source.** Signal Dunes R2, U7 8 (at the catalogue's best): "A
parchment Chart with contours, fog, a legend, region level bands, zoom,
search, pins, a service list, every discovery listed and the tracked
goal routed ('318 m by route · Join the marked Bone Road'); Brask was
found by search and its route used round a walled approach." Its media
`hud/map-p.jpg` shows the shape: the plan on top, then a search box,
the tracked step with "159 m by route", a one-line turn ("Round the
obstruction") and the list of places. Copy the routed distance with a
named turn, the fog, the search and the one-pin habit. The rails come
from the catalogue's outside bar for W10: "a railed or blocked lethal
edge wherever a path runs beside it".

### 2. Fair fights: two attackers at a time, every heavy blow named first

Lifts: M7 5 → 7, A5 6 → 7, W5 7 → 8 (with fix 2). Supports M12.

**Build.** The melee crowd already waits its turn; make every attacker
wait, and make every blow that hurts announce itself.

- *One attack budget for everyone.* At most two enemies attack the
  Courier at once in the open streets, and one at a time in the first
  band (levels 1 to 3). Gunners, crossbowmen, talisman casters, storm
  monks and elites all count toward it, not only melee. The ones
  waiting circle, reload, take cover or hold a stair, and are visibly
  not attacking. On the Crown the dragon plus one add is the budget;
  the other adds hang back until one falls.
- *Every heavy blow has a tell.* Any attack that takes 10 % or more of
  the Courier's health has a wind-up of at least 0.5 s with three
  signs: a pose (the club raised, the gun shouldered, the monk's
  talisman lifted), a cinnabar ink mark on the ground for where it
  lands, and a short caption with its name and side: "Visor gunner
  takes aim · behind", "Rat King Lo winds up · left".
- *Warnings from off screen.* An attack from off screen draws a
  red-ink arc on that edge of the screen at least 0.4 s before it
  lands.
- *Elites ask for an answer.* Each named elite has one move a player
  must answer in a specific way, for example a whistle that calls
  rats unless the hook yanks him off his crate. Elites never stand in
  a pack as just a bigger body.
- *A death says why.* The death card names the attacker and the move
  that killed you, in one line.

*Check:* the room's bot logs how many enemies are attacking at each
moment of every fight in all six bands and on the Crown: never more
than two (one in the first band), with the dragon plus one add the most
on the Crown; every hit that takes 10 % or more of health has a tell of
0.5 s or more before it in the log; every hit from off screen draws the
edge arc first; on the Rain Well stair, health can't fall from 66 to 12
with no attacker shown.

**Source.** Cratefall R3, M7 7, the only room at 7 (it clearly beats
both Signal Dunes R2 at 6 and Nalati R2 at 5): "the game lets one
band-1 camp robot and at most two outdoor robots attack at once (bosses
aside) ... Orange and red ground rings telegraph attacks, a red edge
arc warns of off-screen hits ... elites and the Titan each ask for a
specific answer". The named, sided tells come from Signal Dunes R2, A5
7 (at the catalogue's best) and its M7 note: "named moves ('TURNING
CHARGE', 'HEEL STAMP'), directional captions ('A jackal gathers to leap
· left', '· behind') ... a death names its killer and how to avoid it";
its media `hud/target-frame-p.jpg` shows a caption over the hero and
the next move in the target frame. Copy the cap and the captions; drop
Signal Dunes' fault, three attackers at minute 3.

### 3. The Courier's radio: one badge, one toast, a HUD that rests

Lifts: U10 4 → 7, U3 4 → 6, U11 5 → 7, U5 6 → 7, M4 6 → 7, M1 5 → 6
(to 7 with borrow 4).

**Build.** Givers already call the Courier on the radio. Make the
radio the one place where talk, loot lines and news live, and let the
screen rest.

- *The radio is an icon with a badge.* A small radio icon by the
  minimap shows a count of unread messages. Opened, it is a channel in
  the game's ink and gold: givers' calls, ward bulletins when a
  happening starts, other couriers' chatter (borrow 4), and a Loot and
  a Combat tab. Four to six one-tap replies sit under the channel
  ("Any work?", "Trouble nearby?", "On my way", "Thanks"), and each
  gets an answer that does something: a pin on the map, a bounty
  named, a happening's place.
- *Loot goes to the radio.* The loot feed of up to six lines leaves the
  screen. Only rare and better drops toast; everything else goes to
  the Loot tab.
- *The HUD rests.* Out of a fight, health, XP and the level badge fade
  out 3 s after the last change; health comes back the moment a fight
  starts or health falls. The quest tracker shrinks to one chip (the
  step and its count) and opens for 4 s when the step changes. There is
  one toast slot, held for 2.5 s; a repeated toast merges ("The black
  water bites ×3") instead of stacking, and banners wait for the toast
  slot rather than drawing over it.
- *Hints come once.* The first time a move matters (the hook, the
  umbrella, the freefall, the dodge, the crossbow draw, the Dragon
  Line), one toast says it in player words and the world marks where to
  use it: the hook lesson rings the nearest anchor. Each hint shows once
  and then lives in a Lessons page of the quest log. The paragraph of
  touch instructions leaves the settings page for Lessons.
- *Desktop gets a full HUD.* The radio docks as a small log window
  bottom left with its tabs, and a target frame at the top centre shows
  the locked enemy's name, level and next move.
- *The phone keeps its budget.* With the crossbow drawn the right thumb
  has at most seven buttons; aim, reload and fire replace buttons
  rather than add to them.

*Check:* standing on the square for 5 s, only the minimap, the chip,
the radio icon, the menu and the thumb controls show, and nothing is
drawn between 30 and 70 % of the width and 22 and 75 % of the height
but prompts; in a fight, no more than one toast is up at a time; on a
fresh 15-minute run, each hint shows exactly once (a log count of 1);
the radio badge lights within the first minute and a reply drops a pin;
the crossbow drawn on a phone shows seven thumb buttons or fewer; buy
and sell still take one tap.

**Source.** Signal Dunes R2, U10 7 (at the catalogue's best): "Chat is
an unread badge on the menu, opening a Road Channel with reports,
companions, a combat log and six one-tap replies (one gave a useful
gate pin)"; and its U3 note: "At rest the phone HUD is minimal: menu,
compass with place name, one quest chip, one toast slot and thumb
buttons". Its media `hud/exploring-p.jpg` shows the calm HUD: "out of a
fight the health bar and hotbar step aside". Its U11 7: "Hints come
once in the toast slot and teach move, attack and recovery in context".
Its U5 8 gives the desktop shape: "a log and a target frame with con
level". The rule that health fades in quiet legs is Mossgate R3, U3 7,
the catalogue's best: "HP and the large tracker fade in quiet legs and
HP comes up in combat". Copy the badge, the replies that pin and the
calm rest state; avoid Signal Dunes' own faults, the badge not saying
it is chat and captions crowding the middle in fights.

### 4. A city at work: named people on their rounds, other couriers on the streets

Lifts: A7 5 → 7, M1 6 → 7 (with borrow 3), A6 5 → 6.

**Build.** The Stack should feel like the biggest city ever built,
full of people with somewhere to be. Today named people stand fixed at
their posts.

- *Rounds.* Each of the square's seven named people, and at least two
  named givers on every other level, walk a round of two or three posts
  on a 3 to 5 minute loop: Granny Mei from the teahouse counter to a
  bun stall to the banyan, Sergeant Lam from the arch on a short
  patrol, Keeper Tam from the shrine to the incense seller. When the
  Courier has a step with one of them they hold at their main post, and
  the map always shows where they are.
- *Talk with the hands.* Every dialogue line plays a gesture from a set
  of at least six (nod, point, bow, fold arms, wave off, wipe the
  counter), and the speaker turns their head to the Courier. A hand-in
  plays a reaction (relief, a bow, a grin).
- *They react.* Within 15 m of a fight, bystanders crouch, run to a
  doorway or shout; a priest at his altar backs away from a brawl.
  Stall keepers pull their shutters in a Blackout.
- *Other couriers.* Eight to twelve named couriers, each with a level
  and a weapon ("Ah-Fei, 7 · rope dart"), work the city: fighting a
  pack, riding the monorail, gliding down a well, queuing at Mei's
  counter. The radio lists "Couriers nearby" with what each is doing,
  and they speak on it: congratulations on a level-up, a warning when a
  happening starts, a tip about a cache. Each level has one chalk note
  left by a courier at a vista or a find ("Ah-Fei was here: try the
  north rail").
- *Faces you can tell apart.* Each named giver carries one silhouette
  piece of their own (a hat, a cane, an apron, a satchel, a staff) that
  reads at 20 m.

*Check:* standing on the square for 5 minutes, at least four named
people change post; every line of dialogue has a gesture; a fight
started near a named NPC makes them react; a 2-minute walk on any level
passes at least one other courier doing something; the radio's nearby
list shows at least three couriers with a level and an activity; each
level has its chalk note, and reading it points at something real.

**Source.** Signal Dunes R2, A7 7 (at the catalogue's best): "Tamsin
and the specialists gesture through dialogue; walkers move between jobs
(refilling, watching the road); road travellers have routes, can
respond or join, and change state when they follow the courier"; its M1
7: "Named adventurers and vendors walk jobs between the well, gates and
camps". Its media `features/market-life-d.jpg` shows the hub at work.
The "couriers nearby" list comes from Driftwood R2 (clean room), M1 8,
which clearly beats both at 7 and 6: "A 'Crew nearby' list of named
sailors with levels and classes ('Kala Reef', 'Sunny Pell, 8 Gunner')
doing things ... Zone chat says grats on your level, warns of storms".
Copy the rounds, the talk gestures and the nearby list; Signal Dunes'
own fault to avoid is bystanders who all repeat the same turns.

### 5. A camera that never enters a wall, and streets that hold up all the way round

Lifts: G4 5 → 6, P2 5 → 6, P3 5 → 6, P4 5 → 6 (after fixes 3 and 5).
Supports M7 and A3, since a fight you can't see is not fair.

**Build.** The Stack's lanes are narrow and its walls are close; the
camera has to live in them.

- *The camera pulls in, never through.* The camera stays on a line
  from the Courier and pulls in before any wall, pole, awning or roof
  comes between them. In a lane narrower than about 4 m it shortens and
  rises to over the shoulder. Thin things (lantern wires, sign poles, a
  station lamp) fade to a ghost rather than cover the frame.
- *A fight keeps both in frame.* With an enemy locked or attacking, the
  camera keeps the Courier and that enemy both in view, turning toward
  the enemy before it would lose either. Enemies close to the lens fade
  out cleanly instead of ghosting white over the bottom of the frame.
- *Talk shots see both faces.* A dialogue camera picks an angle with a
  clear line to the speaker and the Courier, never behind a post.
- *Every seen square metre finished.* On each of the nine levels, pick
  two places the main route passes (eighteen in all) and turn the
  camera a full circle at six headings. Every face seen from there gets
  its back, side or underside finished: no bare window-textured box
  backs, no blank slabs, and the undersides of the street above
  dressed with pipes, cables, drying lines and lantern strings.

*Check:* the bot counts frames where the camera sits inside geometry
over a full main-quest run: none, or under 1 in 1,000; in the Rat King
Lo fight, both he and the Courier are in frame in at least 95 % of
frames; eighteen six-frame orbit sheets, one per place, show no bare
back, slab or blank underside.

**Source.** The catalogue's outside bar for G4 and P4, where no room
reaches 7: "the play camera never sits inside a wall, porch or tent; a
fight keeps the foe and the hero in frame; and the far country reads as
shapes with light and shade, not stacked boxes. No screenshot cheats:
it holds in a 360° orbit", and "a camera spring arm that never ends up
inside rock ... the camera pulls in rather than clipping through". The
orbit amount comes from Signal Dunes R2, P3 7 (at the catalogue's
best): "Six-way orbits at the Salt Road gate and in Wormgrave hold";
its sheet is `O/frames/orbit-montage.jpg`. The frame count as a check
comes from Nalati R2, G4: its own bot "flagged lens failures on 249 of
104,842 and 637 of 77,366 frames". Copy the six-heading orbit and a bot
that counts lens failures.

## 3. Projected scores

After the eight fixes and the five borrows. Only rows that change are
listed; every other row keeps its review score.

| Row | Now | After | Why                                       |
|-----|----:|------:|-------------------------------------------|
| G4  |   5 |     6 | Camera pulls in; fights stay in frame (5) |
| W5  |   7 |     8 | Crown retry fixed (fix 2), fair Crown (2) |
| W9  |   6 |     7 | Fewer dead walks (fix 1; borrows 1, 4)    |
| W10 |   4 |     6 | Routed waypoint, buried steps, rails (1)  |
| M1  |   5 |     7 | Radio and other couriers, rounds (3, 4)   |
| M4  |   6 |     7 | A chat channel with replies (3)           |
| M7  |   5 |     7 | One budget, tells, off-screen arcs (2)    |
| M9  |   6 |     7 | Desktop aim is a toggle (fix 7)           |
| A5  |   6 |     7 | Named, sided wind-ups (2)                 |
| A6  |   5 |     6 | A silhouette piece per giver (4)          |
| A7  |   5 |     7 | Rounds, talk gestures, reactions (4)      |
| U3  |   4 |     6 | HUD rests; one toast; loot to radio (3)   |
| U5  |   6 |     7 | Docked log, target frame (3)              |
| U6  |   7 |     8 | Edges, water and height on minimap (1)    |
| U7  |   5 |     7 | A plan per level, fog, legend, search (1) |
| U10 |   4 |     7 | Radio with a badge and replies (3)        |
| U11 |   5 |     7 | Hints once; no dead prompt (3, fix 8)     |
| P2  |   5 |     6 | Camera and ghosting fixed (5)             |
| P3  |   5 |     6 | Eighteen orbits finished (5)              |
| P4  |   4 |     6 | Buried tap and Ho (fixes); camera (5)     |
| P5  |   6 |     7 | Dragon heal, Fort Breach, kill XP (fixes) |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 6.50 |  6.67 |
| W        | 6.92 |  7.25 |
| M        | 6.25 |  6.75 |
| A        | 6.00 |  6.50 |
| U        | 5.70 |  6.80 |
| P        | 5.50 |  6.33 |
| Overall  | 6.14 |  6.72 |

W reaches 7. U, M, G, A and P do not, and saying they would is
dishonest. What stands between each and 7 is listed under "Not this
round": no cast shadows (G3), a bare loading screen (U2), the economy
sink (M5), no meta clock or day and night (M11), blocky models (A1,
A4, A8), and placeholder slabs and dark corners (P1, the Sump). U4 and
P6 stay `?` until Jake plays on the iPhone.

## 4. Not this round

- **Cast shadows (G3 6):** no shadow pass anywhere, so the Courier and
  enemies float; a lighting pass from the room's graphics bible is the
  next graphics lift.
- **A loading screen worth looking at (U2 5):** Signal Dunes R2 (8)
  shows location art, a lore line and a toy; cheap, and the next U
  lift after borrow 3.
- **An economy sink (M5 6):** all upgrades cost about 35k 文 while runs
  end on 75k to 137k; needs costly upgrades, cosmetics or a long sink.
- **A companion creature that points at finds (A8 6, W8 5):** Nalati
  R2's horse hints at nearby finds and its eagle perches and follows
  (A8 8); a paper carp or kite would fit this city. Left out because
  borrow 4 lifts the weaker A rows.
- **Secrets the world points at (W8 5):** 36 caches, 20 scrolls and 16
  chests with nothing pointing at them; Pine Hollow R2 (8) names finds
  in rumours and the journal.
- **World clocks (M11 6):** always blue hour by design; a meta clock or
  daily reasons to return would lift it.
- **Model detail (A1 6, A4 6, A8 6):** box-built hero, recoloured
  enemy rigs, and a dragon of stacked boxes up close.
- **Bare slabs and the dark Sump (P1 6):** the Porcelain Barracks wall
  and the purple block behind the desktop title.
- **Con colours and grey givers (M2 7):** already at 7, so no borrow is
  spent; still missing.
- **Happenings with a fail branch seen from afar (W11 7):** already at
  7; the raid's expiry is only a toast.
- **Stair pace (M8 7):** 14 to 22 s a flight; the room's own NEXT asks
  whether stairs need a sprint boost.
- **Music by place (M10 7):** most districts share the explore mood.
- **Real phone (U4 ?, P6 ?):** touch, safe areas, frame rate and the
  560 MB memory on an iPhone 17 Pro are unmeasured.
- **A hand-played run (P7 7):** nobody has walked the whole main quest
  in one sitting or beaten the dragon by hand.

```json
{"room": "Nine Dragon Stack", "slug": "nine-dragon", "author": "opus",
 "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
 "fix_first": ["Waypoint follows walkable ground, first one at Lam",
               "Dragon health and phase reset together on a death",
               "Rat Alley wall tap out of the wall, alley anchors",
               "Fort Breach interact takes the door, not the dock",
               "Mr. Ho at an open counter",
               "No kills or XP while only falling or climbing",
               "Desktop right-click aim is a toggle",
               "No Call the Dragon Line prompt before it works"],
 "borrows": [{"title": "Routes, not bearings: a walked route and a drawn plan of every street",
              "criteria": ["U7", "U6", "W10", "W9"],
              "source": "Signal Dunes R2"},
             {"title": "Fair fights: two attackers at a time, every heavy blow named first",
              "criteria": ["M7", "A5", "W5"],
              "source": "Cratefall R3; Signal Dunes R2"},
             {"title": "The Courier's radio: one badge, one toast, a HUD that rests",
              "criteria": ["U10", "U3", "U11", "U5", "M4", "M1"],
              "source": "Signal Dunes R2; Mossgate R3"},
             {"title": "A city at work: named people on their rounds, other couriers on the streets",
              "criteria": ["A7", "M1", "A6"],
              "source": "Signal Dunes R2; Driftwood R2 (clean room)"},
             {"title": "A camera that never enters a wall, and streets that hold up all the way round",
              "criteria": ["G4", "P2", "P3", "P4"],
              "source": "outside bar; Signal Dunes R2; Nalati R2"}],
 "projected": {"G": 6.67, "W": 7.25, "M": 6.75, "A": 6.5, "U": 6.8,
               "P": 6.33}}
```
