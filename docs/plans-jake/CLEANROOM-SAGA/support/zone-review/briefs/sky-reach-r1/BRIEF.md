# Round-1 brief: Sky Reach

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

## Header

- **Room:** Sky Reach (`sky-reach`), clean room,
  `~/projects/game-demos/sky-reach-clean-room`.
- **Review SHA:** `7dfbbcf8ca594e8c840821921ae095557d98b773`. The
  room's `main` has since moved to `6471a38` (media README commits
  only); the builder checks each fix-first item still reproduces
  before fixing it.
- **Scores (merged review):** overall **5.84** (2 `?`: U4, P6).

| Category                       | Score | `?` |
|--------------------------------|------:|----:|
| G Graphics                     |   6.3 |   0 |
| W Good zone, content, world    |   6.5 |   0 |
| M Good and fun MMO             |   5.5 |   0 |
| A Well animated, well detailed |   5.9 |   0 |
| U UI and HUD                   |   5.5 |   1 |
| P Polished, no slop            |   5.3 |   1 |

- **Weakest categories:** P 5.3, M 5.5, U 5.5, A 5.9; all six are
  under 7. Weakest rows: U2 0; M1, M7, M11, A7, U3, U10, P4, P7 at 4;
  W1, W9, W10, M2, M6, M9, M12, P5 at 5.
- **Author:** merged. **Date:** 2026-12-01.

## Fix first

Everything here is broken or unfair today and comes before any new
work. Each item says what is wrong, where a player meets it, and the
check that shows it is fixed.

1. **A real loading screen.** From the first byte to the title a
   player sees a flat peach fill with no art, no progress and no
   words, for as long as the download takes. *Fix:* a loading screen
   in the Reach's own look, at once: a painted sky of island shelves
   and cyan wind roads at golden hour, with the Sky Reach name. A
   progress strip names at least three real stages of the work in the
   zone's voice (for example raising the islands, waking the wind,
   calling the townsfolk), and each stage changes when that work
   finishes, never on a timer. A tip or lore line changes every 5 s
   from a pool of at least 8, and one small toy answers a tap while it
   loads (keep a paper kite up on the wind). A warm start hands over
   as soon as the title is ready. *Check:* on a throttled first visit
   (slow 3G) the flat fill shows for no more than 0.5 s, every stage
   name appears in order, at least three tips rotate, the toy answers
   a tap at once, and the hand-over to the title has no white or
   black frame.
2. **A safe opening to Kitewick.** Four Cragrams crowd the Westgate
   gate, and Zephyrlings blow a level 1 hero off the first exposed rope
   bridges; two fresh playthroughs both died or fell before reaching the
   village, one at 3:13. *Fix:* Oda and the first stretch of road sit
   outside any enemy's aggro. The four Cragrams the first quest needs
   come one, then one, then a pair, on solid ground, with no more than
   two enemies within 25 m of the road over its first 150 m. Both rope
   crossings to Kitewick get rope side nets, and no wisp patrol or
   knock-back volley reaches either deck until the first hand-in.
   *Check:* five fresh runs reach Kitewick with zero deaths and zero
   falls caused by an enemy. Walk and sprint both crossings, brushing
   each rail, and let a wisp attack near each landing: a hero on the
   deck stays on the deck. A deliberate step off an open island brink
   still starts a dive.
3. **The windglass step finishes.** Tam's step, gather 5 windglass
   from Zephyrlings, ended at 2/5 after about 15 minutes in two fresh
   runs and at 0/5 after two minutes for the zone's own bot. The
   flyers hover above a melee hero's reach, drops fall into the void,
   the marker sends the player to Goatfell when the Orchard Steps
   flock is nearer and on solid ground, and nothing says how to hit a
   flyer. The step gates the hoverboard. *Fix:* the marker leads to
   the nearer flock on solid ground. A Zephyrling dips into the
   starting fan's reach for about 1.5 s after each puff. The first one
   teaches, once, how to bring a flyer down (the jump sweep). Every
   eligible defeat, a knock-off included, credits one windglass, and
   a drop over the void drifts on the wind to the hero. Tracker and
   journal show the same 0 to 5 count. *Check:* three fresh runs by
   hand, at level 2 with the starting fan, get 5/5 in five kills
   within 3 minutes of reaching the flock, every time, then hand in
   and ride; the bot finishes the step with no dev help.
4. **Old Butterhorn off the level 2 route.** A level 4 elite waits at
   the Goatfell gust-vent landing on the main route and kills a level
   2 hero who follows the marker. *Fix:* move his patrol onto an
   optional spur at least 60 m off the marked route, past something a
   player reads as a threshold (a gate, a ring of horns, a narrow
   ledge), and keep his pursuit off the marked path. *Check:* launch
   from the Kitewick vent ten times at level 2 and reach the flock
   each time without drawing him; on the marked route from Kitewick
   through the windglass step, no enemy two or more levels above the
   hero comes within 40 m of the path. At level 4, walk the spur and
   pull him on purpose.
5. **Ledge gunners can be answered.** At the Gale Shrine ledges a Gull
   Gunner or the Deadeye shoots from a perch the hero cannot reach, and
   killed a level 10 hero. *Fix:* every firing line has solid cover
   within one dodge, and every gunner's perch can be reached in 10 s
   on foot or with one gust along a visible route, or the gunner can
   be knocked off from below with the crossbow. *Check:* approach a
   level 10 gunner from the marked trail, break its line of sight in
   one dodge, follow the route and land a hit, at each ledge.
6. **A save on Old Mossback loads on solid ground.** Continuing from
   the moving shrine on Mossback's back drops the hero below the world
   in a dive and charges 113 marks before it recovers. *Fix:* restore
   onto his deck at its current position, or onto the last attuned
   fixed shrine if the deck can't be found. *Check:* save on Mossback
   at five points round his loop and reload each, and reload one older
   shrine save: the hero starts on solid ground every time, with no
   dive, the same marks and the same quest state.
7. **The Storm Crown floor seam.** On the flat-looking floor on the
   way to the Windheart a straight walk stops dead while the feet keep
   cycling, and only a jump crosses it. *Check:* walk, sprint and
   dodge across the Crown floor on eight headings without jumping; the
   hero never stalls for more than 0.2 s, and the run cycle never
   plays while she isn't moving.
8. **Captain Vane Harrow is beatable, and a fall keeps the fight.**
   His first phase still had 9,066 of 9,438 health after a full
   exchange, and a fall off the unrailed Crown resets the whole fight;
   no playtester beat him. *Fix:* give the fighting rim low windbreaks
   with marked gaps where his knock-off attacks aim. Tune him so a
   level 12 hero in quest and shop gear, dodging and taking the
   openings, reaches the chain-lock phase in 60 to 120 s. A fall
   mid-fight is caught (the board, or an updraft ring round the Crown)
   and returns the hero to the arena's edge with every finished phase
   kept and his health where it was. *Check:* a level 12 hero in shop
   gear ends phase one in 60 to 120 s; in one run, force a fall after
   the locks: it costs no more than 15 s, the boss bar is unchanged,
   and the fight finishes from there.
9. **"Free Zephra" shows as required.** The step to shoot the three
   chain-locks is tagged optional, yet Harrow stays untargetable until
   it is done. *Fix:* when he withdraws, the boss card and the tracker
   show a required objective, "0/3", with a marker on each lock, and
   the tracker line says why he can't be hit. *Check:* break the locks
   one by one; the count reads 1/3, 2/3, 3/3, the objective clears,
   and he is targetable at once.
10. **No happening during a boss.** The "Old Mossback sings" card
    opened over the middle of the screen in the fight with Harrow.
    *Fix:* no happening starts, and no happening card or chime shows,
    while a boss bar is up or inside a dungeon. One still live when
    the fight ends surfaces then, with its current timer; one that
    expired during the fight does not. *Check:* fight each of the four
    bosses with a happening forced due, and with one forced to start
    and one to expire mid-fight; nothing shows until the boss bar is
    gone, and only the live one shows after.
11. **Snags and bodies that overlap.** The balloon basket blocks the
    walk to Bartleby, so he can only be reached from the side; market
    stalls catch the board; the hero overlaps Tam; the stowed glaive
    passes through her head; a Cragram ended up on a Crown pillar top
    mid-fight. *Fix:* a clear front approach two hero widths wide at
    the balloon and through the marked market lanes, bodies that push
    apart, the glaive stowed clear of the head, and enemies kept off
    pillar tops. *Check:* walk straight at Bartleby from four
    directions and buy once from the front (the talk prompt shows each
    time with no snag); ride the board past the stalls both ways with
    no stall over 0.3 s; circle Tam with the glaive stowed; repeat a
    ram and a knock-back by a Crown pillar: bodies stay apart and the
    goat stays on the floor.
12. **Routes through the Heights, and a way home from the Crown.** The
    bot sits about 90 s at the Sunken Belfry glide, the Gale Road runs
    through a meadow island, the Crown has no built way down, and
    slopes halve the hero's speed. *Fix:* a marked, reachable takeoff
    and landing at the Belfry; the Gale Road's full riding width clear
    past the meadow; a marked downwind return from the Crown to a
    fixed Gale Heights shrine; climbing speed on main-route slopes
    close to flat speed. *Check:* run each waymarked Heights leg twice
    with normal inputs: each landing is solid ground and the tracked
    leg advances on arrival; the Belfry glide takes under 20 s; from
    the Crown a player reaches a shrine without a free fall; on two
    main-route slopes the hero keeps at least 85 % of flat speed over
    the same distance.
13. **The camera stays out of the scenery.** In play the chase camera
    sits inside or behind walls, eaves, masts, rope nets and pillars
    that fill half the frame, and in first person it faced a flat wall
    at the Gale Shrine. *Fix:* the camera pulls in before it enters a
    solid and eases back out once clear, and the Gale Shrine gives a
    clear firing angle. *Check:* orbit the hero in Kitewick's lanes,
    on the Cinder Gull's deck and by a Crown pillar, then draw and
    holster at the Gale Shrine: the lens never enters a solid, and
    the target stays in frame whenever the hero can see it.
14. **Desktop right-click aim toggles.** Letting go of the right
    button drops the aim. *Fix:* one right click aims (the narrow
    first-person view) and stays aimed; a second click returns to the
    drawn first-person view; holstering returns to third person. Hold
    is an option in settings, toggle the default. *Check:* draw the
    crossbow, click and let go, hands off for 10 s and through a shot:
    still aimed; click again: back to the drawn view; holster: third
    person. Settings show "Aim: toggle / hold".
15. **The main quest stays on the tracker, and prompts stay current.**
    Accepting a side quest replaces the main step until it is
    re-tracked in the journal; the tracker's count once disagreed with
    the journal ("0/5" against "2/4"); the Talk prompt stayed in the
    middle of the screen into a fight; during a fall the route leg
    jumped to a distant target; long tracker lines fade over bright
    sky. *Fix:* the main step stays tracked unless the player picks
    Track on another; an item count and a step count are labelled
    apart wherever they appear; Talk clears when the hero leaves talk
    range or a fight starts; after a fall the route updates from the
    next grounded position; the tracker line keeps its contrast over
    bright sky in both orientations. *Check:* accept Ora's quest and
    Wick's contract while tracking Tam's: the main step stays on the
    tracker each time, and its count matches the journal on every
    main-quest step; walk into a fight from a talk prompt: Talk is
    gone; fall during a marked crossing: the leg names the nearest
    sensible way back.
16. **Quest items off the sell list.** The shop's sell tab offers
    quest windglass, and selling it would undo quest progress.
    *Check:* with two windglass in the bag, open the shop: no item a
    live quest needs is in the sell tab; sell a horn and close the
    shop: marks and horns change, and Tam's step still reads 2/5.
17. **A clean run from level 1 to victory.** The only run to the victory
    screen needed five dev tonic grants and one hand-repaired save, and
    no playtester has finished the zone. *Check:* after items 2 to 12,
    the bot plays a new game to the victory screen with no dev grants
    and no save edits; and one run by hand from a fresh save finishes
    all ten main quests in order with earned gear and ordinary tonics,
    takes a death, a shrine restart and a Continue on the way, reaches
    the victory card, and still shows the zone complete after a reload.
    Record frame rate, draw calls, triangles and heap over ten minutes
    that include Goatfell and the Crown in the browser, for the phone
    pass to compare against.

**Source** (stripped before the room sees this): 1 is U2 0 (shape:
Cratefall U2 8, staged named bars, rotating tips and a toy,
`showcase-zone-clean-room/docs/media/features/loading.jpg`). 2 is top
gap 1 (W1, M7). 3, 4, 6, 7, 9, 10, 14, 16 and 17 are the merged
review's own fix-first list; 8 is top gap 4 (W5, M12, P7). 5 is the M7
note (gunners out of reach killed an L10). 11 joins the review's
balloon-basket item with the P4, A1, A5 and P2 notes. 12 joins the
review's Belfry item with the W10 and M8 notes (Gale Road, no way home
from the Crown, slopes at half speed). 13 is top gap 6 (G4, M9). 15
joins the review's tracker item with the U3 Talk note and the U9
notes. The real-iPhone pass that U4 and P6 wait on is Jake's, not the
builder's.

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
  the fan's Gust in hand (for example as that hand-in's reward), so
  Oda's talk of shoving foes off edges is true and the player has a
  way to bring down a flyer;
- 7:00 to 10:00, the second set piece: the Merchant Balloon makes its
  first visit inside this window on every fresh save;
- by 12:00 (aim for 11:00), the windglass gathered and Tam's
  hoverboard in hand;
- by 15:00, the payoff, the first flight: from Tam's, a cyan wind
  ribbon carries the new board 140 to 180 m beneath one island's keel
  and up round a second island to a safe landing, 10 to 20 s, ending
  on a view of the higher wind roads, a quest-complete banner and an
  attunable shrine: a clean place to stop.

Each walk between beats reveals the next place (orchard canopies
between the bridge posts, Tam's sail over the roofs) and fills with
sightings that cost nothing to place: a kite flock crossing the road,
the ferry passing under a bridge, a pirate scout on a kite far off
over the cloud sea, the Storm Crown through a gap in the clouds. Each
is a notice in the world, never a toast.

*Check:* three fresh runs in portrait, by hand or by the bot at a
human pace, log control by 0:10, the first fight by 2:30, level 2 by
5:00, two set pieces before 10:00, the board by 12:00 and the first
flight and its shrine by 15:00. Notices (a new place, person,
sighting or event) land at a median of 20 to 40 s, with no gap over
60 s outside a fight or a menu; interactions come at a median of 1 to
2 minutes. A ten-second portrait clip of the keel pass and climb
reads as one shot.

**Source.** Cratefall (W1 8): control in about 8 s, the giver's "!" in
the first frame, fighting by 2.5 min, level 2 at 3.5 to 4.3 min; both
its 15-minute sessions ended on a payoff (M6 7). Signal Dunes (M6 7):
"the first chapters hand out a traversal move, a bow and a mount, and
a chapter completes with a banner about every five minutes". Brasscap
(W9 6, closest to the bar): two set pieces inside 10 minutes, at 170 s
and 557 s. W9's outside bar is GW2 §4.4: a notice every 20 to 40 s, an
interaction every 1 to 2 min, a set piece every 5 to 15 min.

### 2. Fair fights: two at a time, warned, and readable

**Lifts:** M7 4 → 6, G6 6 → 7, A3 6 → 7, A5 6 → 7; helps W1 and W5.

**Build.** Every fight in the Reach is lost by misreading a tell,
never because a fourth goat joined or a puff came from behind.

- **Two attackers at most.** One shared budget for melee and ranged:
  at most two enemies are committed to the hero at any moment. An
  attacker holds its place from its tell through the impact, a shot
  in flight included. The rest circle, posture or reposition at 8 m
  or more and take a turn when a place frees. Zephyrling volleys and
  gunners count.
- **Every hit has a tell, in the body and on the ground.** A Cragram
  crouches and shows its ram lane on the ground; a Zephyrling winds
  up in its body and throws an expanding ring; a gunner raises the
  barrel and shows its sightline. Common attacks warn at least 0.5 s
  ahead; anything that can knock the hero off an edge (a ram, a gust
  puff, a heavy shot) at least 0.8 s, in its own colour, because near
  an edge it is lethal.
- **Warnings from off screen.** An arrow at the screen edge for any
  enemy winding up outside the view within 25 m, shown for its whole
  tell, tinted by melee, ranged or knock-off.
- **The target stays visible.** Hit light stays tight to the point of
  contact: a flash lasts no more than 80 ms and tints the target
  rather than whiting it out; dust and puffs never cover more than a
  third of its outline. Recoil, flinch and collapse tell a hit from a
  kill. Old Butterhorn, Bosun Grask and the Echoing Warden read
  through their own effects, and Zephra stays a shape, not a wash of
  light.

*Check:* the bot logs the number of committed attackers on every
frame across ten fights in each band (the road, the Underglow, the
Heights, the Crown): the maximum is 2. Every wind-up begun off screen
shows an edge arrow first, every time. Each tell can be dodged from a
neutral stance. In ten captured hit frames per band the target's
outline is visible in every one. With the sound off, a portrait clip
of one mixed road pull, one Gull deck fight and Harrow lets a viewer
tell a miss, a hit and a kill apart.

**Source.** No room does M7 well; the outside bar is GW2's fair fight
(GW2 §7.2, RPG): at most two attackers, every hit telegraphed, a
warning for an attacker off screen. Closest is Cratefall (M7 6):
"Telegraph rings and cones, off-screen attacker arrows at the screen
edge, a stagger meter with BROKEN"; its weakness ("three attack slots
on the first gate road") is why the cap here is two. Its combat media
sets the shortest wind-up at 0.5 s
(`showcase-zone-clean-room/docs/media/combat/README.md`).

### 3. Kitewick lives without you

**Lifts:** M1 4 → 6, A7 4 → 6, U10 4 → 6, M4 6 → 7.

**Build.** Kitewick runs on the ferry's bell: each time the ferry
docks, the bell rings and the town moves on to its next round. The
sun never moves, so this bell is the town's clock.

- **The dock shift, first.** Corwin keeps a two- to three-minute work
  cycle in reach of his post: he checks a pennant, signals a berth,
  coils a line. Two dockhands walk short routes, one carrying folded
  sailcloth from Tam's workshop to the dock, one crossing from the
  landing to check a mooring. All three turn and signal as the ferry
  pulls in. Each has a job idle and its own greeting; talk to one
  mid-task and they finish the exchange, then go back to work.
- **Routines for the named folk.** At least 8 of the 16 named people
  get two or three stations they walk between on the bell: Ilse tests
  a new fan on the rim, then back to her stall; Tam carries a
  finished board to the vent. A quest giver with a step waiting stays
  within 15 m of their post and keeps their marker.
- **Townsfolk.** At least 12 people who give no quests, each with an
  idle, a walk and one reaction: kite flyers on the rim, children
  chasing a loose kite, a lamplighter, a fisher lowering a line into
  the clouds. They look up and point when a happening starts, cheer
  when the hero lands in the square off the vent, and scatter if an
  enemy comes into town.
- **Other sky-farers.** At least 6 named riders on boards, each with
  its own gear silhouette, a level and a short title, who ride the
  wind rivers, fight on Goatfell and in the Heights, and gather at
  happenings, at least two at each balloon visit and kite raid. They
  travel whether the player moves or not, and never take the hero's
  kills or loot.
- **A light chat.** An icon with an unread badge in a corner, never
  lines on the HUD. Open, it shows a Zone tab and a System tab. The
  sky-farers post at most two lines a minute, at least half about
  what just happened (a happening starts, a rare is sighted, "grats"
  on the hero's level). Four to six one-tap replies and a wave, and
  someone answers. The badge clears when the panel opens.
- **A quick counter.** In every shop each sellable row offers "Sell 1"
  and "Sell all", with both quantities and totals shown.

*Check:* stand in Kitewick square for three minutes: at least 8
characters move more than 5 m, at least 4 named people reach a second
station, and two riders arrive or leave. Watch two dock cycles and
one ferry arrival: three different work loops, two complete routes
per cycle and a signal at the arrival. At a balloon visit at least 3
townsfolk react and at least 2 riders arrive within 60 s. Over 15
minutes chat holds 10 to 30 lines, a quick reply gets an answer
within 10 s, and the badge reads 0 after opening. Sell a stack of
three horns in one tap and check the marks.

**Source.** Cratefall (M1 8): "38 town and outpost NPCs, porters on
routes, named simulated adventurers with levels and titles who fight
beside you and gather at the drop, zone/trade/group chat with LFG,
'ding! grats' on a level"; U10 7: chat as an icon with a badge, tabs,
one-tap replies and emotes, and "1" or "ALL" per item in the shop. Its
weaknesses (chat at about seven lines a minute, a badge stuck at
"9+") set the two-a-minute cap. Media:
`showcase-zone-clean-room/docs/media/clips/town-life.mp4` (9 s),
`features/zone-chat.jpg`, `features/adventurers.jpg`. A7's outside
bar (a WoW or GW2 hub: routines, idle and talk loops, ambient
townsfolk) is the same shape.

### 4. Edges that hold, and a fall that costs seconds

**Lifts:** W10 5 → 7, P4 4 → 6 (with fix-first items 2, 7, 11 and
12); helps W1 and M8.

**Build.** Falling stays the danger, but only where the player chose
the risk. A path beside a drop holds, a waymarked route never snags,
and a fall sends you back near where you were.

- **Rope handrails** on every rope bridge in the zone: a waist-high
  rope on both sides that stops a walk-off and turns a knock-back
  into a bump. A jump still clears it. Glowing bridges stay
  board-only.
- **Low lips on fighting ground.** A low stone lip or rope on every
  elite and boss arena rim, with three or four deliberate gaps where
  the knock-off attacks aim; the same on the brinks that the first
  three islands' paths run beside, and on Kitewick's rim. Wild edges
  elsewhere stay open.
- **Knock-back near an edge.** An ordinary hit pushes the hero no
  more than 3 m; only a telegraphed knock-off attack can carry her
  over an edge.
- **No snags on any waymarked route.** Stalls, baskets, lamp posts,
  signs and rocks along every marked leg get rounded collision; the
  hero and the board slide along them.
- **Short walks back.** A wind shrine or kite perch within 45 s of
  running of every main-quest step, so a fall costs its fee and
  seconds, not minutes.
- **Bands rise from the hub.** No enemy pack more than two levels
  above a quest's level stands within 40 m of that quest's marked
  route.

*Check:* the bot walks every marked leg of the main quest, start to
Crown, with zero stalls over 0.3 s. Twenty knock-backs on each rope
bridge cause zero falls. A fall on any main-quest step returns the
hero within 45 s of running of it. No marked route passes within
40 m of a pack two or more levels above its quest.

**Source.** No room does W10 well; the outside bar (catalogue W10):
"a railed or blocked lethal edge wherever a path runs beside it, no
snag on a waymarked route, and the level band rising with distance
from the hub", after Wind Waker's landmark rule and WC D67, OB13.
Closest is Nalati (clean room, W10 6): roads, a bridge and
switchbacks carry the climbs and the hero never fell through terrain;
its own weakness (wedged on a fence and a cart) is why the snag sweep
is here. P4's outside bar (BotW: nothing you walk on snags) agrees.

### 5. A quiet HUD with one of everything

**Lifts:** U3 4 → 6, U11 6 → 7; helps U4 (still unscored) and W5.

**Build.** At rest the screen belongs to the sky. The HUD shows what
changed and fades what didn't, and the middle of the screen is the
game's.

- **At rest, exploring:** the minimap, one tracker of at most two
  lines (the main quest unless the player tracks another), the marks
  count and one menu button beside the map. Health shows only in a
  fight and hides three seconds after it ends; stamina shows only
  while it is being spent.
- **One chip.** One context chip under the minimap that the active
  happening, a board instruction or a boss step takes over and gives
  back to the tracked quest when done; never a second card under the
  tracker. A happening's opening line is one toast, not a card in the
  middle.
- **One toast slot.** One toast at a time in one edge slot, 2.5 s
  each, the rest queued; repeated loot lines merge into one. Level,
  discovery and quest banners sit in a band across the top fifth,
  never in the middle.
- **A clear middle.** Between 30 and 70 % of the width and 22 and
  75 % of the height draw only prompts, damage numbers, the
  crosshair and the waypoint.
- **Thumb buttons that never move.** On touch each action keeps one
  position, anchored to the safe area, in every context (on foot, in
  a fight, on the board, aiming) and in each orientation; its icon
  changes in place rather than a new button appearing, and an
  unavailable action leaves its place empty rather than greyed. At
  most seven in a fight; one large primary, about 18 % of the screen
  height in landscape; every other at least 44 pt.
- **Hints once, in the one slot,** so the player can't miss them.

*Check:* in twenty captured frames in portrait and landscape
(exploring, a fight, ranged aim, the board, a level-up, a happening
starting, a boss), the middle box holds nothing but the four allowed
things. At rest after 5 s of walking at most five HUD elements show
besides the touch controls. A loot, level and happening burst
together never shows two toasts at once. Each thumb button sits at
the same position, to the pixel, across the four contexts in each
orientation.

**Source.** No room does U3 well (best 5); the outside bar is the
catalogue's U3, from UIP 2026-11-03 and HUDG 2026-11-19: nothing
permanent and busy, one chip under the minimap that an activity takes
over, one toast slot for 2.5 s, HP only in combat, chat an icon with
a badge, right-thumb buttons that never move. The rubric's U3 to U5
anchors give the action budget and the middle box. Closest is
Driftwood (engine, U3 5): "Exploring shows a minimap, one quest chip
and a coin count; VITALS appears only in combat".

## Projected scores

After the fix-first list and the five borrows, assuming every check
passes. Only changed rows are listed; every other criterion keeps its
merged score.

| Id  | Now | After | From                                        |
|-----|----:|------:|---------------------------------------------|
| G4  |   6 |     7 | Fix 13 (camera out of the scenery)          |
| G6  |   6 |     7 | Borrow 2 (tight hit light, no whiteouts)    |
| W1  |   5 |     7 | Fixes 2-4, borrows 1 and 4                  |
| W5  |   6 |     7 | Fixes 8-10 (a beatable, fair Harrow)        |
| W9  |   5 |     6 | Borrow 1 (set pieces, sightings)            |
| W10 |   5 |     7 | Borrow 4, fixes 11 and 12                   |
| M1  |   4 |     6 | Borrow 3                                    |
| M4  |   6 |     7 | Borrow 3 (chat, sell all), fixes 15 and 16  |
| M6  |   5 |     7 | Fix 3, borrow 1 (board by 12, flight by 15) |
| M7  |   4 |     6 | Borrow 2, fixes 2 and 5                     |
| M9  |   5 |     7 | Fixes 13 and 14, borrow 2's edge arrows     |
| M12 |   5 |     6 | Borrow 1, fix 8                             |
| A3  |   6 |     7 | Borrow 2 (contact light, recoil)            |
| A5  |   6 |     7 | Borrow 2 (body tells, flinch, collapse)     |
| A7  |   4 |     6 | Borrow 3 (dock shift, routines, reactions)  |
| U2  |   0 |     6 | Fix 1                                       |
| U3  |   4 |     6 | Borrow 5, fixes 10 and 15                   |
| U10 |   4 |     6 | Borrow 3 (chat icon and badge, sell all)    |
| U11 |   6 |     7 | Borrow 5, fix 3 (the flyer lesson)          |
| P4  |   4 |     6 | Fixes 7 and 11, borrow 4                    |
| P5  |   5 |     6 | Fixes 6 and 12                              |
| P7  |   4 |     7 | Fix 17 (a clean run, by bot and by hand)    |

| Category                       |  Now | After |
|--------------------------------|-----:|------:|
| G Graphics                     |  6.3 |  6.67 |
| W Good zone, content, world    |  6.5 |  7.00 |
| M Good and fun MMO             |  5.5 |  6.33 |
| A Well animated, well detailed |  5.9 |  6.38 |
| U UI and HUD (10 scored)       |  5.5 |  6.60 |
| P Polished, no slop (6 scored) |  5.3 |  6.33 |
| **Overall**                    | 5.84 |  6.55 |

U4 and P6 stay `?` until Jake's iPhone pass. No row moves more than
two except U2 (from missing to a finished screen) and P7, whose anchor
is pass or fail: a clean level 1 to victory run with death, restart
and a "zone complete" moment is a 7; if only the bot finishes, it is
a 6 and P falls to 6.17. W9 is held at 6: meeting every notice and
set-piece check in borrow 1 would earn a 7, but no room has yet.

## Not this round

- M2 5: no con colours and no grey or yellow "!" givers by level.
- M11 4: no world clock by design (a fixed sunset); the return borrow
  is a wind-weather cycle that shifts the wind rivers, plus a daily
  board.
- G2 6 and P1 6: block props (the balloon basket, glow-bridge pylons,
  Crown pillars, the box-built crossbow) and plain close house walls.
- G5 6: one warm grade and one rock profile from road to summit.
- A1 6: the same outfit from level 1 to 12.
- A6 6: every NPC shares one body and face.
- A2 6: light feet stepping down and stopping on rock.
- W6 6: no arenas or wave fights beyond bounties and the Kite Raid; the
  Kite Raid doesn't hold its ground like the other happenings.
- W8 6: secrets are tallies; no hinted multi-step secret that pays.
- U5 6: no target frame, buffs or party on desktop.
- U6 6: no altitude cue on the minimap; givers are dots, not icons.
- M5 6: a thin long marks sink (2,152 idle at level 10); the balloon's
  "rare goods" is one tonic.
- M10 7: synthesised only, no ambience per island; unheard.
- U4 and P6: touch feel and frame rate on a real iPhone (Goatfell at
  1.9 M triangles and 420 draw calls) wait for Jake's phone.

## Where the drafts differed

- **Fifth borrow: edges (Opus) against a dock shift (Codex).** Kept
  Opus's "Edges that hold" (W10 5, P4 4: P is the weakest category)
  and folded Codex's dock shift into borrow 3 as its first, most
  measurable part, since Opus's living-Kitewick borrow already aimed
  at A7. One borrow now lifts M1, A7 and U10, and the slot is free
  for the edges.
- **Borrow 3's amount.** Opus asked for routines on all 16 named
  people, 12 to 20 townsfolk and 6 to 10 riders; Codex for 3 riders
  and a dock crew. Kept a middle that still reads as a town: the dock
  shift, 8 named people on routines, 12 or more townsfolk, 6 riders.
  Opus's "ferry every 6 to 8 minutes" was dropped: the town runs on
  each docking, whatever the ferry's period. Codex's "Sell one / Sell
  stack" joined it for the shop half of U10.
- **Rank.** Codex ranked fights first, Opus the opening. Kept the
  opening first: it lifts the most W and M rows (W1, W9, M6, M12) and
  makes the zone's promise land; fights second.
- **Ledge gunners.** Codex had them in fix-first, Opus inside the
  fights borrow. Kept as fix item 5: it is an unfair death the review
  names (an L10 killed from a perch out of reach).
- **Fight whiteouts.** Codex had them in fix-first, Opus in the
  fights borrow. Joined into borrow 2 ("The target stays visible"),
  with Codex's named bosses: it is readability work, the same as the
  rest of that borrow, not a broken mechanic.
- **Rails.** Codex railed the two opening crossings and the Crown rim
  in fix-first; Opus railed every bridge in a borrow. Kept both: the
  spots where the reviewers fell are fixes 2 and 8; the zone-wide
  rule is borrow 4.
- **Codex-only fixes kept:** the camera out of the scenery (fix 13,
  top gap 6; Opus left it for later), the Heights routes, the way home
  and slope speed (fix 12, W10 and M8 notes), the body and glaive
  overlaps (fix 11), the Talk prompt and route-after-fall (fix 15).
- **Codex-only items dropped:** walking the Cinder Gull's rigging
  (only in the room's own NEXT.md; the review doesn't name it) and the
  landscape tracker's one-word wrap (same; fix 15 keeps the contrast
  over bright sky, which the review does name). Codex's iPhone 17 Pro
  pass is Jake's, not the builder's; fix 17 records browser numbers
  for it.
- **Aim toggle.** Opus wrote that letting go drops out of first
  person; the review says it drops the narrow aimed view while the
  drawn weapon stays first person. Kept Codex's version (click aims,
  click again returns to the drawn view, holster to third person) and
  Opus's settings option for hold.
- **Loading screen.** Opus asked for four stages, tips and a toy;
  Codex for three real stages and a painted chart. Kept the toy and
  tips (they are what the bar asks for) with Codex's rule that each
  stage tracks real work and a warm start hands over at once.
- **Windglass and Harrow numbers.** Windglass: Codex's "five kills,
  three minutes from the flock" over Opus's "four minutes from the
  step", plus Opus's drift-to-hero and dip-into-reach. Harrow: phase
  one in 60 to 120 s, between Opus's 60 to 150 and Codex's 60 to 90;
  Opus's "keep his health" over Codex's "restart the current phase",
  as the kinder rule for a fall.
- **Projections.** Opus 6.5 overall, Codex 6.52. Recomputed for the
  merged set: 6.55. W9 held at 6 (Codex had 7); P7 at 7 (Opus had 6)
  because fix 17 now asks for a hand run to victory, not only a bot
  run; G4 and M9 at 7 because the camera fix is in.

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "merged",
 "review_sha": "7dfbbcf8ca594e8c840821921ae095557d98b773",
 "fix_first": ["A real loading screen",
               "A safe opening to Kitewick",
               "The windglass step finishes",
               "Old Butterhorn off the level 2 route",
               "Ledge gunners can be answered",
               "A Mossback save loads on solid ground",
               "The Storm Crown floor seam",
               "Harrow beatable, a fall keeps the fight",
               "Free Zephra shows as required",
               "No happening during a boss",
               "Snags and bodies that overlap",
               "Heights routes and a way home from the Crown",
               "The camera stays out of the scenery",
               "Desktop right-click aim toggles",
               "Main quest stays tracked, prompts current",
               "Quest items off the sell list",
               "A clean run from level 1 to victory"],
 "borrows": [{"title": "A first fifteen minutes that builds to the board",
              "criteria": ["W1", "M6", "W9", "M12"],
              "source": "Cratefall, Signal Dunes, Brasscap; outside (GW2 density)"},
             {"title": "Fair fights: two at a time, warned, and readable",
              "criteria": ["M7", "G6", "A3", "A5"],
              "source": "outside (GW2 fair fight); closest Cratefall"},
             {"title": "Kitewick lives without you",
              "criteria": ["M1", "A7", "U10", "M4"],
              "source": "Cratefall; outside (living hub)"},
             {"title": "Edges that hold, and a fall that costs seconds",
              "criteria": ["W10", "P4"],
              "source": "outside (W10 bar); closest Nalati (clean room)"},
             {"title": "A quiet HUD with one of everything",
              "criteria": ["U3", "U11"],
              "source": "outside (UIP, HUDG); closest Driftwood (engine)"}],
 "projected": {"G": 6.67, "W": 7.0, "M": 6.33, "A": 6.38, "U": 6.6,
               "P": 6.33}}
```
