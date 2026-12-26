# Round-2 brief: Signal Dunes

> Written by: Claude (Opus 5.6), author tag `opus`, 2026-12-26

| Field       | Value                                                  |
|-------------|--------------------------------------------------------|
| Room        | Signal Dunes (`signal-dunes`)                          |
| Reviewed at | `2cbb10ae537464a17e0d3399ecfb03529de80792`             |
| Overall     | 7.10 (third of the eight rooms with a current review)  |
| Categories  | P 6.50, M 7.00, U 7.20, A 7.25, G 7.33, W 7.33         |
| Weakest     | P (P4 5, P7 6), then M (M2, M7, M8 at 6)               |
| Also low    | W10 5; G4, A2, U3, U6 at 6                             |
| Unscored    | U4 and P6, until Jake plays it on a phone              |

**Since the review:** 13 commits, all trailer, media tools or documents.
None touches the game, so every gap below is still open and nothing has
been taken off the list.

**The aim.** Only polish is under 7. The room's big moments are already
at 8; what holds it back is the ground between them. So this round is
about one clean, unaided road from the first step to the credits, a lens
that stays out of the rock, sand that carries you, fair fights and a
quieter screen. No new chapters, bosses or places.

## Fix first

Nothing scored 0–2. These are broken mechanics, in order. Do them all
before the borrows.

1. **The camel sticks in Lastwater.** It catches on the east wall and on
   pots by the road, long enough to lose the caravan rescue.
   *Check:* ride from the pen to the rescue by each town gate, five
   times each, walking and galloping. No stop over one second, and every
   ride arrives with time on the clock.
2. **The route mark loops in the erg.** It flips between "windward
   shoulder", "low sand" and "dune's nose" while the distance climbs
   from 87 to 152 m, and the mark in the world disagrees with the
   distance on the quest chip.
   *Check:* follow the mark alone from ten scattered points in the erg.
   A turn, once passed, never comes back, the distance left never grows
   by more than 10 m, and both readings agree to within 5 m.
3. **The foot route to Old Clatter is a trap.** It crosses a loose bank
   that slides the courier back to the same shelf while Finbacks attack.
   *Check:* ten walks along the drawn route arrive without one slide
   back. No drawn foot route crosses sand too steep to climb.
4. **The crown prompt hides.** After the last lash landing on Uzur-Tor
   the prompt shows only when the courier faces it exactly, and the
   climber was thrown off four times in three minutes.
   *Check:* the prompt shows within half a second of landing, whichever
   way the courier faces, in 20 landings out of 20. The mountain gives a
   visible warning at least 1.5 seconds before every shrug, and holding
   on beats it.
5. **The first road kills new players.** At minute 3 a level 8 Horned
   Strider joins two level 3 jackals on a level 1–2 hero; then the
   respawn is a 200 m empty walk. Dune rays at level 3 are deadly and
   hard to hit.
   *Check:* nothing more than two levels above the hero notices them on
   the road to Lastwater. Ten new games reach the town gate with no
   death to a group of three. A death on that road costs under 60 m of
   walking. A level 3 hero with the starting bow brings down one dune
   ray without dying in eight tries out of ten.
6. **A lost caravan just vanishes.** The line leaves the tracker and
   nothing says what happened.
   *Check:* a loss shows one line with what was lost, the wreck stays on
   the road for that day, and someone in Lastwater mentions it.
7. **The lash lesson catches the wrong thing.** "Catch the loop" can
   grab a cliff ledge 26 m up instead of the load.
   *Check:* during that step only the load's loop can be caught, from
   every side of the yard.
8. **Talking is fussy.** The talk prompt stays invisible within 2 m
   until the hero faces the person exactly, and the same key once opened
   Hask's shop instead of his quest. Some givers, Nettle among them, are
   marked through a wall.
   *Check:* the prompt appears for the nearest person inside 2.5 m at
   any facing. A waiting quest comes before a shop. The mark for each
   giver stands on the side you can reach.
9. **The gap in the south wall lies.** The first cue points beside a
   decorative gap that isn't an entrance.
   *Check:* the gap is either a real way in or plainly shut, and the
   mark leads to a gate from any approach.
10. **Desktop words on a phone.** Touch players were told to press LMB
    and RMB.
    *Check:* each hint names the control last used, and a touch start
    never shows a mouse or keyboard word.

## Five borrows

### 1. One unaided road, from the wreck to the credits

*Lifts:* P7 6 → 8 (and backs W5 and M12, already at 8 and 7).

**Build.** Nobody has yet been seen to go from New Game to the ending
without help. Make that the thing this round proves.

- **A courier who walks it all.** A test player starts at New Game and
  uses only the controls a person has. It has no edited save, no jump
  across the map, no given level or gear, no healing from outside and no
  turning of the courier. It plays all ten chapters, Dead Air to The
  Long Signal, then the Heart, the three talks, the ledger and the
  credits, and carries on into free roam.
- **Two whole runs on the same build,** one in portrait and one in
  landscape, each in a single save. At most three deaths a run. It
  should reach each chapter inside that chapter's level band from the
  story and the fights on the way, with no grinding.
- **A log a person can read:** per chapter, the time taken, the level on
  arrival, deaths and their cause, and the longest spell with no
  progress. Any spell over 60 seconds is treated as a fault in the game
  first and in the test player second.
- **A finale that keeps what you earned.** Three points to come back to:
  the legs, the chest and the foot of the crown. Dying costs the walk
  back, 30 seconds at most, and every core already broken stays broken.
  A fall during the crown climb drops you to the last ledge you stood
  on, not to the sand.
- **Continue works anywhere.** Quit and reload once in every chapter,
  including with a finished job not yet handed in; it is still there.
- **An ending that hands the desert back.** The journey record gains
  what is still out there: named hunts still walking, finds left of the
  72, contracts open. One button, "Back to the sand".

*Check:* both logs end on the record, with no outside help listed. Then
play the finale from the earned Chapter 9 save with real inputs, dying
once on purpose at each of the three points; each comes back as above.

**Source.** Pine Hollow R3, P7 at 8, the catalogue's best: a fresh
walker went from level 1 to the last boss at 15 and the ending "with no
forged save, no skips and no teleports, with one death on the way".
Death costs only the walk, Continue restores a pending hand-in, and its
ending card names the legends still roaming
(`pine-hollow-clean-room/docs/media/features/the-ending-p.jpg`).

### 2. A lens that never goes inside the rock

*Lifts:* P4 5 → 6, G4 6 → 7 (and helps M7).

**Build.** The camera buries the best fights: a golem's crystal slab, a
Wormgrave rib, a pole and feather, bare rock on the crown. Imra is
hidden behind a tent frame in her first talk.

- **The lens pulls in, never through.** When something comes between it
  and the courier it slides in or steps to the clearer side, then eases
  back out when the way is open. Thin things (poles, feathers, ropes,
  awnings) fade while they are in the way. It never sits inside a body,
  a rib or a wall, even for one frame.
- **Big foes get room.** Against golems, Mother Carrion, Rusk, the
  Cantor and the mountain's legs the lens stands further back and
  higher, so the courier's whole body and the foe's striking limb are
  both in view.
- **The crown climb faces out.** The lens swings off the rock to show
  the courier, the next hold and the desert far below. It is the best
  view in the game and nobody has seen it.
- **The camel is seen from behind and to the side,** far enough back
  that its legs show, not its rump.
- **Talks show faces.** Every named person's first talk has a clear line
  to both faces.
- **The road leads the eye.** From each of the four road entrances and
  the doors of the four main sites, one landmark (the mountain, the
  palms, the arch, the ribs) stands clear in the frame within five
  seconds of walking.
- **Things give way.** Pots, crates, baskets and stools topple or slide
  when the courier or the camel hits them. Foes stop a body's width
  short, so a warden no longer stands inside the hero.

*Check:* fight locked on in six tight places (two among the ribs, two
with golems, the Red Gate slot, the Hall of Wardens), turning the lens
all the way round in each. Courier and target are both visible in 95 of
100 frames, which is not the same as centred, and the lens is inside
something in none. Then repeat it on the crown climb and in twenty first
talks. Gallop through the market: at least ten props move and the camel
never stops dead.

**Source.** The outside bar for P4, where no zone passes 6: a spring arm
that "never ends up inside rock, then props and bodies that react",
after Breath of the Wild (the catalogue, P4). For the framed road,
Driftwood R3, G4 at 7 and the only zone there: its landmarks "anchor
almost every horizon", and its cutscenes frame faces well
(`cleanroom-driftwood-r3/REVIEW.md`, G4).

### 3. Sand that carries you

*Lifts:* M8 6 → 7, A2 6 → 7, W10 5 → 6 (with the route fixes above).

**Build.** The run, surf, lash and saddle are all good alone. Join them
up, so a player crosses the zone without stopping.

- **The slide lasts as long as the slope.** One press holds until the
  sand flattens, a jump or a second press. It is faster the steeper it
  gets, about 15 m/s down the Razor, and it steers. Leaving a crest at
  speed throws the courier at least 20 m, and landing on a down slope
  goes straight back into the slide.
- **A lash catch in mid-fall.** Drop past a rock lip within reach of the
  whip and the lash button lights up as "Catch" for about half a second.
  Take it and the courier swings in unhurt; miss it and the fall counts.
  Put a lip, a slide face or a soft drift under every vista that invites
  a jump, the watch-post's 26 m drop first.
- **A camel worth calling.** It comes to the whistle in about four
  seconds. Its easy pace on a road is about 9 m/s (it walks at 3.3 now,
  slower than the courier runs) and its gallop about 14. It turns
  through the pen gate first time and picks its own footing round posts
  and pots.
- **Loose banks tell the truth.** Sand too steep to climb looks
  different: it streams, and it's paler. Pushing up it slows you, then
  turns into a slide you can steer, never a snap downhill.
- **A body that knows the slope.** Uphill, a short stride and a forward
  lean; downhill, braced and leaning back; across, the lower leg long.
  Feet stay on the sand and don't skate. Letting go of a ledge, a long
  cast and three sizes of landing each have their own clean pose.
- **One line that shows it off.** From the watch-post to Threadneedle
  Arch: run, surf, launch, lash, land, whistle, ride. Mark it with
  pennants and keep a best time.

*Check:* the marked line can be done in under a minute with no stop over
one second. The five highest vistas each have a way down costing no more
than a tenth of health. Stepped frames on gentle, middling and steep
sand show both feet within a hand's width of the ground. Three laps of
the Dry Run finish with no stall against a bank.

**Source.** Driftwood R3, M8 at 8, the newest of the two best: run,
sprint, jump, glide, climb, swim, grapple and zipline "all chain", and
its boat comes to a whistle
(`driftwood-clean-room/docs/media/clips/zipline.mp4`). The speed and the
"Catch" prompt after a drop are Sky Reach R2's, also 8
(`sky-reach-clean-room/docs/media/clips/dive-and-catch.mp4`). The run
that changes with the slope is Brasscap R3's A2, 7.

### 4. Two blades at a time, and marks that tell you who's ready

*Lifts:* M7 6 → 7, M2 6 → 7 (and steadies W1).

**Build.** The tells are first class. Make the number of them fair, make
reading them pay, and let the levels speak.

- **Two attackers, always.** At most one creature strikes at a time
  until level 3, and at most two after that. Everything counts: wild
  animals, raiders, storm-born rares and a caravan's attackers together.
  The rest circle, threaten and wait. Bosses keep their own rules.
- **Timing beats mashing.** A dodge in the last moment opens the foe for
  about two seconds. A player who reads the tells should do about twice
  the damage of one who only presses strike.
- **Elites that last.** At level, Rusk, the Cantor and the nine named
  hunts take between one and three minutes. Pressing strike and nothing
  else loses to each of them.
- **The strong stand at gates.** The level 8 strider becomes a named old
  beast, posted beside a side road with its level showing from 40 m. You
  choose that fight; it never comes to the main road.
- **Marks over every giver.** A gold "!" means there is work for you
  now. A grey "!" means not yet, and walking up says "Come back at level
  6". A "?" means come and be paid. Use the same marks on the Chart, the
  minimap and the bounty board. Explain them once, at Imra.
- **Fighting levels you.** From level 1 to 5, at least half of all
  experience comes from kills and hunts. Retune the early story rewards
  to suit, so the end of Chapter 2 still finds the player at level 4.

*Check:* record every strike in 30 mixed fights, five of them during a
happening. No moment has more than two attackers, or more than one below
level 3. Fight each elite twice at level, once reading and once mashing,
and note time, damage and result. Walk Lastwater at level 1, 5 and 10:
the marks change to match.

**Source.** Driftwood R3, M7 at 7, level with the catalogue's best:
timed play "did twice the damage of mashing" and "at most two foes
attack at once" (`cleanroom-driftwood-r3/REVIEW.md`, M7). The softer cap
at level 1 is Cratefall R3's, measured in its merge. For the marks, Sky
Reach R2, M2 at 7, is clearly better than the newer zones: its "!"
givers were seen in gold and grey, where the Pine Hollow R3 and
Brasscap R3 reviews couldn't confirm a grey one.

### 5. A quiet screen with a small round map

*Lifts:* U3 6 → 7, U6 6 → 7 (and helps W10 and U9).

**Build.** At rest the phone screen is good. In a fight captions,
tracker, event card, boss bar, warning and toast all speak at once, and
a phone player has no minimap at all.

- **A brass sand-glass of a minimap on the phone.** Round, top right, in
  portrait and landscape, about a quarter of the portrait width and no
  more. It shows roads, walls and the gaps in them, water, buildings,
  people, foes, the giver marks, the route line and a wedge for where
  you face. The compass moves into its rim. In the Undercroft it becomes
  the room plan. A tap opens the Chart.
- **Crowds stay legible.** Where more than four dots would overlap, show
  one with a number. The followed person or place is always drawn on
  top, and a target above or below you wears a small up or down tick.
- **One line of purpose.** A single slot holds the quest. A happening or
  a race takes that slot over with its clock and its bearing, then gives
  it back. Never both.
- **Warnings go to the edge.** "A jackal gathers to leap · left" becomes
  a mark on the left edge with the creature's sign, brighter as the
  strike nears. Words stay as an option for players who want captions.
- **The middle belongs to the desert.** Between 30 and 70 % of the width
  and 22 and 75 % of the height, only prompts, damage numbers, the
  reticle and the waypoint are drawn.
- **Health comes and goes.** It appears with the first threat and fades
  five seconds after the last, unless you are hurt.
- **One toast at a time,** 2.5 seconds each. Loot joins into one line.
  In a fight everything but danger waits until it's over.

*Check:* capture every second of a rare fight in a sandstorm, a caravan
rescue, the Cantor and the leg fight, in portrait and in landscape. No
frame has more than the one slot, one target bar and one toast, and none
has a caption in the middle. Health is absent from ten safe scenes out
of ten. Starting outside the south wall, a player finds a real gate from
the minimap alone.

**Source.** Mossgate R3, U3 at 7 and the only zone there: at rest just
the menu, tracker, minimap and thumbs, health only in combat, and "an
event can take over the next-step slot"
(`mossgate-clean-room/docs/media/hud/exploring-p.jpg`, `fight-p.jpg`).
The map is Pine Hollow R3's, U6 at 7: roads, water, buildings, people,
enemies, a facing wedge and the guide line, and a side view inside. Its
review found it too wide in portrait, at two fifths, and a knot of dots
in town, so the size and the crowd rule here are set against that.

## Projected scores

| Category | Now  | After | What changes                             |
|----------|-----:|------:|------------------------------------------|
| P        | 6.50 |  7.00 | P4 5 → 6, P7 6 → 8                       |
| M        | 7.00 |  7.25 | M2 6 → 7, M7 6 → 7, M8 6 → 7             |
| U        | 7.20 |  7.40 | U3 6 → 7, U6 6 → 7                       |
| A        | 7.25 |  7.38 | A2 6 → 7                                 |
| G        | 7.33 |  7.50 | G4 6 → 7                                 |
| W        | 7.33 |  7.42 | W10 5 → 6                                |
| Overall  | 7.10 |  7.32 |                                          |

Polish reaches 7.00 with nothing to spare. It needs both the lens and
the unaided run: if either lands one point short, it stays at 6.83. P4
is held at 6 because no zone has passed that yet, and W10 likewise. U4
and P6 stay out of the sums until Jake plays on a phone.

## Not this round

- The open erg between sites is thin, and the Undercroft walls, glass
  trees and road gates are plainer than the rest (G2, P2, P3).
- Jackals and striders are simpler than the other creatures, and
  townsfolk share one body (A4, A6).
- Caches aren't hinted: one of two players found none in 15 minutes
  (W8, already 7).
- Every blade has the same dagger icon in the Pack, and the comparison
  falls below the fold in portrait (U8, already 7).
- Chapter 2 crosses the same town several times (W3, already 8).
- No long sink for marks was seen, and the economy check is open (M5).
- No trace of other players: ghosts, notes or shared times (M1).
- The large first download and its cost on a phone (P6) need a device.
- The orange wedge and red ground shapes for danger are crude (G6).

```json
{"room": "Signal Dunes", "slug": "signal-dunes", "author": "opus",
 "review_sha": "2cbb10ae537464a17e0d3399ecfb03529de80792",
 "fix_first": ["Camel sticks in Lastwater",
               "Route mark loops in the erg",
               "Foot route to Old Clatter is a trap",
               "Crown prompt hides and the climb throws you",
               "First road kills new players",
               "Lost caravan vanishes with no outcome",
               "Lash lesson catches the wrong ledge",
               "Talk prompt needs exact facing",
               "South wall gap misleads",
               "Desktop words in touch hints"],
 "borrows": [
  {"title": "One unaided road, from the wreck to the credits",
   "criteria": ["P7"], "source": "Pine Hollow R3"},
  {"title": "A lens that never goes inside the rock",
   "criteria": ["P4", "G4"], "source": "outside, Driftwood R3"},
  {"title": "Sand that carries you",
   "criteria": ["M8", "A2", "W10"],
   "source": "Driftwood R3, Sky Reach R2, Brasscap R3"},
  {"title": "Two blades at a time, and marks that tell you who's ready",
   "criteria": ["M7", "M2"],
   "source": "Driftwood R3, Sky Reach R2, Cratefall R3"},
  {"title": "A quiet screen with a small round map",
   "criteria": ["U3", "U6"], "source": "Mossgate R3, Pine Hollow R3"}],
 "projected": {"G": 7.5, "W": 7.42, "M": 7.25, "A": 7.38, "U": 7.4,
               "P": 7.0}}
```
