# Round-3 brief: Mossgate Hollow

> Written by: Claude (`opus`), 2026-12-26

- **Room:** Mossgate Hollow (`mossgate`), a round-3 refresh.
- **Review SHA:** `ae09faebbeda30cb0ea820b91f81305dc0e18909`.
- **Overall:** 6.94, two criteria unmeasured (U4, P6).

| Category    | Now  | Under 7 today                      |
|-------------|-----:|------------------------------------|
| P Polish    | 6.00 | P4 5, P5 5, P3 6, P7 6             |
| A Animation | 6.88 | A6 6, A8 6                         |
| G Graphics  | 7.17 | G4 6                               |
| M MMO       | 7.17 | M2 6, M7 6                         |
| U UI        | 7.20 | none                               |
| W World     | 7.25 | W10 5                              |

**Weakest:** polish, then animation. Those are the only two categories
under 7, so four of the five borrows lift one or both.

**Fixed since the review:** the quarry wall that wedged the hero.
Commits `7d9ed0c7` and `b8ff8527` free a trapped hero by themselves and
add an Unstuck button whose first press works in a fight. No fix is
spent on it; the wall that filled the view is in borrow 2. The same
commits don't close the drop into the Long Stair: they change no land,
and a cave floor counts as open ground, so that fall isn't caught. The
rest since the review is trailer, media and doc work.

## Fix first

1. **The drop into the Long Stair.**
   - *Wrong:* a few steps east of Maeve's kiln, a jump steering
     south-east goes through the ground into the barred Long Stair. A
     level-3 hero lands among level-18 Hushlings and dies.
   - *Where:* in the Hollow's safe yard, by the well-house, from the
     first minutes.
   - *Check:* with the stair barred, 200 running jumps in eight
     directions, spread round the kiln and the well-house, all land in
     the yard. Repeat at each other cave mouth: nobody gets under the
     hills except by a way in. When its chapter comes, the stair opens
     and is walked down as before.
2. **Waking far from where you fell.**
   - *Wrong:* if the last fire you lit has been snuffed, you wake at the
     Hollow pond, however far away. Snuffers put out fires on purpose,
     so it happens often.
   - *Where:* the Oldoak Thicket in chapter 3: a 169 m walk back.
   - *Check:* you wake at the nearest fire still burning on your own
     layer, over or under the hills; the pond is used only when no other
     fire burns there. Light three Thicket fires, let the last be
     snuffed, die: you wake at one of the other two, and the message
     names it.
3. **Packs that kill a new hero.**
   - *Wrong:* four mosslings strike a level-1 hero together, and three
     snuffers wind up at once at a brazier.
   - *Where:* the first pack on the meadow road, about three and a half
     minutes in, and the Thicket's braziers in chapter 3.
   - *Check:* at most two foes wind up or strike at any moment, and one
     while the hero is level 1 or 2; bosses keep their own rules. The
     rest circle, hop and jeer, and step in when a place frees. Log
     twenty pack fights over all six bands: the count never goes over. A
     new player who fights back wins the first meadow pack on at least
     four tries in five.
4. **High-level foes inside a running course.**
   - *Wrong:* a wandering bog toad killed a level-2 hero halfway across
     the Stepping Stones.
   - *Where:* any timed course that crosses wild country.
   - *Check:* from the countdown to the result card no foe walks onto
     the course or notices the runner. Three full runs of each of the 13
     courses: no hit taken from a wandering foe.
5. **Praise for a zero.**
   - *Wrong:* an archery run with 0 points and 0 of 14 hits still turns
     in, and Pip cheers a rolling wheel you never hit.
   - *Where:* the Archery Green's quest.
   - *Check:* a zero run can't be handed in, and Pip has a kind line and
     a tip for it. The wheel line plays only after a wheel is hit. Read
     every course giver's lines against a failed, a poor and a good run.
6. **A cold brazier that doesn't say why.**
   - *Wrong:* when the flame you carry burns out on the way, the next
     brazier just won't light, and nothing says the flame is gone.
   - *Where:* the Stile brazier in chapter 2.
   - *Check:* the prompt there says "Your flame has gone out", and the
     arrow turns to the nearest burning fire until you carry one again.

## Five borrows

### 1. The long climb, earned from first flame to last

**Lifts:** P7 6 → 8, M2 6 → 7.

**Build:**

- **One honest run.** A fresh save plays all 13 chapters from Wren's
  note to the end card in one go: no immortal hero, no raised health, no
  moved foes, no jumps, no rebuilt save. It eats only what it finds or
  buys. Do it on one build, once with the portrait phone layout and once
  on desktop. A walking player may do it, using only the stick and
  buttons a person has.
- **A line for each chapter:** time, level in, level out, deaths, share
  of experience won by fighting. Put right any chapter that takes more
  than three deaths, stalls for over two minutes, or starts with the
  hero below its own level.
- **Food and rest before the deep fights.** The great barrow, the sunken
  mill and the stone giant each get one fire you can light and rest at
  before the last room, with a basket of seed cakes beside it.
- **Levels won by fighting.** At least half the experience from level 1
  to 20 comes from foes. Finding a place pays a tenth of a level at
  most, and a quest never pays a whole level after chapter 1. The main
  path still arrives on level with no grinding.
- **Names that tell the danger.** A foe's name takes a colour from the
  gap in levels: ash grey, green, straw yellow, ember orange, deep red
  with a small snuffed candle at four or more above you. The same five
  show on the target's bar, the map dot and the fingerpost's level
  numbers. One tip card explains them at the first orange name.
- **Three elders, three marks.** Granny Teasel, Fennick and Old Ashby
  stand in the yard from the first minute. A giver too high for you has
  a grey "!" with the level under it, and if you ask, one funny line
  about coming back. The moment you reach it the mark turns yellow with
  a small spark, and one short line says who has work.

**Check:** both runs reach the end card and "Keep playing" with no page
error and an unbroken save. The table shows at least half the experience
from foes and nobody a level short at a chapter's start. At phone size,
names at -5, -2, 0, +2 and +5 levels read as five colours. On a new save
Fennick's mark is grey, and it turns yellow at level 7 without a reload.

**Source:** Pine Hollow R3 has the best proof of done (P7, 8): a fresh
walker went from level 1 to the last boss and the ending with no forged
save, skips or teleports, and one death. See
`cleanroom-pine-hollow-r3/REVIEW.md`, P7 (its `story3.log`), and M2:
two bots finished on the story alone with no grinding. Brasscap R3 (M2,
7) colours foe names by the gap and puts the band on every place card.
Neither zone was seen turning a grey giver yellow; that part follows
this zone's own description.

### 2. A lens that keeps the fight in view

**Lifts:** G4 6 → 7, M7 6 → 7 (with fix 3), and P4 5 → 6 (with fix 1).

**Build:**

- **The fight fits the phone.** When a foe has noticed you, the view
  rises and eases back until the hero's whole body and the foe about to
  strike are both in the picture. In portrait the hero's feet sit about
  a quarter of the way up the screen, never on its bottom edge. Your
  thumb always wins: after you turn the view, it helps again only when
  you've left it alone for two seconds.
- **A warning from outside.** A foe winding up off screen puts one mark
  on the edge, on its own side, at least 0.6 seconds before the blow.
- **Never inside the stone.** By a wall the view slides along it or
  lifts over it before it comes closer, and comes back without a jolt.
  Whatever still stands between you and the hero thins out in one clean
  piece. Start at the quarry floor, the mill sluice, the yard wall by
  the pedlar's cart and the Cold Hearth's far wall.
- **Shots that look at their subject.** Go through every scripted shot.
  Known misses: the meadow's fourth brazier plays over a blank tower
  wall, Burrbeard leaves an empty rope lift behind, and Old Hush falls
  behind the hero's hat. Each shot gets a second place to stand if its
  first is blocked. Old Hush's fall is held on his face and going-out
  candle for three seconds.
- **Banks that are honest.** A slope either carries the hero or looks
  like rock and turns them aside. Nobody runs on the spot, and nobody
  stands on a near-upright bank. Start with the Ford bank, the quarry
  rim and the bog's shores.

**Check:** film 24 fights in portrait, landscape and desktop: four in
each of the six bands. The hero's whole body is in frame for 95 % of
fight time and the striking foe for 90 %; no wall covers half the
picture for longer than half a second. Every scripted shot, in all three
layouts, shows its subject clear in the middle third for its whole line.
Push at 100 bank spots for two seconds each: the hero moves on or stops,
and never runs in place.

**Source:** no zone reaches 7 on physics (P4), so this is the outside
bar: Breath of the Wild, where nothing you walk on snags and the camera
pulls in instead of clipping through (`CATALOGUE.md`, P4). The fight
part follows Driftwood R3 (M7, 7): drawn telegraphs, off-screen arrows
and at most two attackers (`fair-difficulty.json`). Its scenes "frame
faces and hands well" (G4, 7, the best composition in any zone; see its
`docs/media/features/story-the-supper-p.jpg`). Its boss camera is a
fault, so don't copy that.

### 3. Painted all the way round

**Lifts:** P3 6 → 7. Holds G2 and P1 at 7 and takes away their main
weakness.

**Build:** the road and the yard are finished; the ground a fight pushes
you onto isn't. Give each plain place a history you can see.

- **Five banks above the hills:**
  - *quarry walls:* mason's drill lines, half-cut blocks still in the
    rock, rusty wedges, ledges with ferns, rain stains;
  - *bog shores:* shelves of cut peat, root mats, drowned fence posts,
    a tide line of reeds;
  - *the Ford bank:* undercut roots, burrow mouths, smooth stones laid
    in bands;
  - *the mill sluice:* patched planks, moss, wet marks, a chain and its
    wheel;
  - *the high slopes asleep:* long pencil contours, sheep tracks and
    lone stones, so they aren't one ivory wash.
- **Four places under the hills,** each with its own floor, its own roof
  and one great shape seen from the way in:
  - *Root Halls:* leaf mould and running roots, arches of living root
    overhead, and one root as thick as a cottage;
  - *Long Stair:* steps worn hollow, wall niches of burnt-out candles,
    a row of stopped bells;
  - *Cold Hearth:* drifts of ash and cracked hearthstones, a
    soot-black ribbed roof, and a chimney throat with one grey star of
    daylight;
  - *Toadstool Drop:* a round wall you can see, ringed with shelf
    fungus and drifting spore light, brighter toward the bottom.
- **Amount:** at the hero's height no more than 6 m of bare face
  anywhere a foe can chase you. Three sizes of thing on every bank: one
  you see from the road, one at arm's length, one at your feet.
- **It wakes too.** Each bank and each hall has its own small answer to
  a flame lit near it: ferns uncurl, candle stubs catch, spores lift.

**Check:** stand at 27 spots off the road, three in each of the nine
places, half of them where fights happen. Turn a full circle in eight
steps, in portrait and on desktop. Leaving out sky, water and mist, no
picture has more than a quarter of it in one flat tone, and no roof is
plain black. With the names hidden, someone who has played tells the
four places under the hills apart from one still each. The busiest view
costs no more draw calls than today.

**Source:** Driftwood R3 (P3, 7; G2, 8): a full turn in its port "has no
bad side", far regions entered cold were all finished, and backs and
undersides are real. See its `docs/media/golden/port-barnacle-p.jpg` and
`lanternroot-p.jpg`. Signal Dunes R2 (P3, 7) held six-way orbits at a
gate and in a deep place, the test used here. Pine Hollow R3 and
Brasscap R3 score 6 here, so neither is used.

### 4. Folk you'd know by their shadow

**Lifts:** A6 6 → 7. Makes A7 a firmer 7.

**Build:** today everyone has the same round face, block body and mitten
hands, and only the hat and coat change. Rebuild eleven named folk from
the body out:

- Wren, Granny Teasel, Fennick, Old Ashby, Marigold, Maeve, Bryony, Pip,
  the basket weaver, the innkeeper and the Lantern Market's quest giver.
- **A body of their own.** Teasel is a small bent hook of a woman under
  a shawl. Fennick is long and loose with a drover's crook. Maeve is
  broad, sleeves rolled, forearms black to the elbow. Ashby is a thin
  standing stone with a beard. Marigold is all skirts and pockets.
  Bryony is short, square and booted. Pip is knees and elbows. The
  market's giver isn't built like a person at all, but like a root.
- **A face of their own:** nose, jaw, brow, eyes and age, with four
  looks each: at rest, pleased, worried, cross. Hands have fingers that
  close round things.
- **The trade on the body,** not only in the colour: a pole and wick
  scissors, knitting, a crook, a string of measuring stones, a tray of
  wares, tongs, a bristle brush, a quiver of blunt arrows.
- **One job and one habit each.** Teasel counts stitches and loses her
  place; Maeve rakes the kiln and shields her eyes; Bryony is dragged a
  step by a boar. In talk each uses their own gesture at least once, in
  place of the shared one.
- **The rest of the folk** come in six builds, old and young, and two
  that are alike never stand side by side.

**Check:** print the eleven as black shapes at the size they have across
the yard on a phone. A player who has met them once names at least nine.
Each face fills a phone screen without straight edges or mitten hands
showing. Watch each for thirty seconds without speaking: at least nine
do their job. No two passers-by within 5 m share a build and a hat.

**Source:** Driftwood R3 (A6, 9), the best by two points: "a cast you
would know from a shadow", with faces "drawn with real character" that
hold up in close shots. See its
`docs/media/features/voiced-talk-p.jpg` and `story-the-supper-p.jpg`.
Its port folk mostly stand idle, hence the job for each here. Brasscap
R3 (A6, 7) gives a crowd different faces, ages and working clothes, but
close-ups are harder than its portraits. Pine Hollow R3 is the weakest
here (A6, 5).

### 5. A boar worth whistling for

**Lifts:** A8 6 → 7. Makes M8 a firmer 7.

**Build:** the description promises "a headlong, snorting charge". The
boar today is a small plain barrel under the rider, hardly faster than
running.

- **A proper beast:** about half as big again, with a high shoulder
  hump, a dark bristle mane that lifts as he speeds up, tusks, a wet
  snout, ears that turn, mud to the knee. Bryony's tack goes on him: a
  patched blanket, a rope bridle and a small bell. The loaner and the
  one you win differ in hide, tusks and temper.
- **Three gaits you can tell from behind:** a walk, a bouncing trot at
  about 7 m/s, and a charge at 12 to 13 m/s, twice the hero's run. In
  the charge his head goes down, the stride opens, the rider drops low
  and leans into turns, clods fly and the view widens a little.
- **He goes through things.** Hedges burst, low walls are cleared in one
  leap, small foes tumble. At a cliff or a big rock he digs in and
  skids; he never runs in place against it.
- **He's somebody.** Whistle and he's trotting into view within four
  seconds, from the side, never parked across the lens. Left alone he
  roots for acorns, shakes off water, scratches on a fence post, and
  sits down when you talk too long.
- **The thistledown's spirits, too.** The seed spirits that float beside
  a glide are plain green blobs. Make three kinds, with stalk hats,
  small faces and their own way of drifting. They look at you, copy your
  turns, and scatter and regroup at each hoop.
- **Set the Boar Run again** for the new speed: from every gate the next
  is in sight, not behind a hedge, and the medals are timed afresh.

**Check:** on the flat, trot and charge measure 7 and 12 m/s or more,
and the hero's run is unchanged. In stills from behind and the side, a
viewer names all three gaits. Three laps of the Boar Run take no stop
longer than half a second against a wall or hedge, and gold is won in
one try of five by someone who knows it. Twenty whistles in twenty
places bring him within four seconds. The three spirits read apart at
phone size.

**Source:** Nalati R2 (A8, 8): "a readable walk, trot and canter", a
stride that opens at full burst "with the rider dropping into a gallop
posture"; see its `docs/media/clips/gallop-the-wolf-road.mp4`. Driftwood
R3 (A8, 8) adds the mount that banks as you steer, with sea creatures
that keep you company. Pine Hollow R3 and Brasscap R3 score 7: their
horses look stiff at speed, wedge on rails, and one parks across the
lens, which the Build guards against.

## Projected scores

| Category | Now  | Then | What changes                          |
|----------|-----:|-----:|---------------------------------------|
| P        | 6.00 | 7.00 | P3 6→7, P4 5→6, P5 5→7, P7 6→8        |
| A        | 6.88 | 7.13 | A6 6→7, A8 6→7                        |
| G        | 7.17 | 7.33 | G4 6→7                                |
| M        | 7.17 | 7.33 | M2 6→7, M7 6→7                        |
| U        | 7.20 | 7.20 | none                                  |
| W        | 7.25 | 7.33 | W10 5→6                               |
| Overall  | 6.94 | 7.22 |                                       |

- **P is exactly 7.00, with nothing spare.** If any of its four rows
  comes in a point short, polish stays under 7.
- **P4 stops at 6** because no zone has more. Borrow 2 done fully might
  earn 7, which would make P 7.17.
- **P5** rises on fix 1 and the unstuck work already in; a review of
  those builds must still see no fall and no error.
- **P7 at 8** needs both runs of borrow 1 finished. One run with a
  helper is a 7, and P is then 6.83.
- **W10 stops at 6,** also the best of any zone: fixes 1 and 2 remove
  the drop and the long walk back.

## Not this round

- **Old Hush** has 28,194 health and takes about seven minutes if you
  come under-geared; change him only if borrow 1's runs show it.
- **Foes sharing one body** (Gloomling, Road Bogle, Hushling): enemy
  models are already at 7.
- **Foe deaths are a fade,** and hits on small foes read weakly (A3, 7).
- **No moment under the hills** matches the surface waking (W12, 8).
- **The bounty board** leans on kill counts, and rows don't show risk
  or route (W6, 7).
- **The rain shrine** doesn't show the time left from afar (W11, 7).
- **Finds** are seen only up close and need earlier signs (W8, 7).
- **Acorns** pile up with little to buy before level 4 (M5, 7).
- **Chat and adventurers** repeat a few lines, and a reply can be about
  the wrong sighting (M1, 7).
- **Night under rain** is near black at phone size (G3, 7).
- **Screens:** no gear slots, stacked loot lines and large tip cards;
  every measured UI row is at 7 or more.
- **A real iPhone** for touch, frame rate, memory and sound (U4, P6,
  M10): only Jake can measure it.

```json
{"room": "Mossgate Hollow", "slug": "mossgate", "author": "opus",
 "review_sha": "ae09faebbeda30cb0ea820b91f81305dc0e18909",
 "fix_first": ["The drop into the Long Stair",
               "Waking far from where you fell",
               "Packs that kill a new hero",
               "High-level foes inside a running course",
               "Praise for a zero",
               "A cold brazier that doesn't say why"],
 "borrows": [
  {"title": "The long climb, earned from first flame to last",
   "criteria": ["P7", "M2"],
   "source": "Pine Hollow R3, with Brasscap R3"},
  {"title": "A lens that keeps the fight in view",
   "criteria": ["G4", "M7", "P4"],
   "source": "outside (Breath of the Wild), with Driftwood R3"},
  {"title": "Painted all the way round",
   "criteria": ["P3"],
   "source": "Driftwood R3, with Signal Dunes R2"},
  {"title": "Folk you'd know by their shadow",
   "criteria": ["A6"],
   "source": "Driftwood R3"},
  {"title": "A boar worth whistling for",
   "criteria": ["A8"],
   "source": "Nalati R2, with Driftwood R3"}],
 "projected": {"G": 7.33, "W": 7.33, "M": 7.33, "A": 7.13, "U": 7.2,
               "P": 7.0}}
```
