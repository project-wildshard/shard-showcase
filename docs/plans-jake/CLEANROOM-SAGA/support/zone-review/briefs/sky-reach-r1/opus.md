# Sky Reach, round 1 brief (opus draft)

> Written by: Claude (Opus 5.5), blind, for the brief merger.

- **Room:** Sky Reach (clean room), slug `sky-reach`
- **Review:** the merged round-1 review, room SHA
  `7dfbbcf8ca594e8c840821921ae095557d98b773` (the room's code has not
  changed since; only media and docs commits follow it)
- **Scores:** overall 5.8 (5.84). G 6.3, W 6.5, M 5.5, A 5.9, U 5.5,
  P 5.3 (U4 and P6 `?`)
- **Weakest categories:** P 5.3, then M 5.5 and U 5.5, then A 5.9.
  Lowest rows: U2 0; M1, M7, M11, A7, U3, U10, P4, P7 at 4.
- **Author:** opus
- **Date:** 2026-12-05

The room's strength is its traversal and its sky: the board, wind
rivers, vents, the dive and catch, and riding Old Mossback. Its whole
problem is that a fresh player rarely gets there: the first fifteen
minutes are hostile and end on a grind, the edges punish, fights can't
be read, the town stands still and the HUD is busy. The fix-first list
clears the broken parts; the five borrows rebuild the opening around
the board, make fights fair and readable, make the edges and camera
hold, wake Kitewick up, and quiet the HUD.

## 1. Fix first

Everything here is broken or unfair today. Do all of it before any new
work, and check each one on a fresh save with no dev help.

1. **There is no loading screen.** A cold open shows a flat peach page
   for the whole load, with no art, no progress and nothing to read,
   until the title appears. Build a real loading card: a painted view
   of a Reach landmark (Kitewick under the overhanging isle, or Old
   Mossback over the cloud sea) in the game's own palette, the Sky
   Reach name, one lore line, a rotating tip (at least 6, one every
   4 s, in player words), and a progress bar with 3 to 5 named stages
   in the zone's voice ("Raising the islands", "Stringing the bridges",
   "Waking the wind"). The card hands straight into the title camera.
   **Check:** on a throttled cold load the card is up within 0.3 s of
   first paint and stays until the title; no frame shows the bare peach
   fill for longer than 0.3 s; the bar moves through every stage.

2. **The windglass step stalls, and it gates the board.** Gathering 5
   windglass from flyers ended at 2 of 5 after about 15 minutes in
   every run seen: a fan-and-glaive player at level 2 can barely reach
   the flyers, and many die over the void and drop their shard into
   it. Make every windglass reachable: a shard from a flyer killed over
   open sky drifts on the wind to the nearest ground (or straight to
   the player within 15 m), the drop rate is high enough that 5 come
   from at most 8 kills, and some windglass also sits on the ground in
   the hunting area as glinting pickups. At the step's start, one hint
   teaches how to hit a flyer (a jump strike, or the fan's gust to
   bring it down). The marker points to the nearest good hunting
   ground, not back across the sky. **Check:** three fresh runs (by
   hand or the bot) finish the step in 5 minutes or less each, from
   the moment it is given, with no dev grants.

3. **The first road kills a level-1 hero.** Four Cragrams wait at the
   Westgate gate, Zephyrlings blow a level-1 hero off the first
   exposed rope bridge, and every run seen fell and died before
   Kitewick (one death at 3:13). On the road isles between Westgate and
   Kitewick, only one foe attacks at a time, no pack is larger than
   two, and no flyer patrols the first two rope bridges. **Check:** a
   careless attack-only bot, five fresh runs from Begin to Kitewick:
   no deaths, no falls from a bridge, never more than one attacker at
   once.

4. **An elite waits on the level-2 route.** Old Butterhorn (an elite,
   level 4) stands at the Goatfell landing of the Kitewick gust vent,
   on the main quest's route, and kills a level-2 player who follows
   the marker. Move him at least 40 m off the marked route to a place
   the player chooses to go (a ledge with its own approach), and keep
   the vent's landing clear of foes for 20 m. **Check:** a fresh
   level-2 hero following the marker rides the vent, lands, and
   reaches the next step without being attacked.

5. **A save on Old Mossback loads below the world.** Saving on the
   whale's moving shrine and loading later dropped the hero under the
   world (in a dive) and charged a fall fee before it recovered. A
   save made on anything that moves (Mossback, the ferry, the Cinder
   Gull) restores the hero on that thing at its current position, or
   at the nearest fixed shrine if that fails, and never charges a fee.
   **Check:** save on Mossback's back and reload five times at
   different moments of his route; each time the hero stands on solid
   ground with her marks unchanged.

6. **A floor seam on the Storm Crown stops a straight walk.** A
   flat-looking seam on the way to the Windheart stops the hero, feet
   still running, until she jumps. **Check:** walk straight across
   the Crown's arena from each of its entries and in eight compass
   directions through its centre; nothing stops a walk.

7. **A fall off the Crown resets the whole final fight, and phase one
   drags.** The Crown has no rim, so one knock-back off it resets
   Captain Vane Harrow to full and costs the long climb back; his first
   phase still had 9,066 of 9,438 health after a full exchange. Give
   the arena a rim the hero can't be pushed over (a low wall, a rope
   rail or a wind curtain that throws her back once), keep the fight's
   state if she does fall (she returns to the arena edge in one
   updraft, Harrow keeps his damage), and tune phase one to end in
   60 to 90 s for a level-12 player with the shop's best gear.
   **Check:** a bot at level 12 takes phase one in 60 to 90 s; a
   forced fall returns the hero to the arena within 15 s with the boss
   bar unchanged.

8. **"Free Zephra" is tagged optional but gates the boss.** When Harrow
   withdraws, shooting Zephra's three chain-locks is listed as
   optional, yet he stays untargetable until it is done. Make it the
   required current step, named in the tracker the moment he
   withdraws. **Check:** at the withdraw, the tracker's top line is
   the chain-lock step with a 0/3 count, and no "optional" tag shows.

9. **Happenings start during a boss fight.** Mossback Sings fired
   during the Harrow fight and put its card in the middle of the
   screen. No happening starts while a boss or elite fight is live; a
   due one waits until 30 s after the fight ends. **Check:** start
   every boss fight with each happening due; none starts until the
   fight is over.

10. **Desktop right-click aim is a hold.** Releasing the right button
    drops the sights. Make right-click a toggle by default: one click
    raises the crossbow into first person and the sights stay up; the
    next click lowers them. Keep hold as a setting. **Check:** on
    desktop, click once and release: still aimed after 5 s; click
    again: back to third person; the setting switches to hold.

11. **Accepting a side quest drops the main quest from the tracker.**
    The main step vanishes until it is re-tracked in the journal, and
    once the tracker's count disagreed with the journal ("0/5" against
    "2/4" steps). The main quest's step always holds the tracker's top
    line; a side quest shows under it only when tracked, and the
    tracker's count always matches the journal. **Check:** accept
    three side quests in a row; the main step stays on top and every
    count matches the journal.

12. **The merchant balloon's basket blocks the approach.** Bartleby
    can only be reached from the side. **Check:** walk from Kitewick's
    dock along the marker; the talk prompt appears without a sidestep
    or a snag.

13. **The shop offers quest windglass for sale.** Selling it would undo
    quest progress. Quest items never appear in a sell list. **Check:**
    with windglass in the bag, it is absent from every shop's Sell tab.

14. **No clean run from level 1 to victory exists, and the bot stalls
    at the Sunken Belfry glide.** The only full run died about ten
    times, needed five handed-out tonics and one hand-repaired save.
    Fix the Belfry glide stage so a player and the bot pass it, then
    play a new game to the victory card with no dev grants and no save
    repairs. **Check:** one recorded run, new game to "The winds
    return", zero dev grants, zero save edits, with its death count
    and time written down; any place it needed more than two tries is
    a balance fix before you finish.

## 2. Five borrows

Ranked by how much each lifts the weakest categories (P, M, U) and the
W and M rows. Build text stands alone; Source is for the merger.

### Borrow 1. The sky in your hands by minute six

**Lifts:** W1 5 → 7, W9 5 → 7, M6 5 → 7, M12 5 → 6.

**Build:** Re-pace the first fifteen minutes around the zone's
promise, so that flight comes early and the session ends on a payoff.
The shape: a set piece in the first minute, another around minutes 5
to 7 and a third around minutes 10 to 13; something new to see or hear
every 20 to 40 s along the marked route; and a payoff at the end.

- **First minute: the wind is a road.** Before the first fight, Oda
  sends the hero over one short gap on a warm updraft with the war
  fan's gust (the fan "moves you too"), so the first thing she does is
  fly a little, with the cloud sea far below.
- **The board by minute six.** At the first hand-in in Kitewick, Tam
  lends a scuffed loaner board that rides wind rivers and updrafts at
  once. Ride it out on the Kite Run. The windglass hunt then becomes
  what tunes the board to carry her on glow bridges, so the glow
  bridges still gate the wider sky, but the player has the zone's
  signature in hand before she is asked to grind for anything.
- **Second set piece: catch the whale.** The first Mossback Sings is
  not left to chance: it starts within three minutes of the first
  board ride, with Old Mossback passing close behind Kitewick, so a
  fresh player can catch him and ride him before minute 13.
- **Notices on the road.** Fill the Westgate to Kitewick to Goatfell
  route with small, new things at 20 to 40 s intervals: a kite flock
  crossing, the ferry's horn, a glinting chime on a side rock, a fisher
  waving from a rim, a place banner, the balloon seen far off.
- **End on a payoff.** By 15 minutes the session reaches a hand-in, a
  level or a new verb (the glow-bridge tune, the first glow bridge to
  Lanternwood), never the middle of a hunt.

**Check:** three fresh runs by hand on a portrait phone screen, timed
on the game clock: the first board ride comes at 6:00 or sooner; the
median gap between new things is 40 s or less, with no gap over 90 s;
at least three set pieces happen by 15:00; each run ends at 15:00 or
sooner on a hand-in, a level or a new verb; no more than one death in
the first five minutes.

**Source:** Mossgate R2, W9 8 and W12 8 (with Cratefall R3, W1 7 and
M6 7). Mossgate puts its signature verb in the hand in the first
minute (carry a flame, light the braziers, the Hollow wakes at 0:59)
and paces set pieces every 3 to 4 minutes: "Opus logged 27 notices in
15 minutes (one per 33 s) ... Codex logged 38 notices (median gap 19
s), 41 interactions and 4 set pieces (the Hollow waking at 0:59, the
Millrace at 5:08, the meadow's four-light reveal at 7:59, Burrbeard at
11:10)". Cratefall's first job "is clear and pays at once" and "both
15-minute sessions ended on a payoff". Media:
`/Users/raynos/projects/game-demos/mossgate-clean-room/docs/media/clips/README.md`
(the brazier clip: "Carry a flame and light the land awake").

### Borrow 2. Fights you can read before they hit

**Lifts:** M7 4 → 6, M2 5 → 7, G6 6 → 7, A3 6 → 7.

**Build:** Make every fight fair and readable, and let the player
judge a foe before she pulls it.

- **Two attackers at most.** No more than two foes attack the hero at
  once, counting melee and ranged together; the rest circle, posture
  or hang back out of range until a slot frees. On the road isles
  (levels 1 to 3) the cap is one. Bosses' adds count against the cap;
  the boss does not.
- **Warnings from off screen.** When a foe outside the view or behind
  the hero starts a wind-up, a red arc shows on the screen's edge in
  its direction for the whole wind-up.
- **Every attack has a tell.** Each wind-up lasts at least 0.5 s with a
  ground shape. An attack that can knock the hero off an edge gets its
  own shape and colour (a pale gust cone) and at least 0.8 s, so she
  can see which hits are lethal near a drop.
- **No shots from out of reach.** A ranged foe on a ledge the hero
  can't reach either glides down to fight after 5 s, or stands where
  the crossbow can answer it and the player already has one.
- **Hits you can see through.** Replace the white bloom on a hit with
  a short tint on the foe's rim (80 ms or less) and a squash; the
  foe's silhouette stays readable on every frame of a hit; death dust
  lasts 0.4 s or less and stays below the body's mid-height.
- **Con colours and levelled givers.** Nameplate levels take a colour
  by the gap to the hero's level: grey (3 or more below), green (1 or 2
  below), yellow (even), orange (1 or 2 above), red (3 or more above).
  A quest giver's "!" is yellow when the quest suits her level and
  grey when it is well below it, on the map, the minimap and over the
  giver's head; a quest above her level shows its level and is not
  offered yet.

**Check:** a bot logs the number of foes attacking at once through 20
fights across all four altitude bands: never more than two, never more
than one at levels 1 to 3. In ten captured hits on different foes, the
foe's outline is visible in every frame. A level-2 hero sees Old
Butterhorn's plate in orange or red. The map shows grey and yellow "!"
for the same level-5 hero.

**Source:** Cratefall R3, M7 7 (the only zone at 7): "the game lets
one band-1 camp robot and at most two outdoor robots attack at once
(bosses aside), and this merge measured never more than one attacker
at level 1. Orange and red ground rings telegraph attacks, a red edge
arc warns of off-screen hits". Its telegraph rule: "Red floor shapes
mean leave; each attack has its own wind-up pose; the shortest is
0.5 s" (`/Users/raynos/projects/game-demos/showcase-zone-clean-room/docs/media/combat/README.md`,
"A telegraph: red means leave"). Con colours and "!" by level from
Brasscap R2, M2 7: "plates show each foe's level with con colours, the
minimap and map show yellow '!' givers and '?' turn-ins", and Mossgate
R2, M2 7: "level-gated quests are greyed with 'Level 5'".

### Borrow 3. Edges that hold and a camera that stays out of the wall

**Lifts:** P4 4 → 6, W10 5 → 6, G4 6 → 7, M9 5 → 7 (with the
right-click toggle in the fix-first list).

**Build:** Falling stays the danger where the player chooses it, never
where she is just following the road, and the camera never hides the
fight inside the scenery.

- **Hand-lines and rims.** Every rope bridge on a marked route gets
  side ropes at hip height that stop a knock-back (a jump can still
  clear them). Every fighting floor at an edge (shrine arenas, the
  Crown, the Cinder Gull's decks, Rootvault galleries) gets a low wall,
  a rope rail or a cyan wind curtain that throws the hero back once.
  Off the marked routes the edges stay open.
- **A quick way back.** After a fall from the marked route, the hero
  can be back at the spot she fell from in 60 s or less: each wind
  shrine she respawns at has an updraft or gust vent back up to its
  own island's road.
- **No snags.** Along every marked route the hero slides along props
  instead of stopping: stalls, crates, the balloon basket, fences and
  bridge posts get smooth collision. NPCs nudge her aside instead of
  overlapping her, and foes never stand on pillar tops.
- **The camera pulls in, never through.** The follow camera pulls in
  before a wall, pillar or eave rather than sitting inside it, and
  thin things between it and the hero (masts, nets, posts, lanterns)
  fade to see-through. In a fight it keeps the hero and her current
  target both in frame.
- **Clear routes.** A marked way home from the Storm Crown (a
  down-river or a glide chain to the Gale Heights shrine), and the Gale
  Road's wind river clear of the meadow island it now passes through.

**Check:** the bot walks every main-quest leg with no stop against
geometry longer than 1 s. On six rope bridges, ten forced knock-backs
each toward the drop never push the hero off. After a fall from any
marked route the walk back takes 60 s or less. Fifty frames sampled
from fights in Kitewick, on the Cinder Gull and on the Crown: no frame
has the camera inside geometry or a near object over more than a
quarter of the frame, and the target is in frame in every one.

**Source:** the outside bar, as no zone does this well (best 6). For
built well: "a railed or blocked lethal edge wherever a path runs
beside it, no snag on a waymarked route". For physics: "a camera
spring arm that never ends up inside rock ... the camera pulls in
rather than clipping through" (Breath of the Wild). For composition:
"the play camera never sits inside a wall, porch or tent; a fight
keeps the foe and the hero in frame". Closest today, Brasscap R2, W10
6: "the Longrope deck was crossed end to end without a fall, and the
Lazy K hitching post took a fresh character home"; and Cratefall R3,
W10 6: "the outpost mast makes a return to town immediate". The
right-click toggle default is Pine Hollow R2, M9 8: "Right-click
toggles the sights by default (hold is a setting)".

### Borrow 4. Kitewick wakes up

**Lifts:** M1 4 → 6, A7 4 → 6, U10 4 → 6, M4 6 → 7.

**Build:** Make Kitewick a town that goes on without the player, with
other sky-farers in the sky, and a light chat to hear them by.

- **Routines.** Every Kitewick NPC (the Reeve, Tam, Ilse, Ora, Dell,
  Wick, Corwin and the rest) walks a loop of 2 or 3 stops on a cycle
  of about ten minutes: Ilse tests a fan at the rim, Tam carries a
  finished board to the dock, Corwin meets the ferry when it docks,
  Maren walks the square. A giver with something for the player is
  back at her post when the player comes near, so the marker never
  chases her. Each has an idle, a talk and at least one reaction:
  cheering a level, ducking as the balloon passes low, turning to
  watch Old Mossback when he sings.
- **Townsfolk.** Six to ten Kitewick folk who give no quests: kite
  flyers on the rim, children chasing a kite, porters with crates, a
  fisher with a line over the edge. Each says a one-liner when passed.
- **Sky-farers.** Four to six named sky-farers with a level and a
  title (for example "level 7, Twice Fallen") ride boards on the wind
  rivers, fight on the road isles and turn up at happenings (the Kite
  Raid, the balloon, Mossback Sings). They never take the player's
  kills or loot.
- **Light chat.** A chat icon with a count badge, never an open
  window. It opens a sheet of the sky-farers' lines, which react to
  what happens (a happening starting, a rare spotted, the player's
  level, Harrow beaten), four to six quick replies and three emotes
  (wave, cheer, bow). No typing.

**Check:** watched for ten minutes from Kitewick square, at least six
NPCs are seen in two or more places, and at least six townsfolk are
in the village. In a fifteen-minute play session at least three named
sky-farers are seen, two of them at a happening. The chat badge counts
new lines; every happening posts at least one line; a quick reply gets
an answer within 5 s.

**Source:** Cratefall R3, M1 7 and U10 7: "Simulated adventurers chat
about what is happening, turn up at the supply drop by name ... and
answer quick replies", and "Chat is an icon with a count badge on the
phone, opening to channels with quick replies and emotes"; media
`/Users/raynos/projects/game-demos/showcase-zone-clean-room/docs/media/features/adventurers-p.jpg`
and `zone-chat-p.jpg` beside it ("Other adventurers fight, travel and
chat in the open world as ambient life; they never join the player's
party or touch their fights or loot"). Mossgate R2, M1 7: "Named
adventurers with levels ... cross the yard and thicket, bark overhead
and react in chat to the braziers you lit"; U10 7: "a badge opens a
readable sheet of six quick replies". NPC routines are the outside
bar for A7 (no zone above 6): "NPCs on routines (open the shop, walk
to the well ...), an idle and a talk loop each, and a few ambient
townsfolk who aren't quest givers". Closest, Brasscap R2, A7 6:
"Townsfolk walk, chat in poses and move about town on routines", with
its trap: "Larkin walked off between visits so the waypoint chased
her" (hence the back-at-post rule).

### Borrow 5. A HUD that stays quiet

**Lifts:** U3 4 → 6, U11 6 → 7.

**Build:** At rest the screen shows the sky, the tracker, the minimap
and the thumbs; everything else appears when it changes and fades when
it doesn't.

- **Health only when it matters.** Health and stamina show in a fight,
  when hurt, or while stamina is spent, and fade 3 s after they are
  full and the fight ends.
- **One notice at a time.** One notice lane high on the screen (above
  the top fifth) shows one thing at a time for 2.5 s: level, place,
  quest complete, a happening starting. Others queue. Loot lines go to
  a small feed at most two lines deep, away from the centre.
- **Happenings become a chip.** A live happening is a single chip under
  the minimap with its name and timer; its start line goes through the
  notice lane. No happening card in the middle of the screen.
- **The middle belongs to the game.** Between 30 and 70 % of the width
  and 22 and 75 % of the height, show only prompts, damage numbers,
  the crosshair and the waypoint. The Talk prompt hides during a
  fight.
- **Thumb buttons never move.** Board, swap, boost and aim fill their
  own fixed slots; a new or context button takes its own slot and
  never shifts the others. A tonic slot with none left hides.
- **Hints once.** Each hint shows once, at the moment of need, in the
  notice lane for 4 s, and is remembered so it never repeats. The
  tracker's text gets a soft backing so it reads over bright sky.

**Check:** a capture while exploring at rest shows only the tracker,
the minimap, the stick and the thumb cluster. Ten staged busy moments
(a level mid-fight, a discovery and a happening at once, loot from a
pack) never show more than one notice, and nothing but the allowed
items in the centre box. The thumb buttons sit at the same pixels on
foot, in a fight, on the board and aiming. Each hint appears once in
a full fifteen-minute run.

**Source:** the outside bar, as no zone does this well (best 6): Jake's
HUD rulings, "nothing permanent and busy, one chip under the minimap
that an activity takes over, one toast slot for 2.5 s, HP only in
combat, chat as an icon with a badge, and right-thumb buttons that
never move". Closest today, Cratefall R3, U3 6: "HP is hidden until a
fight brings the target ... chat collapses to a badge", and its media
`/Users/raynos/projects/game-demos/showcase-zone-clean-room/docs/media/hud/README.md`,
"A busy fight": "The notice lane shows one thing at a time and the
feed two, so a busy moment never stacks text over the fight", and
"nothing locked is drawn". Hints once: Cratefall R3, U11 7, "Each tip
... appeared once, near the action that needed it, in player terms".

## 3. Projected scores

After the fix-first list and the five borrows. Only changed rows are
listed; every other row keeps its review score.

| Id  | Now | After | Why                                         |
|-----|----:|------:|---------------------------------------------|
| G4  |   6 |     7 | Camera pulls in, fights in frame (B3)       |
| G6  |   6 |     7 | Hits readable, no white-out (B2)            |
| W1  |   5 |     7 | Safe first road, flight early (F3, F4, B1)  |
| W5  |   6 |     7 | Crown rim, no reset, tuned phase (F7-F9)    |
| W9  |   5 |     7 | Notices 20-40 s, three set pieces (B1)      |
| W10 |   5 |     6 | Hand-lines, no snags, way back (B3)         |
| M1  |   4 |     6 | Routines, townsfolk, sky-farers (B4)        |
| M2  |   5 |     7 | Con colours, grey and yellow "!" (B2)       |
| M4  |   6 |     7 | Tracker keeps main quest, chat (F11, B4)    |
| M6  |   5 |     7 | Windglass fixed, ends on a payoff (F2, B1)  |
| M7  |   4 |     6 | Two-attacker cap, edge arcs, tells (B2)     |
| M9  |   5 |     7 | Toggle aim, camera out of walls (F10, B3)   |
| M12 |   5 |     6 | Opening and finale stop wearing (B1, F7)    |
| A3  |   6 |     7 | Rim tint and squash instead of bloom (B2)   |
| A7  |   4 |     6 | Routines, idles, reactions (B4)             |
| U2  |   0 |     7 | A real loading card (F1)                    |
| U3  |   4 |     6 | Quiet HUD, one notice lane (B5)             |
| U10 |   4 |     6 | Chat icon, badge, quick replies (B4)        |
| U11 |   6 |     7 | Hints once, in the notice lane (B5)         |
| P4  |   4 |     6 | Seam, basket, snags, rails (F6, F12, B3)    |
| P5  |   5 |     7 | Mossback save, Belfry stall fixed (F5, F14) |
| P7  |   4 |     6 | A clean level 1 to victory run (F14)        |

| Category | Now |   After |
|----------|----:|--------:|
| G        | 6.3 |     6.7 |
| W        | 6.5 |     7.0 |
| M        | 5.5 |     6.5 |
| A        | 5.9 |     6.3 |
| U        | 5.5 |     6.7 |
| P        | 5.3 |     6.3 |
| Overall  | 5.8 | **6.6** |

U4 and P6 stay `?` until a real phone. P7 is held at 6 because the
reviewers have to replay the clean run themselves; with it seen, 7.
The biggest rows left under 7 are M11 4, the A rows at 6 and P1 6.

## 4. Not this round

- No day, night or weather (M11 4): the golden hour never moving is
  the spec, but passing squalls or a wind that turns on a cycle would
  fit it; next round.
- The windglass hunt and early loot are thin (M5 6): caches give
  generic materials, the long sink is idle (2,152 marks at level 10),
  the balloon's "rare goods" is one tonic.
- Secrets are tallies (W8 6): chimes, caches and vistas found only by
  a position readout; hint them through people and make a find pay
  twice.
- Combat activities beyond bounties (W6 6): no arena or wave fight.
- Plain block props (P1, G2 6): the balloon basket, glow-bridge
  pylons, Storm Crown pillars and the box-built crossbow.
- One warm grade from road to summit (G5 6): bands differ by props
  more than light; the Crown's storm is the same pink.
- One body for all 16 NPCs and simple faces (A6 6); the hero's outfit
  never changes with gear (A1 6).
- The minimap has no altitude cue and dots for givers (U6 6).
- Desktop HUD is lean: no target frame, buffs or chat window (U5 6).
- Selling is one item per tap with no "sell junk" (U10).
- The Kite Raid does not hold its ground like the other happenings.
- Slopes halve running speed (M8, A2).
- Frame rate and heat on a real iPhone (P6): 1.9 to 2.2 M triangles and
  up to 460 draw calls at Goatfell need a budget.

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "opus",
 "review_sha": "7dfbbcf8ca594e8c840821921ae095557d98b773",
 "fix_first": ["No loading screen", "Windglass step stalls and gates the board",
               "First road kills a level-1 hero",
               "Elite Old Butterhorn on the level-2 route",
               "Save on Old Mossback loads below the world",
               "Storm Crown floor seam stops a walk",
               "Fall off the Crown resets the final fight; phase one drags",
               "Free Zephra tagged optional but gates the boss",
               "Happenings start during boss fights",
               "Desktop right-click aim is a hold, not a toggle",
               "Side quest drops the main quest from the tracker",
               "Balloon basket blocks Bartleby",
               "Shop offers quest windglass for sale",
               "No clean level 1 to victory run; bot stalls at the Belfry glide"],
 "borrows": [{"title": "The sky in your hands by minute six",
              "criteria": ["W1", "W9", "M6", "M12"],
              "source": "Mossgate R2 (W9, W12), Cratefall R3 (W1, M6)"},
             {"title": "Fights you can read before they hit",
              "criteria": ["M7", "M2", "G6", "A3"],
              "source": "Cratefall R3 (M7), Brasscap R2 and Mossgate R2 (M2)"},
             {"title": "Edges that hold and a camera that stays out of the wall",
              "criteria": ["P4", "W10", "G4", "M9"],
              "source": "outside (W10, P4, G4 bars); Pine Hollow R2 (M9)"},
             {"title": "Kitewick wakes up",
              "criteria": ["M1", "A7", "U10", "M4"],
              "source": "Cratefall R3 and Mossgate R2 (M1, U10); outside (A7)"},
             {"title": "A HUD that stays quiet",
              "criteria": ["U3", "U11"],
              "source": "outside (U3 bar); Cratefall R3 (U3, U11)"}],
 "projected": {"G": 6.7, "W": 7.0, "M": 6.5, "A": 6.3, "U": 6.7,
               "P": 6.3}}
```
