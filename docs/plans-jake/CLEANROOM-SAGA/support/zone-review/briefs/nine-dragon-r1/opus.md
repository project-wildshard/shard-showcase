# Round-1 brief: Nine Dragon Stack (opus draft)

> Written by: Claude (Opus 5.5), the opus writer

- **Room:** Nine Dragon Stack (九龍疊城), slug `nine-dragon`
- **Repo:** `~/projects/game-demos/nine-dragon-clean-room`
- **Review SHA:** `344f9b5a3eadb1b6d6299730e476e523cfd19308` (merged
  review of 2026-12-01). The room is now at `ac07246`; the commits
  since add media, docs and save-file fixes (a loaded game starts on
  open ground, an Unstuck button, a no-progress watch), not game
  changes, so the review still describes what a player meets.
- **Author:** opus
- **Date:** 2026-12-08

| Category | Score | ? |
|----------|------:|--:|
| G Graphics | 6.50 | 0 |
| W Zone, content, world | 6.92 | 0 |
| M Fun MMO | 6.25 | 0 |
| A Animated, detailed | 6.00 | 0 |
| U UI and HUD | 5.70 | 1 |
| P Polished, no slop | 5.50 | 1 |
| **Overall** | **6.14** | 2 |

**Weakest categories:** P (5.50), U (5.70), A (6.00), then M (6.25).
Every category is under 7. The rows under 5 are W10 (4), U3 (4),
U10 (4) and P4 (4); at 5 are G4, W8, M1, M7, A6, A7, U2, U7, U11, P2
and P3.

The room's art, breadth and signature dive are already there (G5,
W2–W4, W7, W12 at 8). What holds it down is how it plays between the
set pieces: the waypoint, the camera, fights that pile up, and a HUD
and map that do not help. The fix-first list takes the broken parts;
the five borrows take the rest of the weakest rows.

## Fix first

Everything here is broken today and comes before any new work. No
criterion scored 0–2; these are the broken mechanics, each with the
check that shows it is fixed.

1. **The waypoint walks the Courier off ledges and into the black
   water.** It points in a straight line, so following it walks off
   the Coin Well rim, off the Throat's rim from the Lantern Market down
   to the Sump, into the Sump's black water, and at solid shopfronts on
   the way to Rat Alley and the pawnshop. Route it along walkable
   ground: streets, bridges, stairs, lifts and rides, and when the
   target is on another level, point first at the stair, lift or ride
   that gets there. **Check:** from a fresh save, follow only the
   waypoint by hand from Nine Dragon Square to Rat Alley, the
   pawnshop, the Heart Pavilion, the Seer's bowl and one Sump
   objective: no falls, no touch of the black water, and never more
   than 5 s facing a wall with the target behind it.
2. **A death on the Crown leaves the dragon at full health in phase
   two.** While the Courier lies dead the dragon keeps healing, so it
   comes back to full while it stays in its second phase, and the
   revived Courier then dropped 19 m below the Crown checkpoint. Reset
   the dragon's health and its phase together on a death, stop any
   healing while the Courier is dead, and respawn on solid ground at
   the checkpoint. **Check:** die to the dragon in phase two with its
   bar under half: on respawn the bar is full, the phase-one banner
   shows, and the Courier stands within 1 m of the checkpoint's
   height; repeat three times with the same result.
3. **The Rat Alley wall tap is buried in a solid wall.** A required
   quest step sits inside a facade with no grapple anchor in view from
   inside the alley, and players fumble for a minute. Move the tap onto
   an open face, and hang two or three anchors on the alley's fire
   escapes. **Check:** from the alley floor, two or more anchors light
   within 10 s of looking around, and a first-time player rips the tap
   within 30 s of reaching the alley.
4. **The Fort Breach door loses its interact to a Dragon Line dock.**
   Pressing interact at the quest door calls the dock instead and flies
   the Courier 270 m away. Give the door and the dock separate spots at
   least 4 m apart, and name what each prompt opens. **Check:** ten
   presses at the door open the door ten times; the dock prompt only
   shows at the dock.
5. **Mr. Ho the pawnbroker stands behind solid frontage.** His
   nameplate shows through the wall from both street approaches, and
   he cannot be reached. Open his shopfront to the street. **Check:**
   from the square, the waypoint brings the Courier face to face with
   Ho in under 60 s, and nothing solid stands between the camera and
   him while talking.
6. **Kills and experience arrive while the Courier is only falling or
   climbing.** Enemies left on a level the Courier has passed through
   die as falls and pay out. Only pay for a kill the Courier made: a
   foe that dies without a hit from the Courier in the last few
   seconds pays nothing and counts for nothing. **Check:** dive from
   The Leap to the Sump, then climb one full stair flight: experience
   and the kill count are unchanged.
7. **The camera sits inside walls in narrow lanes.** It hid both the
   Courier and Rat King Lo in the elite fight, sits behind poles in
   dialogue and under the pavilion roof, a station lamp eats a third
   of the monorail frame, and near enemies ghost white over the bottom
   of the frame. Pull the camera in before any wall, roof or pole, keep
   the Courier and the current target both in frame in a fight, and
   fade near enemies cleanly rather than to a white ghost. **Check:**
   fight Rat King Lo in Rat Alley and one pack in each of three narrow
   lanes for 60 s each: the Courier and the target are on screen in
   every captured frame, and no frame shows the inside of a wall or a
   white ghost.
8. **On desktop, right-click aim is a hold.** Aiming the crossbow ends
   as soon as the button is released. Make it a toggle: one right click
   enters first-person aim, the next leaves it. **Check:** click once
   and release: aim stays on; click again: it returns to third person.
9. **Dialogue and prompts that grab the walk.** Dialogue pops up
   mid-walk and blocks movement until dismissed, some turn-ins fire
   before the player reaches the choice, and "Call the Dragon Line" can
   show while the line is still asleep. Open dialogue only on the
   player's interact, wait for the choice before paying out, and show a
   system's prompt only once it works. **Check:** walk past every hub
   giver without pressing interact: no dialogue opens; a turn-in with a
   choice pays only after the choice; no Dragon Line prompt before the
   line wakes.

## Five borrows, ranked

### 1. The gangs take turns: fair fights with warnings

Lifts **M7 5 → 7**, **A5 6 → 7** (and steadies W5, M12).

**Build:** The Stack's gangs take turns on the Courier. At any moment
no more than two foes may be mid-attack on the Courier, and that
counts everything: club and blade swings, Neon Visor gunners, monk and
priest casters, thrown blades, elites, and the dragon's adds. The rest
wait in ways a player can read: a gunner lowers the barrel and
side-steps, a caster holds the talisman to the chest, a rat circles
banging its club on the paving. The dragon counts as one; while it
fights, at most one add attacks at a time.

- Every attack that can take more than a tenth of the Courier's health
  winds up for at least half a second, with its own pose and a
  cinnabar ink mark on the ground (a ring, a line or a cone) under
  where it will land.
- Any attacker out of view draws a cinnabar brush-stroke arc at the
  screen edge on its side at least half a second before its hit lands.
- A pull brings only the pack hit, never the next pack along the
  street: the first strike on the Crown wakes at most four foes, not
  eight.

**Check:** a bot logs every attack start in one fight per band (levels
1–3 to 16–18), at the Red Pole Den, at the Storm Temple, on the Crown
and against the dragon. Never more than two attacks in progress at
once (the dragon plus at most one add); every hit over a tenth of the
Courier's health came after a wind-up of 0.5 s or more; every hit from
an off-screen attacker came after the edge arc. On the Rain Well
stair, no health is lost without an attacker on screen or an edge
warning first.

**Source:** Cratefall R3 (M7 7, the only room at 7; A5 7). The merged
review: "the game lets one band-1 camp robot and at most two outdoor
robots attack at once (bosses aside) ... Orange and red ground rings
telegraph attacks, a red edge arc warns of off-screen hits". Its media
`~/projects/game-demos/showcase-zone-clean-room/docs/media/combat/README.md`,
"A telegraph: red means leave": red floor shapes, a wind-up pose per
attack, the shortest 0.5 s. This room's own gap: the melee token
budget of two exists, but ranged, cast, elite and boss attacks bypass
it (eight on the Crown, 902 HP to 0 in about 3 s).

### 2. A map of every street: nine drawn plans

Lifts **U7 5 → 7**, **W10 5 → 6** (after fix-first 1), and helps W1,
U9.

**Build:** Keep the map's column of nine levels, and make each level
open into its own drawn plan, an ink map of that street seen from
above in the same brush and paper as the menus.

- On each plan: streets and plazas, wells drawn as dark shafts with
  their rims marked (railed or open), the black water hatched as
  danger, and every stair, lift, monorail stop, cable car and Dragon
  Line dock.
- Pins on every named place (46 across the Stack, at least five per
  level), every giver, vendor, the bounty wall, and the tracked target
  with its route drawn as a dotted line along walkable ground, through
  the stair or lift when the target is on another level.
- Fog over blocks the Courier has not walked, cleared as they walk; a
  legend; pinch and wheel zoom; the level's band and the count of
  seals and finds found on that level.
- The minimap draws well rims and open water edges in cinnabar, and a
  pin for a target on another level carries an up or down arrow.

**Check:** on each of the nine levels the plan opens with its legend,
at least five pins and fog that clears as the Courier walks. Shown
only the map, a tester names the route from the square to Rat Alley
and to Mr. Ho correctly. Standing at the Coin Well, the minimap shows
its rim.

**Source:** Mossgate R3 (U7 8, the only room above 7): "A drawn map
with hills and under-hills layers, an index of countries with levels
and fires lit, pins, fog on unwalked countries, a legend and zoom:
enough to plan a route at zone scale". Its media
`~/projects/game-demos/mossgate-clean-room/docs/media/hud/README.md`,
"The map of the hills" and "The map under the hills": one map per
layer, an index of places with levels down the side, the legend along
the bottom. Mossgate has two layers; this room needs nine, so the
level column is the index.

### 3. Other couriers on the Stack, and street chatter

Lifts **M1 5 → 7**, **U10 4 → 6**, **M4 6 → 7**, **A7 5 → 6**.

**Build:** The Courier is not the only one working the Stack.

- **Other couriers and freelancers**, simulated: three to six in view
  near the Courier on any level, each with a two-language name plate,
  a level near the street's band and a title. They do things you can
  watch: fight a pack in their band, ride the monorail roof, wait for
  the cable car, run toward a happening, rest at a noodle stall. They
  never take the Courier's kills or loot.
- **Street chatter** behind a chat icon with an unread badge; on the
  phone it is never a permanent pane, on desktop a small pane that
  folds away. Its lines come from those couriers and are tied to what
  is really happening: a happening starting ("Visors on the Rain Well
  stair, two minutes"), the Courier's level-up (congratulations), a
  typhoon warning on the Crown, a rumour, a joke about the stairs. No
  line repeats within 15 minutes. Four to six quick replies (a bow, "On
  my way", "Thanks", "Where?") each get an answer within a few seconds.
- **A Nearby list** in the chat panel: names, levels and what each is
  doing.
- **Named people on rounds:** Granny Mei, Sergeant Lam, Clerk Wong,
  Keeper Tam and the other hub givers each walk a short round between
  two or three spots every few minutes and come back. They step back
  from a fight within 10 m (Priest Shek ducks behind his altar in the
  Blackout), and in a talk they use at least three gestures that
  change with the lines.

**Check:** five minutes on the square shows at least three other
couriers moving with purpose. Over a 15-minute session the badge
lights at least three times, each line tied to something that
happened, and every quick reply is answered. The Nearby list shows
three or more names. Over ten minutes each named giver is seen at two
different spots, and Shek reacts when the Blackout fight starts.

**Source:** Driftwood R2 clean room (M1 8, the best in the catalogue):
"A 'Crew nearby' list of named sailors with levels and classes ...
doing things ... Zone chat says grats on your level, warns of storms,
points out a shiny jelly and jokes", and its U10 7: "Chat is an icon
with an unread badge in touch mode, with six quick replies that get
answered". The shape in media is in Cratefall R3's
`~/projects/game-demos/showcase-zone-clean-room/docs/media/features/README.md`,
"Simulated adventurers" (they "fight, travel and chat ... they never
join the player's party or touch their fights or loot") and "Zone
chat" (tabs, quick replies and emotes). NPCs on rounds and reacting:
Mossgate R3 A7 7 ("Travellers walk through the yard and queue at
shops ... Wren and Teasel change expression and pose at hand-ins").

### 4. Every find has a whisper

Lifts **W8 5 → 7**, **W9 6 → 7** (and gives M11 a return reason).

**Build:** The Stack already hides 20 scrolls, 36 caches, 16 chests,
nine dragon seals and tile sets; make the city point at them.

- **Rumours:** the people of each level give two or three rumours (at
  least 18 in the Stack), each naming a real landmark: "the mahjong
  parlour's back stair, under the third lantern", "where the cable car
  shudders over the Foundry stacks". A rumour comes from talk, a
  bounty notice, a radio call or a courier in the chatter.
- **The Rumours page** in the quest log keeps each one with its level
  and place, and a rumour can be tracked like a quest step.
- **A find you can see:** each hidden thing has its own faint gold ink
  glint, seen from about 20 m, and its own prompt.
- **A find pays twice:** once when found (cash, materials, a scroll's
  story), and again when it completes a level's set or a bounty
  ("Lantern Market caches 4/4" pays a charm, an umbrella cloth or a
  title).
- **A collection page** per level counts scrolls, caches, chests,
  seals and tiles found against the total.

**Check:** on a fresh save, the first rumour arrives before 5:00 of
play, and following it finds the cache within 3 minutes. A walking
bot, with no warps, reaches every scroll, cache and chest, and
records the detour from the nearest street or stair (90 s at most for
each). In a 15-minute hand session the quiet stretch after the first
dive holds at least one rumour or find.

**Source:** Pine Hollow R2 clean room (W8 8, the best): "The hints
point at real places: Bess's rumour names one, the journal records
it, and the Smuggler's Crate has its own prompt ... The find paid 40
silver, a recipe and a level, then counted for a daily contract at the
board, so it paid twice. The journal tracks lore 0/27, caches 0/24 and
trophies 0/35". Its media
`~/projects/game-demos/pine-hollow-clean-room/docs/media/hud/README.md`,
"The journal": lore sets counted 0 of 27 beside caches and puzzles;
and `docs/media/features/README.md`, "A collectible: a journal page":
lore sets of eight, each paying a charm when finished.

### 5. A quiet HUD that teaches once

Lifts **U3 4 → 6**, **U11 5 → 7** (and P2 with fix-first 7).

**Build:** The street belongs to the city; the HUD speaks only when
something changes.

- **At rest:** the menu glyph, the minimap with the level's name, one
  objective line, the waypoint and the thumb buttons. Health,
  experience and level are hidden out of a fight; health comes up on
  a hit or a pull and fades 4 s after the last foe drops; experience
  shows for 3 s when it changes.
- **The tracker** shows the full card when a step changes and folds to
  one line (quest and next step) after 6 s; folded, it takes no more
  than a tenth of a portrait screen's height.
- **One toast slot,** 2.5 s each, queued, never stacked: a repeat of
  the same line inside 10 s counts up ("The black water bites ×3")
  instead of stacking. The level-up banner waits its turn.
- **Loot lines:** three at most, each gone in 3 s, kept out of the
  middle of the screen (30–70 % of the width, 22–75 % of the height).
- **The crossbow drawn** keeps to seven thumb buttons or fewer: reload
  on its own when empty, the off-hand fire into the quick menu.
- **Hints once:** a first-time coach line, once per save and in the
  words of the device in use, for the grapple (it rings the first
  anchor in view), the umbrella (on the first fall over 10 m: hold jump
  to open), the dodge (on the first ground mark), crossbow aim, the
  map, and the Dragon Line when it wakes. The settings page loses its
  paragraph of touch instructions.

**Check:** a two-minute walk with no fight shows no health, experience
or level, and the folded tracker; a fight brings health back and it is
gone 4 s after. A 15-minute session log shows each coach hint once, no
two toasts on screen at once, and no loot line in the middle box.
Drawing the crossbow on the phone shows seven thumb buttons or fewer.

**Source:** Mossgate R3 (U3 7, the only room at 7): "At rest only the
book, tracker, minimap and thumbs; HP and the large tracker fade in
quiet legs and HP comes up in combat"; its media
`~/projects/game-demos/mossgate-clean-room/docs/media/hud/README.md`,
"Walking into the Hollow": "health, experience and acorns come up only
in a fight or when they change". Hints once: Brasscap R2 (U11 7):
"Coach hints appear once, when they matter", and Cratefall R3: "Each
tip ... appeared once, near the action that needed it, in player
terms". The seven-button budget and the open middle are the rubric's
own HUD anchors.

## Projected scores

After the fix-first list and the five borrows. Unchanged rows keep
the review's score.

| Id  | Now | After | Why                                          |
|-----|----:|------:|----------------------------------------------|
| G4  |   5 |     6 | Fix 7: camera out of walls, no white ghost   |
| W8  |   5 |     7 | Borrow 4: rumours, glints, pays twice        |
| W9  |   6 |     7 | Borrow 4 fills the quiet stretch; fix 1 ends |
|     |     |       | the accidental falls                         |
| W10 |   4 |     6 | Fix 1 routed waypoint, fixes 3–5; borrow 2   |
| M1  |   5 |     7 | Borrow 3: couriers, chatter, rounds          |
| M4  |   6 |     7 | Borrow 3 chat; fix 9 dialogue on interact    |
| M7  |   5 |     7 | Borrow 1: two attackers, tells, edge arcs    |
| M9  |   6 |     7 | Fix 8: right-click toggle                    |
| M12 |   7 |     8 | The review's "yes, if it fixes navigation    |
|     |     |       | and fights": fixes 1, 2, 7 and borrow 1      |
| A5  |   6 |     7 | Borrow 1: wind-up poses, waiting behaviour   |
| A7  |   5 |     6 | Borrow 3: routines, reactions, gestures      |
| U3  |   4 |     6 | Borrow 5: quiet HUD, one toast slot          |
| U7  |   5 |     7 | Borrow 2: nine drawn plans, fog, legend      |
| U10 |   4 |     6 | Borrow 3: chat icon, badge, quick replies    |
| U11 |   5 |     7 | Borrow 5: hints once; fix 9 asleep prompts   |
| P2  |   5 |     6 | Fix 7, borrow 5: camera, ghosting, banners   |
| P4  |   4 |     5 | Fixes 3, 5, 6, 7: colliders, kills, camera   |
| P5  |   6 |     7 | Fixes 2 and 4: Crown retry, Fort Breach      |

| Category | Now | After |
|----------|----:|------:|
| G | 6.50 | 6.67 |
| W | 6.92 | 7.33 |
| M | 6.25 | 6.83 |
| A | 6.00 | 6.25 |
| U | 5.70 | 6.50 |
| P | 5.50 | 6.00 |
| **Overall** | **6.14** | **6.60** |

U4 and P6 stay `?` until the room is played on a real iPhone.

## Not this round

- Cast shadows: there is no shadow pass at all, so the Courier and
  foes float on the paving (G3 6).
- An economy sink: upgrades cost about 35k 文 in all while runs end on
  75k to 137k (M5 6, M6 6).
- A detailed loading screen worth looking at: art, lore, a game while
  the ink dries (U2 5).
- Chunkier hero, enemy and NPC models with faces that hold up in the
  dialogue close-up; types inside an archetype are recolours (A1, A4,
  A6).
- Elites that soft-gate: Rat King Lo went down like the pack around
  him (W4 is 8, so not a borrow).
- A fail branch with a consequence and a beacon seen from afar for the
  happenings (W11 is 7).
- Day and night (always blue hour by design) and a meta clock (M11 6).
- Music by place rather than by mood, once someone has listened (M10).
- A desktop HUD fuller than a hotbar: buff row, target frame,
  cooldowns (U5 6).
- Bare slabs and window-textured box backs, and a formal 360° orbit
  of the wells and streets (P1 6, P3 5).
- A mount or a creature besides the dragon and the hornets (A8 6).
- Faster stairs: a flight takes 14 to 22 s per level (M8 7).

```json
{"room": "Nine Dragon", "slug": "nine-dragon", "author": "opus",
 "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
 "fix_first": ["Waypoint routed on walkable ground",
               "Crown death resets dragon health and phase together",
               "Rat Alley wall tap out of the wall, anchors in view",
               "Fort Breach door and Dragon Line dock apart",
               "Mr. Ho reachable from the street",
               "No kill or XP credit for falls",
               "Camera out of walls, no white ghost",
               "Desktop right-click aim is a toggle",
               "Dialogue and prompts only on interact and when awake"],
 "borrows": [{"title": "The gangs take turns: fair fights with warnings",
              "criteria": ["M7", "A5"], "source": "Cratefall R3"},
             {"title": "A map of every street: nine drawn plans",
              "criteria": ["U7", "W10"], "source": "Mossgate R3"},
             {"title": "Other couriers on the Stack, and street chatter",
              "criteria": ["M1", "U10", "M4", "A7"],
              "source": "Driftwood R2 (clean room)"},
             {"title": "Every find has a whisper",
              "criteria": ["W8", "W9"],
              "source": "Pine Hollow R2 (clean room)"},
             {"title": "A quiet HUD that teaches once",
              "criteria": ["U3", "U11"], "source": "Mossgate R3"}],
 "projected": {"G": 6.67, "W": 7.33, "M": 6.83, "A": 6.25, "U": 6.5,
               "P": 6.0}}
```
