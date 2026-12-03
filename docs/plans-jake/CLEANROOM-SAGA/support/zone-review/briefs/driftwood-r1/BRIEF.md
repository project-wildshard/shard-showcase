# Round-1 brief: Driftwood

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Driftwood Isle (clean room), slug `driftwood`
- **Repo:** `~/projects/game-demos/driftwood-clean-room`
- **Review:** `ZR/cleanroom-driftwood/REVIEW.md`, at SHA
  `8e44c79f7d6ca7f9954bc94d54827b458733c680` (the room has not changed
  since)
- **Catalogue:** `ZR/CATALOGUE.md`, rebuilt from each zone's newest
  round (Cratefall R3, Brasscap R2)
- **Author:** merged (from `opus.md` and `codex.md`, both 2026-12-03)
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

**The read.** The review's verdict is "friction, not content". The
world is big, distinct and charming (W2 8, W12 8, G5 8), but the shop
never opens, menus and talk let you die in a hub that isn't safe, the
first quest and two main-quest climbs can't be walked cleanly, and it
plays as a single-player adventure. So the repairs come first, and the
five borrows go to the MMO half: fair fights, other people and chat,
happenings you can see, a reason to spend, and a quiet HUD.

## 1. Fix first

Everything below is broken now and comes before any new work.

1. **Vendors never open their shop.** At Nana Koa in Castaway Camp,
   Odessa in Port Barnacle and Granny Wren in Stiltwick, "Let me see
   your wares" shows one line and a "Done" button, and the shop panel
   never opens. Buying and selling are impossible, so sand dollars have
   no use. Fix it for every vendor. **Check:** at each vendor, on touch
   and on desktop, a level-1 hero with 30 sand dollars reaches the shop
   in one tap after the greeting, buys a coconut (coins fall by its
   price, the bag gains one) and sells it back (coins rise by the sell
   price); close, reopen and reload, and both changes hold. No vendor's
   wares option ends on "Done".

2. **Menus and talk let you die, the camp isn't safe, and a dead
   hero's dialogue blocks the living one.** Dialogue, the shop, the
   map, the bag, the journal and settings neither pause the game nor
   shield the hero. Jellies, gulls and the Feeding Frenzy swarm chase
   the hero into camp, lightning strikes the camp for 20 HP a hit, a
   death screen opens over a live dialogue, and a dialogue that
   survives the respawn blocks movement until dismissed. Fix: choose
   one rule and apply it to every panel and conversation (the world
   pauses, or the hero takes no damage and foes break off). Give each
   settlement (the camp, Stiltwick, Port Barnacle, Lanternroot) a safe
   ring: foes that chase the hero to its edge give up and walk home,
   and no swarm spawn, lightning or happening damage lands inside it.
   Death closes every panel and conversation; the death screen shows
   alone. **Check:** with a foe winding up, open each panel for 60 s:
   HP and the fight are unchanged. Lead three foes to the camp: all
   turn back at the ring within 3 s. Stand in camp through a full
   Feeding Frenzy and a night storm: no damage. Die with a dialogue
   open: you wake with no panel up, the first movement input works,
   and the bag and quest state are intact.

3. **The camp is walled off from the first quest.** A cliff stands
   between Castaway Camp and the crab meadow, the only way down is an
   unmarked ramp to the east, and the first waypoint points uphill
   through a bank. Fix: a way down that reads as a way from Nana's
   counter (worn sand, planks, steps or a ramp with a rope rail, a sign
   or landmark at its mouth), a waypoint that follows the walkable
   route, and no snag on the counter. **Check:** a walker that never
   jumps follows the waypoint from Nana to the first crab in under
   30 s with no stall longer than 1 s, and walks back past the counter
   both ways.

4. **The lookout's first step is 1.6 m above the slope.** Walkers end
   up under the deck and need an aligned, held double jump nobody
   teaches. Fix: the stair meets the ground, every step climbs without
   a jump, and the space under the deck is closed off. **Check:** from
   three approach angles, walk from the slope to the nest and back
   with the movement stick alone; no spot under the deck is reachable.

5. **Keeper Fitch can't be reached on foot, and says Nana's line.** No
   walk route was found to his cottage on the Lighthouse Rock summit,
   and he is a main-quest step, so a walker is soft-locked. On the rock
   his idle line is Nana's ("Lighthouse Rock is north of here...").
   Fix: a landing marked from the water, a walkable, visible route up
   (a path, stair, rope ladder or railed switchback) that the waypoint
   follows turn by turn, and a line of his own about his lamp or the
   reef. **Check:** a walker that never teleports goes from the landing
   to Fitch in under 90 s, three times in three with no fall, advances
   the objective, and walks back down. No NPC's idle line is another's.

6. **Two story steps only complete when forced, and one boss starts by
   accident.** Escaping the Marigold and boarding Captain Scuttle's
   ship have only been finished by forcing the step, and walking into
   the Marigold before its quest starts the wreck boss. Fix all three.
   **Check:** on a fresh save, a level-3 hero walks into the Marigold
   before the quest and out again with no boss bar. On the step, start
   the fight, win, take the exit through the returning tide and see
   the objective change. Sail alongside Scuttle's ship, climb aboard by
   a visible way, and fight him. A missed boarding or a death allows a
   fresh attempt.

7. **The new boat runs aground with no way out.** At low tide the
   Sandpiper grounds on the sandbars off the camp jetty, and freeing it
   took four headings, with no sign of the deep channel. Fix: the
   channel marked at every tide (buoys, stakes or darker water) from
   the berth to open water, and a push-off (one button, or reversing
   frees the keel). **Check:** launch at the lowest and highest tide
   and follow the markers to open water with no grounding; aground
   anywhere, the push-off frees the boat within 2 s.

8. **The camera hides the hero, the foe or the way.** It jams under
   camp awnings, into palm fronds on the zipline, behind the sail on
   boarding, into the Marigold's hull and the banks by the lookout and
   Old Pincer, and frames a wall in dialogue; after dark the wreck is
   a black mass. Fix: the camera pulls in or slides aside past
   obstacles instead of sitting in them, the talk camera frames the
   speaker, and the wreck keeps enough light and timber separation at
   night to navigate. **Check:** in phone portrait, walk the camp
   turns, talk at the counter, ride the zipline, board, and fight Old
   Pincer and the wreck boss, with the camera turned toward the nearest
   obstacle: the hero, the foe and its warning stay in view every
   second.

9. **Right-click on desktop swings instead of aiming.** With a ranged
   weapon drawn, right-click plays a heavy swing. Fix: with a ranged
   weapon drawn, right-click turns first-person aim on and the next
   turns it off; the heavy attack moves to a key shown on the action
   bar. **Check:** draw the harpoon, right-click and release: still
   aiming; right-click again: back to third person. Melee still has a
   working heavy, and the touch draw and holster still work.

10. **Things cover the controls and the waypoint.** On the phone a NEW
    QUEST banner drew over the menu buttons, and in the world below the
    sea the waypoint sat behind the whistle button. Fix: no banner over
    a control, and the waypoint never behind one. **Check:** reproduce
    both in portrait and landscape; the waypoint stays readable and
    every control stays tappable.

11. **There is no loading screen.** While the game loads the page is a
    plain dark-blue fill. Fix: the ringed planet over the sea, the
    title, a line of the island's lore, a play tip that changes every
    4 s, and progress by stage in the world's own words (raising the
    islands, filling the sea, waking the world below). A small toy to
    play while waiting is welcome. **Check:** on a throttled network
    the screen is up within 0.5 s of the first paint, its progress
    moves through at least four stages, the tips change, and there is
    no blank frame between it and the title; on a warm launch it hands
    over as soon as the title is ready.

12. **No chat.** There is no chat icon, badge or panel, and Enter does
    nothing. Borrow 2 builds it. **Check:** as in borrow 2.

13. **The whole quest, walked.** No one has played from level 1 to Old
    Hunger without teleports, forced steps, level boosts or saved
    games. After items 3 to 7, run a walker on ordinary inputs from a
    fresh save through Fitch, the wreck, Scuttle and Old Hunger, and
    fix each snag it hits (the counter, the step edges, the Mossback
    slopes). Include one death and restart. **Check:** the run reaches
    "The Tide Crown is whole", picks "Keep exploring", and the finished
    state holds after a reload; record its time, deaths and coconuts
    used.

## 2. Five borrows

### Borrow 1: Fair fights, two at a time, with warnings from out of view

**Lifts:** M7 5 → 7, M12 6 → 7 (with the fix-first list), W1 5 → 6
(shared with fix-first items 2 and 3 and borrow 3).

**Build.** Fights should be won by reading and dodging, never lost to a
pile-on.

- **Two at a time.** Outdoors, at most two foes may wind up or strike at
  the hero at once, and only one at levels 1 to 3; an attack counts
  until it lands or misses. The rest hold at 5 to 7 m, circle and
  posture (crabs clack, pirates rattle blades, gulls wheel overhead)
  until a place frees. Bosses are exempt, but a boss's adds never
  strike in the same moment as the boss.
- **Small pulls.** A group answers in threes at most; walking past at
  10 m or more doesn't pull it; a foe that hasn't landed a hit in 12 s,
  or is led 30 m from home, gives up and walks back.
- **Warnings from out of view.** A foe winding up off screen or behind
  the camera puts a red arc at the screen edge on its side at least
  0.5 s before the hit. Divers (gulls, ash hawks) and shooters get the
  same arc.
- **Readable wind-ups.** Every attack winds up for 0.5 s or more, and
  its red ground shape draws over banks and walls, so it shows when a
  slope or hull stands between the camera and the foe.
- **Bosses you can read.** Old Hunger's first warning comes only after
  control returns from its opening; the hero and the safe floor stay
  visible through the flood flashes; Admiral Maw's warnings stay
  visible through its bubbles and rings.
- **Band tuning.** A hero at the band's level and full HP, doing
  nothing, survives at least 12 s against two foes of that band. A fair
  player beats Maw and Old Hunger in one to two minutes each, with
  ordinary gear and 8 coconuts or fewer.

**Check:** a bot logs, ten times a second, how many foes are winding up
or striking at the hero. Over a 10-minute sweep of every band,
including the Lighthouse Rock climb and Anglers' Hollow, the most is 2
(1 at levels 1 to 3). In 50 hits from behind the camera, every one
shows the edge arc first, while a dodge is still possible. A fair boss
bot that dodges 60 % of warned hits beats Maw and Old Hunger at their
intended levels with no more than 8 coconuts each.

**Source:** Cratefall R3 (M7 7, the only zone at 7): "The fairness
rules are built in and hold: the game lets one band-1 camp robot and at
most two outdoor robots attack at once (bosses aside) ... a red edge arc
warns of off-screen hits." Its media: shortest wind-up 0.5 s and "Red
floor shapes mean leave"
(`showcase-zone-clean-room/docs/media/combat/telegraph-p.jpg`).
Driftwood's own review (M7, W5, G6): five foes on the Lighthouse Rock
climb, ash hawks landing 18 hits in nine seconds, Old Hunger on 16
coconuts, Maw's tells hidden by bubbles, and no off-screen warning.

### Borrow 2: Other sailors on the isles, a chat you glance at, townsfolk with a day

**Lifts:** M1 4 → 6, U10 2 → 7 (with the shop fixed and borrow 4), M4
4 → 7 (with the shop fixed), A7 4 → 5, W9 5 → 6 (shared with borrow 3).

**Build.** The isles are one stretch of a bigger world, joined to it by
the roads off the edge islands. Make them feel visited.

- **Eight named adventurers**, each with a level inside a band, a look
  of their own (hat, coat, weapon) and a title from the bounty board's
  joke titles. They come in by the roads off the edge islands and in
  little boats of their own. Outside the world below and the final
  fight, two to four are within 150 m of the player. They fight the
  band's creatures (never the player's target, never the player's
  loot), sail between isles, moor at the docks, sit at the campfire at
  night, run for cover in a storm, and turn up at happenings (two or
  three at each), fighting beside the player but never for them.
- **Chat as an icon with a badge**, in a corner on the phone, with no
  chat box on screen; Enter opens it on desktop. It opens to tabs (All,
  Zone, System), with loot and rewards on their own tab, apart from
  talk. The player can't type: four quick replies (for example "Ahoy!",
  "Thanks!", "Where to?", "Nice one") and four emotes (wave, cheer, bow,
  point), which nearby adventurers answer within 5 s; "Where to?" gets
  real directions. Lines name what the speaker actually saw and did: a
  storm coming in, a ghost tide sighted, a rare golden crab seen, a
  level-up, the player's first boss. About one line every 30 to 60 s;
  reading clears the badge; chat never takes the notice slot.
- **Townsfolk with a day.** In each of the four settlements, at least
  two NPCs move between two work spots with a hand motion for each task,
  an idle and a talk gesture: Nana tends the fire at dawn and wraps
  stock at her counter by day; Teo checks a mooring line and carries
  floats across the Stiltwick planks; dockhands carry crates on the
  Port Barnacle quay; Elder Lumen tends a lamp and checks a glowing
  root in Lanternroot. At dusk they finish by lamplight; in a storm
  they duck under eaves. A player can talk to and trade with any of
  them at either spot, and they go back to the task afterwards.

**Check:** in a fresh 15-minute run, the player meets at least three
adventurers by name and sees at least one at a happening; the chat
badge lights at least five times with lines about what is happening,
each matching something the speaker was seen doing; a quick reply gets
an answer within 5 s. Compare noon and dusk: in every settlement at
least two NPCs stand in different places, and each resumes its task
after a conversation away from its first spot.

**Source:** Cratefall R3 (M1 7, U10 7): "Simulated adventurers chat
about what is happening, turn up at the supply drop by name ... and
answer quick replies"; "Chat is an icon with a count badge on the phone,
opening to channels with quick replies and emotes." Its media: "Other
adventurers fight, travel and chat in the open world as ambient life;
they never join the player's party or touch their fights or loot" and
"The player cannot type"
(`showcase-zone-clean-room/docs/media/features/adventurers-p.jpg`,
`.../features/zone-chat-p.jpg`, `.../features/emote-p.jpg`). Brasscap
R2 (U10 7, M4 8): a separate loot ledger and a "News?" reply.
Routines: the catalogue's outside bar for A7 (no zone reaches 7: "open
the shop, walk to the well, sit at night"), Brasscap R2 closest at 6
("Townsfolk walk, chat in poses and move about town on routines").

### Borrow 3: Happenings you can see from afar, with a clock on screen

**Lifts:** W11 6 → 8 (with borrow 2's adventurers), W9 5 → 6, W6 6 → 7
(shared with borrow 4), W1 5 → 6 (shared).

**Build.** The isles already have seven happenings, each with a timer
and a way to fail: Storm Front, Ghost Tide, Raid, Feeding Frenzy,
Low-Tide Treasure, the Flying-Fish Race and Whale Song. They happen,
but a player can't see them coming, can't see the clock, and mostly
meets them as a toast. Give every one of them the same four parts.

- **A signal from afar.** Something rises at least 40 m and shows from
  250 m: the ghost tide's green glow on the horizon, smoke and a ringing
  bell over a raided village, a wheeling cloud of gulls, a reef bell
  and a lantern on the bared treasure shelf, whale spouts, a ring of
  spray where the race starts, the storm wall. The minimap's edge
  points to it.
- **A headline** when it starts, naming the place and the distance.
- **A clock in the tracker** in minutes and seconds, with "N left" for
  waves, live for as long as it runs. Low-Tide Treasure runs about
  120 s: the shelf is dug before the water takes it back.
- **An ending both ways.** A win pays at once (a chest with sand
  dollars and a material, and a toast); a loss plays its own line and
  the signal collapses (the ghost tide drains out, the gulls scatter,
  the tide takes the shelf), and the next window is offered.

Add one rescue for the first band, out on band-1 ground: as the tide
drains, a giant sea turtle is left stranded on the bared sand; gulls
and crabs mob it in two waves; drive them off inside two minutes and it
swims you to a hidden find, or it limps off hurt and pays nothing.

Pace them: the first happening of a fresh save starts between 1:30 and
3:00 of play, 60 to 150 m out from camp and outside its safe ring;
after that, one every 4 to 6 minutes near where the player is heading,
never the same one twice in a row. A raid lands at a settlement's dock
or gate, never among its vendors and its board.

**Check:** in a fresh 15-minute run at least three happenings start,
the first by 3:00 and outside the camp. From 250 m, facing it, its
signal is in frame. The tracker's clock counts down every second the
happening runs. One happening won and one let expire each show their
own ending, through normal play. Timed by the game clock, the run's
notices (new places, sights, people, happenings) come every 20 to 40 s
on average, with no gap over 90 s.

**Source:** Cratefall R3 (W11 8): "a freighter crosses the sky, a
headline, a light beam seen across the zone, a countdown in the
tracker, 'Guarded, N left', named adventurers arriving ... Seen from
the west, it pulled a player back across the map to open it with 25 s
left" (`showcase-zone-clean-room/docs/media/features/zone-event-p.jpg`).
Brasscap R2 (W11 8, W9 7) for the amounts: timers of 1:51 and 2:25, an
"out of time" fail, a light pillar over the target
(`brasscap-clean-room/docs/media/features/stranded-p.jpg`), a happening
met by 2:40, and a notice every 30 to 31 s. Driftwood's own review:
Feeding Frenzy failed at 100 s with no visible countdown, and the early
draw kept repeating the camp swarm.

### Borrow 4: Earn and spend, a ladder in the shops and jobs on the board

**Lifts:** M5 4 → 6, M3 5 → 7 (with the shop fixed and the safe ring),
M6 5 → 6, W6 6 → 7 (shared with borrow 3), U10 (shared with borrow 2).

**Build.** Once the shops open, give the sand dollars somewhere to go
and a reason to earn them.

- **A ladder by band.** Each vendor sells to its own part of the isles.
  Across the zone there are six tiers of things that change a number in
  the bag (charms, a shell vest and other armour, a sword grip that
  shortens swing recovery, fittings that make the Sandpiper turn
  tighter), at about 30, 100, 250, 600, 1,200 and 2,000 sand dollars,
  opening at levels 1, 4, 7, 10, 13 and 16. A row not yet open shows
  the level it needs, never a padlock. Each vendor has 6 to 10 lines:
  two everyday goods (coconuts, bait), three to five upgrades, and one
  for the boat or travel. The top item has two or three in stock per
  visit.
- **A card before you buy.** Tapping an item shows its price, its exact
  effect and the gear it would replace, side by side; the player
  chooses when to equip what they bought.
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

**Check:** on a fresh save, before the first sail, the player fights,
sells, buys and equips one upgrade and feels it in the next fight. By
level 7 the player wants two upgrades and can afford only one. Every
vendor lists at least six lines, two or more showing the level they
need. The board shows three jobs; accept one, see its counter in the
tracker, hand it in, get paid, and see a new one in its place. A
bought upgrade and a rare's charm survive a reload.

**Source:** Signal Dunes (M5 7, the only zone at 7): "Marks and
materials ... drop and sell; rares drop fine items ...; shops have
tiered weapons from 60 to 3375 marks gated by level, bigger waterskins,
charms, a saddle and a whistle, with finite stock"; Buy, Sell and Buy
back tabs with a compare card
(`signal-dunes-clean-room/docs/media/hud/shop-p.jpg`). The board:
Cratefall R3 (W6 8, M3 8), "three rolling bounties, a break-count board
job" (`showcase-zone-clean-room/docs/media/features/contracts-p.jpg`).
Driftwood's own review: 2,793 sand dollars by level 19 with nothing to
spend them on, and bounties that are passive claims, not jobs.

### Borrow 5: A quiet HUD with one notice at a time, hints once, and a full desktop HUD

**Lifts:** U3 4 → 6, U5 5 → 7, U11 5 → 7.

**Build.** The screen belongs to the sea. Show what matters now and let
the rest fade.

- **At rest** (no foe within 20 m, health full), the phone shows only
  the minimap with the place name, one chip under it for the tracked
  step, the waypoint, the menu button, the chat icon and the thumb
  buttons. Health, the level ring and sand dollars fade 3 s after they
  last changed and come back on damage, when a foe targets the hero, or
  when they change. A running happening takes the chip for its clock
  and gives it back when done.
- **In a fight** the tracked step steps aside and a target frame (name,
  level coloured by how hard the foe is for you, health) shows for any
  foe you target, not only bosses.
- **One notice at a time.** A single banner slot sits high, above the
  middle; banners queue and show one at a time for 2.5 s each. Loot and
  XP go to a two-line feed at the side that fades. "Discovered" is full
  size the first time you reach a place and a small line after.
- **A clear middle.** Between 30 and 70 % of the width and 22 and 75 %
  of the height there are only prompts, combat numbers, the crosshair
  and the waypoint.
- **A thumb budget.** At most seven buttons in a fight, one large
  primary (at least 18 % of the screen height in landscape), every
  other at least 44 pt. Every button keeps one place, anchored to the
  same safe-area edges in portrait and landscape. Drawing a ranged
  weapon puts its fire in the primary's place rather than adding a
  second fire button on the left; nothing locked is drawn.
- **Hints once.** One line, once per save, at the moment it matters:
  the lookout stairs, diving (look down while swimming forward), a boat
  aground (push off), a boat far away (whistle), the harpoon near a
  cliff (it pulls you), the first happening (follow the signal). The
  "Click to play" badge becomes a one-time line.
- **Desktop: a full MMO HUD** on the same slots: an action bar along the
  bottom with key captions, health and XP bars, a chat window at the
  bottom left that folds away (the tabs from borrow 2), the target
  frame, a row of effects and buffs, the minimap with a clock and the
  tide gauge, and a small menu bar.

**Check:** shots in portrait, landscape and desktop at rest show
nothing beyond the list above. Raise five notices in one second: one
shows at a time, and all five have shown within 15 s. At rest nothing
sits in the middle box. Targeting a common crab shows a target frame.
In a fight, count at most seven buttons, measure each, and see none
move between holstered and drawn. In a fresh run each hint shows once
and never again after a reload.

**Source:** Cratefall R3 (U3 6, the best; U5 8; U11 7). Its media: "Out
of a fight the HUD is nearly empty"
(`showcase-zone-clean-room/docs/media/hud/exploring-p.jpg`), "In a
fight the quest line goes, the target frame ... comes"
(`.../hud/fighting-d.jpg`), "The notice lane shows one thing at a time
and the feed two" (`.../hud/busy-fight-p.jpg`), "nothing locked is
drawn" (`.../hud/level-1-p.jpg`); desktop "hotbar with keybinds ... HP,
energy and XP bars, a chat window with tabs ... a minimap with clock
and a micro-menu". U3's outside bar (no zone reaches 7): Jake's own
rulings, one chip under the minimap that an activity takes over, one
toast slot for 2.5 s, HP only in combat, chat as an icon with a badge,
right-thumb buttons that never move. Brasscap R2 (U11 7): coach hints
once, at first use.

## 3. Projected scores

After the fix-first list and the five borrows. Unchanged rows keep the
review's score; U4 and P6 stay `?` and out of their means.

| Id  | Now | Then | By                                        |
|-----|----:|-----:|-------------------------------------------|
| G4  |   5 |    6 | Fix 8                                     |
| W1  |   5 |    6 | Fix 2, 3; borrows 1, 3, 5                 |
| W6  |   6 |    7 | Borrows 3, 4                              |
| W9  |   5 |    6 | Borrows 2, 3                              |
| W10 |   3 |    5 | Fix 3, 4, 5, 7, 13                        |
| W11 |   6 |    8 | Borrows 2, 3                              |
| M1  |   4 |    6 | Borrow 2                                  |
| M3  |   5 |    7 | Fix 1, 2; borrow 4                        |
| M4  |   4 |    7 | Fix 1; borrow 2                           |
| M5  |   4 |    6 | Fix 1; borrow 4                           |
| M6  |   5 |    6 | Borrow 4                                  |
| M7  |   5 |    7 | Fix 2; borrow 1                           |
| M8  |   6 |    7 | Fix 4, 5, 7; borrow 5 (diving hint)       |
| M9  |   6 |    7 | Fix 9                                     |
| M12 |   6 |    7 | Fix-first list; borrow 1                  |
| A7  |   4 |    5 | Borrow 2                                  |
| U2  |   0 |    6 | Fix 11                                    |
| U3  |   4 |    6 | Fix 10; borrow 5                          |
| U5  |   5 |    7 | Borrow 5                                  |
| U10 |   2 |    7 | Fix 1; borrows 2, 4                       |
| U11 |   5 |    7 | Borrow 5                                  |
| P4  |   4 |    6 | Fix 3, 4, 5, 7, 8, 13                     |
| P5  |   4 |    6 | Fix 1, 2, 5, 6                            |
| P7  |   6 |    7 | Fix 6, 13                                 |

| Category |  Now | Then | Sum then           |
|----------|-----:|-----:|--------------------|
| G        | 6.67 | 6.83 | 41 / 6             |
| W        | 6.25 | 6.83 | 82 / 12            |
| M        | 5.42 | 6.67 | 80 / 12            |
| A        | 6.25 | 6.38 | 51 / 8             |
| U        | 4.90 | 6.60 | 66 / 10 (U4 `?`)   |
| P        | 5.33 | 6.17 | 37 / 6 (P6 `?`)    |
| Overall  | 5.80 | 6.58 | mean of the six    |

Where it stays short of 7: P (bare faceted cliffs at eye level, seams
up close, no real-phone frame rate), A (NPC and hero models; routines
are only part of a borrow), M (no real other players, levels partly
from discovery, weak con colours) and U (the zone map and the character
screen). M4, U10 and U2 jump furthest because they are repairs of a
dead or missing system, not borrows alone.

## 4. Not this round

- **G2 6 and P3 5:** bare faceted cliffs at Lighthouse Rock, Skull Cove
  and Mossback, and the empty sea between isles.
- **W8 6 and U7 6:** a zone map with "?" marks for unfound places, a
  legend, fog and pins for vendors, boards and landings.
- **U8 5:** a paper doll and a hero preview.
- **M2 6:** con colours on nameplates, grey givers for trivial quests,
  and levels from kills rather than discovery.
- **W4 7:** elites that gate (Greatmaw folding to an out-levelled hero),
  and another combat arena.
- **W12 8 already:** show the world below the sea earlier, a glimpse
  through a reef cleft or tide pool in the first ten minutes.
- **W7 7 already:** a camera beat for vistas and a longer zipline.
- **M10 7:** music by place (Emberpeak, Mossback and Skull Cove share
  the day theme); unheard, so left to Jake's ear.
- **A1 6, A6 6:** a hero face and gear that changes the silhouette;
  human NPCs that don't share the hero's body and face.
- **U4 and P6:** real-phone touch, thumb reach, Safari's bars and frame
  rate wait for Jake's iPhone.
- **The room's own list:** the level-20 boss echoes never looked at.

## Where the drafts differed

- **Fair fights: a fix or a borrow.** Codex put the attacker cap and the
  edge warning in fix-first; Opus made it borrow 1. Kept as borrow 1,
  joined with Codex's boss-legibility checks (Old Hunger's first tell
  after control returns, the flood flashes, Maw's bubbles) and its
  "an attack counts until it lands": the review names it a top gap, not
  a broken mechanic, and it is a shape taken from the only zone at M7 7.
- **Codex's "The first tide" (W1, W9, U11), dropped as a borrow.** W1 is
  lifted by fix-first items 2 and 3 and the first happening by 3:00;
  its hints went into borrow 5, and its notice pacing (20 to 40 s) into
  borrow 3's check. Its reef glimpse of the world below goes to "Not
  this round": W12 is already 8.
- **Codex's "A day at the docks" (A7), joined into borrow 2.** Opus had
  routines inside its people borrow; Codex gave them a whole borrow.
  A7 is in A (6.25), not one of the three weakest categories, so it
  rides with the adventurers, taking Codex's two work spots, task
  motions and "resume after talk". Projected 4 → 5, not Codex's 6.
- **Codex's "Reef lanterns and harbor voices".** Its adventurers and
  chat joined borrow 2 (the loot tab, "Where to?" directions, lines
  that match what the speaker did); its low-tide window (reef bell,
  lantern on the shelf, about 120 s) joined borrow 3, which keeps
  Opus's wider frame of all seven happenings.
- **Economy.** Opus's six-tier ladder and board jobs kept; Codex's
  sword grip and boat fitting became ladder items, and its "buy, equip
  and feel it before the first sail" became the check. Codex had board
  contracts in "Not this round"; kept, since the review says bounties
  are passive claims and they lift M3 and W6. Added a compare card
  (the source has one) so U10 can reach 7.
- **HUD.** Opus's borrow kept, with Codex's chip under the minimap,
  fixed anchors in both orientations and the 18 % landscape primary.
  Codex left the desktop HUD out; kept, since U is the weakest
  category and U5 is in it.
- **Fix-first only in Codex:** the camera (item 8) is kept; the review
  backs it (G4 5, P4, P2, top gap 10), where Opus had left it to a later
  round. The covered controls (item 10) are kept (U3). Codex's "Gull
  Rock treads" in the lookout item is dropped: the review names no such
  place or snag. Its iPhone recording of the full run is left to Jake.
- **Fix-first joined:** Fitch's route and his idle line are one item, as
  Codex had them; chat points to borrow 2, as Opus had it.
- **Projection.** Recomputed for this set: 6.58 overall, against Opus's
  6.46 and Codex's 6.59. Higher than Opus on G4 (the camera fix), M4,
  M8, U10 and U11; lower than Codex on W1, W9, W10, M6, A7 and U3.

```json
{"room": "Driftwood", "slug": "driftwood", "author": "merged",
 "review_sha": "8e44c79f7d6ca7f9954bc94d54827b458733c680",
 "fix_first": ["Vendors never open their shop",
               "Menus and talk let you die; the camp isn't safe; respawn blocked",
               "Camp walled off from the first quest",
               "Lookout first step 1.6 m high",
               "No walk route to Keeper Fitch; Fitch says Nana's line",
               "Forced story steps and an accidental wreck boss",
               "New boat runs aground with no way out",
               "Camera hides the hero, the foe or the way",
               "Desktop right-click swings instead of aiming",
               "Banners and the waypoint behind controls",
               "No loading screen",
               "No chat (see borrow 2)",
               "Walk the whole quest with no teleports"],
 "borrows": [{"title": "Fair fights, two at a time, with warnings from out of view",
              "criteria": ["M7", "M12", "W1"],
              "source": "Cratefall R3"},
             {"title": "Other sailors on the isles, a chat you glance at, townsfolk with a day",
              "criteria": ["M1", "U10", "M4", "A7", "W9"],
              "source": "Cratefall R3, Brasscap R2; outside bar for routines"},
             {"title": "Happenings you can see from afar, with a clock on screen",
              "criteria": ["W11", "W9", "W6", "W1"],
              "source": "Cratefall R3, Brasscap R2"},
             {"title": "Earn and spend, a ladder in the shops and jobs on the board",
              "criteria": ["M5", "M3", "M6", "W6", "U10"],
              "source": "Signal Dunes, Cratefall R3"},
             {"title": "A quiet HUD with one notice at a time, hints once, and a full desktop HUD",
              "criteria": ["U3", "U5", "U11"],
              "source": "Cratefall R3, Brasscap R2; outside bar for U3"}],
 "projected": {"G": 6.83, "W": 6.83, "M": 6.67, "A": 6.38, "U": 6.6,
               "P": 6.17}}
```
