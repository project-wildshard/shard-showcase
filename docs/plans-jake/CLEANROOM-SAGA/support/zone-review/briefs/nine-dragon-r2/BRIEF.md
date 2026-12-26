# Round-2 brief: Nine Dragon

> Written by: Claude (Opus 5.6, merger), 2026-12-26. Drafts by Claude
> (Opus 5.6) and Codex (GPT 6.3 Astra), each blind.

| Item       | Value                                                 |
|------------|-------------------------------------------------------|
| Room       | Nine Dragon (clean room)                              |
| Review SHA | `620d5cd5e04a40bffe3511d1847235e1b097da94`            |
| Overall    | 6.79                                                  |
| Weakest    | Polish 6.00, UI 6.30, MMO 6.67, animation 6.88        |
| Holding    | World 7.42, graphics 7.50                             |

The city, the 20 missions, the bosses and the side games are the
strength: leave them as they are. The work is the first minutes, the
faults every player sees, and what there is to do between missions. No
game code has changed in the room since the reviewed SHA, so expect
every fault below to be there still; confirm each before fixing it.

## Fix first

In this order: what every player meets, then what some meet, then proof.
Items marked (own list) come from the room's own list of known faults,
not from the review.

1. **The hollow train coach.** On desktop the coach in mission 2 has no
   roof and no sides: window panes float over the track and the Rail
   King is fought on air. The coach passes 17 values between its two
   shader stages and a browser allows 16 by default. Send fewer.
   *Check:* three cold desktop loads of the fight show roof, sides and
   van with no shader error; the phone layouts still show the simpler
   coach; every other mission's vehicles load once on desktop without
   that error.
2. **The boarding ramp, and the way back.** The first path is a narrow
   mouth over a long drop, and both reviewers fell on their first try.
   Widen and light the mouth, close the open edge beside it, and make
   the footing match the rail one sees. After a fall the tracker names
   the stair up and points at its foot, not the square above. *Check:*
   ten fresh starts steering roughly at the marker, five by touch, all
   board without a fall; from six landing spots below, the tracker alone
   brings a player back in under two minutes.
3. **The workshop on show.** Players see frame times, "Rough version.
   Not finished.", a Fly button, a voice-tool credit in Settings, "Still
   rough on a phone" on the title, and "13 shaders" while loading. Keep
   them behind an address only the makers use; credits go on the credits
   page. *Check:* a fresh profile on the plain address sees none of them
   in 15 minutes, in all three layouts.
4. **The dead bow.** F, 5 and the Bow slot do nothing, and the Crossbow
   string paid for The Wall is useless. Borrow 3 makes them real. Until
   it ships, hide all of them together and pay The Wall with something
   that works, without taking away a string already earned. *Check:*
   every key on the list does what it says.
5. **Stand-ins in plain view.** In phone layout the Night Market's
   people stay flat and faceless at arm's length after 45 seconds, and
   awnings, signs and house fronts keep plain boxes. A grey box stands
   on the last rooftop. Finish them, and add six tunics so neighbours
   differ. *Check:* anybody within 6 m has a face and cloth within two
   seconds, in ten spots, both phone layouts; no plain box on the walk
   from the square to the market or on the last roof.
6. **Blocked views.** The gorge films the underside of an awning and The
   long table a sheet of iron. Some talks film a post, a hat or the
   hero's back, and the opening behind Yun is plain black. The Night
   Market and mission 2 borrow the square's loading picture. *Check:*
   every lookout in the city shows what it is named after in the middle
   of its picture; both speakers stay visible through every cut of a
   talk; those two places have their own picture.
7. **Say what to do.** The ending's choices do not say that the key must
   be held, and the walk to the red door is a name and metres. Kang and
   the last duel say Blocked again and again before they say why. The
   lamp race and the rivets do not show the next lamp, and the kite does
   not say how to win line back. *Check:* somebody new finishes each
   from its prompts alone; the second Blocked in a row says why.
8. **The bead table** opens at a stake of five while every bet allows
   four. *Check:* the first bet, left untouched, is accepted.
9. **The ten-man wave in mission 1** runs six minutes with nothing new.
   Cut it to about two, or change something every 40 seconds. *Check:*
   no minute in the first 15 without a new sight, line or rule, and
   mission 1 pays inside them.
10. **Contracts that take themselves.** Walking into a district takes
    its contract and puts it over the side job being followed, and a
    sale can't be undone. *Check:* a contract is offered, never taken;
    the last eight things sold can be bought back at the same price.
11. **Falls, traps and stuck fights.** He perches on stair rails and
    wedges behind crates. From the own list: 20 open edges, 18 edges
    from which a leap kills though the city promises that none does,
    Engine Row's railing with five gaps and its bar across the Last
    Stair, rock homes without landings, a man nobody can reach who
    stalls a fight, and mission 6's stair, cleared within three tries by
    19 clumsy players of 30. *Check:* the edge walk is green; all 18
    leaps open the umbrella; the Last Stair is walked both ways without
    a jump; a stranded man comes another way or leaves in 60 seconds;
    the stair gives 27 of 30.
12. **Small things.** The hero sinks a centimetre a minute into the
    cable car roof while a talk waits. Tsui's cards lie on the fight
    log. The floor at The Well's noodle counter is black on phones (own
    list). After the hook crossing the brake is easily lost from sight.
    Good cats live on one stair, and the Bird Market's cages show light,
    not birds. *Check:* each looked at once in all three layouts; a new
    player meets a cat and a moving bird before mission 4.
13. **One unbroken run.** Nobody has played levels 1 to 20 in one line.
    *Check:* one save goes from a new game to the ending with no staged
    start, debug travel or forged save, with one death and one reload on
    the way, and every place where it got stuck is logged.
14. **A person plays on a real iPhone.** Never tried. From Play to the
    end of mission 2, then five districts, upright and wide: does the
    page reload, does it get hot, what is the frame rate, do both thumbs
    reach everything, how long are the stalls on entering a district?
15. **A person listens.** Nobody has heard the game. The first three
    missions, one boss and half an hour of the free city with sound on:
    note any line, blow or tune that is wrong, missing or repeats too
    often, and whether captions match and each slider works.

## Borrow 1: Streets that hold you

**Lifts:** P4 6 → 7, P3 6 → 7, W10 6 → 7; with fixes 2 and 6 also
W1 7 → 8 and G4 6 → 7.

**Build:** The city is the hero of this game, and in ordinary streets it
still trips him, hides him and drops him. Take one district at a time,
those of missions 1 to 6 first, and finish four things in each.

- **Edges.** Wherever the arrow leads beside a drop of more than 3 m
  there is a rail, a planter, a stall back or a kerb he must jump to
  pass. Leaping off on purpose stays free, and every landing has a way
  back up in sight. A real plank or beam looks like one from 10 m off:
  rope, lamps, a painted edge.
- **The next mark in sight.** At each fork of the way home the next sign
  shows before the last is lost: the cinnabar and gold of Dragon Gate
  Square on stair cheeks, lift doors and hook brackets.
- **Nothing that catches, and a view that stays out of walls.** Posts,
  crates, stall corners and stair rails turn a running man aside. The
  view pulls in before it meets a wall, awning, girder or body, then
  eases out; a post that still stands between thins to a ghost. Hanging
  lanterns, washing, baskets and stools swing or tip when he, a thrown
  guard or the umbrella touches them, and never block a way.
- **No bad side.** At each travel stop, turn once round: no bare wall
  wider than 4 m, no empty black shop back. Use what the street makes:
  posters, meters, pipes, shrines, shutters. The big stairwell walls
  come first. From the roofs the city's edge ends in haze and the lights
  of the plain, not in a cut line.

*How to check:*

- A bot walks the arrow's way through missions 1 to 6 five times, its
  stick up to 20 degrees off: at most one fall in all, and never two
  seconds of standing still while it pushes forward.
- Ten minutes in the six tightest lanes, with a fight in each: the hero
  is hidden for more than half a second at most twice, and the view is
  never inside anything.
- Eight pictures at each travel stop, one every 45 degrees: none fails
  the wall rule.

**Source:** the outside bar. No zone passes 6 on W10 or P4, and Nine
Dragon already shares that lead. The catalogue asks for Wind Waker's
landmark always in view and railed lethal edges, and Breath of the
Wild's camera and things that move when hit. The full turn is the shape
of Driftwood R3's port, which "has no bad side", and of Signal Dunes
R2's six-way orbits (P3, 7 in both).

## Borrow 2: A quiet screen, and the street on the wire

**Lifts:** U3 5 → 7, U10 5 → 7, U6 6 → 7, M4 6 → 7; with fix 3 also
U11 4 → 6.

**Build:** Take away what nobody needs, and use the room for the one
thing that is missing: other people to talk to.

*The quiet half.*

- With nothing to fight, only the round map, one line of mission and the
  buttons stay. Health and breath fade four seconds after they are full
  and return at once with a blow, a sprint or a foe who has seen him.
- One slot for news: a find, coins or a level, one at a time, about 2.5
  seconds each, then to the log. A contract, a duel or a power cut
  borrows the mission's line and gives it back.
- A control hint shows at first need, goes when he has done it, and
  never comes back, even after a reload.
- The round map says up and down. A mark more than 4 m higher or lower
  wears a small arrow, one on another storey turns pale, and the
  followed mark has a bright rim. In a crowded market it shows only
  foes, the goal, the nearest way up or down and the nearest stop.

*The wire.*

- The radio menders of Hum Street have strung a party line from house to
  house. It is written, not spoken. On a phone it is one icon with a
  count; on desktop a five-line window, lower left, that Enter or slash
  opens. It has two tabs: Street, and Fights, where the fight log goes.
- Twelve named climbers use it, each with a trade and a way of talking:
  a night porter, a lift girl, a kite cutter. They talk about what is
  true now: the shower, a cut street, a head who is back, the district
  he has just reached. At least 80 lines, none twice in half an hour.
- He answers with six set lines, one tap or one number key. Three are
  useful and each puts a mark on his map, or says honestly that there is
  nothing: the nearest way up, who needs a hand, is anything going on.

*How to check:*

- On a quiet minute of the Night Market floor no more than three things
  besides the buttons are on the screen, in all three layouts. After a
  blow health is back within a quarter of a second.
- From The Well, with the goal in the square above, five people who do
  not know the city say from the small map alone that it is above them
  and which way leads up.
- In 15 minutes the wire carries 10 to 20 lines, four of them about
  something one can walk to. Every set line gets a reply that fits
  within five seconds, and all three marks lead somewhere real.

**Source:** Mossgate R3, the only zone at 7 on U3: at rest only its
book, tracker, map and thumbs stay, health comes up in a fight and an
event takes over the next-step slot; a question behind its chat badge
gets a situational reply (U10, 7; M4, 8). Signal Dunes R2 gives the
unread badge, the combat log inside chat and six one-tap replies, one of
which gave a useful pin (U10, 7).

## Borrow 3: The arc crossbow

**Lifts:** M9 4 → 6, M5 6 → 7 (with borrow 5).

**Build:** The empty slot gets the weapon this city was meant to have: a
crossbow whose charged bolt carries a current that jumps between men
standing on wet ground. It adds the second kind of fighting, and the
first-person view that the key list already promises.

- **When.** After mission 3 the smith on Dragon Gate Square hands him
  one, and teaches it on three swinging shop signs. From then on it
  works in missions, in the free city and on the train. Only a duel
  whose rule is about the blade may ask him to put it away, and says so.
  Saves already past mission 3 find it waiting at the smith's.
- **How it is held.** Drawing goes into first person at once: hands, the
  bow's arms, a bolt in the groove, a sight. Striking with the blade or
  putting it away comes back over the shoulder in under a third of a
  second. On desktop F draws it, the left button shoots, and the right
  button looks down the sight, stays when let go and leaves on a second
  click; 5 looses the charged bolt. With the blade in hand the right
  button is still the heavy cut. On a phone the big disc becomes the
  shot and one small disc the sight; no button moves.
- **How it shoots.** Eight bolts, won back from men and at any smith;
  loading takes about 1.5 seconds and is seen in the hands. A held draw
  of 0.7 seconds charges the bolt: on wet ground it jumps to at most two
  more men within 4 m, with a blue line across the puddles. A bolt
  staggers a man who is winding up.
- **What it is for.** Men the blade must chase: the slinger, the
  marksman, the toll gun, the dropper on his roof. And the city itself:
  cut a sign's cable to drop it on a gang. Hang 24 such things, three in
  each of eight story districts.
- **Something to want.** Three crossbows between levels 4 and 18, each
  with its own habit: a quick light one, one with two bolts, a heavy one
  for shots across the gorge. The Crossbow string from The Wall loads a
  quarter faster. The first upgrade costs about what two early contracts
  pay, and the shop shows the trade before he buys.
- **Blade first.** Alone it is slower than the blade against a gang of
  the same level: it opens a fight or breaks one up.

*How to check:*

- At levels 4, 10 and 18: draw, shoot, sight on, let go, sight still on,
  click, sight off, cut. Every step works in the free city, in a mission
  and on the train, in all three layouts.
- A charged bolt on wet ground hits two or three men; on dry planks one.
- A gang of four with a slinger falls faster with both weapons than with
  either alone in eight of ten tries.
- An old save with the string earned loads, wears it and loads bolts
  faster.

**Source:** Brasscap R3, M9 (8): drawing goes to first person at once
with hands, sights and reloads, blades stay in third, and right click is
a toggle both reviewers checked. Signal Dunes R2 (M9, 8) gives
draw-and-release and the touch aim toggle. Brasscap's M5 (8) is the
shape for weapons with traits, fittings and an early goal in the shop.

## Borrow 4: The company cuts a street's light

**Lifts:** W11 6 → 7, M11 6 → 7.

**Build:** Light is what people here fight over. Make that the city's
one big public event, which anybody can see from across the gorge.

- **A real night first.** The sky follows the clock that the shops
  already keep: a second, deeper blue sky with the same lamps burning
  brighter against it, turning over at least a minute. A player meets it
  within 40 minutes of free play and it lasts long enough to walk two
  districts. The streets under the river never see the sky and stay as
  they are. Missions keep the sky they were staged under. No second set
  of textures: phones have no memory to spare.
- **The cut.** Every 12 to 15 minutes of night the company switches off
  one district. From any roof a whole face of the city goes black from
  top to bottom in three seconds and one red flare climbs over it. The
  wire carries the street's name and the time left. Eight districts can
  be cut, each at its own level.
- **What to do.** Six minutes. Three switch boxes at three heights,
  reached by stair, hook and umbrella, are won from lamp breakers and
  the company's guards and held for 20 seconds each. Each brings back a
  third of the street, lamp by lamp; the last brings a crowned foreman.
  Somebody who would rather not fight carries eight lamps to people
  stuck on the stairs, for the same share.
- **Losing and winning.** Lost, the street stays dark until morning: its
  shops shut, two more gangs of lamp breakers walk it, and people speak
  of it. Its ways and its travel stop stay open. Won, it pays about a
  contract and a half, and noodles there are free for the night.
- **Never in the way.** No cut begins in a mission, a duel, a talk or a
  side game, or in the district the story is using.

*How to check:*

- Stand on Kite Roofs for one night without touching anything: at least
  one cut starts, is seen, runs out and leaves its street dark.
- Play one to a win, one to a loss and one without a blow struck. All
  three endings show, and the street remembers until morning.
- Two pictures from one roof, evening and night, can be told apart at
  the size of a thumbnail, and a night with a cut adds no more than
  50 MB on a phone-sized run.

**Source:** Driftwood R3, W11 (8): happenings with a timer, a tally, a
real fail branch and a light column seen from afar, called in chat; one
ran out while the player was away. Cratefall R3, W11 and M11 (8): a
guarded prize with a countdown that pulled a player back across the map
with 25 seconds left, and a night, about eleven minutes in, that brings
its own enemies. The lasting loss answers the weakness noted in Brasscap
R3's raid: losing costs nothing and nobody mentions it.

## Borrow 5: The wash house opens its door

**Lifts:** W6 6 → 7; it also carries half of M5 and M11.

**Build:** The fight for money in the Black Streets is written and
built, and its door is shut. Open it, and make it the place he goes back
to on any evening.

- **The purse.** A boiler man takes the stake, reads out the rule and
  opens the door. Three cards by level: the street's own, about 14, and
  20. Each runs six waves of two to six men, never more than two
  striking at once, the third and sixth with one crowned man. After each
  wave he takes the money or stays. Falling costs half the purse, never
  what he brought in.
- **The rule of the night.** One of four is chalked on the door and
  changes with the city's morning: soap on the floor, so dodges slide
  twice as far; lamps out but for the boilers; steam that bursts every
  15 seconds; current in the wet floor.
- **After the ending** he may go on until somebody drops. Bronze, silver
  and gold hang at 5, 10 and 18 waves, and his best wave for each rule
  stands on a board.
- **What the money is for.** The boiler man sells four house pieces,
  1,500 to 9,000 coins, each of which changes one thing he does: boots
  that knock men down when he lands from height, a coat whose parry
  throws a man back two steps, a hook ring that pulls two men, a belt
  that gives a bolt back for each parry. They show on him, and the first
  can be afforded by level 12.
- **A reason tonight.** The first win of each night pays double.

*How to check:*

- From the playbills to the door by the arrow, a stake, four waves, the
  purse and one thing bought: under twelve minutes at the first card's
  level.
- Four nights show four rules, and each asks for a different habit.
- A level 20 hero who plays well falls between waves 8 and 20 of the
  long fight in eight of ten tries.
- With each house piece on, somebody watching can say what has changed
  after one fight. Leaving, falling, winning and closing the page midway
  each give the right coins, and nobody is ever locked in.

**Source:** Cratefall R3, W6 and M11 (8): a sealed court of waves, each
activity with its own rule, and an endless shift and double-time reruns
as reasons to return. Brasscap R3, M5 (8): money with somewhere to go.
Its raid, which still sends level 10 men at level 20 (W6), is why the
cards go by level.

## Projected scores

If everything above ships and passes its checks. A row moves only where
a fix or a borrow really touches it, and by two points at most.

| Row | From | To | Because                                       |
|-----|-----:|---:|-----------------------------------------------|
| P1  |    5 |  7 | Fixes 1 and 5: coach, crowd, boxes            |
| P2  |    6 |  7 | Fix 6: lookouts, pictures, black opening      |
| P3  |    6 |  7 | Borrow 1: full turns, the city's edge         |
| P4  |    6 |  7 | Borrow 1 and fix 11; the least sure of all    |
| P5  |    6 |  7 | Fixes 1 and 11: coach, falls, stuck men       |
| U3  |    5 |  7 | Borrow 2 and fix 3                            |
| U6  |    6 |  7 | Borrow 2: above and below                     |
| U10 |    5 |  7 | Borrow 2: the wire; fix 10: buying back       |
| U11 |    4 |  6 | Fix 3; hints that retire (borrow 2)           |
| M4  |    6 |  7 | Borrow 2, fix 10                              |
| M5  |    6 |  7 | Borrows 3 and 5                               |
| M9  |    4 |  6 | Borrow 3, and borrow 1's view                 |
| M11 |    6 |  7 | Borrows 4 and 5                               |
| A6  |    6 |  7 | Fix 5: faces, cloth, more tunics              |
| W1  |    7 |  8 | Fixes 2 and 9                                 |
| W6  |    6 |  7 | Borrow 5                                      |
| W10 |    6 |  7 | Borrow 1, fixes 2 and 11                      |
| W11 |    6 |  7 | Borrow 4                                      |
| G4  |    6 |  7 | Fix 6, borrow 1's view                        |

| Category    |  Now | Projected |
|-------------|-----:|----------:|
| Polish      | 6.00 |      7.00 |
| UI          | 6.30 |      7.00 |
| MMO         | 6.67 |      7.08 |
| Animation   | 6.88 |      7.00 |
| World       | 7.42 |      7.75 |
| Graphics    | 7.50 |      7.67 |
| **Overall** | 6.79 |      7.25 |

- **Polish, UI and animation land on 7.00 with nothing to spare.** No
  zone has scored 7 on P4 yet; if it stays at 6, polish is 6.83.
- P7 stays at 7: one unbroken run may raise it or may show new faults.
  A8 stays at 5: cats and birds help, but there is no mount.
- U4 and P6 stay unscored until a person plays on a real iPhone. A bad
  result there would pull P5 down.

## Not this round

- **A mount.** In a city of stairs, hooks and lifts it is its own piece
  of work.
- **A second blade, a firework launcher or a rail rifle.** The crossbow
  comes first.
- **New street foes** for the middle levels, where the same men repeat.
- **Other climbers walking the streets in person,** and typed chat. The
  written wire comes first.
- **A noon or dawn sky,** and a second public event (a jammed lift, a
  fire in a well, the typhoon), until the power cut's cycle works.
- **More calm music for the free city.** Wait for the listening check.
- **A side view of the houses on the small map,** and the crowded labels
  on the local map.
- **The temple hall as a room, and more rooms open on phones.** Phone
  memory blocks both until the iPhone try.
- **New districts and missions.**

## Where the drafts differed

**Borrows**

- **Screen and chat:** both had it. The build is mostly Opus's; Codex
  gave the honest all-clear, hints that retire, the bright rim and
  slash. Opus's twelve climbers stay as voices only: bodies in the
  street, a third tab, 150 lines and the side-view map were cut for
  size.
- **The ranged weapon:** both had it. Codex wrote a short bow, Opus an
  arc crossbow. The game's own description of its weapons names an arc
  crossbow whose charged bolts jump between foes on wet ground, and no
  bow, and the reward already in the game is a Crossbow string. So the
  crossbow, with Codex's three swinging signs, its early price and its
  old-save check. Five crossbows became three and 40 targets 24. Opus
  projected M9 at 7, Codex 6; 6 is kept.
- **Ways and camera:** both had it, from the outside bar. Opus's shape,
  with Codex's repeated cinnabar mark and next sign before the last is
  lost.
- **Power cut and wash house:** Codex put both in one borrow, Opus made
  them two. Two are kept: they lift different rows, and each needs its
  own checks. Codex gave the travel way that stays open in a lost
  street, which the city's "no traps" rule asks for; Opus had shut the
  stop. Waves were cut from ten to six, rules from six to four, house
  pieces from six to four. W6 and W11 are held at 7, not Opus's 8: one
  new activity and one event each.
- **"Finish the market from every approach" (Codex only):** dropped as a
  borrow. Its stand-ins and crowd are fix 5, its loading pictures fix 6,
  its full turns and city edge are in borrow 1. Its six new silhouettes
  are left out.

**Fixes**

- Opus listed 26 and Codex 14; 15 are kept by joining those that share a
  cause or a place. None was dropped as false.
- Only Opus: contracts that take themselves, buying back, Blocked
  without a reason, cats and birds. The review supports all four.
- Only Codex: footing that matches the rail, the brake after the
  crossing (both in the review), and the rock homes and the Last Stair
  walked both ways (the room's own list).
- The open edges, Engine Row, mission 6's stair, stranded men and the
  noodle-counter floor rest on the room's own list, not on the review,
  and are marked so.

**Projection:** Opus 7.36, Codex 7.24, merged 7.25. Opus's P7 8, A8 6
and U11 7 are not taken. Its W1 8 is: the review puts the ramp alone
between that row and a higher score.

```json
{"room": "Nine Dragon", "slug": "nine-dragon", "author": "merged",
 "review_sha": "620d5cd5e04a40bffe3511d1847235e1b097da94",
 "fix_first": ["The hollow train coach",
               "The boarding ramp, and the way back",
               "The workshop on show", "The dead bow",
               "Stand-ins in plain view", "Blocked views",
               "Say what to do", "The bead table",
               "The ten-man wave in mission 1",
               "Contracts that take themselves",
               "Falls, traps and stuck fights", "Small things",
               "One unbroken run",
               "A person plays on a real iPhone", "A person listens"],
 "borrows": [{"title": "Streets that hold you",
              "criteria": ["P4", "P3", "W10"],
              "source": "outside"},
             {"title": "A quiet screen, and the street on the wire",
              "criteria": ["U3", "U10", "U6", "M4"],
              "source": "Mossgate R3, Signal Dunes R2"},
             {"title": "The arc crossbow",
              "criteria": ["M9", "M5"],
              "source": "Brasscap R3, Signal Dunes R2"},
             {"title": "The company cuts a street's light",
              "criteria": ["W11", "M11"],
              "source": "Driftwood R3, Cratefall R3"},
             {"title": "The wash house opens its door",
              "criteria": ["W6", "M5", "M11"],
              "source": "Cratefall R3, Brasscap R3"}],
 "projected": {"G": 7.67, "W": 7.75, "M": 7.08, "A": 7.0, "U": 7.0,
               "P": 7.0}}
```
