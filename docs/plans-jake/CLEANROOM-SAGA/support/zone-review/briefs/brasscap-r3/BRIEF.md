# Round-3 brief: Brasscap Mesa

> Written by: Claude (Opus 5.6, merger). Drafts by Claude (Opus 5.6)
> and Codex (GPT 6.3 Astra), each blind.

- **Room:** Brasscap Mesa (`brasscap`). **Date:** 2026-12-25.
- **Reviewed at:** `5244717b24a7ae473d43e263707be811fadf1738`, the end
  of the room's V3.1 run.
- **Overall:** 7.21, second of nine. U4 and P6 are unscored; both need a
  real iPhone.

| Category  | Score | Rows under 7     |
|-----------|------:|------------------|
| Graphics  |  7.33 | G4 6             |
| World     |  7.83 | W8 6, W10 6      |
| MMO       |  7.42 | M11 6            |
| Animation |  7.38 | none             |
| UI        |  6.80 | U3 6, U11 4      |
| Polish    |  6.50 | P1 6, P3 6, P4 6 |

**Weakest:** Polish, then UI, the only two under 7. The fixes and the
first two borrows go there.

**Keep as it is:** the thirteen chapters, the roll call and its Here
button, the train-roof opening, the ore cart, Main Street, the one-line
boss rules, and the long gold light of the story.

## Fix first

In order: what a player meets most comes first. Confirm each is still
broken. "Again" marks one that last round's brief also asked for, in
whole or in part.

1. **The frame counter, and a clean start.** A line of frame rate,
   script time and picture size sits at the bottom left of every new
   game. Turn it off by default, and off in old saves that never chose
   it. At the Halt there is also a second and a half of black with the
   controls already up, and the first goal card covers the caption band.

   *Check:* on a fresh game at the plain address, no developer text in
   portrait, landscape or on a desk, at 4 seconds, after Continue and
   after a death. The switch still works in Settings. No black frame
   behind live controls, and no card over a caption.

2. **The lens ends up inside things (again).** It sits inside the Silver
   Queen for seconds, and Old Thunder's belly fills the frame. A post
   hides Ma Hobb at firing range, the race banner fills the view, and on
   a ledge or slope the lens tips down at the hero's hat. Treat the
   great beasts as solid to the lens, fade any post or banner between
   lens and target, and keep the ground ahead in view unless the player
   tilts down. Keep the two-click aim on a desk.

   *Check:* three minutes each against the Queen, Old Thunder and Ma
   Hobb in all three layouts: no frame inside a body, no target hidden
   for over half a second. On ten ledges and slopes, Crowe's cavern
   among them, the ground ahead stays in view.

3. **Three boss moments are built and switched off.** Crowe shutting his
   own valve so the silver falls, the ride on Old Thunder, and hanging
   from Boiler Bess's tender. The bot lost the new Crowe and Old Thunder
   fights with weak gear. Finish all three and turn them on.
   - Find which cue the bot misses first, then tune the cue, the time to
     act and the recovery one at a time.
   - Let the falling silver, the ride and the swing do the heavy damage,
     not the player's gun, so plain gear can win.
   - A miss costs health and offers the moment again within 30 seconds.
     A death restarts at that moment, not at the start of the fight.
   - Take out the switch and the older versions once the new ones pass.

   *Check:* with only the gear the story hands out, at levels 11 (Bess),
   16 (Crowe) and 20 (Old Thunder), the bot wins at least three fights
   in five, by touch, at normal damage. A person wins each once. A
   player on the plain address sees all three.

4. **Bosses cut off at their best.** In phone landscape the titles are
   clipped ("Boss of th..."). In portrait the Deacon leaves the frame
   for half a second and Sam's eyes sit at the bottom of his own cut.
   The top bar and the caption hide Bess's head in landscape and on a
   desk. A distance tag prints over the boss bar.

   *Check:* a still every quarter second of all seven entrances and
   turns, in all three layouts: the face is in frame and clear of bar
   and caption, every title is whole, and nothing prints over a boss
   bar.

5. **The mare falls down cliffs and stands in rock (again).** She slid
   about 100 m unharmed and stopped half buried. She turns wide, hangs
   on fence corners and parks across the lens when called. Have her balk
   at a drop she cannot walk back up, keep her fence jump, and bring her
   to the player's side at a whistle.

   *Check:* gallop at twenty rims: she stops or turns every time. Twenty
   stops on slopes: no leg in the rock. Twenty fence corners: no hang
   over half a second. Ten whistles: never across the lens.

6. **Prompts that fight each other.** The race start shares its key with
   Dismount, which holds the slot for the whole ride. The handcar is
   offered in the middle of the opening chase. The gallery is found only
   from two metres away and starts with a knife in hand.

   *Check:* ten mounted race starts, five by key and five by touch,
   without once getting off. Dismount shows only when standing still. No
   handcar offer or lesson during the chase. The gallery prompt shows
   from six metres and hands over the guns before the clock starts.

7. **Crowds past the rule (again).** Three to ten foes are roused at
   once, level 8 and 9 shooters join a level 4 fight, and the blade
   swings at men it cannot reach across a gap.

   *Check:* ten pulls, one of them a raid beside a camp. Never over five
   roused, never over two from wind-up to blow, nobody from a harder
   part of the country. The rest do something you can see: reload,
   change cover, drag a friend back. No sword prompt for a foe out of
   reach.

8. **People stand inside people (again).** After the ending the hero
   stands inside Sato, and in the roll call hands go through chests and
   hats. The rider page opens before the figure is there: an empty
   frame, only a hat, or a necktie in the air. Its item names wrap to
   three lines and its stats sit below the fold.

   *Check:* no bodies overlap in the first frame after any scene. All
   sixty answers are clean from the front. Ten openings of the rider
   page, cold and warm, never show a part of a figure. The stats show
   without a scroll and no name takes over two lines.

9. **A death sends you too far back.** Die in the Pump House or under Ma
   Hobb's wharf and you wake at the first station, a lift, a town and an
   ore cart from the fight. The Queen and Crowe already do it right.

   *Check:* die twice in each of the three dungeons and at each boss.
   From the death card to the fight takes under 30 seconds, with no lift
   or cart ridden again, and the same after a reload.

10. **Dead time on the line.** The last chapter starts with 88 seconds
    of dark tunnel, and missing the train means over a minute beside the
    track. Move the emptying of the two rear cars into the tunnel: lead
    the passengers forward, light the lamps, feel her pass under the
    wheels. Let the handcar catch the train.

    *Check:* no stretch over 20 seconds without something to do before
    the Queen shows. A retry skips what is done. From missing the train
    to boarding it, under 40 seconds.

11. **Levels come from the story, not from fighting.** The first hand-in
    pays 800 against 150 from fights, and a save with only the thirteen
    chapters is already at level 20, so side work pays in money alone.
    Move the bulk of it onto the fights the chapters already ask for.

    *Check:* by the end of the first hour over half the experience came
    from fights. The Mother Lode still leaves the player at 17, the
    story alone ends at 17 or 18, and hunts and side jobs carry the rest
    to 20. A grey "!" is seen turning yellow, and an elite three levels
    above his neighbours is marked as such at 30 metres.

12. **Happenings with no weight, at the wrong time.** Nobody speaks of a
    lost one. The raid sends level 10 men at a level 20 hero, one put
    its card in the middle of the fight with Lariat Lou, and Lou's own
    entrance plays just for crossing his land. Hotel guests sit through
    a shoot-out.

    *Check:* a lost raid leaves boarded windows and a headline until the
    next is won, and three townsfolk mention it. Raiders are within two
    levels of the hero. Nothing starts during a boss, a duel, a race or
    a talk. Lou comes only after a deliberate step. Guests take cover.

13. **The plain pieces.** Beside rich work they read as stand-ins: the
    chest (a flat orange box), the silver seam (a pile of boxes), the
    many-sided boulders and cave spikes, the pale slabs over the West
    Portal, the saw-tooth edge where its cracked floor meets the red
    ground, and the stiff orange bar that is Old Thunder's old rope.

    *Check:* each is remade and photographed at arm's length and at
    riding distance, beside a piece of Main Street; nobody can pick the
    odd one out. The rope sags and swings through a rear, a turn and a
    dive.

14. **The slow start.** On a slow line a new game takes 42 seconds. A
    version that takes 20 is nearly done and was left out over one long
    frame nobody could explain.

    *Check:* 20 seconds or less on the same slow line, and no frame over
    100 ms on a quick one.

15. **Small things.** One tap sells all pelts and hides. The journal
    never speaks of Fitch's guns before he lends them. The train cannot
    run the hero down in a talk. The missing browser icon is there. Two
    to confirm first, and to leave alone if they don't show:
    - After a real visit to Fitch, open the bag at 20, 100, 250 and 600
      ms. One reviewer once got a paused game and no bag.

    *Check:* one pass over the list.

16. **One whole run on one build.** From a new game to the credits, no
    chapter saves, no debug damage: first the bot, then a person who has
    not seen the game.

    *Check:* one log each, one build number, thirteen chapters.

17. **Two checks only a person can do.** Build nothing for these. Ask
    for them, and fix what they find.
    - **Listen** for ten minutes, sound on. Nobody has heard the voices
      or the music. Is speech clear over steam and gunfire, does the
      music change cleanly at a cut and after a death, do people sound
      like different people?
    - **Play on a real iPhone,** 20 minutes in portrait and 5 in
      landscape: frames a second on Main Street, in a raid and against
      the Queen, first cold and then hot; missed taps; whether each
      button sits under the thumb. The goal is a steady 60. A simulated
      phone gives about 32.

## Five borrows

Ranked: Polish and UI first, then the rows that hold back World and MMO.

### 1. One thing at a time on the glass

*Lifts:* U3 6 → 7, U5 7 → 8, M7 7 → 8 (with fix 7), with help for G6.

**Build.** In a hard fight the screen shouts: a red edge, "Get clear",
the boss's line, a boss bar and a foe bar all at once, over the ring you
should be reading. Let the ground and the bodies carry the danger, and
the glass say one thing.

- **One voice.** One line under the compass, and every message has a
  rank: a blow you must dodge, the rule of the fight, the boss talking,
  then all else. The highest shows; the rule comes back once the dodge
  is over. The rest wait, or go to the talk log. A raid that starts at a
  bad time waits in the journal.
- **One bar.** A boss bar replaces the foe bar.
- **The warning lives on the floor.** The words "Get clear" go. The ring
  brightens and fills until the blow lands, and is cut where a post
  stands. The red edge becomes a narrow strip on the side you were hit
  from, gone in under half a second.
- **The middle stays the game's.** Result cards, timers and event cards
  use the quest line's place. Rewards join into one line for two and a
  half seconds.
- **The minimap stays when a gun is drawn,** cut down to a brass ring
  with a tick for each foe, so you know who is behind you.
- **The desk uses its width:** a hot bar a third larger, up to three
  jobs under the map, and a small talk window that stays open.

*How to check:* record ten fights in portrait, ten in landscape and five
on a desk, all seven bosses and three camps among them, one with a raid
and a payout arriving together. In any frame: one line of words, one
bar, at most seven thumb buttons, and in the middle nothing but the
crosshair, hit numbers and a prompt. At rest, at most four buttons. Then
hide the words: a new player still gets out of eight rings in ten.

**Source.** Mossgate R3, the best HUD of any zone (U3 7): only the book,
tracker, minimap and thumbs at rest, health in combat only, and an event
"can take over the next-step slot". Its three stacked loot lines are the
limit to avoid. The desktop is Cratefall R3 (U5 8), with a chat window
and a tracker. Brasscap shares the lead on M7, so past 7 the bar is
outside: Genshin in landscape.

### 2. No plain piece, no bare side

*Lifts:* P3 6 → 7, P1 6 → 8 (with fix 13), P2 7 → 8 (with fixes 1, 4
and 8), G2 7 → 8.

**Build.** Main Street holds up in a full turn. Bring the country round
it to the same finish, along every road, trail, rail and tunnel a player
really uses, and stop there.

- **A rock family.** Eight boulders, four ledges and four cave spikes,
  all with the painted bands of the canyon walls, worn edges, and sand
  or scree gathered at the foot. Use them wherever the bare lumps stand
  now.
- **Ground that changes slowly.** Where two grounds meet, a ragged
  two-metre band of pebbles, ruts or dry grass. Break the repeating
  cracked floor with old wheel tracks and flood lines.
- **Backs and undersides that show who works there.** Test plates behind
  Fitch's, wash tubs and a line behind the hotel, a woodpile and a privy
  behind the saloon, patched braces and lamp hooks under the wharf,
  flood scars and roots on the slopes above the river.
- **Each camp its own trade.** The canyon floor camps share one
  palisade. Make one a horse-breaker's yard, one a tin smithy, one a
  wrecker's camp in a derailed car, one a still. You can tell which by
  its outline.
- **Tunnels with a past.** Every 40 metres of tunnel, and of the
  Hollow's bare walls, one thing worth a look: a shrine to a lost crew,
  chalk tallies, a crushed cart, ash under a vent. The small mine drift
  gets a colour and a lamp repair bench of its own.

*How to check:* pick sixteen spots off the main places: four on the rim,
four on the river floor, two behind the shops, four underground, the
West Portal and the road to Perdition. Take six pictures round the
compass at each, then pass under the wharf by water and through the
portal by train. None is more than a third one bare surface; none shows
a hard ground edge, an unfinished back or a floating support. Repeat at
phone detail. The phone's drawing limits are not raised.

**Source.** Driftwood R3 leads P1 (8) and P3 (7): "a full turn in Port
Barnacle has no bad side, and far regions entered cold were all
finished. Backs and undersides seen from the zipline and the water are
real." Signal Dunes R2 also holds P3 at 7, on six-way orbits with props
that read "from more than one side": that is the compass check.

### 3. The trail leads to the door

*Lifts:* W10 6 → 7, U9 7 → 8, M6 7 → 8 (with fixes 9 and 11), with help
for M3, U6 and W7.

**Build.** The mark is a straight line, so in town, inside the butte and
by the river it leads into a wall. Players took minutes to reach Ada and
longer to find Fitch, who was out on his porch. Make the way as sure as
a good trail.

- **The arrow follows the path you can walk,** and points at the next
  turn, not the end. Under it, a few words: "up the depot stairs",
  "round the back", "ladder under the wharf". Distance is by the path.
  The arrow and the dotted line on the map always agree.
- **It works indoors, underground and on water,** and names the level:
  "take the cage down". In first person a small arrow stays.
- **Find the person, not the shop.** Each shop has a board by its door:
  "Fitch is in", or "Fitch is on the porch". Ring the counter bell and
  the keeper is behind the counter in five seconds.
- **Signs of the country.** Each of the first legs has a mark of its own
  to follow: Ada's painted book sign, crossed barrels over Fitch's
  porch, bells up the butte, striped rails on the ladder out of the
  river, pairs of pump lamps down from the ore cart. At every fork a
  post with carved arms gives the place and how hard the country is, and
  the next landmark shows before the last is gone.
- **Races show the line,** not only the next gate: pennants and
  hoof-worn dust between gates, and no fights on the course while you
  run.
- **Nothing on the way grabs you.** Posts, the trough, ranch fences and
  the boxcar's side let you slide past. A lethal edge beside a path has
  a rail.

*How to check:* two people who have never played go from the lift to Ada
in under 60 seconds, and from Ada to Fitch in under 60. The bot walks
forty legs, ten of them indoors or underground, following only the
arrow: it arrives every time, no leg is over a third longer than the
shortest walk, and nothing holds it for over half a second. Miss a turn
on purpose: the new way shows within two seconds and does not flip back.
Walk the first five legs with the arrow hidden, by the signs alone.

**Source.** No zone does W10 well (best 6, and Brasscap is one of
those), so the bar is outside: Wind Waker's rule of a landmark always in
view, a rail on a lethal edge and no snag on a marked route. Two rooms
show parts of the shape: Signal Dunes R2 gives the goal by route ("318 m
by route", U7 8), and Sky Reach R2's tracker names each leg (U9 7). Sky
Reach's legs "flip quickly after a fall", which is the trap to avoid.

### 4. What they carried

*Lifts:* W8 6 → 8, with help for M1, M5 and W12.

**Build.** There are 56 finds and 31 chests, but nothing in the world
points at them, and a chest pays $13 to a hero with $5,900. The best
thing in this game is the sixty names, and it lives only in the main
story. Send it out into the country.

- **Nine belongings,** three on the rim, three in the canyon, three
  underground, each in a chest or find that is there already. A fiddle
  bow, a school bell, a surveyor's glass: things some of the sixty hid
  or dropped on the way to the mine. Six belong to the living, three to
  Sato's lost crew.
- **Somebody tells you.** Each starts as a thing overheard: a sister in
  the saloon, a drover at a fire, a line scratched in a barred wagon.
  The journal writes it down in the teller's own words. The three on the
  rim can be heard in the first hour, before anybody knows whose they
  are.
- **The country answers.** The map names the country and gives no pin.
  At the place there is a sign you can see from 60 metres: crows over
  one tree, a lamp where nobody lives, a scrap of blue cloth on a fence.
  The last steps ask for a little thought: a climb, a dig, a shadow to
  line up. A mark shows only in the last three metres.
- **It pays twice.** First on the spot: experience worth a side job, and
  something you will use or wear. Then again when you bring it home, as
  one of the board's three jobs of the day. Until the sixty are free,
  Ada keeps it on a shelf with a tag. After the homecoming its owner
  carries it on Main Street, and the bow is in the fiddler's hand. For
  the three who died, Sato sets it by a lantern.
- **Riders after the same thing.** Two of the named drifters follow a
  rumour of their own, from the telling to the find. One may be there
  first and leave a note.
- **Chests worth the walk.** Pay follows the hero's level: never less
  than the price of a good tonic, and one in four holds something with a
  name.

*How to check:* a person who hears one rumour finds that thing within
ten minutes, with no help; four of five people do. In a fresh hour of
play at least two rumours are heard without looking for them. All nine
count once, also when the chest was opened before the rumour was heard,
and survive a reload. After the ending all six living owners are seen
with their belongings. Follow both riders: each starts and finishes.

**Source.** Pine Hollow R2 is the best at this (W8 8): one person's
rumour names a real place, the journal records it, and the find "paid 40
silver, a recipe and a level, then counted for a daily contract at the
board, so it paid twice". Its own weakness is the lesson for the last
three metres: the minimap showed the stash at short range, "so the
written clue does less work". Riders with work of their own: its M1,
hunters who report sightings, mark leads and run in to help.

### 5. Weather that bites, and an evening after the end

*Lifts:* M11 6 → 7, with help for G3 and W4.

**Build.** One sunset stands still for twenty levels, and the only
weather is dust. Two parts; the first stands without the second.

*Weather that changes play, from the first hours on.* Both keep the low
gold sun, and neither starts in a staged scene, a boss or a duel.

- **A hard short rain** in the canyon, about four minutes, seen coming
  from the rim. The river lifts and closes the fords, dry falls run, wet
  fuses won't light, and fresh tracks show who went where.
- **Dry lightning** along the high rim. It strikes the tallest thing
  near you, with a second and a half of warning on the ground. Get off
  the horse, keep off the skyline, or stand so that it takes the outlaw
  in the hammered tin.
- **One happening belongs to each:** people and stock cut off at a
  flooded ford, and a rim fire that runs for the ranch.

*An evening that moves, once the story is done.* This half is the
owner's call: the still sunset stays if he prefers it. The sunset never
moves during the story. The depot clock stands stopped all through it;
at the fair it starts. From then on, about 24 minutes round: twelve of
the gold there is now, six of violet dusk with every lamp lit, four of
short starlit dark, two of low first gold. The sun never climbs, and
there is never a noon.

- *Dusk:* shops shut, the saloon fills, and a job for the night goes up
  on the board: relight three dark signals along the line.
- *Dark:* outlaws carry lanterns you can shoot out, the rare forms come
  out, and wyrms show as a glow under the ground.
- *First gold:* the train brings mail, and the morning paper prints
  whether the signals were lit.

*How to check:* in the first three hours a player meets each weather at
least once and can name one thing it stopped and one thing it allowed. A
chapter save shows the same gold light at any hour. After the credits,
one picture from each of six places in all four lights: twenty-four that
differ at a glance, the hero's face readable in each. In the dark a foe
is seen at 25 metres on a phone at half brightness. Take the night job
once and let it lapse once: two headlines, one payout. Reload in the
dark: the same dark. Main Street is no slower in any light than now.

**Source.** Cratefall R3 leads M11 (8, with Driftwood R3): night falls
about 11 minutes in with night-shift enemies, and storms carry a Storm
Hour event. Take its warnings too: its weather "mostly changes mood
rather than play", and by night enemies lose shape at about 15 m.
Driftwood R3's tide changes "what you see and can reach": that is the
shape of the flooded ford.

## Projected scores

If every check passes. Each row counts once, and a row moves only where
a fix or a borrow answers the fault the review names. All others hold.

| Row | Now | After | What moves it                               |
|-----|----:|------:|---------------------------------------------|
| G2  |   7 |     8 | Borrow 2, fix 13                            |
| G4  |   6 |     7 | Fixes 2 and 4                               |
| W5  |   8 |     9 | Fixes 3, 10 and 12, and a person wins each  |
| W8  |   6 |     8 | Borrow 4                                    |
| W10 |   6 |     7 | Borrow 3, fixes 9 and 10                    |
| M2  |   7 |     8 | Fix 11                                      |
| M6  |   7 |     8 | Borrow 3, fixes 9 and 11                    |
| M7  |   7 |     8 | Borrow 1, fixes 2 and 7                     |
| M8  |   7 |     8 | Fixes 5 and 6                               |
| M11 |   6 |     7 | Borrow 5, by the weather alone              |
| U3  |   6 |     7 | Borrow 1, fixes 1 and 4                     |
| U5  |   7 |     8 | Borrow 1's desk part                        |
| U8  |   7 |     8 | Fix 8                                       |
| U9  |   7 |     8 | Borrow 3, fix 15                            |
| U11 |   4 |     7 | Fixes 1 and 6                               |
| P1  |   6 |     8 | Fix 13, borrow 2                            |
| P2  |   7 |     8 | Fixes 1, 4 and 8                            |
| P3  |   6 |     7 | Borrow 2                                    |
| P4  |   6 |     7 | Fixes 2, 5 and 8                            |
| P7  |   7 |     8 | Fix 16                                      |

| Category    |  Now | After |
|-------------|-----:|------:|
| Graphics    | 7.33 |  7.67 |
| World       | 7.83 |  8.17 |
| MMO         | 7.42 |  7.83 |
| Animation   | 7.38 |  7.38 |
| UI          | 6.80 |  7.50 |
| Polish      | 6.50 |  7.50 |
| **Overall** | 7.21 |  7.67 |

Held on purpose:

- **M1:** still no other players, and two riders are a start.
- **G5:** four camps change; one rock and one sky stay.
- **A7:** the hands are fixed, the listeners' one pose is not.
- **U10:** selling is quicker, talk is as thin as before.
- **P5:** the unseen bag is not settled.
- **U3** gets one point, not two: a quiet screen was asked for last
  round and it is still 6.
- **M11** counts the weather only, so the owner's pick on the evening
  does not change the total.
- **U4 and P6** are left out. At about 32 frames a second P6 would pull
  Polish down once it is scored.

### What would take it past 8

This lands at 7.67, with World past 8 by itself. The rest is one more
round, and mostly not new content. Eighteen more points on named rows
give 8.03 overall (8.00 in five categories, World at 8.17):

- **Animation, five points,** the largest step: the hero's starts, stops
  and stairs (A2); the Queen coiling, not sliding, and men who move
  between shots (A5); more bodies and softer faces among the sixty (A6);
  listeners with poses of their own (A7); the mare's gallop, and a rider
  who leans (A8).
- **UI, five:** a loading picture of where you are going, with a tip
  (U2); one more point each on U3 and U11; a minimap that reads on a
  bright wall (U6); a talk that answers back (U10).
- **Polish, three:** P3, P4 and P5 each to 8.
- **Graphics, three:** G4 to 8, and rim roads and river floor each with
  a rock and a light of their own (G5).
- **MMO, two:** drifters with a whole working day (M1), and M11 to 8.
- **A steady 60 on a real iPhone,** or the two unscored rows undo it.

## Not this round

- The motion of the hero, the townsfolk, the mare and the Queen as a
  whole: next round's main job.
- The phone at 60 frames a second: already first on the room's own list,
  and fix 17 should say how far off it is.
- A loading screen with a tip and a picture of the place: fix 14 only
  shortens the wait.
- Losses that leave a mark for all eight happenings; this round only the
  raid.
- New silhouettes and light for each rim road.
- More kinds of foe by the river, and vultures that swoop into reach.
- A bigger purse in the first hour, and late money outrunning the shops.
- The title as a moving picture; branching side jobs; the three-minute
  last scene; a slower opening cut.
- Other real players.

## Where the drafts differed

The two drafts chose the same five subjects, on their own: the heavy
fight's screen, the bare sides, the way to the door, exploring, and the
still sunset. They differed in shape and size.

**Borrows**

- **Screen.** Opus's text, with Codex's order of messages, the rule that
  comes back after a dodge, and the joined reward line. Codex left the
  desk for later; kept, because UI is one of the two weak categories.
  Codex's U3 of 8 was cut to 7.
- **Bare sides.** Opus's rock family, soft ground and camps by trade,
  with Codex's backs that show who works there, and its passes by water
  and by train. Opus's G5 point was dropped.
- **The way.** Opus's walkable arrow and shop boards, with Codex's five
  marked first legs and missed-turn test. Codex's W10 of 8 was cut to 7:
  no zone has reached 7 yet. Codex also listed the wrong bearings as a
  fix; joined here so that they count once.
- **Exploring.** Opus's belongings of the sixty, cut from twelve to nine
  and set in chests that exist, with Codex's three per layer,
  three-metre mark, board credit and retired leads. Opus had owners
  carrying them from the day of the find; the living are still held
  below until the end, so Ada keeps them until then. Opus's five working
  riders became two.
- **The still sunset.** Opus started its clock when the train becomes
  the player's; Codex only after the fair. Codex's start was kept,
  because the zone is built on one long sunset. Codex's three minutes of
  clear daylight were dropped, since the sun must stay low. Opus's
  lights that change play and its two weathers were kept, and the
  weather was cut loose from the clock so that it stands alone. M11 is
  7, not Opus's 8.

**Fixes only one draft had**

- **Happenings with weight** (mostly Opus): kept. The review names the
  silence after a loss, the low raid and the card in Lou's fight.
- **Fair crowds** (Codex as a fix, Opus inside a borrow): kept as a fix;
  the room has the rule and strains it.
- **The slow start** (Opus): kept; the review gives the 42 seconds, and
  the room calls its work nearly done.
- **The bag after Fitch** (Codex): cut to a line in "Small things". The
  review could not repeat it in eight tries.
- **The hot bar** (Opus): dropped by the coordinator. The overlap is the
  picture tool's: it switches the HUD to desktop after the game has laid
  the bar out for touch. The stills are being shot again.
- **The first hunt needs living targets** (Codex): dropped. The run with
  no coyote had spent its time looking for Fitch.
- **The whole-run and human checks:** both drafts; joined.

**Checks settled between them.** Back at the fight after a death: 30
seconds (Opus 60, Codex 20). Boarding a missed train: 40 (Opus 40, Codex
an intercept in 30). Ada to Fitch: 60 (Opus 45, Codex 60).

```json
{"room": "Brasscap Mesa", "slug": "brasscap", "author": "merged",
 "review_sha": "5244717b24a7ae473d43e263707be811fadf1738",
 "fix_first": [
  "Frame counter off by default, and a clean start",
  "Lens out of beasts, posts and the hero's hat",
  "Finish the three boss moments and turn them on",
  "Boss titles whole and faces in frame",
  "The mare balks at cliffs and never stands in rock",
  "Prompts that fight: race start, handcar, gallery",
  "Fair crowds: five roused, two attacking",
  "Nobody stands inside anybody; the rider page waits",
  "Wake near the fight after a death",
  "Dead time on the line",
  "Levels from fighting; the story ends at 17 or 18",
  "Happenings with weight, never over a boss",
  "Remake the plain pieces",
  "Slow start from 42 s to 20 s",
  "Small things: sell all, journal, safe talks, bag",
  "One whole run on one build",
  "A person listens, and plays on a real iPhone"],
 "borrows": [
  {"title": "One thing at a time on the glass",
   "criteria": ["U3", "U5", "M7"],
   "source": "Mossgate R3, Cratefall R3, outside"},
  {"title": "No plain piece, no bare side",
   "criteria": ["P3", "P1", "P2", "G2"],
   "source": "Driftwood R3, Signal Dunes R2"},
  {"title": "The trail leads to the door",
   "criteria": ["W10", "U9", "M6"],
   "source": "outside, Signal Dunes R2, Sky Reach R2"},
  {"title": "What they carried",
   "criteria": ["W8"],
   "source": "Pine Hollow R2"},
  {"title": "Weather that bites, and an evening after the end",
   "criteria": ["M11"],
   "source": "Cratefall R3, Driftwood R3"}],
 "projected": {"G": 7.67, "W": 8.17, "M": 7.83, "A": 7.38, "U": 7.50,
               "P": 7.50}}
```
