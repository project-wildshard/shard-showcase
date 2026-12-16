# Round-1 brief: Nine Dragon Stack

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Nine Dragon Stack (九龍疊城), slug `nine-dragon`
- **Repo:** `~/projects/game-demos/nine-dragon-clean-room`
- **Review:** `cleanroom-nine-dragon/REVIEW.md`, merged, at
  `344f9b5a3eadb1b6d6299730e476e523cfd19308`
- **Author:** merged (from `opus.md` and `codex.md`)
- **Date:** 2026-12-15
- **Round:** 1. The room has had no build run since its review; this
  is what its first build run (V2) works from.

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
The rows under 5 are W10, U3, U10 and P4, all at 4. The aim is 7 in
every category.

**Keep:** the one art direction (ink edges, blue hour, neon and paper
lanterns), nine levels that read at a glance, the Throat dive and the
red umbrella, the breadth of quests, bounties, happenings and dungeons,
and the dragon's rest windows. No borrow touches these.

**Since the review** (only saves, unstuck work, media and docs):

- *Fixed:* the Crown respawn that dropped the Courier 19 m below its
  checkpoint (the checkpoint now sits inside the pagoda rim, and a
  respawn lands on open ground), and the Dragon Line's level-1 landing
  inside a box. No fix is spent on them; fix 2 keeps a check.
- *Added:* an Unstuck button and a no-progress watch that frees a
  trapped Courier. They make a trap recoverable; they fix none of the
  traps below.
- *Not fixed:* everything else in the review's fix-first list.

## 1. Fix first

Each is broken today; confirm it still is, then fix it before any
borrow. Every item comes with the check that shows it is done.

1. **The waypoint walks the Courier off ledges, into the black water
   and at solid walls.** It is a straight bearing: following it walks
   you off the Coin Well, off the Throat's rim from the Lantern Market
   to the Sump, into the Sump's water, and into shopfronts on the way
   to Rat Alley and the pawnshop. The first one points at the middle of
   the square, not at Sergeant Lam. Make the waypoint and the tracker's
   distance follow walkable ground (streets, stairs, bridges, lifts,
   rides, docks), respect closed gates, name the arrival level at a
   crossing, and point the first one at Lam's post. *Check:* a bot that
   only steers by the waypoint, from a new save, walks all 22 main
   quests with no fall over 3 m it did not choose, no step into water
   and no stall over 3 s against a wall, including with a gate closed;
   the intended Throat dive is taken separately and glides out onto its
   landing.
2. **Dying on the Crown heals the dragon to full while it stays in
   phase two.** It re-engages the dead Courier every frame and heals
   15 % each time. On a death, end the attempt once: clear its active
   attacks and adds, and set full health, phase one and its opening
   posture together for the next deliberate engagement. *Check:* die in
   phase two and in phase three, wait out the whole death, and retry
   three times in a row; each retry starts at the checkpoint on the hub
   floor (a fall of 0 m), with the same opener, nothing left from the
   last attempt, and quest progress intact.
3. **A required Rat Alley wall tap sits inside a solid wall.** The
   second tap of "Cut the Taps" is buried in a facade, and no grapple
   anchor is in view from the alley. Mount it on a face the Courier can
   stand at and hang one or two anchors on the fire escapes. *Check:*
   by hand, on touch and on desktop, all three taps are cut within 60 s
   of entering the alley; from inside it at least one anchor lights the
   grapple reticle; prompt, reach and count agree at each tap.
4. **At the Fort Breach interact takes the dock, not the door.** The
   quest door shares its spot with a Dragon Line dock that flies the
   Courier 270 m away. Give each its own spot, let the quest step win
   where they meet, name the target in the prompt, and offer travel
   only when the line and the stop are open. *Check:* at the door,
   interact opens it ten times out of ten from both sides; at the dock
   it boards the line, by choice.
5. **Mr. Ho is walled in.** His plate shows through solid frontage on
   both approaches and he can't be reached. Put him at an open,
   street-facing counter. *Check:* walk up from north and south, talk
   at normal prompt range and finish his exchange with the Courier's
   feet clear of the frontage.
6. **Kills and XP land while the Courier only falls or climbs.**
   Enemies left on a level below die as falls, and each pays. Pay only
   for defeats the Courier caused, a grapple or blow that throws a foe
   over a rail included. *Check:* climb the Rain Well stair and dive the
   Throat with enemies above and below: XP, money, loot and counters
   don't move; then a direct kill and a foe sent over a rail each pay
   exactly once.
7. **Ranged, cast, elite and boss attacks bypass the two-attacker
   budget.** Gunners and casters fire together, the Crown pulls eight
   at once (902 HP to 0 in about 3 s), and health fell 66 to 12 on the
   Rain Well stair with no attacker on screen. Put every attack under
   one budget: at most two committed attackers on the Courier, one in
   the first band (levels 1 to 3), the dragon plus one add on the
   Crown. An off-screen attack draws a red-ink arc on that screen edge
   at least 0.4 s before it lands. *Check:* the bot logs attackers per
   moment in a mixed pack at the Red Pole Den, the Storm Temple casters,
   the Crown approach and a dragon phase with adds: never more than the
   budget, and an arc before every off-screen hit.
8. **The camera sits inside walls, behind poles and under roofs.** It
   hid both the Courier and Rat King Lo in a facade, sits behind poles
   in dialogue and under the pavilion roof, a station lamp eats a third
   of the monorail frame, and near enemies ghost white over the lower
   frame. Pull the camera in before anything solid comes between it
   and the Courier and ease it back when clear; shorten and raise it to
   over the shoulder in lanes under about 4 m; fade thin things (wires,
   poles, a lamp) and near enemies cleanly; keep a locked enemy and the
   Courier both in frame; give dialogue a clear angle on both faces.
   Clear the low props the Courier snags on at the Lantern Market, and
   give a chasing enemy a way round a wall or a clean give-up. *Check:*
   over a full main-quest run the bot counts frames with the lens inside
   geometry: under 1 in 1,000; in the Rat King fight both are in frame
   in 95 % of frames; talks at the pawnshop and the square show both
   faces.
9. **Talk, trade and turn-in happen to the player.** Dialogue pops up
   mid-walk and blocks movement, a quest's lines can replace the shop,
   and some turn-ins fire before the reward choice. Passing a giver
   leaves movement alone; talk and trade open by choice and both stay
   open during a quest; a reward settles once, after the choice.
   *Check:* walk past Granny Mei without stopping, then accept, track
   and turn in her work and buy and sell at each quest state; one
   reward, and purse and bag agree.
10. **HUD messages collide, and the crossbow adds a second fire
    button.** The level-up banner overlaps the loot feed, "The black
    water bites" stacks three times, and with the crossbow drawn the
    right thumb gets nine buttons. One alert slot clear of both thumbs,
    repeats merge ("×3"), and the main button fires the drawn weapon.
    *Check:* in portrait and landscape, draw and holster through loot, a
    level-up and the Blackout: one fire control, seven thumb buttons or
    fewer, no overlaps, the objective readable.
11. **Desktop right-click aim is a hold.** Make it a toggle by default.
    *Check:* two right clicks with the crossbow drawn go into first
    person and back out (camera blend 0 to 1 to 0); holstering returns
    to third person with no stale aim; melee stays third person and
    touch aim still works.
12. **"Call the Dragon Line" shows before the line works.** Show it
    only once the line can be called. *Check:* on a new save it never
    shows before the line wakes, and each time it shows, pressing it
    calls the line.

**Then the whole line by hand.** From a fresh save to the completion
card at normal strength, on the real routes: a death and Continue, a
Crown retry and a hand-played final fight, then "Walk the Stack" and
the endgame board. Record any page error, unplanned fall, blocked step
or lost progress.

## 2. Five borrows, ranked

### 1. Routes, not bearings: a plan of every street, and the way there

Lifts: U7 5 → 7, U6 7 → 8, W10 4 → 6 (with fixes 1, 3 to 5), W9 6 → 7
(with borrow 5).

**Build.** The Stack is nine cities stacked; a player needs to see the
one they stand in as a plan, and the way to the next.

- *A plan per level.* Tapping a level in the stack view opens a
  top-down ink plan of it: streets and alleys, the wells as hatched
  voids, the black water, stairs, lifts, cable cars and docks as their
  own glyphs, and every named place in two languages. The stack view
  stays as the way between levels; the plan zooms.
- *Fog lifts as you walk.* Unwalked streets sit under a pale wash;
  walking inks them in. A place someone told you about shows as a
  faint "?".
- *A legend of eight symbols or fewer:* quest, giver, vendor, way
  between levels, well or drop, water, dragon seal, you.
- *Pins and search.* One tap drops a single pin the waypoint follows. A
  "Find a place" search lists every discovered place and tracks it.
- *The tracked step is routed.* The plan draws the walked route as a
  dotted ink line, and the tracker reads like "212 m by route · up the
  Coin Well stair". On another level, the line names the crossing to
  take and the level you arrive on.
- *The minimap shows danger and height.* Well edges and water are
  red-ink hatching; a marker on another level shows an up or down arrow
  instead of sitting on the rim; the next 60 m of route is dotted.
- *Edges that hold.* Wherever a street, bridge or stair runs beside a
  well or the water it has a rail, lip or balustrade. The places meant
  for jumping (The Leap and any other dive point) keep a gap marked by
  a lantern or banner, so a jump-off never looks like an edge.

*Check:* the plan opens in one tap from the HUD; route distance on the
plan and the tracker agree within 5 %; from the square, search for Mr.
Ho and follow the route to him; from the Lantern Market, pin the Fort
Breach and follow the named crossing to the right level; a walk of
every street beside a well finds a rail or a marked jump-off along its
whole length.

**Source.** Signal Dunes R2, U7 8 (at the catalogue's best): "A
parchment Chart with contours, fog, a legend, region level bands, zoom,
search, pins, a service list, every discovery listed and the tracked
goal routed ('318 m by route · Join the marked Bone Road'); Brask was
found by search and its route used round a walled approach"; media
`hud/map-p.jpg`. Nalati R2's drawn roads and water show hazards on the
map. The rails are the catalogue's outside bar for W10: roads that lead
and edges that hold.

### 2. The Courier's radio and a HUD that rests

Lifts: U10 4 → 7 (with fix 9), U3 4 → 6 (with fix 10), U11 5 → 7 (with
fix 12), U5 6 → 7, U2 5 → 7, M4 6 → 7 (with fix 9), M1 (with borrow 5).

**Build.** Givers already call the Courier on the radio. Make the radio
the one place where talk, loot and news live, and let the screen rest.

- *A radio icon with a badge.* A small radio by the minimap shows an
  unread count. Opened, it is a channel in ink and gold: givers' calls,
  ward bulletins when a happening starts, other couriers' chatter
  (borrow 5), and Loot and Combat tabs. Four to six one-tap replies
  ("Any work?", "Trouble nearby?", "Where to?", "Thanks") each get an
  answer that does something: a map pin, a bounty named, a happening's
  place.
- *The shop opens straight from the vendor,* with owned against offered
  beside price and count, a Buy Back tab, and Buy, Sell and Buy Back in
  fixed places on portrait.
- *The HUD rests.* Out of a fight, health, XP and the level badge fade
  3 s after the last change and health returns the moment a fight
  starts. The tracker shrinks to one chip (step and count) under the
  minimap and opens for 4 s when the step changes; a happening may use
  the chip and hand it back. The six-line loot feed leaves the screen:
  only rare and better drops toast, the rest go to the Loot tab. One
  toast slot, held 2.5 s.
- *Hints come once.* The first time the hook, the umbrella, the
  freefall, the dodge, the crossbow and the Dragon Line matter, one
  toast says it in player words, in the current input's terms, and the
  world marks where: the hook lesson rings the nearest anchor. Each
  shows once, across Continue, then lives in a Lessons page of the
  quest log, with the touch paragraph moved there from settings.
- *Desktop gets a full HUD:* the radio docks bottom left as a small log
  with its tabs; a target frame at top centre shows the locked enemy's
  name, level and next move; the hotbar shows cooldowns.
- *A loading screen worth looking at:* a ruled-line cutaway of the
  Stack, one short line about the city, and named progress stages tied
  to real work.

*Check:* on the square for 5 s, only the minimap, the chip, the radio,
the menu and the thumbs show, and nothing but prompts sits between 30
and 70 % of the width and 22 and 75 % of the height; in a fight, one
toast at a time; on a fresh 15-minute run each hint logs exactly once;
the badge lights in the first minute and a reply drops a pin you can
follow; sell then buy back one stack with purse and bag agreeing, also
while a quest is ready to turn in; a cold boot shows the cutaway and
named stages; at 402 × 874, 874 × 402 and 1440 × 900 nothing overlaps.

**Source.** Signal Dunes R2, U10 7 (at the catalogue's best): "Chat is
an unread badge on the menu, opening a Road Channel with reports,
companions, a combat log and six one-tap replies (one gave a useful
gate pin); the shop buys, sells and buys back in a tap with a legible
comparison"; its U5 8: "a log and a target frame with con level"; its
U2 8: "location art behind a lore line, a 'trace the sand' toy and
named tasks"; media `hud/exploring-p.jpg`. The fade rule is Mossgate
R3, U3 7, the catalogue's best: "HP and the large tracker fade in quiet
legs and HP comes up in combat; an event can take over the next-step
slot". Avoid Signal Dunes' own faults: a badge that doesn't say it is
chat, and captions crowding the middle in fights.

### 3. Streets that hold up all the way round

Lifts: P3 5 → 7, P2 5 → 7 (with fixes 5, 8, 10), P1 6 → 7, G2 6 → 7,
G3 6 → 7, G4 5 → 6 (with fix 8).

**Build.** The landmarks are finished; the streets between them, seen
from the side, the back and below, are not.

- *Eighteen places finished.* On each of the nine levels take two
  places the main route passes: the approach and the landing seen from
  the level above or below. Start with Rat Alley, the Porcelain
  Barracks, the Sump, the station and the Crown. Turn the camera a full
  circle at six headings at each, and finish every face seen: no bare
  window-textured box backs, no blank slabs (the Barracks wall, the
  purple block behind the desktop title), the undersides of the street
  above dressed with pipes, cables, drying lines and lantern strings.
- *Walls with a build rhythm.* Bare walls, decks and undersides get
  courses, brackets, drains, repairs or layered signs in each
  district's own material, so a back lane looks made, not tinted.
- *Things sit on the ground.* The Courier, enemies and nearby props get
  soft contact shadows. Keep lantern bloom below the point it eats
  faces or blows out the top of the frame, and in the Sump light the
  walkways' edges so they read against the black water.
- *Every road frames a landmark.* From each place, a next landmark
  (a well, the pagoda, a red bridge) sits in view.

Keep the walking, grapple and camera clearances intact while dressing.

*Check:* eighteen six-frame orbit sheets, one per place, show no bare
back, slab or blank underside, and each frames a landmark; repeat the
Sump and Crown sheets in rain; standing still, the Courier and a nearby
enemy each show a shadow on the paving.

**Source.** Signal Dunes R2, P3 7 (at the catalogue's best): "Six-way
orbits at the Salt Road gate and in Wormgrave hold, with dunes and
mesas on every side"; sheet `O/frames/orbit-montage.jpg`. Its G2 and G3
(G3 8 with Brasscap R2 and Cratefall R3: "Shadows seat props and the
hero on the ground"). Framing is the catalogue's outside bar for G4:
from every road a framed view with a landmark in it, holding in a 360°
orbit. The amount (two places a level) is this brief's, since Signal
Dunes orbited only two sites.

### 4. Every blow announced

Lifts: A5 6 → 7, A4 6 → 7, M7 5 → 7 (with fixes 7, 8), W5 7 → 8 (with
fixes 2, 8).

**Build.** Once the budget holds (fix 7), make each attack readable
before it lands.

- *A tell for every heavy blow.* Any attack that takes 10 % or more of
  the Courier's health winds up for at least 0.5 s in three beats,
  anticipation, impact, recovery, with three signs: a pose (the rat's
  club raised, the gunner shouldering and sighting, the caster
  gathering and holding, the Rat King planting before the sweep), a
  cinnabar ink mark on the ground where it lands, and a short caption
  with its name and side: "Visor gunner takes aim · behind".
- *A shape for every role.* In each of the six bands, melee, ranged and
  casting enemies read apart by outline and ready pose at phone size,
  and each band's rare or elite has one physical piece of its own (a
  crest, a banner pole, a second weapon) visible with its plate hidden.
- *Elites ask for an answer.* Each named elite has one move a player
  must answer one way (a whistle that calls rats unless the hook yanks
  him off his crate), never just a bigger body.
- *The dragon gathers.* Its coil visibly gathers before a lunge and
  settles at the pearl opening.
- *A death says why.* The death card names the attacker and the move in
  one line.

*Check:* the bot log shows a tell of 0.5 s or more before every hit
that takes 10 % of health; from portrait wind-up frames with plates
hidden, a player names the threat and the dodge side in every band;
one mixed pack per band and the Crown played by hand, punishing the
pearl after dodging each major attack; the cues stay readable with two
attackers committed.

**Source.** Signal Dunes R2, A5 7 (at the catalogue's best): "Attacks
are telegraphed and named: the skitter bite, the jackal's crouch to
leap, the strider windup, Rusk's pass and the Cantor's raised hand
before its beam and baton sweep each have their own anticipation, and
the captions agree with the pose"; media `hud/target-frame-p.jpg`.
Cratefall R3, M7 7, the only room at 7: "elites and the Titan each ask
for a specific answer", with the cap and edge arc already in fix 7; its
A4 8: "Every family has its own silhouette". Avoid Signal Dunes' own
M7 fault, three attackers at minute 3.

### 5. A city at work

Lifts: A7 5 → 7, A6 5 → 6, M1 5 → 7 (with borrow 2), W8 5 → 6, W9 (with
borrow 1).

**Build.** The Stack should feel like the biggest city ever built,
full of people with somewhere to be. Today named people stand fixed at
their posts.

- *Rounds.* The square's named people, and at least two named givers
  on every other level, walk a round of two or three posts on a 3 to 5
  minute loop: Granny Mei from her counter to a bun stall to the
  banyan, Lam on a short patrol from the arch. Talk and trade work at
  every post; with a step open they hold at their main post, and the
  plan shows where they are.
- *Talk with the hands.* Each line plays one of at least six gestures
  (nod, point, bow, fold arms, wave off, wipe the counter) with the head
  turned to the Courier; a hand-in plays a reaction.
- *They react.* Within 15 m of a fight bystanders crouch, run for a
  doorway or shout; Priest Shek backs away from a brawl at his altar;
  stall keepers pull shutters in a Blackout.
- *Faces you can tell apart.* Lam, Mei, Wong, Ho and Shek get distinct
  profiles, finished faces for the dialogue close-up, and one
  silhouette piece each (a hat, a cane, an apron, a satchel, a staff)
  that reads at 20 m.
- *Other couriers.* Eight to twelve named couriers, each with a level
  and a weapon ("Ah-Fei, 7 · rope dart"), work the city: fighting a
  pack, riding the monorail, gliding down a well, queuing at Mei's.
  The radio lists "Couriers nearby" with what each is doing, and they
  speak on it: a congratulation on a level-up, a warning when a
  happening starts, a tip.
- *Chalk notes.* Each level has one chalk note left by a courier at a
  vista, and it points at a real cache or scroll off the route ("Ah-Fei
  was here: the north rail hides a box").

*Check:* on the square for 5 minutes at least four named people change
post; every dialogue line has a gesture; a fight beside a named NPC
makes them react; the five givers are named correctly with plates
hidden; a 2-minute walk on any level passes another courier doing
something; the nearby list shows at least three with level and
activity; each chalk note leads to a find within 60 s.

**Source.** Signal Dunes R2, A7 7 (at the catalogue's best): "Tamsin
and the specialists gesture through dialogue; walkers move between jobs
(refilling, watching the road)"; media `features/market-life-d.jpg`.
Driftwood R2 (clean room), M1 8, the catalogue's best: "A 'Crew nearby'
list of named sailors with levels and classes ... Zone chat says grats
on your level, warns of storms". Brasscap R2, A6 7: "Fitch's apron and
Kessler's hat and porch posture name their roles before the plate
does". The note that points at a find is Pine Hollow R2, W8 8: "The
hints point at real places". Avoid Signal Dunes' fault of bystanders
who all repeat the same turns.

## 3. Projected scores

After the twelve fixes and the five borrows. Only rows that change are
listed; every other row keeps its review score.

| Row | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G2  |   6 |     7 | Backs, undersides, wall rhythm (3)          |
| G3  |   6 |     7 | Contact shadows, bloom capped, Sump lit (3) |
| G4  |   5 |     6 | Camera out of walls (fix 8), landmarks (3)  |
| W5  |   7 |     8 | Crown retry (fix 2), camera, tells (4)      |
| W8  |   5 |     6 | Chalk notes lead to finds (5)               |
| W9  |   6 |     7 | No waypoint falls; couriers, rounds (1, 5)  |
| W10 |   4 |     6 | Routed waypoint, buried steps freed, rails  |
| M1  |   5 |     7 | Couriers, rounds, radio chatter (2, 5)      |
| M4  |   6 |     7 | Talk and trade by choice, chat replies      |
| M7  |   5 |     7 | One budget, edge arcs (fix 7), tells (4)    |
| M9  |   6 |     7 | Desktop aim toggle (fix 11)                 |
| A4  |   6 |     7 | A shape per role, elites by outline (4)     |
| A5  |   6 |     7 | Three-beat, named, sided wind-ups (4)       |
| A6  |   5 |     6 | Faces and a silhouette piece per giver (5)  |
| A7  |   5 |     7 | Rounds, gestures, reactions (5)             |
| U2  |   5 |     7 | Cutaway, a city line, named stages (2)      |
| U3  |   4 |     6 | HUD rests, one toast, no collisions (2)     |
| U5  |   6 |     7 | Docked log, target frame, cooldowns (2)     |
| U6  |   7 |     8 | Danger edges and height on the minimap (1)  |
| U7  |   5 |     7 | Plan per level, fog, legend, search (1)     |
| U10 |   4 |     7 | Radio with badge and replies, buyback (2)   |
| U11 |   5 |     7 | Hints once; no dead prompt (2, fix 12)      |
| P1  |   6 |     7 | Barracks wall, title block finished (3)     |
| P2  |   5 |     7 | Camera, ghosting, Ho, HUD fixed; backs (3)  |
| P3  |   5 |     7 | Eighteen orbits finished (3)                |
| P4  |   4 |     6 | Tap, Ho, camera, snags, kill credit (fixes) |
| P5  |   6 |     7 | Dragon, Fort Breach, kills, turn-ins        |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 6.50 |  7.00 |
| W        | 6.92 |  7.33 |
| M        | 6.25 |  6.75 |
| A        | 6.00 |  6.63 |
| U        | 5.70 |  7.00 |
| P        | 5.50 |  6.83 |
| Overall  | 6.14 |  6.92 |

G, W and U reach 7. M, A and P do not, and saying so is the honest
call: M still lacks an economy sink, a felt power curve and a world
clock (M5, M6, M11); A still has a box-built hero, recoloured rigs
inside an archetype and a dragon of stacked boxes up close (A1, A8);
P4 needs props and bodies that react. U4 and P6 stay `?` until someone
plays on a real iPhone.

## 4. Not this round

- **An economy sink and reasons to return (M5 6, M6 6, M11 6):** all
  upgrades cost about 35k 文 while runs end on 75k to 137k; late
  commissions, a first-session upgrade that shows, and a meta clock
  are the next M lift.
- **Secrets the journal tracks (W8):** beyond the chalk notes, rumours
  that name places and a journal count for the 36 caches, 20 scrolls
  and 16 chests, after checking each is reachable.
- **Hero and dragon detail (A1 6, A8 6):** the Courier's face and
  hands, earned gear shown on the body, and the dragon's close plates.
- **A companion creature (A8, W8):** a paper carp or kite that points
  at finds.
- **Con colours and grey givers (M2 7):** already at 7; still missing.
- **Happenings with a fail branch seen from afar (W11 7):** already
  at 7.
- **Stair pace (M8 7) and music by place (M10 7):** at 7.
- **Real phone (U4 ?, P6 ?):** touch, safe areas, frame rate and the
  560 MB memory are unmeasured.
- **No new dungeons, weapons or traversal toys; no real multiplayer.**

## 5. Where the drafts differed

The two drafts agreed on four of the five themes (the map, the HUD and
radio, readable enemy attacks, people at work) and on street finish;
they split them differently.

- **Fix-first.** Codex listed four fixes the Opus draft did not
  (camera, talk and trade, the mixed-fight budget, HUD collisions);
  Opus listed one Codex did not (the dead "Call the Dragon Line"
  prompt). All five are supported by the review (G4, P2, M4, M7, U3, U4
  and U11 notes, gaps 2 and 5), so all are kept: twelve in all. The
  camera and the budget were borrows in the Opus draft; they are
  existing systems that misbehave, so they moved to fix-first and the
  borrows keep only the new work (framing, and named tells).
- **The dragon retry.** Opus allowed a small heal in place or a full
  reset; Codex chose full health, phase one, adds cleared. Kept the
  Codex rule: one clear answer for the builder.
- **Codex's "Make the detour pay and give a reason to return"** (W8,
  W9, M5, M6, M11) is dropped. It lifts W, already 6.92, and M rows
  at 6, while the weakest categories are P, U and A. Its cheapest part,
  a note that points at a real find, joins borrow 5; the economy sink
  and return hooks are first under Not this round.
- **The map and the HUD.** Codex joined them in one borrow; Opus split
  map from radio. Kept Opus's split, because each alone is a
  two-point lift on a U row, and moved Codex's loading screen (U2),
  shop buyback and cooldowns into the radio borrow.
- **Street finish.** Opus tied it to the camera; Codex to contact
  shadows and wall rhythm. Kept Codex's finish pass with Opus's
  eighteen-place orbit amount; the camera went to fix 8.
- **Enemy shapes.** Codex wanted silhouettes per role and dragon gather
  poses; Opus wanted named captions and elite answers. Joined in
  borrow 4.
- **Faces.** Codex added the Courier's face and earned gear (A1); left
  for later so borrow 5 stays on the weaker A6 and A7.
- **Projection.** Opus projected 6.72 and Codex 7.06; this set,
  recomputed, is 6.92.

```json
{"room": "Nine Dragon Stack", "slug": "nine-dragon", "author": "merged",
 "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
 "fix_first": ["Waypoint follows walkable ground, first one at Lam",
               "Dragon resets health, phase and adds once per death",
               "Rat Alley wall tap out of the wall, alley anchors",
               "Fort Breach interact takes the door, not the dock",
               "Mr. Ho at an open counter",
               "No kills or XP while only falling or climbing",
               "Every attack under one two-attacker budget, edge arcs",
               "Camera never inside walls; lanes clear of snags",
               "Talk, trade and turn-in by choice",
               "One alert slot and one fire button",
               "Desktop right-click aim is a toggle",
               "No Call the Dragon Line prompt before it works"],
 "borrows": [{"title": "Routes, not bearings: a plan of every street, and the way there",
              "criteria": ["U7", "U6", "W10", "W9"],
              "source": "Signal Dunes R2; Nalati R2; outside"},
             {"title": "The Courier's radio and a HUD that rests",
              "criteria": ["U10", "U3", "U11", "U5", "U2", "M4"],
              "source": "Signal Dunes R2; Mossgate R3"},
             {"title": "Streets that hold up all the way round",
              "criteria": ["P3", "P2", "P1", "G2", "G3", "G4"],
              "source": "Signal Dunes R2; outside"},
             {"title": "Every blow announced",
              "criteria": ["A5", "A4", "M7", "W5"],
              "source": "Signal Dunes R2; Cratefall R3"},
             {"title": "A city at work",
              "criteria": ["A7", "A6", "M1", "W8"],
              "source": "Signal Dunes R2; Driftwood R2 (clean room)"}],
 "projected": {"G": 7.0, "W": 7.33, "M": 6.75, "A": 6.63, "U": 7.0,
               "P": 6.83}}
```
