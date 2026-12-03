# Round-1 brief: Sky Reach

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Sky Reach, slug `sky-reach`,
  `~/projects/game-demos/sky-reach-clean-room`
- **Review SHA:** `7dfbbcf8ca594e8c840821921ae095557d98b773` (merged
  review `ZR/cleanroom-sky-reach/REVIEW.md`). The room has not changed
  in play since; this is a redo of round 1 against the catalogue
  rebuilt today from each zone's newest review (Cratefall R3,
  Brasscap R2).
- **Scores:** overall **5.84**. G 6.3, W 6.5, M 5.5, A 5.9, U 5.5
  (1 `?`), P 5.3 (1 `?`).
- **Weakest categories:** all six are under 7. In order: P 5.3, M 5.5,
  U 5.5, A 5.9, G 6.3, W 6.5. Lowest rows: U2 0; M1, M7, M11, A7, U3,
  U10, P4, P7 at 4; W1, W9, W10, M2, M6, M9, M12, P5 at 5.
- **Best, to keep:** traversal (board, wind rivers, vents, the dive
  and catch, riding Old Mossback); the golden-hour sky look; Kitewick
  as a hub, with menus near shipping quality.
- **Author:** merged
- **Date:** 2026-12-03

## 1. Fix first

Everything below is broken or missing today and comes before any new
work. Each says what is wrong, where a player meets it, and the check
that shows it is fixed. Confirm each is still broken before fixing.

1. **There is no loading screen.** Opening the game shows a flat
   peach fill, with no picture, progress or words, until the title.
   Build one worth watching: a painted view of the Reach at golden
   hour (islands over the cloud sea, Kitewick's roofs, a wind ribbon)
   that drifts slowly; the zone's name; progress in named stages in
   the world's own words ("Raising the islands", "Waking Kitewick",
   "Loosing the wind") that track the real work; a lore line or
   practical tip that changes every 5 s; and one small toy, such as
   keeping a paper kite up in the gusts with taps. The title takes
   over as soon as it is ready. *Check:* on a throttled cold load in
   portrait and desktop, the painted frame shows within 1 s, the flat
   fill never shows for more than 0.5 s, the stages visibly advance,
   at least three tips or lore lines show, and the toy answers a tap.
2. **The starter road kills a new hero.** Four Cragrams pile onto a
   level-1 hero at Westgate, and Zephyrlings blow her off the Orchard
   Steps rope bridges. No hostile within 40 m of where a new hero
   stands; stage the first pulls one or two at a time; keep flyers and
   their knock-back off the two mandatory crossings at levels 1 and 2
   (Zephyrlings first appear over an island with ground under them);
   and put every ledge gunner within a line of fire the hero can reach
   from cover, with a visible way up. *Check:* a level-1 bot that only
   follows the marker and attacks reaches Kitewick with no death and
   its lowest health above 60 %, and crosses both bridges both ways
   without being knocked off.
3. **The "gather windglass" step stalls the main quest.** Right after
   the first hand-in at Maren's, a new hero must collect windglass from
   flyers she can barely reach with the fan, and drops fall into the
   void. Both review runs stood at 2 of 5 after fifteen minutes; it
   gates the board. Point the marker at the nearest reachable flyers
   (Orchard Steps, not back to Goatfell); credit a piece for each of
   the first five eligible kills even when the flyer dies over the
   void (or let the piece drift to the nearest ground or to her);
   teach the jump strike on level ground the first time a flyer is out
   of reach, in one line; and make the tracker and the journal count
   the same five. *Check:* from a fresh save at the step, a melee-only
   bot following the marker finishes it in 4 minutes or less in 5 of
   5 runs, and so does a hand run; the tracker and the journal agree
   at every count.
4. **The sell list offers quest windglass.** Selling it would undo
   quest progress. *Check:* holding partly gathered windglass, the
   shop's Sell tab lists none; sell a horn, and the windglass count in
   the bag and the journal is unchanged while the horn pays out.
5. **The tracker loses the main quest and keeps stale prompts.**
   Taking a side quest replaces the main step until it is re-tracked;
   the tracker's count once disagreed with the journal; the "Talk"
   prompt stayed mid-screen in a fight; long tracker lines thin out
   over bright sky. *Check:* take Ora's quest and the main step still
   shows, with the side quest under it; walk from a talk prompt into a
   fight and the prompt clears; a long objective with its count reads
   whole against bright sky in landscape.
6. **An elite stands on the level-2 route.** Old Butterhorn (elite,
   level 4) waits at the Goatfell vent landing on the main quest's path
   and kills a level-2 hero who follows the marker. Move him at least
   40 m from the marked line and out of sight of the landing, where a
   player chooses to meet him. *Check:* land twice and walk to the
   next marker at level 2 without pulling him; approach him
   deliberately from the meadow and he is there.
7. **Snags and broken legs on the route.** The balloon basket blocks
   Bartleby, so he can be reached only from the side; the hero snags on
   stalls, clips into villagers and overlaps foes on knock-back; slopes
   drop her to half speed; the Gale Road passes through an island along
   its flight line; and there is no way home from the Storm Crown but
   an improvised glide. Clear every prop from the approach to its
   prompt, keep bodies and held gear apart, bend the wind lane clear of
   the rock, and mark a safe descent from the Crown to a shrine.
   *Check:* walking straight at Bartleby from the dock path, the talk
   prompt shows at 2 m or more and nothing stops her; ride the whole
   Gale Road twice without touching rock; follow the marked descent
   from the Crown to a shrine; an ordinary uphill road keeps at least
   80 % of flat speed; run the Cinder Gull's decks and rigging and back
   with no snag over 1 s.
8. **A save made on Old Mossback loads the hero under the world.**
   Loading a save taken at the shrine on his back drops her below the
   islands into a dive and charges a fall fee. *Check:* save on
   Mossback's back, then Continue at five different points of his
   path, from two save spots; every time she stands on his back or at
   the nearest still shrine, no dive starts, and her marks, bag and
   quests are unchanged.
9. **A floor seam on the Storm Crown stops the walk to the
   Windheart.** A flat-looking floor stops a straight walk, legs still
   cycling, until she jumps. *Check:* a bot walking straight lines
   across the Crown floor on a 2 m grid, both ways, never stops for
   more than 0.2 s without a wall in front of it.
10. **Happenings fire during the final boss and cover the screen.**
    "Mossback Sings" started mid-fight and put its card in the middle
    of the frame. *Check:* force every happening's start while any
    boss bar is up or inside a dungeon; none starts until the fight
    ends.
11. **"Free Zephra" says optional but blocks the boss.** The step to
    shoot the three chain-locks is tagged optional, yet Vane stays out
    of reach until it is done. *Check:* when Vane withdraws, the
    tracker shows the chain-locks as the required next step with a
    route line, each lock counts once, the journal agrees, and the
    third hit restores targeting on him.
12. **The final fight resets on a fall and its first phase is a
    wall.** Captain Vane Harrow had 9,066 of 9,438 health left after a
    full first exchange, and a fall off the unrailed Crown resets the
    whole fight. Tune phase one to end in 60 to 90 s for a level-12
    hero with gear earned on the main route who dodges and counters;
    put a recovery perch or shrine on the arena approach; a fall keeps
    the boss's health and phase. *Check:* a level-12 bot with shop gear
    breaks phase one in 2 minutes or less; after a forced fall in the
    chain-lock phase she is back in the arena within 10 s, pays the
    normal fee, and the boss bar has not refilled.
13. **Desktop right-click aim is a hold.** Releasing the button drops
    out of first-person aim. *Check:* with the crossbow drawn, click
    and release; the view stays first person until the second click,
    then holstering eases back to third person. Repeat beside a
    pillar.
14. **No clean run from level 1 to victory exists.** The only run was
    a bot that died about ten times, took five granted tonics and a
    hand-repaired save, and it stalls about 90 s at the Sunken Belfry
    glide. Make the glide's take-off cue, landing and retry clear
    enough for normal inputs. After fixes 2 to 13, *check:* a fresh
    save played to the "The winds return" card with no granted items,
    no save edits and no debug moves, including a death or fall, a
    save and Continue, the Belfry glide and the Crown arrival, its
    deaths and time logged.

## 2. Five borrows, ranked

### 1. A first fifteen minutes that climbs to the board

Lifts **W1 5 → 7, W9 5 → 7, M6 5 → 7, M12 5 → 6** (with fixes
2, 3 and 6).

**Build.** The first fifteen minutes rise from a calm start to the
first ride on the board, with something new every half minute, a set
piece every few minutes and a payoff at the end. Today the opening is
hostile at once and ends on a grind short of the board.

- *A first job and a first payoff inside five minutes:* meet Oda, win
  the fan fight, cross to Kitewick, hand in at Maren's and reach
  level 2.
- *A ranged lesson at that hand-in:* Tam lends the bellows crossbow,
  and a scrap of loose sailcloth in front of a backstop at the dock
  teaches pump, aim and fire in one practice shot before she meets
  another flyer.
- *A set piece every three to six minutes,* each a moment the player
  sees, not a menu: the title crane into Westgate (as now); around
  minute 2 or 3, Old Mossback passing close under the first rope
  bridge, the camera easing round to him for two seconds; around
  minute 5, the merchant balloon drifting in over the dock as she hands
  in, so she meets a timed happening before minute 6; around minute 8
  to 10, a short board trial over a cyan bridge reached through a gust
  vent, with a wide landing and Kitewick's roofs in view; by minute
  12 to 15, the permanent board from Tam and the first launch down the
  Kite Run wind river, the camera pulling wide.
- *The board in hand by minute 12* for a player who follows the
  marker; with the gather step fixed it is three to five pieces and
  about three minutes.
- *A notice every 20 to 40 s* on the marked route: a place banner, a
  vista, a villager calling a sighting ("Mossback's turning toward the
  dock!"), a kite or the ferry crossing close. Loot lines, chat and
  repeated toasts don't count.
- *A clean stop at fifteen minutes:* level 3 or 4, the board under her
  feet, a marked glide back to Kitewick and a hand-in with Tam.

*Check:* time two fresh-save portrait runs by the game clock, one by
hand and one by a bot that only follows the marker and attacks:
first hand-in and level 2 by 5:00; board in hand by 12:00; at least
three set pieces by 15:00, none more than six minutes apart; at least
22 notices in 15 minutes (median gap 40 s or less); an interaction
every 1 to 2 minutes; the run ends at level 3 or more, on the board,
after a hand-in.

**Source.** Brasscap R2 (W1 7, W9 7, M6 7) and Cratefall R3 (W1 7,
W9 7, M6 7). Brasscap pairs an early job and level-up with a borrowed
gun and a safe practice target ("a knife hunt to a payout and a
borrowed gun, the gun on a fence before facing shooters"), met a timed
happening by 2:40, logged 29 notices at 31 s each and three to four
set pieces, and ended the session at level 4 on a hand-in
(`ZR/cleanroom-brasscap-r2/REVIEW.md`, W1, W9, M6). Cratefall: "Odell
ten metres off with a yellow '!' ... First Day is clear and pays at
once", an attack-only level-1 bot with lowest HP 93 %, two to five
set pieces in 15 minutes (`ZR/CATALOGUE.md`, W1 and W9).

### 2. Fights you can read and survive

Lifts **M7 4 → 6, M2 5 → 7, G6 6 → 7, A3 6 → 7, A5 6 → 7**.

**Build.** Keep fights tense but fair and readable, and let a player
judge a foe before she starts.

- *At most two attackers at once,* ground and air counted together; on
  the road isles (levels 1 to 3), at most one. The rest circle, hop,
  posture or hold, visibly waiting their turn. A boss's own adds are
  the only exception.
- *Each foe its own tell,* drawn at least 0.5 s before contact (0.7 s
  for the starter foes): a Cragram lowers its horns over a marked
  charge lane; a Zephyrling draws in air above a marked gust footprint
  and drops briefly into reach after firing; a Gull Gunner shoulders
  its weapon along a visible line before it reloads. Every shot or
  gust leaves a visible trail.
- *An off-screen warning:* a coloured arc at the screen edge, on the
  attacker's side, whenever something out of view winds up, in third
  person and in first-person aim.
- *A hit you can see through:* replace the white bloom with a short
  tint (0.1 s or less) that keeps the foe's outline and head readable;
  keep sparks close to the point of contact; cap dust and puffs so the
  target stays visible through a combo, Grask and Zephra included.
- *Level colours:* every nameplate's level is coloured against the
  hero's (grey far below, green below, yellow even, orange above, red
  far above), and quest givers' "!" is yellow at her level and grey
  when far below it, on the world, the minimap and the map.

*Check:* a bot logs the number of foes in an attack each frame through
the first 15 minutes and one fight in each band: never more than two
(one on the road isles); every enemy attack in the log has a drawn
shape at least 0.5 s before contact. In portrait recordings of a
Westgate pull, a mixed Orchard fight and a Cinder Gull fight, a viewer
can point to the attacker and its tell before every hit, walk out of
each marked attack once and land a counter in its recovery; in a
frame-by-frame capture of a three-hit combo the target's outline shows
in every frame. One capture shows all five plate colours, and one
shows a grey "!".

**Source.** Cratefall R3, M7 7 and A5 7: "the game lets one band-1
camp robot and at most two outdoor robots attack at once (bosses
aside) ... Orange and red ground rings telegraph attacks, a red edge
arc warns of off-screen hits"; attacks wind up behind ground rings with
recovery windows (`ZR/CATALOGUE.md`, M7 and A5;
`showcase-zone-clean-room/docs/media/combat/README.md`, "A telegraph:
red means leave", the shortest wind-up 0.5 s). Brasscap R2, M2 7 and
A3 7: "plates show each foe's level with con colours, the minimap and
map show yellow '!' givers"; hit flashes and falls "easy to follow"
(`ZR/cleanroom-brasscap-r2/REVIEW.md`, M2, A3).

### 3. Kitewick comes alive

Lifts **M1 4 → 6, A7 4 → 6, U10 4 → 6, M4 6 → 7**.

**Build.** Kitewick is a fine hub that stands still. Make it a village
that goes about its day, and put other Reachwardens on the sky roads.

- *Work without a clock:* the sun never moves, so the village keeps
  time by the ferry and a village bell, on a loop of six to ten
  minutes. At least six named villagers have two or three places each
  and walk between them: Ilse turns between her bench and the fan rack
  to flex a new rib; Corwin walks from the dock bell to the mooring to
  check the line; Tam carries a board out to test at the Kite Run
  edge; Maren crosses the square; Wick pins a fresh card when bounties
  refresh. Each has an idle at each work spot, a turn and a talk
  gesture, and goes back to the task after talking. Shop and quest
  prompts follow them within their stall or the dock.
- *Townsfolk:* 8 to 12 unnamed folk (a sailcloth carrier, two hauling
  a crate who stop to talk, children chasing a kite, fishers on the
  dock) who walk set paths, sit on benches, and look up and point when
  Mossback passes, the balloon comes into view or a happening starts;
  during a kite raid they run indoors.
- *Other Reachwardens:* 4 to 6 named adventurers, each with a level
  and a title, who ride boards along the wind rivers, fight Cragrams
  on Goatfell, turn up at happenings by name, and never touch the
  hero's fights or loot.
- *Chat:* an icon with an unread badge, never an open panel. It opens
  to tabs (zone, trade, system) with lines from those adventurers and
  villagers about what is happening: a happening starting, a rare
  sighted, her level-up. She answers with four to six quick replies and
  a few emotes, and someone nearby answers back.

*Check:* stand in Kitewick square for 3 minutes with no quest open: at
least six named villagers change place and at least eight townsfolk
move; talk to Ilse at each of her two spots and the shop opens both
times; when the balloon or a happening starts, at least three turn
toward it and one calls it out before anyone speaks to the hero. In a
15-minute run the badge lights at least five times with lines about
things on screen, a quick reply is answered within 10 s, and at least
two named adventurers are seen on the road isles.

**Source.** Cratefall R3, M1 7 and U10 7: "Simulated adventurers chat
about what is happening, turn up at the supply drop by name ... and
answer quick replies; Kestrel reacted to a level-up; residents and
adventurers pass through the square"
(`showcase-zone-clean-room/docs/media/features/README.md`, "Simulated
adventurers" and "Zone chat"). Brasscap R2, U10 7: chat "an icon with
a '1 for you' badge" and quick replies. Outside bar for A7 (no zone
reaches 7): a WoW or GW2 hub, NPCs on routines with an idle and a talk
loop each, and ambient townsfolk who aren't givers (`ZR/CATALOGUE.md`,
A7).

### 4. Edges that hold, and a camera that stays out of the rock

Lifts **W10 5 → 6, P4 4 → 6, G4 6 → 7, M9 5 → 7** (with fixes
7, 9 and 13).

**Build.** Falling is the danger, but one the player chooses, not one
a goat or a wisp chooses for her, and the camera never sits inside the
scenery.

- *Rails where the road runs:* rope handrails or nets at hip height
  along both Westgate to Kitewick spans and every rope bridge and
  plank walk on a marked route (the board still flies over them); a
  low stone lip or a wind-wall along the Crown's fighting rim and
  every arena rim; a lip, fence or hedge on any edge within 2 m of a
  marked path. Set rails back at the turns so foot and board can
  steer. Off the road the sky stays open, and the Crown keeps a wide,
  marked opening for a deliberate dive and catch.
- *Knock-offs by choice:* foes can knock her off an open edge, never
  off a marked bridge or an arena.
- *A short way back:* after a fall that isn't caught, she is back on
  the route within 10 s and within about 60 m of where she fell (a
  shrine or catch-post at each bridge end); the fee stays.
- *A landmark ahead on every leg:* Kitewick's roofs, the Goatfell vent
  vane, the Windheart, framed where each leg opens.
- *A camera on a spring arm:* it pulls in before a wall, pillar,
  eave, mast or net fills the view and eases back after; thin things
  between camera and hero fade; in a fight it keeps the hero and her
  target both in frame; first-person aim never opens facing a wall.

*Check:* cross both starter bridges both ways on foot and run the
Crown rim during a knock-back attack: no fall from a marked bridge or
arena; a bot walks every marked leg from a new game to the Crown and
never stops for more than 1 s; after a forced fall she is back on the
route within 10 s; a full camera orbit at the bridge turns, the
Goatfell landing and the Crown rim keeps near geometry out of the lens;
of 100 random play frames in Kitewick, on Goatfell and on the Cinder
Gull's decks, none has near geometry over more than a quarter of the
screen.

**Source.** Outside bars; no zone reaches 7 on W10, G4 or P4. W10:
"a railed or blocked lethal edge wherever a path runs beside it, no
snag on a waymarked route" and Wind Waker's landmark always in view.
G4: "the play camera never sits inside a wall, porch or tent; a fight
keeps the foe and the hero in frame". P4: "a camera spring arm that
never ends up inside rock ... the camera pulls in rather than clipping
through" (Breath of the Wild) (`ZR/CATALOGUE.md`, W10, G4, P4).
Closest: Brasscap R2, W10 6 (the Longrope deck crossed end to end
without a fall); Cratefall R3's
`showcase-zone-clean-room/docs/media/alignment/camera-framing-before.jpg`
and `camera-framing-after.jpg`.

### 5. A quiet HUD

Lifts **U3 4 → 6, U11 6 → 7** (U4 stays `?` until a real phone).

**Build.** Show what changes, when it changes, and keep the middle for
the sky.

- *Health only in a fight:* health hides 5 s after the last foe and
  damage and comes back the moment either returns; stamina shows only
  while it changes.
- *One toast slot:* one line at a time, 2.5 s each, queued, off the
  middle, repeated pickups grouped; never a pile. Hints use the same
  line, once each, the first time they matter.
- *One chip under the minimap:* it shows the tracked leg while
  exploring; a live activity takes it over (a happening's timer and
  tier, a gather count, a race clock) and hands it back at exit or
  expiry. A happening announces itself with a 2 s line at the top,
  never a card in the middle.
- *Banners at the top, never in a fight:* level-up, discovery and
  quest-complete banners run 2.5 s or less at the top and wait until a
  fight ends.
- *A clear middle:* between 30 and 70 % of the width and 22 and 75 %
  of the height, only prompts, combat numbers, the crosshair and the
  waypoint.
- *Buttons that never move:* the right-thumb cluster has fixed slots
  whose icons change with context (board, aim, swap) but whose centres
  don't, in each orientation; at most seven in a fight; an empty tonic
  leaves the cluster; rare actions go in the menu. Text keeps a
  backing that reads against sunlit cloud.

*Check:* in portrait and landscape, ride into Kitewick, swap from
board to crossbow, take a discovery and a loot payout while the
balloon timer runs, then enter a fight: one chip, at most one toast,
seven or fewer fight buttons, the leg back when the timer ends, health
gone 5 s after the fight. A capture at rest in Kitewick shows no
health bar; a frame census over a 15-minute run never finds two toasts
at once or anything but prompts, numbers, crosshair and waypoint
inside the middle box; an overlay of button positions across
exploring, fighting, aiming and riding shows every button in one of at
most seven fixed places.

**Source.** Outside bar for U3 (no zone reaches 7): Jake's HUD rulings
(UIP 2026-11-03, HUDG 2026-11-19), "nothing permanent and busy, one
chip under the minimap that an activity takes over, one toast slot for
2.5 s, HP only in combat ... right-thumb buttons that never move";
Genshin and Where Winds Meet for how little shows at rest
(`ZR/CATALOGUE.md`, U3). Closest: Cratefall R3, U3 6 ("HP is hidden
until a fight brings the target"), media
`showcase-zone-clean-room/docs/media/alignment/hud-budget-portrait.jpg`
and `hud-budget-landscape.jpg` (thumb-button count never over seven).

## 3. Projected scores

After the fix-first list and the five borrows, assuming every check
passes. Only changed rows are listed; every other row keeps its merged
score.

| Row | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G4  |   6 |     7 | Borrow 4: spring-arm camera, framed legs    |
| G6  |   6 |     7 | Borrow 2: tint not bloom, sparks at contact |
| W1  |   5 |     7 | Fixes 2, 3, 6; borrow 1                     |
| W5  |   6 |     7 | Fixes 10 to 12: a fair, beatable finale     |
| W9  |   5 |     7 | Borrow 1: notices and set pieces on a clock |
| W10 |   5 |     6 | Fix 7; borrow 4 rails and a short way back  |
| M1  |   4 |     6 | Borrow 3: routines, adventurers, chat       |
| M2  |   5 |     7 | Borrow 2: level colours, grey and yellow !  |
| M4  |   6 |     7 | Borrow 3 chat; fixes 4, 5                   |
| M6  |   5 |     7 | Borrow 1: loaned crossbow, ends on board    |
| M7  |   4 |     6 | Fix 2; borrow 2: two attackers, tells, arcs |
| M9  |   5 |     7 | Fix 13 toggle; borrow 4 camera; edge arcs   |
| M12 |   5 |     6 | Borrow 1; fix 12                            |
| A3  |   6 |     7 | Borrow 2: hit tint keeps the outline        |
| A5  |   6 |     7 | Borrow 2: a tell and recovery per foe       |
| A7  |   4 |     6 | Borrow 3: work loops, talk turns, reactions |
| U2  |   0 |     6 | Fix 1: a detailed loading screen            |
| U3  |   4 |     6 | Borrow 5                                    |
| U10 |   4 |     6 | Borrow 3: chat icon and badge; shop as now  |
| U11 |   6 |     7 | Borrow 5 hint line; fix 3 and the practice  |
| P4  |   4 |     6 | Fixes 7, 9; borrow 4                        |
| P5  |   5 |     7 | Fix 8 and fix 14's long clean run           |
| P7  |   4 |     7 | Fix 14: a clean level 1 to victory run      |

| Category | Now  | After | Sum     |
|----------|-----:|------:|---------|
| G        | 6.3  | 6.7   | 40 / 6  |
| W        | 6.5  | 7.0   | 84 / 12 |
| M        | 5.5  | 6.5   | 78 / 12 |
| A        | 5.9  | 6.4   | 51 / 8  |
| U        | 5.5  | 6.6   | 66 / 10 |
| P        | 5.3  | 6.5   | 39 / 6  |
| Overall  | 5.84 | 6.61  | mean    |

U4 and P6 stay `?` until a real iPhone. M11 stays at 4: nothing here
gives the world a rhythm of its own. P7 at 7 assumes fix 14's clean
run needs no help; if it does, P7 is 5 and P 6.2. W9 at 7 and M6 at 7
assume borrow 1's timed check passes in both runs; with one run short,
each is 6 and the overall is about 6.58.

## 4. Not this round

- M11 4: weather that keeps the fixed sun (squalls, a wind shift that
  reroutes the rivers) and a longer return clock.
- G2 and P1 6: plain block props (balloon basket, glow-bridge pylons,
  Crown pillars, the box crossbow) and bare house walls up close.
- G5 6: altitude bands told apart by light and palette, not props.
- A1 6: gear that shows on the outfit; the glaive through her head.
- A6 6: one shared NPC body and face; trades read from signs.
- W6 6 and W8 6: no arena or multi-wave fight, no extra dungeons;
  caches that pay more than materials.
- M5 6: a long sink for marks (2,152 idle at level 10).
- U10's shop half: sell-all-loot, stats on the first tap.
- U6 6: altitude cues and giver icons on the minimap.
- U8: a paper-doll view of the hero.
- P6 `?`: 1.9 M triangles and 420 draw calls at Goatfell need a phone;
  the real-phone run should still log frame pacing and heat at
  Goatfell and the Crown, but no tuning pass this round.

## 5. Where the drafts differed

- **Starter road (fix 2): Codex only, kept.** The review names four
  Cragrams at the gate and flyers blowing a level-1 hero off bridges
  as the opening's first gap (top gap 1, M7); an unfair early death is
  fix-first by the writer brief. Opus had the calm start inside its
  first borrow; its numbers (40 m, lowest health 60 %) went into the
  fix's check.
- **Snags and broken route legs (fix 7): Codex only, kept and joined
  with Opus's Bartleby fix.** The Gale Road through an island, no way
  home from the Crown and half-speed slopes are in the review (W10,
  M8, from the room's own notes) and in the hero's path; Opus had them
  under "not this round".
- **Stale Talk prompt and tracker wrap (in fix 5): Codex only, kept.**
  Both are in the review (U3, U9).
- **Camera pull-in: Codex had it as a fix, Opus as a borrow.** Kept in
  borrow 4, where it lifts G4 and P4 with the rails; desktop aim stays
  a fix (13).
- **Borrow 1: joined.** Opus's clock (set pieces, notices, board by a
  set minute) with Codex's loaned crossbow, practice target, board
  trial and return glide, which also answer the windglass flyer
  problem. Board by 12:00, between Opus's 10 and Codex's 15.
- **Borrow 2: joined.** Opus's level colours and grey "!" (M2 5:
  the review found neither) with Codex's per-foe tells and recoveries
  (A5).
- **Borrow 3: Opus's fuller version kept.** Codex put chat and
  adventurers under "not this round"; but M1 reaches 7 only in a zone
  with simulated adventurers and chat, and U10 at 4 is one of the
  room's lowest rows. Codex's work routes for Ilse and Corwin and the
  balloon reaction went into the Build text.
- **Borrow 5: joined;** Codex's toast grouping, chip hand-back and
  text backing added to Opus's list.
- **Projections:** recomputed for the merged five. Higher than both
  drafts (Opus 6.56, Codex 6.4) because the joined borrows carry both
  drafts' lifts: W9 and M6 to 7 (Codex), M2, M9, U2 6 and P5 7 (Opus),
  A5 7 (Codex). U2 is 6, not Codex's 5, because the loading screen
  now has the toy and stages of the best one.
- **Fixes both drafts had:** all others; none was dropped, each is in
  the review's fix-first list or its notes.

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "merged",
 "review_sha": "7dfbbcf8ca594e8c840821921ae095557d98b773",
 "fix_first": ["Detailed loading screen", "Survivable starter road",
  "Windglass step finishable", "Quest windglass not sellable",
  "Tracker keeps main quest, prompts clear",
  "Elite off the level-2 route", "Snags and broken route legs",
  "Mossback save loads under the world", "Storm Crown floor seam",
  "No happenings during a boss", "Free Zephra marked required",
  "Final fight: fall keeps progress, phase one tuned",
  "Desktop right-click aim toggle", "Clean level 1 to victory run"],
 "borrows": [
  {"title": "A first fifteen minutes that climbs to the board",
   "criteria": ["W1", "W9", "M6", "M12"],
   "source": "Brasscap R2, Cratefall R3"},
  {"title": "Fights you can read and survive",
   "criteria": ["M7", "M2", "G6", "A3", "A5"],
   "source": "Cratefall R3, Brasscap R2"},
  {"title": "Kitewick comes alive",
   "criteria": ["M1", "A7", "U10", "M4"],
   "source": "Cratefall R3, Brasscap R2, outside (A7)"},
  {"title": "Edges that hold, and a camera that stays out of the rock",
   "criteria": ["W10", "P4", "G4", "M9"],
   "source": "outside (W10, G4, P4)"},
  {"title": "A quiet HUD",
   "criteria": ["U3", "U11"],
   "source": "outside (U3), Cratefall R3"}],
 "projected": {"G": 6.7, "W": 7.0, "M": 6.5, "A": 6.4, "U": 6.6,
               "P": 6.5}}
```
