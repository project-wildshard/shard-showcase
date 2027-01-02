# Round-3 brief: Mossgate Hollow

> Written by: Claude (Opus 5.6, merger), 2026-12-26. Drafts by Claude
> (Opus 5.6) and Codex (GPT 6.3 Astra), each blind.
> Renewed 2027-01-01 against Nine Dragon R3 and Cratefall R4.

- **Room:** Mossgate Hollow. **Round:** 3, a refresh against today's
  catalogue. It replaces the room's current brief.
- **Review:** the merged round-3 review, made at
  `ae09faebbeda30cb0ea820b91f81305dc0e18909`. Overall **6.94**, joint
  sixth of the nine rooms with a current review. Two criteria are unscored
  (phone touch and phone frame rate).

| Category                | Score | Criteria under 7       |
|-------------------------|------:|------------------------|
| P Polished, no slop     |  6.00 | P3 6, P4 5, P5 5, P7 6 |
| A Animated and detailed |  6.88 | A6 6, A8 6             |
| G Graphics              |  7.17 | G4 6                   |
| M Good and fun MMO      |  7.17 | M2 6, M7 6             |
| U UI and HUD            |  7.20 | none                   |
| W Zone, content, world  |  7.25 | W10 5                  |

- **Weakest:** P, then A. Nothing scored 0 to 2.
- **Aim:** no scored row under 6, and animation over 7.
- **Keep:** the land waking round each flame, the glide, the fight over
  the Cold Hearth, the writing.

## Fix first

**Already fixed since the review: being trapped by the land.** Commits
`7d9ed0c7`, `b8ff8527` and `354d83a7` free a wedged or buried hero by
themselves, without false rescues, and add an Unstuck button whose first
press works in a fight. The quarry wall is no longer a trap that only
death ends, so no fix is spent on it. The wall filling the view there is
still open (borrow 2). The other commits are docs, media and trailer
work; none plainly fixes anything below.

1. **The drop into the Long Stair.**
   - *Wrong:* a few steps east of Maeve's kiln, a jump to the south-east
     goes through the ground into the barred Long Stair. A level-3 hero
     lands among level-18 Hushlings and dies. The new rescue doesn't
     help, because a cave floor counts as open ground.
   - *Where:* the Hollow's safe yard, from the first minutes.
   - *Fixed when:* with the stair barred, 200 running jumps in eight
     directions, spread round the kiln and the well-house, all land in
     the yard, with no rescue firing. Do the same wherever a tunnel runs
     close under grass. Once the story opens the door, the stair is
     walked down as before.
2. **Waking far from where you fell.**
   - *Wrong:* if the last fire you lit has been snuffed, you wake at the
     Hollow pond, however far off. Snuffers put fires out on purpose, so
     it happens often.
   - *Where:* the Oldoak Thicket in chapter 3, a 169 m walk back.
   - *Fixed when:* you wake by the last fire if it burns, and otherwise
     by the nearest burning one you could walk to: same side of the
     ground, not behind a closed gate. The pond is the last resort.
     Light three Thicket fires, have the last snuffed, die: you wake at
     the nearer of the other two, and the message names it. Repeat once
     in each surface country and once below.
3. **Packs that swarm.**
   - *Wrong:* four mosslings struck a level-1 hero together, and three
     snuffers wound up at once at a brazier. Near and far attackers are
     counted apart, and deeper country allows an extra one.
   - *Where:* the first pack on the meadow road, about three and a half
     minutes in, and the Thicket's braziers.
   - *Fixed when:* one shared count covers near and far, from the start
     of the windup to the end of the blow: one foe while the hero is
     level 1 or 2, two after that, in every band. Old Hush's helpers
     keep to it too. The rest circle, hop and jeer. Log twenty pack
     fights over the six bands: never over. A new player who fights back
     wins the first pack four times in five; one who stands still loses.
4. **Foes that come uninvited.**
   - *Wrong:* a high-level bog toad killed a level-2 hero halfway across
     the Stepping Stones, and Burrbeard can start his fight with someone
     walking past before his chapter.
   - *Where:* timed courses that cross wild country; the road by
     Burrbeard.
   - *Fixed when:* from countdown to result card, retries included, no
     roaming foe or its shot reaches the runner. Run each of the 13
     courses once, and the Stepping Stones twice with a toad drawn to
     the start; off the course the toad fights again. Pass Burrbeard on
     the road five times and he never starts; step on to his own marked
     ground and he does.
5. **Praise for a zero.**
   - *Wrong:* an archery run of 0 points and 0 of 14 hits can be handed
     in, and Pip cheers a rolling wheel you never hit.
   - *Where:* the Archery Green's quest.
   - *Fixed when:* a zero run leaves the job open, with a kind line and
     a tip. Hit only a still butt and Pip never mentions a wheel. Hit a
     wheel, hand in, and a second talk pays nothing. Check every other
     course giver's lines against a zero, a poor and a good run.
6. **A route that goes quiet.**
   - *Wrong:* when the flame you carry burns out, the next brazier just
     won't light and nothing says why. The arrow is little help at the
     low wall by Marigold's cart, at the mill and on the quarry floor.
   - *Where:* the Stile brazier in chapter 2, and those three places.
   - *Fixed when:* the cold brazier says "Your flame has gone out" and
     the arrow turns to the nearest burning fire until you carry one
     again. At the three places it points through the opening or up the
     ramp, never at a wall. Walk each both ways, in portrait and
     landscape, by the arrow alone: twelve of twelve arrive with no jump
     at a wall and no pause over ten seconds.

Dropped: a separate fix to reshape the quarry pocket (Codex). The trap
is gone since the review; what is left of it is in borrow 2.

## Five borrows, ranked

### 1. The long climb, earned from first flame to last

**Lifts:** P7 6 → 7, M2 6 → 7. With fix 1, proves P5 5 → 7.

**Build:**

- **One honest run.** A new save plays all 13 chapters, from Wren's note
  through Old Hush to Keep playing, on one build in the portrait phone
  layout. No immortal hero, raised health, moved foes, jumps ahead or
  rebuilt save. A walking player may do it, with only the stick and
  buttons a person has. On the way, die once just after earning quest
  credit: the credit stays. If it stops anywhere, fix that and start
  again from the note. Then do it once more on desktop.
- **Close the game at the worst moments.** Six times on the way, shut it
  and press Continue: with a hand-in waiting, in the middle of a pack
  fight, in the Sleeper King's fight, just after dying to him, halfway
  up the stone giant, and in the talk before Old Hush. Each time the
  hero wakes by the nearest burning fire, a short walk from the same
  fight or talk, with level, experience, gear, fires and chapter step
  kept. A reward pays once, and no boss or giant's floor already beaten
  has to be fought again.
- **A line for each chapter:** time, level in, level out, deaths, share
  of experience won by fighting. Put right any chapter that takes more
  than three deaths, stalls for over two minutes, or starts with the
  hero below its own level.
- **Rest before the deep fights.** The great barrow, the sunken mill and
  the stone giant each have one fire to light and rest at before the
  last room, with a basket of seed cakes beside it.
- **Levels won by fighting.** At least half the experience from level 1
  to 20 comes from foes. Finding a place pays a tenth of a level at
  most, and after chapter 1 no quest pays a whole level. The main path
  still arrives on level with no grinding.
- **Names that tell the danger.** The five danger colours can't be read
  in play today. Make them plain on sleeping paper and on painted grass:
  ash grey, green, straw yellow, ember orange, and deep red with a small
  snuffed candle at four or more levels above you. The target's bar, the
  map dot and the fingerposts' level numbers use the same five. One tip
  explains them at the first orange name.
- **Elders who wait for you.** A giver too high for you wears a grey "!"
  with the level under it, big enough to read across the yard, and has
  one funny line about coming back. When you reach that level the mark
  turns yellow with a spark, and one short line says who has work.

**Check:** both runs reach the end card and Keep playing with no page
error, no fall through the land and no forced rescue. Six of six
reopenings are back at the same fight or talk within a minute, with
nothing lost and nothing paid twice. The table shows
half the experience from foes and nobody a level short. At phone size,
names at −5, −2, 0, +2 and +5 levels read as five colours, on pale
ground and on green. Fennick's mark is grey at level 6 and yellow at 7
without a reload.

**Source:** Pine Hollow R3 (P7, 8, the only 8): a fresh walker went from
level 1 to the last boss and the ending "with no forged save, no skips
and no teleports, with one death", Continue restored a pending hand-in,
and the end card led into free play
(`cleanroom-pine-hollow-r3/REVIEW.md`, P7, `story3.log`, `resume.json`).
Its M2 (7): two bots kept pace on the story alone "with no grinding".
Nine Dragon R3 (P5, 8, the only 8) gives the reopenings: reloads in a
roof fight, in a boss fight, after a death there and on a moving sledge
"each came back to the same fight or prompt with XP kept"
(`cleanroom-nine-dragon-r3/REVIEW.md`, P5). Its one slip, a reload in the
talk before a boss that brought two beaten foes back, is why that moment
is on the list.
Brasscap R3 (M2, 7) puts the band on every place card and colours names
by the gap. Both are weak where this goes further: Brasscap's first
hand-in paid 800 XP against 150 from fights, and neither was seen
turning a grey giver yellow. Cratefall R4 (M2, 7) shows why the grey
mark matters: "a grey job became a reason to level".

### 2. A lens that keeps the fight in view

**Lifts:** G4 6 → 7, M7 6 → 7 (with fix 3), P4 5 → 6 (with fix 1).

**Build:**

- **The fight fits the phone.** When a foe has noticed you, the view
  rises and eases back until the hero's whole body and the foe about to
  strike are both in the picture. In portrait the hero's feet sit about
  a quarter of the way up the screen, never on its bottom edge. Your
  thumb always wins: after you turn the view, it helps again only when
  you've left it alone for two seconds.
- **A warning from outside.** A foe winding up off screen puts one mark
  on the edge, on its own side, at least 0.6 seconds before the blow. It
  holds through the windup and keeps clear of the right thumb. It works
  on slopes and with helpers round the Cold Hearth.
- **A mark that says what to do.** The red "!" over the next striker says
  when, not how. Put one short word in its place, with the picture from
  the button that answers it: *Roll* for a pounce or a slam, *Step
  aside* for a charge, *Break it* (a held heavy) for a raised blade. A
  thread of ember runs round the word and flares at the moment to press,
  and that button glows with it. Answer in time and the word turns to
  *Now* for as long as the foe stands open. Only one foe wears a word at
  a time. It sits beside his head, never over his weapon or the hero.
  Once you've answered a move five times the word goes and the ember
  stays. Gate elites and the deep bosses say their rule in one line of
  eight words or fewer, the first time each big move comes.
- **Never inside the stone.** By a wall the view slides to the open side
  or lifts over before it comes closer, and returns without a jolt.
  Whatever still stands between you and the hero thins out in one clean
  piece. Start at the quarry floor, the mill sluice, the yard wall by
  Marigold's cart and the Cold Hearth's far wall.
- **Shots that look at their subject.** Go through every scripted shot.
  Known misses: the meadow's fourth brazier plays over a blank tower
  wall, Burrbeard leaves an empty rope lift behind, and Old Hush falls
  behind the hero's hat. Each shot gets a second place to stand if its
  first is blocked. Look past the Ford's fire into the waking meadow,
  stay with Burrbeard until he's gone, and hold Old Hush's face and
  going-out candle through his last line.
- **Honest banks.** A slope either carries the hero or looks like rock
  and lets him slide to a safe ledge. Nobody runs on the spot or stands
  on a near-upright bank. Start with the Ford bank, the quarry rim and
  floor, and the bog's shores.

**Check:** film 24 fights, four in each of the six bands, split between
portrait, landscape and desktop. The hero's whole body is in frame for
95% of fight time and the striking foe for 90%; no wall covers half the
picture for over half a second. Turn away from ten attacks in each phone
layout: ten of ten warn in time to roll. In all 24 films no two words
show at once and none covers a weapon. For every kind of foe, pressing
the named button as the ember flares escapes or opens him nine times in
ten. Every scripted shot, begun from
two opposite sides in all three layouts, shows its subject clear for its
whole line. Push at 100 bank spots for two seconds each: the hero moves
on, slides or stops, and never runs in place.

**Source:** for P4 the outside bar, as no zone passes 6: Breath of the
Wild, where nothing you walk on snags and "the camera pulls in rather
than clipping through" (`CATALOGUE.md`, P4). For the shots, Driftwood R3
(G4, 7, the only 7): cutscenes "frame faces and hands well, and the
ending is composed shot by shot" (its
`docs/media/features/story-the-supper-p.jpg`). For the mark, Nine Dragon
R3 (M7, 8, the only 8): "a ring that turns blue when to press,
off-screen arrows", then the follow-up is named, and "bosses teach in
short sentences". Its sign and the matching button light together (its
`docs/media/combat/cleaver-p.jpg`). Its faults set the limits here:
three warnings can pile up behind you, a high camera hides some tells,
and its signs lie over weapons on a phone. For the warning from outside,
Brasscap R3 (M7, 7): "a red wedge for a shot from behind". Driftwood
(M7, 7) has two attackers at most (`fair-difficulty.json`). All three
have cameras that lose the fight; don't copy those.

### 3. Painted all the way round

**Lifts:** P3 6 → 7. Firms up G2 and P1 at 7.

**Build:** the road and the yard are finished; the ground a fight pushes
you on to isn't. Give each plain place a history you can see.

- **Five banks above the hills:**
  - *quarry walls:* mason's drill lines, half-cut blocks still in the
    rock, rusty wedges, ledges with ferns, rain stains;
  - *bog shores:* shelves of cut peat, root mats, drowned fence posts, a
    tide line of reeds;
  - *the Ford bank:* undercut roots, burrow mouths, smooth stones laid
    in bands, no bare angular joins;
  - *the mill sluice:* patched planks, moss, wet marks, a chain and its
    wheel;
  - *the high slopes asleep:* long pencil contours, sheep tracks and
    lone stones, so they aren't one ivory wash.
- **Four places under the hills,** each with its own floor, its own roof
  and one great shape seen from the way in:
  - *Root Halls:* leaf mould and running roots, arches of living root,
    and one root as thick as a cottage;
  - *Long Stair:* a vaulted roof, steps worn hollow, wall niches of
    burnt-out candles, a row of stopped bells;
  - *Cold Hearth:* drifts of ash, cracked hearthstones, a soot-black
    ribbed roof, and a chimney throat with one grey star of daylight;
  - *Toadstool Drop:* a round wall you can see, ringed with glowing
    gills and drifting spores, brighter toward the bottom, so the next
    cap always stands out.
- **Amount:** at the hero's height, no more than 6 m of bare face
  anywhere a foe can chase you. Three sizes of thing on every bank: one
  seen from the road, one at arm's length, one at your feet.
- **It wakes too.** Each has its own small answer to a flame lit near
  it: ferns uncurl, candle stubs catch, spores lift.

**Check:** stand at 27 spots off the road, three in each of the nine
places, half of them where fights happen. Turn a full circle in eight
steps and look up and down, asleep and awake, in portrait and on
desktop; check from a moving lift and in mid-bounce too. Leaving out
sky, water and mist, no picture has more than a quarter of it in one
flat tone, and no roof is plain black. With the names hidden, someone
who has played tells the four places below apart from one still each.
The busiest view costs no more draw calls than today.

**Source:** Driftwood R3 (P3, 7; G2, 8): a full turn in its port "has no
bad side", far regions entered cold "were all finished", and backs and
undersides seen from the zipline and the water are real (its
`docs/media/golden/port-barnacle-p.jpg`, `lanternroot-p.jpg`). Signal
Dunes R2 (P3, 7) held six-way orbits at a gate and in a deep place, the
test used here. Pine Hollow R3 and Brasscap R3 score 6, so neither is
used.

### 4. Folk you'd know by their shadow

**Lifts:** A6 6 → 7. Firms up A7 at 7.

**Build:** today everyone has the same round face, block body and mitten
hands; only the hat and coat change. Rebuild eight named folk from the
body out.

- **A body of their own.** Wren is long and upright with a pole and a
  narrow wick case. Granny Teasel is a small bent hook of a woman, a
  basket tucked under one elbow. Marigold is all skirts and panniers.
  Maeve is square across the shoulders, sleeves rolled, in one heavy
  kiln glove. Fennick is long and loose with a drover's crook. Old Ashby
  is a thin standing stone with a beard. Bryony is short, square and
  booted. Pip is knees and elbows.
- **A face of their own:** nose, jaw, brow, hairline and age, with four
  looks each: at rest, pleased, worried, cross. Keep the smiles they
  give at a hand-in. Hands have fingers that close round things.
- **One job and one habit each.** Teasel counts stitches and loses her
  place; Maeve rakes the kiln and shields her eyes; Bryony is dragged a
  step by a boar. In talk each uses their own gesture at least once, in
  place of the shared one.
- **Everyone else** comes in six builds, old and young, and two that are
  alike never stand side by side.

**Check:** print the eight as black shapes, without hats, at the size
they have across the yard on a phone. A player who has met them once
names at least six. Each face fills a phone screen with no straight
edges or mitten hands, and fingers grip their tools. Watch each for
thirty seconds without speaking: at least six do their job. No two
passers-by within 5 m share a build and a hat.

**Source:** Driftwood R3 (A6, 9, the best by two points): "a cast you
would know from a shadow", with faces "drawn with real character" that
"hold up in close shots" (its `docs/media/features/voiced-talk-p.jpg`).
The review names six such people; its background folk repeat bodies and
hats, hence the last rule. Brasscap R3 (A6, 7) gives a crowd different
faces, ages and working clothes, but its close-ups are hard. Pine Hollow
R3 is the weakest here (5).

### 5. A boar worth whistling for

**Lifts:** A8 6 → 7. Firms up M8 at 7.

**Build:** the zone promises "a headlong, snorting charge". In the
review the boar was a small plain barrel, hardly faster than running.

- **Find his lost speed first.** He is meant to trot at about 12 m/s and
  charge at about 16, but players only reached 7. Find what holds him
  back (thumbs, turns, slopes, hedges) and put it right.
- **A proper beast:** about half as big again, with a high shoulder
  hump, a dark bristle mane that lifts as he speeds up, tusks, a wet
  snout, ears that turn, mud to the knee. Bryony's tack goes on him: a
  patched blanket, a rope bridle, a small bell. The loaner and the one
  you win differ in hide, tusks and temper.
- **Three gaits you can tell from behind:** walk, trot and charge. In
  the charge his head goes down, the stride opens, the rider drops low
  and leans into turns, and clods fly.
- **He goes through things.** Hedges burst, low walls are cleared in one
  leap, small foes tumble. At a cliff he digs in and skids; he never
  runs in place against it.
- **He's somebody.** Whistle and he's trotting into view within four
  seconds, from the side, never parked across the lens. Left alone he
  roots for acorns, shakes off water, and sits down when you talk too
  long.
- **The glide's seed spirits, too.** Today they're plain green blobs.
  Make three kinds, with stalk hats, small faces and their own way of
  drifting. They look at you, copy your turns, and scatter and regroup
  at each hoop.
- **The Boar Run checked again:** from every gate the next is in sight,
  not behind a hedge, and the medals fit his real speed.

**Check:** on the phone layout, 100 m of flat road from a running start
takes under nine seconds at a trot and under seven at a charge. In
stills from behind and the side, a viewer names all three gaits. Three
laps of the Boar Run have no stop over half a second against a wall or
hedge. Twenty whistles in twenty places bring him within four seconds.
The three spirits read apart at phone size.

**Source:** Nalati R2 (A8, 8): "a readable walk, trot and canter", the
stride opening at full burst "with the rider dropping into a gallop
posture" (its `docs/media/clips/gallop-the-wolf-road.mp4`). Driftwood R3
(A8, 8) adds a mount that "banks as you steer" and creatures that keep
you company. Pine Hollow R3 and Brasscap R3 score 7: one rider looks
rigid at speed, the other's horse "parks across the lens", which the
Build guards against.

## Projected scores

| Category | Now  | Then | What changes                   |
|----------|-----:|-----:|--------------------------------|
| P        | 6.00 | 6.83 | P3 6→7, P4 5→6, P5 5→7, P7 6→7 |
| A        | 6.88 | 7.13 | A6 6→7, A8 6→7                 |
| G        | 7.17 | 7.33 | G4 6→7                         |
| M        | 7.17 | 7.33 | M2 6→7, M7 6→7                 |
| U        | 7.20 | 7.20 | none                           |
| W        | 7.25 | 7.33 | W10 5→6                        |
| Overall  | 6.94 | 7.19 |                                |

- **P4 and W10 stop at 6,** the best any zone has. The fall and the
  snags go, but a first pass at the lens won't be perfect.
- **P5 at 7** needs fix 1, a whole run with no fall and the six
  reopenings, on top of the rescue work already in.
- **M7 stays at 7,** though the best room has 8: a named answer helps
  only once the packs and the lens are right, and Old Hush is still long
  for a hero with poor gear.
- **P7 at 7** is one honest run. With both runs finished it could be 8,
  as in the source, and P would then reach 7.00.
- The other rows hold. U4 and P6 stay unknown until a real phone.

## Not this round

- **Old Hush's health** (28,194; about seven minutes under-geared):
  change it only if borrow 1's runs show it.
- **Foes sharing one body** (Gloomling, Road Bogle, Hushling), and foe
  deaths that only fade.
- **Bounty board, rain shrine and finds:** risk, time left and early
  signs are hard to read from afar.
- **Acorns** pile up with little to buy before level 4.
- **Chat** repeats, and can answer about the wrong sighting.
- **Night under rain** is near black at phone size.
- **Screens:** gear slots, stacked loot lines, large tip cards.
- **Toads idle in deep water:** unconfirmed by the review.
- **A real iPhone** for touch, frame rate, memory and sound.

## Where the drafts differed

**Fixes.**

- *Both had:* the Long Stair, waking, Pip, roamers on courses, and
  packs. Kept, with Opus's counts and Codex's edge cases (retries,
  gates, a second hand-in).
- *Attackers:* Opus wanted one at level 1 and 2, Codex two throughout.
  Kept Opus's, because the first pack killed a new hero twice, with
  Codex's single count over the whole blow. The room's own rules now
  count near and far apart and add one in deeper country, so the fix
  says to join them.
- *Burrbeard on the road:* Codex only. Kept; the review names it (W5).
- *The quarry pinch:* Codex only. Dropped as a fix, since the rescue
  commits answer it; its floor and view are in borrow 2.
- *The cold brazier:* Opus had it as a fix, Codex inside a borrow. Kept
  as a fix, joined with the arrow's quiet spots.

**Borrows.**

- *The run and the levels:* Codex split them over two borrows, Opus had
  one. Kept as one. Codex's reload and pending reward are in. Its rule
  that required kills alone carry the main route is not: no zone does
  that, so half the experience is the target.
- *The lens:* Opus only as a borrow; Codex spread it over three. Kept
  Opus's, with Codex's shots from two sides and its warning test.
- *A clear way back to the road:* Codex only, claiming P4 and W10 at 7.
  Not kept as a borrow: no zone passes 6 on either, and the review's
  faults there are bugs. Its route cues are fix 6 and its slopes are in
  borrow 2. Its woven hurdles are out; no unfair ledge was reported.
- *Painted all round:* both. Opus's nine places, with Codex's vaulted
  stair, glowing gills and checks from the lift and in mid-bounce.
- *Folk by shadow:* both; eleven people against six. Eight here: the
  ones a new player meets, and no more than one pass can finish.
- *The boar:* Opus only; Codex put it off. Kept, because animation is
  the second weakest category. Its speeds were changed: Opus asked for a
  7 m/s trot and a 12 m/s charge, but the room already sets him at about
  12 and 16. The gap is that players don't reach it.
- *Danger colours and grey givers:* both asked for them as new. The room
  has both; the review couldn't read them in play, so the Build asks for
  that.

**Scores.** Opus projected 7.22 and Codex 7.21, both with P at 7.00.
Here P7 stops at 7 and P4 at 6, so P is 6.83 and the overall 7.19.

```json
{"room": "Mossgate Hollow", "slug": "mossgate", "author": "merged",
 "review_sha": "ae09faebbeda30cb0ea820b91f81305dc0e18909",
 "fix_first": ["The drop into the Long Stair",
               "Waking far from where you fell",
               "Packs that swarm",
               "Foes that come uninvited",
               "Praise for a zero",
               "A route that goes quiet"],
 "borrows": [
  {"title": "The long climb, earned from first flame to last",
   "criteria": ["P7", "M2", "P5"],
   "source": "Pine Hollow R3, with Nine Dragon R3, Brasscap R3 and Cratefall R4"},
  {"title": "A lens that keeps the fight in view",
   "criteria": ["G4", "M7", "P4"],
   "source": "outside (Breath of the Wild), with Nine Dragon R3, Driftwood R3 and Brasscap R3"},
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
               "P": 6.83}}
```
