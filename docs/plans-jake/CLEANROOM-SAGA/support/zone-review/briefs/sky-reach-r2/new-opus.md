# Round-2 brief: Sky Reach

> Written by: Claude (opus writer), blind to the other draft.

## Header

| Field       | Value                                              |
|-------------|----------------------------------------------------|
| Room        | Sky Reach (clean room)                             |
| Review SHA  | `e932bcdd7b436c6e29734798d21321c2eae600ac`         |
| Overall     | 6.82                                               |
| Scores      | P 6.00, M 6.75, A 6.88, U 6.90, G 7.17, W 7.25     |
| Under 7     | P, M, A, U (weakest first)                         |
| Author, day | opus, 2026-12-26                                   |

**Since the review.** The eleven commits on main after that SHA are
trailer, media tooling and documents. None touches the game, so no gap
below is already fixed.

**Aim.** Every category at 7 or more. Polish is furthest away and needs
six points across its six scored rows, so the first borrow and most of
the fix-first list go there.

**What to keep.** Flying, Kitewick as the town that flies, the painted
gold-and-plum look and the ending are the zone's best. Nothing here
should slow the board, move the sun or add a second style.

## Fix first

Do these before any borrow. No polish row scored 0 to 2; these are the
broken mechanics and the gaps that stop a player.

1. **The board wedges under the Orchard bridge.** Riding low under the
   bridge, near (-155, 235, 13), held a rider still for 30 seconds with
   the camera half inside the deck and half the screen black.
   *Check:* ride at the underside from eight directions at cruise and
   at boost, at 30 and 60 updates a second. The rider is moving again
   within 2 seconds every time and the screen is never black.
2. **The ledge under Kitewick has no way back.** A player who lands on
   it can only jump off. Give it a visible way up, such as a net, a
   ladder or a lifting gust.
   *Check:* from any standing spot on the ledge, on foot and without
   the board, a player reaches the street in under 45 seconds.
3. **The camera goes inside things.** It ends up in cliffs, tents, the
   market underside, the bridge and Oda, and first person sits inside
   Harrow at close range. Pull it in smoothly, keep it out of solid
   rock and bodies, and step first person back or drop to third person
   when a big foe is on top of you.
   *Check:* a route through Westgate, the Orchard, under Kitewick, the
   Rootvault and all three Harrow acts, sampled ten times a second. No
   sample has the camera inside solid geometry or a body, and nothing
   but the hero covers more than 40% of the frame for over half a
   second.
4. **The first sliver hunt stalls.** After chapter one the step names
   several sources and marks none; one player was still at 0 of 5 at
   15:00. Mark the nearest source, put the first sliver on the natural
   way in to Goatfell, and move the herds apart so a shove from one
   does not land you in the next.
   *Check:* from accepting the step, a new player holds the first
   sliver within 90 seconds and all five within 6 minutes. A fight with
   one herd wakes no other.
5. **Harrow cannot be finished unaided.** With 8,712 health the fight
   felt spongy, and neither reviewer broke Zephra's circling collars
   without aim help. Slow the live collar's drift while a bolt is being
   pumped, widen the thumb's aim help on that one target, and tune the
   pool so a well-used opening takes a visible bite.
   *Check:* at level 12 with quest gear only, a hand on touch controls
   wins in 4 to 6 minutes. Each collar breaks within three exposures,
   and one full punish takes at least 5% of the bar.
6. **The first arrival at Kitewick.** The board overshoots the town,
   and from below the stair's entrance cannot be read. Brake the rider
   gently into a marked landing the first time, and dress the foot of
   the stair with a lit arch and pennants.
   *Check:* five first arrivals out of five stop on the landing, and
   the stair foot is found within 20 seconds of landing low.
7. **The ending card vanishes.** "Keep exploring" holds the focus, so a
   jump press closes "The winds return" as it appears.
   *Check:* mashing jump, attack and dodge for the first 3 seconds
   leaves the card up. It closes only on a deliberate press after that,
   and the journal can show it again.
8. **Oda's lesson at the wrong times.** Her field-signs talk is a wall
   of lines before first flight, and in the finale it is the default
   choice and loops.
   *Check:* no more than two short lines stand between taking the kite
   and having control. In the finale the first choice moves the story
   on, and the lesson is offered last.
9. **First person after Continue has no hands or crossbow.**
   *Check:* save with the crossbow drawn and with it holstered; after
   Continue, drawing shows hands, weapon and pump dial in both cases.
10. **The Reach calls list is empty, and empties on restart.**
    *Check:* by 5 minutes of a new game it holds at least three calls.
    After a reload the same calls are there, and one can be answered.
11. **A broken dialogue line:** "Choose Take the line at the Kite Run
    pennant". *Check:* read every line of every talk once; none shows
    button wording inside a sentence.
12. **Saves across a full quit, and one unbroken run.** An older
    checkpoint has sometimes come back after quitting the browser.
    *Check:* quit fully and reopen right after a new objective, in the
    middle of a chapter and at the earned ending; five times out of
    five, quest, level, marks and gear match. Then record one run from
    level 1 to the ending card on one build, with no edited save, no
    teleport and no boosted damage, that includes a death, a full quit
    and a Continue.

## Five borrows

### 1. Every ledge finished, and every fall a way home

**Lifts:** P3 5 → 7, P4 5 → 6, P2 6 → 7, P5 6 → 7, G4 6 → 7,
W10 5 → 6.

**Build.** In a zone about falling, players see the undersides as often
as the streets. Make the low side of the Reach a real place, looked
after by the people who hang the nets and lamps, and make it always
lead back up.

- **A finish pass on twelve named low or back spots:** the ledge under
  Kitewick, under both Orchard bridges, the low return cliff, the stair
  foot, the outer Rootvault wall and its shaft, Fisher's Cove seen from
  below, the rock below Goatfell, the Belfry's back, Mossback's flank,
  the Gale Heights drop and the Crown's underside. Each gets a broken
  silhouette (roots, ribs, hanging rock), one worked thing someone put
  there (a net, a mooring, a lamp, a drying line) and rock whose bands
  and scale do not repeat across the view.
- **Mend what breaks the style on the main line too:** the flat-card
  blossom, the hexagon flower clumps, and the dotted see-through effect
  on things in front of the hero. Fade those as one soft shape, or move
  the camera.
- **Edges that hold on foot.** Wherever a marked path runs within 2 m
  of a deadly drop, give it a rail, kerb, rope or planting that stops a
  walk or a slide. It does not stop a jump, a board launch or a
  knock-off: falling stays the zone's danger, but by choice or by
  force, never by a stray step. Leave clear gaps at launch points,
  dressed with two pennants so they read as doors.
- **A way home from every landing.** Each place a falling player can
  stand has a lifting gust, net hoist, ladder or board launch in view,
  with the same small cyan streamer on all of them. Low geometry never
  holds the board: it slides the rider out along the surface.
- **Things you hit move.** Lanterns, pennants, crates, baskets and
  apples near paths swing, tip or roll when walked into, fanned or
  ridden past, and settle without jitter.

*Check:* a full turn in six directions at each of the twelve spots, at
eye height and with the camera low, shows no bare band of rock wider
than a third of the frame, no card-flat plant within 5 m and no hole in
the world. Walk every marked route while holding the stick 20 degrees
toward the drop: no falls. Drop a player at 60 random points under the
islands: every one that lands is back on a marked route within 60
seconds, and none is stuck for over 5 seconds.

**Source.** The outside bar for W10 and P4, where no zone passes 6: a
railed or blocked lethal edge beside every path, no snag on a marked
route, and Breath of the Wild's rule that what you hit moves and the
camera pulls in. The finish standard is Driftwood R3's P3 (7): "A full
turn in Port Barnacle has no bad side ... Backs and undersides seen
from the zipline and the water are real"
(`ZR/cleanroom-driftwood-r3/REVIEW.md`). The way home follows Brasscap
R3's W10 (6, joint best): "a missed jump on the train is put right".

### 2. Blows that land

**Lifts:** M7 6 → 7, A3 6 → 7, A5 6 → 7.

**Build.** The fan, the glaive and the crossbow should feel like wind
with a body behind it. Today no pause on contact could be seen, bloom
hides the hero, big foes barely react and deaths are quick fades.

- **One timing plan per weapon.** The fan is quick, with contact about
  a sixth of a second into the swing; the glaive is slow, with a clear
  gather, a long arc and a planted finish; the bolt recoils through the
  shoulder and the pump is worked by hand. Follow-through lasts longer
  than the wind-up.
- **A pause you can see.** The world holds for about 0.06 seconds on a
  light hit, 0.1 on a heavy or full-pump hit and 0.15 on a kill or a
  counter, with a small camera kick along the blow. Swap the
  full-screen bloom for a paper-cut flash at the contact point and a
  torn ribbon of wind in the swing's direction, no wider than the foe.
- **Bodies answer.** Every ordinary foe has a light flinch, a heavy
  stagger that turns with the side it was hit from, and two endings
  chosen by the blow: knocked off an edge with a tumble you can watch,
  or down on the ground for at least 1.2 seconds before it goes on the
  wind. Raiders lose hold of their kites, rams roll, sentinels come
  apart in blocks. Elites and Harrow do not flinch at light hits, but
  every third heavy hit or any counter visibly moves them.
- **Timing beats mashing.** Give the fan a third-swing finisher that
  comes only on rhythm, and make a dodge in the last fifth of a second
  leave the foe open for one free heavy blow. Never more than two foes
  commit at once, and three raiders never land in the same second.
- **The body warns before the floor does.** Each of the eight commonest
  foes gets one wind-up pose readable in black silhouette, held at
  least 0.4 seconds, starting before its ground mark is drawn. Small
  creatures get a real step or wingbeat in place of a bob and slide.

*Check:* step through a captured hit, frame by frame, for each weapon:
gather, contact, pause, reaction and recovery are all visible, and the
hero is never hidden by the flash. In ten level-matched fights with
each of three foes, a player who times blows and dodges wins in 60% or
less of the time a one-button masher takes, and loses less health. Shown
the eight wind-ups in black with no floor marks, a viewer names the
right foe and attack in at least seven.

**Source.** Brasscap R3's A3 (8): "The blade is on the target twelve
frames into the cut and through it nineteen frames later ... hits stop
the frame for a moment, and beaten men drop, kneel or fold"; see
`docs/media/clips/maul-quake.mp4` in its repo. Driftwood R3 for the
rest: M7 (7), "Timed play did twice the damage of mashing", and A5 (8),
"Wind-ups read before the ground marker does"; see
`docs/media/clips/sword-fight.mp4` in its repo.

### 3. The Reach has weather: three airs on one clock

**Lifts:** M11 5 → 7, W9 6 → 7.

**Build.** The sun never moves here, and that stays. What changes is
the wind. The stolen wind leaks out of the Crown in turns, and everyone
in the Reach lives by what is blowing. The change must alter where you
can go, not only the mood.

- **Three airs in a fixed round of about 12 minutes:**
  - **Fair air**, about 6 minutes: the Reach as it is now.
  - **High air**, about 3 minutes: cloud banks cross the low sun, a
    curtain of bright rain sweeps the islands from one side to the
    other, and cloth stands straight out. Wind rivers run a quarter
    faster, and four **high roads** that exist only now open between
    far islands. Wet decks shine, and stay wet for a minute after.
  - **Still air**, about 3 minutes: haze lies flat, pennants hang, and
    the cloud sea sinks to bare six **low shelves** under the islands
    that are under cloud at all other times. Glow bridges burn
    brighter, and gliders fall sooner.
- **You see it coming.** The rain front or falling haze is visible
  across the zone at least 40 seconds ahead. Kitewick's bell gives the
  new air its own peal, and a small wind-vane on the minimap rim shows
  this air, the next one and the time left.
- **Each air pays.** High air brings one rare flyer and one race line
  with its own best time. Still air bares one shelf cache each round,
  in a different place, with something to wear or fit to the board.
  Two kinds of ordinary foe change habit with the air: raiders stay
  aground in still air, and Zephyrlings gather in high air.
- **People know.** Stallholders pull the awnings in for high air, the
  fishers go down to the shelves in still air, and five townsfolk have
  a line for each.
- **A reason to come back.** A page in the journal, the Wind Almanac,
  has 12 entries filled only by being somewhere in the right air, with
  a board pennant at 4, 8 and 12. After the ending the freed wind adds
  a fourth air, a short golden gale once a round, that carries you from
  the Crown to Westgate in one unbroken ride.
- **Fair and safe.** No main step waits on an air for over a minute,
  nobody is stranded when a road or shelf closes (a 20 second warning,
  then a lifting gust), and nothing in the frame goes black. Fights
  indoors and against bosses ignore the clock.

*Check:* stand on Kitewick's square for one round: all three airs
arrive on the clock, each named by the bell and the vane, and three
stills from the same spot are told apart at a glance. A bot rides all
four high roads and stands on all six shelves in their air, and cannot
at other times. In a timed first 15 minutes at least one change of air
happens, and there is something new to see or hear about at least every
40 seconds on average, with no gap over 90.

**Source.** Driftwood R3's M11 (8, joint best): "Day and night, storms
and a visible tide clock all change what you see and can reach"; see
`docs/media/clips/the-tide-comes-in.mp4` and
`docs/media/features/storm-front-p.jpg` in its repo. Pine Hollow R3
shows that a fixed sun does not bar a 7 here: "Showers build, pass and
leave wet ground behind", with deeds and contracts to return for (M11,
7; `docs/media/features/rain-p.jpg` in its repo). Driftwood's W9 (8) is
the measure for pace: a notice every 26 to 30 seconds.

### 4. Other riders, and a town at work

**Lifts:** M1 6 → 7, A7 6 → 7.

**Build.** The Reach calls speak of other people, but nobody is ever
out there. Put them in the sky, and give the town a working day.

- **Eight named riders**, each with a level, a trade, a board or kite
  colour you can pick out at 100 m, and a loop of their own across at
  least three islands. At any time two or more are in the air where a
  player on the main route can see them.
- **They do things without you.** They race the Kite Run, hunt rams,
  light shrines, trade with the balloon and answer happenings. At a
  Starfall or raider landing one or two turn up, do a modest part of
  the work, and leave if it is lost. They take no loot or credit from
  the player and never stand in a doorway, on a prompt or on a landing.
- **They talk about what is true.** A call names a real thing in the
  world now, such as a rare on Goatfell or a rain front over the
  Heights, and one tap marks it on the map. At least 40 lines, none
  repeated within 15 minutes, and three replies that change something:
  mark it, I am coming, race me.
- **A working round for twelve townsfolk**, four stops each, tied to
  their trade: carry a bolt of cloth from the wharf to Ilse's table,
  trim a lamp, haul a net, sweep the square, mend a kite, sit and eat.
  Hands touch the thing they work on. Two pairs stop to talk when they
  meet, and the rest look up when the whale goes over, a raid bell
  rings or you land hard beside them.
- **Talk with the body.** The six main speakers each get four gestures
  of their own, using their props, and one change of place or stance
  inside any talk longer than four lines.
- **The town remembers.** After a raid is beaten, after the first
  flight of the town and after the ending, the street shows it for one
  full round: bunting, a dance with at least three pairs, or a mended
  awning, and three people mention it.

*Check:* sit in the square for 5 minutes untouched: ten townsfolk
change place, six kinds of work are seen, and at least two riders pass
or land. Follow one rider for 5 minutes: they finish a loop and do two
jobs. Answer a call: its mark leads to the thing it named, still there,
nine times out of ten. Two happenings left alone each draw a rider.

**Source.** Pine Hollow R3's M1 (7, joint best): "named hunters ride
out, fight beside you and report sightings you can mark. They were
already killing wolves when the reviewers reached the horn"; see
`docs/media/clips/the-hunters-chat.mp4` in its repo. Its faults set the
limits above: canned reports and riders standing in your way. The town
follows Brasscap R3's A7 (7, joint best): "People lean, work, hammer,
take off their hats"; see `docs/media/clips/homecoming.mp4` in its repo.

### 5. One quiet slot on the phone, a full deck on the desk

**Lifts:** U3 6 → 7, U5 6 → 7, U11 6 → 7.

**Build.** The phone screen should be sky. The desktop screen should
have what a long-time MMO player reaches for. Both keep the storybook
cloth and brass.

- **One next-step slot.** The objective, the happening timer and the
  change of air share one place under the minimap. The most urgent one
  shows, the others wait as a small pip, and a tap swaps them.
- **One toast at a time,** one line, 2.5 seconds, then the next. Loot
  of the same kind adds up in one line. Notices about a return or a
  failed crossing leave as soon as you are moving again.
- **Rest state.** After 6 seconds with no threat, the phone shows only
  the minimap, the slot, one menu button that opens the five icons, and
  the travel buttons. Health goes 3 seconds after it is full or the
  fight ends; fight buttons come back the instant a foe notices you.
- **Hints once.** Each hint shows once, at the moment of use, in the
  lower third, in ten words or fewer, and leaves when you do the thing.
  All can be read again from one help page. Only a third failure at the
  same crossing brings a hint back, and then with a different tip.
- **A real desktop layout.** Add a chat pane at the lower left with
  Calls, Journey and Battle tabs, which fades when idle and wakes on a
  key; a row of buff and board-fitting icons with time left beside
  health; cooldown sweeps and key letters on the bar; and a tracker
  that holds the main step and two chosen extras. Panels open as
  windows that leave the world visible. No text is under 14 pixels at
  1440 by 900, with a size setting of 100, 115 and 130%.

*Check:* in a recorded 15 minutes in portrait, never more than one
toast and one slot card show at once, no hint appears twice, and at
rest nothing is drawn in the middle 40% of the width and 53% of the
height except prompts and the waypoint. On the desktop, one busy fight
shows chat, buffs, target frame, bar, map and tracker with no two
overlapping, at all three text sizes.

**Source.** Mossgate R3's U3 (7, the only zone there): "At rest only
the book, tracker, minimap and thumbs ... an event can take over the
next-step slot". For the desk, Cratefall R3's U5 (8): "hotbar with
keybinds ... a chat window with tabs, the tracker on the right"; and
Driftwood R3's U5 (8): "Panels open as windows, not blown-up phone
sheets"; see `docs/media/hud/exploring-d.jpg` in Driftwood's repo. For
hints, Driftwood R3's U11 (7).

## Projected scores

Only the rows that change; every other row stays as reviewed.

| Row | Now | Then | What moves it                               |
|-----|----:|-----:|---------------------------------------------|
| P2  |   6 |    7 | Borrow 1: cards, clumps, dotted fades gone  |
| P3  |   5 |    7 | Borrow 1: twelve spots hold a full turn     |
| P4  |   5 |    6 | Fixes 1 to 3, borrow 1: no wedge, no clip   |
| P5  |   6 |    7 | Fixes 1, 2, 9, 10, 12: traps, state, saves  |
| P7  |   7 |    8 | Fixes 7 and 12: the card, one unbroken run  |
| M1  |   6 |    7 | Borrow 4, fix 10                            |
| M7  |   6 |    7 | Borrow 2, fix 5                             |
| M11 |   5 |    7 | Borrow 3: weather, a clock, the almanac     |
| A3  |   6 |    7 | Borrow 2                                    |
| A5  |   6 |    7 | Borrow 2                                    |
| A7  |   6 |    7 | Borrow 4                                    |
| U3  |   6 |    7 | Borrow 5                                    |
| U5  |   6 |    7 | Borrow 5                                    |
| U11 |   6 |    7 | Borrow 5, fixes 8 and 11                    |
| G4  |   6 |    7 | Fix 3, borrow 1                             |
| W9  |   6 |    7 | Fix 4, borrow 3                             |
| W10 |   5 |    6 | Fixes 1, 2, 6, borrow 1                     |

| Category            |  Now | Then |
|---------------------|-----:|-----:|
| P Polished, no slop | 6.00 | 7.00 |
| M Fun MMO           | 6.75 | 7.08 |
| A Animated          | 6.88 | 7.25 |
| U UI and HUD        | 6.90 | 7.20 |
| G Graphics          | 7.17 | 7.33 |
| W Zone and world    | 7.25 | 7.42 |
| **Overall**         | 6.82 | 7.21 |

**Where this could miss.** Polish lands on 7.00 with nothing to spare:
all five of its rows must move, and no zone reviewed so far has a 7 in
that category. The likeliest to fall short are P3 (two points) and P7
(it needs the unbroken run on record). If either stops a point short,
polish is 6.83. P4 and W10 are held to 6 because no zone has passed 6
in either. M has one point to spare. U4 and P6 stay unscored until a
real phone is used.

## Not this round

- **Loot with feel and a long sink for marks (M5, 6).** Real, and the
  first thing to add next; the shelf caches and pennants help a little,
  but no gain is claimed.
- **Caches off the line (W8, 7).** At the bar; new shelves add to it.
- **Raider faces and plastic close-ups (A4, A6, 7).** At the bar; worth
  a second and third raider head when someone is in those models.
- **Harrow's approach and the later bands by hand.** The unbroken run in
  fix 12 is where any gap there will show.
- **A richer loading card (U2, 7)** and splitting the 7.28 MB first
  download: do the split if a real phone shows a long wait.
- **The minimap's stacked layers at Kitewick (U6, 7).** Fix 6 treats the
  worst case at the stair.
- **Recorded music and voices (M10, 7).** Coverage is good; the sound
  itself needs Jake's ears first.
- **A moving sun.** The zone's own description fixes it in place, so
  borrow 3 works with the wind.
- **More quests, foes or bosses.** All at 8; more would not lift a weak
  category.

```json
{"room": "Sky Reach", "slug": "sky-reach", "author": "opus",
 "review_sha": "e932bcdd7b436c6e29734798d21321c2eae600ac",
 "fix_first": [
   "Board wedges under the Orchard bridge",
   "Ledge under Kitewick has no way back",
   "Camera goes inside walls, bridges and bosses",
   "First sliver hunt stalls, herds overlap",
   "Harrow and the collars cannot be finished unaided",
   "First Kitewick arrival overshoots, stair unreadable",
   "Ending card closes on jump",
   "Oda's lesson too long and loops in the finale",
   "First person loses hands and crossbow after Continue",
   "Reach calls empty, and lost on restart",
   "Broken dialogue line at the Kite Run pennant",
   "Saves across a full quit, and one unbroken run"],
 "borrows": [
   {"title": "Every ledge finished, and every fall a way home",
    "criteria": ["P3", "P4", "P2", "P5", "G4", "W10"],
    "source": "outside bar (W10, P4), Driftwood R3, Brasscap R3"},
   {"title": "Blows that land",
    "criteria": ["M7", "A3", "A5"],
    "source": "Brasscap R3, Driftwood R3"},
   {"title": "The Reach has weather: three airs on one clock",
    "criteria": ["M11", "W9"],
    "source": "Driftwood R3, Pine Hollow R3"},
   {"title": "Other riders, and a town at work",
    "criteria": ["M1", "A7"],
    "source": "Pine Hollow R3, Brasscap R3"},
   {"title": "One quiet slot on the phone, a full deck on the desk",
    "criteria": ["U3", "U5", "U11"],
    "source": "Mossgate R3, Cratefall R3, Driftwood R3"}],
 "projected": {"G": 7.33, "W": 7.42, "M": 7.08, "A": 7.25, "U": 7.2,
               "P": 7.0}}
```
