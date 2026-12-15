# Round-2 brief: Signal Dunes

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

| Field      | Value                                                 |
|------------|-------------------------------------------------------|
| Room       | Signal Dunes (`signal-dunes`)                         |
| Repo       | ~/projects/game-demos/signal-dunes-clean-room         |
| Round      | 2, after the room's V2 remaster                       |
| Review     | cleanroom-signal-dunes-r2, merged, 2026-12-15         |
| Review SHA | `2cbb10ae537464a17e0d3399ecfb03529de80792`            |
| Overall    | 7.10 (2 `?`: U4, P6)                                  |
| Categories | G 7.33, W 7.33, M 7.00, A 7.25, U 7.20, P 6.50        |
| Weakest    | P 6.50, then M 7.00 (at the floor)                    |
| Under 7    | W10 5, P4 5, G4 6, M2 6, M7 6, M8 6, A2 6, U3 6,      |
|            | U6 6, P7 6                                            |
| Author     | merged (from the opus and codex drafts)               |
| Date       | 2026-12-15                                            |

Signal Dunes is already at the bar on its pillars: the mountain on the
skyline that stands up and walks, the Singer you hook and ride, the
whip-climb, the Razor slide, Lastwater as a living hub and a
ten-chapter main quest with a new verb in every chapter. Keep all of
it. What holds it back is the in-between, and one plain fact: neither
reviewer reached the ending on an ordinary run. One used debug jumps
and the play bots for the later bands and the boss; the other loaded a
Chapter 9 save and needed staged travel, two debug heals and a debug
turn to show the crown prompt. So the first fix is an ordinary run to
the credits, with a check both a bot and a person can run. The aim
after that: every category at 7 or more.

## Fix first

Each item says what is wrong, where a player meets it and the check
that shows it is fixed. "Still open from round 1" marks an item the
room's last brief already asked for.

1. **An ordinary run reaches the credits.** Nobody has gone from level
   1 to the end of The Long Signal without help, and the room's own
   earlier full run stopped in the leg fight. Make the whole road
   finishable with ordinary inputs and earned gear: all ten chapters,
   the Singer ride, the legs, the chest, the crown climb, the Heart,
   the last Lastwater talks, the finish ledger and the credits.
   *Check, two runs on the same build, both from a fresh level-1 save:*
   (a) the room's play bot on touch input, and (b) a person playing by
   hand on a phone in portrait or on desktop. Neither may use any debug
   jump, level, gear, heal, turn or travel, or load a chapter or staged
   save; a run may resume from its own earned saves. Across the two,
   include one death on a road and one in the finale, each followed by
   an ordinary retry. Each run leaves a short record in the room: play
   time, the chapter and level at each save, level on reaching the
   mountain, deaths with where each respawned, waterskins used and
   every stop longer than 30 s. Both reach the credits; the ledger
   shows level 15, chapters done, places found and keepsakes; quitting
   and pressing Continue loads free roam at level 15 with the ledger
   and finds intact, at a safe spot.
2. **The crown climb holds the climber.** After the last Lash landing
   on Uzur-Tor the crown prompt stays hidden until the courier faces it
   exactly; the play bot was shrugged off the crown four times in three
   minutes; the camera showed only bare rock. Show the next rib and the
   coming shrug before the jump, keep the landing on the moving
   support, and offer the crown action from the landing at any normal
   approach angle. *Check:* the prompt shows whenever the courier
   stands on the final landing within 3 m of the crown, whatever the
   facing; a shrug can knock the climber down one hold but never off
   the last two; five climbs by the bot and five by hand each reach the
   crown, at least four of five without a fall to the ground, with the
   next hold in frame throughout; a missed catch on purpose recovers to
   another try with cleared phases and earned supplies kept. Still
   open from round 1 (its fix 6, finale shots outside meshes).
3. **Patience never sticks, and the Dry Run reads.** Riding from the
   pen to the Caravan Under Attack smoke, the camel snags on
   Lastwater's east wall, its pots and the pen gate until the clock
   runs out and the happening fails; the race line disappears into a
   trough and steep banks. Clear a rider-wide line, put each race flag
   where it reads from the gate before it, and let Borrow 2 build the
   ride. *Check:* ten bot rides and three by hand from the pen to the
   smoke by the marked route arrive with no stop longer than 1 s and at
   least 20 s left on the approach clock; the Dry Run is finished once
   by hand, then timed out once, and the retry starts mounted at the
   flag. Still open from round 1 (its fixes 8 and 9).
4. **Routes never loop and the ground agrees with them.** In the Great
   Erg the route diamond flipped between 'windward shoulder', 'low
   sand' and 'dune's nose' for 50 s while the distance grew from 87 to
   152 m; the foot route to Old Clatter crosses a loose shelf that
   slides the courier back under Finback attack; Nettle's marker sits
   behind a wall; a decorative gap in Lastwater's south wall looks like
   the way in; the in-world diamond's distance disagrees with the
   chip's. *Check:* a bot following only the diamond from the wreck,
   Lastwater's four gates, Bone Road Camp and the Razor to every
   main-quest goal and every hunt sees the distance fall to arrival,
   never rising more than 10 m for over 5 s, and never steps on a loose
   bank; a deliberately missed turn gets a usable new bearing within
   3 s; every giver's marker stands on the side you can reach; the
   south gap is closed or a real way in; the chip and the world show
   the same distance. Still open from round 1 (its fixes 7 and 11).
5. **Slides, banks and drops stay in the player's hands.** A Razor
   slide drops to a walk after about a second; a missed switchback
   repeats the same downhill spill; a loose bank turns forward input
   into a slide back down; the watch-post drop the view invites costs
   80 of 145 HP. Keep one slide steerable from a single press to the
   runout or a crest release, give a missed bank a visible way back to
   the packed line, and mark the safe chute down from the watch-post at
   the fork while the exposed drop keeps hurting. *Check:* a full Razor
   slide on one press, an early release and a missed landing each end
   on packed ground within 10 s; the marked chute costs no health; the
   bank checks in Borrow 2.
6. **A happening always ends on its outcome.** When the caravan clock
   runs out its line just vanishes from the tracker, and the smoke
   report can leave the compass pointing at another job. *Check:* win
   one caravan, then lose one to the approach clock and one to the
   wagon breaking, each with another job tracked: every end shows won
   or lost and what it paid or cost in the toast slot, the Journal
   keeps it, and the earlier job's bearing comes back.
7. **The first lash grabs the load.** The lesson 'catch the loop'
   pulls the courier to a ledge 26 m up instead of the load's loop.
   *Check:* the first cast from any spot within 12 m of the training
   load, from three sides, catches its loop ten times in ten and the
   lesson advances.
8. **Talk works without lining up.** The talk prompt stays invisible
   within 2 m until the courier faces the NPC exactly, and F once
   opened Hask's shop instead of his quest line. *Check:* the prompt
   shows for the nearest NPC within 3 m whatever the facing; when an
   NPC has a quest step, the first press opens it, never the shop; at
   Hask, Nettle and the board, approached from either side, the shown
   action matches what the tap or key does. Still open from round 1
   (its fix 7).
9. **Bodies don't pass through the courier.** A warden clipped into
   the hero mid-fight. *Check:* in a 60 s fight with three wardens and
   a golem, no enemy body overlaps the courier in any frame.
10. **Cues match the controls in hand.** On touch, hints said 'LMB' and
    'RMB', and a switch of input gave a keyboard hint on touch; the
    rifle can miss the first aim press while it draws; the chimes give
    no hint of their order before the first failure, and the Proving
    perches take guessing. *Check:* on touch no hint names a mouse
    button or key, and a switch of input changes the next hint; the
    first aim press on the rifle always takes; the Undercroft shows a
    clue to the chime order before the first try, and a first-time
    player finds all three perches and solves the chimes with sound
    muted.
11. **No unfair death on the first road.** At minute 3 a level 8
    Horned Strider by the first road (it wakes at 24 m) joined two
    level 3 jackals and killed a level 1-2 courier; the respawn put the
    courier 200 m back at the wreck. *Check:* the checks in Borrow 3,
    which builds the rule. Still open from round 1 (its fix 2).
12. **The camera stops burying fights.** It sits inside Wormgrave's
    ribs at Mother Carrion, inside a golem's crystal slab, on bare rock
    on the crown climb, behind a tent frame in Imra's first dialogue,
    on the camel's rump and behind a parked wagon at the Sleeper's rise.
    *Check:* the takes in Borrow 1, which builds the rule. Still open
    from round 1 (its fix 6 and borrow 2).

## Five borrows

### 1. A camera that never hides the fight

Lifts G4 6 → 7, P4 5 → 6 (7 with Borrow 2 and fix 9), and helps M7
(tells you can see) and W12 (the big moments framed).

**Build.** One camera rule for every place the courier goes. When
anything solid comes between the camera and the courier's head, the
arm shortens smoothly in front of it within 0.1 s, never closer than
1.2 m, and eases back out when the way clears; thin things (poles,
banners, ribs, tent frames, palm trunks, awning cloth) fade to a ghost
within 0.15 s instead, so the arm stays long. With a target locked, or
the nearest attacker within 8 m, the camera turns and lifts so the
courier and the target both sit in the middle 70 % of the frame; if a
wall is in the way it climbs, up to a steep over-the-shoulder look,
rather than sit in it. Each special moment gets its own framing: a
talk shot on the speaker's head and shoulders with a clear line (the
other shoulder if the first is blocked); a camel camera high and far
enough to show Patience's head, forelegs and her next turn; a climb
camera on whip-climbs and the crown that pulls out and up to show the
next lip and the landing; a slope camera that looks up a dune face,
not into it, when the courier turns at its foot; a rise shot that
moves past anything parked in front of the Sleeper.
*Check:* recorded takes in portrait, landscape and desktop, each with
a full orbit both ways, at eight places: the Mother Carrion fight in
Wormgrave's ribs, a golem fight, the crown climb, Imra's first
dialogue, a camel ride through Lastwater's east gate, the rare fight
by the pole and feather, a Finback fight on a steep bank, and a turn
at the foot of a big dune; plus one aim-and-holster cycle. In every
take: no frame with the camera inside geometry, the courier
unobstructed (a clear ray to the head) in at least 95 % of frames, and
a locked target unobstructed in at least 90 % of locked frames.

**Source.** Outside bar, as no room reaches 7 on G4 or P4: the
catalogue's Wind Waker framing ("the play camera never sits inside a
wall, porch or tent; a fight keeps the foe and the hero in frame") and
the PS5-feel spring arm ("the camera pulls in rather than clipping
through", Breath of the Wild). Closest room: Driftwood R2 (clean room),
M9 8, "fight framing keeps the foe in view"
(`cleanroom-driftwood-r2/REVIEW.md`, M9); its G4 note shows the same
jams into rock and crates this borrow forbids. Carries over: still
open, round 1's borrow 2.

### 2. Sure footing: a camel that answers, banks that read, edges that hold

Lifts M8 6 → 7, A2 6 → 7, W10 5 → 7 (with fixes 3-5 and Borrow 3),
P4 (with Borrow 1).

**Build.** Movement that never fights the player, in four parts.
*Patience:* a whistle from anywhere outdoors brings her within 10 s;
one press mounts from any side within 3 m; her plain ride is a trot of
about 7.5 m/s with a held gallop of about 12 m/s; a wall, rail, pot or
gate met at a glancing angle turns her along it at more than half
speed instead of stopping her dead; knee-high props (pots, baskets)
tip, roll aside and settle; every gate on a riding route is at least
two and a half camel-widths wide. *Loose banks:* a loose face looks
loose before you step on it (darker streaming sand, a hiss and a puff
underfoot) with a packed edge you can see; forward input on it becomes
a scramble that climbs slowly, about 2 m/s, and never carries the
courier below where she stepped on. *Roads and edges:* on all four
roads, from their gates to Lastwater, the next landmark (a signal
sail, a lit gate, a gap between ribs) is in sight from every real
fork, and wherever a path runs beside a deadly fall it gets a rail, a
stone lip or a turn away. *Feet:* boots plant on slopes up to 35°
without sinking or floating, a landing pose plays after any drop over
2 m, and the courier settles from a long lash cast within a quarter
second of touching down.
*Check:* the camel rides in fix 3 at an average of at least 6 m/s; a
bot climbs every loose bank on the foot routes to Old Clatter and the
Razor losing no more than 2 m of height; walking and riding each road
both ways records zero snags and zero unrailed deadly edges; side
stills at 30 fps on a slope, after a landing and after a long cast
show feet on the ground.

**Source.** Brasscap R2, M8 7: "The horse comes when called, mounts
cleanly, gallops at 13 m/s" (`cleanroom-brasscap-r2/REVIEW.md`, M8;
`brasscap-clean-room docs/media/hud/riding-p.jpg`). Brasscap's own
weakness ("walls and fences stop you dead instead of sliding you
along") is why the slide-along and the edges come from the outside bar
for P4 and W10: "nothing you walk on snags", "a railed or blocked
lethal edge wherever a path runs beside it", Wind Waker's landmark
always in view. Feet and landings after Cratefall R3, A2 7: each move a
distinct motion, starts and stops with acceleration
(`cleanroom-cratefall-r3/REVIEW.md`, A2). Carries over: still open,
round 1's fixes 8 (Patience never stalls) and 13 (feet plant).

### 3. A fair first road: attacks take turns

Lifts M7 6 → 7, W1 7 → 8, and W10 (bands by distance).

**Build.** Fights follow three rules everywhere but bosses. *Turns:*
at most one enemy attacks at a time while the courier is level 1 to
3, and at most two after, counting wild creatures and happening
enemies together; the rest hold at 6 to 8 m, circle and call, and step
in only when a slot frees. *Bands by distance:* levels rise with
distance from the wreck and Lastwater, so within 150 m of the Salt
Road and the town nothing stands more than two levels above the band.
The Horned Strider moves off the first road to a grazing ground of its
own past the first band, marked so a player sees it first
(horn-scored stones and bones at the edge, its plate showing an
elite), waking at 12 m and never joining a pull from a lower band.
*Tells and answers:* every ordinary strike warns at least 0.5 s ahead;
an attack from off screen draws an arc on that side of the screen
edge 0.6 s before it lands, readable with sound off. Three fights get
one clear answer each: a dune ray shows its body at the end of a dive
long enough for an ordinary bow shot and can't kill a full-health
courier of its band in under 10 s; Old Clatter bares a joint after its
plate strike; unseating Rusk opens a punish window. A death respawns
the courier at the nearest camp or town reached, never more than 120 m
from where they fell.
*Check:* ten runs of a level-1 bot that fights back from the wreck to
Lastwater and on to Bone Road Camp: never more than one attacker at
levels 1 to 3 and never more than two later, no death in the first
five minutes, every respawn within 120 m; an idle minute at the spawn
draws no attack; a caravan wave with wild enemies near never has more
than two attackers; at level, a bot that uses each of the three
answers beats that fight in less time and lost health than one that
only attacks.

**Source.** Cratefall R3, M7 7, the only room at 7: "the game lets one
band-1 camp robot and at most two outdoor robots attack at once
(bosses aside) ... a red edge arc warns of off-screen hits, ... elites
and the Titan each ask for a specific answer"
(`cleanroom-cratefall-r3/REVIEW.md`, M7). Bands by distance are the
catalogue's outside bar for W10: "the level band rising with distance
from the hub, never a 7–9 pack beside a 1–3 quest". Carries over: still
open, round 1's borrow 1 and fix 2.

### 4. A phone minimap, and givers who say come

Lifts U6 6 → 7, M2 6 → 7, and helps M3 (givers behind walls and
crowds) and U9.

**Build.** Give the phone the minimap desktop already has, and mark
every giver by level. *Minimap:* in portrait and landscape, a round
parchment minimap about 95 pt across in a top corner clear of the
thumbs, in the Chart's style, with a facing cone, Lastwater's walls
and real gates, people dots, the tracked goal and the current route
turn, and the place name under it; a tap opens the Chart. The compass
strip stays. *Givers:* every NPC with a job carries a mark over the
head, on the minimap and on the Chart: a yellow "!" for a job open at
your level, a grey "!" with the level needed for a job above you, and
a "?" where a job is ready to hand in. The mark shows over walls and
through crowds from 30 m. *Levels from fights:* tune kill experience
so that, on the marked route to the end of Chapter 3, at least half of
all experience comes from kills, not hand-ins.
*Check:* portrait and landscape stills in Lastwater show the minimap
clear of every thumb and the chip; at level 1 at least one grey "!"
shows, and it turns yellow on reaching its level; a bot told only "go
to the nearest yellow mark" reaches the right giver from the well for
Nettle, Brask, Hask and the pen without the Chart; the minimap alone
tells the real south gate from the decorative gap; a fresh run's log
splits kill and hand-in experience.

**Source.** Brasscap R2, U6 7: "A round parchment minimap with a facing
cone, "!" and "?" givers, posts, camps and the place name beneath ...
on the phone it doubles as the map button"; M2 7: "the minimap and map
show yellow "!" givers and "?" turn-ins"
(`cleanroom-brasscap-r2/REVIEW.md`, U6 and M2;
`brasscap-clean-room docs/media/hud/exploring-p.jpg`). No room was
seen with a grey "!", so that state is the rubric's own M2 bar. New
this round.

### 5. A HUD that goes quiet in a fight

Lifts U3 6 → 7, U9 7 → 8 (with fixes 4 and 6), W11 7 → 8 (with
fix 6).

**Build.** The calm resting HUD already works; take its rules into
fights and happenings. *The middle is the game's:* between 30 and 70 %
of the width and 22 and 75 % of the height, only prompts, combat
numbers, the crosshair and the waymarker. The directional threat
captions ('A jackal gathers to leap · left') move to the screen edge on
the threat's side, one short line beside the edge arc, one at a time,
gone in 1.5 s. The target frame or boss bar sits at the top. *Health
only in a fight:* the health bar comes up on the first hit given or
taken and fades 4 s after the fight; in Lastwater and at camps it
stays hidden unless it changes. *One line, one toast:* a happening
takes the next-step line and the compass for its first 30 s or until
you join it, shows its own clock there, then hands them back; one
toast slot, 2.5 s a toast. In a fight, beyond the thumbs, at most five
things show: target frame or boss bar, health, the next-step line, the
toast and edge warnings; at most seven fight buttons, in fixed places.
*Check:* portrait and landscape stills of five scenes (rest in
Lastwater, rest on open sand, a jackal pack fight, the caravan
happening, the Cantor with a warning, a toast and a phase change at
once) with every HUD box listed: nothing but the allowed items in the
middle, no more than five non-thumb items in any fight, no health bar
in Lastwater 5 s after arriving, the compass on the caravan smoke
within 1 s of the happening starting, and the main job back within 10
s of the last hit.

**Source.** Mossgate R3, U3 7, the only room at 7: "At rest only the
book, tracker, minimap and thumbs; HP and the large tracker fade in
quiet legs and HP comes up in combat; an event can take over the
next-step slot" (`cleanroom-mossgate-r3/REVIEW.md`, U3;
`mossgate-clean-room docs/media/hud/exploring-p.jpg`: "health,
experience and acorns come up only in a fight or when they change").
The middle band is the rubric's own U3 anchor. Carries over: partly
open, round 1's borrow 3 (rest landed; fights and health in safe
scenes did not).

## Projected scores

After the fix-first list and the five borrows. Rows not listed keep
their merged score. U4 and P6 stay `?` until a real phone.

| Id  | Now | After | Why                                             |
|-----|----:|------:|-------------------------------------------------|
| G4  |   6 |     7 | Borrow 1: fights, talks, rides, climbs framed   |
| W1  |   7 |     8 | Fair first road, near respawn, south gap fixed  |
| W10 |   5 |     7 | Fixes 3-5, Borrows 2-3: no snags, loops, traps  |
| W11 |   7 |     8 | Outcome shown; the event takes the compass      |
| M2  |   6 |     7 | Yellow and grey "!" by level, kill experience   |
| M7  |   6 |     7 | Attack turns, edge arcs, answers, framing       |
| M8  |   6 |     7 | Camel answers and slides along; banks; slide    |
| A2  |   6 |     7 | Feet on slopes, landings, scramble              |
| U3  |   6 |     7 | Quiet middle, health only in fights             |
| U6  |   6 |     7 | Phone minimap with givers                       |
| U9  |   7 |     8 | No loops, one distance, events hand back        |
| P4  |   5 |     7 | Camera, camel, banks, bodies                    |
| P5  |   7 |     8 | Crown prompt, route loop, lash lesson, slides   |
| P7  |   6 |     8 | Bot and hand runs to the credits, no debug      |

| Category | Now  | After | Sum after |
|----------|-----:|------:|----------:|
| G        | 7.33 |  7.50 |      45/6 |
| W        | 7.33 |  7.67 |     92/12 |
| M        | 7.00 |  7.25 |     87/12 |
| A        | 7.25 |  7.38 |      59/8 |
| U        | 7.20 |  7.50 |     75/10 |
| P        | 6.50 |  7.33 |      44/6 |
| Overall  | 7.10 |  7.44 |           |

Every category ends at 7.25 or more. P is the one at risk: it needs
P4 and P7 each to move two points, which happens only if fix 1 (the
ordinary run) and Borrows 1 and 2 land together; without P7's runs P
is 7.00. M12 is held at 7: the ordinary run and the friction fixes
could lift it to 8, but that is a judgement of joy a reviewer must
make.

## Not this round

- Async presence (ghosts, notes left by other runs) for M1; M1 is 7.
- A long marks sink and the room's open economy check (M5 7).
- Phone frame rate, heat, the 5.3 MB kit chunk (P6, U2) and phone
  grip (U4) wait on a real iPhone.
- NPC bodies that differ in build, not only wardrobe (A6 7).
- The Undercroft's single block wall and the flat glass trees (G2, P2).
- Hints that lead to caches and shards, as rumours or journal notes
  (W8 7).
- Chapter 2's repeated crossings of Lastwater (W3 8).
- Bag icons per weapon kind and the portrait compare below the fold
  (U8 7).
- Full earned turn-ins for all nine hunts and three contracts (W6 7);
  reproduce a failure before calling one broken.
- The flat orange Finback wedge and plain red ground decals (G6 7).
- A chat badge that says it is chat (U10 7).
- Hit-stop that reads at 30 fps (A3 7).
- Sound, unheard until Jake listens (M10 7).

## Where the drafts differed

- **The ordinary run.** Opus made it fix 1; Codex made it a borrow
  ("Earn the last signal", after Nalati's P7 8). Kept as fix 1, as the
  coordinator's headline asks, and joined: Opus's bot-plus-hand check
  and run record, Codex's road and finale deaths with retries, the
  ledger tallies and Continue. The ledger and Continue already exist,
  so the borrow had little to build beyond the check, which freed its
  slot.
- **Camera.** Opus made it a borrow (outside bar); Codex made it fix 1
  and folded it into a roads borrow. Kept as Borrow 1, which builds a
  rule G4 and P4 both lack, with Codex's orbit-both-ways, three
  layouts, aim-and-holster cycle and the Sleeper's rise added.
- **Footing vs roads.** Opus's camel-and-banks borrow (Brasscap R2) and
  Codex's "Roads that hold underfoot" (outside bar) overlapped. Joined
  as Borrow 2: Opus's camel amounts and bank scramble, Codex's
  landmarks at forks and rails at deadly edges. Opus's cut of fall
  damage on sand was dropped: the review counts the falls that hurt as
  working (P4) and round 1 asked for 25 m drops to hurt, so Codex's
  marked safe chute was kept instead.
- **Fair fights.** Both proposed Cratefall R3's attack cap. Kept Opus's
  bands by distance, strider move and near respawn, and added Codex's
  counting of event enemies, 0.5 s strike tells and the three fights
  with an answer (ray, Old Clatter, Rusk), with a bot check of each.
- **Minimap and givers.** Both proposed Brasscap R2. Kept Opus's
  amounts and bot check; added Codex's route turn on the minimap, the
  south-gate check and kill experience, given an amount (half by the
  end of Chapter 3) since the review says the opening leans on story
  rewards.
- **Quiet HUD.** Both proposed Mossgate R3. Kept Opus's middle band and
  five-item cap; added Codex's seven fixed fight buttons, the event
  clock in the next-step line, landscape stills and the Cantor
  stress test. Codex's 44 pt touch area was left out: U4 is `?` and the
  review measured no undersized pad.
- **Fix first.** Union of both lists, duplicates joined. Codex's
  slides-and-landings item became fix 5 and its cues item (rifle first
  aim press, chime clue, Proving perches) joined Opus's input-wording
  fix as fix 10; the review backs each (M8, M9, W7, U9). Opus's
  bodies-through-the-courier fix kept (P4, A3). Dropped: Codex's
  "Finish the existing errands" (Chapter 2 crossings, dagger icons,
  untested hunts and contracts), since nothing there is broken, W3 is 8
  and U8 7, and the untested hand-ins are coverage gaps the review
  did not see fail; all three are in "Not this round". Dropped Opus's
  "the speaker turns within 0.5 s" from the talk fix: the round-2
  review does not report speakers failing to turn.
- **Projections.** Recomputed for the merged five: 7.44 overall,
  between Opus's 7.45 and Codex's 7.37. M12 held at 7 (Opus had 8);
  P5 raised to 8 (Codex left it), as every near soft lock the review
  names is a fix with a check.

```json
{"room": "Signal Dunes", "slug": "signal-dunes", "author": "merged",
 "review_sha": "2cbb10ae537464a17e0d3399ecfb03529de80792",
 "fix_first": ["An ordinary run reaches the credits",
               "The crown climb holds the climber",
               "Patience never sticks, and the Dry Run reads",
               "Routes never loop and the ground agrees with them",
               "Slides, banks and drops stay in the player's hands",
               "A happening always ends on its outcome",
               "The first lash grabs the load",
               "Talk works without lining up",
               "Bodies don't pass through the courier",
               "Cues match the controls in hand",
               "No unfair death on the first road",
               "The camera stops burying fights"],
 "borrows": [{"title": "A camera that never hides the fight",
              "criteria": ["G4", "P4", "M7", "W12"],
              "source": "outside"},
             {"title": "Sure footing: a camel that answers, banks that read, edges that hold",
              "criteria": ["M8", "A2", "W10", "P4"],
              "source": "Brasscap R2"},
             {"title": "A fair first road: attacks take turns",
              "criteria": ["M7", "W1", "W10"],
              "source": "Cratefall R3"},
             {"title": "A phone minimap, and givers who say come",
              "criteria": ["U6", "M2", "M3", "U9"],
              "source": "Brasscap R2"},
             {"title": "A HUD that goes quiet in a fight",
              "criteria": ["U3", "U9", "W11"],
              "source": "Mossgate R3"}],
 "projected": {"G": 7.5, "W": 7.67, "M": 7.25, "A": 7.38, "U": 7.5,
               "P": 7.33}}
```
