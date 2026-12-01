# Round-1 brief: Sky Reach (opus draft)

> Written by: Claude (Opus 5.5, round-1 brief writer, author tag
> `opus`). A blind draft; a merger joins it with the codex draft.

## Header

- **Room:** Sky Reach (`sky-reach`), clean room,
  `~/projects/game-demos/sky-reach-clean-room`.
- **Review SHA:** `7dfbbcf8ca594e8c840821921ae095557d98b773` (the
  merged review's SHA). The room's `main` had moved to `6471a38`, a
  media README commit, when this was written; the builder checks each
  fix-first item still reproduces before fixing it.
- **Scores (merged review):** overall **5.8** (2 `?`).

| Category                       | Score | `?` |
|--------------------------------|------:|----:|
| G Graphics                     |   6.3 |   0 |
| W Good zone, content, world    |   6.5 |   0 |
| M Good and fun MMO             |   5.5 |   0 |
| A Well animated, well detailed |   5.9 |   0 |
| U UI and HUD                   |   5.5 |   1 |
| P Polished, no slop            |   5.3 |   1 |

- **Weakest categories:** P 5.3, M 5.5, U 5.5, A 5.9 (all six are
  under 7). Weakest rows: U2 0; M1, M7, M11, A7, U3, U10, P4, P7 at 4;
  W1, W9, W10, M2, M6, M9, M12, P5 at 5.
- **Author:** opus. **Date:** 2026-12-01.

## Fix first

Everything here is broken or unfair today and comes before any new
work. Each item says what is wrong, where a player meets it, and the
check that shows it is fixed.

1. **There is no loading screen.** From the first byte to the title a
   player sees a flat peach fill with no art, no progress and no
   words, for as long as the 2 MB download takes. *Fix:* a loading
   screen in the Reach's own look, painted sky and islands at golden
   hour with the Sky Reach name, a progress bar that names at least
   four stages in the zone's voice (for example raising the islands,
   waking the wind, painting the sky, calling the townsfolk), a lore
   or tip line that changes every 5 s from a pool of at least 8, and
   one small toy to play while it loads (tap to keep a paper kite up
   on the wind). *Check:* on a throttled first visit (slow 3G) the
   flat fill shows for no more than 0.5 s, every stage name appears in
   order, at least three tips rotate, the toy answers a tap at once,
   and the screen hands over to the title with no white or black
   frame.
2. **The windglass step stalls the main quest.** The first step after
   the first hand-in, gather 5 windglass from flying wisps, ended at
   2/5 after about 15 minutes in both blind runs and at 0/5 after two
   minutes for the zone's own bot. The wisps hover above a melee
   player's reach, drops fall into the void, and nothing says how to
   hit a flyer. This step gates the hoverboard. *Fix:* every wisp kill
   drops one windglass (or a pity count makes the fifth certain by the
   seventh kill); a drop over the void drifts on the wind to the
   nearest ground or to the player; wisps dip into fan reach for about
   1.5 s after each puff; one hint, the first time, says how to bring
   a flyer down. *Check:* three fresh runs at level 2 with the
   starting fan, by hand, finish 5/5 within 4 minutes of taking the
   step, every time; the bot finishes it with no dev help.
3. **The opening kills a level 1 player before Kitewick.** Four
   Cragrams wait at the Westgate gate, and Zephyrlings blow the hero
   off the first exposed rope bridge; both blind runs died or fell
   before reaching the village, one at 3:13. *Fix:* no more than two
   enemies within 25 m of the road over its first 150 m, and no
   ranged or knock-back enemy within reach of the first two rope
   bridges until the first quest is handed in. *Check:* five fresh
   runs reach Kitewick with zero deaths and zero falls caused by an
   enemy.
4. **An elite stands on the level 2 route.** Old Butterhorn, a level 4
   elite, waits at the Goatfell gust-vent landing on the main route,
   and kills a level 2 player who follows the marker. *Fix:* move him
   at least 60 m off the marked route, behind something a player can
   see is a threshold (a gate, a ring of horns, a narrow ledge), or
   make the vent landing his far side. *Check:* following the marker
   at level 2 from Kitewick through the windglass step, no enemy two
   or more levels above the player comes within 40 m of the path.
5. **A save on Old Mossback loads below the world.** Loading a save
   made at the moving shrine on Mossback's back drops the hero beneath
   the world (in a dive) and charges 113 marks before it recovers.
   *Fix:* a save on a moving thing restores onto that thing, or onto
   the nearest shrine on solid ground. *Check:* save on Mossback at
   five points round his loop and reload each; the hero stands on
   solid ground every time, with no dive and no marks charged.
6. **A seam on the Storm Crown floor stops the walk to the
   Windheart.** On the flat-looking floor near the Windheart a
   straight walk stops dead while the feet keep cycling, and only a
   jump crosses it. *Check:* walk straight across the Crown floor on
   eight headings without jumping; the hero never stalls for more than
   0.2 s, and the run cycle never plays while she isn't moving.
7. **The final boss is a wall and a fall resets it.** Captain Vane
   Harrow's first phase still had 9,066 of 9,438 health after a full
   exchange, and a fall off the unrailed Crown resets the whole fight;
   no reviewer beat him. *Fix:* tune the first phase to end in about
   two minutes of steady hitting at level 12 with the gear the shops
   sell by then; a fall during the fight is caught (the board, or an
   updraft ring round the Crown) and returns the hero to the arena
   with the boss's health and phase kept. *Check:* a level 12 player
   in shop gear ends phase one in 60 to 150 s of fighting; a fall
   mid-fight costs no more than 15 s and leaves the boss bar where it
   was.
8. **A happening starts in the middle of a boss fight.** The "Old
   Mossback sings" card opened over the middle of the screen during
   the fight with Vane. *Fix:* no happening starts while a boss bar
   shows or inside a dungeon; it waits until the fight ends.
   *Check:* fight each of the four bosses with happenings forced to
   due; none starts until the boss bar is gone.
9. **"Free Zephra" says optional but gates the boss.** The step to
   shoot the three chain-locks is tagged optional, yet Vane stays
   untargetable until it is done. *Check:* the tracker and the journal
   show it as a required step, and while Vane is untargetable the
   tracker line says why.
10. **Desktop right-click aim is a hold.** Letting go of the right
    button drops out of first person. The rule is a toggle. *Fix:*
    one right click enters first-person aim and stays; another leaves
    it; hold is an option in settings. *Check:* one click, hands off
    for 10 s, still aimed; a second click returns to third person;
    settings show "Aim: toggle / hold" with toggle the default.
11. **A side quest knocks the main quest off the tracker.** Accepting
    a side quest replaces the main objective until it is re-tracked
    in the journal, and once the tracker's count ("0/5") disagreed
    with the journal ("2/4"). *Check:* accept three side quests in a
    row; the main quest's next step stays on the tracker each time,
    and its count matches the journal on every step of the main
    quest.
12. **The balloon basket blocks the merchant.** Walking from the dock
    path at Bartleby snags on the basket, so he can only be reached
    from the side. *Check:* walk straight at him from four directions;
    the talk prompt shows each time with no snag.
13. **The sell list offers quest windglass.** Selling it would undo
    quest progress. *Check:* an item a live quest needs never appears
    in the sell tab.
14. **No clean level 1 to victory run exists, and the bot stalls at
    the Sunken Belfry glide.** The only run to the victory screen
    needed five dev tonic grants and one hand-repaired save, and the
    bot sits about 90 s at the Belfry glide stage. *Check:* after
    items 2 to 9, the bot plays a new game to the victory screen with
    no dev grants and no save edits, the Belfry glide takes under
    20 s, and one run by hand reaches the boss on a fresh save.

**Source** (stripped before the room sees this): items 1 and 14 are
U2 0 and P7 4; 2, 4, 5, 6, 8, 9, 10, 11, 12, 13 and 14 are the merged
review's own fix-first list; 3 is top gap 1 (W1, M7); 7 is top gap 4
(W5, M12, P7); the tracker count in 11 is the U9 note. The loading
screen's shape (staged named bars, rotating tips, a toy) is Cratefall's
U2 8, `showcase-zone-clean-room/docs/media/features/loading.jpg`.

## Five borrows

### 1. A first fifteen minutes that builds to the board

**Lifts:** W1 5 → 7, M6 5 → 7, W9 5 → 6, M12 5 → 6 (with fix-first
items 2 to 4).

**Build.** Pace a fresh save so the zone's promise, flight, is in the
player's hands inside one fifteen-minute session, and the session
ends on it. The opening keeps what works (control at once, Oda and
his marker in the first frame, Kitewick inside five minutes) and adds
a beat every few minutes, to this timeline on the game clock:

- by 0:10, control, with Oda's marker in view;
- by 2:30, the first fight, two Cragrams at most;
- 2:30 to 4:00, the first set piece: the first time the hero steps on
  the long rope bridge to Kitewick, Old Mossback rises out of the
  cloud sea beneath it and sings as he passes, 10 to 15 s, once per
  save;
- by 5:00, Kitewick attuned, the first hand-in at Maren, level 2, and
  the fan's Gust unlocked as its reward, so Oda's talk of shoving foes
  off edges is true and the player has a way to reach flyers;
- 7:00 to 10:00, the second set piece: the Merchant Balloon makes its
  first visit inside this window on every fresh save;
- by 12:00, the windglass gathered and Tam's hoverboard in hand;
- by 15:00, the payoff: the first ride down the Kite Run wind river,
  ending with a quest-complete banner and a clean place to stop.

Fill the walks between with sightings that cost nothing to place: a
kite flock crossing the road, the ferry passing under a bridge, a
pirate scout on a kite far off over the cloud sea, the Storm Crown
showing through a gap in the clouds. Each is a notice, never a toast.

*Check:* three fresh runs, by hand or by the bot at a human pace, log
control by 0:10, the first fight by 2:30, level 2 by 5:00, two set
pieces before 10:00, the board by 12:00 and the first wind-river ride
by 15:00. Notices (a new place, person, sighting or event) land at a
median of 40 s or less with no gap over 90 s outside a fight, and
interactions come at least every 2 minutes.

**Source.** Cratefall (W1 8): control in about 8 s, the giver's "!" in
the first frame, fighting by 2.5 min and level 2 at 3.5 to 4.3 min;
its W9 table puts a set piece at 6:18 and 8:17 and both sessions ended
on a payoff (M6 7). Signal Dunes (M6 7): "the first chapters hand out
a traversal move, a bow and a mount, and a chapter completes with a
banner about every five minutes". Brasscap (W9 6, closest to the
outside bar): two set pieces inside 10 minutes, at 170 s and 557 s.
W9's outside bar is GW2 §4.4 (a notice every 20 to 40 s, an
interaction every 1 to 2 min, a set piece every 5 to 15 min).

### 2. Fair fights: two at a time, warned, and readable

**Lifts:** M7 4 → 6, G6 6 → 7, A3 6 → 7; helps W1 and W5.

**Build.** Every fight in the Reach is lost by misreading a tell,
never because a fourth goat joined or a puff came from behind.

- **Two attackers at most.** One shared budget for melee and ranged:
  at most two enemies wind up or attack the hero at any moment. The
  rest circle, posture or reposition at 8 m or more, and take a turn
  when a slot frees. Zephyrling volleys and gunners count.
- **Every hit has a tell.** A wind-up of at least 0.5 s with a shape
  on the ground or in the air; anything that knocks the hero off an
  edge (a ram, a gust puff, a cannon shot) at least 0.8 s, in its own
  colour, because near an edge it is lethal.
- **Warnings from off screen.** An arrow at the screen edge for any
  enemy winding up outside the view within 25 m, at least 0.5 s
  before the hit, tinted by melee, ranged or knock-off.
- **The target stays visible.** Hit flashes last no more than 80 ms
  and tint the target rather than white it out; dust and puffs never
  cover more than a third of its outline; a boss's body always reads
  through its own effects.
- **Nothing shoots from out of reach.** Every ledge gunner can be
  reached in 10 s on foot or with one gust, or can be knocked off from
  below by the crossbow.

*Check:* the bot logs the number of enemies in wind-up or attack on
every frame across ten fights in each band (road, Underglow, Heights,
the Crown): the maximum is 2. Every wind-up begun off screen shows an
edge arrow first, 100 % of the time. In ten captured hit frames per
band the target's outline is visible in every one.

**Source.** No room does M7 well; the outside bar is GW2's fair fight
(GW2 §7.2, RPG): at most two attackers, every hit telegraphed, an
off-screen warning. Closest is Cratefall (M7 6): "Telegraph rings and
cones, off-screen attacker arrows at the screen edge, a stagger meter
with BROKEN", and its combat media sets the shortest wind-up at 0.5 s
(`showcase-zone-clean-room/docs/media/combat/README.md`, "A telegraph:
red means leave"). Cratefall's own weakness ("three attack slots on
the first gate road") is why the cap here is two.

### 3. Edges that hold, and a fall that costs seconds

**Lifts:** W10 5 → 7, P4 4 → 6 (with fix-first items 6 and 12); helps
W1 and M8.

**Build.** Falling stays the danger, but only where the player chose
the risk. A path beside a drop holds, a waymarked route never snags,
and a fall sends you back near where you were.

- **Rope handrails** on every rope bridge: a waist-high rope on both
  sides that stops a walk off and turns a knock-back into a bump. A
  jump still clears it. Glowing bridges stay board-only.
- **Low lips on fighting ground.** A low stone lip or rope on every
  elite and boss arena rim, with three or four deliberate gaps where
  knock-off attacks are telegraphed; the same on the brinks the first
  three islands' paths run beside and on Kitewick's rim. Wild edges
  elsewhere stay open.
- **Knock-back near an edge.** An ordinary hit pushes the hero no
  more than 3 m; only a telegraphed knock-off attack can carry her
  over an edge.
- **No snags on a waymarked route.** Stalls, baskets, lamp posts,
  signs and rocks along every marked leg get rounded collision; the
  hero and the board slide along them.
- **Short walks back.** A wind shrine or kite perch within 45 s of
  running of every main-quest step, so a fall costs its fee and
  seconds, not minutes. A built way home from the Storm Crown (an
  updraft column down to a shrine, or a ferry stop).
- **Bands rise from the hub.** No enemy pack more than two levels
  above a quest's level stands within 40 m of that quest's marked
  route.

*Check:* the bot walks every marked leg of the first four main quests
and its route to the Crown with zero stalls over 0.3 s. Twenty
knock-backs on each rope bridge cause zero falls. A fall on any main
quest step returns the hero within 45 s of running of it. From the
Crown a player reaches a shrine without a free fall.

**Source.** No room does W10 well; the outside bar (catalogue W10):
*"a railed or blocked lethal edge wherever a path runs beside it, no
snag on a waymarked route, and the level band rising with distance
from the hub"*, after Wind Waker's landmark rule and WC D67, OB13.
Closest is Nalati (clean room, W10 6): roads, a bridge and switchbacks
carry the climbs and the hero never fell through terrain; its own
weakness (wedged on a corral fence and a cart, a bot BLOCKED 900 s at
a cliff foot) is why the snag sweep is here.

### 4. Kitewick lives without you

**Lifts:** M1 4 → 6, A7 4 → 6, U10 4 → 6, M4 6 → 7.

**Build.** Kitewick runs on the ferry's bell: each time the Kitewick
ferry docks (every 6 to 8 minutes) the town moves on to its next
round. The sun never moves, so this bell is the town's clock.

- **Routines for the named folk.** Each of the 16 named NPCs gets two
  or three stations they walk between on the bell: Ilse tests a new
  fan on the rim, then back to her stall; Tam carries a finished
  board to the vent; Corwin meets every ferry at the dock. A quest
  giver with a step waiting stays within 15 m of their post and keeps
  their marker.
- **Townsfolk.** 12 to 20 ambient people who give no quests, each
  with an idle, a walk and one reaction: kite flyers on the rim,
  children chasing a loose kite, a lamplighter, dockhands loading the
  ferry, a fisher lowering a line into the clouds.
- **Reactions.** Townsfolk look up and point when a happening starts
  (the balloon drifts in, Mossback sings), cheer when the hero lands
  in the square off the vent, and shield or scatter if an enemy comes
  into town.
- **Other sky-farers.** 6 to 10 named wanderers on boards, each with
  a level and a title, ride the wind rivers, fight on Goatfell and in
  the Heights, and gather at happenings, at least two at each balloon
  visit and kite raid. They never take the hero's kills or loot.
- **A light chat.** An icon with an unread badge in a corner, never
  lines on the HUD. Open, it shows a Zone tab and a System tab; the
  sky-farers post at most two lines a minute, at least half about
  what just happened (a happening starts, a rare is sighted, "grats"
  on the hero's level). Four to six one-tap replies and emotes, and
  someone answers. The badge clears when the panel opens.

*Check:* stand in Kitewick square for three minutes: at least 8
characters move more than 5 m, and at least 4 named NPCs reach a
second station. At a balloon visit at least 3 townsfolk react and at
least 2 sky-farers arrive within 60 s. Over 15 minutes chat holds 10
to 30 lines, the badge reads 0 after opening, and a quick reply gets
an answer within 10 s.

**Source.** Cratefall (M1 8): *"38 town and outpost NPCs, porters on
routes, named simulated adventurers with levels and titles who fight
beside you and gather at the drop, zone/trade/group chat with LFG,
'ding! grats' on a level"*; its A7 6 and U10 7 (chat as an icon with a
badge, tabs, one-tap replies and emotes). Its weakness (chat at about
seven lines a minute, a badge stuck at "9+") sets the cap of two a
minute here. Media: `showcase-zone-clean-room/docs/media/clips/
town-life.mp4` (9 s, townsfolk on their routes),
`features/zone-chat.jpg`, `features/adventurers.jpg`. A7's outside
bar (WoW or GW2 hub routines) is the same shape.

### 5. A quiet HUD with one of everything

**Lifts:** U3 4 → 6, U11 6 → 7; helps U4 (still unscored) and W5.

**Build.** At rest the screen belongs to the sky. The HUD shows what
changed and fades what didn't, and the middle of the screen is the
game's.

- **At rest, exploring:** the minimap, one tracker of at most two
  lines (the main quest unless the player tracks another), the marks
  count and one menu button beside the map. Health and stamina hide
  three seconds after a fight ends and while full; stamina shows only
  while it is spent.
- **One chip.** A happening's name and timer take over one chip under
  the minimap, never a second card under the tracker. A happening's
  opening line is one toast, not a card in the middle.
- **One toast slot.** One toast at a time, 2.5 s each, the rest
  queued; never a pile. Level, discovery and quest banners sit in a
  band across the top fifth, never in the middle.
- **A clear middle.** Between 30 and 70 % of the width and 22 and
  75 % of the height draw only prompts, damage numbers, the crosshair
  and the waypoint. The talk prompt hides while an enemy is engaged
  within 15 m.
- **Thumb buttons that never move.** On touch each action keeps one
  position in every context (on foot, in a fight, on the board,
  aiming); its icon changes in place rather than a new button
  appearing. At most seven in a fight, one large primary, every other
  at least 44 pt; an empty tonic hides rather than greys.
- **Hints once, in the one slot,** so the player can't miss them.

*Check:* in twenty captured frames (exploring, a fight, the board, a
level-up, a happening starting, a boss), the middle box holds nothing
but the four allowed things; at rest after 5 s of walking at most five
HUD elements show besides the touch controls; no frame ever shows two
toasts; each thumb button sits at the same position, to the pixel,
across the four contexts in portrait and landscape.

**Source.** No room does U3 well (best 5); the outside bar is the
catalogue's U3, from UIP 2026-11-03 and HUDG 2026-11-19: nothing
permanent and busy, one chip under the minimap that an activity takes
over, one toast slot for 2.5 s, HP only in combat, chat an icon with a
badge, right-thumb buttons that never move. The rubric's U3 to U5
anchors give the action budget and the middle box. Closest is
Driftwood (engine, U3 5): *"Exploring shows a minimap, one quest chip
and a coin count; VITALS appears only in combat"*.

## Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; every other criterion keeps its merged score.

| Id  | Now | After | From                                      |
|-----|----:|------:|-------------------------------------------|
| G6  |   6 |     7 | Borrow 2 (readable hits, no whiteouts)    |
| W1  |   5 |     7 | Fix 2-4, borrow 1, borrow 3               |
| W5  |   6 |     7 | Fix 7-9 (beatable Vane, no reset)         |
| W9  |   5 |     6 | Borrow 1 (set pieces, sightings)          |
| W10 |   5 |     7 | Borrow 3, fix 12                          |
| M1  |   4 |     6 | Borrow 4                                  |
| M4  |   6 |     7 | Borrow 4 (chat), fix 11 and 13            |
| M6  |   5 |     7 | Fix 2, borrow 1 (board by 12 min)         |
| M7  |   4 |     6 | Borrow 2, fix 3                           |
| M9  |   5 |     6 | Fix 10 (aim toggle)                       |
| M12 |   5 |     6 | Borrow 1, fix 7                           |
| A3  |   6 |     7 | Borrow 2 (hit flash tints, no whiteout)   |
| A7  |   4 |     6 | Borrow 4 (routines, reactions)            |
| U2  |   0 |     6 | Fix 1                                     |
| U3  |   4 |     6 | Borrow 5                                  |
| U10 |   4 |     6 | Borrow 4 (chat icon and badge), fix 13    |
| U11 |   6 |     7 | Borrow 5, fix 2 (the flyer hint)          |
| P4  |   4 |     6 | Fix 6 and 12, borrow 3                    |
| P5  |   5 |     6 | Fix 5 and 14                              |
| P7  |   4 |     6 | Fix 14 (a clean run, a beatable boss)     |

| Category                       |  Now | After |
|--------------------------------|-----:|------:|
| G Graphics                     |  6.3 |   6.5 |
| W Good zone, content, world    |  6.5 |   7.0 |
| M Good and fun MMO             |  5.5 |  6.25 |
| A Well animated, well detailed |  5.9 |  6.25 |
| U UI and HUD (10 scored)       |  5.5 |   6.6 |
| P Polished, no slop (6 scored) |  5.3 |   6.2 |
| **Overall**                    |  5.8 |  6.5  |

U4 and P6 stay `?` until a real iPhone. No row moves more than two
except U2, which goes from missing to a finished screen.

## Not this round

- M2 5: no con colours and no grey or yellow "!" by level; the
  cheapest next borrow (Mossgate's con-coloured plates and band
  banners).
- M11 4: no world clock; the sun never moves by design, so the return
  borrow is a wind-weather cycle (a gale hour that shifts the wind
  rivers) plus a daily board.
- G4 6 and the rest of M9: the camera sits inside pillars, eaves and
  walls in play; needs a spring arm that pulls in.
- G2 6 and P1 6: block props (the balloon basket, glow-bridge pylons,
  Crown pillars, the box-built crossbow) and plain close house walls.
- G5 6: one warm grade and one rock profile from road to summit; bands
  differ by props more than light or silhouette.
- A1 6: the same outfit from level 1 to 12, and the glaive through the
  hero's head.
- A6 6: every NPC shares one body and face.
- W6 6: no arenas or wave fights beyond bounties and the Kite Raid.
- W8 6: secrets are tallies; no hinted multi-step secret that pays.
- U5 6: no target frame, buffs or party on desktop.
- U6 6: no altitude cue on the minimap; givers are dots, not icons.
- U10, the rest: no "sell all" or "sell junk".
- M5 6: a thin long marks sink (2,152 idle at level 10).
- M10 7: synthesised only, no ambience per island; unheard.
- U4 and P6: touch feel and frame rate on a real iPhone (Goatfell at
  1.9 M triangles and 420 draw calls) wait for Jake's phone.

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "opus",
 "review_sha": "7dfbbcf8ca594e8c840821921ae095557d98b773",
 "fix_first": ["A loading screen", "Windglass step finishes",
               "A safe opening to Kitewick",
               "Old Butterhorn off the level 2 route",
               "Mossback save loads on solid ground",
               "Storm Crown floor seam",
               "Vane beatable, a fall keeps the fight",
               "No happening during a boss",
               "Free Zephra shown as required",
               "Desktop right-click aim toggles",
               "Main quest stays on the tracker",
               "Balloon basket clear of Bartleby",
               "Quest items off the sell list",
               "A clean level 1 to victory run"],
 "borrows": [{"title": "A first fifteen minutes that builds to the board",
              "criteria": ["W1", "M6", "W9", "M12"],
              "source": "Cratefall, Signal Dunes, Brasscap"},
             {"title": "Fair fights: two at a time, warned, and readable",
              "criteria": ["M7", "G6", "A3"],
              "source": "outside (GW2 fair fight); closest Cratefall"},
             {"title": "Edges that hold, and a fall that costs seconds",
              "criteria": ["W10", "P4"],
              "source": "outside (W10 bar); closest Nalati (clean room)"},
             {"title": "Kitewick lives without you",
              "criteria": ["M1", "A7", "U10", "M4"],
              "source": "Cratefall"},
             {"title": "A quiet HUD with one of everything",
              "criteria": ["U3", "U11"],
              "source": "outside (UIP, HUDG); closest Driftwood (engine)"}],
 "projected": {"G": 6.5, "W": 7.0, "M": 6.25, "A": 6.25, "U": 6.6,
               "P": 6.2}}
```
