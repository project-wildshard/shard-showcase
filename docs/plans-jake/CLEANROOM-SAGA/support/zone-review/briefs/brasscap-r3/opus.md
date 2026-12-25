# Round-3 brief: Brasscap Mesa

> Written by: Claude

- **Room:** Brasscap Mesa (`brasscap`). **Author:** opus.
  **Date:** 2026-12-25.
- **Reviewed at:** `5244717b24a7ae473d43e263707be811fadf1738`.
- **Overall:** 7.21, second of nine. Two rows are unscored (U4, P6);
  both need a real iPhone.

| Category  | Score | Rows under 7               |
|-----------|------:|----------------------------|
| Graphics  |  7.33 | G4 6                       |
| World     |  7.83 | W8 6, W10 6                |
| MMO       |  7.42 | M11 6                      |
| Animation |  7.38 | none                       |
| UI        |  6.80 | U3 6, U11 4                |
| Polish    |  6.50 | P1 6, P3 6, P4 6           |

**Weakest:** Polish, then UI; the only two under 7.

**Keep as it is:** the thirteen chapters, the roll call and its Here
button, the train-roof opening, the ore cart, Main Street, and the
one-line boss rules. Nothing below asks to change them.

"Status" says whether the room already had the job on a list of its own.

## Fix first

In order. The first six are what a player meets most.

1. **The frame counter is on for everybody.** A line of frame rate,
   script time and picture size sits at the bottom left of every new
   game, over the best scenes too. Turn it off by default, and off in
   old saves that never chose it.

   *Check:* a fresh game on the plain address shows no developer text in
   portrait, landscape or on a desk, at 4 seconds and at 10 minutes. The
   switch still works in Settings.

   *Status:* open, new.

2. **The camera ends up inside things.** It sits inside the Silver Queen
   for seconds, and Old Thunder's belly fills the frame. A post hides Ma
   Hobb at firing range, the race banner fills the view, and on a ledge
   or slope the lens tips down at the hero's hat, for a minute in
   Crowe's cavern. Treat the great beasts as solid to the lens, fade any
   post or banner between lens and target, and keep some horizon in view
   unless the player tilts down.

   *Check:* three minutes each against the Queen, Old Thunder and Ma
   Hobb in all three layouts: no frame inside a body, and no target
   hidden by a post for over half a second. Stand on ten ledges and
   slopes, Crowe's cavern among them: the ground ahead stays in view.

   *Status:* partly done. Walls were asked for last round; beasts,
   first-person posts, the banner and the ledge tilt are open.

3. **Three boss moments are built and switched off.** Crowe shutting his
   own valve so the silver falls, the ride on Old Thunder, and hanging
   from Boiler Bess's tender. The bot lost the new Crowe and Old Thunder
   fights with weak gear. Finish them and turn them on.
   - Let the set piece do the heavy damage: the falling silver, the ride
     and the swing, not the player's gun. Then plain gear can win.
   - A miss costs health and gives the moment again within 30 seconds. A
     death restarts at that moment, not at the start of the fight.
   - Old Thunder's old rope hangs as a stiff orange bar. It must sag,
     swing and be the thing you grab for the ride.
   - Take out the switch and the older versions when the new ones pass.

   *Check:* with only the gear the story hands out, at levels 11 (Bess),
   16 (Crowe) and 20 (Old Thunder), the bot wins at least 3 of 5 fights
   each, by touch, with no debug help. A person wins each once. A player
   on the plain address sees all three.

   *Status:* open. Crowe and Old Thunder are on the room's next list,
   and its own fight notes say what must change first; Bess's is not on
   it.

4. **The horse falls down cliffs and stands in rock.** She slid about
   100 m down a cliff unharmed and stopped half buried. She also turns
   wide, hangs on fence corners and parks across the lens when called.
   Have her balk at any drop she cannot walk back up, pick the trail
   beside it, and come to a whistle at the player's side.

   *Check:* gallop at twenty rims: she stops or turns every time. Twenty
   stops on slopes: no leg in the rock. Twenty fence corners: no hang
   over half a second.

   *Status:* open. The mare is planned work, not begun.

5. **Prompts fight each other.** The race start shares its key with
   Dismount, which holds the slot for the whole ride. The handcar is
   offered in the middle of the opening chase. The gallery starts with a
   knife in hand and can only be found from two metres away.

   *Check:* riding up to a race start offers only the race; Dismount
   shows only when standing still. No handcar offer during the chase.
   The gallery prompt shows from six metres and hands you the guns.

   *Status:* open, new.

6. **A death sends you too far back.** Die in the Pump House or under Ma
   Hobb's wharf and you wake at the first station, a lift, a town and an
   ore cart from the fight. The Queen and Crowe already do it right.

   *Check:* for every boss and all three dungeons, from the death card
   to standing at the fight takes under 60 seconds.

   *Status:* open, new.

7. **The great shots are cut off.** In phone landscape boss titles are
   clipped ("Boss of th..."). In portrait the Deacon leaves the frame
   for half a second and Sam's eyes sit at the bottom of his own cut.
   The top bar cuts Bess off at the shoulders in landscape and on a
   desk. A distance tag prints over the boss bar, and the first goal
   card covers the caption band.

   *Check:* a still every quarter second of every boss entrance and
   turn, in all three layouts: the face is in frame and clear of the
   bars, and every title is whole.

   *Status:* open, new.

8. **People stand inside people.** After the ending the hero stands
   inside Sato; in the roll call hands go through chests and hats. The
   rider page opens before the figure is there: an empty frame, or a
   necktie in the air.

   *Check:* no bodies overlap in the first frame after any scene. All
   sixty answers are clean from the front. The rider page never shows a
   part of a figure: ten openings, cold and warm.

   *Status:* partly done. Bodies apart in talks was asked last round.

9. **Dead time on the line.** The last chapter starts with 88 seconds of
   dark tunnel, and missing the train means over a minute beside the
   track. Give the tunnel a job: walk the cars, light the lamps, hear
   who is aboard, feel her pass under the wheels. Let the handcar catch
   the train.

   *Check:* no stretch over 25 seconds without something to do before
   the Queen shows. From missing the train to boarding it, under 40
   seconds.

   *Status:* open. A dial counting to the next pass was asked last
   round; the wait itself was not.

10. **Levels come from the story, not from fighting.** The first hand-in
    pays 800 against 150 from fights, and a save with only the thirteen
    chapters is already at level 20, so side work pays in money alone.
    The zone's own promise is to level by fighting.

    *Check:* by the end of the first hour at least half the experience
    came from fights. The story alone ends at 17 or 18, and the hunts,
    bounties and side jobs carry the rest to 20.

    *Status:* open, new. The Mother Lode must still leave the player at
    17.

11. **Happenings with no weight, at the wrong time.** Losing one costs
    nothing and nobody speaks of it. The raid sends level 10 men at a
    level 20 hero. One put its card in the middle of the fight with
    Lariat Lou, whose entrance plays just for crossing his land. Hotel
    guests sit through a shoot-out.

    *Check:* a lost raid leaves boarded windows and a headline until the
    next one is won, and three townsfolk mention it. Raiders are within
    two levels of the hero. Nothing starts during a boss, a duel, a race
    or a talk. Lou comes only when challenged. Guests take cover.

    *Status:* partly done; only the third attacker was asked last round.

12. **The plain pieces.** Beside rich work they read as stand-ins: the
    chest (a flat orange box), the silver seam (a pile of boxes), the
    many-sided boulders and cave spikes, the pale slabs over the West
    Portal and the saw-tooth edge where its cracked floor meets the red
    ground.

    *Check:* each is remade and photographed close, in portrait, beside
    a piece of Main Street; nobody can pick the odd one out.

    *Status:* open. "The rock and the light" is planned work, not begun.

13. **Small things.** One tap sells all pelts and hides. The journal
    never speaks of Fitch's guns before he lends them. The train cannot
    run the hero down in a talk. In the newest desktop stills the hot
    bar draws slots over each other and hides a key; confirm it in play,
    and fix it if real.

    *Check:* one pass over the list.

    *Status:* open, new.

14. **The slow start.** On a slow line a new game takes 42 seconds. A
    version that takes 20 is nearly done and left out over one
    unexplained long frame.

    *Check:* 20 seconds or less on the same slow line, and no frame over
    100 ms on a quick one.

    *Status:* open, on the room's next list.

15. **One whole run on one build.** From a new game to the credits, no
    chapter saves, no debug damage: first the bot, then a person.

    *Check:* one log, one build number, thirteen chapters.

    *Status:* open, on the room's next list.

16. **Two checks only a person can do.** Build nothing for these; ask
    for them, and fix what they find.
    - **Listen,** ten minutes with sound on. Nobody has heard the voices
      or music: is speech clear over a fight, does the music change
      cleanly at a cut, do people sound like different people?
    - **Play on a real iPhone,** 20 minutes in portrait and 5 in
      landscape: frames a second on Main Street, in a raid and against
      the Queen; heat; whether each button sits under the thumb. A
      simulated phone gives about 32 frames a second.

    *Status:* open, both.

## Five borrows

### 1. One thing at a time on the glass

*Lifts:* U3 6 → 7, U5 7 → 8, M7 7 → 8, with help for G6.

**Build.** In a hard fight the screen shouts: a red edge, "Get clear",
the boss's line, a boss bar and a foe bar all at once, over the ring you
should be reading. Make the ground and the bodies carry the danger, and
let the glass say one thing.

- **One voice.** Give every message a rank: the rule of the fight, then
  the boss talking, then all else. Only the highest shows. The rest
  wait, or go to the talk log.
- **One bar.** A boss bar replaces the foe bar. No distance tag in a
  fight.
- **The warning lives on the floor.** The words "Get clear" go; the ring
  brightens and fills until the blow lands. The red edge shows only on
  the side you were hit from, a narrow strip, gone in under half a
  second.
- **The middle stays the game's.** Result cards, timers and event cards
  use the quest line's place, never the centre.
- **A smaller crowd.** At most five foes are roused at once and two
  attack. The others do something you can see: reload, change cover,
  drag a friend back, whistle for help. Nobody joins from a harder part
  of the country.
- **The minimap stays when a gun is drawn,** cut down to a brass ring
  with a tick for each foe, so you know who is behind you.
- **The desk uses its width:** a hot bar a third larger, up to three
  jobs under the map, and a small talk window that stays open.

*How to check:* record ten fights in portrait and ten in landscape, all
seven bosses and three camps among them. In any frame: one line of
words, one bar, nothing but the crosshair, hit numbers and a prompt in
the middle, and at most seven thumb buttons. Count the roused: never
over five, never over two attacking. Then hide the words: a new player
still gets out of eight rings in ten.

*Status:* partly done. The button counts hold; the stacked words, the
middle and the crowd are open. The ordinary gunfights are planned work,
not begun.

**Source.** Mossgate R3 has the best HUD of any zone (U3 7): only the
book, tracker, minimap and thumbs at rest, health in combat only, and an
event *takes over* the next-step slot (its U3 note; the "Why: The
resting HUD" caption in its `docs/media/hud/`). The attacker cap is
Cratefall R3's M7 note (at most two outdoor robots attack at once,
measured); the desktop is its U5 (8), with a chat window and tracker.
Brasscap shares the M7 lead, so past 7 the bar is outside: Genshin in
landscape, which the room's own README names.

### 2. No plain piece, no bare side

*Lifts:* P3 6 → 7, P1 6 → 8 (with fix 12), P2 7 → 8, G2 7 → 8, G5 7 → 8.

**Build.** Main Street holds up in a full turn. Bring the country round
it to the same finish, along every road, trail, rail and tunnel a player
really uses, and stop there.

- **A rock family.** Eight boulders, four ledges and four cave spikes,
  all with the painted bands of the canyon walls, worn edges, and sand
  or scree gathered at the foot. Use them everywhere the bare lumps
  stand now.
- **Ground that changes slowly.** Where two grounds meet, a ragged
  two-metre band of pebbles, ruts or dry grass. No straight or saw-tooth
  edge anywhere. Break the repeating cracked floor with old wheel tracks
  and flood lines.
- **Backs and sides.** The rear of every Main Street building gets its
  life: a back door, a woodpile, washing, a privy, a cat. Slopes above
  the river get ledges, roots and nests.
- **Each camp its own trade.** The canyon floor camps share one
  palisade. Make one a horse-breaker's yard, one a tin smithy, one a
  wrecker's camp living in a derailed car, one a still. You can say
  which by its outline.
- **Tunnels with a past.** Every 40 metres of tunnel, and of the
  Hollow's bare walls, one thing worth a look: a shrine to a lost crew,
  chalk tallies, a crushed cart, a seam of blue crystal. The small mine
  drift gets its own colour and its own tools.

*How to check:* pick sixteen spots off the main places: four on the rim,
four on the river floor, two behind the shops, four underground, the
West Portal and the road to Perdition. Take six pictures round the
compass at each. None is more than a third one bare surface, none shows
a hard ground edge. Show twelve pictures with no words to somebody who
has played: ten places named right. The phone's drawing limits are not
raised.

*Status:* partly done. The high rim and the roads to Perdition and the
Mother Lode were asked for last round; the river slopes, shop backs,
camps, tunnels and West Portal are open.

**Source.** Driftwood R3 leads P1 (8) and P3 (7): "a full turn in Port
Barnacle has no bad side, and far regions entered cold were all
finished", backs and undersides included. Signal Dunes R2 also holds P3
at 7, on six-way orbits with props that read from more than one side
(its P3 note): that is the compass check. The per-place identity is
Driftwood R3's G5 (9), places told apart without their labels.

### 3. The trail leads to the door

*Lifts:* W10 6 → 7, U9 7 → 8, M6 7 → 8, with help for M3 and U6.

**Build.** The mark is a straight line, so in town, inside the butte and
by the river it leads into a wall. One player took two minutes to reach
Ada and longer to find Fitch, who was out on his porch. Make the way as
sure as a good trail.

- **The arrow follows the path you can walk,** and points at the next
  turn, not the end. Under it, a few words: "up the depot stairs",
  "round the back", "ladder under the wharf". Distance is by the path.
- **It works indoors, underground and on water,** and names the level:
  "take the cage down". In first person a small arrow stays.
- **Find the person, not the shop.** Each shop has a board by its door:
  "Fitch is in", or "Fitch is on the porch". Ring the counter bell and
  the keeper is behind the counter in five seconds.
- **Signs of the country.** At every fork a post with carved arms: the
  place, and how hard the country is. From every fork one tall thing in
  view: the water tower, the mission bell, the Widow's Needle, the
  winding gear.
- **Races show the line,** not only the next gate: pennants and
  hoof-worn dust between gates, and no fights on the course while you
  run.
- **Nothing on the way grabs you.** Posts, the trough, ranch fences and
  the boxcar's side let you slide past.

*How to check:* two people who have never played go from the lift to Ada
in under 60 seconds, and from Ada to Fitch in under 45. The bot walks
forty legs, ten of them indoors or underground, following only the
arrow: it arrives every time, no leg is over a third longer than the
shortest walk, and it is never held for more than half a second. The
ladder under the wharf is found within 20 seconds of reaching the water.

*Status:* open. Straight runs without snags were asked for last round;
the route, the words and the shopkeepers are new.

**Source.** No zone does W10 well (best 6, and Brasscap is one of
those), so the bar is outside: Wind Waker's rule of a landmark always in
view, and no snag on a marked route (the catalogue's W10). Two rooms
show parts of the shape. Signal Dunes R2 gives distance by route ("318 m
by route", U7 8) and its Chart says "round the obstruction". Sky Reach
R2's tracker names each leg (U9 7). Both notes also warn that legs which
flip or loop are worse than none.

### 4. What they carried

*Lifts:* W8 6 → 8, with help for M1, M5 and W12.

**Build.** There are 56 finds and 31 chests, but nothing in the world
points at them, and a chest pays $13 to a hero with $5,900. The best
thing in this game is the sixty names, and it lives only in the main
story. Send it out into the country.

- **Twelve belongings.** Twelve of the sixty hid or dropped one thing on
  the way to the mine: a fiddle bow, a school bell, a child's shoe, a
  surveyor's glass. Nine belong to the living, three to Sato's lost
  crew.
- **Somebody tells you.** Each starts as a thing overheard: a sister in
  the saloon, a drover at a fire, a line scratched in a barred wagon.
  The journal writes it down in the teller's own words. The map gets no
  pin, only the name of the country.
- **The country answers.** At the place there is a sign you can see from
  60 metres: crows over one tree, a lamp where nobody lives, a scrap of
  blue cloth on a fence. The last steps ask for a little thought: a
  climb, a dig, a thing to line up.
- **It pays twice.** First on the spot: experience worth a side job, and
  something you will use or wear. Then again when you bring it home: the
  owner has it in hand on Main Street from that day, and the fiddle is
  in the tune. For the three who died, Sato sets it by a lantern.
- **Riders after the same thing.** Five of the named drifters get work
  of their own you can watch from start to end: tracking a belonging,
  breaking a horse, hunting a poster. Sometimes one is there first and
  leaves a note, or asks for your gun and splits the pay.
- **Chests worth the walk.** Pay follows the hero's level: never less
  than the price of a good tonic, and one in four holds something with a
  name.

*How to check:* a person who hears one rumour finds that thing within
ten minutes, with no pin and no help; four of five people do. In a fresh
hour of play at least three rumours are heard without looking for them.
All twelve owners are seen in town with their belongings. Follow each of
the five riders for four minutes: each starts and finishes a job.

*Status:* open, new. Two riders joining fights was asked for last round.

**Source.** Pine Hollow R2 is the best at this (W8 8): one person's
rumour names a real place, the journal keeps it, and the find "paid 40
silver, a recipe and a level, then counted for a daily contract at the
board, so it paid twice". Its `docs/media/` journal and hunting-board
captions show the counts (0 of 27 lore, a "find a hidden cache"
contract). Its own weakness is the lesson for the 60 metre sign: the
minimap did the clue's work once near. Riders with work of their own:
its M1, hunters who report, mark leads and run in to help.

### 5. The evening moves

*Lifts:* M11 6 → 8, with help for G3, G5 and W4.

**Build.** One sunset stands still for twenty levels, and the only
weather is dust. Keep the long, low light that makes this place, and let
it move. The sun never climbs high and there is never a noon.

- **Four lights, about twenty minutes round:** the gold you have now,
  for nearly half of it; a red sun sitting on the rim; violet dusk with
  every lamp lit; a short starlit dark. Then a low first gold, and round
  again.
- **The story starts the clock.** Until the player takes the train the
  light stays gold, as the early chapters need. Hang a stopped clock
  over the depot; the day the train is theirs it starts, the town looks
  up, and the evening moves. Staged scenes keep the light they were made
  in.
- **Each light changes the play, not only the picture.**
  - *Red:* long shadows, and riders with the sun behind them.
  - *Violet:* shops shut, the saloon fills, cards and fiddle start, and
    a job for the night goes up on the board.
  - *Dark:* outlaws carry lanterns you can shoot out, the rare forms
    come out, and wyrms show as a glow under the ground.
  - *First gold:* the train brings mail, and yesterday's paper is out.
- **Two more weathers, from the first hours on:** a hard short rain in
  the canyon that lifts the river, closes the fords and fills dry falls;
  and dry lightning along the high rim that strikes the tallest thing
  near you.
- **One happening belongs to each light and each weather,** so what is
  on tonight is a reason to look in.

*How to check:* one fixed picture from each of six places in all four
lights: twenty-four pictures that differ at a glance, with the hero's
face readable in every one. In the dark a foe is seen at 25 metres on a
phone at half brightness. Over one full round a player can name three
things they could do only in that light. Main Street is no slower on the
phone in any light than it is now.

*If it is too big for one go:* build gold and violet dusk first, whole,
with their lamps, shut shops and night job. Two lights that change the
play beat four that only change the sky.

*Status:* open, new. The still sun was a choice, so this is a change of
mind, made inside the zone's own "long, long sunset".

**Source.** Cratefall R3 and Driftwood R3 lead M11 (8). Cratefall's
night falls about 11 minutes in and brings a night shift of foes with
lamps, a storm with its own event; its
`docs/media/clips/night-shift.mp4` and
`features/day-night-*.jpg` show the amount.
Driftwood's tide clock changes where you can walk. Take the warnings
too: Cratefall's weather "mostly changes mood rather than play", and its
night hides foes at about 15 m (its M11 and G3 notes).

## Projected scores

| Row | Now | After | What moves it                                |
|-----|----:|------:|----------------------------------------------|
| G2  |   7 |     8 | Borrow 2, fix 12                             |
| G4  |   6 |     7 | Fixes 2 and 7                                |
| G5  |   7 |     8 | Borrows 2 and 5                              |
| W5  |   8 |     9 | Fixes 3, 6, 9 and 11: every fault it names   |
| W8  |   6 |     8 | Borrow 4                                     |
| W10 |   6 |     7 | Borrow 3, fixes 6 and 9                      |
| M2  |   7 |     8 | Fix 10                                       |
| M6  |   7 |     8 | Borrow 3, fixes 6 and 10                     |
| M7  |   7 |     8 | Borrow 1, fix 2                              |
| M8  |   7 |     8 | Fixes 4 and 5                                |
| M11 |   6 |     8 | Borrow 5                                     |
| U3  |   6 |     7 | Borrow 1, fix 7                              |
| U5  |   7 |     8 | Borrow 1, fix 13                             |
| U8  |   7 |     8 | Fix 8                                        |
| U9  |   7 |     8 | Borrow 3, fix 13                             |
| U10 |   7 |     8 | Fix 13, borrow 1's talk window               |
| U11 |   4 |     7 | Fixes 1 and 5                                |
| P1  |   6 |     8 | Fix 12, borrow 2                             |
| P2  |   7 |     8 | Fixes 1, 7 and 8                             |
| P3  |   6 |     7 | Borrow 2                                     |
| P4  |   6 |     7 | Fixes 2, 4 and 8                             |
| P7  |   7 |     8 | Fix 15                                       |

| Category    |  Now | After |
|-------------|-----:|------:|
| Graphics    | 7.33 |  7.83 |
| World       | 7.83 |  8.17 |
| MMO         | 7.42 |  7.92 |
| Animation   | 7.38 |  7.38 |
| UI          | 6.80 |  7.60 |
| Polish      | 6.50 |  7.50 |
| **Overall** | 7.21 |  7.73 |

Held back on purpose: M1 stays 7 (still no other players) and U6 stays 7
(its colours are not touched). A quiet screen was asked for last round
and U3 is still 6, so only one point is counted there. U4 and P6 are
left out; if the phone really runs at about 32 frames a second, P6 will
pull Polish down when it is scored.

### What would take it past 8

All of the above lands at 7.73. Past 8 is one more round, and mostly not
new content:

- **Animation to 8.0.** It becomes the weakest side, and five rows sit
  at 7:
  - the hero's starts, stops and stairs (A2);
  - the Queen coiling, not sliding, and men who move between shots (A5);
  - more bodies and softer close-up faces among the sixty (A6);
  - listeners with their own poses (A7);
  - the mare's gallop, and a rider who leans (A8).
- **UI to 8.0.** A loading picture of where you are going, with a tip
  (U2); a minimap that reads on a bright wall (U6); one more point each
  on U3 and U11.
- **Polish to 8.0.** P3, P4 and P5 each to 8. For P4 that is a world
  that answers: signs swing when shot, barrels roll, hats fly.
- **G4 and M1 to 8.** Then the six are 8.00, 8.17, 8.00, 8.00, 8.00 and
  8.00: 8.03 overall.
- **A steady 60 on a real iPhone,** or the two unscored rows undo it.

## Not this round

- Hero, townsfolk, mare and Queen motion as a whole: next round's main
  job.
- The phone at 60 frames a second: already first on the room's own list,
  and the iPhone check should say how far off it is.
- A loading screen with a tip and a picture of the place: fix 14 only
  shortens the wait.
- The title as a moving picture (U1 is 8).
- More kinds of foe by the river, where names change more than behaviour
  (W4 is 8).
- Branching side jobs (W3 is 9).
- A bigger purse in the first hour, and late money outrunning the shops
  (M5 is 8, the best of any zone).
- The three-minute last scene: long, and it earns it.
- A rarer frame in the opening cut that shows who threw you off.
- Other real players.

```json
{"room": "Brasscap Mesa", "slug": "brasscap", "author": "opus",
 "review_sha": "5244717b24a7ae473d43e263707be811fadf1738",
 "fix_first": [
  "Frame counter off by default",
  "Camera out of beasts, posts and the hero's hat",
  "Finish the three boss moments and turn them on",
  "The horse balks at cliffs and never stands in rock",
  "Prompts that fight: race start, handcar, gallery",
  "Wake near the fight after a death",
  "Boss titles whole and faces in frame",
  "Nobody stands inside anybody; the rider page waits",
  "Dead time on the line",
  "Levels from fighting; the story ends at 17 or 18",
  "Happenings with weight, never over a boss",
  "Remake the plain pieces",
  "Small things: sell all, journal, talk on the rails, hot bar",
  "Slow start from 42 s to 20 s",
  "One whole run on one build",
  "A person listens, and plays on a real iPhone"],
 "borrows": [
  {"title": "One thing at a time on the glass",
   "criteria": ["U3", "U5", "M7"],
   "source": "Mossgate R3, Cratefall R3, outside"},
  {"title": "No plain piece, no bare side",
   "criteria": ["P3", "P1", "P2", "G2", "G5"],
   "source": "Driftwood R3, Signal Dunes R2"},
  {"title": "The trail leads to the door",
   "criteria": ["W10", "U9", "M6"],
   "source": "outside, Signal Dunes R2, Sky Reach R2"},
  {"title": "What they carried",
   "criteria": ["W8"],
   "source": "Pine Hollow R2"},
  {"title": "The evening moves",
   "criteria": ["M11", "G5"],
   "source": "Cratefall R3, Driftwood R3"}],
 "projected": {"G": 7.83, "W": 8.17, "M": 7.92, "A": 7.38, "U": 7.60,
               "P": 7.50}}
```
