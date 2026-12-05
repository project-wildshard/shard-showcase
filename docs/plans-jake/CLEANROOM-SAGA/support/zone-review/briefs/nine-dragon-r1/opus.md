# Nine Dragon Stack: round-1 brief (opus draft)

> Written by: Claude (Opus 5.5, brief writer, blind to the other draft)

- **Room:** Nine Dragon Stack (九龍疊城), slug `nine-dragon`
- **Repo:** `~/projects/game-demos/nine-dragon-clean-room`
- **Review SHA:** `344f9b5a3eadb1b6d6299730e476e523cfd19308` (merged
  review of 2026-12-01). The room's `main` is now `2f1c043`, but
  nothing under `src/` has changed since the review SHA (only media,
  media tools and docs), so the review still describes the game.
- **Overall:** 6.14 (2 `?`: U4, P6)
- **Categories:** G 6.50, W 6.92, M 6.25, A 6.00, U 5.70, P 5.50
- **Weakest categories:** P 5.50, U 5.70, A 6.00, M 6.25. Every
  category is under 7.
- **Weakest rows:** W10 4, U3 4, U10 4, P4 4; then G4, W8, M1, M7,
  A6, A7, U2, U7, U11, P2 and P3 at 5.
- **Author:** opus
- **Date:** 2026-12-05
- **Catalogue:** rebuilt 2026-12-04 from each zone's newest review
  (Cratefall R3, Mossgate R2, Pine Hollow R2, Brasscap R2).

The room's art, breadth and signature (the dive, the umbrella, nine
stacked districts, the dragon) are already there. What holds it down
is how it plays between the set pieces: a waypoint that walks you off
ledges, a camera inside walls, ranged packs past any budget, a Crown
retry that undoes the fight, and a thin MMO layer. Fix first is
mostly the navigation and the broken bits; the five borrows spend
themselves on fair fights, a map you can plan from, a HUD that rests,
other couriers on the streets, and secrets that point at themselves.

## Fix first

Everything below is broken or unfair today. Each is written so it can
be read without any outside context.

1. **The waypoint walks you off the city.** The guide arrow and the
   world marker point in a straight line at the objective, through
   walls and over drops. A player following it steps off the Coin
   Well, off the Throat's rim from the Lantern Market down to the
   Sump, into the Sump's black water, and into solid shopfronts on
   the way to Rat Alley and the pawnshop. Fix: route the marker
   along walkable ground, through stairs, bridges, lifts and doors;
   when the objective is on another level, the marker leads to the
   nearest stair, lift or ride first and says so ("↓ Lantern Market
   via Coin Well stair, 40 m"). Check: a bot that only follows the
   marker, from a fresh save, reaches each of the first ten main
   objectives with no fall over 3 m, no entry into black water and
   no stall of more than 5 s against a wall.

2. **A death on the Crown undoes the dragon fight.** When the
   Courier dies while the Dragon of Nine Coils is engaged, the
   dragon keeps healing every frame until it is back to full health,
   but it stays in its second phase; the revived Courier then lands
   about 19 m below the stored checkpoint. Fix: on the Courier's
   death the dragon disengages once, and its health and phase reset
   together (or both are kept, the same choice every time); the
   Courier wakes on solid ground at the checkpoint. Check: die three
   times in phase two; every return shows the dragon at full health
   in phase one (or at the kept health in the kept phase), and the
   Courier wakes within 1 m of the checkpoint height.

3. **The Rat Alley wall tap is buried.** A required step of "Cut the
   Taps" sits inside a solid facade, and there is no grapple point
   in sight from the alley floor. Fix: bring the tap out to the
   wall's face, and hang two or three grapple anchors on the alley's
   fire escapes. Check: from the alley's entrance at least two
   anchors light up, and a player reaches and rips every tap within
   60 s of arriving, without leaving the alley.

4. **The Fort Breach door loses its prompt.** The quest door at the
   drowned fort's breach shares an interact spot with a Dragon Line
   dock, so the interact key flies the player 270 m away instead of
   opening the door. Fix: move the dock at least 4 m from the door,
   or give the quest door priority while its step is active. Check:
   ten presses at the door open it ten times, and the dock still
   works from its own spot.

5. **Mr. Ho cannot be reached.** The pawnbroker stands behind solid
   frontage; from both street approaches his nameplate shows through
   a wall. Fix: open his shopfront or move him to the counter in
   front of it. Check: from either approach the player walks up to
   him and talks within 2 m, with nothing between them.

6. **Kills and experience come from nowhere.** While the Courier is
   only climbing a stair or falling down a well, kills and
   experience are credited, most likely from enemies on the level
   left behind falling out of their floor. Fix: an enemy that falls
   out of the world despawns quietly and pays nothing; only kills
   the Courier makes, or causes (a hook over a rail), pay. Check:
   climb one stair flight and dive the Throat to the Sump; the kill
   count and experience are unchanged.

7. **Damage with nobody there.** On the Rain Well stair the
   Courier's health fell from 66 to 12 with no attacker on screen
   and no warning. Fix: find the source; every hit must come from
   something on screen or behind an on-screen warning that points
   at it. Check: climb the Rain Well stair five times at the level
   it is first met; any hit taken has a visible attacker or an edge
   warning shown before it lands.

8. **The camera sits inside walls.** In narrow lanes the chase
   camera goes inside facades, behind poles and under the pavilion
   roof; it hid both the Courier and Rat King Lo during that elite's
   fight, and near enemies fade to a white ghost over the bottom of
   the frame. Fix: a camera arm that pulls in toward the Courier
   when something solid comes between them, rather than passing
   through; enemies in the near band fade cleanly or go to an ink
   outline, with no white ghost or speckles. Check: in Rat Alley,
   the Rat King fight and the Heart Pavilion, 20 sampled frames each
   show the Courier and the current target with no frame from inside
   a wall; a dialogue close-up never has a pole across a face.

9. **Low snags on marked routes.** The Courier catches on barrels and
   low props in lanes, and the Leap's rail needs a second jump.
   Fix: clear or step-up every prop on a marked route and make the
   Leap's rail one jump. Check: the marker-following bot from item 1
   never stalls more than 1 s on a prop along the first ten
   objectives; a single jump clears the Leap's rail.

10. **Dialogue that grabs the player.** Some dialogue opens on its
    own mid-walk and stops movement until dismissed, and some
    turn-ins fire before the player has reached the choice. Fix: a
    radio call from a giver arrives as a line the player can ignore
    while walking; a full conversation opens only on interact, and
    turn-ins wait for the player's choice. Check: walk the first
    four main quests; movement never stops for a conversation the
    player did not open, and every turn-in with a choice shows it.

11. **Desktop aim is a hold.** On a desktop, the right mouse button
    aims only while held. Fix: one click raises the sights, the next
    lowers them, by default; hold-to-aim stays as a setting. Check:
    with the crossbow drawn, click and release the right button;
    aim stays up until the next click.

12. **A prompt for a sleeping system.** "Call the Dragon Line" can
    show before the Dragon Line has been woken. Fix: hide the prompt
    until the line is unlocked. Check: on a fresh save, the prompt
    never appears before the unlock step.

## Five borrows

### 1. One budget for every attacker, with warnings

Lifts **M7 5 → 7, A5 6 → 7** (and supports W5 and M12).

**Build:** Fights in the Stack should feel fair even in the tightest
lane. Today only plain melee waits its turn; gunners, casters,
elites and adds all strike at once, and one step onto the Crown can
wake eight enemies.

- **One attack budget for everything that can hurt the Courier:**
  melee, Neon Visor gunners, Storm Temple casters, talisman throwers,
  elites and boss adds. At most two enemies may be winding up or
  striking at the same moment; on levels with the 1–3 band, at most
  one. The dragon itself is outside the budget, but its adds are
  inside it.
- **A pull cap:** walking into a pack wakes at most four enemies at
  once; the rest stay at their posts until those four fall or the
  Courier moves on. The Crown's arrival is the test.
- **Every ranged and cast attack winds up where you can see it:** a
  visor that flares cinnabar, a muzzle that glows, a talisman that
  catches fire in the hand, held at least 0.6 s before it lands.
- **Ink-red marks on the ground** under every attack that can take a
  quarter or more of the Courier's health, drawn before the hit:
  lines for charges and shots, circles for slams.
- **Edge warnings for attacks from off screen:** a cinnabar brush arc
  on the edge of the screen, toward the attacker, at least 0.5 s
  before the hit.
- **Elites as soft gates with their own answer:** Rat King Lo and at
  least two more named elites on later levels each get one mechanic
  with a tell and a counter that uses the Courier's kit. For
  example, Lo hides behind his gang and can only be hit after the
  wrist hook drags him out into the open; another breaks only when
  hooked over a rail. Each elite stands apart from ordinary packs,
  with a name card and a reason to come prepared.

**How to check:** a bot logs every attack start in ten fights per
band, the Crown arrival and the Storm Temple. No moment has more than
two enemies winding up or striking (one in the 1–3 band). Every hit
that takes a quarter or more of max health is preceded by an
on-screen tell or an edge arc at least 0.5 s earlier. Arriving on the
Crown wakes no more than four. Each named elite dies only through its
mechanic, which a player can learn from its first use.

**Source:** Cratefall R3 (M7 7, the only zone at 7). Its notes: *"the
game lets one band-1 camp robot and at most two outdoor robots attack
at once (bosses aside) … Orange and red ground rings telegraph
attacks, a red edge arc warns of off-screen hits … elites and the
Titan each ask for a specific answer (sweep the brood, overload the
pylon, strike the planted fist)."* Media:
`showcase-zone-clean-room/docs/media/combat/telegraph-p.jpg` ("Red
floor shapes mean leave; each attack has its own wind-up pose; the
shortest is 0.5 s").

### 2. A plan of every level, and a minimap that shows the drops

Lifts **U7 5 → 7, W10 4 → 6** (with fix-first items 1, 3, 4 and 9;
supports W1, W9, U6 and U9).

**Build:** In a city that is all height, the map today is a list of
nine levels. Make it a map a player can plan a route from, and make
the minimap show where the ground ends.

- **Nine plans, one per level.** The level list stays as the index
  down the side (name, band, line, Dragon Line dock state, HERE);
  tapping a level opens its top-down plan, in the same ink-on-paper
  hand as the rest of the menus. Each plan shows streets and alleys,
  the wells as dark rings with their rims, black water, stairs and
  lifts with up and down glyphs, cable car and monorail stops,
  Dragon Line docks, givers ("!" and "?"), shops by trade, the
  bounty wall, the level's Dragon Seal (lit or dark), and every
  named place discovered so far.
- **Unwalked streets stay blank paper** until the Courier has walked
  them, so the plan fills in as you explore.
- **A legend** along the foot of every plan, **zoom** in and out, and
  **re-centre** on the Courier.
- **The tracked goal** as a ring on its plan, and the routed path to
  it as a dotted line, including the stair or lift leg when the goal
  is on another level.
- **The minimap** draws well rims and black water as hatched danger,
  shows stair and lift glyphs, and, when the goal is on another
  level, an up or down arrow on its rim with the count of levels
  ("↓2").
- **Rails where a road meets a drop:** wherever a marked route runs
  beside a well or the Throat's rim, a balustrade or chain holds the
  edge. Going over the edge stays possible, but only on purpose (a
  jump, the Leap's plank), never by walking.

**How to check:** nine plans exist, each with a legend, zoom and
re-centre. Fog clears as a fresh save walks. A tester given only the
map picks routes to five named places across three levels and walks
each with no wrong turn and no fall. Walking every marked route on
Taiping Ward, the Lantern Market and the Sump, the Courier cannot
step off a well rim without jumping.

**Source:** Mossgate R2 (U7 8 and U6 8, the best map and minimap of
any zone). Its notes: *"Two tabs (the hills, and under the hills), a
zone index with level bands and fire counts, fog ('not yet walked'),
pins, a legend, zoom and re-centre. Both reviewers planned routes
from it"*; the minimap has *"the goal ring, edge arrows and water
edges."* Media: `mossgate-clean-room/docs/media/hud/map-p.jpg`. The
rails come from the catalogue's W10 outside bar: *"a railed or
blocked lethal edge wherever a path runs beside it, no snag on a
waymarked route."*

### 3. A HUD that rests, and hints that come once

Lifts **U3 4 → 6, U11 5 → 6** (supports P2).

**Build:** Out of a fight the screen should be the city. Today the
health, experience and level are always up, the quest card holds a
quarter of the portrait screen, and banners, a six-line loot feed and
repeated toasts pile up together.

- **At rest** the HUD shows only: the minimap with the level's name
  under it (fading after 3 s), one quest line (step and counter),
  the waypoint, the menu glyph and the thumb cluster.
- **Health, experience, level and 文** come up when they change, in a
  fight, or when health is under half, and fade 3 s after.
- **The quest card collapses to one line**; a tap opens the full card
  for 5 s.
- **One toast slot,** one line, 2.5 s. The same toast never stacks: a
  repeat becomes a count on the one line ("The black water bites
  ×3").
- **One banner at a time** in the top slot (area, level up,
  happening); the rest wait their turn and never cover the loot or
  the quest line.
- **Loot** folds into at most three lines ("+42 文 · Scrap Iron ×2")
  and fades in 3 s.
- **The middle stays clear:** between 30 and 70 % of the width and 22
  and 75 % of the height, only prompts, damage numbers, the
  crosshair and the waypoint.
- **The crossbow cluster stays within seven buttons:** reload goes
  automatic (or into the fire button's hold), and the second fire
  button leaves.
- **Hints once, the first time:** the first hook marks a first anchor
  with a pulsing ink ring and one line ("Hook the sign"); the first
  glide, the first dive, the first wall tap, the first Dragon Line
  and the first first-person draw each get one hint at the moment
  they are needed, then never again. The paragraph of touch
  instructions leaves Settings for its own Controls page.

**How to check:** a portrait still at rest on the square shows no
more than five HUD pieces besides the thumb cluster. Health is gone
3 s after the last hit. A 15-minute session log never shows two
toasts at once or two banners at once. Drawn, the crossbow cluster
counts seven buttons or fewer. Each first-time hint fires exactly
once per save.

**Source:** No zone is above 6 on this row, so the catalogue's U3
outside bar leads: nothing permanent and busy, one chip, one toast
slot for 2.5 s, HP only in combat, buttons that never move. The
closest room is Mossgate R2 (U3 6): *"One quest chip, an arrow with
distance, a minimap, and HP that fades out of combat."* Media:
`mossgate-clean-room/docs/media/hud/exploring-p.jpg` ("health,
experience and acorns come up only in a fight or when they change").
Hints once: Brasscap R2 and Cratefall R3 (U11 7): *"Each tip …
appeared once, near the action that needed it, in player terms."*

### 4. Other couriers on the streets, a light radio, and NPCs who move

Lifts **M1 5 → 7, U10 4 → 6, M4 6 → 7, A7 5 → 6**.

**Build:** The crowds walk, but nobody else is doing what the Courier
does, there is no chat at all, and the named people never leave
their spots. Give the Stack other runners and a voice.

- **8 to 12 named couriers** of the same guild work the Stack, each
  with a name, a level and a title under it (for example a level 6
  "Rooftop Runner"), and a look of their own (hat, scarf colour,
  weapon). Each keeps to the levels that suit their level: at any
  time at least two are on Taiping Ward and one or two on each
  level the player is on. They run deliveries along the streets,
  fight packs of their band, ride the cable car and the monorail,
  and turn up at happenings (a Neon Visor raid, the Blackout,
  the Typhoon Signal) by name. They never join the Courier's fight
  or take the Courier's loot.
- **The courier band:** chat as a small radio glyph with an unread
  badge, never an open window. A tap opens a sheet with channels
  (Ward, Guild, System) and four to six quick replies and emotes
  (the fist-and-palm salute, "On my way", "Thanks", "Visors on the
  stair"). The couriers answer within a few seconds, and they talk
  about what is happening: a happening starting, a rare seen on a
  level, a seal the player just relit, the player's level-up. No
  more than one new line every 30 s, so the badge stays light.
- **Named people with a day:** at least five of the square's named
  people (Sergeant Lam, Granny Mei, Clerk Wong, Keeper Tam, Mr. Ho,
  Dr. Fong, Little Pearl) walk a loop of two or three stops (Lam
  walks the arch to the South Gate and back, Tam lights incense and
  sweeps the shrine steps, Mei steps out to her teahouse door) and
  come back to their post when the player has business with them.
  Each has a talk loop of two or three gestures in the close-up and
  one reaction to a fight within 10 m (steps back, covers their
  face, shouts a warning). The waypoint follows them if they move.

**How to check:** in the first five minutes of a fresh save, a player
meets at least two named couriers and the radio badge lights. A
quick reply gets an answer within 10 s. At each happening at least
one courier turns up by name. Watching Lam for two minutes, he moves
between at least two stops; the close-up with any of the five shows
at least two gestures; a fight started 8 m from a named person makes
them react.

**Source:** Cratefall R3 (M1 7, U10 7): *"Simulated adventurers chat
about what is happening, turn up at the supply drop by name …
answer quick replies; Kestrel reacted to a level-up"*, and chat *"is
an icon with a count badge on the phone, opening to channels with
quick replies and emotes."* Media:
`showcase-zone-clean-room/docs/media/features/zone-chat-p.jpg` and
`adventurers-p.jpg`. Mossgate R2 (M1 7, U10 7) shows the amount:
three named adventurers with levels met in play, six quick replies.
NPC routines and talk loops come from the catalogue's A7 outside bar
(no zone above 6): *"NPCs on routines … an idle and a talk loop
each."*

### 5. Secrets that point at themselves

Lifts **W8 5 → 7, W9 6 → 7** (supports M11).

**Build:** The Stack already holds 20 scrolls, 36 caches, 16 chests,
nine seals and sets of dragon tiles, but nothing in the world points
at them, and nobody has checked they can be reached. Make them
findable, and make each one pay.

- **Rumours that name a place:** every level gets two or three
  rumours (at least 18 in all), told by people who would know:
  Granny Mei, the regulars at the mahjong parlour, Auntie Seven at
  her noodle stall, a fortune teller, a crowd bark. Each names a
  landmark and a direction ("under the third lantern wire over the
  Coin Well", "behind the opera stage, where the paper is fresh").
- **A Secrets page in the journal** records each rumour when heard,
  marks it found when found, and counts finds per level (scrolls,
  caches, chests, seals, tiles: "Lantern Market 3/9").
- **A local sign, one style everywhere:** every cache and chest has a
  cue visible from the nearest street at 15 to 25 m: a courier's
  chalk 信 on a wall, a red string tied to a rail, a curl of incense
  smoke. Learn it once, see it everywhere.
- **Each find pays something you can't buy:** a dragon tile, a charm,
  a remedy recipe, a scarf colour for the Courier, a letter that
  tells a piece of a level's story; never only 文.
- **And it pays twice:** the bounty wall carries a rotating "Lost
  Parcels" notice (find two caches on one level) that a find counts
  toward.
- **Every find is reachable:** each sits within 60 s of a street by
  walking, hooking or gliding, and none is inside solid geometry.

**How to check:** a bot reaches every one of the 72 caches, chests
and scrolls from its nearest street in under 60 s. Each has its cue
in view from that street. A tester follows three rumours without the
minimap and finds each in under two minutes. In a fresh 15-minute
hand run, the player hears at least two rumours and finds at least
one secret. The journal counts move with each find, and a find ticks
the bounty wall's notice.

**Source:** Pine Hollow R2 (W8 8, the best of any zone): *"The hints
point at real places: Bess's rumour names one, the journal records
it, and the Smuggler's Crate has its own prompt above the pond. The
find paid 40 silver, a recipe and a level, then counted for a daily
contract at the board, so it paid twice. The journal tracks lore
0/27, caches 0/24 and trophies 0/35."* Media:
`pine-hollow-clean-room/docs/media/hud/README.md`, "The journal" and
the hunting board (a daily contract to "find a hidden cache").

## Projected scores

After the twelve fix-first items and the five borrows. Each change is
one or two points; rows not listed stay where the review put them.

| Cat | Now  | After | Rows changed                           |
|-----|-----:|------:|----------------------------------------|
| G   | 6.50 |  6.67 | G4 5→6                                 |
| W   | 6.92 |  7.33 | W8 5→7, W9 6→7, W10 4→6                |
| M   | 6.25 |  6.75 | M1 5→7, M4 6→7, M7 5→7, M9 6→7         |
| A   | 6.00 |  6.25 | A5 6→7, A7 5→6                         |
| U   | 5.70 |  6.40 | U3 4→6, U7 5→7, U10 4→6, U11 5→6       |
| P   | 5.50 |  6.17 | P2 5→6, P4 4→6, P5 6→7                 |
| All | 6.14 |  6.59 | U4 and P6 stay `?` (need a real phone) |

Row by row:

- **G4 5 → 6:** fix-first 8. The camera no longer sits in walls or
  hides a fight, and near enemies stop ghosting white. Not 7: the
  secondary streets still offer a close facade and little scale.
- **W8 5 → 7:** borrow 5. Rumours, a journal page, a local cue and a
  double payout are what the best zone does at 8; 7 because the
  finds are not yet tested in play.
- **W9 6 → 7:** borrow 5 fills the quiet backstreets with things to
  notice, borrow 4 adds couriers met by name, and fix-first 1 ends
  the accidental falls that stood in for set pieces.
- **W10 4 → 6:** fix-first 1, 3, 4 and 9 (routed marker, a reachable
  tap, a working door, no snags) and borrow 2's rails and plans. Not
  7: stair flights stay 14 to 22 s and the side streets are still
  one kit.
- **M1 5 → 7:** borrow 4, the same shape that scores 7 elsewhere.
- **M4 6 → 7:** borrow 4's radio adds the missing chat system, and
  fix-first 10 stops dialogue grabbing the player. Shops still open
  only through a conversation.
- **M7 5 → 7:** borrow 1 and fix-first 7 and 8. One budget, a pull
  cap, ground marks and edge arcs answer every fairness gap named.
- **M9 6 → 7:** fix-first 11; the rest of the camera rule is met.
- **A5 6 → 7:** borrow 1's visible wind-ups for gunners and casters
  and the elites' tells.
- **A7 5 → 6:** borrow 4's routines, talk loops and reactions. The
  shared blocky rig keeps it from 7.
- **U3 4 → 6:** borrow 3. 6 is the best any zone has reached.
- **U7 5 → 7:** borrow 2. Capped at 8 for a single zone; 7 because
  the vertical links between plans are new and untested.
- **U10 4 → 6:** borrow 4 adds the light chat; the shop still hides
  behind dialogue and shows few rows in portrait.
- **U11 5 → 6:** borrow 3's hints and fix-first 12.
- **P2 5 → 6:** fix-first 5 and 8 and borrow 3 (no banner over the
  loot, no camera in walls, Mr. Ho in the open). Repeated awnings
  and bare backs remain.
- **P4 4 → 6:** fix-first 3, 5, 6, 8 and 9. 6 is the best any zone has
  reached; the black water's shove and stuck enemies behind walls
  may remain.
- **P5 6 → 7:** fix-first 2 and 4; no page errors and no soft locks
  were already true.

Held on purpose: W5 stays 7 (the Crown retry fix and elite answers
may earn more, but the dungeon bosses are still unplayed by hand),
M12 stays 7, and U6 (7) and W1 (7) may rise from borrow 2 and
fix-first 1 but are not counted.

## Not this round

- A real sink for 文 (M5 6): runs end on 75k to 137k against about
  35k of upgrades; Mossgate R2's mending fees and upgrade tiers are
  the model.
- A detailed loading screen (U2 5): lore, art and tips behind the
  calligraphy, as Cratefall R3 and Mossgate R2 do at 8.
- Con colours on nameplates and grey givers by level (M2, already 7).
- A fail branch with a consequence and a beacon seen from afar for
  the happenings (W11, already 7).
- Cast shadows to seat the Courier and enemies on the paving (G3 6).
- More detailed models for the Courier, enemies and named NPCs (A1,
  A4, A6): one shared blocky rig, recoloured.
- A mount or ridden creature (A8 6); the rides partly stand in.
- A fuller desktop HUD: buff row, target frame, cooldowns (U5 6).
- Music by place rather than by mood (M10), once someone has
  listened.
- Stair pace: 14 to 22 s per flight; a sprint boost or more lifts.
- A paperdoll and item icons in the Bag (U8, already 7).
- A formal 360° orbit of each level to find unfinished backs (P3 5).
- Phone frame rate and memory on the iPhone (P6 `?`, U4 `?`).

```json
{"room": "Nine Dragon", "slug": "nine-dragon", "author": "opus",
 "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
 "fix_first": ["Waypoint routed along walkable ground",
               "Crown death resets dragon HP and phase together",
               "Rat Alley wall tap reachable, anchors in the alley",
               "Fort Breach door keeps its interact",
               "Mr. Ho reachable",
               "No kills or XP from falling enemies",
               "No damage without a visible attacker",
               "Camera pulls in instead of sitting in walls",
               "No snags on marked routes",
               "Dialogue never grabs the player",
               "Desktop right-click aim is a toggle",
               "No Dragon Line prompt before it wakes"],
 "borrows": [{"title": "One budget for every attacker, with warnings",
              "criteria": ["M7", "A5"], "source": "Cratefall R3"},
             {"title":
               "A plan of every level, and a minimap that shows the drops",
              "criteria": ["U7", "W10"],
              "source": "Mossgate R2; W10 outside bar"},
             {"title": "A HUD that rests, and hints that come once",
              "criteria": ["U3", "U11"],
              "source": "outside (U3 bar); Mossgate R2; Brasscap R2"},
             {"title": "Other couriers, a light radio, NPCs who move",
              "criteria": ["M1", "U10", "M4", "A7"],
              "source": "Cratefall R3; Mossgate R2; outside (A7 bar)"},
             {"title": "Secrets that point at themselves",
              "criteria": ["W8", "W9"], "source": "Pine Hollow R2"}],
 "projected": {"G": 6.67, "W": 7.33, "M": 6.75, "A": 6.25, "U": 6.4,
               "P": 6.17}}
```
