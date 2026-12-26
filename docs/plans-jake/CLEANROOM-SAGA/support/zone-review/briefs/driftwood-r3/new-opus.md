# Round-3 brief: Driftwood Isle

> Written by: Claude (Opus 5.6), author tag `opus`

- **Room:** Driftwood Isle (`driftwood`), round 3, refreshed 2026-12-26.
- **Review:** the merged round-3 review, made at
  `a7e9b133dcec0460ba436767edca9a2940c8e2d3`.
- **Overall:** 7.56, first of the eight rooms with a current review.
- **Weakest first:** the two categories to lift are polish and UI.

| Category            | Now  | Rows below 8                           |
|---------------------|-----:|----------------------------------------|
| P: Polished         | 6.50 | P5 4, P4 6, P2 7, P3 7, P7 7           |
| U: UI and HUD       | 7.30 | U3 6, U9 6, U2 7, U6 7, U10 7, U11 7   |
| M: Fun MMO          | 7.67 | M1 7, M2 7, M5 7, M7 7                 |
| W: World            | 7.83 | W10 5, W6 7, W8 7                      |
| A: Animated         | 7.88 | A2 7, A7 7                             |
| G: Graphics         | 8.17 | G4 7                                   |

P6 and U4 are `?` until the game is played on a real iPhone.

## Already changed since the review

- **The phone that kept reloading: worked on, not proven.** `19a002a7`
  stops the page reloading in a ring. `fce155e2`, `f133bf7a` and
  `2b9d9370` cut the memory and triangles a phone needs, and a small
  iPhone starts one step lighter. Their own notes say no real iPhone has
  run it. Fix 1 below asks for the proof, not for the work again.
- **The view that turned by itself with a mouse: fixed** by `9a267130`.
  Nothing below spends work on it. A phone and a pad keep their camera
  help by design.
- Everything else since then is pictures, trailers, tests and documents.
  None of it touches the gaps below.

## Fix first

In this order. Nothing new starts until 1 to 5 hold.

1. **Prove the game stays up on a real iPhone.** A player's own iPhone
   13 refreshed the page over and over. The lighter picture is built,
   but only a simulator has seen it, and a simulator has no memory
   limit.
   - **Check:** on a real iPhone 13, 45 minutes from a new game with the
     camp, Port Barnacle, the Maelstrom and Lanternroot in it: no
     reload, no lost picture. Write down memory, frame rate and heat at
     each place.
   - **Check:** one unbroken run from a new game to the end card, on the
     build that ships, in the phone's shape, with no edited save, no
     debug move and no change of build on the way.
2. **The mark that flips at the lookout.** In the second quest the
   tracker swaps between the stair's foot and its top about once a
   second. A player who follows it walks to and fro and never climbs.
   The lighthouse stair does the same.
   - **Check:** walk only at the mark. Kit is on the lookout within 45 s
     of the quest's start, and at the lighthouse lamp with no step of
     the tracker shown twice.
3. **Marks that point through walls.** The game's very first mark runs
   through Nana Koa's hut, and Kit stands at her counter. Others run
   through a Stiltwick hut, the Port Barnacle breakwater and the wall of
   Admiral Maw's keep. At the top of a riser the tracker still says to
   ride the riser up.
   - **Check:** at each of these five places, holding the stick at the
     mark never leaves Kit against something solid for more than 2 s,
     and the riser's line changes within 1 s of reaching the surface.
4. **The boat in Port Barnacle's harbour.** The whistled Sandpiper
   floats below a kerb or inside the breakwater. The tracker sends Kit
   21 m back up the quay when she is 9 m ahead, and once aboard, the
   mark pins her against the wall. From under her hull at low tide there
   is no prompt to board.
   - **Check:** whistle from ten spots round the harbour, five at high
     water and five at low. Each time Kit is aboard within 20 s with no
     jump needed, and clear of the harbour 20 s later by steering at the
     mark. The prompt shows from below the hull too.
5. **The lens inside a boss.** Inside Old Hunger a portrait screen is
   one flat blue or pink wall. Rustjaw, Captain Scuttle, Cindermaw and
   the Pearl Warden also put a body, plank or sail against the lens.
   - **Check:** record all five fights upright, on its side and on a
     desk. The lens is never inside a body, a hull or a wall, and Kit is
     never out of sight for more than half a second.
6. **Old Hunger's flood.** Nothing says his arms are the target, a retry
   gives back no food, and each death shows the same tip about rolling.
   - **Check:** the first time the water rises, one line tells the
     player to break the arms, and an arm that can be hurt looks
     different from one that can't. A retry starts with at least three
     meals. The tip after death names what killed Kit.
7. **The tide clock stuck at 0:16.** During Rustjaw's step the sea's
   clock stands still, so Race the Tide has no race in it.
   - **Check:** the clock never shows a frozen number. While the sea is
     held it says so. When Rustjaw falls it runs again from 60 s, and
     the sea does come in behind Kit on his way out.
8. **Three misses in plain sight.** The loading picture is an older,
   faceted look the game no longer has. The event beacon is a pale
   column with a hard edge that takes a third of the screen from close
   by. A boss echo writes its title over its own health bar upright.
   - **Check:** the loading picture is painted from today's game, with
     today's planet and clouds, and shows one tip at a time beside the
     stone-skipping toy, not eight labels. The beacon has soft edges and
     thins to nothing within 15 m. No echo's title touches its bar.
9. **Happenings that vanish.** Starting a boss wipes a raid that is
   running nearby. The Whale Song has a whale that nobody can see: the
   happening moves a point through the water and nothing is drawn there.
   - **Check:** a raid waits while a boss fight runs and then goes on
     with the time it had. The whale can be seen and followed from its
     first note to its last.
10. **Small snags.** Kit wedges between the camp hut and the rock behind
    it. The first right-click on a desk only takes the mouse, so the
    weapon stays away.
    - **Check:** 60 s of pushing at the hut's back never holds Kit. The
      first right-click aims.

## Five borrows

Two rules hold for all five. On a phone no place may draw more triangles
than the camp does now (about 683,000), nor add more than 10 MB of
memory. And nothing here moves a thumb button from where it is.

### 1. Every fight stays in the picture

**Lifts:** P4 6 → 7, G4 7 → 8, M7 7 → 8; helps W5, M12, A5 and U11.

**Build.** Fix 5 takes the lens out of the bosses. This makes the camera
good everywhere, and makes the places you fight in answer back.

- **One arm for the camera.** It draws in smoothly before a wall,
  awning, hull or leaf reaches it, and lets out slowly after. What still
  comes between the lens and Kit thins to a clean outline, never to
  dots.
- **A fight lens for each of the nine bosses:** Rustjaw, Greatmaw,
  Scuttle, Cindermaw, Maw, the Pearl Warden, the Mother of Lures, the
  Gale-Rider and Old Hunger. It steps back and up as the boss gets
  bigger or nearer, so Kit stands in the lower third and the boss's
  wind-up stays in view. On a phone the player's thumb always wins over
  it. With a mouse it changes only the distance, never the direction.
- **A rule for each boss, in one line.** Under his name, at most eight
  words: what to do now. It changes with the phase. Old Hunger's three
  phases have three lines.
- **Fair decks.** On the Grinning Gull at most two foes strike within
  the same second, and Kit's own turn-to-face never picks a wall or a
  foe behind a nearer one.
- **Things that move when hit.** Forty or more loose things over eight
  fighting places (barrels, crates, buckets, coconuts, pots, Rustjaw's
  cargo) tumble, float when the sea takes them, and settle. They never
  block a path. A phone moves at most twelve at once.

**Check.** Record each of the nine fights for 90 s in all three screen
shapes. Kit is in view in at least 97 of 100 frames. The boss covers
less than 60 % of an upright screen in at least 95 of 100. Every hit Kit
takes had its wind-up on screen, or an arrow at the edge, for at least
0.5 s before it landed. A new player asked after one try can say each
boss's rule. Hit any of the forty things and it moves.

**Source.** The outside bar for P4, where no zone passes 6: a spring arm
that never ends up in rock, and props that react (Breath of the Wild,
from the catalogue). The boss's rule in one line is Brasscap R3 (W5 8,
U9 7: "in a boss fight it becomes the rule of the fight") and Pine
Hollow R3, which prints the counter under the boss's name (its
`docs/media/hud/boss-bar-p.jpg`, "Ring the bell as Vane takes aim").

### 2. A mark you can walk to

**Lifts:** W10 5 → 7, U9 6 → 7; helps W1, W7, M8 and U6.

**Build.** Fixes 2 to 4 repair five places. This replaces the straight
line that made them.

- **The mark is always the next thing Kit can reach on foot, by rope, by
  water or by boat.** A door, a stair's foot, a jetty, a gap in a wall.
  It knows the tide: when the Stepping Sands are bare it walks him over
  them, and when they are not it sends him to the boat.
- **It holds still.** A step changes when Kit reaches it, or when he has
  clearly gone another way for 8 s. It never goes back and forth.
- **A tern shows the way.** Tap the tracker and a white tern flies the
  next 40 m of the real route, lands at the turn and waits until Kit is
  near. Under water and in the Dry Deep a small lantern-fish does it. In
  the Flying-Fish Race the tern flies to the next ring by itself.
- **A landmark at every way out.** From each home town's gates and
  jetties, one tall thing on the way to the current goal is in clear
  view: the lighthouse, a Crown Stone, Emberpeak, the great root.
- **The path itself reads.** Rope rails, shell edging or lanterns mark
  the six ways that lose people most: the camp to the lookout, the
  lookout stair, the lighthouse cliff, the Port quay to the boat, the
  Stiltwick ring walk and the climb to the Mossback ruins.
- **Above or below.** On the small map a target more than 6 m over or
  under Kit has a small up or down arrow, and the next race ring is the
  brightest thing on it.

**Check.** A test player that knows nothing but the mark, and only
pushes the stick at it and uses the prompt it is offered, goes through
every step of all thirteen main quests, at high water and at low. It
reaches each goal in no more than one and a half times the shortest way,
never makes less than 1 m of progress in 5 s while walking, and the
step's words change no more than once in 10 s unless a step was reached.
Five people who have never played find the lookout inside 90 s.

**Source.** The outside bar for W10, where no zone passes 6: Wind
Waker's landmark always in view, and no snag on a waymarked route. The
newest rooms prove the need, not the answer: Brasscap R3 (W10, U9) and
Pine Hollow R3 (W10) both lose people to a straight line that runs into
walls. The short step with a distance that sharpens from a place to a
person is Pine Hollow R3 (U9 7).

### 3. One line at a time

**Lifts:** U3 6 → 7, U10 7 → 8, U11 7 → 8, P2 7 → 8 (with fix 8).

**Build.** The screen already changes with what Kit is doing. Now it
also goes quiet, and it stops saying five things at once.

- **At rest, upright:** the small map, one quest line, one menu button
  with a badge for unread chat, and the thumb buttons. The bag, log,
  settings and chat buttons fold into that one. Level and health go when
  health is full. The purse shows for 3 s when it changes, and in shops.
  Fight buttons go faint with no foe near and wake in the same place
  when one comes.
- **One line has the floor.** Quest, happening, boss rule and race share
  one place under the map. The most urgent takes it: boss, then
  happening within 80 m, then race, then quest. The quest line comes
  back by itself.
- **One toast at a time,** 2.5 s, below the top bars and never under the
  stick or a thumb. Loot of one fight adds up into one toast. Banners
  for places, levels and titles wait until no foe is near.
- **A first-time hint gets that toast to itself,** and nothing else
  speaks until it has gone or been obeyed.
- **Shops and talk take the whole thumb.** A tap anywhere on a sell row
  sells one, and holding sells the stack. Buying food or powder asks how
  many: 1, 5 or as many as the purse allows. A tap anywhere on the talk
  panel goes on.
- **On a desk** the full MMO screen stays, with the map, purse and
  tracker words one size larger, and typed lines in the chat window that
  nearby sailors can answer.

**Check.** Twelve moments (rest, walking a town, sailing, diving,
riding, talk, aiming, four foes, a happening, a boss, an echo, a level
gained in a fight) in all three screen shapes: 36 pictures, no two boxes
touching, no words under a thumb, and nothing but prompts, damage and
the crosshair in the middle. After 6 s at rest an upright screen shows
no more than four things besides the thumb buttons. Play 15 minutes:
never two toasts together. Sell twenty mixed items in under 15 s.

**Source.** Mossgate R3, the only zone at 7 on U3: at rest only the
book, tracker, map and thumbs, health only in a fight, and a happening
takes over the next-step slot (its `docs/media/hud/exploring-p.jpg`).
Its hold-to-sell is in the same review (M4 8, U10 7). Its own faults are
left behind: four large buttons with no threat near and loot lines three
deep. The two newest rooms are weaker here (Brasscap R3 6, Pine Hollow
R3 5).

### 4. The Bilge Cup, and a purse worth filling

**Lifts:** W6 7 → 8, M5 7 → 8, M2 7 → 8; helps M3, M6, M11 and A1.

**Build.** A fight you choose, jobs that change, and somewhere for the
money to go. Today the dearest thing the boatwright sells is 600 sand
dollars, all nine of his fittings come to 3,550, and a finished game has
5,700 left.

- **The Bilge Cup.** Beside the Keel, Port Barnacle's upturned hull, is
  an old dock pit with a crowd on its rim and a bookmaker who has never
  once been right. Step in, pick a level (6, 12 or 20) and hold for five
  waves. **The water rises after each one:** dry sand, ankles, waist,
  then two waves swum. Land weapons are best at the start and the
  trident or the water barrel at the end. Four to six minutes, three
  medals by time, a rope ladder out at any moment, and a best time on
  the wall.
- **Three jobs a day.** The bounty board keeps its 39 joke titles and
  adds three jobs at each dawn, for the lands Kit has reached. Each has
  a rule that changes how you fight: bat back three bombs, drop five
  gulls from the boat, beat a Swift elite without eating, clear a camp
  before the tide is in. A copy hangs in Port Barnacle, Stiltwick and
  Lanternroot, and any of them pays.
- **After the ending** the board lists the boss echoes by name and
  place, so the log never just says to look for marks.
- **About 10,000 sand dollars of wants,** all of them seen in the world:
  - Four outfits for Kit, 400 to 1,200, that show in play and in every
    scene. The red neckerchief stays.
  - The Sandpiper's looks: three sails at 300, a carved figurehead at
    900, her name painted on for 250.
  - Castaway Camp in five steps, 500 to 1,500: a real kitchen, a second
    jetty, a dance floor, a lookout swing, a table for Marin's charts.
    Each can be seen from the beach, and each gives a small thing, such
    as one free hot meal a day.
  - Pick any one as your want, and the purse shows how far off it is.
- **Levels keep their meaning.** Jobs and the Cup pay money, not levels.
  A foe three or more levels under Kit gives a sliver. A giver's tag
  shows the quest's level, and the first time a name comes up red or
  grey, one hint says what the colours mean.

**Check.** The Cup can be entered, won, lost and left from all three
levels, with no more than two foes striking at once. Its fifth wave
cannot be fought standing. Over five game days no set of three jobs
repeats. Every want changes a picture taken before and after. A player
who does each side quest and job on the way is no more than one level
over when the lighthouse lamp is lit. A finished save with 5,700 can buy
little more than half of the wants.

**Source.** Brasscap R3 on both halves: W6 8 (a gallery with medals, a
three-wave raid with a clock, a siege) and M5 8, the only zone there
(hats that show, a $700 tune of your own, a list of wants for you and
the town); its board has three jobs of the day and a railway car done up
in five steps (M3). The arena you choose, with waves in a sealed court,
comes from Cratefall R3 (W6 8; its `docs/media/features/README.md`, the
Long Shift: 3, 10 and 15 wave medals). Its fault, jobs that all pay for
the same plain kills, is why each job here has a rule.

### 5. The port has a day, and talk that is true

**Lifts:** M1 7 → 8, A7 7 → 8, W8 7 → 8; helps M3, W11 and P1.

**Build.** The people are the best thing here to look at. Let the player
catch them living, and let what they say lead somewhere.

- **A day for sixteen people:** eight in Port Barnacle, three in the
  camp, three in Stiltwick, two in Lanternroot. Each has three places in
  the 15-minute day and a job done with the hands at two of them:
  mending a net, gutting fish, rolling a barrel, hanging washing,
  hauling a crane's rope. They walk between them on the paths and step
  round Kit.
- **Dusk is a sight.** One lamplighter goes along the quay and lights
  ten lamps one after another. Shutters close, and the Soggy Biscuit
  fills.
- **They take notice.** In a raid they run in and bar their doors. If
  Kit wins they come out and cheer, and if it is lost two stalls stand
  broken until the next dawn and people say so. After a boss falls,
  three of them have something new to say about him.
- **Sixteen sailors, not eight.** Each has a thing they are seen doing
  (fishing, racing, trading, hunting one beast), and sails to join a
  happening before it starts. Their lines come from what has just
  happened near them.
- **Fourteen rumours.** Overheard once from people at work, each names a
  landmark and a sign, never a pin: a glint under the Hand's thumb when
  the sands are bare. The log keeps them on the Finds page as written. A
  rumour's find is something to see and keep, not coins: a trinket for
  the boat, a dish for Nana Koa, a drawing by Marin.
- **The story walks past some.** Eight finds lie within 25 m of the main
  way and in plain sight of it: two bottles, three shells, a cache and
  two vistas. A vista takes the camera for 4 s, sweeps the view with
  nothing in front of it, and a tap ends it.

**Check.** Stand on the quay for 60 s at any hour except deep night: at
least four people walk and at least three do different jobs. Follow any
one of the sixteen for a day and see all three places. No sailor's line
comes twice in 30 minutes. Each rumour can be solved from its words
alone, by a person who has not seen the answer, in under 5 minutes. A
test player who does only the main story ends with at least 6 finds, not
0.

**Source.** Pine Hollow R3: rumours that the journal keeps and that
prove true (W8 7, level with the best), and named hunters who ride out
and are already fighting when you arrive (M1 7). Brasscap R3: people who
sweep, dance, hammer and talk as you pass, and a town that changes with
the story (M1 7, A7 7; its `docs/media/features/town-held-p.jpg` and
`town-home-p.jpg`). Both rooms' faults are turned round: Pine Hollow
pins a cache on the map as you near it, and a lost raid in Brasscap is
never spoken of. No zone passes 7 on any of these three, so the amounts
here are higher than either source's.

## Projected scores

If the ten fixes and five borrows land and pass their checks:

| Category      |  Now | Then | What changes                          |
|---------------|-----:|-----:|---------------------------------------|
| P: Polished   | 6.50 | 7.50 | P5 4 → 7, P4 6 → 7, P2 and P7 7 → 8   |
| U: UI and HUD | 7.30 | 7.80 | U3 and U9 6 → 7; U2, U10, U11 7 → 8   |
| M: Fun MMO    | 7.67 | 8.00 | M1, M2, M5 and M7 7 → 8               |
| W: World      | 7.83 | 8.17 | W10 5 → 7, W6 and W8 7 → 8            |
| A: Animated   | 7.88 | 8.00 | A7 7 → 8                              |
| G: Graphics   | 8.17 | 8.33 | G4 7 → 8                              |
| **Overall**   | 7.56 | 7.97 | every category at 7.5 or more         |

- **P5 and P7 rest on the real iPhone and the one unbroken run.**
  Without the phone's proof P5 stays at 4, P is 7.00 and the whole is
  7.88.
- **M1, A7 and W8 at 8 are the bold ones:** no zone has reached 8 on any
  of them. If all three stay at 7 the whole is about 7.92.
- U9 and W10 are held at 7 because no zone has done better.
- P6 and U4 stay `?` and are left out of the averages.

### What takes the room past 8

The plan stops just short of 8.0. These five rows carry it over, in
order of worth. All five give 8.08.

1. **P4 to 8.** Nothing in reach clips: foes never stand inside Kit,
   feet never hang off a cliff, and the boat never catches on a shallow.
2. **P3 to 8.** The places the lens finds in ordinary play hold up
   close: the camp cliff, the ground under the lookout, thick steps, and
   the empty seabed on the long swims.
3. **A2 to 8.** Feet plant on a slope, a turn on the spot has weight,
   and a stop has a brace in it. It is the hero, on screen the whole
   time.
4. **U3 to 8.** The quiet screen holds through a crowded boss fight on a
   phone, not only on a beach.
5. **U9 to 8.** A new player finishes the first four quests without once
   opening the map.

A real iPhone at a steady 60 frames a second would also turn P6 from `?`
into a number, and it is the one row that no work on a Mac can win.

## Not this round

- **Hero motion on slopes (A2) and bare close-up ground (P3):** real
  gaps, first in line after this round (above).
- **The empty dive and the thin seabed between landmarks:** needs new
  places and more memory on a phone. Wait for the iPhone's numbers.
- **Small outer islets that are one chest and one view:** a rumour or
  two lands there; no rebuild.
- **Fuller moves for small crabs and gulls, more bodies for pirates and
  port folk:** A4, A5 and A6 are at 8 or 9.
- **Old Hunger's plain belly and bulbs, Rustjaw's uneven mouth:** only
  seen because the lens is too close. Look again after borrow 1.
- **Changing hotbar keys on a desk:** useful, but U5 is at 8.
- **A daily or weekly goal shared by all sailors:** the three jobs come
  first.
- **The errand steps in early quests (planks, nets, three lanterns):**
  the main quest is at 9; leave its shape alone.
- **The sound itself:** nobody has listened. It needs ears, not a build.

```json
{"room": "Driftwood Isle", "slug": "driftwood", "author": "opus",
 "review_sha": "a7e9b133dcec0460ba436767edca9a2940c8e2d3",
 "fix_first": ["Prove it stays up on a real iPhone, in one whole run",
               "The mark that flips at the lookout and lighthouse",
               "Marks that point through walls",
               "The boat in Port Barnacle's harbour",
               "The lens inside a boss",
               "Old Hunger's flood: target, food, tip",
               "The tide clock stuck at 0:16",
               "Old loading picture, hard beacon, echo title over its bar",
               "Happenings that vanish: wiped raids, the unseen whale",
               "Small snags: the camp hut wedge, the first right-click"],
 "borrows": [{"title": "Every fight stays in the picture",
              "criteria": ["P4", "G4", "M7"],
              "source": "outside, with Brasscap R3 and Pine Hollow R3"},
             {"title": "A mark you can walk to",
              "criteria": ["W10", "U9"],
              "source": "outside, with Pine Hollow R3"},
             {"title": "One line at a time",
              "criteria": ["U3", "U10", "U11", "P2"],
              "source": "Mossgate R3"},
             {"title": "The Bilge Cup, and a purse worth filling",
              "criteria": ["W6", "M5", "M2"],
              "source": "Brasscap R3, with Cratefall R3"},
             {"title": "The port has a day, and talk that is true",
              "criteria": ["M1", "A7", "W8"],
              "source": "Pine Hollow R3, with Brasscap R3"}],
 "projected": {"G": 8.33, "W": 8.17, "M": 8.0, "A": 8.0, "U": 7.8,
               "P": 7.5}}
```
