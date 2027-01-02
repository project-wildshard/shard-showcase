# Round-2 brief: Sky Reach

> Written by: Claude (Opus 5.6, merger), 2026-12-26. Drafts by Claude
> (Opus 5.6) and Codex (GPT 6.3 Astra), each blind.
> Renewed 2027-01-01 against Nine Dragon R3 and Cratefall R4.

## Header

- **Room:** Sky Reach (`sky-reach`), clean room. **Author:** merged.
- **Review:** `cleanroom-sky-reach-r2/REVIEW.md`, made at
  `e932bcdd7b436c6e29734798d21321c2eae600ac`.
- **Round:** 2, a refresh. It replaces the room's current brief, because
  two of the zones it borrows from have been rebuilt and re-reviewed.
- **Overall 6.82**, eighth of the nine rooms with a current review.

| Category  |  Now | Rows under 7                               |
|-----------|-----:|--------------------------------------------|
| Polish    | 6.00 | P3 and P4 at 5, P2 and P5 at 6             |
| MMO       | 6.75 | M11 at 5, M1, M5 and M7 at 6               |
| Animation | 6.88 | A3, A5 and A7 at 6                         |
| UI        | 6.90 | U3, U5 and U11 at 6                        |
| Graphics  | 7.17 | G4 at 6                                    |
| World     | 7.25 | W10 at 5, W9 at 6                          |

- **Already fixed since the review:** nothing. The twelve commits after
  that SHA are documents, media and trailer tooling; the game's source,
  public files and page are unchanged. Every gap below still stands.
- **Aim:** MMO, animation and UI to 7 or more, and polish as close to 7
  as the evidence allows.
- **Keep:** flying, Kitewick as the town that flies, the painted gold
  and plum evening, the boss counters and the ending. Nothing here slows
  the board, moves the sun or adds a second style.

## Fix first

No polish row scored 0 to 2. These are the broken mechanics and the gaps
that stop a player. All come before any borrow.

1. **The board wedges under the Orchard bridge.** Riding low near
   (-155, 235, 13) pinned a rider for 30 seconds, the camera half inside
   the deck and half the view black.
   - *Done when:* riding at the underside from eight directions, at
     cruise and at boost, the rider is moving again within 2 seconds
     every time and the screen is never black.
2. **The ledge under Kitewick has no way back.** The only way off is to
   jump. Build a visible way up, such as steps, a net or a ladder, to
   the east stair.
   - *Done when:* from any standing spot on the ledge, on foot, without
     the board and without a death or lost marks, a player is on the
     street in under 45 seconds. Dropping below town during Oda's return
     points the bearing at the exit you can reach, and it stays there
     instead of flipping to Fisher's Cove.
3. **The camera and the hero go inside things.** The view enters cliffs,
   tents, the market's underside, the bridge and Harrow; the hero
   overlaps Oda and slides along the low cliff. Pull the camera in
   smoothly, keep bodies apart, and step first person back when a big
   foe is on top of you.
   - *Done when:* on a route through Westgate, the Orchard, under
     Kitewick, the Rootvault and all three Harrow acts, sampled ten
     times a second, the camera is never inside solid geometry or a
     body. Drawing at arm's length from Harrow leaves his wind-up
     visible. On the low cliff the feet hold, or a fall you can steer
     begins.
4. **The first sliver hunt stalls.** After chapter one the step names
   several sources and marks none; one player was still at 0 of 5 at
   15:00. Mark the nearest source that pays, keep the mark through a
   death, put the first sliver on the way in to Goatfell, and space the
   herds so a shove from one does not land you in the next.
   - *Done when:* a new player holds the first sliver within 90 seconds
     of taking the step and all five within 6 minutes, with no trip back
     to Westgate. A fight with one herd wakes no other.
5. **Nobody has finished Harrow unaided.** His 8,712 health feels
   spongy, and neither reviewer broke Zephra's circling collars without
   help. Give each live collar a broadside pause long enough for a full
   pump plus one second to aim, and tune the health to level-12 damage.
   - *Done when:* at level 12 with quest gear, on touch controls and
     with no tracking help, a hand wins in 4 to 6 minutes. Each collar
     breaks within three pauses, and a clean counter takes at least 5%
     of the bar.
6. **The first arrival at Kitewick overshoots.** The board coasts past
   the town, and from below the foot of the stair cannot be read. Lay a
   striped braking apron in line with the incoming wind: let go and the
   board stops before the far lip, hold on and it flies through. Run one
   line of gold rope from the apron to a lit arch at the stair's foot.
   - *Done when:* ten arrivals at 15 to 16 m/s, straight and turning,
     some onto the moving wharf, all stop on release with the stair in
     view. Landing low, a player finds the stair foot within 20 seconds.
7. **Jump closes the ending card.** "Keep exploring" holds the focus as
   "The winds return" opens, so a jump press dismisses it.
   - *Done when:* mashing jump, attack and dodge through the last
     hand-in and the card's first 3 seconds leaves it up. Only a fresh,
     deliberate press closes it, once, and the journal can show it
     again.
8. **Oda's lesson comes at the wrong times.** It is a wall of lines
   before first flight, and in the finale it is the default choice and
   loops.
   - *Done when:* at most two short lines stand between taking the kite
     and having control. In the finale the first choice starts the last
     ride; the lesson is offered last and can be left.
9. **First person after Continue has no hands or crossbow.**
   - *Done when:* saved with the crossbow drawn and with it holstered,
     drawing twice after Continue shows hands, weapon and a working pump
     dial each time, and holstering returns to third person.
10. **The Reach calls list is empty, and empties on restart.**
    - *Done when:* 5 minutes into a new game it holds at least three
      calls. After a quit and Continue the same lines, order, unread
      count and mute setting are there, with no duplicates.
11. **A broken line:** "Choose Take the line at the Kite Run pennant".
    - *Done when:* it reads "Take the line at the Kite Run pennant",
      following it starts the ride, and no other line of talk contains
      button wording.
12. **A full quit may bring back an older save.** The room's own notes
    report it; neither reviewer could reproduce it, and it is not ruled
    out.
    - *Done when:* in one browser profile at one address, a reload, a
      reopened tab, a normal quit and a forced quit are each tried five
      times, right after a new objective and at the earned ending.
      Quests, level, board, marks and rewards match every time, and the
      ending pays once.
13. **One unbroken run.** Nobody has yet gone from level 1 to the ending
    card on one build by ordinary play.
    - *Done when:* one such run is recorded with no edited save, no
      teleport and no boosted damage. It includes a death, a full quit
      and a Continue.

## Five borrows, ranked

### 1. Every ledge finished, and every fall a way home

**Lifts:** P3 5 → 7, P2 6 → 7, P4 5 → 6, W10 5 → 6, G4 6 → 7 (with
fixes 1, 2, 3 and 6).

**Build.** In a zone about falling, players see undersides as often as
streets. Make the low side of the Reach a real place, looked after by
the people who hang the nets and lamps, and make it always lead back up.

- **Finish eight named spots:** the ledge under Kitewick; the dark
  stretch under the market; the foot of the east stair; the underside of
  the Orchard bridge; the long low cliff on the way back; the
  Rootvault's shaft and outer wall; the shore of Fisher's Cove; and the
  Westgate cliffs you pass in a fall. Each gets a broken outline of
  roots, ribs or hanging rock, one worked thing someone put there (a
  mooring, a drying line, pegged braces, a brass inspection landing),
  and rock whose bands do not repeat across the view. Give the shaded
  ones warm reflected light. Let each line of braces or roots point at a
  way out.
- **Mend what breaks the style.** Replace the flat-card blossom and the
  six-sided flower clumps with layered clusters. Fade things in front of
  the hero as one soft shape, not dots. Give the cloned raiders three
  faces and builds. Move the starting kite and lamp posts out of the
  launch view.
- **Edges that hold on foot.** Where a marked path runs within 2 m of a
  deadly drop, a rail, kerb, rope or planting stops a walk or a slide.
  It does not stop a jump, a board launch or a knock-off: falling stays
  the danger, but never from one stray step. Leave launch gaps, each
  dressed with two pennants so it reads as a door.
- **A way home from every landing.** Wherever a falling player can
  stand, a lifting gust, net hoist, ladder or board launch is in view,
  always with the same small cyan streamer.
- **Things you hit move.** Lanterns, pennants, crates and baskets near
  paths swing, tip or roll when walked into, fanned or ridden past, and
  settle without a jitter.

*Done when:* at each of the eight spots, a full turn stopping every 45
degrees, looking level and then up, shows no bare band of rock wider
than a third of the frame, no flat-card plant within 5 m and no dotted
screen. Walking every marked route with the stick held 20 degrees toward
the drop causes no fall. A player dropped at 60 random points under the
islands is, wherever they land, back on a marked route within 60 seconds
and never stuck for more than 5.

**Source.** Outside bar for W10 and P4, where no zone passes 6: a railed
or blocked lethal edge beside every path, no snag on a marked route, and
Breath of the Wild's rule that what you hit moves. The finish follows
Driftwood R3's P3 (7, joint best): "A full turn in Port Barnacle has no
bad side ... Backs and undersides seen from the zipline and the water
are real". The way home follows Brasscap R3's W10 (6, joint best): "a
missed jump on the train is put right".

### 2. The Reach has weather: three airs on one clock

**Lifts:** M11 5 → 7, W9 6 → 7 (with fix 4).

**Build.** The sun never moves here, and that stays. What changes is the
wind. The stolen wind leaks out of the Crown in turns, and everyone
lives by what is blowing. It must change where you can go, not only the
mood.

- **Three airs in a fixed round of about 12 minutes.**
  - **Fair air**, about 6 minutes: the Reach as it is now.
  - **High air**, about 3 minutes: a curtain of warm, bright rain sweeps
    the islands from one side to the other. Cloth stands straight out,
    wind rivers run a quarter faster, and three **high roads** open
    between far islands. Decks stay wet for a minute after.
  - **Still air**, about 3 minutes: haze lies flat, pennants hang, and
    the cloud sea sinks to bare four **low shelves** that are under
    cloud at all other times. Glow bridges burn brighter.
- **You see it coming.** The rain front or falling haze shows from town
  at least 40 seconds ahead. Kitewick's bell has a peal for each air,
  and a small vane on the minimap's rim shows this air, the next one and
  the time left.
- **Each air pays.** High air brings one rare flyer and one race line
  with its own best time. Still air bares one shelf cache a round, in a
  different place, with something to wear or fit to the board.
- **People know.** Stallholders pull the awnings in for high air,
  fishers go down to the shelves in still air, and five townsfolk have a
  line for each.
- **A reason to come back.** A journal page, the Wind Almanac, has 12
  entries, each filled by being somewhere in the right air, with a board
  pennant at 4, 8 and 12. The clock runs on while the game is shut, so
  Continue may open in a different air.
- **Fair and safe.** The ordinary route is always open, and no main step
  waits on an air. A road or shelf gives 20 seconds' warning, then a
  lifting gust, before it closes. Boss fights and interiors ignore the
  clock, and nothing in the frame ever goes black.

*Done when:* one round watched from Kitewick's square brings all three
airs on time, each with its bell and vane, and three stills from the
same spot are told apart at a glance. A rider can take all three high
roads and stand on all four shelves in their air, and cannot at other
times. Two fresh quarter hours, one of them with a missed landing, each
hold at least 23 new things to see or hear about, with no gap over 90
seconds. Loot, chat and repeated prompts do not count.

**Source.** Driftwood R3's M11 (8, joint best): "Day and night, storms
and a visible tide clock all change what you see and can reach"; see
`docs/media/clips/the-tide-comes-in.mp4` in its repo. Pine Hollow R3's
M11 (7) shows a fixed sun does not bar a 7: "Showers build, pass and
leave wet ground behind", beside deeds and contracts to return for; see
`docs/media/features/rain-p.jpg` in its repo. For pace, Brasscap R3,
Driftwood R3 and Nine Dragon R3 share the best W9 (8).

### 3. Blows that land

**Lifts:** M7 6 → 7, A3 6 → 7, A5 6 → 7 (with fix 5).

**Build.** The fan, the glaive and the crossbow should feel like wind
with a body behind it. Today no pause on contact can be seen, bloom
hides the hero, big foes barely react and deaths are quick fades.

- **One timing plan per weapon.** The fan is quick; the glaive has a
  clear gather, a long arc and a planted finish; the bolt recoils
  through the shoulder and the pump is worked by hand.
- **A pause you can see.** The world holds for about 0.07 seconds on a
  light hit, 0.1 on a heavy or full-pump hit and 0.15 on a kill or a
  counter, with a small camera kick along the blow. A paper-cut flash at
  the contact point, no wider than the foe, replaces the full-screen
  bloom.
- **One sign says what to do, and when.** A small paper pinwheel stands
  over each foe about to strike, and over nobody else. It has three
  shapes for the three answers: turn it with the fan, step across, get
  clear. For the last 0.4 seconds before contact it snaps open and goes
  cyan: answer now. The edge arrow for a foe off screen has the same
  shape and the same snap, and the soonest blow is drawn largest.
- **The counter counts.** Turning a blow or stepping across it while the
  sign is cyan opens one short fan counter: rear foot planted, ribs
  snapped open on contact. An early answer still saves you but opens
  nothing. After the counter an ordinary foe reels for a second and you
  choose: finish him, or gust him away, over the edge if one is near.
  The fan's third swing is a finisher that comes only on rhythm.
- **Bodies answer.** A ram digs in and buckles, a raider spills wind and
  folds a wing, a sentinel comes apart in blocks, Harrow braces behind
  his fan and staggers. Ordinary foes have a light flinch, a heavy
  stagger and two endings chosen by the blow: a tumble off an edge you
  can watch, or a fall that lies for at least 1.2 seconds.
- **The body warns before the floor does.** Each of the eight commonest
  foes has one wind-up pose readable in black outline, held for at least
  0.4 seconds, that starts before its ground mark is drawn.
- **Fair crowds.** Never more than two foes commit at once, and three
  raiders never land in the same second.

*Done when:* stepped frame by frame, one hit from each weapon shows
gather, contact, pause, reaction and recovery, and the flash never hides
the hero. In two equal 20-second openings with the same gear, well-timed
counters take about twice the health that repeated taps do. Of 30 right
answers given on cyan, across the three shapes and on touch controls, at
least 28 do what the sign promised, and none given before it opens a
counter. Shown the eight wind-ups in black with no floor marks, a viewer
names at least seven.

**Source.** Brasscap R3's A3 (8, joint best): "The blade is on the
target twelve frames into the cut and through it nineteen frames later
... hits stop the frame for a moment, and beaten men drop, kneel or
fold"; see `docs/media/clips/maul-quake.mp4` in its repo. The sign and
the choice follow Nine Dragon R3's M7 (8, the only zone there): "a ring
that turns blue when to press, off-screen arrows, then Counter, Throw
and Finish"; see `docs/media/combat/parry-p.jpg` in its repo. Its
faults, warning arrows piling up and cue text carrying small motions,
set the largest-first arrow and keep the body's warning below. Driftwood
R3's M7 (7), "Timed play did twice the damage of mashing", and A5 (8,
joint best), "Wind-ups read before the ground marker does"; see
`docs/media/clips/sword-fight.mp4` in its repo.

### 4. Other riders, and a town at work

**Lifts:** M1 6 → 7, A7 6 → 7 (with fix 10).

**Build.** The Reach calls speak of other people, but nobody is ever out
there. Put them in the sky, and give the town a working day.

- **Six named riders**, each with a level, a trade, a board or kite
  colour you can pick out at 100 m, and a loop across at least three
  islands. Two or more are always in the air within sight of the main
  route.
- **They do things without you.** Two leave Tam's counter for Goatfell:
  one tests a sail, banks into the gust and signals a safe landing, the
  other kneels at fresh tracks and calls in a real sliver source. Others
  race the Kite Run, hunt rams and turn up at a Starfall or a raider
  landing to do a modest part of the work. They take no kill, loot or
  credit from you, and never stand in a doorway, on a prompt or on a
  landing.
- **They say what is true.** A call names something in the world now,
  such as a rare on Goatfell or rain over the Heights. There are three
  replies that change something: mark it, I am coming, race me. At least
  40 lines, none repeated within 15 minutes.
- **A working round for ten townsfolk**, four stops each, tied to their
  trade: carry cloth from the wharf to Ilse's table, trim a lamp, haul a
  net, sweep the square, sit and eat. Hands touch the thing they work
  on. The rest look up when the whale goes over, a raid bell rings or
  you land hard beside them.
- **Talk with the body.** The six main speakers each get four gestures
  of their own, using their props, and one change of stance in any talk
  longer than four lines.
- **The town remembers.** After a beaten raid, the town's first flight
  and the ending, the street shows it for a while with bunting, dancing
  pairs or a mended awning, and three people mention it.

*Done when:* five untouched minutes in the square show eight townsfolk
changing place, five kinds of work and at least two riders passing or
landing. One rider followed for 5 minutes finishes a loop and does two
jobs. Nine marks out of ten from a call lead to the thing it named.

**Source.** Pine Hollow R3's M1 (7, joint best): "named hunters ride
out, fight beside you and report sightings you can mark. They were
already killing wolves when the reviewers reached the horn"; see
`docs/media/clips/the-hunters-chat.mp4` in its repo. Its faults, canned
reports and riders in your way, set the limits above. The town follows
Brasscap R3's A7 (7, joint best): "People lean, work, hammer, take off
their hats"; see `docs/media/clips/homecoming.mp4` in its repo.

### 5. One quiet slot on the phone, a full deck on the desk

**Lifts:** U3 6 → 7, U5 6 → 7, U11 6 → 7 (with fix 8).

**Build.** The phone screen should be sky. The desktop screen should
have what a long-time MMO player reaches for. Both keep the storybook
cloth and brass.

- **One next-step slot** under the minimap. Joining Lantern Tide lends
  it to the Tide's clock and shrine count; winning, leaving or running
  out of time gives it back. A happening that runs out says there, in
  one line, what was lost.
- **One notice at a time**, one line, 2.5 seconds. Loot of the same kind
  adds up in one line, and the history stays in the Reach. The start of
  a job is the hard moment: the speaker's last line, the job's title and
  the new next step take turns, and none covers a face.
- **At rest**, after 6 quiet seconds, the phone shows only the minimap,
  the slot, the travel buttons and one kite tab with an unread dot that
  opens the five menus. Health fades once a fight is over and settled.
  Fight buttons, seven at most, return the moment a foe notices you.
- **Hints once.** Field signs are taught at the first coloured plate and
  the catch on the first dive, in ten words or fewer, in the lower
  third. Each clears on use and is remembered through death and
  Continue. One help page keeps them all.
- **A real desktop layout.** A chat pane at the lower left with Calls,
  Journey and Battle tabs that fades when idle and while you aim; a row
  of buff and board-fitting icons with time left; cooldown sweeps on the
  bar; and a tracker for the main step and two chosen extras. No text is
  under 14 pixels at 1440 by 900.

*Done when:* fifteen recorded minutes in portrait, with a Tide, a reward
in the middle of it, a side story taken as it runs, a fall and two
retries, never show more than one slot line and one notice. No hint
appears twice, and at rest the middle of the screen holds only prompts
and the waypoint. The same holds on its side. On the desktop, one busy
fight shows chat, buffs, target, bar, map and tracker with nothing
overlapping.

**Source.** Mossgate R3's U3 (7, joint best): "At rest only the
book, tracker, minimap and thumbs ... an event can take over the
next-step slot"; its loot lines three deep are one failure to test
against. Nine Dragon R3's U3 (7, joint best) "fades to almost nothing
when you walk"; see `docs/media/hud/walking-p.jpg` in its repo. Its
"Notices stack at the moment something starts" is the other failure. For
the desk, Driftwood R3's U5 (8, joint best): "hotbar with key labels and
cooldowns, target frame, XP bar, square map, tracker, party list and
chat. Panels open as windows, not blown-up phone sheets"; see
`docs/media/hud/exploring-d.jpg` in its repo. Cratefall R4's U5 (7) is
the warning: very small text, and older chat that "competes with
aiming". For hints, Driftwood R3's U11 (7, joint best): "once at the
moment of use".

## Projected scores

Only the rows a fix or a borrow touches. The rest stay as reviewed.

| Row | Now | Then | What moves it                              |
|-----|----:|-----:|--------------------------------------------|
| P2  |   6 |    7 | Borrow 1: cards, dots, clones gone         |
| P3  |   5 |    7 | Borrow 1: eight raw spots hold a full turn |
| P4  |   5 |    6 | Fixes 1 and 3, borrow 1                    |
| P5  |   6 |    7 | Fixes 1, 2, 9, 10 and 12                   |
| M1  |   6 |    7 | Borrow 4, fix 10                           |
| M7  |   6 |    7 | Borrow 3, fix 5                            |
| M11 |   5 |    7 | Borrow 2                                   |
| A3  |   6 |    7 | Borrow 3                                   |
| A5  |   6 |    7 | Borrow 3                                   |
| A7  |   6 |    7 | Borrow 4                                   |
| U3  |   6 |    7 | Borrow 5                                   |
| U5  |   6 |    7 | Borrow 5                                   |
| U11 |   6 |    7 | Borrow 5, fix 8                            |
| G4  |   6 |    7 | Fixes 3 and 6, borrow 1                    |
| W9  |   6 |    7 | Fix 4, borrow 2                            |
| W10 |   5 |    6 | Fixes 1, 2 and 6, borrow 1                 |

| Category    |  Now | Then |
|-------------|-----:|-----:|
| Polish      | 6.00 | 6.83 |
| MMO         | 6.75 | 7.08 |
| Animation   | 6.88 | 7.25 |
| UI          | 6.90 | 7.20 |
| Graphics    | 7.17 | 7.33 |
| World       | 7.25 | 7.42 |
| **Overall** | 6.82 | 7.19 |

Polish stops short of 7, as it does in every zone reviewed so far. P4
and W10 are held at 6 because no zone has passed 6 in either. M7 is held
at 7, though one zone now has 8, until a hand beats Harrow. P7 is held
at 7: fix 13 is proof of the game, not a change to it. If that run holds
up and a review raises P7 to 8, polish is 7.00 and the overall 7.21. The
two-point rises, P3 and M11, are the likeliest to fall short. U4 and P6
stay unscored until someone plays on a real phone.

## Not this round

- **Loot with feel and a long sink for marks (M5, 6).** The first thing
  to add next. Shelf caches and pennants help, but no gain is claimed.
- **Richer caches off the line (W8, 7), puzzles and a race clock on the
  Kite Run (W7, 8).** At the bar.
- **Plastic faces close up (A6, 7).** For a pass on the cast; only the
  raiders change here.
- **A richer loading card and the 7.28 MB first download (U2, 7).** Wait
  for a real phone.
- **The minimap's stacked layers at Kitewick (U6, 7).** Fix 6 treats the
  worst case.
- **Recorded music and voices (M10, 7).** Jake has to listen first.
- **A moving sun.** The zone's own description fixes it in place.

## Where the drafts differed

**Fixes.**

- *Both had:* the bridge, the ledge, the camera, the first sliver, the
  ending card, Oda's lesson, the crossbow, the calls, the broken line
  and the save rollback. Joined; the Codex draft's bearing and
  low-cliff checks went into fixes 2 and 3.
- *Harrow and the collars:* an Opus fix, and part of a Codex borrow.
  Kept as a fix, since neither reviewer could finish him unaided. The
  numbers join both drafts.
- *The first Kitewick arrival:* an Opus fix, and the centre of a Codex
  borrow. Kept as a fix with the Codex apron and rope, the clearer
  build.
- *The unbroken run:* Opus only, inside its save fix. Kept as its own
  item, because the review saw no such run.
- *Dropped for lack of support:* none.

**Borrows.**

- *Finish and edges:* Opus had one borrow, Codex two (guarded edges and
  the dock; the view from below). Joined as one, with the dock moved to
  fix 6. Opus listed twelve spots, some of which the review never calls
  raw, and it praises the Crown's underside. Cut to the eight it
  supports.
- *Raiders' faces:* both drafts left them out, yet both raise P2 to 7.
  The review names the clones in that row, so three raider builds were
  added to borrow 1.
- *Weather and riders:* Codex had one borrow with a single shower and
  two scouts, and took M11 to 6. Opus had two borrows. Kept as two,
  since M11 is the room's weakest MMO row and a shower alone changes
  little. The Codex scouts and its two timed quarter hours are in. The
  Opus plan was trimmed: three high roads for four, four shelves for
  six, six riders for eight, ten townsfolk for twelve, no fourth air.
- *Combat:* both had it. Opus gave the timing and the reactions, Codex
  the counter and the equal-openings check.
- *HUD:* both had it, but Codex left the desktop out. Kept, because the
  review lists the desktop HUD among its top ten gaps. The Codex
  takeover by Lantern Tide and its kite tab are in.

**Sources.** Codex cited Pine Hollow R3 for townsfolk animation (A7),
but that row is only 6 there. Brasscap R3 (7) is used instead.

**Scores.** Codex took P4 and W10 to 7, above any zone, and Opus took P7
to 8 on a recorded run. Neither was kept, so polish is 6.83 here against
7.00 in both drafts.

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "merged",
 "review_sha": "e932bcdd7b436c6e29734798d21321c2eae600ac",
 "fix_first": [
   "Board wedges under the Orchard bridge",
   "Ledge under Kitewick has no way back",
   "Camera and hero go inside things",
   "First sliver hunt stalls",
   "Harrow and the collars unfinished unaided",
   "First Kitewick arrival overshoots",
   "Jump closes the ending card",
   "Oda's lesson too long, and loops in the finale",
   "First person loses hands and crossbow after Continue",
   "Reach calls empty, and lost on restart",
   "Broken line at the Kite Run pennant",
   "Full quit may bring back an older save",
   "One unbroken run from level 1 to the ending"],
 "borrows": [
   {"title": "Every ledge finished, and every fall a way home",
    "criteria": ["P3", "P2", "P4", "W10", "G4"],
    "source": "outside bar (W10, P4), Driftwood R3, Brasscap R3"},
   {"title": "The Reach has weather: three airs on one clock",
    "criteria": ["M11", "W9"],
    "source": "Driftwood R3, Pine Hollow R3"},
   {"title": "Blows that land",
    "criteria": ["M7", "A3", "A5"],
    "source": "Nine Dragon R3, Brasscap R3, Driftwood R3"},
   {"title": "Other riders, and a town at work",
    "criteria": ["M1", "A7"],
    "source": "Pine Hollow R3, Brasscap R3"},
   {"title": "One quiet slot on the phone, a full deck on the desk",
    "criteria": ["U3", "U5", "U11"],
    "source": "Mossgate R3, Nine Dragon R3, Driftwood R3"}],
 "projected": {"G": 7.33, "W": 7.42, "M": 7.08, "A": 7.25, "U": 7.2,
               "P": 6.83}}
```
