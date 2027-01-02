# Round-3 brief: Driftwood Isle

> Written by: Claude (Opus 5.6, merger), 2026-12-26. Drafts by Claude
> (Opus 5.6) and Codex (GPT 6.3 Astra), each blind.

Renewed 2027-01-01 against Nine Dragon R3 and Cratefall R4.

- **Room:** Driftwood Isle (`driftwood`), round 3, refreshed. This
  replaces the room's earlier round-3 brief.
- **Review:** `cleanroom-driftwood-r3/REVIEW.md`, at
  `a7e9b133dcec0460ba436767edca9a2940c8e2d3`.
- **Overall:** 7.56, first of the eight rooms with a current review.
- **Aim:** the rows below 8, polish and UI first.

| Category          |  Now | Rows below 8                               |
|-------------------|-----:|--------------------------------------------|
| P: Polished       | 6.50 | P5 4, P4 6, P2 7, P3 7, P7 7               |
| U: UI and HUD     | 7.30 | U3 6, U9 6, U2 7, U6 7, U10 7, U11 7       |
| M: Fun MMO        | 7.67 | M1 7, M2 7, M5 7, M7 7                     |
| W: World          | 7.83 | W10 5, W6 7, W8 7                          |
| A: Animated       | 7.88 | A2 7, A7 7                                 |
| G: Graphics       | 8.17 | G4 7                                       |

P6 (frame rate) and U4 (the HUD on a phone) are `?` until the game is
played on a real iPhone.

**Keep:** the ink-and-cel look, the sea that leaves, the Dry Deep, the
story and its voices, the cast, the title screen. Nothing below touches
them.

## Already changed since the review

- **The iPhone that kept refreshing: worked on, not proven.**
  `19a002a7` stops the page restarting in a ring. `fce155e2`, `f133bf7a`
  and `2b9d9370` cut the memory and triangles a phone needs, and a small
  iPhone starts lighter. The last one says "No real iPhone has run it".
  Fix 1 asks for the proof and whatever it turns up, not the same work
  again.
- **The view that swung by itself with a mouse: fixed** by `9a267130`.
  No fix is spent on it. Phone and pad keep their camera help by design.
- Every other commit is pictures, trailers, tests or documents. None
  touches a gap below.

## Fix first

First confirm each is still broken. Fixes 2 to 6 come before any borrow.
Fix 1 needs a person with an iPhone, so do the Mac's part at once and
carry on; the room can't call itself done without the phone's part.

1. **The game must stay up on an iPhone.** A player's own iPhone 13
   refreshed the page over and over, memory suspected. The lighter
   build has only been seen in a simulator, which has no memory limit.
   - **Check:** on a real iPhone 13, 45 minutes that take in the camp,
     Port Barnacle, the Maelstrom, Lanternroot and the Palace: no
     reload, no lost picture, no lost progress. A restart that works by
     itself still counts as a failure. Write down memory, frame times
     and heat at each stop.
2. **The mark that flips on the stairs.** In quest 2 the tracker swaps
   between the foot and the top of the lookout stair about once a
   second. A player who follows it goes to and fro and never climbs. The
   lighthouse stair does the same.
   - **Check:** walking only at the mark, Kit is on the lookout within
     45 s of the quest's start. Stand still for 10 s halfway up each
     stair: the words don't change once.
3. **Marks that point through walls, or at work already done.** The
   game's first mark runs through Nana Koa's hut, and Kit stands at her
   counter. Others run through a Stiltwick hut and the wall of Admiral
   Maw's keep. At the top of a riser the tracker still says to ride it.
   - **Check:** at each place, holding the stick at the mark never
     leaves Kit pressed against something solid for more than 2 s. The
     riser's line is gone within 1 s of reaching the surface.
4. **The boat in Port Barnacle's harbour.** The whistled Sandpiper
   floats below a kerb or inside the breakwater. The tracker sends Kit
   21 m back up the quay when she is 9 m ahead. Once aboard, the mark
   pins her against the wall. Under her hull at low tide there is no
   prompt to board.
   - **Check:** whistle from ten spots round the harbour, its floor
     included, five at high water and five at low. She comes to open
     water beside a landing Kit can reach; he is aboard within 20 s with
     no jump, from under the hull too, and out of the harbour 20 s later
     by steering at the mark.
5. **The lens inside a boss.** Inside Old Hunger a portrait screen is
   one flat blue or pink wall. Captain Scuttle and Rustjaw put planks,
   sail or themselves against the lens. The room's own list adds
   Cindermaw and the Pearl Warden.
   - **Check:** record all five fights in portrait, landscape and on a
     desk, backing into every arena edge. The lens is never inside a
     body, a hull or a wall, and Kit is never out of sight for more than
     half a second.
6. **Old Hunger's flood.** Nothing says his tentacles are the target, a
   retry gives no food back, and every death shows the same tip about
   rolling.
   - **Check:** when the water first rises one line says to break the
     tentacles, and one that can be hurt looks different from one that
     can't. Die three times running: each retry starts with at least two
     meals (any that were lent are gone when the fight ends), and the
     tip names what killed Kit.
7. **The tide clock stuck at 0:16.** During Rustjaw's step the sea's
   clock stands still, so Race the Tide has no race in it.
   - **Check:** the clock is never seen frozen. Win once before the sea
     comes in and once after: both leave a way out and neither stops the
     story.
8. **Three misses in plain sight.** The loading picture is an older,
   faceted look the game no longer has. The event beacon is a pale
   column with a hard edge that takes a third of the screen from close
   by. In portrait a boss echo writes its title over its own health bar,
   with the purse under it.
   - **Check:** the loading picture shows today's sky, planet and foam,
     with one step and one tip at a time, clear of the stone-skipping
     toy. The beacon can be seen from the next island, has soft edges,
     and thins to nothing within 15 m. No echo's title touches its bar.
9. **Small snags.** Starting a boss wipes a raid that is running nearby.
   Kit wedges between the camp hut and the rock behind it. The first
   right-click on a desk only takes the mouse. A sell row is dead except
   for its small price, and buying is one tap an item.
   - **Check:** a raid waits while a boss fight runs, then goes on with
     the time it had. Sixty seconds of pushing behind the hut never
     holds Kit. The first right-click aims. A tap anywhere on a sell row
     sells one; food and powder can be bought 1, 5 or as many as the
     purse allows.
10. **One whole run.** No single run has gone from start to end.
    - **Check:** on the build that ships, in the phone's shape, one
      fresh save goes from level 1 through all 13 quests to the end card
      and Keep exploring, with a death and a retry on the way: no edited
      save, no debug move, no change of build. The test player must push
      the stick at the top of a riser and hop a kerb, as a person would.
      Quit once with a hand-in pending: Continue pays it exactly once.

## Five borrows

Two rules hold for all five. On a phone no place draws more triangles
than the camp does now (about 683,000), and nothing here adds more than
10 MB of memory. No thumb button moves from where it is.

### 1. Every fight stays in the picture

**Lifts:** P4 6 → 7, G4 7 → 8, M7 7 → 8; helps W5, M12, A5.

**Build.** Fix 5 takes the lens out of the bosses. This makes the camera
good everywhere, and makes the places you fight in answer back.

- **One arm for the camera.** It draws in smoothly before a wall,
  awning, hull or leaf reaches it, and lets out slowly after. If space
  runs out, only the thing in the way fades, cleanly and without dots.
  It never turns the player's view to do it.
- **A fight lens for each of the nine bosses:** Rustjaw, Greatmaw,
  Scuttle, Cindermaw, Maw, the Pearl Warden, the Mother of Lures, the
  Gale-Rider and Old Hunger. It steps back and up as the boss gets
  nearer, so Kit stands in the lower third and the striking limb and
  where it lands stay in view. The player's thumb always wins over it.
  With a mouse it changes only the distance, never the direction.
- **Fair decks.** At most two foes strike at once, a bomb in the air
  counted as one, and on the Grinning Gull the opening blows come one
  after another, so one dodge answers one warning. Kit's turn-to-face
  never picks a foe behind a wall or behind a nearer foe.
- **The moment to roll is shown.** A thin ring closes on the foe whose
  blow lands next and turns blue for as long as a roll would be perfect;
  the roll button lights with it, in its place. With several blows on
  the way only the next to land has the ring, and only one arc at the
  edge is bright. A setting turns the ring off.
- **Bodies keep apart.** No foe stands inside Kit at arm's length.
- **Things that move when hit.** Forty loose things over eight fighting
  places (barrels, crates, buckets, pots, Rustjaw's cargo) tumble, float
  when the sea takes them, and settle. They never block a path. A phone
  moves at most twelve at once.

**Check.** Record each of the nine fights for 90 s in all three screen
shapes. Kit is in view in at least 97 of 100 frames, and no frame is
filled by a belly or a wall. Every hit Kit takes had its wind-up on
screen, or an arrow at the edge, for at least 0.5 s before it landed.
Roll on the blue twenty times, against a crab, a cutthroat and Rustjaw:
at least eighteen are perfect, and two rings are never lit at once.
One full turn of the camera at the camp awning, the wreck's rail, the
Gull's mast and the Throne never shows the inside of anything. Hit any
of the forty things and it moves.

**Source.** The outside bar for P4, where no zone passes 6: a spring arm
that never ends up inside rock, then props and bodies that react, after
Breath of the Wild (catalogue, P4). Two attackers at most, telegraphs
and off-screen warnings are from the same page's combat bar. The ring
that "turns blue when to press", and the button that lights with it, are
Nine Dragon R3's, the only zone at 8 on M7. Its fault is turned round:
three warning arrows can pile up behind the player. The other newest
rooms show the need, not the answer: in Brasscap R3 a boss's "underside
filled the whole frame" (P4 6), and Pine Hollow R3's camera "pushes into
porch walls" (P4 6).

### 2. A mark you can walk to

**Lifts:** W10 5 → 7, U9 6 → 8; helps W1, W7, M8, U6.

**Build.** Fixes 2 to 4 repair the worst places. This replaces the
straight line that made them.

- **The mark is always the next thing Kit can reach,** on foot, by rope,
  by water or by boat: a doorway, a stair's foot, a jetty, a gap in a
  wall. It knows the tide. When the Stepping Sands are bare it walks him
  over them, and when they are not it sends him to the boat.
- **It holds still.** A step changes when Kit reaches it, or when he has
  clearly gone another way for 8 s. It never goes back and forth.
- **The line sharpens as he nears:** a place, then a landing, then a
  person by name, always with metres that agree with the mark.
- **Ask, and the way is shown.** A tap on the line (one key on a desk)
  turns the view to the next leg and lays up to six marks along it for
  4 s: shells on land, foam on the water, bubbles below it. They follow
  the way Kit will really go, round walls and up stairs. At rest nothing
  trails him.
- **The log says how far along he is:** which of the thirteen main quests
  this is, and the level the next one asks for if he is under it.
- **A landmark at every way out.** From the gates and jetties of each
  home town, one tall thing on the way to the goal is in clear view: the
  lighthouse, a Crown Stone, Emberpeak, the great root.
- **The path itself reads.** Painted shells on stair posts, rope rails,
  paired harbour buoys and a strand of bubbles at a riser mark the six
  ways that lose people most: the camp to the lookout, the lookout
  stair, the lighthouse stair, the Port quay out to sea, the Stiltwick
  ring walk and the risers. From each sign the next one is in sight.
- **Above or below.** On a stair or in a riser the small map turns to a
  side view with Kit, the landing and the height left, and turns back on
  arrival. Elsewhere a goal more than 6 m over or under him has a small
  arrow. The next race ring is the brightest thing on it.

**Check.** A test player that knows only the mark, pushes the stick at
it and takes the prompts it is offered goes through every step of all
thirteen main quests, at high water and at low. It reaches each goal in
at most one and a half times the shortest way, and never makes less than
1 m of progress in 5 s while walking. With the tracker hidden, the
signs alone lead up the lookout stair, the lighthouse stair and a riser.
Miss a race ring and find it again without opening the big map. Ask for
the way at twenty places, the camp, the Port and both stairs among them:
no mark lies inside something solid, and walking the marks gets there.

**Source.** The outside bar for W10, where no zone passes 6: Wind
Waker's landmark always in view and no snag on a waymarked route. The
short line that sharpens from a place to a person is Pine Hollow R3 (U9
7), and the small map that becomes a cut-away side view inside a tall
place is its U6 (7). The way shown on request is Cratefall R4, the only
zone at 8 on U9: one press turns the camera and stamps up to six marks
for four seconds (`docs/media/hud/README.md`, "Route"), and 16 legs in a
row never met a wall. Its log counts the main story and names the level
it waits for. Pine Hollow's line, and Brasscap R3's, still run into
walls (W10 6 in both), so only the wording and the side view are taken
from there.

### 3. One line at a time

**Lifts:** U3 6 → 7, U10 7 → 8, U11 7 → 8.

**Build.** The screen already changes with what Kit is doing. Now it
also goes quiet, and it stops saying five things at once.

- **At rest, upright:** the small map, one line, one menu button with a
  badge for unread chat, and the thumb buttons. Health goes when it is
  full. The purse shows for 3 s when it changes, and in shops. Fight
  buttons go faint with no foe near and wake in the same place.
- **One line has the floor.** Quest, happening, boss and race share one
  place under the map. The most urgent takes it: boss, then a happening
  Kit has joined, then a race, then the quest. The quest's line comes
  back by itself, and the happening's clock goes on being true.
- **In a boss fight the line is the boss's rule,** eight words at most,
  what to do now, and it changes with the phase. Old Hunger's three
  phases have three lines.
- **One toast at a time,** for 2.5 s, never under the stick or a thumb.
  The loot of one fight adds up into one toast. Banners for places,
  levels and titles wait until no foe is near.
- **A first-time hint speaks alone,** once, and nothing else shows until
  it has gone or been obeyed.
- **Talk and chat stay out of the way.** A tap anywhere on the talk
  panel goes on. Open chat takes no more than a third of an upright
  screen and never opens itself. On a desk the player can type a line,
  nearby sailors can answer it, and closing chat gives the mouse back.

**Check.** Twelve moments (rest, a town, sailing, diving, riding, talk,
aiming, four foes, a happening, a boss, an echo, a level gained in a
fight) in all three screen shapes: 36 pictures, no two boxes touching,
no words under a thumb, nothing in the middle but prompts, damage and
the crosshair. After 6 s at rest an upright screen shows at most four
things besides the thumb buttons. In 15 minutes of play two toasts are
never seen together and no hint comes twice.

**Source.** Mossgate R3, one of two zones at 7 on U3 (the other is Nine
Dragon R3, where notices still stack as a story starts): at rest only
book, tracker, map and thumbs, health only in a fight, and an event
takes over the next-step slot (its `docs/media/hud/exploring-p.jpg`).
Its faults are left behind: four large buttons with no threat near and
loot lines three deep. The line that "becomes the rule of the fight" is
Brasscap R3 (U9 7). The single 2.5 s toast is the outside HUD bar. Pine
Hollow R3 is the warning: chat that opens over the controls (U10 5).

### 4. The Bilge Cup, and a purse worth filling

**Lifts:** W6 7 → 8, M5 7 → 8; helps M2, M3, M6, M11, A1.

**Build.** A fight you choose, jobs that change, and somewhere for the
money to go. A finished game has 5,700 sand dollars and nothing to buy.

- **The Bilge Cup.** Beside the Keel, Port Barnacle's upturned hull, is
  an old dock pit with a crowd on its rim and a bookmaker who has never
  once been right. Step in, pick a level (6, 12 or 20) and hold for five
  waves, each called before it comes. **The water rises after each
  one:** dry sand, ankles, waist, then two waves swum. Land weapons are
  best at the start, the trident or the water barrel at the end. Four to
  six minutes, three medals by time, a rope ladder out at any moment and
  a best time on the wall.
- **Three jobs a day.** The camp's bounty board keeps its joke titles
  and adds three jobs at each dawn, for the lands Kit has reached. Each
  has a rule that changes how you fight: bat back three bombs, beat a
  Swift elite without eating, clear a camp before the tide is in. Copies
  hang in Port Barnacle, Stiltwick and Lanternroot, and any of them
  pays.
- **After the ending** the log lists the Cup, the jobs and the boss
  echoes by name and place, never just "look for marks".
- **About 10,000 sand dollars of wants,** every one seen in the world:
  - four outfits for Kit, 400 to 1,200, that show in play and in every
    scene; the red neckerchief stays;
  - looks for the Sandpiper: three painted sails at 300, a carved
    figurehead at 900, her name on the stern for 250;
  - Castaway Camp in five steps, 500 to 1,500, such as a real kitchen, a
    second jetty and a dance floor. Each can be seen from the beach and
    each gives one small thing, such as a free hot meal a day.
  - Pick any one as your want, and the purse shows how far off it is.
- **Levels keep their meaning.** Jobs and the Cup pay money, not levels.
  A giver's tag shows the quest's level, and the first time a name comes
  up red or grey one hint says what the colours mean.

**Check.** The Cup can be entered, won, lost and left at all three
levels, with never more than two foes striking at once, and its last
wave cannot be fought standing. Its level 20 sends level 20 foes. Over
five game days no set of three jobs repeats. Every want changes a
picture taken before and after. A finished save with 5,700 can buy
little more than half of them.

**Source.** Brasscap R3 on both halves: W6 8 (a gallery with medals and
a three-wave raid with a clock and a shouted warning for each wave) and
M5 8, level with Cratefall R4 (hats that show, a $700 tune of your own, a
list of wants for you and the town), with three jobs of the day and a
railway car done up in five steps (M3 8). Its faults are turned round:
its raid sends level 10 men at a level 20 player, and $7,000 is left at
the end. The sealed court of waves you choose, with medals, is Cratefall
R3 (W6 8; the Long Shift in its `docs/media/features/README.md`). Its
jobs that all pay for the same plain kills are why each job here has a
rule.

### 5. The port at work, and talk that is true

**Lifts:** M1 7 → 8, A7 7 → 8, W8 7 → 8; helps W7, M3, W11.

**Build.** The people are the best thing here to look at. They already
have short work rounds; both reviewers stood in the port and never saw
one. Let the player catch them living, and let what they say lead
somewhere.

- **Work you can see from the landing.** In Port Barnacle eight people
  work with their hands in plain view, in chains: a net mender hauls and
  knots, a porter stoops, takes the bundle in both arms and carries it
  to the crane, the crane swings it aboard. Three do the same in the
  camp, three in Stiltwick and two in Lanternroot. They step round Kit,
  stop to trade or talk, and then go on. A shopkeeper is never more than
  a few steps from the counter.
- **Dusk is a sight.** One lamplighter goes along the quay and lights
  ten lamps one after another. Shutters close and the Soggy Biscuit
  fills.
- **They take notice.** In a raid they stow the nets and run in. If Kit
  wins they come out and cheer; if it is lost, two stalls stand broken
  until dawn and people say so. After a boss falls three of them have
  something new to say about him. After the supper Marin's colours fly
  on the boats.
- **Sixteen sailors, not eight.** Each is known for one thing they are
  seen doing (fishing, racing, trading, hunting one beast), and is
  already at a happening when Kit gets there. Their lines come from what
  has just happened near them.
- **Twelve rumours.** Overheard once from people at work, each names a
  landmark and a sign, never a pin: a glint under a stone thumb when the
  sands are bare. The log keeps them as they were said. What they lead
  to is something to see and keep, not coins.
- **One find opens the next.** Six of the twelve end in a thing with a
  name on it: a locket, a carved oar, half a chart. Its owner lives on
  another isle or in the Dry Deep, knows it at once, tells its story in
  a line or two, and gives something Kit will use or the way to another
  find. Two of these chains run three finds long.
- **Each isle keeps its own count.** The Finds page lists what is left by
  place, and says of each only how it is reached: up high, under water,
  or when the sands are bare.
- **The story walks past some.** Eight of the finds that exist lie
  within 25 m of the main way and in plain sight of it. A vista takes
  the camera for 4 s, sweeps a view with nothing in front of it, and a
  tap ends it.

**Check.** Stand on the landing for 60 s at any hour but deep night: at
least four people walk, at least three do different jobs, and one bundle
goes from hand to hand. Noon, dusk, a raid and the day after the supper
give four different pictures with chat hidden. Trade with a worker in
the middle of a round: nothing is dropped and it goes on. No sailor's
line comes twice in 30 minutes. A test player who does only the story
ends with at least 6 finds, not 0. Follow one chain from a rumour to its
third find with no pin on the map. Every isle with a find left shows its
count and how to reach it.

**Source.** Brasscap R3: people who sweep, dance, hammer and talk as you
pass, passengers who carry luggage, and a town that changes with the
story (M1 7, A7 7; its `docs/media/features/town-held-p.jpg` and
`town-home-p.jpg`). Pine Hollow R3: named hunters who are already
fighting when you arrive (M1 7), and townsfolk's rumours that the
journal keeps and that prove true (W8 7). Nine Dragon R3, the only zone
at 8 on W8: every district has its own count, a resident's photograph
turned over pays and points at another door, and a ring on a pigeon
names a man five districts up. Its count "gives no hint of where or how
high to look", so this one does. Their faults are turned round:
Brasscap's hotel guests sit through a raid and nobody mentions a lost
one, its vendors wander off, and Pine Hollow pins a cache on the map as
you near it. No zone passes 7 on M1 or A7, so the amounts here are
higher than either source's.

## Projected scores

If the ten fixes and five borrows land and pass their checks:

| Category      |  Now | Then | What changes                          |
|---------------|-----:|-----:|---------------------------------------|
| P: Polished   | 6.50 | 7.50 | P5 4 → 7, P4 6 → 7, P2 and P7 7 → 8   |
| U: UI and HUD | 7.30 | 7.90 | U9 6 → 8, U3 6 → 7; U2, U10, U11 to 8 |
| M: Fun MMO    | 7.67 | 7.92 | M1, M5 and M7 7 → 8                   |
| W: World      | 7.83 | 8.17 | W10 5 → 7, W6 and W8 7 → 8            |
| A: Animated   | 7.88 | 8.00 | A7 7 → 8                              |
| G: Graphics   | 8.17 | 8.33 | G4 7 → 8                              |
| **Overall**   | 7.56 | 7.97 | every category at 7.5 or more         |

- **P5 rests on a real iPhone.** Without that proof it stays at 4, P is
  7.00 and the whole is 7.89.
- **P7 at 8** has a precedent: one unbroken run from level 1, a death on
  the way and a restored hand-in earned Pine Hollow R3 its 8.
- **M1, A7 and G4 at 8 are the bold ones.** No zone has reached 8 on any
  of them. If all three stay at 7 the whole is 7.91.
- **M7, U9 and W8 at 8** have one precedent each: Nine Dragon R3 on M7
  and W8, Cratefall R4 on U9.
- U3, P4 and W10 are held at 7, the most any zone has reached or more.
  M2 and U6 are helped but held at 7. P6 and U4 stay `?`.

### What takes the room past 8

The five borrows stop just short. The first three rows below carry it to
8.05, and all five to 8.08.

1. **P4 to 8.** Nothing in reach clips: feet never hang off a cliff, the
   boat never catches on a shallow, house fronts are solid.
2. **P3 to 8.** What the lens finds in ordinary play holds up close: the
   camp cliff, the ground under the lookout, thick steps and the empty
   seabed on the long swims.
3. **A2 to 8.** Feet plant on a slope, a turn on the spot has weight and
   a stop has a brace in it. It is the hero, on screen the whole time.
4. **U3 to 8.** The quiet screen holds through a crowded boss fight on a
   phone, not only on a beach.
5. **M2 to 8.** A player who does every side job on the way is no more
   than one level over at the lighthouse lamp.

A steady frame rate measured on a real iPhone would also turn P6 from
`?` into a number. No work on a Mac can do that.

## Not this round

- **Hero motion on slopes (A2) and bare close-up ground (P3):** real
  gaps, first in line next (above).
- **The long empty dive and thin seabed between landmarks:** new places
  cost a phone memory. Wait for the iPhone's numbers.
- **Players running three levels ahead (M2):** jobs that pay money stop
  it growing. Measure again once the lookout no longer costs minutes.
- **Outer islets that are one chest and one view:** a rumour or two
  lands there; no rebuild.
- **Old Hunger's plain belly, Rustjaw's uneven mouth:** look again once
  the lens keeps its distance.
- **More moves for small crabs and gulls, more bodies for pirates and
  port folk:** A4, A5 and A6 are at 8 or 9.
- **Errand steps in early quests, hotbar keys, a weekly goal:** those
  rows are at 8 or 9.
- **The sound itself:** nobody has listened. It needs ears.

## Where the drafts differed

Both drafts found the same five weak spots, so all five borrows are
joint ones. The differences are in what goes inside them.

**Fixes**

- **iPhone first, and nothing new until it holds (Opus); fix 1 of 12
  (Codex).** Kept first, but it doesn't hold up the rest: it needs a
  person's phone. Codex's rule that a self-restart is still a failure is
  kept.
- **The whole run:** inside fix 1 (Opus), its own fix (Codex). Kept as
  its own: a Mac can do it today. Codex's pending hand-in is kept.
- **The riser line:** inside the marks (Opus), its own fix (Codex).
  Joined. The stall there was the test player's, so what is left is one
  line of text.
- **Shop rows:** in a borrow (Opus), a fix (Codex). Kept as a fix; the
  review calls the row dead.
- **Old Hunger's retry:** three meals (Opus), two on loan (Codex). Two,
  with the loan, so dying doesn't become a way to earn food.
- **The unseen whale in Whale Song (Opus only): dropped.** The review
  doesn't mention it.
- **The raid wiped by a boss (Opus only): kept.** W6 and W11 both name
  it.
- **Cindermaw and the Pearl Warden (Opus only): kept** in the lens fix
  and marked as the room's own finding; the review names the other
  three.

**Borrows**

- **1, the camera:** Opus's fight lens and loose things, with Codex's
  clear line to the lens, bombs counted as attackers and staggered
  opening on the Gull. P4 is projected at 7 (Opus), not 8 (Codex): no
  zone has passed 6.
- **2, the mark:** Opus's route that knows the tide, with Codex's
  painted signs and side view. Opus's guide bird is dropped: signs and
  a true mark do that job for less. U9 was held at 7, not Codex's 8; the
  renewal's way on request takes it to 8. U6 held.
- **3, one line:** nearly the same in both. The boss's rule moved here
  from Opus's borrow 1, since it shares the slot. U3 at 7, not Codex's
  8: the best zone is at 7.
- **4, the fight you choose:** Opus's Bilge Cup over Codex's harbour
  watch. The review asks for an arena or contracts, and the room already
  has raids; a pit that floods uses its signature. Codex's reef sail and
  night lights are dropped, since the boatwright already sells a reefed
  sail and a lantern. M2 held at 7, not Opus's 8.
- **5, the port:** Codex's bundle passed from hand to hand and view from
  the landing, with Opus's lamplighter, sailors and rumours (twelve, not
  fourteen). W8 was held at 7, not Opus's 8; the renewal's chains and
  counts take it to 8.

```json
{"room": "Driftwood Isle", "slug": "driftwood", "author": "merged",
 "review_sha": "a7e9b133dcec0460ba436767edca9a2940c8e2d3",
 "fix_first": ["The game must stay up on an iPhone",
               "The mark that flips on the stairs",
               "Marks that point through walls",
               "The boat in Port Barnacle's harbour",
               "The lens inside a boss",
               "Old Hunger's flood",
               "The tide clock stuck at 0:16",
               "Three misses in plain sight",
               "Small snags",
               "One whole run"],
 "borrows": [{"title": "Every fight stays in the picture",
              "criteria": ["P4", "G4", "M7"],
              "source": "outside, with Nine Dragon R3"},
             {"title": "A mark you can walk to",
              "criteria": ["W10", "U9"],
              "source": "outside, with Pine Hollow R3 and Cratefall R4"},
             {"title": "One line at a time",
              "criteria": ["U3", "U10", "U11"],
              "source": "Mossgate R3, with Brasscap R3"},
             {"title": "The Bilge Cup, and a purse worth filling",
              "criteria": ["W6", "M5"],
              "source": "Brasscap R3, with Cratefall R3"},
             {"title": "The port at work, and talk that is true",
              "criteria": ["M1", "A7", "W8"],
              "source": "Brasscap R3, with Pine Hollow R3 and Nine Dragon R3"}],
 "projected": {"G": 8.33, "W": 8.17, "M": 7.92, "A": 8.0, "U": 7.9,
               "P": 7.5}}
```
