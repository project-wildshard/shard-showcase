# Round-1 brief: Nine Dragon Stack (opus draft)

> Written by: Claude (opus, round-1 brief writer)

- **Room:** Nine Dragon Stack (九龍疊城), slug `nine-dragon`, clean room
- **Review SHA:** `344f9b5a3eadb1b6d6299730e476e523cfd19308`
- **Author tag:** opus
- **Date:** 2026-12-01
- **Review scores:** overall **6.14**

| Category                       | Score | ? |
|--------------------------------|------:|--:|
| G Graphics                     |  6.50 | 0 |
| W Good zone, content, world    |  6.92 | 0 |
| M Good and fun MMO             |  6.25 | 0 |
| A Well animated, well detailed |  6.00 | 0 |
| U UI and HUD                   |  5.70 | 1 |
| P Polished, no slop            |  5.50 | 1 |

- **Weakest categories:** P (5.5), U (5.7), A (6.0), M (6.25). All six
  are under 7. The lowest rows: W10 4, U3 4, U10 4, P4 4, then M1, M7,
  W8, G4, U2, U7, U11, A6, A7, P2, P3 at 5.

The art and the content are already there (22 main quests, nine
levels, the dive, the dragon). What holds the room down is how it plays
between set pieces: where the waypoint sends you, what the camera
shows, how many enemies swing at once, how busy the HUD is, and how
empty the city feels of other people. The fix-first list and the five
borrows aim there.

## 1. Fix first

Nothing scored 0–2. These are the broken mechanics the review names,
its fix-first list, plus three smaller broken things from its notes
and the room's own list of loose ends. Do all of these before any
borrow.

### F1. The waypoint walks the Courier off ledges and into walls

- **Wrong:** the quest waypoint is a straight bearing. It leads off the
  rim of the Coin Well and the Dragon's Throat, into the Sump's black
  water, and at solid shopfronts.
- **Where a player meets it:** the first quarter hour. The route to
  the Heart Pavilion drops you down the Coin Well into the Ghost
  Alleys; the route to the Rain Well stair and to the Seer goes over
  the Throat's rim; the routes to Rat Alley and to the Taiping
  pawnshop point into closed frontage; in the Sump it walks you into
  the water.
- **Fix:** route the waypoint, the world arrow and the route marks
  along walkable ground: streets, bridges, stairs, lifts and rides.
  When the target is on another level, point at the stair, lift or
  ride that gets there first, and say so ("↓ Lantern Market · Rain
  Well stair"). Where a path runs beside a lethal drop or the black
  water, add a rail, a balustrade or a lantern line so the edge reads.
- **Check:** a bot that steers only by the waypoint, never by warps,
  walks main quests 1 to 6 from a fresh save at Taiping Ward. Pass:
  zero unplanned drops of more than 3 m, zero entries into the black
  water, and no stretch of more than 3 s pressed against a wall.

### F2. A death on the Crown heals the dragon but keeps phase two

- **Wrong:** when the Courier dies in the Dragon of Nine Coils fight,
  the dragon heals 15 % on every frame the Courier lies dead, because
  it re-engages a dead player at once. It returns to full HP while
  keeping phase two. The revived Courier then lands 19 m below the
  stored checkpoint.
- **Where:** any death on the Crown during the boss.
- **Fix:** the dragon disengages while the Courier is dead and
  re-engages only once they are alive and back on the ring. Reset its
  HP and its phase together, never one without the other. Respawn the
  Courier on solid ground at the Crown checkpoint.
- **Check:** die in phase two with the dragon near 50 % HP, three times
  in a row. Each time, on return, the bar and the phase agree (both
  reset, or both kept), and the Courier stands within 1 m of the
  checkpoint's height.

### F3. A required wall tap is buried in a facade

- **Wrong:** one of the Rat Alley wire taps, a required main-quest
  step, sits inside a solid box with no grapple anchor in view from the
  alley. Both reviewers fumbled it for about a minute.
- **Where:** "Cut the Taps", about three minutes into a fresh game.
- **Fix:** move the tap onto the alley's open face, reachable from the
  ground or one grapple from it. Add two anchors on the alley's fire
  escapes. During the hook lesson with Granny Mei, light the first
  usable anchor so the player sees what a grapple point looks like.
- **Check:** from the alley mouth, a fresh player cuts all three taps
  in under 60 s, with no camera or body inside a wall. The grapple
  reticle lights on at least two anchors from inside the alley.

### F4. The Fort Breach door loses its interact to a Dragon Line dock

- **Wrong:** at the drowned fort's breach, the interact key takes the
  Dragon Line dock beside it, not the quest door, and flies the
  Courier 270 m away.
- **Where:** the Sump, the first mini dungeon's entrance.
- **Fix:** move the dock at least 5 m off the door, or let the door win
  while its quest step is active, and show which one the prompt means
  by name.
- **Check:** stand at the door and press interact ten times from
  different angles: the door opens every time, and no prompt names the
  Dragon Line there.

### F5. Mr. Ho stands behind solid frontage

- **Wrong:** the pawnbroker's nameplate shows through a closed
  shopfront, and neither approach reaches him.
- **Where:** the pawnshop on Nine Dragon Square, met on the first
  walk to Rat Alley.
- **Fix:** open his shopfront (a counter with a raised shutter) or
  move him onto the street. Hide any nameplate whose owner is behind
  solid geometry.
- **Check:** from both the north and the south approach, the interact
  prompt for Mr. Ho appears from walkable ground and opens his shop.

### F6. Kills and XP land while the Courier only climbs or falls

- **Wrong:** kills and XP are credited while the Courier is on a stair
  or in freefall, likely enemies on a level being left that die as
  falls. It inflates early levels (level 6 before the fourth main
  quest).
- **Where:** stair flights and dives down the Throat.
- **Fix:** an enemy that dies by falling, or by its level unloading,
  pays no XP and no kill credit unless the Courier hit it in the last
  5 s.
- **Check:** climb one full stair flight, then dive from The Leap to
  the Sump, without swinging a weapon. The XP bar and every kill
  counter (quests, bounties, the ending card's kills) are unchanged.

### F7. Desktop right-click aim is a hold, not a toggle

- **Wrong:** on desktop, aiming the crossbow holds only while the
  right button is held.
- **Fix:** right-click toggles aim by default (click: stays aimed;
  click again: back to the hip). Hold-to-aim stays as a setting.
- **Check:** with the crossbow drawn, one right-click and release
  leaves first-person aim on; a second click turns it off; the setting
  switches it back to a hold.

### F8. Damage with no attacker on screen

- **Wrong:** HP fell from 66 to 12 on the Rain Well stair with no
  enemy on screen and no warning.
- **Where:** the Rain Well stair between the Lantern Market and
  Taiping Ward.
- **Fix:** find what hit (most likely a gunner or caster off screen
  through a gap), and either move it out of reach of the stair or give
  it a line of sight the player can see. Borrow 1 adds the general
  off-screen warning.
- **Check:** climb the stair three times at level 4. No damage lands
  unless its source is on screen or marked at the screen edge first.

### F9. Dialogue and radio calls stop the Courier mid-walk

- **Wrong:** dialogue pops up mid-walk and blocks movement until
  dismissed, and some turn-ins fire before the player reaches the
  choice in the talk.
- **Fix:** a radio call shows as one line the player can open or
  ignore, never a modal while walking. A turn-in pays only once the
  player picks its line.
- **Check:** walk from the square to Rat Alley while a giver calls:
  the Courier never stops. Talk to a giver with a turn-in and a choice:
  the reward line appears only after the choice.

### F10. Two dead prompts

- **Wrong:** "Call the Dragon Line" shows while the line is still
  asleep, and the bounty board ignores taps while the ending card is
  up.
- **Fix:** show the call prompt only once the line is woken. Close the
  ending card before the board can open, or let the board take taps
  over it.
- **Check:** on a fresh save, no "Call the Dragon Line" prompt shows
  before the quest that wakes it. After the ending, the board opens on
  the first tap.

## 2. Five borrows, ranked

### Borrow 1. Fair fights: every attacker waits its turn, and is seen

**Lifts:** M7 5 → 7, A5 6 → 7 (and steadies W5 and M12 at 7).

**Build.** Ordinary melee is already held to two swinging at once. Put
every attacker under the same budget: gunners, crossbowmen, talisman
casters, elites, rares and the dragon's adds. An enemy needs one of two
attack tokens before it starts a wind-up; without one it circles,
reloads, re-aims or takes cover at 6 m or more. The dragon holds its
own slot, so a boss moment is the dragon plus at most one add.

- **Pulls:** one pull wakes at most four enemies. Space the Crown's
  landing and the Storm Temple's casters so walking into one pack
  never wakes a second; ranged packs (the Red Pole Den gunners, the
  storm monks) fire one at a time, at least 0.6 s apart.
- **Wind-ups:** every attack that deals damage has a wind-up you can
  see: at least 0.5 s for street enemies and 0.8 s for elite and boss
  big hits. Each gets its own pose (the rat lifts its club, the gunner
  shoulders the rifle, the monk raises its talisman) and, for heavy or
  area hits, a cinnabar brush-stroke on the paving where it will land.
  Red on the ground means leave.
- **Off-screen warning:** when an enemy outside the view starts a
  wind-up at the Courier, a small cinnabar ink arrow at that screen
  edge points at it, at least 0.5 s before the hit, and pulses once on
  release. One arrow per attacker, never more than two.
- **Elites read as elites:** Rat King Lo and the other named elites
  open with their own wind-up and a name card even when they stand in
  a pack, so their first hit is never the first sign of them.

**Check:** the autopilot (godmode off) and one hand fight in each of
the six bands, plus the Crown landing and the dragon, log every attack
start. Pass: at most two enemies in a wind-up on the Courier at any
moment (dragon plus one add on the Crown); no more than four enemies
aggroed within 10 s of stepping off the crown lift; zero hits from an
enemy that was off screen without an edge arrow at least 0.5 s before;
every damaging attack has a logged wind-up of at least 0.5 s.

**Source.** The outside bar for fair fights (no room scores above 6):
at most two attackers, every hit telegraphed, a warning for an
attacker off screen. Cratefall is closest: "Telegraph rings and cones,
off-screen attacker arrows at the screen edge" (its merged review,
M7), with the red floor shape and a 0.5 s shortest wind-up in its media
(`showcase-zone-clean-room/docs/media/combat/telegraph.jpg`, "Red
floor shapes mean leave"). Borrow its arrows and its wind-up floor, not
its pulls: its own review faults it for three to four attackers at a
camp.

### Borrow 2. A camera that pulls in, never through

**Lifts:** P4 4 → 6, G4 5 → 6, P2 5 → 6 (and helps M7 and A3 read).

**Build.** In a city of narrow lanes the chase camera must never sit
inside masonry.

- **Spring arm:** each frame, sweep from the Courier's shoulder to
  where the camera wants to be, and stop the camera in front of the
  first solid hit: walls, awnings, roofs, signboards, pavilion eaves.
  It pulls in fast (within one frame) and eases back out over about
  0.3 s once the way is clear.
- **Thin things fade:** poles, lamp posts, wires, station lamps and
  balustrade posts between the camera and the Courier fade to their
  ink outline instead of blocking the view or pulling the camera in.
- **Tight fights:** in a lane under about 4 m wide with an enemy
  targeted, the camera rises and pitches down over the shoulder so the
  Courier and the target are both in frame.
- **Near fade:** an enemy too close to the lens fades out cleanly, or
  the camera steps back from it. No white ghost over the lower frame,
  and no speckles where an enemy's legs sit in the fade band.
- **No snags:** the Courier steps up and slides along low street
  props (barrels, stools, crates, kerbs up to knee height) instead of
  stopping on them, and a lunge among low awnings stays on its line.

**Check:** walk a fixed route (the Taiping lanes, Rat Alley, the Heart
Pavilion under its roof, a Lantern Market backstreet, the monorail
station) and fight Rat King Lo, saving a frame every 0.5 s. Pass: the
Courier is visible in every frame; no frame where one wall surface
within 1 m of the lens covers more than a third of the view; Rat King
Lo and the Courier are both on screen in at least 95 % of the elite
fight's frames. On ten waymarked lanes, no stop of more than 0.5 s
against a prop under knee height.

**Source.** The outside bar for physics and camera (no room scores
above 6): the PS5-feel plan's first order, "a camera spring arm that
never ends up inside rock", with Breath of the Wild's camera that
pulls in rather than clipping through. Every room fails this; even
Cratefall, the closest at 6, "crams itself into geometry" (its merged
review, G4 and P4), so take the shape from the bar, not from a room.

### Borrow 3. A quiet HUD that changes with what you are doing

**Lifts:** U3 4 → 6, U5 6 → 7 (U4 stays `?` until a real phone).

**Build.** Three contexts, each showing only what it needs, over the
same slots in portrait, landscape and desktop.

- **Exploring:** the minimap with the level name, one quest line (the
  quest and its current step on one line, at most about 8 % of the
  portrait height), the thumb cluster at rest. HP, XP and level are
  hidden. XP shows for 3 s when it changes.
- **Fighting:** the quest line goes; HP comes in with the first hit
  taken or dealt and fades 3 s after the last enemy drops; a target
  frame shows the target's name, level, HP and a wind-up bar.
- **Happenings:** the event's timer and counter take over the quest
  line's slot. There is one counter, not an event counter beside a
  quest counter for the same job.
- **One notice lane:** banners (level-up, place cards, happenings) show
  one at a time, queued, 2.5 s each, high in the frame. The loot feed
  shows at most two lines, merges repeats ("Scrap Iron ×3") and never
  enters the middle of the screen. The same warning ("The black water
  bites") shows at most once per 10 s.
- **The middle belongs to the city:** nothing in the box from 30 to
  70 % of the width and 22 to 75 % of the height but prompts, damage
  numbers, the crosshair and the waypoint.
- **Crossbow drawn:** at most seven thumb buttons. Fold reload into
  fire (it reloads when empty) or drop the off-hand fire button.
- **Desktop:** add the target frame above and a buff row beside the
  hotbar (charms, tonics, the umbrella while open). Slots used less
  than once a minute move into the menu bar.

**Check:** screenshots in portrait, landscape and desktop. At rest on
Nine Dragon Square: no HP, XP or level shown, and at most five HUD
elements outside the thumb cluster. Mid-Blackout fight: at most one
banner and two loot lines at any frame, and nothing in the middle box
but numbers and prompts. Crossbow drawn on a phone layout: seven
buttons or fewer. Thirty seconds after the last kill: no HP bar.

**Source.** The outside bar for a quiet HUD (no room above 5): Jake's
rulings of 2026-11-03 and 2026-11-19, nothing permanent and busy, one
chip, one toast slot for 2.5 s, HP only in combat. Closest is the
Wildshard Driftwood zone: "Exploring shows a minimap, one quest chip
and a coin count; VITALS appears only in combat" (its merged review,
U3). Cratefall's notice lane shows the one-banner, two-line-feed shape
(`showcase-zone-clean-room/docs/media/hud/busy-fight.jpg`, "The notice
lane shows one thing at a time and the feed two") and its desktop
target frame (`hud/fighting-d.jpg`).

### Borrow 4. A map of every level you can plan a route on

**Lifts:** U7 5 → 7, W10 5 → 6 (after F1 takes it from 4 to 5).

**Build.** Keep the stack of nine levels as the map's first page. Tap
a level to open its plan: a top-down survey drawn in the city's own
ink, like a ward map brushed on silk.

- **On every plan:** streets and bridges in pale wash, buildings as ink
  blocks, the wells as open circles with a hatched lethal rim, black
  water hatched, stairs, lifts, cable car and monorail stations and
  Dragon Line docks as glyphs, and each named place by name.
- **Fog:** streets stay washed out until the Courier has walked within
  about 25 m of them; a fresh save shows only the square and its
  arch.
- **Pins:** "!" and "?" givers, the bounty wall, vendors, happenings
  while live, found seals and caches ticked off, and the tracked
  objective as a labelled pin with a dotted route along walkable
  ground, the same route the waypoint follows.
- **Between levels:** when the target is on another level, the plan
  draws the route to the stair, lift or ride, labelled with where it
  goes ("↓ to the Lantern Market"), and the target's level glows on
  the stack page.
- **Legend:** one strip of at most ten glyphs that folds away. Zoom,
  pan and recentre work by touch and mouse.
- **Minimap:** draw the same well rims and black water hatching on the
  minimap, so a lethal edge shows before you step off it.

**Check:** all nine levels have a plan. On a fresh save, Taiping Ward
is at most a fifth revealed. With a quest tracked on another level,
the plan shows a dotted route from the Courier to the right stair or
lift. A player who opens the map at the square, plans a way to Rat
Alley and to the Heart Pavilion from the plan alone, and walks it,
reaches both with no dead end and no fall.

**Source.** Sky Reach: "A parchment map with fog, "!" and "?" pins,
shrines, a legend by altitude, Road, Underglow and Heights filters,
zoom and recenter... so you can plan a route through the cube" (its
merged review, U7 7; `sky-reach-clean-room/docs/media/hud/map-p.jpg`).
Brasscap adds the tracked objective "as a labelled pin with a dotted
route" (its merged review, U7 7). Both are vertical rooms; the room's
stack page already does the altitude legend's job.

### Borrow 5. The Stack talks back: other couriers, a radio, givers with hours

**Lifts:** M1 5 → 6, U10 4 → 6, M4 6 → 7, A7 5 → 6.

**Build.** The city should feel full of other people with jobs, not
only the Courier.

- **Other couriers:** eight to ten named runners of the Stack, each
  with a level and a title on their nameplate ("Lv 9 · Ah Fai ·
  Rooftop Runner"), working the band that fits their level. They take
  the stairs and the rides between levels, fight packs on their own,
  rest at the teahouse and the noodle stall, and two or three converge
  on a live happening (a Neon Visor Raid, the Blackout). They never
  join the Courier's fights or take loot.
- **The ward radio:** an icon with an unread badge in the corner. The
  badge counts only lines that matter to the player (a happening
  starting, a giver calling, a reply to them) and clears when opened.
  It opens to tabs (Ward, Trade, Happenings, System) with the other
  couriers' lines. The player cannot type: four to six quick replies
  and emotes ("收到 Copy that", "Thanks", "On my way", "Need a hand?"),
  and someone answers within about 10 s. At rest, at most two or three
  lines a minute; more during a happening. Lines never print on the
  HUD itself. On a level-up, a couple of couriers congratulate you.
- **Givers keep hours:** each named giver on the square has a routine
  of two or three stops (Granny Mei carries tea out to the banyan,
  Clerk Wong pins new notices on the wall, Keeper Tam lights incense),
  and returns to their post when the Courier walks up. In a talk, the
  close-up cycles at least three gestures (a nod, a pointed hand, a
  bow). Townsfolk within 10 m of a fight flinch, step back or duck into
  a doorway.

**Check:** on a fresh 15-minute session: at least three different
named couriers are seen in Taiping Ward, and at least one at the first
happening; the radio badge lights for the first happening; one quick
reply posts and gets an answer within 10 s; at rest, three or fewer
radio lines a minute. Each square giver is seen at two or more places
over 10 minutes, and a five-line talk shows at least two different
gestures. During the Blackout fight, Priest Shek reacts.

**Source.** Cratefall, the only room above 5 on feeling alive: "38
town and outpost NPCs, porters on routes, named simulated adventurers
with levels and titles who fight beside you and gather at the drop,
zone/trade/group chat" (its merged review, M1 8), and chat that is "an
icon with a badge that opens to tabs and one-tap replies and emotes"
(U10 7). Media: `showcase-zone-clean-room/docs/media/features/
zone-chat.jpg`, `features/adventurers.jpg`, `clips/town-life.mp4`. Its
review faults its chat at seven lines a minute and a badge stuck at
"9+", hence the caps here. The giver routines come from the outside bar
for NPC animation (a WoW or GW2 hub: routines, an idle and a talk loop
each), where no room scores above 6.

## 3. Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; every other criterion keeps its review score. U4 and P6 stay
`?` until a real phone.

| Id  | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G4  |   5 |     6 | B2: no camera in walls; framed tight fights |
| W10 |   4 |     6 | F1 routed waypoint, F3–F5; B4 route plans   |
| M1  |   5 |     6 | B5 other couriers, radio, giver routines    |
| M4  |   6 |     7 | F9 no blocking talk; B5 chat as a system    |
| M7  |   5 |     7 | B1 budget for all attackers, edge arrows    |
| M9  |   6 |     7 | F7 right-click aim toggles                  |
| A5  |   6 |     7 | B1 a wind-up pose for every attack          |
| A7  |   5 |     6 | B5 routines, talk gestures, fight reactions |
| U3  |   4 |     6 | B3 context HUD, one notice lane             |
| U5  |   6 |     7 | B3 desktop target frame and buff row        |
| U7  |   5 |     7 | B4 nine level plans, fog, pins, route       |
| U10 |   4 |     6 | B5 radio icon, badge, quick replies         |
| U11 |   5 |     6 | F3 lit first anchor; F10 no dead prompts    |
| P2  |   5 |     6 | B2 camera and near fade; B3 no overlaps     |
| P4  |   4 |     6 | B2 spring arm, no snags; F3–F5 colliders    |
| P5  |   6 |     7 | F2 Crown retry; F4 door; F1 no water falls  |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 6.50 |  6.67 |
| W        | 6.92 |  7.08 |
| M        | 6.25 |  6.67 |
| A        | 6.00 |  6.25 |
| U        | 5.70 |  6.50 |
| P        | 5.50 |  6.17 |
| Overall  | 6.14 |  6.56 |

Held back on purpose: M6 and M12 should rise once navigation and fights
stop costing momentum, but that is for a played review to say; W9 and
W1 stay until a fresh 15-minute run is timed again.

## 4. Not this round

- **Cast shadows (G3 6):** there is no shadow pass, so the Courier and
  enemies float on the paving; a cheap, large visual win for the next
  round.
- **A detailed loading screen (U2 5):** a title on black; Cratefall's
  playable toy with lore tips is the shape to borrow next.
- **Secrets that announce themselves (W8 5):** 36 caches, 20 scrolls
  and 16 chests nobody finds; a collection book with hints and a glow
  seen from the street, plus a reachability pass (the room's own
  list).
- **A money sink (M5 6):** runs end on 75k to 137k 文 against about 35k
  of upgrades; tiered gear by level with finite stock.
- **Con colours and grey givers (M2 7):** already 7, but cheap and
  asked for by name.
- **Happenings with a fail branch and a beacon seen from afar (W11 7):**
  already 7; the review wants consequence and a signal across the
  wells.
- **NPC and hero models (A1 6, A6 5):** blocky shared rigs and dark
  block faces; a model pass, not a borrow.
- **Stair pace:** 14 to 22 s per flight; the room's own open question.
- **Play it on the iPhone 17 Pro (U4, P6):** frame rate, memory (about
  560 MB steady), safe areas and touch feel are all unmeasured.
- **A real 360° orbit (P3 5):** box towers and flat walls seen close.

```json
{"room": "Nine Dragon", "slug": "nine-dragon", "author": "opus",
 "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
 "fix_first": ["Waypoint routes along walkable ground",
               "Crown retry resets dragon HP and phase together",
               "Rat Alley wall tap out of the facade, anchors in view",
               "Fort Breach door wins its interact over the dock",
               "Mr. Ho reachable, no nameplate through walls",
               "No XP or kills from falls while climbing or diving",
               "Desktop right-click aim is a toggle",
               "No damage from unseen attackers on the Rain Well stair",
               "Dialogue and radio calls never block movement",
               "No dead Dragon Line prompt or ending-card board tap"],
 "borrows": [{"title": "Fair fights: every attacker waits its turn",
              "criteria": ["M7", "A5"], "source": "outside"},
             {"title": "A camera that pulls in, never through",
              "criteria": ["P4", "G4", "P2"], "source": "outside"},
             {"title": "A quiet HUD by context",
              "criteria": ["U3", "U5"], "source": "outside"},
             {"title": "A map of every level you can plan a route on",
              "criteria": ["U7", "W10"], "source": "Sky Reach"},
             {"title": "The Stack talks back: couriers, radio, hours",
              "criteria": ["M1", "U10", "M4", "A7"],
              "source": "Cratefall"}],
 "projected": {"G": 6.67, "W": 7.08, "M": 6.67, "A": 6.25, "U": 6.5,
               "P": 6.17}}
```
