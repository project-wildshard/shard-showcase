# Round-1 brief: Sky Reach

> Written by: Claude (Opus 5.5, brief writer, author tag `opus`)

## Header

| Field      | Value                                                |
|------------|------------------------------------------------------|
| Room       | Sky Reach (`sky-reach`)                              |
| Repo       | `~/projects/game-demos/sky-reach-clean-room`         |
| Review SHA | `7dfbbcf8ca594e8c840821921ae095557d98b773`           |
| Round      | 1: the brief the first build run (V2) works from     |
| Author     | opus                                                 |
| Date       | 2026-12-15                                           |

| Category                 | Review | `?` |
|--------------------------|-------:|----:|
| G Graphics               |    6.3 |   0 |
| W Zone, content, world   |    6.5 |   0 |
| M Good and fun MMO       |    5.5 |   0 |
| A Animated, detailed     |    5.9 |   0 |
| U UI and HUD             |    5.5 |   1 |
| P Polished, no slop      |    5.3 |   1 |
| **Overall**              |   5.84 |   2 |

**Weakest categories:** P (5.3), then M and U (5.5), then A (5.9).
The lowest rows: U2 0; M1, M7, M11, A7, U3, U10, P4 and P7 at 4; W1,
W9, W10, M2, M6, M9, M12 and P5 at 5.

**Since the review.** The room has had no build run since this SHA:
only save and unstuck fixes, re-shot media and docs. Two commits
plainly fix one gap the review names, the save on Old Mossback's
moving shrine that loaded the hero below the world: saves now always
wake her on open ground, the shrine is read after Mossback has moved
so she wakes on his back, his lap no longer passes through Kite
Camp's rock, and Settings has an Unstuck button. That item is not
repeated below. The Storm Crown floor seam is not shown fixed by
either commit and stays on the list.

**Aim.** Every category at 7 or more, weakest first. The fix-first
list clears the opening wall and the broken edges of the final fight;
the five borrows then go at P and M (fair fights, edges and camera),
U (a loading screen, a quiet HUD) and M and A together (a living
Kitewick with chat).

## Fix first

Everything here is broken or blocks a fair run. Each item says what
is wrong, where a player meets it, and how to check it is fixed.

1. **The windglass step stalls, and it gates the board.** The first
   main-quest step asks a melee-only level 1-2 player to gather five
   windglass from flyers that kite out of reach and often die over the
   void, dropping their windglass into the clouds. Two fresh runs both
   ended at 2 of 5 after about fifteen minutes; another check saw 0 of
   5 after two minutes. Oda also tells you to shove foes off edges
   while the gust is still locked. Make it finishable by the player the
   game has at that point: flyers that carry windglass dive to the
   ground to attack and stay low for about a second after; windglass
   that drops over the void drifts to the nearest ground; a sure drop
   after a few kills; and a one-line lesson at the step on how to hit
   a flyer with what you hold. Oda's advice names only moves you have.
   *Check:* three fresh runs following the tracker finish the step in
   4 minutes of hunting or less (median), and hold the board by 12
   minutes of game time.
2. **An elite stands on the level-2 route.** Old Butterhorn (elite,
   level 4) waits at the Goatfell landing of the Kitewick gust vent,
   which the main quest sends a level-2 player through, and kills them
   in seconds. Move him off the waymarked route to a place you choose
   to go, with his plate and lair readable from the route.
   *Check:* a level-2 player who rides the vent and follows the
   tracker meets no foe more than one level above them within 40 m of
   the landing.
3. **A floor seam blocks the Storm Crown.** On the Crown, near the
   middle of the walk to the Windheart, a flat-looking step stops a
   straight walk; the feet keep cycling and only a jump crosses it.
   *Check:* walking straight from the Crown's arrival point to the
   Windheart, on each of four headings, never stalls for more than
   0.2 s.
4. **Happenings start over a boss fight.** The Mossback Sings card
   fired over the middle of the screen during the final boss. While a
   boss or elite fight is on, no happening starts and none of its
   cards show; a happening due in that time waits until the fight
   ends. *Check:* hold the final fight for ten minutes with every
   happening due: no happening card or toast appears until the boss is
   down or reset.
5. **A fall off the Crown resets the whole final fight.** Falling off
   the Crown's edge during Vane Harrow sends the hero away and resets
   the fight from the start. A fall in the final fight returns her to
   the Crown's rim within 10 s with the fight held at the phase it
   had reached (and see borrow 4 for the rim itself).
   *Check:* fall off the Crown in phase 2: she is back on the rim with
   Harrow still in phase 2.
6. **"Free Zephra" is marked optional but gates the boss.** "Shoot the
   three chain-locks" shows as optional, yet Harrow stays untargetable
   until it is done. Mark it as required and name it in the tracker as
   the next step when Harrow withdraws. *Check:* the tracker's line
   when Harrow withdraws is the chain-locks, with no "optional" tag.
7. **Desktop right-click aim is a hold.** Releasing right-click drops
   aim. On desktop, right-click toggles aim on and off (one click in,
   one click out), as the default, not a setting.
   *Check:* two right-clicks on desktop enter and then leave first
   person; holding and releasing once leaves aim on.
8. **A side quest takes the main quest off the tracker.** Accepting a
   side quest replaces the main objective until it is re-tracked in the
   journal, and the tracker's count once disagreed with the journal
   (0/5 against 2/4 steps). The main quest's line stays unless the
   player chooses to track something else, and the tracker and the
   journal always show the same count. *Check:* accept three side
   quests in a row: the main line is still tracked; spot-check ten
   steps: tracker and journal agree.
9. **The shop's sell list offers quest windglass.** Selling it would
   undo quest progress. Quest items never appear in a sell list.
   *Check:* with windglass in the bag, no shop's sell list shows it.
10. **The balloon basket blocks Bartleby.** The merchant balloon's
    basket stops the approach, so he can be reached only from the side,
    and the hero snags on it. *Check:* walking straight at Bartleby from
    each of four sides reaches his talk prompt without a snag.
11. **Bodies pass through things.** The glaive's shaft goes through the
    hero's head when stowed; she walks into NPCs (into Tam); a Cragram
    stood on top of a pillar mid-fight; the board snags on market
    stalls. *Check:* the glaive stowed on her back clears her head in
    every pose; walking into each Kitewick NPC stops short of their
    body; no foe can stand on a pillar top; a board ride through the
    market lanes does not stop on a stall.
12. **There is no loading screen.** A cold start shows a flat peach
    fill until the title. Borrow 3 builds it; it is listed here
    because a missing screen counts as broken.
13. **No clean level 1 to victory run exists.** The only full run
    needed about ten deaths, five handed tonics and a repaired save,
    and the play-test bot stalls about 90 s at the Sunken Belfry glide
    stage. Vane Harrow's first phase barely moved in a full exchange
    (9,066 of 9,438 health left). Fix the glide stage for the bot, tune
    the final fight so an on-level hero with shop gear ends phase one
    in about 60-150 s, then run the whole zone from a new game to the
    victory screen with no dev grants and no save edits.
    *Check:* a recorded run from level 1 to "The winds return" with no
    dev handle used and no save touched, its deaths and time logged; a
    death and a respawn seen in it; the run kept with the room's
    records.

## Five borrows, ranked

### 1. Fair fights you can read

Lifts M7 4 → 6, M2 5 → 7, A3 6 → 7, A5 6 → 7, G6 6 → 7, and with
the fix-first list W1 5 → 7 and M12 5 → 6.

**Build.** Make every fight one the player can see coming and can
win by playing well.

- *Two attackers at most.* At most two foes attack the hero at once,
  melee and ranged sharing the same two places; the rest circle,
  posture, re-load or hold a ledge. A boss and its summoned adds count
  as one fight with its own rules. On the Westgate road and Orchard
  Steps (levels 1-3) only one foe attacks at a time, so the four
  Cragrams at the gate come one by one.
- *Every attack has a tell.* Each attack shows its shape on the ground
  (ring, cone or line) or on the body at least 0.5 s before it lands,
  0.8 s in the level 1-3 band. Named moves of rares, elites and bosses
  get a one-line callout with a side: "Butterhorn lowers his horns ·
  left", "A Zephyrling puffs up · behind".
- *Nothing hits you from off screen unannounced.* An attacker winding
  up out of view lights an arc at that edge of the screen, and its
  callout names the side.
- *Hits you can see through.* A hit tints the foe's own surface for a
  tenth of a second instead of a white bloom over it; dust and puffs
  sit behind or thin out so the foe's outline is visible in every
  frame of the hit; each ordinary foe flinches on a hit and falls in a
  short death pose before its dust.
- *Every shooter is reachable.* A foe that can hit you stands where
  the hero can reach it on foot in 10 s, or drops to the ground on its
  dive and stays there long enough for one swing. Gunners on a ledge
  you cannot climb to do not fire at you.
- *Levels read at a glance.* Each nameplate's level box is coloured in
  five steps by its level against yours (grey, green, yellow, orange,
  red). A quest giver's "!" is yellow when the quest is at your level,
  grey when it is well below, and shows its level when it is above.
- *Death says why.* The death card names what killed you and how to
  avoid it in one line ("Knocked off the bridge by a Zephyrling's
  puff: fight them on solid ground").

*How to check:* in three fresh 15-minute runs and one fight on a Cinder
Gull deck, the log never shows more than two foes attacking at once
(one at levels 1-3); of every hit taken, 95 % or more had a tell on
screen at least 0.5 s before; every hit from out of view was preceded
by an edge arc; in 20 captured hit frames the target's outline is
visible in all; every level box is one of the five colours; the death
card names the killer.

**Source.** Cratefall R3 (M7 7, the only room at 7) builds the cap in:
"at most two outdoor robots attack at once (bosses aside)... never more
than one attacker at level 1", "a red edge arc warns of off-screen
hits" (`cleanroom-cratefall-r3/REVIEW.md`, M7). Signal Dunes R2 (M7 6,
A5 7, near the best) supplies the tells to copy: named moves
("TURNING CHARGE"), directional callouts ("A jackal gathers to leap ·
left"), the target frame naming the next move, five-band con-coloured
level boxes, and a death that names its killer and how to avoid it;
its own miss (three attackers at minute 3) is why the cap comes from
Cratefall. Media:
`~/projects/game-demos/signal-dunes-clean-room/docs/media/hud/target-frame-p.jpg`
and `.../hud/low-health-p.jpg`. Con-coloured plates over the head:
`~/projects/game-demos/mossgate-clean-room/docs/media/hud/fight-p.jpg`.
Yellow "!" by level: Brasscap R2 (M2 7) in the catalogue.

### 2. Kitewick lives, and the sky talks

Lifts M1 4 → 6, A7 4 → 6, U10 4 → 6, M4 6 → 7, and with the
windglass fix W9 5 → 6.

**Build.** Turn Kitewick from a set waiting for a click into a town
that goes on without you, and give the Reach a light chat.

- *Routines.* At least 10 of the 16 named NPCs keep a round of two or
  three posts on a 2-4 minute loop (the sun never moves, so this is a
  work round, not a day): Corwin walks from the dock to the ferry
  landing when the ferry comes in; Ilse tests a fan on the bridge,
  then returns to her stall; Tam waxes a board outside, then carries
  it in; the Reeve walks the square. Each one's map pin follows them
  and their talk prompt works at every post.
- *Townsfolk.* 12-20 unnamed folk in Kitewick: kite-flyers on the
  green, porters crossing the rope bridges with bundles, children
  chasing a kite, two travellers waiting at the dock.
- *Reactions.* Townsfolk look up and point when the merchant balloon
  arrives and a few walk toward it; they wave and cheer when Old
  Mossback passes; they run indoors and shutters close when the Kite
  Raid starts; a nearby NPC says one line when you level up.
- *Talk that differs.* Three delivery sets: shop talk (holds up the
  goods), quest turn-in (hands over the reward, a small celebration)
  and chatter (shrug, point, lean).
- *Other sky-farers.* 4-6 named adventurers with a level and a calling
  ("Pell Ashwing, 7, Fan-dancer") seen about the Reach: on the
  ferries, hunting goats on Goatfell, reading Wick's board, at the
  balloon. A "Sky-farers about" list shows each one's level and what
  they are doing now.
- *The Kite Post.* Chat is one icon with an unread badge, never a
  permanent box. Opening it shows a channel where the sky-farers and
  townsfolk talk about what is happening: the balloon sighted, a raid
  coming, Starfall now, grats on your level, a rare seen on the
  Heights. About one line every 45-90 s while something is going on,
  quiet otherwise. Four to six one-tap replies ("Where's the
  balloon?", "Any work?", "Need a hand?", "Grats!") each answer with
  something useful: a map pin, a bounty, a sky-farer joining you for
  one fight.

*How to check:* stand five minutes in Kitewick's square: at least 10
named NPCs change post and at least 12 townsfolk move; trigger the
balloon, a Mossback pass and the Kite Raid: each draws its reaction;
in a fresh 15-minute run the Kite Post gets at least 8 lines tied to
events, its badge appears and clears, and one reply sets a map pin.

**Source.** Signal Dunes R2 is at or near the best on all four rows
(M1 7, A7 7, U10 7, M4 8). Copy its walkers moving between jobs
(refilling, watching the road), its travellers on routes who can
respond or join, its talk gestures, and its chat as an unread badge
opening a channel with six one-tap replies, one of which gave a useful
pin (`cleanroom-signal-dunes-r2/REVIEW.md`, M1, A7, U10). Media:
`~/projects/game-demos/signal-dunes-clean-room/docs/media/features/market-life-p.jpg`
and `.../hud/pause-p.jpg` (the Road Channel on the menu). The named
adventurers with a level and a current doing come from Driftwood R2
(M1 8), whose "Crew nearby" list Signal Dunes lacks ("no async
presence"), so that part borrows its shape.

### 3. A loading screen worth looking at

Lifts U2 0 → 7; the boot no longer a bare fill (part of P1).

**Build.** Replace the flat peach fill with a screen that appears in
the first painted frame, before the game's code has arrived, and
stays until the title.

- *The picture.* A painted view of the Reach at golden hour, Kitewick
  and its bridges in front, islands under islands, cyan wind roads,
  framed in the title's style. A different view for a returning save
  (the place it was saved).
- *A toy.* A paper kite in the corner you keep aloft by tapping or
  clicking as gusts push it; a count of how long you kept it up.
- *Lore.* One line at a time from the cast (Oda, Ora, Maren, Wick),
  changing every 5-6 s: a rumour, a tip, a joke.
- *Named progress.* A bar with named steps that tick as they finish:
  "Raising the islands", "Filling the wind rivers", "Hanging the
  bridges", "Waking Kitewick", "Calling Old Mossback". The steps
  cover shader warm-up too, so there is no frozen frame at the end.
- *Every layout.* Portrait, landscape and desktop each place the
  picture, toy, line and bar without overlap.

*How to check:* a cold load with the cache off at 402×874 shows the
screen in the first painted frame (no plain fill frame); at least
four named steps tick in order; the bar never moves backwards; the
kite answers taps; at least three lore lines show on a slow load; the
title follows with no blank frame; the same holds at 874×402 and
1440×900.

**Source.** Signal Dunes R2 (U2 8, at the best): "location art behind a
lore line, a 'trace the sand' toy and named tasks ('Finding firm
ground'); about 5.6 s to playable"
(`cleanroom-signal-dunes-r2/REVIEW.md`, U2). Copy the four parts: art,
one lore line, a small toy and named tasks. Driftwood R2 (U2 8) adds the
checklist that runs through shader warm-up. Nalati R2 (U2 6) is the
warning: one still and one line, with no stages or toy, stops at 6.

### 4. Edges that hold and a camera that pulls in

Lifts W10 5 → 7, P4 4 → 6, G4 6 → 7, and with the aim toggle M9
5 → 7.

**Build.** Keep "falling is the danger" for the wild sky, and make the
waymarked way fair. Make the camera pull in rather than sit in things.

- *Rails where the road runs.* Every rope bridge and plank walk on a
  waymarked route through levels 1-4 has hand-ropes and side netting
  the hero cannot be pushed through; knockback on them slides her
  along the bridge, never off. The Storm Crown's rim has a wind wall
  (a curtain of cyan wind, waist high) that pushes her back from the
  edge during the final fight. Edges off the waymarked road stay open
  and lethal, wilder the higher you climb.
- *A fair fall before the board.* Until the board is in hand, the war
  fan's soft fall slows any fall from the road band so she can steer
  onto the isle below; after it, the dive and the board catch as now.
- *A short way back.* A fall into the cloud sea costs, as now, but
  wakes her where the walk back to the spot she fell from takes 45 s
  or less on the main routes (add wind shrines or return gusts where
  it is longer).
- *Roads that lead.* A built way home from the Storm Crown (a down-
  draft or ferry to Kitewick, marked); the Gale Road rerouted so it
  no longer runs through an island; the windglass marker sends you to
  the nearest good hunting ground, not back across the zone.
- *The camera pulls in.* When a pillar, mast, eave, wall or rock comes
  between the camera and the hero, the camera slides in toward her
  (or the thing fades) instead of sitting behind or inside it. In a
  locked fight the camera keeps both the hero and her target on
  screen. In first person, a wall closer than a metre nudges the view
  back rather than filling the screen.

*How to check:* in three fresh 15-minute bot runs, no fall from a
railed bridge and at most two falls a run; the median walk back from
a fall is 45 s or less; across a 15-minute run the camera is inside
geometry in under 0.5 % of frames; in locked fights the target and
the hero are both on screen in at least 95 % of frames; the Crown
fight with knockback has no fall over the wind wall; the way home
from the Crown reaches Kitewick without a glide.

**Source.** The outside bar: no room reaches 7 on W10 or P4. The
catalogue's bar for W10 is "a railed or blocked lethal edge wherever a
path runs beside it, no snag on a waymarked route", and for P4 "a
camera spring arm that never ends up inside rock... the camera pulls
in rather than clipping through" (Breath of the Wild), with Wind
Waker's framing for G4 (`CATALOGUE.md`, W10, P4, G4). Nalati R2 (W10 6)
and Signal Dunes R2 (W10 5, P4 5) sit at or near the room best but fail
the same way (Nalati's camera in spray and cliff, Signal Dunes' camera
in ribs and golem crystal), so neither is the model. Closest room:
Brasscap R2, whose Longrope deck "was crossed end to end without a
fall".

### 5. A quiet HUD

Lifts U3 4 → 6, U11 6 → 7, and the phone layout's notes (U4 stays
unscored until a real phone).

**Build.** At rest the screen belongs to the sky.

- *At rest:* the menu glyph, the minimap, one tracker line with its
  leg ("Gust vent to Goatfell"), the waypoint, and the thumb buttons
  on touch. Health and stamina appear when hurt, when stamina is used
  or in a fight, and fade 3 s after they are full and the fight is
  over. Marks, level and XP show when they change, then fade.
- *One toast slot.* One line at a time, for about 2.5 s, queued, never
  stacked; hints use the same slot and stay 4 s.
- *The middle stays clear.* Nothing is drawn in the middle of the
  screen (30-70 % of the width, 22-75 % of the height) but prompts,
  damage numbers, the crosshair and the waypoint. Level-up, discovery
  and happening cards are a one-line banner at the top, not a card in
  the middle.
- *Happenings share the tracker.* A happening takes over the tracker
  line with its countdown, then hands it back; it never stacks a card
  under it.
- *Fights show only the fight.* While a foe is engaged the Talk prompt
  and other interaction prompts hide; in a boss or elite fight the
  screen shows the boss bar, health and the thumbs.
- *Buttons never move.* Each thumb button has a fixed place; a
  context (board, aim, swap) changes the icon in place rather than
  adding a button that shifts the rest; an empty tonic hides instead
  of sitting greyed.

*How to check:* a screenshot audit of 30 frames (exploring, town,
fight, boss, happening, board) in portrait, landscape and desktop:
nothing but the allowed items in the middle box; never more than one
toast; health hidden in at least 90 % of out-of-combat frames at full
health; every thumb button's centre within 2 px of its place across
all contexts.

**Source.** Mossgate R3 (U3 7, the only room at 7, clearly above
Signal Dunes R2 at 6 and Nalati R2 at 5): "At rest only the book,
tracker, minimap and thumbs; HP and the large tracker fade in quiet
legs and HP comes up in combat; an event can take over the next-step
slot" (`cleanroom-mossgate-r3/REVIEW.md`, U3). Media:
`~/projects/game-demos/mossgate-clean-room/docs/media/hud/exploring-p.jpg`
("health, experience and acorns come up only in a fight or when they
change"). From Signal Dunes R2 copy the at-rest phone layout with one
quest chip and one toast slot, and avoid its miss (directional callouts
and cards filling the middle in fights).

## Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; the rest keep the review's score.

| Id  | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G4  |   6 |     7 | Camera pulls in; fight keeps both in frame  |
| G6  |   6 |     7 | Hits no longer white out the target         |
| W1  |   5 |     7 | Windglass, Butterhorn, one-at-a-time, rails |
| W5  |   6 |     7 | Boss fight held: no happenings, no reset    |
| W9  |   5 |     6 | No windglass grind; town and chat notices   |
| W10 |   5 |     7 | Railed road, short way back, roads lead     |
| M1  |   4 |     6 | Routines, townsfolk, sky-farers, Kite Post  |
| M2  |   5 |     7 | Con colours, "!" by level                   |
| M4  |   6 |     7 | Chat, tracker kept, no quest items sold     |
| M6  |   5 |     6 | First session ends on the board             |
| M7  |   4 |     6 | Two-attacker cap, tells, reachable shooters |
| M9  |   5 |     7 | Right-click toggle; camera out of walls     |
| M12 |   5 |     6 | Opening and finale no longer wear you out   |
| A3  |   6 |     7 | Readable hits, flinches, death poses        |
| A5  |   6 |     7 | Named tells, silhouettes kept               |
| A7  |   4 |     6 | Routines, reactions, three talk sets        |
| U2  |   0 |     7 | Picture, toy, lore, named steps             |
| U3  |   4 |     6 | Quiet at rest, clear middle, one toast      |
| U10 |   4 |     6 | Kite Post icon, badge, one-tap replies      |
| U11 |   6 |     7 | Hints in one slot; Oda's advice fits        |
| P2  |   6 |     7 | Clipping fixed; no whiteout flashes         |
| P4  |   4 |     6 | Seam, basket, clipping, camera, knockback   |
| P5  |   5 |     7 | Save fix landed; windglass and bot stall    |
| P7  |   4 |     7 | A recorded clean level 1 to victory run     |

| Category                 | Now  | After |
|--------------------------|-----:|------:|
| G Graphics               | 6.33 |  6.67 |
| W Zone, content, world   | 6.50 |  7.00 |
| M Good and fun MMO       | 5.50 |  6.42 |
| A Animated, detailed     | 5.88 |  6.38 |
| U UI and HUD             | 5.50 |  6.70 |
| P Polished, no slop      | 5.33 |  6.67 |
| **Overall**              | 5.84 |  6.64 |

Honest reading: W reaches 7; the other five land between 6.4 and 6.7.
P7 at 7 rests on a reviewer seeing (or the room recording) the clean
run; without it P7 is 6 and P 6.5. What still holds M, A and P under 7
is listed next: no weather or return clock (M11 4), samey models (A1,
A4, A6) and block props (P1, G2).

## Not this round

- **Weather and a return clock (M11 4).** A golden hour forever is the
  spec, but a gale front that crosses the Reach on a clock, shifts the
  wind rivers and brings storm-born rares would fit it (Signal Dunes
  R2's Sandstorm Front shape); the next borrow for M.
- **The final boss as a chase (W5).** Harrow fleeing down a wind river
  so phase two is a board chase ending in a hit from the board
  (Nalati R2's Altyn Khan gallop-chase shape).
- **Block props (P1, G2).** The balloon basket, glow-bridge pylons,
  Storm Crown pillars and the box-built crossbow are plain blocks.
- **One outfit from level 1 to 12 (A1).** Gear shows only on the held
  item.
- **One NPC body and one pirate body (A6, A4).** Faces sparse, crews
  clones, rares lean on tint.
- **One warm pink grade in every band (G5, G3).** Bands differ by
  props more than light or palette; the Crown's storm is the same pink.
- **Halftone dither** on near occluders and stippled ground (G1, P2).
- **Slopes halve run speed** and feet are light on rock (M8, A2).
- **Minimap** has no altitude cue and plain dots for givers (U6).
- **Bag and character screen:** a 40-slot empty grid, no paper doll,
  sell one item per tap (U8, U10).
- **Desktop HUD is lean:** no target frame or buffs (U5).
- **The balloon's "rare goods" is one tonic;** the long sink is thin
  (M5, W11).
- **Secrets are tallies,** found only with a position readout (W8).
- **Audio** is all synthesised, with no per-island ambience (M10).
- **Phone budget:** 1.9 M triangles and 420 draw calls at Goatfell;
  real iPhone frame rate and heat unmeasured (P6).

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "opus",
 "review_sha": "7dfbbcf8ca594e8c840821921ae095557d98b773",
 "fix_first": ["Windglass step finishable, board by 12 min",
               "Old Butterhorn off the level-2 vent landing",
               "Storm Crown floor seam",
               "No happenings during boss or elite fights",
               "A fall off the Crown keeps the boss phase",
               "Free Zephra marked required",
               "Desktop right-click aim toggles",
               "Side quests keep the main quest tracked",
               "No quest items in the sell list",
               "Balloon basket no longer blocks Bartleby",
               "Glaive, NPC, pillar-top and stall clipping",
               "No loading screen (borrow 3)",
               "Clean level 1 to victory run, Belfry bot stall"],
 "borrows": [{"title": "Fair fights you can read",
              "criteria": ["M7", "M2", "A3", "A5", "G6", "W1"],
              "source": "Cratefall R3 (cap) and Signal Dunes R2 (tells)"},
             {"title": "Kitewick lives, and the sky talks",
              "criteria": ["M1", "A7", "U10", "M4", "W9"],
              "source": "Signal Dunes R2 (with Driftwood R2's crew list)"},
             {"title": "A loading screen worth looking at",
              "criteria": ["U2", "P1"],
              "source": "Signal Dunes R2"},
             {"title": "Edges that hold and a camera that pulls in",
              "criteria": ["W10", "P4", "G4", "M9"],
              "source": "outside"},
             {"title": "A quiet HUD",
              "criteria": ["U3", "U11", "U4"],
              "source": "Mossgate R3"}],
 "projected": {"G": 6.67, "W": 7.0, "M": 6.42, "A": 6.38, "U": 6.7,
               "P": 6.67}}
```
