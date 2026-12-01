# Round-1 brief: Nine Dragon

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Nine Dragon Stack (九龍疊城), slug `nine-dragon`, clean room
- **Review SHA:** `344f9b5a3eadb1b6d6299730e476e523cfd19308`
- **Author tag:** merged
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
  are under 7. The lowest rows are W10, U3, U10 and P4 at 4, then M1,
  M7, W8, G4, U2, U7, U11, A6, A7, P2 and P3 at 5. Nothing scored 0–2.

The art and the content are already there: 22 main quests, nine
levels, the dive and the dragon. What holds the room down is how it
plays between the set pieces: where the waypoint sends you, what the
camera shows, how many enemies swing at once, how busy the HUD is, and
how empty the city is of other people. The fix-first list and the five
borrows aim there.

## 1. Fix first

These are the broken mechanics the review names, its fix-first list,
and the smaller breaks in its notes. Do all of them before any borrow.

### F1. The waypoint walks the Courier off ledges and into walls

- **Wrong:** the quest waypoint is a straight bearing. The first pin
  points at the square's centre while Sergeant Lam stands 30 m away.
  Later pins lead off the Coin Well's rim, off the Dragon's Throat,
  into the Sump's black water, and at solid shopfronts.
- **Where a player meets it:** the first quarter hour. The route to
  the Heart Pavilion drops you down the Coin Well into the Ghost
  Alleys; the routes to the Rain Well stair and to the Seer go over
  the Throat's rim; the routes to Rat Alley and to the Taiping
  pawnshop point into closed frontage; the Sump approach to Fort
  Breach walks you into the water.
- **Fix:** point the first pin at Lam. Route the waypoint, the world
  arrow and the route marks along walkable ground: streets, bridges,
  stairs, lifts and rides. When the target is on another level, point
  at the stair, lift or ride that gets there first, and say so
  ("↓ Lantern Market · Rain Well stair"). Where a public route runs
  beside a lethal rim or the black water, add a rail, a balustrade or
  a lantern line so the edge reads. Keep The Leap open as the one
  deliberate dive, and make it look different from a railed rim.
- **Check:** a bot that steers only by the waypoint, never by warps,
  walks main quests 1 to 6 from a fresh save, plus the Sump approach
  to Fort Breach. Pass: zero unplanned drops of more than 3 m, zero
  entries into the black water, and no stretch of more than 3 s
  pressed against a wall. By hand, at a run and at a sprint, the same
  routes need no forced jump. Stepping off The Leap on purpose still
  works, and the umbrella lands you on its exit deck.

### F2. A death on the Crown heals the dragon but keeps its phase

- **Wrong:** when the Courier dies in the Dragon of Nine Coils fight,
  the dragon heals 15 % on every frame the Courier lies dead, because
  it re-engages a dead player at once. It went from 10,550 to its full
  24,544 HP while keeping phase two. The revived Courier then landed
  19 m below the stored checkpoint.
- **Where:** any death on the Crown during the boss.
- **Fix:** the dragon disengages while the Courier is dead. On a death
  the attempt ends once: clear the adds and any lingering attacks,
  and respawn the Courier on a dry, level pad at the Crown checkpoint,
  outside the dragon's reach. When the Courier walks back in, the
  dragon starts again at full HP in phase one, with the current main
  quest intact. HP and phase always reset together.
- **Check:** die twice in phase two, once in phase three and once over
  the rail. Each time, wait 5 s on the death card, respawn and stand
  still for 5 s: the Courier is within 1 m of the checkpoint's height,
  on solid ground, and nothing attacks. Each re-entry starts with the
  same full bar, the same opening move and no adds.

### F3. A required wall tap is buried in a facade

- **Wrong:** one of the Rat Alley wire taps, a required main-quest
  step, sits inside a solid box with no grapple anchor in view from
  the alley. Both reviewers fumbled it for about a minute.
- **Where:** "Cut the Taps", about three minutes into a fresh game.
- **Fix:** mount the tap on the alley's open face, on a conduit at
  street height, with a prompt reachable from the pavement. Hang two
  grapple anchors from the alley's fire escapes, one visible from the
  alley mouth and one from the tap's corner. During the hook lesson
  with Granny Mei, light the first usable anchor so the player sees
  what a grapple point looks like.
- **Check:** from a fresh quest state, a player enters on foot and cuts
  all three taps in under 60 s, with no camera or body inside a wall.
  The grapple reticle lights on both alley anchors, and a hook from
  each approach lands on a visible balcony. Cutting the last tap
  brings out Rat King Lo exactly once.

### F4. The Fort Breach door loses its interact to a Dragon Line dock

- **Wrong:** at the drowned fort's breach, the interact key takes the
  Dragon Line dock beside it, not the quest door, and flies the
  Courier 270 m away.
- **Where:** the Sump, the first mini dungeon's entrance.
- **Fix:** move the dock at least 5 m off the door so their prompt
  areas never overlap, and give each prompt its own verb and name
  ("Enter the Drowned Fort", "Call the Dragon Line"). A trip leaves
  only after the player picks a destination.
- **Check:** from the dry causeway, press interact at the door ten
  times from different angles: the fort opens every time, and no
  prompt there names the Dragon Line. At the dock, one trip leaves
  only after a destination is chosen.

### F5. Mr. Ho stands behind solid frontage

- **Wrong:** the pawnbroker's nameplate shows through a closed
  shopfront, and neither approach reaches him.
- **Where:** the pawnshop in Taiping Ward, met on the first walk to
  Rat Alley.
- **Fix:** open his shopfront (a counter under a raised shutter, with
  room to walk up) or move him onto the street. Hide any nameplate
  whose owner is behind solid geometry.
- **Check:** from the south and from the main street, the Mr. Ho
  prompt appears from walkable ground. Buy one item and sell one:
  stock, bag and cash each change once.

### F6. Kills and XP land while the Courier only climbs or falls

- **Wrong:** kills and XP are credited while the Courier is on a
  stair or in freefall, likely from enemies left on a level the
  Courier is leaving, dying as falls. It inflates early levels (level
  6 before the fourth main quest).
- **Where:** stair flights and dives down the Throat.
- **Fix:** an enemy that dies by falling, or by its level unloading,
  pays no XP, loot or kill credit unless the Courier hit it in the
  last 5 s. Return stranded enemies to safe ground once they lose the
  Courier.
- **Check:** climb two stair flights, then dive three levels from The
  Leap with live packs behind, without swinging a weapon. The XP bar
  and every kill counter (quests, bounties, the ending card's kills)
  are unchanged. Then pull one enemy over a rail with the grapple: it
  pays its credit exactly once.

### F7. Desktop right-click aim is a hold, not a toggle

- **Wrong:** on desktop, crossbow aim lasts only while the right
  button is held; it drops on release.
- **Fix:** right-click toggles aim by default: one click stays aimed,
  a second click goes back to the hip. Holstering, a conversation or
  a death clears aim. Hold-to-aim stays as a setting.
- **Check:** with the crossbow drawn, one click and release leaves
  first-person aim on while you move and shoot; a second click turns
  it off with the crossbow still drawn. Holster, swing the jian in
  third person, then repeat after a talk and after a respawn. The
  setting switches it back to a hold.

### F8. Damage with no attacker on screen

- **Wrong:** HP fell from 66 to 12 on the Rain Well stair with no
  enemy on screen and no warning.
- **Where:** the Rain Well stair between the Lantern Market and
  Taiping Ward.
- **Fix:** find what hit (most likely a gunner or caster firing
  through a gap from off screen), and either move it out of reach of
  the stair or give it a line of sight the player can see. Any attack
  from off screen gets a mark at the screen edge before it lands.
- **Check:** climb the stair three times at level 4. No damage lands
  unless its source is on screen or marked at the screen edge at
  least 0.5 s first.

### F9. Dialogue blocks walking, and quests hide the shop

- **Wrong:** dialogue and a giver's call pop up mid-walk and block
  movement until dismissed; some turn-ins pay before the player
  reaches the choice in the talk; a quest branch can replace a
  vendor's shop line.
- **Fix:** a call shows as one line the player can open or ignore,
  never a modal while walking; talk starts only when the player asks.
  A turn-in pays once, after the player confirms it. A vendor's shop
  stays selectable while a quest with them is active.
- **Check:** walk from the square to Rat Alley while a giver calls:
  the Courier never stops. Walk past a giver with a ready turn-in,
  then go back and finish it: the reward line shows once, after the
  choice. Reopen the same giver and buy one item and sell one.

### F10. "Call the Dragon Line" shows while the line is asleep

- **Wrong:** the call prompt appears before the Dragon Line is woken,
  and does nothing.
- **Fix:** show the prompt only once the line is woken. Before then,
  a dock's sign shows it is locked and offers no travel prompt.
- **Check:** on a fresh save, no "Call the Dragon Line" prompt shows
  anywhere before the quest that wakes the line; a dock visited
  before then shows its locked state and zero travel prompts.

### F11. Enemies stick behind walls, and lunges leave the street

- **Wrong:** enemies behind a wall stand idle or stuck in chase while
  in reach, and a chained lunge among low awnings carries the Courier
  metres off line.
- **Fix:** an enemy whose path closes walks round the wall or gives
  up the chase and returns home. An attack lunge stops at the edge of
  walkable ground.
- **Check:** lead a chasing enemy to a blocked corner three times: it
  detours or disengages within 3 s every time. Chain lunges along a
  Lantern Market backstreet: the Courier never leaves the street or
  goes over a rail.

### F12. Messages overlap and slide under the controls

- **Wrong:** the level-up banner covered a loot line, the loot feed
  slid under the move stick, and "The black water bites" stacked
  three times.
- **Fix:** one message at a time in one place, repeats merged, and
  nothing over the controls or outside the safe area.
- **Check:** in portrait and landscape, force a loot drop, a level-up
  and the black-water warning close together. Every visible line sits
  inside the safe area and clear of the controls, with zero overlaps
  and zero duplicated lines.

## 2. Five borrows, ranked

### Borrow 1. Fair fights: every attacker waits its turn, and is seen

**Lifts:** M7 5 → 7, A5 6 → 7.

**Build.** Ordinary melee is already held to two swinging at once. Put
every attacker under the same budget, give every attack a tell the
player can read, and give the big ones an answer.

- **Two attack slots:** gunners, crossbowmen, talisman casters,
  elites, rares and the dragon's adds all need one of two slots
  before they start a wind-up, and hold it from the first tell until
  the last damage lands. Without a slot an enemy circles, reloads,
  re-aims or takes cover at 6 m or more. The dragon holds one slot
  itself, so a boss moment is the dragon plus at most one add.
- **Pulls:** one pull wakes at most four enemies. Space the Crown's
  landing and the Storm Temple's casters so walking into one pack
  never wakes a second. Ranged packs (the Red Pole Den gunners, the
  storm monks) fire one at a time, at least 0.6 s apart, and only
  start a tell with a clear shot.
- **Tells, family by family:** each damaging attack has its own pose
  and, for heavy or area hits, a cinnabar brush stroke on the paving
  where it will land, starting together. Red on the ground means
  leave. A Rat Gang club wielder plants its foot and lifts the club
  for at least 0.5 s. A Neon Visor gunner braces and traces a thin
  lane for at least 0.75 s. A Storm Temple monk draws a paper seal
  into a circle for at least 0.9 s before its marked floor goes live.
  The dragon raises its head and shows its slam's footprint for at
  least 1 s. Named elites such as Rat King Lo get at least 0.8 s and
  open with their own name card even inside a pack, so their first
  hit is never the first sign of them.
- **Answers:** a missed club swing leaves a short opening; the gunner
  reloads after a burst; a monk struck mid-cast staggers and its seal
  breaks; after the slam sequence the dragon rests with its pearl open
  to strikes for at least 1.5 s.
- **Off-screen warning:** when an enemy out of view starts a wind-up
  at the Courier, a small cinnabar ink arrow at that screen edge
  points at it at least 0.5 s before the hit, and pulses once on
  release. One arrow per attacker, at most two at once. Pose and floor
  mark both read in a dark street with the sound off.

**Check:** the autopilot (godmode off) and one hand fight in each of
the six bands, plus the Crown landing, the Rain Well stair, the Red
Pole Den, the Storm Temple and the dragon, log every attack start.
Pass: at most two enemies in a wind-up on the Courier at any moment
(the dragon plus one add on the Crown); no more than four enemies
aggroed within 10 s of stepping off the Crown lift; zero hits from an
enemy off screen without an edge arrow at least 0.5 s before; every
damaging attack's tell at or above its family's time. Record five
attacks of each family in portrait, one pass with the sound off: with
normal gear, a player dodges the club, breaks line of sight on the
gunner, interrupts the cast and lands a hit in the pearl window. Step
into each floor mark on purpose: the hit lands where it showed.

**Source.** The outside bar for fair fights, where no room scores
above 6: at most two attackers on the hero, every hit telegraphed, a
warning for an attacker off screen. Cratefall is closest: "Telegraph
rings and cones, off-screen attacker arrows at the screen edge ...
elite mechanics with a tell and an answer" (its merged review, M7 6),
with the red floor shape and a 0.5 s shortest wind-up in its media
(`showcase-zone-clean-room/docs/media/combat/telegraph.jpg`, "Red
floor shapes mean leave; each attack has its own wind-up pose; the
shortest is 0.5 s"). Take its arrows, floor marks and answers, not its
pulls: its own review faults it for three or four attackers at a camp.

### Borrow 2. A map of every level you can plan a route on

**Lifts:** U7 5 → 7, W10 4 → 6 (with F1, F3, F4 and F5).

**Build.** Keep the stack of nine levels as the map's first page, with
the Courier's level, the target's level and each band shown. Tap a
level to open its plan, opening on the Courier's level by default: a
top-down survey in the city's own ink, like a ward map brushed on
silk.

- **On every plan:** streets and bridges in pale wash, buildings as
  ink blocks, the wells as open circles with a hatched lethal rim,
  black water hatched, stairs, lifts, cable car and monorail stations
  and Dragon Line docks as glyphs, and every named place by name. Each
  stair landing is labelled with where it goes, and pins at both ends
  of a flight match.
- **Fog:** a street stays washed out until the Courier has walked
  within about 25 m of it; a fresh save shows only the square and its
  arch.
- **Pins:** "!" and "?" givers, the bounty wall, vendors, happenings
  while live, found seals and caches ticked off, and the tracked
  objective as a labelled pin with a dotted route along walkable
  ground, the same route the waypoint follows.
- **Between levels:** when the target is on another level, the plan
  draws the route to the stair, lift or ride, ending at a connector
  pin labelled with where it goes ("↓ to the Lantern Market"), and
  says the next leg ("walk", "ride" or "glide"). Locked lines show as
  locked. The target's level glows on the stack page.
- **Legend and controls:** one strip of at most ten glyphs that folds
  away. Zoom, pan and one-tap recentre work by touch and by mouse.
- **In the street:** draw the same well rims and black water hatching
  on the minimap, so a lethal edge shows before you step off it. Ring
  the wells with cinnabar rails and put numbered enamel plates on
  every stair and lift, so each turn on a tracked route has a plate
  or a landmark in view from the last safe stretch.

**Check:** all nine levels have a plan, and every stair flight has
matching pins at both ends. On a fresh save, Taiping Ward is at most
a fifth revealed. Plan and walk four trips from the map alone, in
portrait, landscape and desktop: the square to Rat Alley, the Lantern
Market down to the Ghost Alleys by a legal way, the Sump landing to
Fort Breach, and the last lift to the Crown. Each reaches its target
with no dead end and no fall; opening the map again after a change of
level shows the route going on from the real landing. A locked Dragon
Line stop shows as locked.

**Source.** Sky Reach: "A parchment map with fog, "!" and "?" pins,
shrines, a legend by altitude, Road, Underglow and Heights filters,
zoom and recenter ... so you can plan a route through the cube" (its
merged review, U7 7; `sky-reach-clean-room/docs/media/hud/map-p.jpg`).
Brasscap adds the tracked objective "as a labelled pin with a dotted
route" (its merged review, U7 7). Both are vertical rooms; the stack
page already does the altitude legend's job. The plates and rails are
the outside bar for built-well routes: a landmark always in view and a
railed edge wherever a path runs beside a lethal drop.

### Borrow 3. A camera that pulls in, never through

**Lifts:** P4 4 → 6, G4 5 → 6, P2 5 → 6 (with F3, F5, F6 and F11).

**Build.** In a city of narrow lanes the chase camera must never sit
inside masonry, and the street must never stop the Courier.

- **Spring arm:** each frame, sweep from the Courier's shoulder to
  where the camera wants to be, and stop the camera in front of the
  first solid hit: walls, awnings, roofs, signboards, pavilion eaves.
  It pulls in within one frame and eases back out over about 0.3 s
  once the way is clear.
- **Thin things fade:** poles, lamp posts, wires, station lamps and
  balustrade posts between the camera and the Courier fade to their
  ink outline instead of blocking the view or pulling the camera in.
- **Tight fights:** in a lane under about 4 m wide with an enemy
  targeted, the camera rises and pitches down over the shoulder so the
  Courier and the target are both in frame.
- **Talks and boarding:** a dialogue close-up and the monorail boarding
  view pick an angle with a clear line to the speaker or the carriage.
- **Near fade:** an enemy too close to the lens fades out cleanly, or
  the camera steps back from it: no white ghost over the lower frame
  and no speckles where an enemy's legs sit in the fade band.
- **No snags:** the Courier steps up and slides along low street props
  (barrels, stools, crates, kerbs up to knee height) and wall corners
  instead of stopping on them.

**Check:** walk and turn a full circle at five places (the Taiping
lanes, Rat Alley, the Heart Pavilion under its roof, a Lantern Market
stall and monorail boarding), talk to two givers, and fight Rat King
Lo, saving a frame every 0.5 s. Pass: the Courier is visible in every
frame; no frame where one wall surface within 1 m of the lens covers
more than a third of the view; no white silhouette over the lower
frame; the speaker in every talk is unblocked; Rat King Lo and the
Courier are both on screen in at least 95 % of the elite fight's
frames. On ten waymarked lanes, no stop of more than 0.5 s against a
prop under knee height.

**Source.** The outside bar for physics and camera, where no room
scores above 6: the PS5-feel plan's first order, "a camera spring arm
that never ends up inside rock", with Breath of the Wild's camera that
pulls in rather than clipping through and nothing you walk on that
snags (the catalogue's P4 entry). Every room falls short here, so the
shape comes from the bar, not a room.

### Borrow 4. The Stack talks back: other couriers, a radio, givers with hours

**Lifts:** M1 5 → 7, U10 4 → 6, M4 6 → 7, A7 5 → 6.

**Build.** The city should feel full of other people with jobs, not
only the Courier.

- **Other couriers:** eight to ten named runners of the Stack, each
  with a level and a title on their nameplate ("Lv 9 · Ah Fai ·
  Rooftop Runner") and a hat or a carried parcel that sets them apart.
  At least four work the opening route (the square, Rat Alley, the
  Lantern Market); the rest work the band that fits their level. They
  take the stairs and rides between levels, fight packs on their own,
  trade hand signals, rest at the teahouse and the noodle stall, and
  two or three converge on a live happening (a Neon Visor Raid, the
  Blackout). They never join the Courier's fights or take loot.
- **The ward radio:** one icon with an unread badge in a corner. The
  badge counts only lines that matter to the player (a happening
  starting, a giver calling, a reply to them) and clears when read.
  It opens to tabs (Ward, Trade, Happenings, System) with the other
  couriers' lines, at least twelve, each tied to something the player
  can see: a courier's job, a happening, the player's own milestone.
  The same person, place and timing hold on the radio and in the
  street. The player cannot type: four to six quick replies and emotes
  ("收到 Copy that", "Thanks", "On my way", "Need a hand?"), and a named
  courier answers within 10 s, pointing at something nearby. At rest,
  at most two unsolicited lines a minute; more during a happening.
  Lines never print on the HUD itself. On a level-up a couple of
  couriers congratulate you.
- **Givers keep hours:** each named giver on the square has a routine
  of two or three stops within a 15 s walk of their post (Sergeant
  Lam checks the arch and walks a short patrol, Granny Mei carries tea
  out to the banyan, Keeper Tam trims incense and sweeps the shrine
  steps), with a live map pin that moves with them. They stop and
  stay for a talk or a trade until it ends. In a talk, the close-up
  cycles at least three gestures (a nod, a pointed hand, a bow).
  Townsfolk within 10 m of a fight flinch, step back or duck into a
  doorway, and come back once the street clears.

**Check:** on a fresh 15-minute session, at least three different
named couriers are seen in Taiping Ward and at least two at the first
happening; the radio badge lights for the first happening. On portrait
and desktop the radio opens in one tap or click, a quick reply posts
and draws an answer within 10 s, the badge clears on read and returns
with the next line, and at rest it carries two or fewer unsolicited
lines a minute. Each square giver is seen at two or more stops over 10
minutes, and a five-line talk shows at least two gestures. During the
Blackout fight, Priest Shek and the townsfolk react. Talking or
trading during a routine gives zero duplicate rewards and never hides
a vendor's shop.

**Source.** Cratefall, the only room above 6 on feeling alive: "38
town and outpost NPCs, porters on routes, named simulated adventurers
with levels and titles who fight beside you and gather at the drop,
zone/trade/group chat" (its merged review, M1 8), and chat that is "an
icon with a badge that opens to tabs and one-tap replies and emotes"
(U10 7). It runs about a dozen named adventurers. Media:
`showcase-zone-clean-room/docs/media/features/zone-chat.jpg`,
`features/adventurers.jpg`, `clips/town-life.mp4`. Its review faults
its chat at seven lines a minute and a badge stuck at "9+", hence the
caps here. The giver routines come from the outside bar for NPC
animation (a WoW or GW2 hub: routines, an idle and a talk loop each),
where no room scores above 6.

### Borrow 5. A quiet HUD that changes with what you are doing

**Lifts:** U3 4 → 6, U5 6 → 7, U11 5 → 6 (U4 stays `?` until a real
phone).

**Build.** Three contexts, each showing only what it needs, over the
same slots in portrait, landscape and desktop.

- **Exploring:** the minimap with the level name, one line under it
  for the quest and its current step (at most about 8 % of the
  portrait height), the ward radio icon and the thumb cluster at rest.
  HP, XP and level are hidden; XP shows for 3 s when it changes. Full
  steps live in the journal.
- **Fighting:** the quest line goes; HP comes in with the first hit
  taken or dealt and fades 3 s after the last enemy drops; a target
  frame shows the target's name, level, HP and a wind-up bar.
- **Happenings:** the event's countdown and one progress count take
  the quest line's slot, and the quest line comes back when it ends.
  There is one counter, never an event counter beside a quest counter
  for the same job.
- **One notice lane:** banners (level-up, place cards, happenings)
  show one at a time, queued, 2.5 s each, high in the frame. The loot
  feed shows at most two lines, merges repeats ("Scrap Iron ×3"), keeps
  the long record in the bag, and never enters the middle of the
  screen. The same warning shows at most once per 10 s.
- **The middle belongs to the city:** nothing in the box from 30 to
  70 % of the width and 22 to 75 % of the height but prompts, damage
  numbers, the crosshair and the waypoint.
- **Thumbs that never move:** at most seven action buttons in any
  state. With the crossbow drawn, fire takes the main attack slot,
  reload folds into fire, and aim sits in a context slot; the
  off-hand fire button goes. Jump and dodge keep their places from
  exploring through melee and ranged. The main button is about 18 %
  of the landscape safe-area height, every other at least 44 pt.
- **Hints once:** a short, device-worded hint the first time the
  Courier is in reach of the banyan anchor, nears a signed umbrella
  drop, or opens the map's level stack. It clears after the action
  and never returns after a reload. The settings page loses its
  paragraph of touch instructions.
- **Desktop:** a target frame above the hotbar, a buff row beside it
  (charms, tonics, the umbrella while open), a cooldown sweep on each
  slot, and slots used less than once a minute moved into the menu
  bar.

**Check:** screenshots at 402×874, 874×402 (with safe-area insets) and
desktop. At rest on Nine Dragon Square: no HP, XP or level, and at
most five HUD elements outside the thumb cluster. Mid-Blackout fight:
at most one banner and two loot lines in any frame, and nothing in the
middle box but numbers and prompts. Crossbow drawn on a phone: seven
buttons or fewer, and zero buttons that moved from where they were in
melee. Thirty seconds after the last kill: no HP bar. During the Neon
Visor Raid: one countdown and one count, then the quest line back. On
a fresh save each hint shows once, and zero times after a reload.

**Source.** The outside bar for a quiet HUD, where no room scores
above 5: one chip under the minimap that an activity takes over, one
toast slot for 2.5 s, HP only in combat, chat as an icon with a badge,
right-thumb buttons that never move (the catalogue's U3 entry).
Cratefall's notice lane shows the one-banner, two-line-feed shape
(`showcase-zone-clean-room/docs/media/hud/busy-fight.jpg`, "The notice
lane shows one thing at a time and the feed two") and its desktop
target frame (`hud/fighting-d.jpg`; its merged review, U5 7). Brasscap
shows hints once, in context, worded for the device (its merged
review, U11 7).

## 3. Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; every other criterion keeps its review score. U4 and P6 stay
`?` until a real phone.

| Id  | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G4  |   5 |     6 | B3 no camera in walls; framed fights, talks |
| W10 |   4 |     6 | F1 routed waypoint, F3–F5; B2 plans, plates |
| M1  |   5 |     7 | B4 couriers, radio, givers with hours       |
| M4  |   6 |     7 | F9 no blocking talk, shop kept; B4 radio    |
| M7  |   5 |     7 | F8; B1 two slots, tells, answers, arrows    |
| M9  |   6 |     7 | F7 right-click aim toggles                  |
| A5  |   6 |     7 | B1 a tell pose for every attack             |
| A7  |   5 |     6 | B4 routines, talk gestures, fight reactions |
| U3  |   4 |     6 | F12; B5 context HUD, one notice lane        |
| U5  |   6 |     7 | B5 target frame, buffs, cooldowns           |
| U7  |   5 |     7 | B2 nine level plans, fog, pins, route       |
| U10 |   4 |     6 | B4 radio icon, badge, quick replies         |
| U11 |   5 |     6 | F3 lit anchor, F10; B5 hints once           |
| P2  |   5 |     6 | B3 camera and near fade; F5, F12            |
| P4  |   4 |     6 | B3 spring arm, no snags; F3, F5, F6, F11    |
| P5  |   6 |     7 | F2 Crown retry; F4 door; F1 no water falls  |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 6.50 |  6.67 |
| W        | 6.92 |  7.08 |
| M        | 6.25 |  6.75 |
| A        | 6.00 |  6.25 |
| U        | 5.70 |  6.50 |
| P        | 5.50 |  6.17 |
| Overall  | 6.14 |  6.57 |

Held back on purpose: W10 stops at 6, the best any room reaches,
since the level-band-by-distance part of its bar is untouched. A7
stops at 6 for the same reason. M6, M12 and W9 should rise once
navigation and fights stop costing momentum, but that is for a played
review to say; F1 also removes the two waypoint falls that counted as
set pieces in the timed window.

Confirm the projection with one fresh level-1 run by hand through all
22 main quests to the ending and "Walk the Stack", on the intended
routes with earned gear, including the three dungeon entrances, a
Crown retry and the first endgame bounty.

## 4. Not this round

- **Secrets that announce themselves and a busier middle (W8 5, W9 6,
  M6 6):** six signposted detours with paid finds and ten street
  vignettes on the opening route; the strongest borrow left out.
- **Cast shadows (G3 6):** there is no shadow pass, so the Courier and
  enemies float on the paving.
- **A detailed loading screen (U2 5):** a title on black today.
- **A money sink (M5 6):** runs end on 75k to 137k 文 against about 35k
  of upgrades; late smith tiers, wardrobe rewards, smoother elite pay.
- **Con colours and grey givers (M2 7):** already 7, but cheap.
- **Happenings with a fail branch and a beacon seen from afar (W11
  7):** already 7.
- **NPC and hero models (A1 6, A6 5):** blocky shared rigs and dark
  block faces; a model pass, not a borrow.
- **Stair pace:** 14 to 22 s per flight; the room's own open question.
- **The bounty board under the ending card:** the room's own loose
  end; the review saw the board open after "Walk the Stack".
- **Play it on the iPhone 17 Pro (U4, P6):** frame rate, memory (about
  560 MB steady), Safari resume, safe areas, touch feel and the audio
  mix are all unmeasured.
- **A real 360° orbit (P3 5):** box towers and flat walls seen close.

## Where the drafts differed

- **Fifth borrow: camera (Opus) or secrets and density (Codex).** Kept
  the camera. It lifts P, the room's weakest category (5.5), and P4 at
  4 is one of its lowest rows; the secrets borrow lifts W, its
  strongest (6.92). Codex had the camera as a fix-first item; its
  camera half is Borrow 3 and its stuck-enemy and lunge half is F11.
- **The attack budget:** Codex put it in fix-first ("Stop unseen
  pile-ups"), Opus in Borrow 1. Kept it in Borrow 1, since the review
  lists it as a gap, not a fix, and joined Codex's family-by-family
  tells and answer windows to Opus's slots, pull cap and edge arrows.
  The Rain Well stair damage stays a fix (F8).
- **The HUD borrow:** Opus aimed at U3 and U5 (a desktop target frame
  and buff row), Codex at U3 and U11 (fixed thumbs, hints once). Joined
  both, and added a cooldown sweep so the desktop row meets the
  review's U5 note.
- **Fix-first items only one draft had:** Codex's first pin to Lam (in
  F1), overlapping messages (F12), the shop hidden by quest branches
  (F9) and the locked dock state (F10); Opus's Rain Well stair damage
  (F8) and the dead Dragon Line prompt (F10). The review supports each
  (W1, U3, U4, M4, M7, U11). Dropped Opus's ending-card bounty board
  item: it comes from the room's own loose ends, not the review, which
  saw the board work after "Walk the Stack".
- **The Crown retry:** Opus allowed HP and phase to reset or stay
  together; Codex reset to phase one at full HP with the adds cleared.
  Kept Codex's full reset: one clear state, one clear check.
- **Couriers and radio amounts:** Opus eight to ten couriers, Codex
  four. Kept eight to ten, nearer the source's dozen, with Codex's four
  on the opening route. Radio at rest: two lines a minute (Codex), with
  an answer within 10 s (Opus).
- **Projections:** W10 to 6, not Codex's 7, since no room reaches 7;
  M1 to 7, as Codex had, since the borrow covers every part of that
  row but ghosts and notes; A7 to 6, as Opus had; M6 held, with the
  secrets borrow left out.

```json
{"room": "Nine Dragon", "slug": "nine-dragon", "author": "merged",
 "review_sha": "344f9b5a3eadb1b6d6299730e476e523cfd19308",
 "fix_first": ["Waypoint routes along walkable ground, first pin on Lam",
               "Crown retry resets dragon HP and phase together",
               "Rat Alley wall tap out of the facade, anchors in view",
               "Fort Breach door wins its interact over the dock",
               "Mr. Ho reachable, no nameplate through walls",
               "No XP or kills from falls while climbing or diving",
               "Desktop right-click aim is a toggle",
               "No damage from unseen attackers on the Rain Well stair",
               "Dialogue never blocks walking; quests never hide shops",
               "No Dragon Line prompt while the line is asleep",
               "Enemies detour walls; lunges stay on the street",
               "Messages never overlap or slide under controls"],
 "borrows": [{"title": "Fair fights: every attacker waits its turn",
              "criteria": ["M7", "A5"], "source": "outside"},
             {"title": "A map of every level you can plan a route on",
              "criteria": ["U7", "W10"], "source": "Sky Reach"},
             {"title": "A camera that pulls in, never through",
              "criteria": ["P4", "G4", "P2"], "source": "outside"},
             {"title": "The Stack talks back: couriers, radio, hours",
              "criteria": ["M1", "U10", "M4", "A7"],
              "source": "Cratefall"},
             {"title": "A quiet HUD that changes with what you do",
              "criteria": ["U3", "U5", "U11"], "source": "outside"}],
 "projected": {"G": 6.67, "W": 7.08, "M": 6.75, "A": 6.25, "U": 6.5,
               "P": 6.17}}
```
