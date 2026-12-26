# Round-2 brief: Nine Dragon

> Written by: Claude (Opus 5.6), author tag `opus`

| Item       | Value                                                 |
|------------|-------------------------------------------------------|
| Room       | Nine Dragon (clean room)                              |
| Review SHA | `620d5cd5e04a40bffe3511d1847235e1b097da94`            |
| Date       | 2026-12-26                                            |
| Overall    | 6.79                                                  |
| Weakest    | Polish 6.00, UI 6.30, MMO 6.67, animation 6.88        |
| Holding    | World 7.42, graphics 7.50                             |

Only pictures, films, papers and media tools have changed in the room
since that SHA, so every fault below should still be in the live game.

The aim is 7 or more in every category. Polish needs 6 points over its
six scored rows, UI 7 over ten, MMO 4 over twelve, animation 1 over
eight. The fix list does most of polish and animation; the borrows do UI
and MMO, and lift the world rows that sit at 6.

## Fix first

In this order. Each line says what is wrong, where a player meets it,
and the check that shows it is fixed.

### Broken in front of every player

1. **The hollow train coach.** On desktop the coach in mission 2 has no
   roof and no sides: window panes float over the track and the fight
   with the Rail King is fought on air. The browser refuses the coach's
   material because it passes one value too many between its two shader
   stages. Send fewer, so it works on a device with only the default
   limits. *Check:* three fresh desktop loads of the fight show roof,
   sides and van, with no shader error; the phone layout still does too.
   Then load every other mission's own vehicles and rooms once on
   desktop and read the log for the same refusal.
2. **The first path.** The boarding ramp to the cable car is a narrow
   mouth over a long drop, and both people who tested it fell in their
   first try. Make the mouth at least twice as wide, light it, and
   close the open edge beside it. *Check:* ten fresh starts that only
   hold forward and steer roughly at the marker, five by touch, all
   board without a fall.
3. **Lost after the first fall.** The tracker then names the square
   above and counts metres, not the stair that leads there. Name the way
   up ("Take the stair behind the noodle stall") and point at its foot.
   *Check:* from six landing spots under the square, following the
   tracker alone brings the player back to the car in under two minutes.
4. **The workshop on show.** Desktop players see a frame counter with
   frame times, "Rough version. Not finished.", a Fly button and a
   voice-tool credit in Settings. A returning phone player is told that
   the game is "Still rough on a phone". Keep them for the makers,
   behind an address only they use; credits belong on the credits page.
   *Check:* a fresh profile on the plain address, in all three layouts,
   shows none of them on any screen in 15 minutes.
5. **Bow keys that do nothing.** F and 5 are on the key list, the bag
   has a Bow slot, and the Crossbow string from the side story The Wall
   does nothing. Borrow 3 makes them real. If it does not ship, take
   away the keys, the slot and that reward instead. *Check:* every key
   on the list does what it says.

### Broken or unfair in one place

6. **The market crowd on phones.** In phone layout the Night Market's
   people stay flat-coloured and faceless at arm's length, even after 45
   seconds. *Check:* anybody within 6 m has a face and cloth within two
   seconds, in ten spots, in phone layout. While there, give the market
   at least six more tunics, so that no two neighbours match.
7. **Two blocked lookouts.** The gorge films the underside of an awning
   and The long table a sheet of iron. *Check:* shoot every lookout in
   the city; in each, the thing it is named after fills the middle of
   the picture. Redo the talk camera behind Yun and the one on the
   hero's back in the same pass.
8. **The bead table** opens at a stake of five while every bet allows
   four at most. *Check:* the first bet a new player tries is accepted.
9. **The ending's choices** do not say that the key must be held, and
   the walk to the red door is only a name and metres. *Check:* somebody
   who has not seen it finishes mission 20's last scenes without asking.
10. **The ten-man wave in mission 1** runs six minutes with nothing new.
    Cut it to two or three, or change something every 40 seconds.
    *Check:* no stretch over 60 seconds without a new sight, line or
    rule.
11. **"Blocked" without a reason.** Kang and the last duel say it again
    and again before they explain. *Check:* the second Blocked in a row
    already says why.
12. **Mission 6's stair.** By your own count a clumsy player gets
    through within three tries in 19 of 30. *Check:* 27 of 30.
13. **Men nobody can reach** stall a fight. *Check:* in play, not only
    in tests, such a man comes another way or runs off within 60
    seconds.
14. **Known falls.** 20 open edges, 4 of them near a way at the Wheel
    Makers; five places where Engine Row's railing lets a leap over;
    Engine Row's railing across the way to the Last Stair; and 18 edges
    from which a leap kills, although the city promises that no fall
    ends the game. *Check:* your own edge walk is green, and every one
    of the 18 opens the umbrella.
15. **Contracts that take themselves.** Walking into a district takes
    its contract and puts it over the side job being followed. *Check:*
    a contract is offered, never taken, and the followed job stays
    followed.
16. **No way back from a sale.** Keep the last eight things sold, at the
    price paid, until the player leaves the district. *Check:* sell a
    worn blade by mistake and buy it back for the same coins.

### Small, but seen by many

17. **Bare last rooftop:** a grey box stands on it, and the tower deck
    of the reunion is a blank floor. Dress both as finished places.
18. **Side games that stop explaining:** the lamp race and the rivets do
    not show the next lamp; the kite says the line is too short, not how
    to win it back.
19. **One loading picture for several places.** Give the Night Market
    and mission 2 their own, and say "Hanging the lanterns", not "13
    shaders".
20. **Black holes:** the shop opening behind Yun, and on phones the
    floor at The Well's noodle counter.
21. **Tsui's cards** lie on top of the fight log.
22. **Animals out of sight.** The good cats live on one stair and the
    Bird Market's cages show light, not birds. Put cats on at least six
    streets of the main story, two of them round Dragon Gate Square, and
    birds that hop and turn in at least 20 cages. *Check:* a new player
    meets a cat and a bird before mission 4 without looking for them.
23. **The hero sinks** about a centimetre a minute into the cable car's
    roof while a talk waits.

### Proof the whole game holds

24. **One unbroken run.** Nobody has played levels 1 to 20 in one line.
    *Check:* one save goes from a new game to the ending with no staged
    start, no debug travel and no forged save, including one death, one
    reload and one power cut on the way. Log every place it got stuck.

### For a person, not a builder

25. **A real iPhone.** Never tried. A person plays from Play to the end
    of mission 2, then walks five districts: does the page reload, does
    it get hot, what is the frame rate, do both thumbs reach everything
    upright and wide?
26. **Listening.** Nobody has heard the game. A person plays the first
    three missions and half an hour of the free city with sound on, and
    notes any line, blow or tune that is wrong, missing or too often
    repeated.

## Borrow 1: Streets that hold you

**Lifts:** P4 6 → 7, P3 6 → 7, W10 6 → 7; with fixes 2, 3 and 7 also
W1 7 → 8 and G4 6 → 7.

**Build:** The city is the hero of this game, and it still trips, hides
and drops the player in ordinary streets. Take one district at a time,
the story's first six before the rest, and finish four things in each.

- **Ways that keep their edge.** Wherever the arrow leads a player
  beside a drop of more than 3 m, there is a rail, a planter, a stall
  back or a kerb he has to jump to pass. Leaping off on purpose stays
  free everywhere else; that is the joy of the place. Where a way really
  is a plank or a beam, it looks like one from 10 m off: rope, lamps, a
  painted edge.
- **Nothing that catches.** Posts, crates, stall corners, lamp posts and
  stair rails turn a running man aside rather than stop him. Nobody can
  end up standing astride a rail or wedged behind a crate.
- **A lens that stays out of walls.** The view pulls in smoothly before
  it meets a wall, awning, girder or body, and never shows the inside of
  one. When a post or a pillar still stands between lens and hero, it
  thins to a ghost. In a narrow lane the lens rises over his shoulder,
  so the next attacker can still be seen.
- **Light things that answer.** Six kinds are enough: hanging lanterns,
  washing, baskets, stools, birdcages and stacked trays. They swing, tip
  or roll when he runs into them, a guard is thrown into them or the
  umbrella opens beside them. They settle, and never block a way.
- **No bad side.** At each travel stop, stand and turn once round. No
  corner is a bare wall more than 4 m wide, an empty black shop back or
  naked concrete. Use what the street already makes: posters, meters,
  pipes, shrines, shutters, a sleeping porter. The big stairwell walls
  come first. From the roofs, let the city's edge end in haze and the
  lights of the plain, not in a cut line.

*How to check:*

- A bot walks the arrow's way through missions 1 to 6, five times, with
  its stick up to 20 degrees off. It falls no more than once in all and
  never stands still for more than two seconds while pushing forward.
- In a 10-minute walk through your six tightest lanes, with a fight in
  each, the hero is hidden for more than half a second at most twice,
  and the lens is never inside anything.
- Each of the six kinds of light thing moves when touched, 20 out of 20,
  and is at rest again within five seconds.
- Eight pictures at each travel stop, one every 45 degrees, laid on one
  sheet per district: no frame fails the wall rule.

**Source:** the outside bar. No zone passes 6 on W10 or P4, and Nine
Dragon already shares the lead. The catalogue asks for Wind Waker's
roads and edges (a railed lethal edge wherever a path runs beside it, no
snag on a marked route) and Breath of the Wild's physics (things you hit
move, the camera pulls in and never clips). The full turn at each stop
is Signal Dunes R2's shape: its P3 (7) rests on six-way orbits that hold
(`cleanroom-signal-dunes-r2/REVIEW.md`, P3).

## Borrow 2: A quiet screen, and voices on the wire

**Lifts:** U3 5 → 7, U10 5 → 7, U6 6 → 7, M4 6 → 7; with fix 4 also
U11 4 → 7.

**Build:** Two halves of one job: take away what nobody needs, and use
the room for the one thing that is missing, other people.

*The quiet half.*

- Walking with nothing to fight, only the round map, one line of mission
  and the thumb buttons (or the row of keys) stay. Health and breath
  fade four seconds after they are full, and return at once with a blow,
  a sprint or a foe who has seen him.
- One slot for news. A find, a coin line or a level shows there for
  about 2.5 seconds, one at a time, then goes to the log. No stack of
  old rewards stays in the corner.
- A running event, a contract or a duel borrows the mission's line and
  gives it back. Never more than two lines of work at once.
- Above-and-below on the round map. Any mark more than 4 m higher or
  lower wears a small up or down arrow; those on another storey turn
  pale. When the goal is more than 15 m up or down, the map gains a thin
  side view of the houses: him, the goal, and the stair, lift or hook
  that joins them.
- In a crowded market the round map shows only foes, the goal, the
  nearest way up or down and the nearest stop. All else is on the big
  map.

*The wire.*

- The city has a party line, strung by the radio menders of Hum Street
  from house to house. On a phone it is one icon with a small count; on
  desktop a window of five lines, lower left, that Enter opens. It has
  three tabs: Street, Work and Fights. The fight log moves into the
  last.
- Twelve other climbers use it, each with a name, a level, a trade under
  the name and a way of talking: a night porter, a lift girl, a kite
  cutter, a debt runner. They talk about what is true now: the shower, a
  cut street, a head who is back, a district the player has just
  reached.
- The player answers with eight set lines, one tap or one number key,
  and gets a reply that fits the moment. At least three lines are
  useful: "Where is the nearest way up?", "Who needs a hand?" and
  "Anything going on?" each put a mark on his map.
- Three of the twelve are out in the streets at any time, walking,
  eating or fighting at their own level, with name and trade over their
  heads. They come to a power cut (borrow 4) and never take his prize.
- At least 150 lines, so none returns within an hour. The count goes up
  only for a line meant for him.

*How to check:*

- In a quiet minute on the Night Market floor, a picture shows no more
  than three things besides the buttons, in all three layouts.
- Take a blow: health is back within a quarter of a second. Rest: it is
  gone four seconds after it is full.
- From The Well, with the goal in the square above, five people who do
  not know the city say from the small map alone that it is above them
  and which way leads up.
- In 15 minutes the wire carries 10 to 20 lines, at least four about
  something that can be walked to. Every set answer gets a reply within
  five seconds.

**Source:** Mossgate R3 for the quiet half: the only zone at 7 on U3. At
rest it keeps the menu, map, one line and thumbs, and health comes up
only in a fight (`cleanroom-mossgate-r3/REVIEW.md`, U3; its
`docs/media/hud/README.md`, "Walking into the Hollow"). Signal Dunes R2
for the talk: an unread badge, reports, a combat log and six one-tap
replies, one of which gave a useful pin (U10, 7). Cratefall R3 for the
named adventurers who turn up at events (M1, 7; its
`docs/media/features/README.md`, "Simulated adventurers" and "Zone
chat"). Pine Hollow R3's small map turns into a cut-away side view
inside its great tree (U6, 7); that is the shape of the side view here.

## Borrow 3: The arc crossbow, drawn for real

**Lifts:** M9 4 → 7, M5 6 → 7 (with borrow 5); and it feeds U8, M6 and
M7, which already stand at 7 or 8.

**Build:** Give the empty slot its weapon: a crossbow whose bolt carries
a current. It makes the second kind of fighting the city lacks, and it
suits a place where every street is wet.

- **When.** A short, playable lesson at the end of mission 3 puts the
  first crossbow in his hands: five shots, one of them at a sign over a
  man's head. From then on it is in the slot for good, in missions, in
  the free city and on the train. Only a story duel that is about the
  blade may ask him to put it away, and says so. Existing saves past
  mission 3 find it waiting at the smith's, free.
- **How it is held.** Drawing it goes into first person at once: both
  hands, the bow's arms, a bolt laid in the groove, a sight. Putting it
  away, or striking with the blade, comes back over the shoulder in
  under a third of a second. On desktop F draws it, the left button
  shoots and the right button looks down the sight, stays there when let
  go, and leaves on a second click. With the blade in hand the right
  button is still the heavy cut. On a phone the big disc turns into the
  shot and one small disc into the sight; no button moves.
- **How it shoots.** A held draw of 0.7 seconds makes a charged bolt.
  Loading takes about 1.5 seconds and is seen in the hands. Eight bolts,
  won back from men and at any smith. A bolt staggers a man who is
  winding up. On wet ground a charged bolt jumps to at most two more men
  within 4 m, with a blue line across the puddles.
- **What it is for.** It is the answer to men the blade must chase: the
  slinger, the marksman, the toll gun, the dropper on his roof. It opens
  things up high: cut a sign's cable to drop it on a gang, break or
  light a lamp, start a hanging lift, bring down a kite. Place at least
  40 such targets, three or more in each of the story's first ten
  districts.
- **Something to want.** Five crossbows between levels 4 and 20, each
  with a different habit and not only a larger number: a quick light
  one, one that pins a coat to a wall, one with two bolts, a heavy one
  for long shots over the gorge, and a named one behind a head's last
  contract. The Crossbow string now makes loading a third faster. A
  better crossbow is at least 15 % stronger than the last, so it is
  felt.
- **Blade first.** On its own the crossbow takes longer than the blade
  against a gang of the same level. It opens a fight or breaks one up.

*How to check:*

- At level 4, 10 and 18: draw, shoot, sight on, let go, sight still on,
  click, sight off, cut with the blade. Every step works in the free
  city, in a mission and on the train, in all three layouts.
- A gang of four with a slinger falls faster with blade and crossbow
  than with either alone, in eight of ten tries.
- A charged bolt on wet ground hits two or three men; on dry planks,
  one.
- From any point on the way of missions 4 to 8, a thing worth shooting
  is in sight at least once every two minutes.

**Source:** Brasscap R3, M9 (8): drawing a gun goes to first person at
once with hands, sights and reloads drawn for it, blades stay in third
person, and right click is a toggle that both reviewers checked
(`cleanroom-brasscap-r3/REVIEW.md`, M9; its `docs/media/hud/README.md`,
"Aiming down the sights"). Signal Dunes R2's bow gives the
draw-and-release on touch and the training shots (M9, 8, and U11).
Brasscap's M5 (8) is the shape for weapons with traits.

## Borrow 4: The company cuts a street's light

**Lifts:** W11 6 → 8, M11 6 → 7 (with borrow 5); it also gives M1 and
W4, both at 7, something that happens without the player.

**Build:** Light is what people here fight over: a market stayed when
the company cut its lamps, a street of builders still waits for theirs,
and the lamp breakers like the dark. Make that the city's big public
event, one that anybody can see from across the gorge.

- **A real night first.** The sky now follows the clock that the shops
  already keep: a second, darker sky with fewer pinks and deeper blue,
  the same lamps burning brighter against it. It turns over at least a
  minute, never in one step. A player meets it within his first 40
  minutes of free play. It lasts long enough to walk two districts.
  Missions keep the sky they were staged under. It adds no second set of
  streets or textures, because phones have no memory to spare.
- **The cut.** During the night, every 12 to 15 minutes, the company
  switches off one district. From any roof you see it: a whole face of
  the city, hundreds of windows, goes black from top to bottom in three
  seconds, and one red flare climbs over it. People call it from balcony
  to balcony, and the wire carries it with the street's name and the
  time left. Ten districts can be cut, each at its own level.
- **What to do.** Six minutes on the clock. Three switch boxes stand at
  three heights of the district, reached by stair, hook and umbrella.
  Each has to be won from lamp breakers and the company's guards, then
  held for 20 seconds while its fuse is changed. Each one brings a third
  of the street back, lamp by lamp, so the fight is seen to be won. The
  last box brings a crowned foreman, who fights by the light of his own
  lamp.
- **Doing it your way.** Somebody who doesn't want to fight can carry
  lamps to people stuck on a stair or in a lift, eight of them, for the
  same share. Two or three other climbers come and do one box badly.
- **Losing.** When the clock runs out, that district stays dark until
  the next morning: its shops shut, its travel stop is dead, two more
  gangs of lamp breakers walk it, and people speak of it. One lamp on
  its square can still be lit by hand to end it early, for a smaller
  prize.
- **Winning.** Coins and experience worth about a contract and a half, a
  fuse with that street's name for the wall of the hero's home (ten to
  collect), and for the rest of the night noodles there are free and
  people greet him by what he did.
- **Never in the way.** No cut begins in a mission, a duel, a talk or a
  side game, and none sits on a district he is working in for the story.

*How to check:*

- Stand on Kite Roofs for one night without touching anything. At least
  one cut starts, is seen and heard, runs out and leaves its street
  dark.
- From five high places, a cut anywhere on that side of the city is
  noticed within ten seconds by somebody not told about it.
- Play one to a win, one to a loss and one without a blow struck. All
  three endings show, and the street remembers until morning.
- Two pictures from the same roof, dusk and night, can be told apart at
  the size of a thumbnail.
- A night with a cut adds no more than 50 MB on a phone-sized run.

**Source:** Driftwood R3, W11 (8): happenings with a timer, a tally, a
real fail branch, a light column seen from afar, and other people
calling them in chat; one ran out by itself while the player was away
(`cleanroom-driftwood-r3/REVIEW.md`, W11; its
`docs/media/features/README.md`, "A happening: the Ghost Tide").
Cratefall R3 gives the countdown, the guarded prize and named
adventurers arriving (W11, 8), and a night that brings its own enemies
(M11, 8). The lasting loss answers what the reviewers missed in Brasscap
R3's raid: losing costs nothing and nobody mentions it.

## Borrow 5: The wash house opens its door

**Lifts:** W6 6 → 8, M5 6 → 7 and M11 6 → 7 (with borrows 3 and 4).

**Build:** The fight for money in the Black Streets is written and
built, and its door is shut. Open it and make it the place a player goes
back to on any evening, from level 8 to the end.

- **The room.** Steam, a wet tiled floor, copper boilers, benches of
  people who bet and shout his name once he has won a few. A boiler man
  takes the stake, reads out the rule and opens the door. There is a way
  out between any two waves, with the money won so far.
- **The purse.** Three cards by level: about 8, 13 and 18. The men on
  each match its level, so it is never a sweep. Each runs ten waves,
  with two to six men in a wave and never more than two striking at
  once. Every third wave brings one man with a crown. The purse grows
  with each wave; after it he chooses to take it or stay. Falling costs
  half the purse, never what he brought in.
- **The rule of the night.** One of six rules is chalked on the door and
  changes with the city's morning: soap on the floor, so that dodges
  slide twice as far; lamps out but for the boilers; steam that bursts
  from the pipes every 15 seconds and throws whoever stands there;
  current in the wet floor; blades on the hook, fists only; two gangs
  who hate each other as much as him. Each has to be fought differently.
- **After the last wave.** From level 20 the boiler man offers to go on
  until somebody drops. Bronze, silver and gold hang on the wall at 5,
  10 and 18 waves. His best wave for each rule stands on a board among
  the other climbers' marks, one of them just above him.
- **What the money is for.** Late missions pay more than any shop can
  take. The boiler man sells six house pieces, one at a time, for 1,500
  to 9,000 coins. None is about a few per cent of damage; each changes
  one thing he does. Boots that knock men down when he lands from
  height. A coat whose parry throws a man back two steps. A hook ring
  that pulls two men. A belt that gives a bolt back for each parry.
  Gloves that make the third cut a throw. A hat that shows who strikes
  next. They show on him, and one of them can be afforded by level 12.
- **A reason tonight.** The first win of each night pays double, and one
  contract on the square's playbills sends him there each day.

*How to check:*

- A level 9 hero walks from the playbills to the door by the arrow,
  stakes, fights four waves, takes the purse, leaves and buys something,
  in under twelve minutes.
- Six nights show six different rules, and the winning habit of one
  loses under another in at least three pairs.
- A level 20 hero who plays well falls between waves 8 and 20 of the
  long fight in eight of ten tries.
- With each house piece put on, somebody watching the screen can say
  what has changed after one fight.
- Leaving, falling, winning and closing the page in the middle each give
  the right coins, and nobody is ever locked in.

**Source:** Cratefall R3, W6 (8) and M11 (8): sealed waves, five rules
that turn over with each run, an endless shift with medals at 3, 10 and
15 waves, all with their own payoff (`cleanroom-cratefall-r3/REVIEW.md`,
W6 and M11; its `docs/media/features/README.md`, "After hours: Overtime"
and "After hours: the Long Shift"). Brasscap R3, M5 (8): expensive
things worth saving for, up to $2,605 for one gun. Its W6 weakness, a
raid that still sends level 10 men at level 20, is why the cards go by
level.

## Projected scores

If everything above ships and passes its checks. Only changed rows are
listed.

| Row | From | To | Because                                       |
|-----|-----:|---:|-----------------------------------------------|
| P1  |    5 |  7 | Coach, phone crowd, last rooftop              |
| P2  |    6 |  7 | Lookouts, loading pictures, black shop        |
| P3  |    6 |  7 | Borrow 1's full turns; stairwell walls        |
| P4  |    6 |  7 | Borrow 1; the least sure of all               |
| P5  |    6 |  7 | Coach, known falls, stuck men                 |
| P7  |    7 |  8 | One unbroken run from 1 to 20                 |
| U3  |    5 |  7 | Borrow 2                                      |
| U6  |    6 |  7 | Borrow 2: above, below, side view             |
| U10 |    5 |  7 | Borrow 2: the wire; buying back               |
| U11 |    4 |  7 | Workshop hidden                               |
| M4  |    6 |  7 | Chat, contracts offered, buying back          |
| M5  |    6 |  7 | Borrows 3 and 5                               |
| M9  |    4 |  7 | Borrow 3, and borrow 1's lens                 |
| M11 |    6 |  7 | Night, cuts, the nightly rule                 |
| A6  |    6 |  7 | Phone crowd, more tunics                      |
| A8  |    5 |  6 | Cats and birds where people walk; no mount    |
| W1  |    7 |  8 | The ramp, the way back, a shorter wave        |
| W6  |    6 |  8 | Borrow 5                                      |
| W10 |    6 |  7 | Borrow 1                                      |
| W11 |    6 |  8 | Borrow 4                                      |
| G4  |    6 |  7 | Lookouts, talk cameras, the lens              |

| Category    |  Now | Projected |
|-------------|-----:|----------:|
| Polish      | 6.00 |      7.17 |
| UI          | 6.30 |      7.10 |
| MMO         | 6.67 |      7.17 |
| Animation   | 6.88 |      7.13 |
| World       | 7.42 |      7.92 |
| Graphics    | 7.50 |      7.67 |
| **Overall** | 6.79 |      7.36 |

- **Polish has one point to spare.** No zone has yet scored 7 on P4. If
  it stays at 6, polish lands on 7.00 exactly; if the unbroken run also
  shows a new fault, it misses.
- **UI has one point to spare,** and animation one. Skipping the phone
  crowd or the animals leaves animation on 7.00.
- U4 and P6 stay unscored until somebody plays on a real iPhone, and a
  bad result there would pull P5 down.

## Not this round

- **A mount** (M8, A8). In a city of stairs, hooks and lifts it would be
  its own piece of work; a cart or a rickshaw on the few long roads is
  the idea to try first.
- **A second blade.** The crossbow comes first; twin short swords for
  narrow lanes would be next.
- **New street foes for levels 10 to 14** (W4, at 7). The Foundry's
  winchmen and the crowned foreman help a little.
- **Free-city music** (M10, 6): three calm pieces serve over a hundred
  places. Wait for the listening check before adding more.
- **A noon and a dawn sky** (G3, M11). Night alone this round; the
  painted dusk is the city's face.
- **Typhoon, a jammed lift, a fire in a well:** good later events once
  the power cut's clock, signal and loss work.
- **The hero's face in talks and gear that shows** (A1, at 8).
- **Labels that cover each other on the local map** (U7, at 7).
- **Typed chat.** Set answers are enough for a city played alone.
- **The temple hall as a real room, and more shops open on phones** (51
  of 53 rooms are shut there): blocked by memory until the iPhone try.

```json
{"room": "Nine Dragon", "slug": "nine-dragon", "author": "opus",
 "review_sha": "620d5cd5e04a40bffe3511d1847235e1b097da94",
 "fix_first": ["The hollow train coach", "The first path",
               "Lost after the first fall", "The workshop on show",
               "Bow keys that do nothing", "The market crowd on phones",
               "Two blocked lookouts", "The bead table",
               "The ending's choices", "The ten-man wave in mission 1",
               "Blocked without a reason", "Mission 6's stair",
               "Men nobody can reach", "Known falls",
               "Contracts that take themselves",
               "No way back from a sale", "Bare last rooftop",
               "Side games that stop explaining",
               "One loading picture for several places", "Black holes",
               "Tsui's cards over the fight log", "Animals out of sight",
               "The hero sinks into the cable car roof",
               "One unbroken run", "A real iPhone (a person)",
               "Listening (a person)"],
 "borrows": [{"title": "Streets that hold you",
              "criteria": ["P4", "P3", "W10"],
              "source": "outside"},
             {"title": "A quiet screen, and voices on the wire",
              "criteria": ["U3", "U10", "U6", "M4"],
              "source": "Mossgate R3, Signal Dunes R2, Cratefall R3"},
             {"title": "The arc crossbow, drawn for real",
              "criteria": ["M9", "M5"],
              "source": "Brasscap R3"},
             {"title": "The company cuts a street's light",
              "criteria": ["W11", "M11"],
              "source": "Driftwood R3"},
             {"title": "The wash house opens its door",
              "criteria": ["W6", "M5", "M11"],
              "source": "Cratefall R3"}],
 "projected": {"G": 7.67, "W": 7.92, "M": 7.17, "A": 7.13, "U": 7.1,
               "P": 7.17}}
```
