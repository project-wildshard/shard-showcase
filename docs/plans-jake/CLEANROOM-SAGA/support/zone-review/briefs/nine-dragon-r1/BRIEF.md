# Round-1 brief: Nine Dragon

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Nine Dragon Stack (九龍疊城), slug `nine-dragon`
- **Repo:** `~/projects/game-demos/nine-dragon-clean-room`
- **Review SHA:** `344f9b5a3eadb1b6d6299730e476e523cfd19308` (merged
  review of 2026-12-01). The room's `main` is now `2f1c043`; nothing
  under `src/` has changed since the review SHA, so the review still
  describes the game.
- **Overall:** 6.14 (2 `?`: U4, P6)
- **Categories:** G 6.50, W 6.92, M 6.25, A 6.00, U 5.70, P 5.50
- **Weakest categories:** P 5.50, U 5.70, then A 6.00 and M 6.25.
  Every category is under 7.
- **Weakest rows:** W10, U3, U10 and P4 at 4; G4, W8, M1, M7, A6, A7,
  U2, U7, U11, P2 and P3 at 5.
- **Author:** merged
- **Date:** 2026-12-05
- **Catalogue:** rebuilt 2026-12-04 from each zone's newest review
  (Cratefall R3, Mossgate R2, Pine Hollow R2, Brasscap R2).

The art, the breadth and the signature (the Throat dive, the umbrella,
nine stacked districts, the dragon) are already there. What holds the
room down is how it plays between the set pieces: a waypoint that
walks you off ledges, a camera inside walls, required things buried in
solid geometry, ranged packs past any budget, a Crown retry that undoes
the fight, and a thin MMO layer. Fix first is the broken navigation,
retry and interactables; the five borrows go to fair fights, a map you
can plan from, other couriers and a radio, a HUD that rests, and
secrets that point at themselves.

## Fix first

No criterion scored 0 to 2. Everything below is broken or unfair
today, and each item is supported by the review.

1. **The waypoint walks you off the city.** The guide arrow and world
   marker point in a straight line at the objective, through walls
   and over drops: off the Coin Well, off the Throat's rim from the
   Lantern Market to the Sump, into the Sump's black water, past
   Sergeant Lam at spawn and into solid shopfronts on the way to Rat
   Alley and the pawnshop. Fix: route the marker along walkable
   ground through stairs, bridges, lifts and doors; when the goal is
   on another level, lead to the nearest stair, lift or ride first
   and name the floor it goes to ("↓ Lantern Market via Coin Well
   stair, 40 m"). Check: a bot that only follows the marker, from a
   fresh save, reaches each of the first ten main objectives with no
   fall over 3 m, no entry into black water and no stall over 5 s at
   a wall; by hand, those five approaches end on the intended level
   with no wrong-floor drop. Then take The Leap on purpose and land
   under the umbrella: the deliberate drop still works.
2. **A death on the Crown undoes the dragon fight.** If the Courier
   dies while the Dragon of Nine Coils is engaged, the dragon heals
   back to full while staying in phase two, and the Courier revives
   about 19 m below the checkpoint. Fix: on death the dragon
   disengages once; its health and phase reset together, the last
   attempt's adds and warnings clear, and the Courier wakes on solid
   Crown ground outside the fight, out of combat until they step back
   in. Check: die once in each phase, once by a fall from the ring;
   every return shows full health in phase one, the opener plays
   once on re-entry, and the Courier wakes within 1 m of the
   checkpoint height.
3. **The Rat Alley wall tap is buried.** A required step of "Cut the
   Taps" sits inside a solid facade, with no grapple point in sight
   from the alley floor. Fix: bring the tap to the wall's face beside
   a standing ledge, and hang two or three hook anchors on the
   alley's fire escapes. Check: from the alley entrance at least two
   anchors read; a player cuts all three taps within 60 s of arriving
   and sees Rat King Lo arrive; it still works after leaving and
   returning mid-step.
4. **Dragon Line prompts that misfire.** At the drowned fort's breach
   the quest door shares an interact spot with a Dragon Line dock, so
   the key flies the Courier 270 m away; elsewhere "Call the Dragon
   Line" shows before the line is woken. Fix: separate the door and
   the dock by at least 4 m with their own labelled prompts (or give
   the door priority while its step is live), and hide the call
   prompt until the unlock. Check: ten presses at the door open it
   ten times and advance the step; the dock works from its own spot;
   on a fresh save the call prompt never shows before the unlock.
5. **Mr. Ho cannot be reached.** The pawnbroker stands behind solid
   frontage on both approaches, his nameplate showing through the
   wall. Fix: open a visible counter on the signed route. Check: from
   the south and from the square, walk up to him, talk within 2 m,
   and complete one buy and one sale.
6. **Kills and experience from nowhere.** Climbing a stair or diving
   a well credits kills and experience, most likely from enemies on
   the level left behind falling out of their floor. Fix: an enemy
   that falls out of the world despawns and pays nothing; only kills
   the Courier makes or causes (a hook over a rail) pay. Check: climb
   one flight and dive the Throat to the Sump without attacking;
   kills, experience and bounty counts stay flat. Then hook a foe
   over a rail: that kill pays once.
7. **Damage with nobody there.** On the Rain Well stair the Courier's
   health fell from 66 to 12 with no attacker on screen and no
   warning. Fix: find the source; every hit comes from something on
   screen or behind an on-screen warning that points at it. Check:
   climb the Rain Well stair five times at the level it is first met;
   every hit has a visible attacker or an edge warning before it.
8. **The camera sits inside walls.** In narrow lanes it goes inside
   facades, behind poles and under the Heart Pavilion roof; it hid
   both the Courier and Rat King Lo in that fight, a station lamp
   eats a third of the monorail view, and near enemies fade to a
   white ghost over the bottom of the frame. Fix: a camera arm that
   pulls in toward the Courier when something solid comes between
   them; near enemies fade cleanly or go to an ink outline. Check: in
   Rat Alley, the Rat King fight, the Heart Pavilion and a monorail
   ride, 20 sampled frames each in portrait and landscape show the
   Courier and the target, none from inside a wall; no dialogue
   close-up has a pole across a face.
9. **Snags on marked routes.** The Courier catches on barrels and low
   props, pursuers stick behind solid corners, and the Leap's rail
   needs a second jump. Fix: clear or step-up every prop on a marked
   route, give pursuers a way round corners, and make the rail one
   jump. Check: the marker-following bot from item 1 never stalls
   over 1 s on a prop; a pursuer rounds the alley props; one jump
   clears the Leap's rail.
10. **Dialogue that grabs the player.** Some dialogue opens on its own
    mid-walk and stops movement until dismissed, some turn-ins fire
    before the choice is reached, and a quest branch can replace the
    shop. Fix: a passing giver gives a prompt or a line the player can
    walk past; a conversation opens only on interact; a reward choice
    commits only on confirm; the shop stays reachable during a quest.
    Check: walk the first four main quests; movement never stops for
    a conversation the player did not open, every turn-in with a
    choice shows it, and Granny Mei's buy and sell work before,
    during and after a hand-in, with bag and purse changing once.
11. **Desktop aim is a hold.** Right-click aims only while held. Fix:
    one click raises the sights, the next lowers them; holstering
    drops them; hold-to-aim stays as a setting. Check: with the
    crossbow drawn, click and release; aim stays up until the next
    click, also after opening and closing a panel; drawing again
    starts unzoomed.

Close the repair pass with a fresh level-1 run through all 22 main
quests and the dragon by hand, with one death and retry on the way,
to the ending card; "Walk the Stack" returns control and the bounty
wall works after it.

## Five borrows

### 1. One budget for every attacker, with warnings

Lifts **M7 5 → 7, A5 6 → 7** (supports W5 and M12).

**Build:** Only plain melee waits its turn today; gunners, casters,
elites and adds strike at once, and one step onto the Crown wakes
eight enemies (902 health to nothing in about 3 s).

- **One attack budget for everything that can hurt the Courier:**
  melee, Neon Visor gunners, Storm Temple casters, talisman throwers,
  elites and boss adds, counted from wind-up to the last damaging
  beat. At most two at once; in the 1–3 band, at most one. The dragon
  itself is outside the budget; its adds are inside.
- **A pull cap:** walking into a pack wakes at most four; the rest
  hold their posts until those fall or the Courier moves on.
- **Every ranged and cast attack winds up where you can see it,** at
  least 0.6 s before it lands, each with its own silhouette: a visor
  that flares cinnabar as the gun rises, a talisman that catches fire
  in the hand, an elite that crouches before its lunge.
- **Ink-red ground marks** under every attack that can take a
  quarter or more of the Courier's health: lines for charges and
  shots, circles for slams.
- **Edge warnings for attacks from off screen:** a cinnabar brush arc
  on the screen's edge toward the attacker, at least 0.5 s before the
  hit.
- **Elites with an answer:** Rat King Lo and at least two later named
  elites each get one mechanic with a tell and a counter from the
  Courier's kit (Lo hides behind his gang until the wrist hook drags
  him into the open; another breaks only when hooked over a rail),
  and a name card.

**How to check:** a bot logs every attack start in ten fights per
band, at the Rain Well stair, the Red Pole Den, the Storm Temple, the
Crown arrival and a dragon phase with adds. No moment has more than
two enemies winding up or striking (one in the 1–3 band); every hit
of a quarter or more of max health has a body cue and a ground mark
or edge arc at least 0.5 s before it; arriving on the Crown wakes
four or fewer. By hand: turn away and dodge on the edge arc, then
face the pack and dodge on the wind-up. Each named elite falls only
through its mechanic, learnable from its first use.

**Source:** Cratefall R3, the only zone at M7 7: *"the game lets one
band-1 camp robot and at most two outdoor robots attack at once
(bosses aside) … Orange and red ground rings telegraph attacks, a red
edge arc warns of off-screen hits … elites and the Titan each ask for
a specific answer."* Media:
`showcase-zone-clean-room/docs/media/combat/telegraph-p.jpg`.

### 2. A plan of every level, a minimap that shows the drops

Lifts **U7 5 → 7, W10 4 → 6** (with fix-first 1, 3, 4 and 9;
supports W1, W9, U6 and U9).

**Build:** In a city that is all height, the map today is a list of
nine levels. Make it a map a player can plan a route from.

- **Nine plans, one per level,** top-down, drawn like ink survey
  sheets in the menus' own hand. The level list stays as the index
  down the side (name, band, seal count, Dragon Line dock state,
  HERE); the map opens on the Courier's level, and any level can be
  picked.
- **Each plan shows** streets and alleys, wells as dark rings with
  their rims, black water, stairs, lifts, bridges, cable car and
  monorail stops and Dragon Line docks with one set of symbols, and
  where each up or down route comes out on the level it reaches;
  givers ("!" and "?"), shops by trade, the bounty wall, the level's
  seal (lit or dark) and every named place found so far.
- **Unwalked streets stay a blank wash** until the Courier walks them.
- **A legend** along the foot, **zoom**, and **re-centre** on the
  Courier.
- **The tracked goal** as a ring, and a dotted route to it, including
  the stair or lift leg when it is on another level.
- **The minimap** hatches well rims and black water as danger, shows
  stair and lift glyphs, and puts an up or down arrow with a count on
  its rim ("↓2") when the goal is on another level.
- **Rails where a road meets a drop:** wherever a marked route runs
  beside a well or the Throat's rim, a balustrade or chain holds the
  edge. Going over stays possible, but only on purpose (a jump, the
  Leap's plank), never by walking.

**How to check:** in portrait and landscape all nine plans open, each
with a legend, zoom and re-centre; the wash clears as a fresh save
walks. Using only the map, plan a dry route from the Lantern Market
to the Fort Breach door and walk it, then one from the Sump up two
levels; every connector used lands where the plan says, with no
wrong turn and no fall. Walking every marked route on Taiping Ward,
the Lantern Market and the Sump, the Courier cannot step off a well
rim without jumping.

**Source:** Mossgate R2 (U7 8, U6 8, the best map and minimap of any
zone): *"Two tabs (the hills, and under the hills), a zone index with
level bands and fire counts, fog ('not yet walked'), pins, a legend,
zoom and re-centre. Both reviewers planned routes from it."* Media:
`mossgate-clean-room/docs/media/hud/map-p.jpg`. The rails come from
the catalogue's W10 outside bar: *"a railed or blocked lethal edge
wherever a path runs beside it, no snag on a waymarked route."*

### 3. Other couriers on the streets, a light radio, people with a day

Lifts **M1 5 → 7, M4 6 → 7, U10 4 → 6, A7 5 → 6**.

**Build:** The crowds walk, but nobody else does what the Courier
does, there is no chat at all, and the named people never leave their
spots.

- **At least eight named couriers** work the Stack, each with a name,
  a level and a title over their head (a level-6 "Rooftop Runner"),
  and a look of their own (hat, scarf colour, weapon). Each keeps to
  levels that suit their level, so at least two are on Taiping Ward
  and one is on whatever level the Courier is on. They run deliveries,
  fight packs of their band, ride the cable car and monorail, and
  turn up by name at happenings (a Neon Visor raid, the Blackout, the
  Typhoon Signal). They never join the Courier's fight or take loot.
- **The courier radio:** a small radio glyph with an unread badge,
  never an open window. A tap opens a short transcript with channels
  (Ward, Guild, System) and six quick replies and emotes in the
  Courier's voice (the fist-and-palm salute, "On my way", "Thanks",
  and at least three that ask something: the way to a place, a local
  job, the state of a warning). Couriers answer within 10 s from
  their own district and the current state, and call out what is
  happening: a happening starting, a rare seen, a seal the Courier
  relit, the Courier's level-up. At most one new line every 30 s; no
  line repeats in a 15-minute walk. Opening the transcript clears the
  badge; closing it returns control.
- **Named people with a day:** at least five of the square's named
  people (Sergeant Lam, Granny Mei, Keeper Tam, Clerk Wong, Dr. Fong)
  walk a loop of two or three stops (Lam walks the arch to the South
  Gate and back, Tam lights incense and sweeps the shrine steps) and
  come back to their post when the Courier has business with them.
  Each has two or three gestures in the talk close-up and reacts to a
  fight within 10 m (steps back, shouts a warning). The waypoint
  follows them.

**How to check:** in the first five minutes of a fresh save a player
meets at least two named couriers and the badge lights. Three quick
replies get three fitting answers within 10 s each. At each happening
at least one courier turns up by name, and one radio call reacts to
something the Courier did. Watching Lam for two minutes, he moves
between two stops; any of the five shows two gestures in the
close-up; a fight 8 m from one makes them react. A buy and a sale
work after closing the radio.

**Source:** Cratefall R3 (M1 7, U10 7): *"Simulated adventurers chat
about what is happening, turn up at the supply drop by name …
answer quick replies; Kestrel reacted to a level-up."* Mossgate R2
(M1 7, U10 7) for the light radio: *"a badge opens a readable sheet
of six quick replies."* Media:
`showcase-zone-clean-room/docs/media/features/zone-chat-p.jpg` and
`adventurers-p.jpg`. Routines and talk loops: the catalogue's A7
outside bar (*"NPCs on routines … an idle and a talk loop each"*).

### 4. A HUD that rests, and hints that come once

Lifts **U3 4 → 6, U11 5 → 6** (supports P2).

**Build:** Out of a fight the screen should be the city. Today health,
experience and level are always up, the quest card holds a quarter of
the portrait screen, and banners, a six-line loot feed and repeated
toasts pile up.

- **At rest** the HUD shows only the minimap (the level's name under
  it, fading after 3 s), one quest chip under it (step and count), the
  waypoint, the menu glyph and the thumb cluster.
- **The chip is the one quest line.** A tap opens the full card for
  5 s. An active raid or Blackout takes the chip over with its timer
  and count, and gives it back at the end.
- **Health** shows in a fight or under half, and fades 3 s after;
  **experience and level** show on a gain and fade, and live in the
  Bag in between.
- **One toast slot,** one line, 2.5 s. A repeat becomes a count on the
  same line ("The black water bites ×3").
- **One banner at a time** in the top slot; the rest queue and never
  cover the loot or the chip.
- **Loot** folds into at most three lines ("+42 文 · Scrap Iron ×2"),
  fades in 3 s, and the full list goes to a log.
- **The middle stays clear:** from 30 to 70 % of the width and 22 to
  75 % of the height, only prompts, damage numbers, the crosshair and
  the waypoint.
- **Thumb buttons never move:** explore, aim and fight buttons keep
  fixed safe-area spots, context actions reuse a slot, and the drawn
  crossbow shows seven buttons or fewer (reload goes automatic; the
  second fire button leaves).
- **Hints once, at the moment they are needed:** the first hook marks
  a first anchor with a pulsing ink ring and one line ("Hook the
  sign"); the first glide, dive, wall tap, Dragon Line and
  first-person draw each get one line. Each clears on first success
  and stays cleared after a reload. The paragraph of touch
  instructions leaves Settings for its own Controls page.

**How to check:** at 402 × 874 and 874 × 402, through a walk, a
crossbow draw, a Blackout fight with loot and a level-up, and a
black-water recovery: never more than one chip, one toast or one
banner; a still at rest on the square shows five HUD pieces or fewer
besides the thumb cluster; health is gone 3 s after the last hit;
thumb buttons hold their spots through draw and holster. Each
first-time hint fires exactly once on a fresh save.

**Source:** No zone is above 6 on U3, so the catalogue's outside bar
leads: *"nothing permanent and busy, one chip under the minimap that
an activity takes over, one toast slot for 2.5 s, HP only in combat,
chat as an icon with a badge, and right-thumb buttons that never
move."* Closest room, Mossgate R2 (U3 6), media
`mossgate-clean-room/docs/media/hud/exploring-p.jpg`. Hints once:
Brasscap R2 and Cratefall R3 (U11 7): *"Each tip … appeared once,
near the action that needed it, in player terms."*

### 5. Secrets that point at themselves

Lifts **W8 5 → 7, W9 6 → 7** (supports M11).

**Build:** The Stack holds 20 scrolls, 36 caches, 16 chests, nine
seals and sets of dragon tiles, but nothing in the world points at
them, nobody has checked they can be reached, and the walks between
quests go quiet (a stretch of nearly two minutes on the way to Rat
Alley, and four minutes with nothing new later on).

- **Rumours that name a place:** two or three per level, at least 18
  in all, three of them on the opening walk (the ward, Rat Alley, the
  Lantern Market). Told by people who would know (Granny Mei, the
  mahjong parlour regulars, Auntie Seven at her noodle stall, a
  porter, a crowd bark) or found as a receipt or chalk note, each
  names a landmark and a direction ("a shelf under the dripping fire
  escape past the third lantern wire").
- **A second clue at the turn** and a prompt of its own at the find.
- **A local sign, one style everywhere:** every cache and chest has a
  cue visible from the nearest street at 15 to 25 m (a courier's
  chalk 信 on a wall, a red string on a rail, a curl of incense
  smoke).
- **A Secrets page in the journal** logs each rumour when heard, marks
  it found, and counts finds per level ("Lantern Market 3/9").
- **Each find pays something you can't buy,** never only 文: a dragon
  tile, a charm, a remedy recipe, a scarf colour, a letter with a
  piece of the level's story. **And it pays twice:** a rotating "Lost
  Parcels" notice on the bounty wall (recover two caches on one
  level) counts the find.
- **Street notices on the long walks:** on the quiet stretches, put
  small happenings on the through-route (a lift crossing the well, a
  vendor drawing an awning in the rain, a courier sprinting past).
- **Every find is reachable** within 60 s of a street by walking,
  hooking or gliding, and none sits inside solid geometry.

**How to check:** a bot reaches every cache, chest and scroll from its
nearest street in under 60 s, and each has its cue in view from that
street. A tester follows three rumours without the minimap and finds
each in under 90 s from the first clue. On a fresh 15-minute run by
hand, timed on the game clock: at least two rumours heard and two of
the three opening finds found, a new notice every 20 to 40 s on
average, something to interact with every one to two minutes, and a
set piece within 5 to 15 minutes. The journal count moves with each
find, and a find ticks the bounty wall's notice.

**Source:** Pine Hollow R2 (W8 8, the best of any zone): *"The hints
point at real places: Bess's rumour names one, the journal records
it, and the Smuggler's Crate has its own prompt above the pond. The
find paid 40 silver, a recipe and a level, then counted for a daily
contract at the board, so it paid twice. The journal tracks lore
0/27, caches 0/24 and trophies 0/35."* Media:
`pine-hollow-clean-room/docs/media/hud/README.md` (the journal and the
hunting board). W9 pacing: Mossgate R2 (W9 8), one notice per 33 s.

## Projected scores

After the eleven fix-first items and the five borrows, recomputed for
this set. Rows not listed stay where the review put them; U4 and P6
stay `?` (need a real phone).

| Cat | Now  | After | Rows changed                        |
|-----|-----:|------:|-------------------------------------|
| G   | 6.50 |  6.67 | G4 5→6                              |
| W   | 6.92 |  7.33 | W8 5→7, W9 6→7, W10 4→6             |
| M   | 6.25 |  6.75 | M1 5→7, M4 6→7, M7 5→7, M9 6→7      |
| A   | 6.00 |  6.25 | A5 6→7, A7 5→6                      |
| U   | 5.70 |  6.40 | U3 4→6, U7 5→7, U10 4→6, U11 5→6    |
| P   | 5.50 |  6.17 | P2 5→6, P4 4→6, P5 6→7              |
| All | 6.14 |  6.59 | equal weight across the six         |

- **G4 5 → 6:** fix-first 8. Not 7: the side streets still offer a
  close facade with little scale.
- **W8 5 → 7, W9 6 → 7:** borrow 5 (rumours, cues, a journal page, a
  double payout, street notices on the quiet walks), with borrow 3's
  couriers and fix-first 1 ending the accidental falls that stood in
  for set pieces.
- **W10 4 → 6:** fix-first 1, 3, 4 and 9 and borrow 2's rails. Not 7:
  stair flights stay 14 to 22 s.
- **M1 5 → 7, M4 6 → 7:** borrow 3 (other couriers, a radio that
  answers) and fix-first 10 (no dialogue that grabs, a shop that stays
  open).
- **M7 5 → 7:** borrow 1 with fix-first 7 and 8.
- **M9 6 → 7:** fix-first 11, the one gap the review names.
- **A5 6 → 7:** borrow 1's wind-ups and elite tells.
- **A7 5 → 6:** borrow 3's routines and talk gestures; the shared
  blocky rig keeps it from 7.
- **U3 4 → 6:** borrow 4; 6 is the best any zone has reached.
- **U7 5 → 7:** borrow 2; 7, not 8, until the links between plans are
  played.
- **U10 4 → 6:** borrow 3's radio; the shop still sits behind dialogue.
- **U11 5 → 6:** borrow 4's hints and fix-first 4's sleeping prompt.
- **P2 5 → 6:** fix-first 5 and 8 and borrow 4 (no banner over loot).
- **P4 4 → 6:** fix-first 3, 5, 6, 8 and 9; 6 is the best any zone has
  reached. The black water's shove may remain.
- **P5 6 → 7:** fix-first 2 and 4.

Held on purpose: W5 stays 7 (the dungeon bosses are still unplayed by
hand), M6 stays 6 (fix-first 6 helps the level pace, but the money has
no real sink), and W1, U6 and M12 may rise but are not counted.

## Not this round

- A real sink for 文 (M5 6, M6 6): runs end on 75k to 137k against
  about 35k of upgrades; smith fittings and tiered orders are next.
- A detailed loading screen (U2 5): lore, art and tips behind the
  calligraphy.
- Con colours on nameplates and grey givers by level (M2, already 7),
  and a slower early level pace.
- A fail branch and a far-seen beacon for the happenings (W11, 7).
- Cast shadows to seat bodies on the paving (G3 6).
- More detailed models for the Courier, enemies and named people (A1,
  A4, A6), and closer detail on the dragon and the rides.
- A mount or ridden creature (A8 6).
- A fuller desktop HUD: buff row, target frame, cooldowns (U5 6).
- Music by place rather than by mood (M10), once someone has listened.
- Stair pace: 14 to 22 s per flight.
- A 360° orbit of each level for unfinished backs (P3 5).
- Phone frame rate, memory and touch on a real iPhone (P6, U4 `?`).

## Where the drafts differed

- **Fair fights: Opus a borrow, Codex a fix-first item.** Kept as
  borrow 1 with Codex's detail joined in (counted to the last damaging
  beat, distinct silhouettes, the four spots to test, the turn-away
  dodge). The review lists it as a top gap, not in its fix-first list,
  and it needs new work (a budget, marks, arcs, elite mechanics) with
  a clear source at 7.
- **Codex's borrow 4, smith fittings and tiered orders (M5, M6):**
  dropped to Not this round. It lifts two rows at 6 by one each;
  fair fights lift M7 by two and A5 by one, and M5 and M6 already sit
  at 6 where the other borrows' rows sit at 4 or 5. Opus had it in
  Not this round too.
- **Opus's fix-first 7 (damage with no attacker on the Rain Well
  stair):** kept as its own item; Codex folded it into its fair-fight
  fix, which moved to borrow 1, and the review names it as a fact.
- **Opus's fix-first 12 (call prompt before the line wakes):** joined
  with the Fort Breach door, as Codex did, into fix-first 4.
- **Snags:** Opus a separate item, Codex inside the camera item;
  kept separate (fix-first 9), with Codex's pursuers round corners.
- **Codex's closing run** to the ending card with a death and retry:
  kept as the close of fix first.
- **Map:** both. Opus's level index and minimap arrows joined with
  Codex's survey-sheet look, exit landings and two planned trips.
  Rails kept in the borrow (Opus) rather than in fix-first 1 (Codex).
- **Couriers and radio:** Opus wanted 8 to 12 couriers, Codex three
  named voices; merged at "at least eight" so one is always on the
  Courier's level, with Codex's asking replies and no-repeat rule.
  Opus's NPC routines kept (they lift A7, the A category's weakest
  row).
- **HUD:** both. Codex's raid takeover of the chip, XP in the Bag,
  fixed thumb spots and two test sizes joined with Opus's clear middle
  and hint list.
- **Secrets:** both. Opus's every-level rumours, cue, journal and
  reachability joined with Codex's opening-walk placement, street
  notices on quiet gaps and the 15-minute pacing check.

```json
{"room": "Nine Dragon", "slug": "nine-dragon", "author": "merged",
 "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
 "fix_first": ["Waypoint routed along walkable ground",
               "Crown death resets dragon HP and phase together",
               "Rat Alley wall tap reachable, anchors in the alley",
               "Fort Breach door and Dragon Line prompts separated",
               "Mr. Ho reachable at a counter",
               "No kills or XP from falling enemies",
               "No damage without a visible attacker",
               "Camera pulls in instead of sitting in walls",
               "No snags on marked routes",
               "Dialogue never grabs the player",
               "Desktop right-click aim is a toggle"],
 "borrows": [{"title": "One budget for every attacker, with warnings",
              "criteria": ["M7", "A5"], "source": "Cratefall R3"},
             {"title": "A plan of every level, a minimap that shows the drops",
              "criteria": ["U7", "W10"],
              "source": "Mossgate R2; outside (W10 bar)"},
             {"title": "Other couriers, a light radio, people with a day",
              "criteria": ["M1", "M4", "U10", "A7"],
              "source": "Cratefall R3; Mossgate R2; outside (A7 bar)"},
             {"title": "A HUD that rests, and hints that come once",
              "criteria": ["U3", "U11"],
              "source": "outside (U3 bar); Brasscap R2; Cratefall R3"},
             {"title": "Secrets that point at themselves",
              "criteria": ["W8", "W9"], "source": "Pine Hollow R2"}],
 "projected": {"G": 6.67, "W": 7.33, "M": 6.75, "A": 6.25, "U": 6.4,
               "P": 6.17}}
```
