# Round-1 brief: Mossgate Hollow (opus draft)

> Written by: Claude (opus brief writer, round 1)

- **Room:** Mossgate Hollow (`mossgate`), repo
  `~/projects/game-demos/mossgate-clean-room`
- **Review:** `ZR/cleanroom-mossgate/REVIEW.md`, at room SHA
  `3fa7f64919a847b1077499d4aa4972a02abca252`
- **Overall:** 5.76 (two `?`: U4, P6)
- **Categories:** G 5.67, W 6.17, M 6.33, A 6.12, U 5.10, P 5.17
- **Weakest:** U (5.10), P (5.17), G (5.67); every category is under
  7. Lowest rows: U2 0, M1 4, W10 4, U3 4, U10 4.
- **Author:** opus
- **Date:** 2026-12-01

Read from the merged review: the zone's heart (the lamplighter
pillar, the meadow toys, the second land below, the parchment UI) is
already there. What holds it back is where the player loses the next
decision (waypoints, the Millrace exit, the camera, dead hub services,
the finale's order), an empty world with no one else in it, a busy
HUD, and thin ground between the landmarks. This brief fixes the
broken first and spends the five borrows on presence, the camera, the
walk between places, the HUD and the finale.

## Fix first

Everything broken, before any new work. Each item is words only and
stands alone.

**F1. There is no loading screen.** A cold start shows a blank page,
a flat sky, then the world, with no art, words or progress. Build a
loading screen in the storybook look before the first frame of the
world: a painted picture of the Hollow at first light; progress drawn
as the lamplighter's flame growing along a wick, with three or four
named stages in the zone's voice ("Waking the hills", "Calling the
folk home", "Lighting the braziers", "Under the hills"); one line of
lore or a tip from the Hollow's folk, changing every 5 s; and a small
thing to do while waiting (tap to light lanterns on a string, each
one glowing as it catches). Check: on a cold load with the network
throttled to a slow phone, the loading screen is the first thing
drawn, every stage name shows in order, at least two lines rotate,
and the title follows with no frame of the bare world in between.

**F2. The first frame is upside down.** Every boot shows the terrain
and the pond from below before the title camera settles. Check: a
frame-by-frame capture of a cold boot (every 50 ms from first paint
to the title) shows no frame with the camera under the ground or the
water.

**F3. Chapter two points at the wrong country.** The Meadow Wakes'
waypoint and map pin send a level-1 hero to the South Gate, about
200 m off in the level 16-18 Barrow Downs, instead of the four meadow
braziers. Point every area goal at the nearest open objective (the
nearest unlit meadow brazier), and never at a gate or region beyond
the quest's band. Check: on a fresh save just after First Light, the
waypoint, minimap and map all point at a meadow brazier within
150 m, and following the arrow to all four never shows a region
banner above levels 1-3.

**F4. The Ford Brazier sits beside Old Gulper.** A level-1 objective
lies in a level-10 elite's reach, on a ledge under a cliff, and
Gulper kills the hero on the approach. Move the brazier (or Gulper's
lair) so that lighting it never wakes him, give the brazier a ramp
from the road, and let Gulper's lair be seen and avoided: a marked
den off the road, his red level showing from 40 m. Check: ten runs
of a level-1 hero walking the marked route to the Ford Brazier and
lighting it; Gulper never turns on the hero, and no run stops against
the cliff.

**F5. The Millrace's gold finish drops you into Old Gulper.** The
barrel's finish pool sends a level-3 hero into a level-10 elite, the
medal card and Gulper's name and bar draw on top of each other, and
the ravine has no visible way back up. Move the finish pool out of
any elite's reach, add a path, steps or a rope lift from the pool
back to the mill pond, and show the medal card on its own. Check:
finish the Millrace at level 3 with gold; no foe above level 5 turns
on the hero, the walk back to the mill pond takes under 40 s by a
path you can see from the pool, and no two HUD panels overlap.

**F6. The bounty board can't be opened.** The board by the gate is
found and named, but it gives no prompt, and no talk or menu opens
the bounties, so ready rewards can never be claimed. Check: walk up
to the board, a "Read the bounties" prompt shows within 3 m, the
bounty window opens on it, a ready bounty pays its acorns, and its
trophy hangs on the inn wall.

**F7. The stable and the root lift do nothing.** Bryony's "Visit the
stable" just repeats her greeting, and Burdock's "Ride the root lift"
has no effect. Check: "Visit the stable" opens the stable (the loaner
boar and the sty for a boar you have won) within 2 s; "Ride the root
lift" carries the hero between the Lantern Market and the Hollow in
a short ride and sets them down at the other end.

**F8. Lamp Oil is used up and never relights the flame.** The item
says it relights your flame anywhere, and doesn't. Check: let the
staff's flame go out in Dewfall Meadow, use one Lamp Oil, and the
weapon burns again with a full flame timer, which then counts down.

**F9. The ending celebrates too early.** "Morning, all the way down"
fires when the Cold Hearth is lit, while Old Hush still stands at
most of his health. Check: with Old Hush above zero health, the
hearth cannot be lit and no ending banner shows; after he falls,
lighting the hearth plays the banner once.

**F10. Right-click on desktop is not aim.** On desktop right-click is
the heavy attack and its held charge. With a bow or sling drawn,
right-click should toggle first-person aim (click once to aim, again
to stop; a setting for hold), and the heavy attack moves to a key
shown on the action bar. Check: on desktop with the longbow, one
right-click enters first person and stays there with no button held;
a second right-click returns to third person; the heavy attack still
works from its new key.

## Five borrows

### 1. Other folk on the roads, chat, and a Hollow that keeps hours

Lifts M1 4 → 6, M4 6 → 7, U10 4 → 6, A7 5 → 6.

**Build:** Make the hills feel shared, in the zone's own fiction:
other travellers come through the four gates and work the hills, and
the Hollow's folk keep a day.

- **Wayfarers:** about 10 named travellers live at a time (two-part
  folk names, a level, and a title from the bounty board's joke
  titles, such as "Pip Dunnock, level 5, Bane of Burrbacks"). Each
  works the band that matches their level: fights its foes, relights
  fires the snuffers put out, runs its courses and rests at its
  fires. At least two are in or by the Hollow in the first two
  minutes of a new save. Three or more gather at a happening (a
  snuffer raid, Mistfall's beacons, the Walking Hill). They never take
  the hero's kills or loot.
- **Their marks:** every course's board lists the best times of three
  wayfarers beside your own, so a course has names to beat.
- **Chat:** an icon with a badge, opening to tabs (Hills, Trade,
  Near) with five to six one-tap replies and emotes (wave, cheer,
  thank, "on my way", "need a light?"); the player can't type.
  Wayfarers talk at one to three lines a minute, never more than four,
  and most lines answer something real: the rain starting, a raid at
  the Gate Brazier, the Walking Hill striding past, your level-up
  ("Look at that glow! Well lit!"). A reply or emote from you gets an
  answer within 10 s. The badge counts only lines that name you or a
  happening, so it is empty most of the time. On desktop, chat is a
  dock bottom left with the same tabs.
- **The Hollow keeps hours:** at least 8 of the Hollow's folk walk a
  routine of three or more stops over the 26-minute day (their work
  spot at morning, the pond or the cart at midday, the Kettle and Wick
  at dusk, a lit window at night), plus two or more townsfolk who give
  no quests (children chasing soot sprites, a drover with his sheep).
  Each has an idle and a talk loop.

Check: stand at the pond for five minutes of game time: four or more
folk walk to a new spot, two or more wayfarers pass through, and chat
shows 3 to 12 lines; level up and a wayfarer answers in chat within
10 s; a snuffer raid draws three or more wayfarers; open the chat,
tap a reply, and it posts and is answered.

**Source:** Cratefall (M1 8, U10 7; A7 best 6, outside bar a WoW or
GW2 hub on routines). Its merged review: "38 town and outpost NPCs,
porters on routes, named simulated adventurers with levels and titles
who fight beside you and gather at the drop, zone/trade/group chat
with LFG, 'ding! grats' on a level"; its weakness, chat at seven lines
a minute and a badge stuck at "9+", is why this brief caps the rate
and the badge. Media:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/clips/town-life.mp4`
(9 s, townsfolk walking their routes),
`.../features/zone-chat.jpg` (tabs, quick replies, emotes),
`.../features/adventurers.jpg`.

### 2. A camera that shows the fight and the speaker

Lifts G4 5 → 6, M7 6 → 7, P4 5 → 6 (and A7 with borrow 1).

**Build:** The camera sits so close in portrait that the hero hides
whoever you talk to or fight, tucks into walls and trunks, and loses
attackers off screen.

- **Pull the boom out:** in portrait, the hero stands in the lower
  third and is about 12-18 % of the screen's height (today the hero
  fills the middle), with the camera a little higher so the ground
  ahead shows. Landscape and desktop keep the same proportion.
- **Frame the fight:** with a foe engaged, the camera turns up to
  about 20° to keep the hero's target and any second attacker on
  screen. A soft lock: tap a foe, or the nearest foe ahead within 8 m
  is taken; swings lift to reach a locked floating wisp in reach, and
  one out of reach shows a small "too high" mark that says reach for
  the sling.
- **Warn from off screen:** any foe winding up an attack on the hero
  from outside the view shows an arrow at the screen's edge, in its
  level colour, from the start of the wind-up (at least 0.5 s before
  the hit).
- **Frame the speaker:** on talk, the camera moves within 0.5 s to
  an over-the-shoulder shot of the speaker: their head and shoulders
  fill about a third of the portrait height, the hero is at most a
  shoulder at the frame edge, and their talk gestures show. The hero
  stops at least 1.2 m away and never stands inside them. On leaving
  talk the camera returns.
- **Never inside the world:** the camera pulls in before it passes
  into a wall, roof, trunk or rock face, and the hero is never hidden
  behind geometry for more than 0.3 s.

Check: bot-walk the yard's west wall, the inn, the cottages, the
drover's east approach, the ford's rock face and the thicket's
trunks, capturing every 0.25 s: no frame has the view inside a mesh.
Talk to Wren, Granny Teasel, Bryony and Marigold in portrait: each
speaker's face is in frame and clear of the hero. Fight a pack of four
mosslings in portrait: every hit the hero takes came from a foe on
screen or one marked by an edge arrow first.

**Source:** Cratefall for the shapes (M3 8: "each conversation is a
framed close-up with lines and offers"; M7 6: "off-screen attacker
arrows at the screen edge"), and the outside bar for the collision
(P4, the PS5-feel order: a spring arm that never ends up inside rock;
Breath of the Wild pulls the camera in rather than clipping). Media:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/hud/conversation-p.jpg`
(speaker in close-up, line and replies over the scene).

### 3. Between the landmarks: roads that lead, ground that tells you where you are

Lifts W10 5 → 6 (after F4, F5), G2 5 → 6, G5 6 → 7, P1 5 → 6,
P3 5 → 6.

**Build:** The sites are dressed; the walk between them is bare green
slope, plain tan block walls, banded slab cliffs and flat cave floors,
and straight lines snag.

- **A made thing every 30 m of road:** on every road from the
  Hollow's gates out to each region and course: drystone walls with
  mossy tops and through-stones (in place of the plain block walls,
  the yard's included), stiles and gates, waymark stones carved with a
  flame that glow once their region is woken, hay ricks, sheepfolds,
  log benches, wayside shrines with small offerings, hedgerows, peat
  stacks in the bog, rope-and-post rails on the quarry rim.
- **Each region its own ground:** meadow a warm gold-green with
  daisies and buttercups; thicket deep moss, ferns, leaf litter and
  mushrooms; bog rust sedge, reeds, cotton grass and black pools;
  quarry pale chippings, spoil heaps and tool racks; ridge short
  wind-combed grass, heather and bent thorn trees; downs pale chalk
  grass, barrow mounds and sheep tracks. Waking a region warms its
  own colours, never one shared lime.
- **Rock and caves:** break the banded cliffs into stepped ledges with
  moss and grass tufts and scree at the foot; give cave floors roots,
  stones, puddles and glowing moss; carve and lichen the Thornring's
  stones.
- **Roads that hold:** every waymarked leg walks clean; a drop beside a
  path gets a hedge, wall or rail; every course finish has a way back
  to its start within 30 m that you can see; the Long Stair's top
  pitch becomes dressed steps no steeper than 35°; the Archery Green
  bank gets steps. From any road one landmark is in view: a beacon
  tower, the quarry giant, the mill wheel or the Hollow's smoke.

Check: a bot walks every waymarked leg and logs any stop longer than
1 s against geometry: zero. Sample a point every 50 m along every
road: three or more made things within 20 m of each. Six HUD-off shots
of the six surface regions from a fixed height, banners hidden: a
viewer names all six by ground and colour alone.

**Source:** The outside bar for the roads (W10: no zone above 6; Wind
Waker's landmark always in view, Jake's "not … a low texture, blurry
cliff" from the road, a railed edge wherever a path runs beside a
drop), and Cratefall for the dressing and the ground (G2 7: "The
fields carry crates, outpost stalls, derricks, smelters, signal towers
and pallet racking that look like things people use"; G5 8: "Each band
reads at a glance by silhouette before its label"). Media:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/zone/brasswick-market.jpg`
(dense props at walking pace) and `.../zone/crate-fields.jpg` (a band
read by its ground and a landmark on the road).

### 4. A quiet HUD that changes with what you're doing, and hints once

Lifts U3 4 → 6, U11 5 → 7, U5 6 → 7, U6 6 → 7, U9 6 → 7 (with F3),
P2 5 → 6.

**Build:** In peaceful travel the HUD keeps HP, XP, acorns, five menu
buttons, the minimap and the tracker up; toasts stack two or three
deep with repeats; the opening hint never leaves.

- **Exploring:** the minimap, one chip under it with the tracked step
  and its distance, the flame timer as a ring round the weapon button
  while you carry a flame, and one menu button that opens the pack,
  quests, map, character and settings. HP and XP hide at full health
  out of a fight; acorns show in the pack and shop, and for 2.5 s
  after they change.
- **Fighting:** HP shows on the first hit or aggro, with a target
  frame (name, level in its colour, health); both fade 3 s after the
  last foe drops.
- **Activities:** a course, archery or the Thornring takes over the
  chip with its clock; nothing else is added.
- **Talking:** everything but the conversation hides.
- **Toasts:** one slot, 2.5 s each, queued; repeats merge into one line
  with a count ("Snuffers at the Gate Brazier ×3"); loot goes to a
  badge on the menu button, not a third stream.
- **The middle is the game's:** between 30 and 70 % of the width and 22
  and 75 % of the height, only prompts, damage numbers, the crosshair
  and the waypoint.
- **Minimap:** the next goal sits as a pip on the rim when it is off
  the disc; nearby marks are cut to the four that matter (goal, fires
  lit and cold, folk with a "!", foes).
- **Hints once:** each hint shows once, in context, in the device's
  words ("drag left to walk" on a phone, "WASD to walk" on desktop),
  and is retired the first time you do it. Add first-use hints for
  drawing the bow, the dodge and the touch zones. The desktop log
  drops "Find Wren Tallow by the hearth…" once Wren is met.
- **Desktop:** the chat dock, the target frame, and body
  text at 14 px or more at 1440 x 900.

Check: an idle exploring frame in portrait (10 s, nothing changing)
shows four HUD items or fewer besides the thumb controls. No frame
ever shows two toasts. Measured rectangles overlap nowhere in
portrait, landscape or desktop in five states: exploring, a fight,
archery with its clock, a course result with an elite nearby, and
talk. After chapter one the opening hint appears nowhere.

**Source:** The outside bar (U3: no zone above 5; Jake's rulings, UIP
2026-11-03 and HUDG 2026-11-19: nothing permanent and busy, one chip
under the minimap that an activity takes over, one toast slot for
2.5 s, HP only in combat; the rubric's sharper anchors for the middle
box). Closest today, Driftwood (engine): "Exploring shows a minimap,
one quest chip and a coin count; VITALS appears only in combat".
Brasscap for the hints (U11 7: "Hints come once, in context, and match
the device"). Media: Cratefall's
`~/projects/game-demos/showcase-zone-clean-room/docs/media/hud/README.md`,
"The quick wheel" (rare actions in one wheel, not on screen).

### 5. Old Hush as a set piece, and a "morning came" card

Lifts W5 6 → 7 (after F4, F5, F9), P7 6 → 7 (after F9), M12 6 → 7.

**Build:** Old Hush is a proper boss, but the Cold Hearth reads as a
flat grey cave, nobody beat him by hand (9,720 health), and the zone
ends on a chapter line and a talk, with no card.

- **A deliberate way in:** at the end of the last chapter's road, a
  curtain of cold mist across the Cold Hearth's mouth that you part by
  holding your flame to it, with a prompt ("Old Hush waits beyond").
  A lit brazier outside is the place you wake if you fall.
- **Dress the Cold Hearth:** a ring of six dead fire-stones round the
  great hearth, hanging curtains of old candle wax, Old Hush's cloak
  draped from the roof, frost on the stones, and one warm pool of
  light per stone once lit.
- **An entrance:** a letterboxed 4-6 s intro: the candles gutter, Old
  Hush rises out of the hearth ash, his name card ("Old Hush, the Last
  Snuffer, level 20"), then control.
- **Three named phases, each with a tell and an answer:** "Hush" (to
  two thirds): he snuffs the ring's stones one by one; relight them
  with your flame or the burning arc, and with three or more lit his
  cloak burns away and he takes more harm. "Smother" (to one third):
  hushlings come from the dark, and he gathers for a wave with a
  telegraph floor; after each wave he stands glowing and open for
  about 2.5 s. "Last Ember": the cavern goes dark but for your flame
  and the stones you hold; the flame timer matters, and he falls.
- **The real ending:** with Old Hush down, light the Cold Hearth and
  "Morning, all the way down" plays as the zone's last set piece.
- **The card:** after the closing talk, a storybook card with the
  tale's tally: level, chapters 13/13, fires lit of 55, courses with a
  medal of 13, coffers found, bounties claimed, time played. "Carry
  on" returns you to a woken zone with the Hollow celebrating
  (lanterns over the pond, folk gathered); the title then shows the
  save as complete.
- **Fair length:** at level 20 with the pedlar's and the kiln's best,
  the fight takes 3 to 6 minutes by hand and can be won on a first or
  second try.

Check: from a fresh save played to level 20 (no boosts), fight Old
Hush by hand: the intro plays, the three phase names show in order,
the ending banner plays once and only after he falls and the hearth
is lit, and the card shows every tally above zero. Reload: the title
shows the tale complete.

**Source:** Cratefall for the set piece (W5 8: "The Crate Titan is
entered by a deliberate portal, assembles from crates in a letterboxed
intro and fights in three named phases (Stacked, Unpacked, Core
Exposed) with a planted-fist window"; its fist stays planted 2.6 s, so
this brief's open window is about 2.5 s). Nalati (clean room) for the
card (P7 8: "beat Altyn Khan … and got the 'The steppe is quiet' card
with level, tales, places and keepsakes"). Media:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/clips/titan-fist.mp4`
(10 s, the punish window) and
`~/projects/game-demos/nalati-clean-room/docs/media/hud/ending-p.jpg`
(the ending card with its tally).

## Projected scores

After F1-F10 and the five borrows. Criteria not named here stay at the
review's score. A borrow seldom adds more than two points, and none
here does on one row.

| Id  | Now | After | By                                       |
|-----|----:|------:|------------------------------------------|
| G2  |   5 |     6 | B3 dressing every 30 m, cliffs, caves    |
| G4  |   5 |     6 | B2 boom out, speaker and target framed   |
| G5  |   6 |     7 | B3 a ground and palette per region       |
| W1  |   6 |     7 | F3, F4: the way stays clear past 4 min   |
| W5  |   5 |     7 | F4, F5, F9, B5 entrance, phases, ending  |
| W6  |   5 |     6 | F6 the bounty board's hunts open         |
| W10 |   4 |     6 | F4, F5, B3 roads that hold               |
| M1  |   4 |     6 | B1 wayfarers, chat, folk on routines     |
| M3  |   6 |     7 | F6, F7 bounty board, stable, root lift   |
| M4  |   6 |     7 | B1 chat as a working system              |
| M7  |   6 |     7 | F5, B2 edge arrows, soft lock, framing   |
| M9  |   6 |     7 | F10 aim toggle, B2 boom                  |
| M12 |   6 |     7 | B5 a winnable finale and a card          |
| A7  |   5 |     6 | B1 routines, B2 talk animation seen      |
| U2  |   0 |     6 | F1 a loading screen worth watching       |
| U3  |   4 |     6 | B4 HUD by context, one toast slot        |
| U5  |   6 |     7 | B1 chat dock, B4 target frame, type size |
| U6  |   6 |     7 | B4 goal pip on the rim, fewer marks      |
| U9  |   6 |     7 | F3 right waypoint, B4 goal pip           |
| U10 |   4 |     6 | B1 chat with icon, badge, replies        |
| U11 |   5 |     7 | B4 hints once, device words, log cleared |
| P1  |   5 |     6 | B3 no block walls or flat cave floors    |
| P2  |   5 |     6 | B4 no stacked toasts or overlaps         |
| P3  |   5 |     6 | B3 off-road cliffs and slopes dressed    |
| P4  |   5 |     6 | B2 spring arm, no clipping into folk     |
| P5  |   6 |     7 | F2, F5 no bad boot frame, no ravine trap |
| P7  |   5 |     7 | F9, B5 ending in order, card, real run   |

| Category | Now  | After |
|----------|-----:|------:|
| G        | 5.67 |  6.17 |
| W        | 6.17 |  6.67 |
| M        | 6.33 |  6.92 |
| A        | 6.12 |  6.25 |
| U        | 5.10 |  6.60 |
| P        | 5.17 |  6.33 |
| Overall  | 5.76 |  6.49 |

U4 and P6 stay `?` until Jake plays on a phone. U2 at 6, not 8: a
painted card with stages, lines and a small toy is decent; a loading
screen that is itself a show is a later round. M7 at 7 is the least
sure: the fight becomes fair, but a button-masher may still beat the
normal bands.

## Not this round

- Five chapter gates where quest-only play arrives a level short:
  point an under-levelled hero at a nearby hunt or course, or raise
  chapter XP (W3, M2, M6).
- Hinted secrets: a cairn or moss ring seen from the road for each
  coffer, and a per-region hint list in the treasures (W8 6).
- Combat depth: distinct deaths per kind and hit reactions with weight
  instead of a red body tint (A3, A5).
- A hero who looks less like an orange gourd from behind, and gear
  that shows on the outfit (A1).
- Light: soft contact shadows and less milky fog; the lit grass's
  luminous lime (G1, G3).
- Thicker rain with a darker sky and a signal from afar (smoke, a
  bell) for each happening (G6, W11).
- The acorn surplus in late play: a long sink, such as kiln tiers or
  dressing your own cottage (M5).
- Under-hill kin that are palette swaps of surface foes (A4, W4).
- Courses that reset or rotate for return play (M11).
- Re-time the first 15 minutes after F3-F5 and borrow 1; the
  post-Millrace trough should be gone (W9).

```json
{"room": "Mossgate Hollow", "slug": "mossgate", "author": "opus",
 "review_sha": "3fa7f64919a847b1077499d4aa4972a02abca252",
 "fix_first": ["Loading screen", "Upside-down boot frame",
               "Chapter-two waypoint to the level 16-18 downs",
               "Ford Brazier inside Old Gulper's reach",
               "Millrace gold finish drops into Old Gulper",
               "Bounty board can't be opened",
               "Stable and root lift do nothing",
               "Lamp Oil never relights the flame",
               "Ending banner fires before Old Hush falls",
               "Desktop right-click is not an aim toggle"],
 "borrows": [
   {"title": "Wayfarers, chat, and a Hollow that keeps hours",
    "criteria": ["M1", "M4", "U10", "A7"], "source": "Cratefall"},
   {"title": "A camera that shows the fight and the speaker",
    "criteria": ["G4", "M7", "P4"],
    "source": "Cratefall; outside (spring-arm camera)"},
   {"title": "Between the landmarks: roads and ground",
    "criteria": ["W10", "G2", "G5", "P1", "P3"],
    "source": "outside (built-well roads); Cratefall"},
   {"title": "A quiet HUD by context, and hints once",
    "criteria": ["U3", "U11", "U5", "U6", "U9", "P2"],
    "source": "outside (Jake's HUD rulings); Brasscap"},
   {"title": "Old Hush as a set piece, and a morning-came card",
    "criteria": ["W5", "P7", "M12"],
    "source": "Cratefall; Nalati (clean room)"}],
 "projected": {"G": 6.17, "W": 6.67, "M": 6.92, "A": 6.25, "U": 6.6,
               "P": 6.33}}
```
