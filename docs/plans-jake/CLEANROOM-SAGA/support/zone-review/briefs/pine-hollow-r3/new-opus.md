# Round-3 brief: Pine Hollow

> Written by: Claude

## Header

- Room: Pine Hollow (`pine-hollow`). Author: opus. Date: 2026-12-26.
- Review: `cleanroom-pine-hollow-r3/REVIEW.md`, made at
  `ea3729114d32900f6cf36821f3b985b0ec39e7e5`. No game code has
  changed in the room since, so every finding still holds.
- Overall **6.94**.

| Category  | Now  | Rows under 7                      |
|-----------|-----:|-----------------------------------|
| Animation | 6.50 | A6 people 5, A2 hero 6, A7 6      |
| UI        | 6.50 | U3 HUD 5, U5 desktop 5, U10 chat 5|
| Polish    | 6.67 | P2 slop 6, P3 edges 6, P4 solid 6 |
| MMO       | 7.25 | none                              |
| Graphics  | 7.33 | G4 framing 6                      |
| World     | 7.42 | W10 built well 6                  |

- **Aim:** every category at 7 or more, weakest first.
- **Keep:** the pond scene and its mirror at the end, the King set free,
  the four realms' light, the boss counters, the happenings, the shop,
  the camera rule. None of these needs work beyond what is named below.
- **Limits:** the South Track view has about 10,000 triangles to spare
  on the phone setting, and the lodge is the heaviest place for draw
  calls. Replace; don't add on top.
- *State* and *Source* lines are for the merger. *Build* and *Done when*
  stand alone.

## Fix first

In this order. All of it comes before any borrow.

1. **The hunters' card opens over the controls.** Every new message
   opens it by itself, in fights too, and nothing closes it. Upright it
   covers the crosshair; sideways it covers the move stick, and a push
   on the stick moves nobody.
   - *Done when:* a message only adds a number to a small horn icon. The
     card opens on a tap, closes on a tap, and folds away by itself
     after 10 seconds or the moment a gun is drawn. In a 15-minute
     session with at least 20 messages it never opens unasked, and a
     push from any point of the stick moves the hunter, card open or
     shut. Its reply buttons are at least 44 px tall.
   - *State:* open. Round 2 asked for the badge; it was not finished.
2. **The first hunt runs out of wolves.** The camp stands empty at 3 of
   4. Wolves shot on the way in don't count, a dead one takes 90 seconds
   to return, and none returns while the hunter waits nearby.
   - *Done when:* wolves killed on the road count; while the step needs
     them, a new one walks in from the trees within 10 seconds, in view
     and from at least 25 m off. Ten fresh starts: the step never waits
     more than 15 seconds for a wolf, and the hand-in to Maren comes
     before minute 10 in at least eight.
   - *State:* open. Round 2 asked for a first pack that stands and
     fights; the empty camp is a new form of the same stall.
3. **The wrong person answers.** At the lodge the bench opens in place
   of Maren and costs the hand-in; Pip answers for Aldo.
   - *Done when:* the person the tracked quest names always wins the
     prompt within 4 m, then other people, then benches and boards. The
     prompt says the name, and the marker and distance stay until the
     talk starts. Twenty approaches from different sides to each lodge
     speaker: the right one answers 20 times.
   - *State:* open. Asked for in round 2 and still seen.
4. **Rock and roof that break into shards.** A boulder hangs in pieces
   over the shore end of the Stillwater dock, in the zone's best view.
   Another breaks up by the mill, black shreds hang over the lodge bank,
   and a speckled grey wedge sticks out under the porch roof.
   - *Done when:* all four are whole from six sides at 1, 3, 10 and 30
     m, and a sweep of every boulder of the same kind finds no floating
     piece.
   - *State:* open. The room's own new still pictures show the dock
     rock.
5. **Text on top of text.** Subtitles stay up 20 seconds after their
   moment. The first hint prints over the zone's name. The reload tip
   outlives a death, and the dodge tip follows the hunter indoors.
   Level, loot, quest and ammo lines land together at both early
   rewards.
   - *Done when:* a subtitle leaves within 1.5 seconds of its voice
     line; a tip leaves when its action is done, or on death, holster or
     a doorway; the zone's name shows alone. A picture every second
     across the first two hand-ins shows no two texts touching.
   - *State:* open.
6. **The rescue misses riders and fires in fights.** A horse stuck on
   the Reed Turn bridge rail for 80 seconds, unhelped. One hunter on
   foot was freed at least six times, and another was lifted out of a
   Root Hall fight and set down 240 m away.
   - *Done when:* a rider who pushes for 4 seconds without moving is set
     free, still mounted, within 5 m. The rescue never fires within 10
     seconds of a hit given or taken, and never moves anyone more than
     15 m. Forty crossings of that bridge on the horse, both ways and
     from the edges, and one Root Hall fight from an earned save: no
     stall, no lift.
   - *State:* open. The horse was seen once in 14 tries, so test for it.
7. **The last raider hides.** At the sawmill the last man of a wave can
   stand 25 m off for minutes, with the count at one and nothing
   pointing at him.
   - *Done when:* with two or fewer left, they show on the small map and
     at the screen edge, and one who has not fought for 10 seconds comes
     in. Ten sawmill runs: no wave waits more than 20 seconds on its
     last man. The same rule holds at the forge and the moonwell.
   - *State:* open. Seen in one of two bot runs, never by hand.
8. **Raised guns hide the prey.** Holt's Lever Rifle fills the lower
   middle with a flat brass block, and the Thunderbore with a black
   slab.
   - *Done when:* with sights raised, no gun covers more than a quarter
     of the screen or anything above the front sight, in all three
     layouts, and both read as worked metal and wood.
   - *State:* open for these two; round 2 named both.
9. **The big moments play off screen.** The King knelt while the camera
   faced away, and in another view the hunter stood in front of his
   legs.
   - *Done when:* on the last knot the camera eases to the King within a
     second and holds 5 seconds with his head, knees and antlers in
     view, the hunter to one side and the interface away; it can be
     skipped. Vane and the Engine get 2.5 seconds each. The kneel is
     drawn in his legs, so it reads with the text hidden.
   - *State:* open.
10. **Falls and bodies that don't matter.** A 123 m drop from the lift
    landing costs nothing, and other riders pass through the hunter's
    horse and stand on the root he came to cut.
    - *Done when:* open landings are railed, and a fall over 12 m hurts
      and over 30 m is a death with the usual short walk back. Riders
      steer round the hunter and keep 3 m clear of anything he can use.
    - *State:* open.
11. **The phone map hides its own pins.** The legend covers the bottom
    of the map and the lodge pins with it, and Find Me throws the zoom
    away.
    - *Done when:* the legend is folded until tapped, Find Me keeps the
      zoom, and Bess, the bench, the board and Maren each have their own
      sign when zoomed in.
    - *State:* open.
12. **A person plays it on a real iPhone.** Nobody has.
    - *Done when:* someone plays from the title to the Vane fight on a
      phone, upright and sideways, then stands 10 minutes in the lodge
      yard, and writes down: buttons missed, buttons covered, load time,
      frames per second, heat and any reload of the page. Each miss
      becomes a fix. A browser on a computer doesn't count.
    - *State:* open.
13. **A person listens to it.** Every look so far was silent.
    - *Done when:* someone hears an hour on phone speakers and
      headphones: the pond, a wolf fight, each gun, the forge, the
      canopy, the King, a shower. They note anything too loud, missing,
      late or on a loop they noticed, and whether speech stays clear
      over music and rain.
    - *State:* open.

## Five borrows

### 1. People worth a close-up

**Lifts:** A6 5 → 7, A7 6 → 7.

**Build.** The last pass gave the cast moving eyelids, ears and beards.
What still fails is the figure under them: a barrel chest with tubes for
arms, ball shoulders, small hands, and one narrow face shared by all.
Remake the twelve people the hunter talks to most, in this order:
Ilenne the Speaker, Maren, Dorrik, Nell, Aldo, Bess, Sorrel, Willem,
Pip, the carter, Thaenor and the canopy's trader.

- **Shape first.** Each has a body of their own: height, width, stance
  and head shape. Shoulders slope into the arm, sleeves fold at the
  elbow, hands are full size and hold something. Give each one thing
  nobody else has, big enough to see at 20 m. Ilenne should be the most
  striking person in the canopy: tall, layered in pale leaf cloth that
  moves in the wind, lit from the Heartpine side, her eyes open when it
  matters. Maren's stiff red mantle becomes cloth that hangs.
- **Faces by age and work.** Brow, nose, jaw and eye shape differ, not
  just hair and beard. Eyes look at the hunter and catch the light.
- **Talk is acted.** Each has five poses fit to their temper, and
  changes pose on the sense of the line. Nell plants the ladle and rolls
  her eyes at the stew; Dorrik turns to the cold forge; Ilenne lifts a
  hand toward what she feels. No pose is held longer than 4 seconds of
  speech. Long talks cut once or twice between the face and the waist
  up.
- **The plaza lives.** Silverbough has a few still figures. Give it
  eight people at four jobs you can name by watching: mending a rope
  bridge, hanging lanterns, sorting songleaves, trading.
- *Done when:* shown twelve black outlines, someone who has played an
  hour names at least ten, and nobody confuses two. Shown the faces with
  no names, they tell all twelve apart. A log of every main-quest talk
  shows no pose held past 4 seconds. Thirty seconds of standing in the
  plaza shows all four jobs.

**State:** open. Round 2 asked for twelve people; the review still finds
one look repeated.

**Source:** Driftwood, best in the catalogue for people (A6, 9): "a cast
you would know from a shadow", with faces that hold up close; story talk
is acted with props and hands. See its
`docs/media/features/voiced-talk-p.jpg` beside this room's
`docs/media/features/a-word-with-ilenne-p.jpg`. Brasscap (A7, 7) for
gestures, cuts and visible trades: `docs/media/clips/homecoming.mp4`.

### 2. Quiet in the hand, full at the desk

**Lifts:** U3 5 → 7, U10 5 → 7, U5 5 → 7.

**Build.** Two layouts of one interface, and both get finished.

*On the phone, quiet:*

- **One place for news.** Level, loot, quest and event lines share one
  slot under the quest line, one at a time, 2.5 seconds each, the most
  important first. In a fight only danger and quest counts show; the
  rest waits until 3 seconds after the last blow. Three or more drops
  become one line.
- **An event borrows the quest line** and gives it back when it ends.
- **The middle belongs to the forest.** Between 30 and 70 % of the width
  and 22 and 75 % of the height: only the crosshair, damage, names, the
  marker and one prompt.
- **Seven thumb buttons in a fight,** not eleven: fire, sights, reload,
  dodge, tonic, swap, crouch. Jump shares the dodge button. The four-gun
  strip folds into swap while a gun is drawn. No button ever moves.

*At the desk, a real MMO interface at 1440 by 900:*

- **A bar of eight keys** along the bottom edge: four guns, tonic,
  dodge, sights and the whistle, each with its key and its cooldown or
  count. Health sits on top of it and a thin XP line under it.
- **Your target,** top middle: name, level in its danger colour, health,
  and a small mark for its weak spot that lights when it opens. It stays
  3 seconds after you look away.
- **What is on you:** a short row above health for tonic, rested, soaked
  and burning, each with its time left.
- **Who is with you:** up to four hunters down the left side with name,
  health and what they are doing, there only while they fight beside
  you.
- **The hunters' talk,** bottom left: four lines that fade after
  10 seconds, back on Enter, with a tab for hunters and one for loot.
- Nothing smaller than 14 px.
- *Done when:* a picture every 2 seconds for 15 minutes in each layout
  shows the middle clear in 95 of 100 and never more than one news line.
  A phone fight shows seven buttons. In one desk happening with two
  hunters, one picture shows target, bar, status row, hunters and talk
  together with none overlapping. A newcomer at the desk can say,
  without opening a panel, what they are fighting, what is on them and
  who is helping.

**State:** open. Round 2 asked for both; the desk still has four slots
and one bar.

**Source:** quiet: Mossgate (U3, 7, the only room there): health comes
up in combat, and "an event can take over the next-step slot"
(`docs/media/hud/exploring-p.jpg`). Chat: Driftwood and Signal Dunes
(U10, 7), an icon with a badge. Desk: Driftwood (U5, 8), target frame,
nearby crew and key bar (`docs/media/hud/target-frame-d.jpg`), and
Cratefall (U5, 8), tabbed chat and a centred bar
(`docs/media/hud/fighting-d.jpg`).

### 3. Bodies that carry the hit

**Lifts:** A2 6 → 7, A3 7 → 8. May help A5, M7 and G6; not counted.

**Build.** The guns kick well; the bodies on both ends of the shot don't
answer.

*The hunter:*

- **Starts and stops.** A lean into the first step, and a braced half
  step out of a sprint. Turns past 90 degrees swing the hips, then the
  shoulders.
- **Slopes.** Knees bend and feet meet the ground, up and down; he leans
  into a climb and back on a descent.
- **Hands hold what they hold:** the zipline bar, the reins, the ladder,
  the lift rail.
- **In the air** the arms come in, and a landing over 2 m bends the
  knees. On the horse, hips and back ride the gait.

*The beasts:*

- **Every hit moves the body.** Each kind gets a flinch from the side it
  was struck. A weak-spot hit adds a stumble of at least half a second
  and a freeze of about four frames; the small carbine rounds add up to
  one after five.
- **Falling is a beat.** Legs go, the body lands with its own weight and
  lies at least 2 seconds, amber dimming, before it turns to light.
  Never gory: a letting go.
- **The body warns first.** Ears, haunches, shoulders or arms start the
  attack at least a quarter second before the orange mark. The mark then
  lies on the ground like light, no higher than the ferns, and never as
  a wall across the view.
- *Done when:* side-on film of start, stop, turn, slope up, slope down,
  fall and zipline shows feet and hands within 3 cm of what they touch
  and no slide. With damage numbers off, someone watching ten hits says
  hit, weak spot or miss correctly nine times. With the orange marks
  off, they still call eight in ten wolf, boar and bear attacks. No
  player checks the counter to know a wolf is dead.

**State:** open. Round 2 asked for planted feet, flinches and falls; the
hits on ordinary beasts still read "from numbers and smoke".

**Source:** Brasscap (A3, 8): "hits stop the frame for a moment, and
beaten men drop, kneel or fold"; its run "changes with slope" (A2, 7).
Driftwood (A5, 8): "wind-ups read before the ground marker does";
`docs/media/combat/telegraph-d.jpg`. This room's
`docs/media/combat/thunderbore-d.jpg` shows a mark filling the Foundry
like a wall.

### 4. Ground and lens you can trust

**Lifts:** W10 6 → 7, G4 6 → 7, P3 6 → 7. Aims at P4 7; not counted.

**Build.** Three promises: the line leads you there, the lens stays out
of things, and nothing is unfinished when you turn round.

- **The line walks.** The gold line follows ground the hunter can cross
  as he is now: on the horse it goes round the logs on the Barrow road;
  in the mines it goes to the door, not the wall; from the root it takes
  the way back up. It ends at the feet of the person. If the way needs a
  lift, cart or ladder, it leads to that and says so.
- **Banks tell the truth.** Every bank beside a road or quest place is
  either plainly runnable or plainly a cliff. Add worn steps or a root
  stair where people would have made one: the bank above the cut root,
  the last metres up to Maren, and three more the test below finds.
- **The lens gives way early.** It slides in before a wall, post,
  awning, bough or horse comes between it and the hunter, and never sits
  inside one. Leaves that must fade melt smoothly; no screen of dots. In
  the lodge porch, market stalls and the dock it takes a closer, higher
  line.
- **Things give a little.** Lanterns swing when shot or brushed, crates
  rock, signs turn, reeds part for the horse.
- **Twelve places finished all round:** Stillwater dock, mill and its
  sluice wheels, lodge porch and roof edge, the bank below the lodge,
  Barrow yard, gate hall, market hall, the Foundry, the Pump Halls, the
  cart ride, the Aerie deck, the plaza. Each loses its bare boards,
  stretched rock, one-texture walls, grey trunk slabs or black corners.
  The gate hall and the Engine's room stop sharing a wall. The Aerie
  gets a reason to stand there: nests, ropes, a keeper's bench, a view
  framed on purpose.
- *Done when:* a bot that only follows the line makes every main-quest
  trip on foot, and every outdoor one on the horse, plus twenty trips
  between random places, with no stop over 3 seconds and no rescue. In
  20 minutes of play sampled twice a second the lens is never inside
  anything, and the hunter is more than half hidden in under 2 % of
  pictures. Each of the twelve places passes a six-way turn at eye
  height with nothing torn, bare or black.

**State:** part done. Bots now walk the whole story; the line, banks,
lens and edges are open. Round 2 asked for all four.

**Source:** no room passes 6 on W10 or P4, so this is the outside bar.
Wind Waker: the next landmark always in view, roads that lead. Breath of
the Wild: "things you hit move, nothing you walk on snags, and the
camera pulls in rather than clipping through". The six-way turn is from
Signal Dunes (P3, 7), whose gate and dungeon hold on every side; framing
from Driftwood (G4, 7), the only room there. This room's own weak notes
in `docs/media/zone/README.md` list the bad frames.

### 5. Every beast asks its own question

**Lifts:** W4 7 → 8, W6 7 → 8. May help M7 and M6; not counted.

**Build.** The bosses already ask you to notice something. Bring that
down to the beasts and the jobs, so the answer is not always to back off
and shoot. One question for one beast in each band, two where marked:

| Levels | Beast    | What it does          | What answers it       |
|--------|----------|-----------------------|-----------------------|
| 1–3    | Wolf     | One howls for more    | Shoot the howler      |
| 1–3    | Boar     | Charges straight      | Stand by a trunk: it  |
|        |          |                       | hits, stuck 2 s       |
| 4–6    | Hounds   | Obey one trapper      | Drop him: they bolt   |
| 7–9    | Crawler  | Hangs over the path   | Cut the thread; it    |
|        |          |                       | lands on its back     |
| 10–12  | Sentinel | Wings shut like a     | Wait, then shoot as   |
|        |          | shield                | they open             |
| 10–12  | Wisp     | Drinks from a lamp    | Put that lamp out     |
| 13–15  | Stalker  | Moves only when you   | Keep it in sight, or  |
|        |          | look away             | your back to a wall   |

- The answer ends or halves the fight; plain shooting still works, only
  slower. Maren's sketches gain a small drawing the first time you find
  one out.
- **The Heartpine's crawlers** stop being the mine's in new colours:
  they come up through the sap and only cool, dark wood is safe to stand
  on.
- **Six rares get a habit and a shape,** not just more health: the
  Ironbristle Boar's plates must be knocked off by trunks, the blue
  crawler runs for a hole with your prize, the Ember Wisp lights the
  lamps it passes. Each reads by outline at 25 m.
- **Three jobs change their rule,** so they stop being "hold here for
  waves". Keep the sawmill and the forge as they are.
  - *The carter's road* becomes a journey: walk or ride beside a moving
    wagon for about 2 minutes, choose the ford or the bridge, and clear
    what blocks it. The wagon can be lost and is then seen broken there.
  - *The moonwell* becomes a chase: three wisps carry the well's light
    off three ways, and you have 90 seconds to bring back two.
  - *Aldo's shooting line*, new at the lodge: 60 seconds of painted
    wooden game on wires, points for weak spots, points lost for the
    doe; three medals, a best score on the board, and a prize for gold
    once.
- **One landing in the lost mine** trades its guards for a quiet way
  past, as the chimes do in the canopy.
- *Done when:* seven beast questions, six rares and three job rules are
  in play. A bot that uses the answer wins each fight in at least 30 %
  less time than one that only backs off and shoots. A player asked
  after an hour can name four beasts and what beats them. No two jobs on
  the board share the same line of instructions.

**State:** open. Boss counters are done and good; ordinary beasts and
wave jobs were left out of round 2.

**Source:** Brasscap (W4 and W6, 8): foes that rush, lob, bless each
other or ride out of range, and a scored gallery, a duel, a raid and a
siege, each its own rule (`docs/media/features/gallery-d.jpg`,
`docs/media/combat/mine-crew-d.jpg`). Cratefall (W6, 8): "each activity
has its own rule", with escort, puzzle, sabotage and timed steps
(`docs/media/features/field-escort-d.jpg`); its elites "each ask for a
specific answer" (M7).

## Projected scores

After the fixes and all five borrows. Rows not listed stay put.

| Row | Now | After | What moves it                          |
|-----|----:|------:|----------------------------------------|
| A2  | 6   | 7     | Borrow 3: feet, stops, hands           |
| A3  | 7   | 8     | Borrow 3: flinch, stumble, fall        |
| A6  | 5   | 7     | Borrow 1: twelve people remade         |
| A7  | 6   | 7     | Borrow 1: acted talk, plaza jobs       |
| U3  | 5   | 7     | Fixes 1 and 5, borrow 2                |
| U5  | 5   | 7     | Borrow 2: the desk layout              |
| U10 | 5   | 7     | Fix 1, borrow 2                        |
| P2  | 6   | 7     | Fix 4: nothing torn                    |
| P3  | 6   | 7     | Borrow 4: twelve places                |
| M4  | 7   | 8     | Fix 3: the right person answers        |
| G4  | 6   | 7     | Fix 9, borrow 4: the lens              |
| W1  | 7   | 8     | Fix 2: the hunt never stalls           |
| W4  | 7   | 8     | Borrow 5: beasts and rares             |
| W6  | 7   | 8     | Borrow 5: three new rules              |
| W10 | 6   | 7     | Borrow 4: the line and the banks       |

| Category    | Now  | After |
|-------------|-----:|------:|
| Graphics    | 7.33 | 7.50  |
| World       | 7.42 | 7.75  |
| MMO         | 7.25 | 7.33  |
| Animation   | 6.50 | 7.13  |
| UI          | 6.50 | 7.10  |
| Polish      | 6.67 | 7.00  |
| **Overall** | 6.94 | 7.30  |

- **Polish has no slack.** It needs both P2 and P3. P4 is left at 6
  because no room has passed 6; if fixes 6 and 10 and borrow 4 all hold,
  it reaches 7 and Polish 7.17.
- Animation and UI each carry about one point to spare: one row can fall
  one point short and the category still reaches 7.
- W10 at 7 would be the first in any room. If it stays at 6, World is
  still 7.67.
- The phone HUD (U4) and frame rate (P6) stay unscored until fix 12.

## Not this round

- **Day and night.** The sun never moves. It would lift M11, but every
  realm's light is set for one morning, and polish comes first.
- **Late silver.** One run ended with 7,202 unspent. Try the crafting
  and gun upgrades by hand before adding a new place to spend it.
- **A lost happening leaves nothing on the road.** Only the carter's
  wagon does so here; the rest later.
- **Hunters repeating the same reports.** Worth a day of writing, small
  next to the rest.
- **Caches pinned just by walking near.** Easy; do it if someone is in
  the map anyway.
- **A turning view of the hunter in the bag,** and charms that show on
  him.
- **The King's thin body and one-colour antlers,** beyond the kneel.
- **Forest areas that look alike:** Amber Reeds, Amber Shore, Birch Run
  and Castor Wood.
- **Loading picture too like the title,** and the black cut between
  realms.
- **Level-ups with no choice,** and level 15 contracts that pay 55 XP.

```json
{"room": "Pine Hollow", "slug": "pine-hollow", "author": "opus",
 "review_sha": "ea3729114d32900f6cf36821f3b985b0ec39e7e5",
 "fix_first": [
  "The hunters' card opens over the controls",
  "The first hunt runs out of wolves",
  "The wrong person answers",
  "Rock and roof that break into shards",
  "Text on top of text",
  "The rescue misses riders and fires in fights",
  "The last raider hides",
  "Raised guns hide the prey",
  "The big moments play off screen",
  "Falls and bodies that don't matter",
  "The phone map hides its own pins",
  "A person plays it on a real iPhone",
  "A person listens to it"],
 "borrows": [
  {"title": "People worth a close-up",
   "criteria": ["A6", "A7"],
   "source": "Driftwood, Brasscap"},
  {"title": "Quiet in the hand, full at the desk",
   "criteria": ["U3", "U10", "U5"],
   "source": "Mossgate, Driftwood, Signal Dunes, Cratefall"},
  {"title": "Bodies that carry the hit",
   "criteria": ["A2", "A3"],
   "source": "Brasscap, Driftwood"},
  {"title": "Ground and lens you can trust",
   "criteria": ["W10", "G4", "P3"],
   "source": "outside, Signal Dunes, Driftwood"},
  {"title": "Every beast asks its own question",
   "criteria": ["W4", "W6"],
   "source": "Brasscap, Cratefall"}],
 "projected": {"G": 7.5, "W": 7.75, "M": 7.33, "A": 7.13, "U": 7.1,
               "P": 7.0}}
```
