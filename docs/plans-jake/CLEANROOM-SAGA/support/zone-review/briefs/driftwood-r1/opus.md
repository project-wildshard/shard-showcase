# Driftwood, round 1 brief (opus draft)

- **Room:** Driftwood Isle (clean room), slug `driftwood`
- **Repo:** `~/projects/game-demos/driftwood-clean-room`
- **Review:** `ZR/cleanroom-driftwood/REVIEW.md`, at SHA
  `8e44c79f7d6ca7f9954bc94d54827b458733c680` (the room has not changed
  since; HEAD adds only copies of earlier docs)
- **Catalogue:** `ZR/CATALOGUE.md` as rebuilt by ZR14 (newest rounds:
  Cratefall R3, Brasscap R2)
- **Author:** opus (Opus 5.5)
- **Date:** 2026-12-03

| Category                               | Score | `?` |
|----------------------------------------|------:|----:|
| G: Graphics                            |  6.67 |   0 |
| W: Good zone, good content, good world |  6.25 |   0 |
| M: Good and fun MMO                    |  5.42 |   0 |
| A: Well animated, well detailed        |  6.25 |   0 |
| U: UI and HUD well designed            |  4.90 |   1 |
| P: Polished and detailed, no slop      |  5.33 |   1 |
| **Overall**                            |  5.80 |   2 |

**Weakest categories:** U (4.90), P (5.33) and M (5.42); all six are
under 7. The lowest rows: U2 0, U10 2, W10 3, then M1, M4, M5, A7, U3,
P4 and P5 at 4.

**The read.** The review's verdict is "friction, not content". The world
is big, distinct and charming (W2 8, W12 8, G5 8), but the shop never
opens, menus and talk let you die in a hub that isn't safe, the first
quest and two main-quest climbs can't be walked cleanly, and it plays as
a single-player adventure with no other people. So this brief puts the
repairs first and spends the five borrows on the MMO half: fair fights,
other people, happenings you can see, a reason to spend, and a quiet
HUD.

## 1. Fix first

Everything below is broken now and comes before any new work. Each item
says what is wrong, where a player meets it, and the check that shows it
is fixed.

1. **Vendors never open their shop.** At Nana Koa in Castaway Camp, at
   Odessa in Port Barnacle and at Granny Wren in Stiltwick, "Let me see
   your wares" shows one line and a "Done" button, and the shop panel
   never opens. Buying and selling are impossible, so sand dollars have
   no use. Fix it for every vendor in the zone. **Check:** at each
   vendor, a level-1 hero with 30 sand dollars reaches the shop panel in
   one tap after the greeting, buys a coconut (coins fall by its price,
   the bag gains one) and sells it back (coins rise by the sell price).
   No vendor's wares option ends on "Done".

2. **Menus and talk let you die, and the camp isn't safe.** Dialogue,
   the map, the bag, the journal and the settings menu neither pause the
   game nor shield the hero, so players die mid-talk at Castaway Camp in
   the first minutes. Jellies, gulls and the gull swarm chase the hero
   into camp, lightning strikes the camp for 20 HP a hit, a death screen
   opens over a live dialogue, and a dialogue that survives the respawn
   blocks movement until dismissed. Fix: choose one rule and apply it to
   every panel and every conversation: either the world pauses or the
   hero takes no damage and foes break off. Give each settlement (the
   camp, Stiltwick, Port Barnacle, Lanternroot) a safe ring: foes that
   chase the hero to its edge give up and walk home, and no lightning or
   happening damage lands inside it. Death closes every panel and
   conversation before the death screen shows. **Check:** with a band-1
   foe chasing, open the map and wait 60 s: HP unchanged. Lead three
   foes to the camp: all turn back at the ring within 3 s and none
   enters. Die with a dialogue open: you wake with no panel up and can
   move at once. Stand in camp through a night storm for 10 minutes:
   no damage.

3. **The camp is walled off from the first quest.** Between Castaway
   Camp and the crab meadow a cliff blocks the way, the only way down is
   an unmarked ramp to the east, and the first waypoint points uphill
   straight through a bank. Fix: a way down that reads as a way (worn
   sand, planks, a few steps or a ramp, a rope rail), and a waypoint
   that leads along the walkable route rather than the straight line.
   **Check:** a walker that never jumps follows the waypoint from Nana
   to the first crab in under 30 s, with no stall longer than 1 s.

4. **The lookout's first step is 1.6 m above the slope.** Walkers end
   up under the deck and need an aligned, held double jump nobody
   teaches. Fix: the stair meets the ground, every step is one the hero
   climbs without a jump, and the space under the deck is closed off.
   **Check:** from three approach angles, walk from the slope to the
   nest with no jump; no spot under the deck can be reached.

5. **Keeper Fitch can't be reached on foot.** No walk route was found to
   the keeper's cottage on the Lighthouse Rock summit, and he is a
   main-quest step: for a walker this is a soft lock. Fix: a walkable,
   visible route from the landing to the cottage (a path, stair, rope
   ladder or switchback with rails) that the waypoint follows.
   **Check:** a walker that never teleports goes from the landing to
   Fitch in under 90 s, three times in three, with no fall.

6. **Two story steps only complete when forced, and one boss starts by
   accident.** Escaping the Marigold and boarding Captain Scuttle's
   ship have only been finished by forcing the step; walking into the
   Marigold before its quest starts the wreck boss. Fix all three.
   **Check:** both steps complete with ordinary inputs on a fresh save;
   a level-3 hero who walks into the Marigold before the quest sees no
   boss bar.

7. **The new boat runs aground with no way out.** At low tide the
   Sandpiper grounds on the sandbars off the camp jetty, and freeing it
   took four headings, with no sign of the deep channel. Fix: a
   push-off (one button, or reversing frees the keel within 2 s) and the
   deep channel marked at every tide (buoys, stakes or darker water).
   **Check:** launch at the lowest tide and follow the markers to open
   water with no grounding; aground anywhere, free in 2 s or less.

8. **Right-click on desktop swings instead of aiming.** With a ranged
   weapon drawn, right-click plays a heavy swing. Fix: with a ranged
   weapon drawn, right-click turns first-person aim on and the next
   right-click turns it off; the heavy attack moves to a key shown on
   the action bar. **Check:** draw the harpoon, right-click and release:
   still aiming; right-click again: back to third person.

9. **Keeper Fitch says Nana's line.** On Lighthouse Rock his idle line
   is Nana's ("Lighthouse Rock is north of here..."). Fix: his own
   line. **Check:** no NPC's idle line is another NPC's.

10. **There is no loading screen.** While the game loads the page is a
    plain dark-blue fill with no logo, art or progress. Fix: a loading
    screen worth looking at: the ringed planet over the sea, the title,
    a line of the island's lore, a play tip that changes every 4 s, and
    progress by stage in the world's own words (raising the islands,
    filling the sea, waking the world below). A small toy to play while
    waiting is welcome. **Check:** on a throttled network the screen is
    up within 0.5 s of the first paint, its progress moves through at
    least four stages, the tips change, and there is no blank frame
    between it and the title.

11. **No chat.** There is no chat icon, badge or panel anywhere. The
    shop half of this is item 1; the chat is borrow 2 below. **Check:**
    as in borrow 2.

12. **The whole quest, walked.** No one has played from level 1 to Old
    Hunger without teleports, forced steps, level boosts or saved games.
    After items 3 to 7, run a walker that never teleports from a fresh
    save to the ending, and fix each snag it hits (the shop counter, the
    step edges, the Mossback slopes). **Check:** the run finishes;
    record its time, deaths and coconuts used.

## 2. Five borrows

### Borrow 1: Fair fights, two at a time, with warnings from out of view

**Lifts:** M7 5 → 7, M12 6 → 7 (with the fix-first list), W1 5 → 6
(shared with fix-first items 2 and 3).

**Build.** Fights should be won by reading and dodging, never lost to a
pile-on.

- **Two at a time.** Outdoors, at most two foes may wind up or strike at
  the hero at once, and only one at levels 1 to 3. The rest hold at 5 to
  7 m, circle and posture (crabs clack, pirates rattle blades, gulls
  wheel overhead) until a place frees. Bosses are exempt, but a boss's
  adds never strike in the same moment as the boss.
- **Small pulls.** A group answers in threes at most; walking past at
  10 m or more doesn't pull it; a foe that hasn't landed a hit in 12 s,
  or is led 30 m from home, gives up and walks back.
- **Warnings from out of view.** A foe winding up off screen or behind
  the camera puts a red arc at the screen edge on its side at least
  0.5 s before the hit. Divers (gulls, ash hawks) and shooters get the
  same arc.
- **Readable wind-ups.** Every attack winds up for 0.5 s or more, and
  its red ground shape draws over banks and walls so it shows when a
  slope or hull stands between the camera and the foe.
- **Band tuning.** A hero at the band's level and full HP, doing
  nothing, survives at least 12 s against two foes of that band. Old
  Hunger can be beaten by a fair player with 8 coconuts or fewer.

**Check:** a bot logs, ten times a second, how many foes are winding up
or striking at the hero. Over a 10-minute sweep of every band,
including the Lighthouse Rock climb and Anglers' Hollow, the most is 2
(1 in levels 1 to 3). In 50 hits from behind the camera, every one shows
the edge arc first. A fair boss bot that dodges 60 % of warned hits
beats Old Hunger with no more than 8 coconuts.

**Source:** Cratefall R3 (M7 7, the only room at 7). "The fairness rules
are built in and hold: the game lets one band-1 camp robot and at most
two outdoor robots attack at once (bosses aside) ... a red edge arc
warns of off-screen hits." Its media: the shortest wind-up is 0.5 s and
"Red floor shapes mean leave"
(`showcase-zone-clean-room/docs/media/combat/telegraph-p.jpg`).
Driftwood's own review: five foes on the Lighthouse Rock climb, ash
hawks landing 18 hits in nine seconds, Old Hunger on 16 coconuts, and no
off-screen warning seen.

### Borrow 2: Other sailors on the isles, and a chat you glance at

**Lifts:** M1 4 → 6, U10 2 → 6 (with the shop fixed), M4 4 → 6 (with
the shop fixed), A7 4 → 5, W9 5 → 6 (shared with borrow 3).

**Build.** The isles are one stretch of a bigger world, joined to it by
the roads off the edge islands. Make them feel visited.

- **Eight named adventurers**, each with a level inside a band, a look
  of their own (hat, coat, weapon) and a title from the bounty board's
  joke titles. They come in by the roads off the edge islands and by
  little boats of their own. Outside the world below and the final
  fight, two to four are within 150 m of the player. They fight the
  band's creatures (never the player's target, never the player's
  loot), sail between isles, sit at the campfire at night, run for
  cover in a storm, and turn up at happenings (two or three at each),
  fighting beside the player but never for them.
- **Chat as an icon with a badge**, in a corner on the phone, with no
  chat box on screen. It opens to tabs (All, Zone, System). The player
  can't type: four quick replies (for example "Ahoy!", "Thanks!", "On my
  way", "Nice one") and four emotes (wave, cheer, bow, point), which
  nearby adventurers answer within 5 s. Lines react to the world: a
  storm coming in, a ghost tide sighted, a rare golden crab seen, a
  level-up, the player's first boss. About one line every 30 to 60 s,
  and chat never takes the notice slot.
- **Townsfolk on routines.** In each of the four settlements, at least
  two NPCs keep a day: Nana tends the kettle at dawn, keeps her stall by
  day and sits at the fire at night; a Stiltwick fisher rows out at low
  tide; dockhands carry crates on the quay. Townsfolk duck under eaves
  in a storm. A vendor walks back to the stall when the player comes to
  trade.

**Check:** in a fresh 15-minute run, the player meets at least three
adventurers by name and sees at least one at a happening; the chat
badge lights at least five times with lines about what is happening; a
quick reply gets an answer within 5 s. Compare noon and night: in every
settlement at least two NPCs stand in different places.

**Source:** Cratefall R3 (M1 7, U10 7). "Simulated adventurers chat
about what is happening, turn up at the supply drop by name ... and
answer quick replies"; "Chat is an icon with a count badge on the phone,
opening to channels with quick replies and emotes." Its media: "Other
adventurers fight, travel and chat in the open world as ambient life;
they never join the player's party or touch their fights or loot", and
"The player cannot type"
(`showcase-zone-clean-room/docs/media/features/adventurers-p.jpg`,
`.../features/zone-chat-p.jpg`, `.../features/emote-p.jpg`). Routines:
the catalogue's outside bar for A7 (no room reaches 7), with Brasscap R2
closest at 6 ("Townsfolk walk, chat in poses and move about town on
routines").

### Borrow 3: Happenings you can see from afar, with a clock on screen

**Lifts:** W11 6 → 8, W9 5 → 6, W6 6 → 7 (shared with borrow 4), W1
5 → 6 (shared with borrow 1 and the fix-first list).

**Build.** The isles already have seven happenings, each with a timer
and a way to fail: Storm Front, Ghost Tide, Raid, Feeding Frenzy,
Low-Tide Treasure, the Flying-Fish Race and Whale Song. They happen,
but a player can't see them coming, can't see the clock, and mostly
meets them as a toast. Give every one of them the same four parts.

- **A signal from afar.** Something rises at least 40 m and shows from
  250 m: the ghost tide's green glow on the horizon, smoke and a ringing
  bell over a raided village, a wheeling cloud of gulls, a column of
  glints over bared treasure sand, whale spouts, a ring of spray where
  the race starts, the storm wall. The minimap's edge points to it.
- **A headline** when it starts, naming the place and the distance.
- **A clock in the tracker** as minutes and seconds, with "N left" for
  waves, live for as long as it runs.
- **An ending both ways.** A win pays at once (a chest with sand
  dollars and a material, and a toast); a loss plays its own line, and
  the signal collapses (the ghost tide drains back out, the gulls
  scatter).

Add one rescue for the first band, out on band-1 ground, for example:
as the tide drains, a giant sea turtle is left stranded on the bared
sand; gulls and crabs mob it in two waves; drive them off inside two
minutes and it swims you to a hidden find, or it limps off hurt and
pays nothing.

Pace them: the first happening of a fresh save starts between 1:30 and
3:00 of play, 60 to 150 m out from camp and outside its safe ring;
after that, one every 4 to 6 minutes near where the player is heading,
never the same one twice in a row. A raid lands at a settlement's dock
or gate, never among its vendors and its board.

**Check:** in a fresh 15-minute run at least three happenings start,
the first by 3:00 and outside the camp. From 250 m, facing it, its
signal is in frame. The tracker's clock counts down every second the
happening runs. One happening won and one let expire each show their
own ending.

**Source:** Cratefall R3 (W11 8): "a freighter crosses the sky, a
headline, a light beam seen across the zone, a countdown in the tracker,
'Guarded, N left' ... Seen from the west, it pulled a player back across
the map to open it with 25 s left"
(`showcase-zone-clean-room/docs/media/features/zone-event-p.jpg`).
Brasscap R2 (W11 8) for the amounts: timers of 1:51 and 2:25, an "out of
time" fail, and a light pillar over the target
(`brasscap-clean-room/docs/media/features/stranded-p.jpg`). Driftwood's
own review: Feeding Frenzy failed at 100 s with no visible countdown,
and the early happenings kept repeating the camp swarm.

### Borrow 4: Earn and spend, a ladder in the shops and jobs on the board

**Lifts:** M5 4 → 6, M3 5 → 7 (with the shop fixed and the safe ring),
M6 5 → 6, W6 6 → 7 (shared with borrow 3).

**Build.** Once the shops open, give the sand dollars somewhere to go
and a reason to earn them.

- **A ladder by band.** Each vendor sells to its own part of the isles.
  Across the zone there are six tiers of things that change a number in
  the bag (charms, a shell vest and other armour, a keener edge for the
  sword, fittings for the Sandpiper), at about 30, 100, 250, 600, 1,200
  and 2,000 sand dollars, opening at levels 1, 4, 7, 10, 13 and 16. A
  row not yet open shows the level it needs, never a padlock. Each
  vendor has 6 to 10 lines: two everyday goods (coconuts, bait), three
  to five upgrades, and one for the boat or for travel. The top item
  has two or three in stock per visit.
- **Things worth selling.** Every creature drops a material of its own
  (shell, feather, fin, scale) that sells for 1 to 8. Every rare drops
  one named piece (a charm or trinket) worth wearing, or 100 or more to
  sell. The Sell tab has "sell all materials", and a Buy back tab holds
  the last five things sold.
- **Jobs you take on.** The bounty board at the camp, and a second at
  Port Barnacle, offer three jobs at a time: one counts foes in a place
  ("six foes on the Stepping Sands"), one asks for a way of fighting
  ("finish five foes with the heavy swing") and one is a hunt (a rare
  or a named elite). Accepting one puts it in the tracker with a
  counter; handing it in pays sand dollars and a material, worth about
  five kills; a fresh job takes its place.

**Check:** on a fresh save, by 15 minutes the player can afford and buy
one upgrade that changes a number in the bag. By level 7 the player
wants two upgrades and can afford only one. Every vendor lists at least
six lines, two or more of them showing the level they need. The board
shows three jobs; accept one, see its counter in the tracker, hand it
in, get paid, and see a new one in its place.

**Source:** Signal Dunes (M5 7, the only room at 7): "Marks and
materials ... drop and sell; rares drop fine items ...; shops have
tiered weapons from 60 to 3375 marks gated by level, bigger waterskins,
charms, a saddle and a whistle, with finite stock"; Buy, Sell and Buy
back tabs with a compare card
(`signal-dunes-clean-room/docs/media/hud/shop-p.jpg`). The board:
Cratefall R3 (W6 8, M3 8), "three rolling bounties, a break-count board
job", a board of three contracts "each [with] its own progress counter
and payout" (`showcase-zone-clean-room/docs/media/features/contracts-p.jpg`).
Driftwood's own review: 2,793 sand dollars by level 19 with nothing to
spend them on, and bounties that are passive claims, not jobs.

### Borrow 5: A quiet HUD with one notice at a time, and a full desktop HUD

**Lifts:** U3 4 → 6, U5 5 → 7, U11 5 → 6.

**Build.** The screen belongs to the sea. Show what matters now and
let the rest fade.

- **At rest** (no foe within 20 m, health full), the phone shows only
  the minimap with the place name, the tracked step, the waypoint, the
  menu button, the chat icon and the thumb buttons. Health, the level
  ring and sand dollars fade 3 s after they last changed and come back
  on damage, when a foe targets the hero, or when they change.
- **In a fight** the tracked step steps aside and a target frame (name,
  level coloured by how hard the foe is for you, health) shows for any
  foe you target, not only bosses.
- **One notice at a time.** A single banner slot sits high on the
  screen, above the middle; banners queue and show one at a time for
  2.5 s each. Loot and XP go to a two-line feed at the side that fades.
  "Discovered" is full size the first time you reach a place and a
  small line after. Nothing stacks over a menu button.
- **A clear middle.** Between 30 and 70 % of the width and 22 and 75 %
  of the height there are only prompts, combat numbers, the crosshair
  and the waypoint.
- **A thumb budget.** At most seven buttons in a fight, one large
  primary, every other at least 44 pt; drawing a ranged weapon swaps
  the melee buttons for its own rather than adding a second fire button
  on the left; nothing locked is drawn.
- **Hints once.** One line, once per save, at the moment it matters:
  diving (look down while swimming forward), a boat aground (push off),
  a boat far away (whistle), the harpoon near a cliff (it pulls you),
  the first happening (follow the signal). The "Click to play" badge
  becomes a one-time line.
- **Desktop: a full MMO HUD** on the same slots: an action bar along the
  bottom with key captions, health and XP bars, a chat window at the
  bottom left that folds away (the tabs from borrow 2), the target
  frame, a row of effects and buffs, the minimap with a clock and the
  tide gauge, and a small menu bar.

**Check:** shots in portrait, landscape and desktop at rest show
nothing beyond the list above. Raise five notices in one second: one
shows at a time, and all five have shown within 15 s. At rest nothing
sits in the middle box. Targeting a common crab shows a target frame.
In a fresh run each hint shows once and never again after a reload.

**Source:** Cratefall R3 (U3 6, the best; U5 8; U11 7). Its media: "Out
of a fight the HUD is nearly empty"
(`showcase-zone-clean-room/docs/media/hud/exploring-p.jpg`), "In a
fight the quest line goes, the target frame ... comes"
(`.../hud/fighting-d.jpg`), "The notice lane shows one thing at a time
and the feed two" (`.../hud/busy-fight-p.jpg`), "nothing locked is
drawn" (`.../hud/level-1-p.jpg`); desktop "hotbar with keybinds ... HP,
energy and XP bars, a chat window with tabs ... a minimap with clock and
a micro-menu". U3's outside bar (no room reaches 7): Jake's own rulings,
one toast slot for 2.5 s, HP only in combat, chat as an icon with a
badge, right-thumb buttons that never move.

## 3. Projected scores

After the fix-first list and the five borrows. Unchanged rows keep the
review's score. A borrow seldom adds more than two points, and none
here does.

| Id  | Now | Then | By                                            |
|-----|----:|-----:|-----------------------------------------------|
| W1  |   5 |    6 | Fix 2, 3; borrows 1, 3                        |
| W6  |   6 |    7 | Borrows 3, 4                                  |
| W9  |   5 |    6 | Borrows 2, 3                                  |
| W10 |   3 |    5 | Fix 3, 4, 5, 7, 12                            |
| W11 |   6 |    8 | Borrow 3                                      |
| M1  |   4 |    6 | Borrow 2                                      |
| M3  |   5 |    7 | Fix 1, 2; borrow 4                            |
| M4  |   4 |    6 | Fix 1; borrow 2                               |
| M5  |   4 |    6 | Fix 1; borrow 4                               |
| M6  |   5 |    6 | Borrow 4                                      |
| M7  |   5 |    7 | Fix 2; borrow 1                               |
| M9  |   6 |    7 | Fix 8                                         |
| M12 |   6 |    7 | Fix-first list; borrow 1                      |
| A7  |   4 |    5 | Borrow 2                                      |
| U2  |   0 |    6 | Fix 10                                        |
| U3  |   4 |    6 | Borrow 5                                      |
| U5  |   5 |    7 | Borrow 5                                      |
| U10 |   2 |    6 | Fix 1; borrow 2                               |
| U11 |   5 |    6 | Borrow 5                                      |
| P4  |   4 |    5 | Fix 4, 5, 7, 12                               |
| P5  |   4 |    6 | Fix 1, 2, 5, 6                                |
| P7  |   6 |    7 | Fix 6, 12                                     |

| Category |  Now | Then | Sum then           |
|----------|-----:|-----:|--------------------|
| G        | 6.67 | 6.67 | 40 / 6             |
| W        | 6.25 | 6.83 | 82 / 12            |
| M        | 5.42 | 6.50 | 78 / 12            |
| A        | 6.25 | 6.38 | 51 / 8             |
| U        | 4.90 | 6.40 | 64 / 10 (U4 `?`)   |
| P        | 5.33 | 6.00 | 36 / 6 (P6 `?`)    |
| Overall  | 5.80 | 6.46 | mean of the six    |

Where it stays short of 7: M (no real other players, levels still come
partly from discovery, M8 at 6), U (the zone map, the character screen),
P (the camera in walls and fronds, cliffs at eye level) and A (NPC and
hero models). The next round's targets are in the list below.

## 4. Not this round

- **G4 5 and P4's camera:** a camera that pulls in instead of sitting in
  fronds, awnings and the Marigold's hull (the catalogue's spring-arm
  bar); large, and partly helped by fix-first items 4 and 5.
- **G2 6 and P3 5:** bare faceted cliffs at Lighthouse Rock, Skull Cove
  and Mossback, and the empty sea between isles.
- **W8 6 and U7 6:** a zone map with "?" marks for unfound places, a
  legend, fog and pins for vendors, boards and landings; a strong next
  borrow (Brasscap R2, Sky Reach).
- **U8 5:** a paper doll and side-by-side gear compare (Brasscap R2).
- **M2 6:** con colours on nameplates, and levels from kills rather than
  discovery.
- **M10 7:** music by place (Emberpeak, Mossback and Skull Cove share
  the day theme); unheard, so left to Jake's ear.
- **W12 8 already:** show the world below the sea earlier in the first
  ten minutes (a glimpse through a tide pool or the root lift); the
  first happening's pacing in borrow 3 helps the opening first.
- **W7 7 already:** a camera beat for vistas and a longer zipline.
- **A1 6, A6 6:** a hero face and gear that changes the silhouette;
  human NPCs that don't share the hero's body and face.
- **U4 and P6:** real-phone touch, safe areas and frame rate wait for
  Jake's iPhone.
- **The room's own list:** Captain Scuttle untested by hand, the level-20
  boss echoes never looked at, and the Rustjaw arena camera.

```json
{"room": "Driftwood", "slug": "driftwood", "author": "opus",
 "review_sha": "8e44c79f7d6ca7f9954bc94d54827b458733c680",
 "fix_first": ["Vendors never open their shop",
               "Menus and talk let you die; the camp isn't safe",
               "Camp walled off from the first quest",
               "Lookout first step 1.6 m high",
               "No walk route to Keeper Fitch",
               "Forced story steps and an accidental wreck boss",
               "New boat runs aground with no way out",
               "Desktop right-click swings instead of aiming",
               "Keeper Fitch says Nana's line",
               "No loading screen",
               "No chat (see borrow 2)",
               "Walk the whole quest with no teleports"],
 "borrows": [{"title": "Fair fights, two at a time, with warnings from out of view",
              "criteria": ["M7", "M12", "W1"],
              "source": "Cratefall R3"},
             {"title": "Other sailors on the isles, and a chat you glance at",
              "criteria": ["M1", "U10", "M4", "A7", "W9"],
              "source": "Cratefall R3; Brasscap R2 and outside bar for routines"},
             {"title": "Happenings you can see from afar, with a clock on screen",
              "criteria": ["W11", "W9", "W6", "W1"],
              "source": "Cratefall R3, Brasscap R2"},
             {"title": "Earn and spend, a ladder in the shops and jobs on the board",
              "criteria": ["M5", "M3", "M6", "W6"],
              "source": "Signal Dunes, Cratefall R3"},
             {"title": "A quiet HUD with one notice at a time, and a full desktop HUD",
              "criteria": ["U3", "U5", "U11"],
              "source": "Cratefall R3; outside bar for U3"}],
 "projected": {"G": 6.67, "W": 6.83, "M": 6.5, "A": 6.38, "U": 6.4,
               "P": 6.0}}
```
