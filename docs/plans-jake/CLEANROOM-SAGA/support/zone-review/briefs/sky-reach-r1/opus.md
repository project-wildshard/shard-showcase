# Round-1 brief: Sky Reach (opus draft)

> Written by: Claude (Opus 5.5, brief writer, author tag `opus`)

- **Room:** Sky Reach, slug `sky-reach`,
  `~/projects/game-demos/sky-reach-clean-room`
- **Review SHA:** `7dfbbcf8ca594e8c840821921ae095557d98b773` (merged
  review `ZR/cleanroom-sky-reach/REVIEW.md`). The room's `main` is now
  `d50f8a3`; everything since the review SHA is media re-shoots, the
  media kit and the round-1 docs, so the review still describes the
  game.
- **Round:** R1, a redo against the catalogue rebuilt today (ZR14) from
  each zone's newest review (Cratefall R3, Brasscap R2).
- **Scores:** overall **5.84**. G 6.3, W 6.5, M 5.5, A 5.9, U 5.5
  (1 `?`), P 5.3 (1 `?`).
- **Weakest categories:** all six are under 7. In order: P 5.3, M 5.5,
  U 5.5, A 5.9, G 6.3, W 6.5. The lowest rows: U2 0; M1, M7, M11, A7,
  U3, U10, P4 at 4; W1, W9, W10, M2, M6, M9, M12, P5 at 5.
- **Author:** opus
- **Date:** 2026-12-03

## 1. Fix first

Everything below is broken or missing today and comes before any new
work. Each says what is wrong, where a player meets it, and the check
that shows it is fixed.

1. **There is no loading screen.** Opening the game shows a flat peach
   fill, with no picture, progress or words, until the title appears.
   Build one worth looking at: a painted view of the Reach at golden
   hour (islands over the cloud sea, Kitewick's roofs) that drifts
   slowly; the zone's name; a progress bar in named stages in the
   world's own words (for example "Raising the islands", "Waking
   Kitewick", "Loosing the wind"); a line of lore or a practical tip
   that changes every 5 s; and one small toy to play while it loads,
   such as keeping a paper kite up in the gusts with taps. *Check:* on
   a throttled slow-phone load the painted frame shows within 1 s of
   opening the page, the flat fill never shows for more than 0.5 s,
   the stages visibly advance, at least three tips or lore lines show,
   and the toy answers a tap.
2. **The "gather windglass" step stalls the main quest.** Right after
   the first hand-in at Maren's, a new hero must collect windglass from
   flyers she can barely reach with the fan, and drops often fall into
   the void. Two fresh runs stood at 2 of 5 after fifteen minutes; it
   also gates the hoverboard. Make it finishable by a melee-only
   level-2 hero: the flyers for this step come within a fan's reach or
   can be brought down by a move she already has; windglass that drops
   over a void drifts to the nearest ground or to her; every flyer
   killed for the step pays a piece, or the drop rate rises after each
   miss; the first time a flyer is out of reach, one line tells her how
   to hit it; and the marker sends her to the nearest flyers, not back
   across the map. *Check:* from a fresh save at the step, a
   melee-only bot following the marker finishes it in 4 minutes or
   less in 5 of 5 runs, and so does a hand run.
3. **A save made on Old Mossback loads the hero under the world.**
   Loading a save taken at the shrine on his back drops her below the
   islands into a dive and charges a fall fee. *Check:* save on
   Mossback's back, then reload at five different points of his path;
   every time she stands on his back (or at the nearest still shrine),
   no dive starts and her marks are unchanged.
4. **A floor seam on the Storm Crown stops the walk to the
   Windheart.** On the final isle a flat-looking floor stops a straight
   walk, legs still cycling, until she jumps. *Check:* a bot walking
   straight lines across the Crown floor on a 2 m grid, both ways,
   never stops for more than 0.2 s without a wall in front of it.
5. **Happenings fire during the final boss and cover the screen.**
   "Mossback Sings" started mid-fight and put its card in the middle of
   the frame. *Check:* force every happening's start while any boss bar
   is up or inside a dungeon; none starts until the fight ends.
6. **An elite stands on the level-2 route.** Old Butterhorn (an
   elite, level 4) waits at the Goatfell vent landing on the main
   quest's path and kills a level-2 hero who follows the marker. Move
   him off the route, at least 40 m from the marked line and out of
   sight of the landing, where a player chooses to meet him. *Check:*
   a level-2 bot following the marker from the vent landing to the
   next step is never attacked by him.
7. **The final fight resets on a fall and its first phase is a wall.**
   Captain Vane Harrow had 9,066 of 9,438 health left after a full
   first exchange, and falling off the unrailed Crown resets the whole
   fight. Tune phase one to end in about 90 s for a level-12 hero who
   hits steadily, and make a fall return her to the arena within 10 s
   with the boss's health and phase kept. *Check:* a level-12 bot with
   shop gear breaks phase one in 2 minutes or less; after a forced fall
   she is back in the arena within 10 s and the boss bar has not
   refilled.
8. **"Free Zephra" says optional but blocks the boss.** The step to
   shoot the three chain-locks is tagged optional, yet Vane stays out
   of reach until it is done. *Check:* when Vane withdraws, the tracker
   shows the chain-locks as the required next step with a route line,
   and the journal agrees.
9. **Desktop right-click aim is a hold.** Releasing the button drops
   out of first-person aim. Right-click aim on desktop is a toggle: one
   click enters first person, the next click leaves. *Check:* with a
   ranged weapon drawn, click and release; the view stays first person
   until the second click.
10. **A side quest knocks the main quest out of the tracker.** Taking
    a side quest in Kitewick replaces the main step until it is
    re-tracked in the journal. *Check:* take Ora's quest; the main step
    still shows in the tracker, with the side quest under it.
11. **The balloon basket blocks Bartleby.** The merchant can be reached
    only from the side; the hero snags on the basket. *Check:* walking
    straight at him from the dock path, the talk prompt shows at 2 m or
    more and nothing stops her.
12. **The sell list offers quest windglass.** Selling it would undo
    quest progress. *Check:* holding windglass, the shop's Sell tab
    lists none.
13. **No clean run from level 1 to victory exists.** The only run was
    a bot that died about ten times, was handed tonics five times and
    needed a hand-repaired save, and the bot stalls about 90 s at the
    Sunken Belfry glide. After fixes 2 to 8, *check:* a fresh save
    played to the victory card with no handed items, no save edits and
    no debug moves, its deaths and time logged; death and restart work
    on the way.

## 2. Five borrows, ranked

### 1. A first fifteen minutes that climbs to the board

Lifts **W1 5 → 7, W9 5 → 6, M6 5 → 6, M12 5 → 6** (with fix-first 2
and 6).

**Build.** The first fifteen minutes should rise from a calm start to
the first ride on the board, with something new every half minute, a
set piece every few minutes and a payoff at the end. Today the opening
is hostile at once and ends on a grind short of the board.

- *A calm start.* No hostile within 40 m of where a new hero stands.
  Oda's Cragrams come one or two at a time, never four at once, and
  the first bridge has no flyers on it: Zephyrlings first appear over
  an island with ground under them.
- *A set piece every three to six minutes,* each one a moment the
  player sees, not a menu: the title crane into Westgate (as now);
  around minute 2 or 3, Old Mossback passing close under the first
  rope bridge, with the camera easing round to him for two seconds;
  around minute 5, the first hand-in at Maren's with the merchant
  balloon drifting in over the dock at the same time, so a new player
  meets a timed happening before minute 6; around minute 8 to 10,
  Tam handing over the board and the first launch down the Kite Run
  wind river, the camera pulling wide; around minute 12 to 15, the
  first glow-bridge crossing or the first deliberate dive and catch.
- *The board in hand by minute 10* for a player who follows the
  marker. With the gather step fixed, it is short: three pieces, about
  three minutes.
- *A notice every 20 to 40 s* on the marked route: a place banner, a
  vista, a villager calling out a sighting ("Mossback's turning toward
  the dock!"), a kite or the ferry crossing close. Loot lines, chat and
  repeated toasts don't count.
- *A payoff and a clean stop at fifteen minutes:* level 3 or 4, the
  board under her feet, a shrine attuned at the end of the first wind
  river.

*Check:* time two fresh-save runs by the game clock, one by hand and
one by a bot that only follows the marker and attacks: no deaths before
Kitewick for the attack-only bot, lowest health above 60 %; board in
hand by 10:00; at least three set pieces by 15:00, none more than six
minutes apart; at least 22 notices in 15 minutes (median gap 40 s or
less); the run ends at level 3 or more, on the board.

**Source.** Cratefall R3 (W1 7, W9 7) and Brasscap R2 (W1 7, W9 7).
Cratefall: "a short freighter flyover, the hero on the street, Odell
ten metres off with a yellow '!' ... First Day is clear and pays at
once", and an attack-only level-1 bot went through the first camps
with its lowest HP at 93 %; its two timed runs had two and five set
pieces in 15 minutes (the drop at 407 s, the Gate Open cut at 672 s).
Brasscap: a timed happening at 156 s (Stranded Stage), 29 notices at
31 s each, and the session ending at level 4 on a hand-in. Media:
`showcase-zone-clean-room/docs/media/features/README.md`, "The first
frame after Start" (a live happening timer in the tracker in the first
minute).

### 2. Fights you can read and survive

Lifts **M7 4 → 6, M2 5 → 7, G6 6 → 7, A3 6 → 7**.

**Build.** Keep fights tense, but fair and readable, and let a player
judge a foe before she starts.

- *At most two attackers at once,* melee and ranged counted together;
  on the road isles (levels 1 to 3), at most one. The rest circle,
  posture, hop or shout, visibly waiting their turn. A boss's own adds
  are the only exception.
- *Every attack drawn first:* a ground ring, line or cone at least
  0.5 s before the hit, and a visible trail for every shot or gust.
- *An off-screen warning:* a coloured arc at the edge of the screen,
  on the attacker's side, whenever something out of view winds up.
- *A hit you can see through:* replace the white bloom with a short
  tint (0.1 s or less) that keeps the foe's outline, and cap dust and
  puffs so the target stays visible through a combo.
- *Reach for every shooter:* every ranged foe stands where the hero
  can reach it, or hit back, within about 10 s.
- *Level colours:* every nameplate's level is coloured against the
  hero's (grey far below, green below, yellow even, orange above, red
  far above), and quest givers' "!" is yellow at her level and grey
  when far below it, on the world, the minimap and the map.

*Check:* a bot logs the number of foes in an attack each frame through
the first 15 minutes and one fight in each band: never more than two
(one on the road isles); every enemy attack in the log has a drawn
shape at least 0.5 s before contact; in a frame-by-frame capture of a
three-hit combo the target's outline is visible in every frame; one
capture shows all five plate colours, and one shows a grey "!".

**Source.** Cratefall R3, M7 7: "the game lets one band-1 camp robot
and at most two outdoor robots attack at once (bosses aside), and this
merge measured never more than one attacker at level 1. Orange and red
ground rings telegraph attacks, a red edge arc warns of off-screen
hits". Media: `showcase-zone-clean-room/docs/media/combat/README.md`,
"A telegraph: red means leave" (each attack its own wind-up; the
shortest 0.5 s). Brasscap R2, M2 7: "plates show each foe's level with
con colours, the minimap and map show yellow '!' givers", and its
attack-slot trace logged at most two active slots with 12 foes roused.

### 3. Kitewick comes alive

Lifts **M1 4 → 6, A7 4 → 6, U10 4 → 6, M4 6 → 7**.

**Build.** Kitewick is a fine hub that stands still. Make it a village
that goes about its day, and fill the sky roads with other
Reachwardens.

- *Routines without a clock:* the sun never moves, so the village
  keeps time by the ferry and a village bell, on a loop of six to ten
  minutes. At least six named villagers have two or three places each
  and walk between them: Tam carries a board out to test it at the
  Kite Run edge, Ilse sets fans out on her counter and sweeps, Corwin
  walks the dock to meet the ferry, Maren crosses the square, Wick
  pins a fresh card when bounties refresh. Each has an idle, a talk
  and at least one work loop (hammering, sweeping, writing).
- *Villagers:* 8 to 12 unnamed folk (kite-flyers, children chasing a
  kite, a baker, fishers on the dock) who walk set paths, sit on
  benches, and look up and point when Mossback passes or a happening
  starts; during a kite raid they run indoors.
- *Other Reachwardens:* 4 to 6 named adventurers, each with a level
  and a title, who ride boards along the wind rivers, fight Cragrams
  on Goatfell, turn up at happenings by name, and never touch the
  hero's fights or loot.
- *Chat:* an icon with an unread badge, never an open panel. It opens
  to tabs (zone, trade, system) with lines from those adventurers and
  villagers about what is happening: a happening starting, a rare
  sighted, the hero's level-up. She answers with four to six quick
  replies and a few emotes, and someone nearby answers back.

*Check:* stand in Kitewick square for 3 minutes: at least six named
villagers change place and at least eight villagers move; when a
happening starts, at least three turn toward it and one calls it out.
In a 15-minute run, the badge lights at least five times with lines
about things on screen, a quick reply is answered within 10 s, and at
least two named adventurers are seen on the road isles.

**Source.** Cratefall R3, M1 7: "Simulated adventurers chat about what
is happening, turn up at the supply drop by name ... and answer quick
replies; Kestrel reacted to a level-up; residents and adventurers pass
through the square". Media:
`showcase-zone-clean-room/docs/media/features/README.md`, "Simulated
adventurers" (named, titled, never touching the player's fights or
loot) and "Zone chat" (tabs, quick replies and emotes, no typing).
Brasscap R2, A7 6 and U10 7: townsfolk "move about town on routines",
chat "an icon with a '1 for you' badge" and quick replies. Outside bar
for A7 (no zone reaches 7): a WoW or GW2 hub, NPCs on routines with an
idle and a talk loop each, and ambient townsfolk who aren't givers.

### 4. Edges that hold, and a camera that stays out of the rock

Lifts **W10 5 → 6, P4 4 → 6, G4 6 → 7**.

**Build.** Falling is the danger, but it should be a danger the player
chooses, not one a goat or a wisp chooses for her, and the camera
should never sit inside the scenery.

- *Rails where the road runs:* every rope bridge and plank walk on a
  marked route gets side ropes or nets at hip height that stop a
  walking or knocked hero (the board still flies over them); arena
  rims get a low wall or a wind-wall that pushes her back in; any edge
  within 2 m of a marked path gets a lip, a fence or a hedge. Off the
  road the sky stays open.
- *Knock-offs by choice:* enemies can knock her off an open edge, never
  off a marked bridge or an arena.
- *A short way back:* after a fall that isn't caught, she is back on
  the route within 10 s and within about 60 m of where she fell (a
  shrine or a catch-post at each bridge end); the fee stays.
- *No snags on the road:* no stall, basket, fence or prop corner stops
  her on a marked route, on foot or on the board.
- *A camera with a spring arm:* it pulls in rather than sitting inside
  or behind rock, walls, eaves, masts and pillars; thin things between
  the camera and the hero fade; in a fight it keeps the hero and her
  target both in frame; first-person aim never opens facing a wall.

*Check:* a bot walks every marked route leg from a new game to the
Crown and never stops for more than 1 s; in a hand run of the first 15
minutes, no fall from a bridge; after a forced fall she is back on the
route within 10 s; of 100 play frames taken at random in Kitewick, on
Goatfell and on the Cinder Gull's decks, none has near geometry over
more than a quarter of the screen.

**Source.** Outside bars; no zone reaches 7 on W10, G4 or P4. W10:
"a railed or blocked lethal edge wherever a path runs beside it, no
snag on a waymarked route". G4: "the play camera never sits inside a
wall, porch or tent; a fight keeps the foe and the hero in frame". P4:
"a camera spring arm that never ends up inside rock ... the camera
pulls in rather than clipping through" (Breath of the Wild). Closest:
Brasscap R2, W10 6 (the Longrope deck crossed end to end without a
fall); Cratefall R3's
`showcase-zone-clean-room/docs/media/alignment/camera-framing-before.jpg`
and `camera-framing-after.jpg` (seven framing cases in portrait,
before and after the fix).

### 5. A quiet HUD

Lifts **U3 4 → 6, U11 6 → 7** (U4 stays `?` until a real phone).

**Build.** Show what changes, when it changes, and keep the middle for
the sky.

- *Health only in a fight:* health and stamina hide after 5 s with no
  foe and no damage, and come back the moment either returns or
  stamina is spent.
- *One toast slot:* one line at a time, 2.5 s each, queued, off the
  middle; never a pile.
- *One chip under the minimap* that a live activity takes over: a
  happening's timer and tier, a gather count, a race clock. A
  happening announces itself with a 2 s line at the top, never a card
  in the middle.
- *Banners at the top, never in a fight:* level-up, discovery and
  quest-complete banners run 2.5 s or less at the top and wait until a
  fight ends.
- *A clear middle:* between 30 and 70 % of the width and 22 and 75 %
  of the height, only prompts, combat numbers, the crosshair and the
  waypoint; "Talk" prompts hide in a fight.
- *Buttons that never move:* the thumb cluster has fixed slots whose
  icons change with context (board, aim, swap) but whose places don't;
  at most seven in a fight; an empty tonic leaves the cluster.
- *Hints in their own line,* once each, the first time they matter.

*Check:* a capture at rest in Kitewick shows no health bar; a frame
census over a 15-minute run never finds two toasts at once or anything
but prompts, numbers, crosshair and waypoint inside the middle box; an
overlay of button positions across exploring, fighting, aiming and
riding shows every button in one of at most seven fixed places.

**Source.** Outside bar for U3 (no zone reaches 7): Jake's HUD rulings
(UIP 2026-11-03, HUDG 2026-11-19), "nothing permanent and busy, one
chip under the minimap that an activity takes over, one toast slot for
2.5 s, HP only in combat". Closest: Cratefall R3, U3 6: "HP is hidden
until a fight brings the target ... chat collapses to a badge"; media
`showcase-zone-clean-room/docs/media/alignment/hud-budget-portrait.jpg`
and `hud-budget-landscape.jpg` ("the thumb-button count in each touch
context, never over seven"). Brasscap R2, U3 5: "HP shows only in
combat".

## 3. Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; every other row keeps its merged score.

| Row  | Now | After | Why                                          |
|------|----:|------:|----------------------------------------------|
| G4   |   6 |     7 | Borrow 4: camera out of the scenery          |
| G6   |   6 |     7 | Borrow 2: readable hits, capped puffs        |
| W1   |   5 |     7 | Fixes 2, 6; borrow 1                         |
| W5   |   6 |     7 | Fixes 5, 7, 8: a fair, beatable finale       |
| W9   |   5 |     6 | Borrow 1: set pieces and notices on a clock  |
| W10  |   5 |     6 | Borrow 4: rails, no snags, short way back    |
| M1   |   4 |     6 | Borrow 3: routines, adventurers, chat        |
| M2   |   5 |     7 | Borrow 2: level colours, grey and yellow "!" |
| M4   |   6 |     7 | Borrow 3 chat; fixes 10, 12                  |
| M6   |   5 |     6 | Borrow 1: the session ends on the board      |
| M7   |   4 |     6 | Borrow 2: two attackers, tells, edge arcs    |
| M9   |   5 |     7 | Fix 9: right-click toggle; D35 already holds |
| M12  |   5 |     6 | Borrow 1 and fix 7                           |
| A3   |   6 |     7 | Borrow 2: hit flash keeps the outline        |
| A7   |   4 |     6 | Borrow 3: routines, work loops, reactions    |
| U2   |   0 |     6 | Fix 1: a detailed loading screen             |
| U3   |   4 |     6 | Borrow 5                                     |
| U10  |   4 |     6 | Borrow 3: chat icon and badge; shop as now   |
| U11  |   6 |     7 | Borrow 5 hint line; fix 2's flyer lesson     |
| P4   |   4 |     6 | Borrow 4 and fix 4                           |
| P5   |   5 |     7 | Fix 3: no fall through the world             |
| P7   |   4 |     7 | Fix 13: a clean level 1 to victory run       |

| Category | Now  | After | Sum         |
|----------|-----:|------:|-------------|
| G        | 6.3  | 6.7   | 40 / 6      |
| W        | 6.5  | 6.9   | 83 / 12     |
| M        | 5.5  | 6.4   | 77 / 12     |
| A        | 5.9  | 6.3   | 50 / 8      |
| U        | 5.5  | 6.6   | 66 / 10     |
| P        | 5.3  | 6.5   | 39 / 6      |
| Overall  | 5.84 | 6.56  | mean of six |

U4 and P6 stay `?` until a real iPhone. M11 stays at 4: nothing here
gives the world a rhythm of its own. P7 at 7 assumes fix 13's clean
run exists; if it still needs any help, P7 is 5 and P 6.2.

## 4. Not this round

- M11 4: weather that keeps the fixed sun (passing squalls, a wind
  shift that reroutes the rivers) and a longer return clock.
- G2 and P1 6: plain block props (balloon basket, glow-bridge pylons,
  Crown pillars, the box crossbow) and bare house walls up close.
- G5 6: altitude bands told apart by light and palette, not props.
- A1 6: gear that shows on the outfit; the glaive through her head.
- A6 6: one shared NPC body and face; trades read from signs.
- W6 6: no arena or multi-wave fight.
- W8 6: secrets found by chance, caches that pay more than materials.
- M5 6: a long sink for marks (2,152 idle at level 10).
- U10's shop half: sell-all-loot, stats on the first tap.
- U6 6: altitude cues and giver icons on the minimap.
- U8: a paper-doll view of the hero.
- P6 `?`: 1.9 M triangles and 420 draw calls at Goatfell need a phone.
- The room's own list: no way home from the Crown, the Gale Road
  through an island, the kite raid not holding its ground, slopes at
  half speed, the landscape tracker wrap.

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "opus",
 "review_sha": "7dfbbcf8ca594e8c840821921ae095557d98b773",
 "fix_first": ["Detailed loading screen", "Windglass step finishable",
  "Mossback save loads under the world", "Storm Crown floor seam",
  "No happenings during a boss", "Elite off the level-2 route",
  "Final fight: fall keeps progress, phase one tuned",
  "Free Zephra marked required", "Desktop right-click aim toggle",
  "Side quest keeps main quest tracked", "Balloon basket blocks Bartleby",
  "Quest windglass not sellable", "Clean level 1 to victory run"],
 "borrows": [
  {"title": "A first fifteen minutes that climbs to the board",
   "criteria": ["W1", "W9", "M6", "M12"],
   "source": "Cratefall R3, Brasscap R2"},
  {"title": "Fights you can read and survive",
   "criteria": ["M7", "M2", "G6", "A3"],
   "source": "Cratefall R3, Brasscap R2"},
  {"title": "Kitewick comes alive",
   "criteria": ["M1", "A7", "U10", "M4"],
   "source": "Cratefall R3, Brasscap R2, outside (A7)"},
  {"title": "Edges that hold, and a camera that stays out of the rock",
   "criteria": ["W10", "P4", "G4"],
   "source": "outside (W10, G4, P4)"},
  {"title": "A quiet HUD",
   "criteria": ["U3", "U11"],
   "source": "outside (U3), Cratefall R3"}],
 "projected": {"G": 6.7, "W": 6.9, "M": 6.4, "A": 6.3, "U": 6.6,
               "P": 6.5}}
```
