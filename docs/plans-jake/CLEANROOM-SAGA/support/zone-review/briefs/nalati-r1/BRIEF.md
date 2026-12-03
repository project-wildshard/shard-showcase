# Round-1 brief: Nalati

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Nalati Grasslands (`nalati`), clean room,
  `~/projects/game-demos/nalati-clean-room`
- **Review:** the merged round-1 review at SHA
  `62b9bfea7c548ab644e59092f26b5676d31e89f7` (the room has not changed
  in play since)
- **Round:** R1, a redo against the catalogue rebuilt from each zone's
  newest review
- **Author:** merged (from `opus.md` and `codex.md`)
- **Date:** 2026-12-03

| Category                              | Score | `?` |
|---------------------------------------|------:|----:|
| G Graphics                            |  6.33 |   0 |
| W Good zone, good content, good world |  7.08 |   0 |
| M Good and fun MMO                    |  6.42 |   0 |
| A Well animated, well detailed        |  5.88 |   0 |
| U UI and HUD well designed            |  4.90 |   1 |
| P Polished and detailed, no slop      |  6.33 |   1 |
| **Overall**                           |  6.16 |   2 |

**Weakest categories:** U (4.90), then A (5.88), then G and P (6.33)
and M (6.42). W is the only category at 7 or more. The lowest rows are
U2 (0), U3, U10 and U11 (4), and M1, M7, A1, A7, U7, U8 and P4 (5).

**Keep:** the content depth and quest writing, horses as the pillar,
and the light and day cycle that change the world (the review's top
three strengths).

## 1. Fix first

Everything here is broken or near broken and comes before new work.
Each entry stands alone.

### 1.1 There is no loading screen

- **Wrong:** from the first paint until the title appears the page is a
  plain dark fill: no art, no words, no progress.
- **Where:** every cold start, on every device; on a phone on a slow
  connection it is the first thing a player sees.
- **Fix:** a loading screen drawn from the very first paint, before the
  game's code arrives. Behind it, a painted view of the valley (the
  braided river and the summer aul under the snow range in a warm low
  sun). Over it: the zone's name; a lore line that rotates (the herd,
  the storms, the king who sleeps in gold, the stone men who wake at
  dusk; eight to twelve lines); a practical tip that rotates every five
  to six seconds, in touch words on a phone and keys on a desktop;
  progress in three to five named parts in the world's words ("the
  valley", "the people of Aq Bulaq", "the herd", "the sky"), each with
  its own bar and never in megabytes or file counts; and a one-thumb
  toy while it loads, a game of asyk (flick a knucklebone at a row of
  bones and count those knocked out of the ring). On a warm start it
  hands to the title as soon as the title is ready.
- **Check:** on a throttled cold start, in portrait and landscape, the
  painted screen shows within half a second; every part's bar fills;
  the tip changes at least once; a tap on the toy flicks a bone and the
  count goes up; the screen hands to the live title with no blank frame.

### 1.2 The opening wolves kill a level-1 player

- **Wrong:** the first yearling hunt, the raid on the flock and the
  roaming packs overlap, so a new player can meet five wolves at once
  before guard or dodge is taught, and dies inside five minutes.
- **Where:** the meadow edge and the corral near camp, from minute 3.
- **Fix:** keep the bridge, the camp approach and the fire safe. Put
  the first quest wolf by itself on short grass. Keep the quest wolves
  and the raid at least 40 m from any roaming pack at levels 1 to 3,
  and no group near camp larger than three.
- **Check:** from a fresh save, an attack-only run (never guards or
  dodges) finishes the first wolf, the raid and the six-wolf step with
  no death and never below a quarter of its health.

### 1.3 The night host waits at the horse step

- **Wrong:** the level-9 riders of the night host ride past the
  Horse-Master's yurt, exactly where the story sends a level-3 player
  for the horse. A night arrival kills them, they wake 275 m back at
  the fire, and every night return repeats it.
- **Where:** the Horse-Master's yurt, its approach and the running
  ground, after dark, at the step that sends you there.
- **Fix:** give the host a route along a higher ridge that never comes
  within 80 m of the yurt, its approach or the running ground.
- **Check:** a level-3 hero follows the tracked route to the yurt at
  22:00, 00:00 and 03:00 by the game clock, speaks to the Horse-Master
  and starts the stallion step without a fight, meeting no foe above
  level 5 within 80 m; the host is still seen riding the upper ridge.

### 1.4 Walled below the Sky Meadow; wedges in camp and the woods

- **Wrong:** from a fire respawn the way back up to the Sky Meadow is
  not clear; a thumb-driven run stood at the cliff foot for fifteen
  game minutes and never got up. The hero wedges for about ten seconds
  between the corral fence and a cart, and walkers wedge among trees
  and between the balbal stones. The camp turn off the road and the
  last metres to people's prompts give no facing cue.
- **Where:** the cliff foot below the Sky Meadow with the marker above
  it; the corral corner in Aq Bulaq; the tree and standing-stone
  approaches; the road past the camp turn.
- **Fix:** a way up a player can see from the cliff foot (a marked
  switchback or cairn line, railed where it skirts a lethal drop) and a
  tracker that leads to it rather than the straight line to the marker.
  Mark the camp turn. Clear the gaps at the corral, in the trees and
  between the stones so the hero slides along them.
- **Check:** from an actual fire respawn, reach the Horse-Master's yurt
  in under three game minutes on foot, by day and by night, five times
  by hand on touch and by the game's own bot; walk the corral fence,
  the tree line and the stones end to end in both directions without a
  stop; ride the switchback without sticking.

### 1.5 The camera goes inside things

- **Wrong:** after a dismount and bow draw at the crag, first person
  sits inside the rock and buries the crosshair; the talk camera sits
  inside the hero's hat or quiver; the follow camera clips into a wolf
  or a yurt corner in a fight; the Rim of the Sky look-out, a main-quest
  beat, framed a dark slope of grass and a warning strip at night.
- **Where:** the leopard crags, any conversation, close fights in camp,
  the Rim of the Sky.
- **Fix:** the third-person camera pulls in rather than passing through
  rock, wood, felt, the hero or a foe. First person sits at the hero's
  eyes with the near plane clear of a cliff face. The talk camera frames
  the speaker over the hero's shoulder from a spot checked clear. The
  look-out sets its own view down the valley to the camp, lit to read
  by day and night.
- **Check:** ten dismount-and-draw swaps facing into and along the crag
  with the crosshair clear each time; a close wolf fight turned through
  a full circle with hero and wolf in frame; the elder talked to from
  both sides of his yurt with no frame inside the hero; the look-out at
  noon and at midnight shows the valley, the roads, the camp and the
  peaks.

### 1.6 Right-click aim is a hold on desktop

- **Wrong:** aiming the bow lasts only while the right button is held.
- **Where:** any bow or javelin aim with a mouse, on foot or mounted.
- **Fix:** right-click is a toggle: one click raises the aim and it
  stays up after release; the next right-click, a holster or a melee
  swing lowers it and returns to third person.
- **Check:** on foot and in the saddle, press and release: still aimed
  after two seconds; click again: back in third person.

### 1.7 Escape, prompts and input fight each other

- **Wrong:** Escape from the map reopens Pause, and Escape does not
  close Pause. Circling a yurt, nearby people and use-spots fight for
  one prompt. Switching between the touch and desktop layouts while
  aiming threw a pointer-lock error. On the map, "Horse-Master's Yurt"
  sits over "The Running Ground".
- **Where:** any open panel on desktop; the elder's and trader's yurts;
  a layout switch mid-aim; the zone map at phone size.
- **Fix:** Escape closes the topmost panel, opens Pause with nothing
  open, and closes Pause in Pause. The visible prompt always opens what
  it names. A layout switch mid-aim drops aim cleanly. Map labels never
  overlap.
- **Check:** map then Escape (play); Pause then Escape (play); map from
  Pause then Escape twice (play); circle both yurts and each prompt
  opens its named person in one tap with a second use-spot near; switch
  layouts while aiming and resume with no error and no trapped input;
  both map labels read at phone size.

### 1.8 Bought armour never shows on the hero

- **Wrong:** the Felt Shapan is a white coat in the shop and the bag and
  adds its armour, but the hero stays in the blue chapan; only weapons
  show on the body.
- **Where:** after buying and wearing any coat, hat or boots.
- **Fix:** every worn clothing slot changes the hero's model.
- **Check:** buy and wear the Felt Shapan: a white coat in play, in the
  talk close-up and after a reload; swap back and the blue coat and its
  armour return.

### 1.9 The lambs are hard to pick up

- **Wrong:** a lost lamb is taken only within about a metre, so finding
  one means circling it.
- **Where:** the Five Lost Lambs side quest.
- **Fix:** the pick-up prompt shows within two and a half metres on
  open ground.
- **Check:** pass each lamb at two metres from either side: the prompt
  shows and one tap takes it; the quest credits exactly five.

## 2. Five borrows

### Borrow 1: Fair fights you can read through the grass

**Lifts:** M7 5 → 7, G6 6 → 7, M2 6 → 7, W1 6 → 7 (with 1.2 and
borrow 3).

**Build:** Make every fight fair, readable in tall grass and the dark,
and a question the sabre alone cannot answer.

- **One at a time at first.** At levels 1 to 4 one foe attacks at a
  time; the rest circle at five to eight metres, growl and feint, and
  step in when the first falls back. Above that, at most two attack at
  once on foot or at the gallop, bosses aside.
- **Warnings in the world's own paint.** Replace the flat orange strip
  with a brushed shape on the ground that shows the danger's footprint
  (an amber lane for a charge, a ring for a pounce), filling toward red
  at the hit and shown at least half a second before it. It draws above
  the grass and stays readable at night, and grass bends flat within
  three metres of a fight so the wind-up pose shows. This holds for the
  wights and the Khan too.
- **Warnings from behind.** Any attacker winding up outside the view
  draws a red arc at the screen edge on its side, from wind-up to hit.
- **Know what you face.** Each name plate's level takes the colour of
  the gap to yours: grey three or more below, green one or two below,
  gold level, orange one or two above, red three or more above, with a
  skull at five above. A giver whose work is three or more levels below
  you shows a grey "!".
- **An answer for each family.** A boar's charge knocks you down unless
  you sidestep, and the sidestep leaves its flank open to a stagger. A
  leopard's pounce is caught on a guard and answered with a counter. A
  raider at the gallop is unseated by a javelin or a levelled spear. A
  stone warrior cracks only to the axe's heavy blow. A guard timed on
  the glow staggers any foe for a beat and leaves time for a skill.

**Check:** ten fights at levels 1 to 4 never show more than one foe
swinging at once; a portrait capture in tall meadow grass, by day and
at night, shows a wolf's warning and wind-up at ten metres; turning
away from a charging wolf draws the edge arc before the damage; a
level-3 hero sees a red plate on a level-9 foe; for each family, a
fight using its answer ends in at most half the time of one that only
presses attack.

**Source:** Cratefall R3, M7 7 (the catalogue's best): one band-1
attacker and at most two outdoors, orange and red ground rings, a red
edge arc for off-screen hits, and elites that each ask for a specific
answer ("sweep the brood, overload the pylon, strike the planted
fist"). The shortest wind-up is 0.5 s ("A telegraph: red means leave",
`docs/media/combat/README.md` in `showcase-zone-clean-room` at
`17710a1`). Con colours: Brasscap R2, M2 7 ("plates show each foe's
level with con colours").

### Borrow 2: Riders of other auls, a valley chat, and happenings seen from afar

**Lifts:** M1 5 → 7, M4 6 → 7 (with 1.7), U10 4 → 6, U5 6 → 7, W11
6 → 8, W9 6 → 7, A7 5 → 6.

**Build:** Make the valley feel shared, and its happenings pull you
across it.

- **The riders.** Five to eight named riders from other auls and the
  road, each with a name and short title, a level that fits where they
  ride, their own horse and look. They travel between the camp, the
  roads and the places that fit their level, fight their own foes,
  rest at the fire at night, and ride to a happening while it runs.
  They never join your fight, take a kill your quest counts, or touch
  your loot. At least two pass through the aul in the first five
  minutes.
- **The chat.** One small chat icon in a bottom corner with an unread
  count; nothing else on the screen. It opens a drawer with tabs (all,
  valley, trade, system). The riders talk about what is really going
  on: wolves at the flock now, a storm building over the high table,
  the host on the ridge tonight, a rare boar at the shallows. At most
  one line a minute while nothing happens, more during a happening. No
  typing: four quick replies (a greeting, where is help needed, on my
  way, thanks) and three emotes (a wave, a hand on the heart, a raised
  whip); nearby riders answer within ten seconds. Loot and XP lines go
  to the system tab. On desktop, the same tabs in a pane bottom left,
  folded to one line by default, and a target frame with the foe's
  name, level and health.
- **Happenings.** The five happenings (the raid on the flock, the
  stampede, the caravan ambush, the storm front, the ghost procession)
  each get a signal seen from 250 m or more before any words (smoke
  and the shepherd's horn over the flock, a wall of dust, black smoke
  from a burning cart, the storm as it builds, pale lights along the
  ridge); one headline line; then the chip under the minimap with the
  name, a two-to-three-minute countdown, an arrow and distance, and how
  many are left, which stays while the main quest is tracked. They run
  while you shop or ride, outside the camp every five to eight minutes
  of play, never two at once.
- **A result you can see,** until the next dawn: win the flock and it
  is all back in the pen; fail it and a hurdle is broken and one lamb
  is gone, and the shepherd says so; fail the ambush and the burnt cart
  stays on the road; save the caravan and its trader stays at camp for
  a day with stock of his own. In a raid the shepherd runs for the
  corral and the children run into a yurt, and come back out after.

**Check:** in a fresh fifteen-minute run at least two named riders are
seen in the open and at least two happenings start; a capture from
250 m shows the signal before the headline; a chat line names a
happening within 30 s of its start; a quick reply is answered inside
ten seconds; at least one rider arrives at each happening; the chip
keeps counting with the main quest tracked; one happening won and one
left to expire both leave their result at the place, and the flock,
the riders' lines and the reward agree on which; the badge counts up
with the drawer shut and clears when it opens.

**Source:** Cratefall R3, M1 7 ("simulated adventurers chat about what
is happening, turn up at the supply drop by name … and answer quick
replies"), U10 7 ("chat is an icon with a count badge on the phone,
opening to channels with quick replies and emotes"), U5 8 (a chat
window with tabs on desktop) and W11 8 ("a freighter crosses the sky,
a headline, a light beam seen across the zone, a countdown in the
tracker, 'Guarded, N left', named adventurers arriving"). Media:
`docs/media/features/zone-chat-p.jpg`, `adventurers-p.jpg` and
`zone-event-p.jpg` in `showcase-zone-clean-room` at `17710a1`.
Brasscap R2, W11 8, adds the fail branch on expiry and timers of 1:51
and 2:25. The visible result answers Cratefall's own weakness, a muted
end.

### Borrow 3: A quiet HUD that teaches each thing once

**Lifts:** U3 4 → 6, U11 4 → 6, W1 (with 1.2 and borrow 1); the phone
layout stays unscored until it is played on a phone.

**Build:** Show only what the moment needs, and teach touch play the
first time it matters.

- **At rest** (no foe near, full health) the screen holds: the next
  step as a short line top left, the minimap top right with one chip
  slot under it, one menu glyph (the four menu buttons fold into it),
  the chat icon, the stick, and the attack button with at most three
  others. Health shows in a fight or when hurt, stamina when it runs
  low, and both fade three seconds after full and quiet.
- **One chip.** The slot under the minimap shows the tracked step; a
  happening, the courier clock or a race clock takes it over and gives
  it back when it ends; your own timed run outranks a distant alarm.
- **One toast slot:** one line at a time, two and a half seconds each,
  queued, with rewards that land together joined into one line.
  "Discovered" and "Quest updated" become a line near the top, not a
  banner across the middle. A level-up may be big, for two seconds.
- **The middle is the game's:** between 30 and 70 % of the width and
  22 and 75 % of the height, nothing but prompts, damage numbers, the
  crosshair and the waypoint.
- **A seven-button fight.** In any fight, on foot or mounted, with the
  bow, every skill unlocked and a potion stocked: at most seven thumb
  buttons, one large attack about 18 % of a landscape phone's height,
  every other at least 44 points; the potion, the whistle and the eagle
  come from a context slot. The buttons never move between states, sit
  inside the safe area, and name plates never cover them. Menu buttons
  are at least 44 points.
- **Hints once.** Six to eight short tips over the first twenty
  minutes, each shown once beside the control it means, the first time
  it matters: move and look, guard on the glow (at the first visible
  wind-up), dodge (at the next), the grass hides you, draw the bow,
  cast the eagle, whistle for your horse. Touch words on a phone, keys
  on a desktop; the pause panel shows the touch controls on a phone.

**Check:** a portrait capture exploring at full health counts at most
eight HUD items; a capture in a mounted landscape fight counts at most
seven thumb buttons, and the same in portrait; a discovery, a quest
update and a loot reward fired together show one toast at a time and
an empty middle box; a happening's clock shows in the chip and the
step returns after it; each tip appears once in a fresh run and not
again after a retry or a reload.

**Source:** the outside bar, since no zone reaches 7 on U3: Jake's own
HUD rulings (one chip under the minimap, one toast slot for 2.5 s, HP
only in combat, chat as an icon with a badge, right-thumb buttons that
never move) and the rubric's U3–U5 anchors (seven buttons, an 18 %
primary, 44 pt, the middle box); catalogue U3 and U4. Closest room:
Cratefall R3 U3 6 ("HP is hidden until a fight brings the target …
chat collapses to a badge"). Hints: Cratefall R3 and Brasscap R2, U11
7 ("each tip … appeared once, near the action that needed it, in
player terms").

### Borrow 4: A rider's sheet, and gear you can see

**Lifts:** U8 5 → 7, M5 6 → 7, A1 5 → 6 (with 1.8).

**Build:** Make what you wear show, and make it worth buying.

- **It shows.** Every coat, hat, boots and belt changes the hero, and
  saddle cloth and bridle change the horse. Across the levels at least
  three clearly different coats and three hats (a felt herder's coat, a
  quilted rider's chapan, a festival coat with gold braid; a fur
  kalpak, a fox-fur hat, a snow-leopard hat), each its own outline and
  colour, not a tint.
- **The rider's sheet.** The bag becomes pages. The Rider page has the
  hero's own figure in the middle, turning slowly, clothing slots down
  one side and weapon and tack slots down the other. The Saddlebags
  page keeps the item grid with labelled items. Each item card has a
  name, a line of flavour, and green or red changes against what you
  wear; the shop shows the same comparison. A third page keeps the
  records: places found, petroglyphs, hoards, race medals, kokpar rank,
  bounties.
- **Something to save for.** Goods in tiers from about 50 to about 3,000
  tenge, unlocked by level and in short stock, so at levels 6, 10 and
  14 the tenge you hold buys a coat, hat or piece of tack that shows.

**Check:** buy and wear a coat and a hat: both show in play, on the
Rider page and after a reload; every item card shows its changes
against what you wear, in the bag and the shop; at levels 6, 10 and 14
each shop holds at least one visible upgrade the player can afford and
has not bought.

**Source:** Brasscap R2, A1 7 ("gear shows: a bowler and canvas duster
with better gear; a higher-tier rider looks different") and U8 7
("slots by body and weapon, item cards with flavour text and green
stat deltas against what you wear … a compare layout in the vendor and
a records page"); its flat-silhouette figure is why this asks for the
hero's own model. Media: `docs/media/hud/character-p.jpg` in
`brasscap-clean-room` at `55cc218`. The tiered sink: Signal Dunes, M5
7 ("tiered weapons from 60 to 3375 marks gated by level … with finite
stock").

### Borrow 5: The barrow and its defenders get real form

**Lifts:** A4 6 → 7, P1 6 → 7.

**Build:** Give the barrow's three spaces and its two defenders shapes
that read with the names hidden.

- **The spaces,** at walking and fighting distance: the antechamber a
  cut-stone threshold with horse carvings; the Hall of the Forty a ring
  of weathered rider effigies; the gold chamber a corbelled burial vault
  with a low amber rim around its centre. Stone has courses, wear and
  carving, not tiles and stripes.
- **The defenders:** the Captain of the Watchers a forward-leaning
  carved-stone figure with a narrow crest; Altyn Khan upright in
  layered gold armour with a tall crown, his crown and shoulders still
  reading against the sky in the saddle chase.
- **Readable fights:** light enough on both to read their wind-ups, and
  the lines of travel and the view to the mound's exit kept clear.

**Check:** walk and turn a full circle in each of the three spaces at
phone size, and look back from each exit: the setting reads from the
floor and the arena edge. In ten-second portrait clips each defender
is named from its silhouette alone, the Khan in the chamber and on the
surface. A fresh main-quest run takes the key, reaches the chamber,
follows the breakout and finishes from the saddle.

**Source:** Cratefall R3, A4 8 ("every family has its own silhouette
and story … the Titan a fifteen-metre stack of crates") and P1 7 (the
arena with "finished materials and purpose-built dressing"); its boss
hall reads through purpose-built stone and metalwork and light from
high windows. Media: `docs/media/zone/README.md` at `17710a1`, under
the Crate Titan's arena, in `showcase-zone-clean-room`.

## 3. Projected scores

After the fix-first list and the five borrows, assuming every check
passes. Rows not listed keep their review score.

| Id  | Now | After | Why                                           |
|-----|----:|------:|-----------------------------------------------|
| G4  |   6 |     7 | 1.5: no camera inside things; framed look-out |
| G6  |   6 |     7 | B1: warnings in the world's paint             |
| W1  |   6 |     7 | 1.2, B1, B3: a fair first fight, taught       |
| W9  |   6 |     7 | B2: happening cadence, riders, chat notices   |
| W10 |   6 |     7 | 1.3, 1.4: safe horse step, a way up, no wedge |
| W11 |   6 |     8 | B2: signal, chip clock, fail branch, result   |
| M1  |   5 |     7 | B2: riders, chat, arrivals                    |
| M2  |   6 |     7 | B1: con colours, grey givers                  |
| M4  |   6 |     7 | B2 chat; 1.7 prompts                          |
| M5  |   6 |     7 | B4: visible goods and a tiered sink           |
| M7  |   5 |     7 | B1: one attacker, warnings, answers           |
| M9  |   6 |     7 | 1.5, 1.6: toggle aim, no clip on the swap     |
| A1  |   5 |     6 | 1.8, B4: gear shows; faces and hands remain   |
| A4  |   6 |     7 | B5: the Captain and the Khan get form         |
| A7  |   5 |     6 | B2: riders on routes, camp reacts to a raid   |
| U2  |   0 |     7 | 1.1: a loading screen with lore, tips and toy |
| U3  |   4 |     6 | B3: quiet at rest, one chip, one toast slot   |
| U5  |   6 |     7 | B2: chat pane and target frame on desktop     |
| U8  |   5 |     7 | B4: rider page, deltas, records               |
| U10 |   4 |     6 | B2: chat icon, badge, quick replies           |
| U11 |   4 |     6 | B3: hints once, in touch words                |
| P1  |   6 |     7 | B5 barrow and giants; 1.1 no blank boot       |
| P4  |   5 |     6 | 1.4, 1.5: no wedge, no camera clip            |
| P5  |   7 |     8 | 1.3, 1.4, 1.7: no death trap, no wall, Escape |

| Category | Now  | After | `?` |
|----------|-----:|------:|----:|
| G        | 6.33 |  6.67 |   0 |
| W        | 7.08 |  7.50 |   0 |
| M        | 6.42 |  7.08 |   0 |
| A        | 5.88 |  6.25 |   0 |
| U        | 4.90 |  6.50 |   1 |
| P        | 6.33 |  6.83 |   1 |
| Overall  | 6.16 |  6.81 |   2 |

A stays the weakest category but one: the horse, the herd, faces and
hands are untouched, so A2, A3, A6 and A8 stay at 6. G2 stays 6 too:
the barrow is only one of its four complaints (flat materials, striped
cliffs and bare slopes remain). P2 stays 6 while close-ups fall below
the landscape. U4 and P6 stay `?` until the game is played on a real
phone.

## 4. Not this round

- The horse arrives late: a borrowed mare and a short guided ride
  before the bow hunt would bring the pillar into the first session
  (W12, W1, M6).
- The signature horse and the herd are the blockiest models, with a
  slab head and reins that do not follow the hands (A8).
- Faces, mitt hands and close-ups of the hero and NPCs fall below the
  landscape shots (A1, A6, P2).
- Flat materials, painted cliff stripes, flat grass cards and bare
  slopes away from camp (G1, G2, P3).
- NPC errands and day-and-night routines beyond the raid reaction (A7).
- The minimap has no icons for givers, hoards or the board, and is
  88 px on the phone (U6).
- The zone map has no fog and no route to the tracked step (U7).
- XP leans on quests (23 to 44 per kill against 160 to 260 per step),
  so levels do not come from kills (M2).
- Nothing resets on a clock, so little pulls a player back once
  complete (M11).
- Bounties are mostly "kill N", and the first counts the story's wolves
  (W6).
- The elder's opening talk takes about 40 s before any play (W1, W3).
- Deep night is too dark on a phone and the sunset grade very saturated
  (G3).
- Frame rate, touch feel and safe areas on the real iPhone, and 1.4 to
  2 M triangles at phone size (P6, U4).

## 5. Where the drafts differed

- **Fair fights (Opus borrow 1).** Codex put the attacker cap, the
  grass-proof warnings and the edge cue inside its fix-first wolf item.
  Kept as a borrow: it is the review's top gap and the biggest single M
  lift (M7 5 → 7), and too much new work for a fix. The pack spacing
  stays in fix 1.2. Codex's "readable at night, wights and the Khan
  too" and its guard-then-skill opening are folded in.
- **Riders, chat and happenings.** Opus had riders with chat and
  happenings as two borrows; Codex joined riders, chat and one
  happening (the flock alarm). Joined here as one borrow, as Codex
  did, because the riders and the chat are how a happening is noticed
  and answered; Opus's scope (all five happenings, a signal from
  250 m, a cadence) is kept, with Codex's broken hurdle and the check
  that the flock, lines and reward agree. Joining them freed a slot
  for borrow 5.
- **Quiet HUD.** Both proposed it. Opus's hints-once is kept here;
  Codex's chip priority, joined toasts, safe area and "no names over
  the controls" are added.
- **Rider's sheet and visible gear (Opus borrow 4).** Codex left U8 and
  the tenge sink to Not this round. Kept: it lifts the weakest
  category (U8 5 → 7) and turns fix 1.8 from one coat into gear worth
  buying.
- **The barrow and its defenders (Codex borrow 5).** Opus left it to Not
  this round. Kept: it is the only borrow on the table that lifts A
  (the second-weakest category) by more than one row, and P with it.
  Codex's G2 lift is not taken (see the projection).
- **Earn a first ride (Codex borrow 1).** Dropped to Not this round:
  its marginal lift once borrows 1 to 3 are in is about one row (M6),
  and W12, which it would serve, is already 8. Its one-time guard and
  dodge hints moved into borrow 3.
- **Horse head and reins (Codex borrow 4).** Dropped to Not this round:
  it lifts one row (A8 6 → 7), less than the barrow's two.
- **Fix-first extras from Codex:** the tree and balbal-stone wedges and
  the camp-turn cue (review W10, P4), the pointer-lock error on a
  layout switch (P5), the prompt contention at the yurts (M4) and the
  overlapping map labels (U7) are all in the review and are kept.
  Opus had the prompt contention under Not this round; it is a near-
  broken mechanic, so it moved up.
- **Lamb radius:** Opus said three metres, Codex two; two and a half
  is taken. No fix in either draft lacked support in the review, so
  none was dropped.

```json
{"room": "Nalati", "slug": "nalati", "author": "merged",
 "review_sha": "62b9bfea7c548ab644e59092f26b5676d31e89f7",
 "fix_first": ["No loading screen",
               "Opening wolves kill a level-1 player",
               "Night host at the level-3 horse step",
               "Walled below the Sky Meadow; wedges in camp and woods",
               "Camera inside rock, the hero and foes; look-out frame",
               "Right-click aim is a hold on desktop",
               "Escape, prompts and input fight each other",
               "Bought armour never shows on the hero",
               "Lamb pick-up needs a metre"],
 "borrows": [{"title": "Fair fights you can read through the grass",
              "criteria": ["M7", "G6", "M2", "W1"],
              "source": "Cratefall R3 (M7); Brasscap R2 (M2)"},
             {"title":
                "Riders of other auls, a valley chat, and happenings seen from afar",
              "criteria": ["M1", "M4", "U10", "U5", "W11", "W9", "A7"],
              "source": "Cratefall R3 (M1, U10, U5, W11); Brasscap R2 (W11)"},
             {"title": "A quiet HUD that teaches each thing once",
              "criteria": ["U3", "U11", "U4"],
              "source": "outside (U3); Cratefall R3, Brasscap R2 (U11)"},
             {"title": "A rider's sheet, and gear you can see",
              "criteria": ["U8", "M5", "A1"],
              "source": "Brasscap R2 (A1, U8); Signal Dunes (M5)"},
             {"title": "The barrow and its defenders get real form",
              "criteria": ["A4", "P1"],
              "source": "Cratefall R3 (A4, P1)"}],
 "projected": {"G": 6.67, "W": 7.5, "M": 7.08, "A": 6.25, "U": 6.5,
               "P": 6.83}}
```
