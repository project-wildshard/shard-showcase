# Round-1 brief: Nine Dragon

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Nine Dragon Stack (九龍疊城), slug `nine-dragon`
- **Repo:** `~/projects/game-demos/nine-dragon-clean-room`
- **Review SHA:** `344f9b5a3eadb1b6d6299730e476e523cfd19308` (merged
  review of 2026-12-01). The room is now at `ac07246`: the 21 commits
  since add media, docs and save work (a loaded game starts on open
  ground, an Unstuck button, a no-progress watch, the black water
  returns you to a safe spot, the Crown checkpoint moved). The
  dragon's heal while the Courier is dead is unchanged, so the review
  still describes what a player meets; confirm each fix-first item
  before fixing it.
- **Author:** merged (from opus and codex)
- **Date:** 2026-12-08

| Category               | Score | ? |
|------------------------|------:|--:|
| G Graphics             |  6.50 | 0 |
| W Zone, content, world |  6.92 | 0 |
| M Fun MMO              |  6.25 | 0 |
| A Animated, detailed   |  6.00 | 0 |
| U UI and HUD           |  5.70 | 1 |
| P Polished, no slop    |  5.50 | 1 |
| **Overall**            |  6.14 | 2 |

**Weakest categories:** P (5.50), U (5.70), A (6.00), then M (6.25).
Every category is under 7. Rows under 5: W10, U3, U10 and P4 (all 4).
Rows at 5: G4, W8, M1, M7, A6, A7, U2, U7, U11, P2 and P3.

The art, the breadth and the signature dive are already there (G5,
W2–W4, W7, W12 at 8). What holds the room down is how it plays
between the set pieces: a waypoint that walks you off ledges, a
camera in the walls, fights that pile up, and a HUD and map that do
not help. The fix-first list takes the broken parts; the five borrows
take the rest of the weakest rows.

## Fix first

No criterion scored 0–2. These are the broken mechanics the review
found in play or confirmed, each with the check that shows it fixed.

1. **The waypoint walks the Courier off ledges and into the black
   water.** It is a straight bearing: the first one points at the
   square's centre, not at Sergeant Lam 30 m behind it; later ones
   lead off the Coin Well rim, off the Throat's rim from the Lantern
   Market to the Sump, into the Sump's black water, and at solid
   shopfronts on the way to Rat Alley and the pawnshop. Route it along
   walkable ground (streets, bridges, stairs, lifts, rides) to the
   reachable side of the target; when the target is on another level,
   point first at the stair, lift or ride that gets there. Rail or
   block every lethal well and water edge where a marked route runs
   beside it, and keep The Leap as a marked, deliberate launch.
   **Check:** from a fresh save, follow only the waypoint by hand from
   the square to Lam, Rat Alley and the pawnshop; from Taiping Ward to
   the Heart Pavilion; and from the Lantern Market to the Seer's bowl
   and Fort Breach. No falls, no touch of the black water, never more
   than 5 s facing a wall with the target behind it.
2. **A death on the Crown leaves the dragon at full health in phase
   two.** While the Courier lies dead the dragon keeps healing, so it
   climbs back to full while it stays in phase two, and the revived
   Courier dropped 19 m below the checkpoint. Reset the dragon's
   health, phase, adds and hazards together on a death, stop all
   healing while the Courier is dead, and respawn on solid ground at
   the checkpoint. **Check:** die in phase two with its bar under
   half, die in phase three, and die once by falling off the ring: each
   time the Courier stands within 1 m of the checkpoint's height, and
   on re-entry the bar is full and the phase-one banner shows, with bag
   and quest progress intact. Repeat once after Continue from a Crown
   save.
3. **The Rat Alley wall tap is buried in a solid wall, and the hook
   lesson marks no anchor.** A required step sits inside a facade with
   no grapple anchor in view from the alley floor, and players fumble
   for a minute; Granny Mei's lesson repeats a generic line without
   ringing a first anchor. Move the tap onto an open face with a clear
   place to stand, hang two or three anchors on the alley's fire
   escapes, and ring the first usable anchor at the lesson. **Check:**
   from the alley floor two or more anchors light within 10 s of
   looking around; a first-time player rips each tap within 30 s of
   reaching it, each counts once, and Rat King Lo arrives on the third.
4. **The Fort Breach door loses its interact to a Dragon Line dock**
   and flies the Courier 270 m away. Give the door and the dock their
   own spots at least 4 m apart and name what each prompt opens; before
   the line wakes, the dock prompt says what unlocks it, and "Call the
   Dragon Line" shows nowhere until it works. **Check:** ten presses at
   the door, on touch and desktop, open the door ten times; the dock
   prompt shows only at the dock.
5. **Mr. Ho the pawnbroker stands behind solid frontage** on both
   street approaches; his plate shows through the wall. Open his
   counter to the street. Where a vendor also gives a quest, keep the
   shop on offer while the quest is active. **Check:** from the square
   the waypoint brings the Courier face to face with Ho in under 60 s,
   a sale opens from either approach, and nothing solid stands between
   the camera and him while talking. At Granny Mei's counter, buy and
   sell while her quest is active.
6. **Kills and experience arrive while the Courier is only falling or
   climbing.** Foes left on a level the Courier has passed die as falls
   and pay out. Pay only for a kill the Courier made: a foe that dies
   without a hit or a knock from the Courier in the last few seconds
   pays nothing and counts for nothing. **Check:** dive from The Leap
   to the Sump, then climb one full stair flight with an untouched pack
   active: experience, kill count and bounty counts are unchanged.
   Then earn one normal kill and one by knocking a foe off a ledge:
   each pays once.
7. **The camera sits inside walls, and lanes snag.** It hid both the
   Courier and Rat King Lo in the elite fight, sits behind poles in
   dialogue and under the pavilion roof, a station lamp eats a third
   of the monorail frame, and near foes ghost white over the bottom of
   the frame. The Courier snags on barrels and low props on marked
   lanes, and pursuers stand stuck behind walls in reach. Pull the
   camera in before any wall, roof or pole, keep the Courier and the
   current target both in frame in a fight, and fade near foes cleanly.
   Clear marked lanes of snags; a blocked pursuer rounds a corner or
   gives up. **Check:** fight Rat King Lo and one pack in each of three
   narrow lanes for 60 s each, in portrait and landscape: the Courier
   and the target are on screen in every captured frame, and no frame
   shows the inside of a wall or a white ghost. Walk each marked lane
   end to end without a stop on a prop.
8. **On desktop, right-click aim is a hold.** Make it a toggle: one
   right click enters first-person aim, the next leaves it; holstering
   or dying clears it, and melee stays third person. **Check:** click
   once and release: aim stays on; click again: third person. Holster
   while aiming, draw again: not aiming.
9. **Dialogue and turn-ins that grab the walk.** Dialogue pops up
   mid-walk and blocks movement until dismissed, and some turn-ins pay
   before the player reaches the choice. Open dialogue only on the
   player's interact, and pay only after the choice. **Check:** walk
   past every hub giver without pressing interact: no dialogue opens;
   a turn-in with a choice pays once, after the choice, and bag and
   wallet change once.
10. **Messages that cover controls and each other.** The loot feed
    slides under the thumb stick, the level-up banner sat over a loot
    line, and "The black water bites" stacked three times. Keep loot
    and banners off every control and off each other; a repeated line
    counts up instead of stacking. **Check:** trigger loot and a
    level-up together in portrait and landscape: nothing overlaps the
    stick, the buttons or the other message. Take the black water three
    times: one line, counting up.

**Then:** a fresh level-1 run by hand, with ordinary controls and
earned progress, clears all 22 main quests including the grapple
lesson, the taps, the Throat dive, the Fort entry, a Crown death and
retry, and the ending card, and Continue restores the finished run.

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
  winds up for at least 0.5 s, with its own pose and a cinnabar ink
  mark on the ground (a ring, a line or a cone) under where it lands;
  heavy blows (elites, the dragon, anything over a quarter of health)
  wind up for at least 0.9 s.
- Any attacker out of view draws a cinnabar brush-stroke arc at the
  screen edge on its side at least half a second before its hit lands.
- A pull brings only the pack hit, never the next pack along the
  street: the first strike on the Crown wakes at most four foes, not
  eight.

**Check:** a bot logs every attack start in one fight per band (levels
1–3 to 16–18), at Rat Alley, the Red Pole Den, the Storm Temple, on
the Crown and against the dragon. Never more than two attacks in
progress at once (the dragon plus at most one add); every hit over a
tenth of health came after a wind-up of 0.5 s or more, every heavy
blow after 0.9 s; every hit from off screen came after the edge arc.
With the sound off, a player dodges one warned hit at each place. On
the Rain Well stair, no health is lost without an attacker on screen
or an edge warning first.

**Source:** Cratefall R3 (M7 7, the only room at 7; A5 7): "the game
lets one band-1 camp robot and at most two outdoor robots attack at
once (bosses aside) ... Orange and red ground rings telegraph attacks,
a red edge arc warns of off-screen hits". Its media
`~/projects/game-demos/showcase-zone-clean-room/docs/media/combat/README.md`,
"A telegraph: red means leave": red floor shapes, a wind-up pose per
attack, the shortest 0.5 s. This room's own gap: the melee budget of
two exists, but ranged, cast, elite and boss attacks bypass it (eight
on the Crown, 902 HP to 0 in about 3 s).

### 2. A map of every street: nine drawn plans

Lifts **U7 5 → 7**, **W10 4 → 6** with fix-first 1, and helps W1, U6
and U9.

**Build:** Keep the map's column of nine levels as the index, and make
each level open into its own drawn plan: an ink map of that street
from above, in the same brush and paper as the menus.

- On each plan: streets and plazas, wells drawn as dark shafts with
  their rims marked railed or open, the black water hatched as danger,
  and every stair, lift, monorail stop, cable car and Dragon Line dock,
  each linked to the plan of the level at its other end.
- Pins on every named place (46 across the Stack, at least five per
  level), every giver and vendor, the bounty wall, and the tracked
  target with its route drawn as a dotted line along walkable ground,
  through the stair or lift when the target is on another level.
- Fog over blocks the Courier has not walked, cleared as they walk; a
  legend; pinch and wheel zoom; the level's band and the count of
  seals and finds found on that level.
- The minimap draws well rims and open water edges in cinnabar, and a
  pin for a target on another level carries an up or down arrow.

**Check:** on each of the nine levels the plan opens with its legend,
at least five pins and fog that clears as the Courier walks, in
portrait, landscape and desktop. Shown only the map, a tester names
the route from the square to Rat Alley and to Mr. Ho, traces a stair
link to the Heart Pavilion, and plans the Sump walk to Fort Breach.
Standing at the Coin Well, the minimap shows its rim.

**Source:** Mossgate R3 (U7 8, the only room above 7): "A drawn map
with hills and under-hills layers, an index of countries with levels
and fires lit, pins, fog on unwalked countries, a legend and zoom:
enough to plan a route at zone scale". Its media
`~/projects/game-demos/mossgate-clean-room/docs/media/hud/README.md`,
"The map of the hills" and "The map under the hills". Mossgate has two
layers; this room needs nine, so the level column is the index. The
rim and water edges answer the catalogue's outside bar for W10: a
lethal edge marked and railed wherever a path runs beside it.

### 3. Other couriers on the ward radio, and people on rounds

Lifts **M1 5 → 7**, **U10 4 → 6**, **M4 6 → 7**, **A7 5 → 6**,
**A6 5 → 6**.

**Build:** The Courier is not the only one working the Stack.

- **Other couriers and freelancers**, simulated: three to six in view
  near the Courier on any level, each with a two-language name plate,
  a level near the street's band and a title. They do things you can
  watch: fight a pack in their band, ride the monorail roof, wait for
  the cable car, run toward a happening, rest at a noodle stall. They
  never take the Courier's kills or loot.
- **The ward radio** as chat, behind an icon with an unread badge; on
  the phone it is never a permanent pane, on desktop a small pane that
  folds away, and reports wait while the Courier fights. Its lines
  come from those couriers and the named people and are tied to what
  is really happening: a happening starting ("Visors on the Rain Well
  stair, two minutes"), the Courier's level-up, a typhoon warning on
  the Crown, a rumour, a joke about the stairs. At most one unasked
  line a minute, and no line repeats within 15 minutes.
- **Four to six quick replies,** each answered within a few seconds by
  the right speaker: "Where?" names the next stair or shop entrance
  for the tracked step, "Trouble?" names a current danger on this
  level, and a bow, "On my way" and "Thanks" get a reply in kind.
- **A Nearby list** in the radio panel: names, levels and what each is
  doing.
- **Named people on rounds:** Granny Mei pours tea between her counter
  and two tables, Keeper Tam lights the shrine's lamps, and Sergeant
  Lam and Clerk Wong each walk a short round between two or three
  spots every few minutes, their quest prompts following them. They
  step back from a fight within 10 m (Priest Shek ducks behind his
  altar in the Blackout), and in a talk they use at least three
  gestures that change with the lines. These four each get a face,
  hat and work prop that tell them apart in the dialogue close-up
  without their plates.

**Check:** five minutes on the square shows at least three other
couriers moving with purpose. Over 15 minutes the badge lights at
least three times, each line tied to something that happened, every
quick reply is answered, and following a "Where?" answer reaches the
named entrance. The Nearby list shows three or more names. Over ten
minutes each of the four is seen at two different spots, and a quest
can be taken from Mei or Tam mid-round. Shek reacts when the Blackout
fight starts. In a close-up with plates hidden, a tester names all
four.

**Source:** Driftwood R2 clean room (M1 8, the best in the catalogue;
U10 7; A6 7): "A 'Crew nearby' list of named sailors with levels and
classes ... doing things ... Nana and Pip moving on their rounds. Zone
chat says grats on your level, warns of storms, points out a shiny
jelly and jokes", and "Chat is an icon with an unread badge in touch
mode, with six quick replies that get answered". Its review's
weakness (chat repeats themes within a session) is why lines may not
repeat for 15 minutes. The close-up: "Talking to Nana Koa" in
`~/projects/game-demos/driftwood-clean-room/docs/media/hud/README.md`.
Simulated adventurers who "never join the player's party or touch
their fights or loot": Cratefall R3's
`~/projects/game-demos/showcase-zone-clean-room/docs/media/features/README.md`,
"Simulated adventurers". NPCs reacting and gesturing: Mossgate R3 A7 7
("Wren and Teasel change expression and pose at hand-ins").

### 4. Every find has a whisper

Lifts **W8 5 → 7**, **W9 6 → 7** (and gives M11 a return reason).

**Build:** The Stack already hides 20 scrolls, 36 caches, 16 chests,
nine dragon seals and tile sets; make the city point at them, and use
them to fill the quiet walks.

- **Rumours:** the people of each level give two or three (at least 18
  in the Stack), each naming a real landmark: "the mahjong parlour's
  back stair, under the third lantern", "where the cable car shudders
  over the Foundry stacks". A rumour comes from talk, a bounty notice,
  the ward radio, or a clue in the street itself: a copper repair tag,
  shrine papers, a waterline, a rail marking seen from a walked route.
- **The Rumours page** in the quest log keeps each one with its level
  and landmark, and a rumour can be tracked like a quest step.
- **A find you can see:** each hidden thing has a faint gold ink glint,
  seen from about 20 m, and its own prompt.
- **A find pays twice:** once when found (cash, materials, a recipe, a
  scroll's story), and again when it completes a level's set or a
  bounty ("Lantern Market caches 4/4" pays a charm, an umbrella cloth
  or a title). The first rumour's cache also counts for a bounty on
  the wall.
- **A collection page** per level counts scrolls, caches, chests,
  seals and tiles found against the total.
- **The quiet legs:** on the walk from the square to Rat Alley and from
  the Heart Pavilion to the Lantern Market, put one rumour and three
  street reveals each (a repair chute coming into view from a landing,
  a runner making a delivery, a shutter lifting on a stall), spaced
  across the walk.

**Check:** on a fresh save the first rumour arrives before 5:00 of
play, following it finds the cache within 3 minutes, and the bounty
wall pays for it. A walking bot, with no warps, reaches every scroll,
cache and chest with ordinary moves, the detour from the nearest
street or stair 90 s at most each, and progress survives Continue. A
timed 15-minute fresh run averages a notice every 20–40 s, an
interaction every 1–2 minutes, and no stretch longer than 90 s without
something new.

**Source:** Pine Hollow R2 clean room (W8 8, the best): "The hints
point at real places: Bess's rumour names one, the journal records
it, and the Smuggler's Crate has its own prompt ... The find paid 40
silver, a recipe and a level, then counted for a daily contract at the
board, so it paid twice. The journal tracks lore 0/27, caches 0/24 and
trophies 0/35". Its media
`~/projects/game-demos/pine-hollow-clean-room/docs/media/hud/README.md`,
"The journal". The W9 bar (a notice every 20–40 s) is the rubric's;
Mossgate R3 and Cratefall R3 meet it at 23–39 s per notice.

### 5. A quiet HUD that teaches once

Lifts **U3 4 → 6**, **U11 5 → 7** (and P2 with fix-first 7 and 10).

**Build:** The street belongs to the city; the HUD speaks only when
something changes.

- **At rest:** the menu glyph, the minimap with the level's name, one
  objective line naming the next turn ("Coin Well stair, up"), the
  waypoint and the thumb buttons. Health, experience and level hide
  out of a fight; health comes up on a hit or a pull and fades 4 s
  after the last foe drops; experience shows for 3 s when it changes.
- **The tracker** shows the full card when a step changes and folds to
  the one line after 6 s; folded, it takes no more than a tenth of a
  portrait screen's height. An active happening takes that same line
  while its timer matters.
- **One toast slot,** 2.5 s each, queued, never stacked; the level-up
  banner waits its turn.
- **Loot lines:** three at most, each gone in 3 s, kept out of the
  middle of the screen (30–70 % of the width, 22–75 % of the height).
- **The crossbow drawn** keeps to seven thumb buttons or fewer: reload
  on its own when empty, the off-hand fire into the quick menu.
- **Hints once:** a first-time coach line, once per save and in the
  words of the device in use, for the grapple (it rings the first
  anchor in view), the umbrella (on the first fall over 10 m: hold
  jump to open; gone once it opens), the dodge (on the first ground
  mark), crossbow aim, the map (on the first quest on another level),
  and the Dragon Line when it wakes. The settings page loses its
  paragraph of touch instructions.

**Check:** a two-minute walk with no fight shows no health, experience
or level, and the folded tracker; a fight brings health back and it is
gone 4 s after. A 15-minute session log shows each coach hint once, no
two toasts on screen at once, and no loot line in the middle box;
after Continue the hints already seen stay gone. Drawing the crossbow
on the phone shows seven thumb buttons or fewer.

**Source:** Mossgate R3 (U3 7, the only room at 7): "At rest only the
book, tracker, minimap and thumbs; HP and the large tracker fade in
quiet legs and HP comes up in combat; an event can take over the
next-step slot"; its media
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
| G4  |   5 |     6 | Fix 7: camera out of walls, both in frame    |
| W8  |   5 |     7 | Borrow 4: rumours, glints, pays twice        |
| W9  |   6 |     7 | Borrow 4 fills the quiet legs; fix 1 ends    |
|     |     |       | the accidental falls                         |
| W10 |   4 |     6 | Fixes 1, 3–5, 7; borrow 2 rims and plans     |
| M1  |   5 |     7 | Borrow 3: couriers, radio, rounds            |
| M4  |   6 |     7 | Borrow 3 chat; fixes 5 and 9                 |
| M7  |   5 |     7 | Borrow 1: two attackers, tells, edge arcs    |
| M9  |   6 |     7 | Fix 8: right-click toggle                    |
| M12 |   7 |     8 | The review's "yes, if it fixes navigation    |
|     |     |       | and fights": fixes 1, 2, 7 and borrow 1      |
| A5  |   6 |     7 | Borrow 1: wind-up poses, readable waiting    |
| A6  |   5 |     6 | Borrow 3: four close-up faces and props      |
| A7  |   5 |     6 | Borrow 3: rounds, reactions, gestures        |
| U3  |   4 |     6 | Borrow 5: quiet HUD, one toast slot          |
| U7  |   5 |     7 | Borrow 2: nine drawn plans, fog, legend      |
| U10 |   4 |     6 | Borrow 3: radio icon, badge, quick replies   |
| U11 |   5 |     7 | Borrow 5: hints once; fix 4 asleep prompt    |
| P2  |   5 |     6 | Fixes 5, 7, 10: camera, ghosting, overlaps   |
| P4  |   4 |     5 | Fixes 3, 5, 6, 7: colliders, kills, camera,  |
|     |     |       | snags (props still do not react)             |
| P5  |   6 |     7 | Fixes 2 and 4: Crown retry, Fort Breach      |

| Category    |  Now | After |
|-------------|-----:|------:|
| G           | 6.50 |  6.67 |
| W           | 6.92 |  7.33 |
| M           | 6.25 |  6.83 |
| A           | 6.00 |  6.38 |
| U           | 5.70 |  6.50 |
| P           | 5.50 |  6.00 |
| **Overall** | 6.14 |  6.62 |

U4 and P6 stay `?` until the room is played on a real iPhone. G, A and
P stay under 7: the art pass (shadows, finish, models) is the next
round's.

## Not this round

- Cast shadows and a lighting pass: there is no shadow pass at all, so
  the Courier and foes float on the paving; plus richer finish on Rat
  Alley, the Porcelain Barracks wall and the Fort Breach approach (G2,
  G3, P1 at 6).
- An economy sink: upgrades cost about 35k 文 in all while runs end on
  75k to 137k; smith commissions and a repeatable Crown order (M5,
  M6 at 6).
- A detailed loading screen: art, lore, a game while the ink dries
  (U2 5).
- Chunkier hero and enemy models; types inside an archetype are
  recolours (A1, A4).
- Con colours on plates and grey givers, and a slower early level
  curve (M2 is 7).
- A fail branch with a consequence and a beacon seen from afar for the
  happenings (W11 is 7).
- Day and night (always blue hour by design) and a meta clock (M11 6).
- Music by place rather than by mood, once someone has listened (M10).
- A desktop HUD fuller than a hotbar: buff row, target frame,
  cooldowns (U5 6).
- Box backs and a formal 360° orbit of the wells and streets (P3 5).
- A mount or a creature besides the dragon and the hornets (A8 6).
- Faster stairs: a flight takes 14 to 22 s per level (M8 7).

## Where the drafts differed

- **Fair fights.** Opus made it borrow 1; Codex put it in fix-first
  (its item 9). Kept as a borrow: the review lists it as a top gap,
  not in its fix-first list, and it has a source shape and amount to
  borrow. Joined Codex's 0.9 s floor for heavy blows and its
  sound-off dodge check with Opus's 0.5 s floor and pull limit.
- **Map and HUD.** Codex joined them in one borrow; Opus split them.
  Kept the split: U is the second-weakest category, U3 is at 4, and a
  single borrow doing atlas, HUD and hints is too much for one item.
  Codex's next-turn line, the happening taking the tracker slot, the
  three-layout map check and the hints staying cleared after Continue
  were folded in.
- **Smith commissions (Codex borrow 4, M5, M6).** Dropped to "Not this
  round": both rows are at 6 in a category at 6.25, while the kept
  borrows lift rows at 4 and 5 in U, A and P.
- **Lantern light and contact shadows (Codex borrow 5, G2, G3, P1).**
  Dropped to "Not this round": G (6.50) is the second-strongest
  category and its rows are at 6; the real gap is noted for the art
  round.
- **Presence.** Both proposed it. Kept Opus's counts (three to six
  couriers, the Nearby list, rounds, reactions, gestures) and took
  Codex's ward radio fiction, the one-line-a-minute cap, the route and
  danger replies, and the close-up faces (A6), which Opus left out.
- **Finds.** Both proposed it. Kept Opus's rumours, glints, pays-twice
  and collection pages; took Codex's street clues, the street reveals
  on the two quiet legs, the bounty-wall payoff and the timed W9 check.
- **Fix-first.** Codex added, and the review supports: the first
  waypoint pointing at the square's centre (W1), a first anchor at the
  hook lesson (W1, U11), the shop lost behind a quest (M4), lane snags
  and stuck pursuers (W10, P4, A5), the loot feed under the stick (U4)
  and overlapping messages (U3), and a full fresh run as the closing
  check. Opus added the dialogue and early turn-in item (M4) and the
  asleep Dragon Line prompt (U11), now inside item 4. Codex's "bounty
  wall prompt missing after Walk the Stack" is dropped: the review
  says Walk the Stack returns control and opens the endgame bounties.
- **Projection.** Recomputed for this set: 6.62, between Opus's 6.60
  (no A6 lift) and Codex's 6.73 (which counted G2, G3, P1, M5 and M6
  from the two dropped borrows and P4 to 6).

```json
{"room": "Nine Dragon", "slug": "nine-dragon", "author": "merged",
 "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
 "fix_first": ["Waypoint routed on walkable ground, lethal edges railed",
               "Crown death resets dragon health, phase, adds together",
               "Rat Alley wall tap out of the wall, first anchor rung",
               "Fort Breach door and Dragon Line dock apart",
               "Mr. Ho reachable, shop open during a quest",
               "No kill or XP credit for falls",
               "Camera out of walls, lanes free of snags",
               "Desktop right-click aim is a toggle",
               "Dialogue only on interact, pay after the choice",
               "No message over a control or another message"],
 "borrows": [{"title": "The gangs take turns: fair fights with warnings",
              "criteria": ["M7", "A5"], "source": "Cratefall R3"},
             {"title": "A map of every street: nine drawn plans",
              "criteria": ["U7", "W10"], "source": "Mossgate R3"},
             {"title": "Other couriers on the ward radio, and people on rounds",
              "criteria": ["M1", "U10", "M4", "A7", "A6"],
              "source": "Driftwood R2 (clean room)"},
             {"title": "Every find has a whisper",
              "criteria": ["W8", "W9"],
              "source": "Pine Hollow R2 (clean room)"},
             {"title": "A quiet HUD that teaches once",
              "criteria": ["U3", "U11"], "source": "Mossgate R3"}],
 "projected": {"G": 6.67, "W": 7.33, "M": 6.83, "A": 6.38, "U": 6.5,
               "P": 6.0}}
```
