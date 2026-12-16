# Round-1 brief: Sky Reach

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

## Header

| Field      | Value                                                |
|------------|------------------------------------------------------|
| Room       | Sky Reach (`sky-reach`)                              |
| Repo       | `~/projects/game-demos/sky-reach-clean-room`         |
| Review SHA | `7dfbbcf8ca594e8c840821921ae095557d98b773`           |
| Round      | 1: the brief the first build run (V2) works from     |
| Author     | merged (from `opus.md` and `codex.md`)               |
| Date       | 2026-12-15                                           |

| Category                 | Review | `?` |
|--------------------------|-------:|----:|
| G Graphics               |   6.33 |   0 |
| W Zone, content, world   |   6.50 |   0 |
| M Good and fun MMO       |   5.50 |   0 |
| A Animated, detailed     |   5.88 |   0 |
| U UI and HUD             |   5.50 |   1 |
| P Polished, no slop      |   5.33 |   1 |
| **Overall**              |   5.84 |   2 |

**Weakest categories:** P (5.3), then M and U (5.5), then A (5.9).
The lowest rows: U2 0; M1, M7, M11, A7, U3, U10, P4 and P7 at 4; W1,
W9, W10, M2, M6, M9, M12 and P5 at 5.

**Since the review.** No build run since this SHA, only saves and
unstuck fixes, re-shot media and docs. Two commits (`6db5ad0`,
`0530a0b`) plainly fix the save on Old Mossback's moving shrine that
loaded the hero below the world: saves always wake her on open
ground, the shrine is read after Mossback has moved so she wakes on
his back, his lap no longer passes through Kite Camp's rock, the
Crown shrine's waking spot sits on its plaza, and Settings has an
Unstuck button. That gap is not repeated below. Neither commit shows
the Storm Crown floor seam fixed, so it stays.

**Aim.** Every category at 7 or more, weakest first. The fix-first
list clears the opening wall, the broken edges of the final fight and
the missing loading screen; the five borrows then go at M and A
(fair, readable fights), P and W (edges and camera), M, A and U (a
living Kitewick with chat), U (a quiet HUD) and A, P and G (props and
figures that hold up close).

## Fix first

Confirm each is still broken before fixing it. Each says what is
wrong, where a player meets it, and how to check it is fixed.

1. **The windglass step stalls, and it gates the board.** The first
   main-quest step asks a melee-only level 1-2 player to gather five
   windglass from flyers that kite out of reach and often die over
   the cloud sea, taking their windglass with them. Two fresh runs
   both ended at 2 of 5 after about fifteen minutes. Make it
   finishable with what the player holds then: point the step at the
   Orchard Steps shelf, where Zephyrlings swoop to fan height over
   solid ground and stay low for about a second after a dive; every
   quest kill grants one windglass straight into the bag, a kill over
   the cloud sea included, counted once; show the jump-strike and the
   opening after a swoop once, in reach and away from the edge. The
   marker leaves the shelf at 5 of 5 and points back to Tam. Oda's
   advice names only moves the player has (no shoving foes off edges
   while the gust is locked).
   *Check:* three fresh runs following the tracker finish the step in
   4 minutes of hunting or less (median) and hold the board by 12
   minutes of game time.
2. **The opening route kills a level-1 player.** Old Butterhorn
   (elite, level 4) waits at the Goatfell landing of the Kitewick gust
   vent, which the main quest sends a level-2 player through, and
   kills them in seconds; four Cragrams pull at once at Westgate; and
   Zephyrlings blow a level-1 player off the two rope bridges the
   quest must cross. Move Butterhorn to a spur off the waymarked
   route, his plate and lair readable from it; let the first Westgate
   pull attack one at a time; keep flyer attack lanes off the two
   required bridges (the rails themselves are borrow 2).
   *Check:* a level-2 player who crosses both bridges, rides the vent
   and follows the tracker meets no foe more than one level above
   them within 40 m of the route, and takes no fall they did not
   choose.
3. **A floor seam blocks the Storm Crown.** Near the middle of the
   walk from the Crown's arrival point to the Windheart, a
   flat-looking step stops a straight walk; the feet keep cycling and
   only a jump crosses it.
   *Check:* walking straight from the arrival point to the Windheart
   and back, on four headings, never stalls for more than 0.2 s and
   never calls Unstuck.
4. **Happenings start over a boss fight.** The Mossback Sings card
   fired over the middle of the screen during Vane Harrow. While a
   boss or elite fight is on, no happening starts and none of its
   cards show; one due in that time waits, then starts with its full
   timer after the fight.
   *Check:* hold the final fight ten minutes with every happening due:
   no happening card or toast until the boss is down or reset.
5. **A fall off the Crown resets the whole final fight.** Falling off
   the Crown's edge during Harrow sends the hero away and resets the
   fight from the start. A fall in the final fight returns her to the
   Crown's rim within 10 s, the fight held at the phase it had
   reached, with a short recovery before she can strike; a full defeat
   can still restart it. (Borrow 2 builds the rim's wind wall.)
   *Check:* fall off the Crown in each phase: she is back on the rim
   with Harrow in the same phase and chain-locks already broken still
   broken.
6. **The finale's objective and pace.** "Free Zephra: shoot the three
   chain-locks" shows as optional, yet Harrow stays untargetable until
   it is done; and his opening phase barely moved in a full exchange
   (9,066 of 9,438 health left). Mark the step required in the tracker
   and the journal, name it as the next step when Harrow withdraws,
   advance it once per lock, and make him targetable at the third.
   Tune phase one so a level-12 hero with earned shop gear reaches the
   lock phase in 60-150 s, with visible progress on each clean punish.
   *Check:* the tracker's line when Harrow withdraws is the
   chain-locks, with no "optional" tag; an earned-gear run logs phase
   one's length inside the band.
7. **Desktop right-click aim is a hold.** Releasing right-click drops
   aim. On desktop, right-click toggles aim (one click in, one click
   out) as the default; holstering returns to third person.
   *Check:* two right-clicks enter and then leave first person; a
   single hold-and-release leaves aim on.
8. **The tracker loses the main quest and lags the journal.**
   Accepting a side quest replaces the main objective until it is
   re-tracked; the tracker's count once disagreed with the journal
   (0/5 against 2/4 steps); the leg can jump to a distant target
   during a fall; and the "Talk" prompt stayed mid-screen during a
   fight. The main line stays tracked unless the player picks another;
   tracker and journal always show the same step and count; after a
   fall the leg names the next reachable step from where she lands;
   "Talk" clears on leaving range or entering combat.
   *Check:* accept three side quests in a row: the main line is still
   tracked; spot-check ten steps: tracker and journal agree; fall
   twice: the leg starts from the landing; start a fight beside an
   NPC: no "Talk".
9. **The shop's sell list offers quest windglass.** Selling it would
   undo quest progress. Quest items never appear in a sell list or a
   stack sale.
   *Check:* with windglass in the bag, no shop's sell list shows it;
   selling a stack of horns leaves the quest count intact.
10. **Bodies snag and pass through things.** The balloon basket
    blocks Bartleby's approach; the board snags on market stalls; the
    hero walks into NPCs (into Tam); the stowed glaive's shaft passes
    through her head; a Cragram stood on top of a pillar mid-fight;
    foes overlap after a ram.
    *Check:* walking straight at Bartleby from four sides reaches his
    prompt without a snag; a board ride through the market lanes never
    stops on a stall; walking into each Kitewick NPC stops short of
    their body; the stowed glaive clears her head in run, jump and
    mount; no foe stands on a pillar top; bodies separate within a
    second of a ram.
11. **There is no loading screen** (scored 0). A cold start shows a
    flat peach fill until the title. Build a screen that appears in
    the first painted frame and stays until play is ready: a painted
    view of the Reach at golden hour (Kitewick and its bridges in
    front, islands under islands, cyan wind roads) framed in the
    title's style, a different view for a returning save; a paper kite
    in a corner the player keeps aloft by tapping as gusts push it,
    with a count of how long; one line at a time from the cast (a
    rumour, a tip, a joke), changing every 5-6 s; and a bar with named
    steps that tick as they finish ("Raising the islands", "Filling
    the wind rivers", "Hanging the bridges", "Waking Kitewick",
    "Calling Old Mossback"), covering shader warm-up so the last frame
    never freezes. Portrait, landscape and desktop each place the
    parts without overlap.
    *Check:* a cold load with the cache off at 402×874 shows the
    screen in the first painted frame (no plain fill); at least four
    named steps tick in order and the bar never moves back; the kite
    answers taps; at least three lore lines on a slow load; the title
    follows with no blank frame; the same at 874×402 and 1440×900, and
    through Continue.
12. **Two route legs stall the bot and the player.** The repo's
    play-test bot stalls about 90 s at the Sunken Belfry glide stage,
    and the Gale Road passes through an island and falls short of the
    Crown. Point the Belfry glide marker at the reachable landing,
    advancing only when she lands there; reroute the Gale Road clear
    of the rise.
    *Check:* the bot glides through the Belfry and rides the Gale Road
    to the Crown with no manual placement and no stall over 10 s.
13. **No clean level 1 to victory run exists.** The only full run took
    about ten deaths, five handed tonics and a repaired save. After
    items 1-12, run the zone from a new game to "The winds return"
    with ordinary inputs, earned gear and one unedited save lineage.
    *Check:* a recorded run with no dev grant and no save touched,
    logging the board unlock, the Belfry landing, the Gale Road
    arrival, each Crown phase, deaths and time; it includes a death
    and shrine restart with quest progress kept, and a quit and
    Continue; the record is kept with the room's records.

## Five borrows, ranked

### 1. Fair fights you can read, and an opening that pays off

Lifts M7 4 → 6, M2 5 → 7, A3 6 → 7, A5 6 → 7, G6 6 → 7, and with fix
items 1-2 W1 5 → 7, M6 5 → 7, W9 5 → 6.

**Build.** Make every fight one the player can see coming and win by
playing well, and make the first fifteen minutes end on the board.

- *Two attackers at most.* At most two foes attack the hero at once,
  melee, ranged, projectiles and event adds sharing the same two
  places; the rest circle, posture, reload or hold a ledge. A boss
  and its summons count as one fight with its own rules. On the
  Westgate road and the Orchard Steps (levels 1-3) only one foe
  attacks at a time.
- *Every attack has a tell.* Each attack shows its shape on the ground
  (ring, cone or line) or on the body at least 0.5 s before it lands,
  0.8 s in the level 1-3 band, with a recovery the player can punish.
  Named moves of rares, elites and bosses get a one-line callout with
  a side: "Butterhorn lowers his horns · left". Warning colours and
  shapes stay distinct from the cyan wind.
- *Nothing hits from off screen unannounced.* An attacker winding up
  out of view lights an arc at that edge of the screen.
- *Hits you can see through.* A hit tints the foe's own surface for a
  tenth of a second instead of a white bloom over it; dust and puffs
  thin out so the foe's outline shows in every frame of the hit; each
  ordinary foe flinches on a hit and falls in a short death pose
  before its dust.
- *Every shooter is reachable.* A foe that can hit the hero stands
  where she can reach it on foot in 10 s, or drops to the ground on
  its dive long enough for one swing. Ledge gunners have cover on the
  approach and a marked way into range, or do not fire.
- *Levels read at a glance.* Each nameplate's level box is coloured in
  five steps by its level against hers (grey, green, yellow, orange,
  red). A giver's "!" is yellow at her level, grey well below, and
  shows its level when above, on the giver and on the map. Kills on
  the marked opening route give enough XP to reach level 2 by the
  first hand-in.
- *Death says why.* The death card names what killed her and how to
  avoid it, in one line.
- *The first fifteen minutes end on a ride.* With the windglass fixed,
  the board comes with a sheltered practice takeoff beside Tam's and a
  first guided ride down a cyan wind road to a safe shrine, a set
  piece and a place to stop by minute fifteen.

*How to check:* in three fresh 15-minute runs and one fight on a
Cinder Gull deck, the log never shows more than two foes attacking at
once (one at levels 1-3); 95 % or more of hits taken had a tell on
screen 0.5 s before; every hit from out of view was preceded by an
edge arc; in 20 captured hit frames the target's outline shows in
all; every level box is one of the five colours; the death card names
the killer; each run reaches the board ride by minute 15.

**Source.** Cratefall R3 (M7 7, the only room at 7) builds the cap in:
"at most two outdoor robots attack at once (bosses aside)... never
more than one attacker at level 1", "a red edge arc warns of
off-screen hits" (`cleanroom-cratefall-r3/REVIEW.md`, M7). Signal
Dunes R2 (M7 6, A5 7, near the best) supplies the tells: named moves,
directional callouts ("A jackal gathers to leap · left"), five-band
con-coloured level boxes and a death that names its killer, plus an
opening reached in four tracked steps; its third attacker at minute 3
is why the cap comes from Cratefall. Media:
`~/projects/game-demos/signal-dunes-clean-room/docs/media/hud/target-frame-p.jpg`,
`.../hud/low-health-p.jpg`. Yellow and grey "!" by level: Brasscap R2
(M2 7) in the catalogue.

### 2. Edges that hold and a camera that pulls in

Lifts W10 5 → 7, P4 4 → 6, G4 6 → 7, and with the aim toggle M9
5 → 7.

**Build.** Keep "falling is the danger" for the wild sky, make the
waymarked way fair, and make the camera pull in rather than sit in
things.

- *Rails where the road runs.* Every rope bridge and plank walk on a
  waymarked route through levels 1-4 has hand-ropes and side netting
  the hero cannot be pushed through; knockback on them slides her
  along the bridge, never off. The Storm Crown's fight rim has a wind
  wall (a waist-high curtain of cyan wind) that pushes her back from
  the edge; Harrow's shove stays dangerous inside it. Edges off the
  waymarked road stay open and lethal, wilder the higher you climb.
- *A fair fall before the board.* Until the board is in hand, the war
  fan's soft fall slows any fall from the road band so she can steer
  onto the isle below.
- *A short way back.* A fall into the cloud sea costs, as now, but
  wakes her where the walk back to the spot she fell from takes 45 s
  or less on the main routes (add wind shrines or return gusts where
  it is longer).
- *Roads that lead.* A built way home from the Storm Crown (a
  down-draft or ferry to Kitewick, marked); the windglass marker sends
  her to the nearest good hunting ground, not back across the zone.
- *The camera pulls in.* When a pillar, mast, eave, rope net, wall or
  rock comes between the camera and the hero, the camera slides in
  toward her (or the thing fades) before it is blocked, then eases
  back out. In a locked fight the camera keeps both the hero and her
  target on screen. In first person, a wall closer than a metre nudges
  the view back rather than filling the screen (the Gale Shrine
  included).

*How to check:* in three fresh 15-minute bot runs, no fall from a
railed bridge and at most two falls a run; the median walk back from
a fall is 45 s or less; across a 15-minute run the camera is inside
geometry in under 0.5 % of frames; a full turn by a Kitewick wall, on
a Gull deck and beside a Crown pillar never leaves the camera inside
them; in locked fights hero and target are both on screen in 95 % of
frames; the Crown fight with knockback has no fall over the wind
wall; the way home from the Crown reaches Kitewick without a glide.

**Source.** The outside bar: no room reaches 7 on W10, P4 or G4. The
catalogue's bar for W10 is "a railed or blocked lethal edge wherever a
path runs beside it, no snag on a waymarked route", for P4 "a camera
spring arm that never ends up inside rock... the camera pulls in
rather than clipping through" (Breath of the Wild), and for G4 Wind
Waker's framing with "a fight keeps the foe and the hero in frame"
(`CATALOGUE.md`, W10, P4, G4). Nalati R2 (W10 6) and Signal Dunes R2
(W10 5, P4 5) sit at or near the room best but fail the same way
(cameras in spray, cliffs, ribs and crystal), so neither is the model.
Closest room: Brasscap R2, whose Longrope deck "was crossed end to end
without a fall".

### 3. Kitewick lives, and the sky talks

Lifts M1 4 → 6, A7 4 → 6, U10 4 → 6, M4 6 → 7, and W9 with borrow 1.

**Build.** Turn Kitewick from a set waiting for a click into a town
that goes on without the player, and give the Reach a light chat.

- *Routines.* At least 10 of the 16 named NPCs keep a round of two or
  three posts on a 2-4 minute loop (the sun never moves, so this is a
  work round, not a day): Corwin checks the pennants, then walks to
  the ferry landing when the ferry docks; Ilse fits fan ribs, then
  tests one on the bridge; Tam planes a deck and tests it by the rail;
  the Reeve walks the square. Each one's map pin follows them, and
  their talk prompt, shop and hand-in work at every post.
- *Townsfolk.* 12-20 unnamed folk: kite-flyers on the green, porters
  crossing the rope bridges with bundles, children chasing a kite,
  travellers who leave and arrive on the ferry.
- *Reactions.* Townsfolk look up and point when the merchant balloon
  arrives and a few walk toward it; they wave when Old Mossback
  passes; they run indoors and shutters close when the Kite Raid
  starts; a nearby NPC says one line when she levels up.
- *Talk that differs.* Three delivery sets: shop talk (holds up the
  goods), quest turn-in (hands over the reward, a small celebration)
  and chatter (shrug, point, lean).
- *Other sky-farers.* 4-6 named adventurers with a level and a calling
  ("Pell Ashwing, 7, Fan-dancer") seen about the Reach: on the
  ferries, hunting goats on Goatfell, reading the bounty board, at the
  balloon. A "Sky-farers about" list shows each one's level and what
  they are doing now.
- *The Kite Post.* Chat is one icon with an unread badge, never a
  standing box. Opening it shows a channel where sky-farers and
  townsfolk talk about what is happening: the balloon sighted, a raid
  coming, grats on a level, a rare seen on the Heights. About one line
  every 45-90 s while something is going on, quiet otherwise. Four to
  six one-tap replies ("Where's the balloon?", "Any work?", "Need a
  hand?", "Grats!") each answer with something useful: a map pin, a
  bounty, a sky-farer joining her for one fight.
- *Selling in bulk.* The shop sells a stack in one tap, has a "sell
  junk" button for ordinary drops, and buys back the last few sales,
  with purse and bag updating together.

*How to check:* stand five minutes in Kitewick's square: at least 10
named NPCs change post and at least 12 townsfolk move; trigger the
balloon, a Mossback pass and the Kite Raid: each draws its reaction;
in a fresh 15-minute run the Kite Post gets at least 8 lines tied to
events, its badge appears and clears, and one reply sets a map pin;
sell a stack of horns and buy one back in three taps.

**Source.** Signal Dunes R2 is at or near the best on all these rows
(M1 7, A7 7, U10 7, M4 8): walkers moving between jobs, travellers on
routes who respond or join, talk gestures, chat as an unread badge
opening a channel with six one-tap replies (one gave a useful pin),
and a shop that sells, buys back and compares in a tap
(`cleanroom-signal-dunes-r2/REVIEW.md`, M1, A7, U10). Media:
`~/projects/game-demos/signal-dunes-clean-room/docs/media/features/market-life-p.jpg`,
`.../hud/pause-p.jpg`. The named adventurers with a level and a
current doing come from Driftwood R2 (M1 8), whose "Crew nearby" list
Signal Dunes lacks.

### 4. A quiet HUD

Lifts U3 4 → 6, U5 6 → 7, U6 6 → 7, U11 6 → 7; the phone layout's
notes too (U4 stays unscored until a real phone).

**Build.** At rest the screen belongs to the sky.

- *At rest:* the menu glyph, the minimap, one tracker line with its
  leg ("Gust vent to Goatfell"), the waypoint, and the thumb buttons
  on touch. Health and stamina appear when hurt, when stamina is used
  or in a fight, and fade 3 s after they are full and the fight is
  over. Marks, level and XP show when they change, then fade.
- *One toast slot.* One line at a time at the edge, about 2.5 s each,
  queued, never stacked; hints use the same slot and stay 4 s; the
  rest goes to the log.
- *The middle stays clear.* Nothing is drawn in the middle of the
  screen (30-70 % of the width, 22-75 % of the height) but prompts,
  damage numbers, the crosshair and the waypoint. Level-up, discovery
  and happening cards are a one-line banner at the top.
- *Happenings share the tracker.* A happening the player follows takes
  over the tracker line with its countdown, then hands it back; it
  never stacks a card under it.
- *Fights show only the fight.* In a boss or elite fight the screen
  shows the boss bar, health and the thumbs.
- *Buttons never move.* Each thumb button keeps one place per
  orientation through travel, fight, aim and board; a context changes
  the icon in place rather than adding a button that shifts the rest;
  an empty tonic hides. At most seven fight buttons, the main one
  about 18 % of landscape height, the rest at least 44 pt, all inside
  the safe area.
- *Desktop is a full MMO HUD.* A keyed action bar, a target frame with
  the foe's health and con colour, a compact log and the same route
  line.
- *A minimap you can place in height.* Distinct icons for givers,
  turn-ins, shrines and the destination; a chevron up or down on any
  marker above or below her shelf.
- *Taught once.* The jump-strike, the board and ranged aim are each
  taught once, at the moment of need, in the wording of the input in
  use.

*How to check:* a screenshot audit of 30 frames (exploring, town,
fight, boss, happening, board, aim) in portrait, landscape and
desktop: nothing but the allowed items in the middle box; never more
than one toast; health hidden in at least 90 % of out-of-combat
frames at full health; every thumb button's centre within 2 px of its
place across contexts in each orientation; a discovery, a level-up and
a happening in quick succession show one toast and one tracker line;
desktop shows a target frame with con colour in every fight frame;
every minimap marker on another shelf carries a chevron.

**Source.** Mossgate R3 (U3 7, the only room at 7): "At rest only the
book, tracker, minimap and thumbs; HP and the large tracker fade in
quiet legs and HP comes up in combat; an event can take over the
next-step slot" (`cleanroom-mossgate-r3/REVIEW.md`, U3). Media:
`~/projects/game-demos/mossgate-clean-room/docs/media/hud/exploring-p.jpg`.
Signal Dunes R2 (U3 6, U5 8) supplies the desktop arrangement: "a
full action bar with key labels... a log and a target frame with con
level" (catalogue U5); avoid its miss, callouts and cards filling the
middle in fights. Fixed, reachable thumbs come from the catalogue's
phone HUD outside bar (U4).

### 5. Props and figures that hold up close

Lifts P1 6 → 7, G2 6 → 7, A1 6 → 7, A4 6 → 7, A6 6 → 7, and with fix
item 10 P2 6 → 7.

**Build.** Finish what the player touches, aims past and talks to.

- *Four props rebuilt.* The balloon basket gets a woven rim and an
  obvious gate (and clears Bartleby's approach); the glow-bridge
  pylons braced sockets and lashings; the Storm Crown's pillars
  wind-cut stone courses; the pump crossbow readable bellows, stock and
  joinery. Kitewick's house walls and roofs at arm's length from the
  lanes get timber framing, lashings and shingles. Rope, worked pink
  stone and sailcloth stay at one scale through the bands.
- *Gear on the hero.* At least three outfit stages earned across
  levels 1-12 (for example a flight vest with the board, a padded
  storm coat for the Heights), shown on her in play, in the character
  screen and in close-up, not only on the held item.
- *Foes by outline.* The kite-pirate Deckhand, Powder Monkey and Gull
  Gunner each get a distinct outline through stance, build and kit,
  not one shared body; each rare gets a shape change, not only a
  tint; wisps get a readable shape inside their glow at combat
  distance.
- *Townsfolk you can tell apart.* At least four body builds across the
  16 named NPCs, each showing their trade in clothes and a tool (Tam's
  plane and wax, Ilse's fan ribs, Corwin's pennant pole), with faces
  (brows, mouth) that hold up in the talk close-up.

*How to check:* inspect all four props from the path and from the
reverse side; in ordinary portrait play identify the three pirates
without nameplates; hero captures at levels 1, 6 and 12 show three
outfits; a lineup of the 16 named NPCs has at least four builds and
names each one's trade with plates hidden.

**Source.** Signal Dunes R2 is at the best on every row here (A1 8, A4
8, A6 7, G2 7, P1 7): "new garb, pauldrons, the maul and the loaned
long gun all show on the playing model"; golems, the Singer, the
Cantor and Rusk "all read as distinct silhouettes"; purpose-built work
props in the hub (catalogue A1, A4). Media:
`~/projects/game-demos/signal-dunes-clean-room/docs/media/combat/captain-rusk-p.jpg`,
`.../features/waterseller-p.jpg`. Cratefall R3 (A4 8) adds "every
family has its own silhouette and story". NPC close-ups: Brasscap R2
(A6 7), "Fitch's apron and Kessler's hat and porch posture name their
roles before the plate does", media
`~/projects/game-demos/brasscap-clean-room/docs/media/hud/talk-p.jpg`.

## Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; the rest keep the review's score.

| Id  | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G2  |   6 |     7 | Four props rebuilt; close walls dressed     |
| G4  |   6 |     7 | Camera pulls in; fight keeps both in frame  |
| G6  |   6 |     7 | Hits no longer white out the target         |
| W1  |   5 |     7 | Windglass, Butterhorn, one-at-a-time, rails |
| W5  |   6 |     7 | Boss held: no happenings, no reset, tuned   |
| W9  |   5 |     6 | No windglass grind; board ride; town life   |
| W10 |   5 |     7 | Railed road, short way back, roads lead     |
| M1  |   4 |     6 | Routines, townsfolk, sky-farers, Kite Post  |
| M2  |   5 |     7 | Con colours, "!" by level, kill XP          |
| M4  |   6 |     7 | Chat, tracker kept, stack sale, quest-safe  |
| M6  |   5 |     7 | First session ends on the board ride        |
| M7  |   4 |     6 | Two-attacker cap, tells, reachable shooters |
| M9  |   5 |     7 | Right-click toggle; camera out of walls     |
| M12 |   5 |     6 | Opening and finale no longer wear you out   |
| A1  |   6 |     7 | Three outfits on the body; glaive clears    |
| A3  |   6 |     7 | Readable hits, flinches, death poses        |
| A4  |   6 |     7 | Pirates by outline; rares by shape          |
| A5  |   6 |     7 | Named tells, silhouettes kept               |
| A6  |   6 |     7 | Four builds, trades in kit, faces           |
| A7  |   4 |     6 | Routines, reactions, three talk sets        |
| U2  |   0 |     7 | Picture, toy, lore, named steps             |
| U3  |   4 |     6 | Quiet at rest, clear middle, one toast      |
| U5  |   6 |     7 | Target frame with con, log, keyed bar       |
| U6  |   6 |     7 | Distinct icons; height chevrons             |
| U10 |   4 |     6 | Kite Post icon, badge, replies; stack sale  |
| U11 |   6 |     7 | Hints in one slot, taught once; Oda fits    |
| P1  |   6 |     7 | Block props replaced; boot has a screen     |
| P2  |   6 |     7 | Clipping fixed; no whiteout flashes         |
| P4  |   4 |     6 | Seam, snags, clipping, camera, knockback    |
| P5  |   5 |     7 | Save fix landed; windglass and bot stall    |
| P7  |   4 |     7 | A recorded clean level 1 to victory run     |

| Category                 | Now  | After |
|--------------------------|-----:|------:|
| G Graphics               | 6.33 |  6.83 |
| W Zone, content, world   | 6.50 |  7.00 |
| M Good and fun MMO       | 5.50 |  6.50 |
| A Animated, detailed     | 5.88 |  6.75 |
| U UI and HUD             | 5.50 |  6.90 |
| P Polished, no slop      | 5.33 |  6.83 |
| **Overall**              | 5.84 |  6.80 |

Honest reading: W reaches 7; the rest land between 6.5 and 6.9. P7 at
7 rests on the clean run being recorded; without it P7 is 6 and P
6.67. W10 at 7 would beat every room and rests on the rails and the
short way back holding in bot runs. M stays lowest because M11 (4, no
weather or return clock) is untouched and M1, M7 and M12 move only
partway. U4 and P6 stay `?` until a real iPhone.

## Not this round

- **A wind watch and return reasons (M11 4).** A gale front on a
  clock that folds the pennants, opens a side landing and brings a
  patrol, with rotating bounties and raid medals after Harrow; the
  next borrow for M.
- **The final boss as a chase (W5, M12).** Harrow fleeing so phase two
  is a board run through updrafts ending in a plunge; W is already the
  strongest category.
- **One warm pink grade in every band (G5, G3).** Bands differ by
  props more than light or palette; band dressing and grade next.
- **Halftone dither** on near occluders and stippled ground (G1, P2).
- **Slopes halve run speed;** feet light on rock; no hard-stop pose
  (M8, A2).
- **A late upgrade at Tam's and a thin long sink;** the balloon's
  "rare goods" is one tonic (M5, W11).
- **Secrets are tallies** found only with a position readout (W8).
- **Bag and character screen:** a 40-slot empty grid, no paper doll
  (U8, already 7).
- **Phone budget:** 1.9 M triangles and 420 draw calls at Goatfell;
  real iPhone pacing and heat unmeasured (P6).
- **New arenas, real multiplayer or open chat:** the Gull and the
  Rootvault are enough combat spaces; the Kite Post fits a solo zone.

## Where the drafts differed

- **Loading screen: fix item, not a borrow.** Opus made it borrow 3
  and pointed a fix item at it; Codex made it a fix item. U2 is 0, so
  the writer rules put it in fix first, where it now carries the full
  shape (picture, toy, lore, named steps). That freed a borrow slot.
- **Edges and camera: kept as a borrow (Opus).** Codex had rails,
  the Crown rim catch and the camera pull-in as fix items 2, 4 and 7.
  They are a build to the catalogue's outside bar (W10, P4, G4 all
  under 7 everywhere), not a repair of one broken thing, so they stay
  borrow 2; the review-named breaks (Butterhorn, the seam, the fall
  reset, the toggle) stay fix items.
- **Attack cap: borrow, not a fix item.** Codex's fix item 3 (shared
  two-attacker budget, reachable gunners) is the core of borrow 1;
  the review lists it as a top gap, not in its fix first.
- **Props and figures: kept from Codex, trimmed.** Codex's borrow 5
  claimed eleven rows; kept the four props, outfits on the hero,
  pirate outlines and NPC builds (A1, A4, A6, P1, G2), which lift A
  and P, the weak categories. Band grade and dressing (G5) and
  starts and stops (A2) went to Not this round; attack poses and hit
  effects (A3, A5, G6) were already in borrow 1.
- **Crown chase: dropped (Codex borrow 2).** It lifts W5 and M12, but
  W is the strongest category and the fix items (no reset, required
  locks, a tuned phase one, no happenings) already lift both; Opus
  also had it under Not this round.
- **Wind watch and late upgrade: dropped (inside Codex borrow 3).**
  M11 is a real gap, but borrow 3 was already the largest; the stack
  sale and buyback from the same borrow were kept (U10's "one item per
  tap").
- **Opening pacing: joined into borrow 1 (Codex).** The practice
  takeoff, the board ride by minute fifteen and kill XP to level 2 by
  the first hand-in.
- **HUD: joined.** Opus's quiet-HUD rules plus Codex's desktop target
  frame with con colour (U5), minimap icons with height chevrons (U6),
  fixed thumb sizes and taught-once hints.
- **Fix items joined:** the windglass step (Codex's direct grant over
  the cloud sea and Orchard shelf, Opus's dive window, Oda's advice and
  timing check); the finale (Codex's lock-by-lock advance with Opus's
  phase-one band); snags (both lists); the tracker (Codex's
  after-fall leg and "Talk" clearing). New item 12 (Belfry glide and
  Gale Road) joins Codex's snag item and Opus's road and bot notes.
  Codex's uphill footfalls went to Not this round (A2, not broken).
  No item was dropped for lack of review support.
- **Projection.** Recomputed for this five: 6.80, between Opus's 6.64
  (no props borrow) and Codex's 6.98 (which also counted the chase and
  the wind watch, and lifted U3, U10 and M7 by three).

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "merged",
 "review_sha": "7dfbbcf8ca594e8c840821921ae095557d98b773",
 "fix_first": ["Windglass step finishable, board by 12 min",
               "Opening route: Butterhorn moved, one-at-a-time, bridges",
               "Storm Crown floor seam",
               "No happenings during boss or elite fights",
               "A fall off the Crown keeps the boss phase",
               "Free Zephra required; phase one tuned",
               "Desktop right-click aim toggles",
               "Tracker keeps the main quest and matches the journal",
               "No quest items in the sell list",
               "Basket, stall, NPC, glaive and pillar-top snags",
               "A loading screen (U2 0)",
               "Belfry glide and Gale Road legs",
               "Clean level 1 to victory run"],
 "borrows": [{"title": "Fair fights you can read, and an opening that pays off",
              "criteria": ["M7", "M2", "A3", "A5", "G6", "W1", "M6", "W9"],
              "source": "Cratefall R3 (cap) and Signal Dunes R2 (tells)"},
             {"title": "Edges that hold and a camera that pulls in",
              "criteria": ["W10", "P4", "G4", "M9"],
              "source": "outside"},
             {"title": "Kitewick lives, and the sky talks",
              "criteria": ["M1", "A7", "U10", "M4"],
              "source": "Signal Dunes R2 (with Driftwood R2's crew list)"},
             {"title": "A quiet HUD",
              "criteria": ["U3", "U5", "U6", "U11"],
              "source": "Mossgate R3 and Signal Dunes R2"},
             {"title": "Props and figures that hold up close",
              "criteria": ["P1", "G2", "A1", "A4", "A6", "P2"],
              "source": "Signal Dunes R2 (with Cratefall R3, Brasscap R2)"}],
 "projected": {"G": 6.83, "W": 7.0, "M": 6.5, "A": 6.75, "U": 6.9,
               "P": 6.83}}
```
