# Round-3 brief: Driftwood Isle

> Written by: Claude (Opus 5.6, merger). Drafts by Claude (Opus 5.6)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Driftwood Isle (`driftwood`). **Author:** merged.
  **Date:** 2026-12-22.
- **Review:** `cleanroom-driftwood-r3/REVIEW.md`, at
  `a7e9b133dcec0460ba436767edca9a2940c8e2d3`.
- **Overall:** 7.56, first of the nine rooms.
- **Weakest:** Polished 6.50, then UI 7.30. No row scored 0 to 2.

| Category        |  Now | Rows below 8                               |
|-----------------|-----:|--------------------------------------------|
| G Graphics      | 8.17 | G4 7                                       |
| W Zone, content | 7.83 | W10 **5**, W6 7, W8 7                      |
| M Fun MMO       | 7.67 | M1 7, M2 7, M5 7, M7 7                     |
| A Animated      | 7.88 | A2 7, A7 7                                 |
| U UI and HUD    | 7.30 | U3 **6**, U9 **6**, U2, U6, U10, U11 at 7  |
| P Polished      | 6.50 | P5 **4**, P4 **6**, P2 7, P3 7, P7 7       |

U4 and P6 are `?` until a real phone measures them.

**The aim.** The story, the style and the held-up sea are already past
the bar, so add no places and no main quests. Three things hold the room
back: a crash on the phone, a marker that misleads, and a camera that
loses the big fights. Mend those first. Then give a player something to
choose, something to save for, and a port worth standing still in.

**One rule for all five borrows.** None of them may raise the peak
memory that fix 1 settles on. Build from the people, props and finds the
game already has, and run fix 1's phone check again after borrows 4
and 5.

## Fix first

Confirm each is still broken before mending it.

1. **The game reloads or crashes on the iPhone.** It happened on Jake's
   own phone, on this build; memory is suspected. The memory and
   frame-rate fix is already being built, so don't start a second one.
   *Check, on a real iPhone 17 Pro in Safari:* take this build and the
   fixed one over the same route, cold and then warm. Go from the camp
   to Port Barnacle by boat, down into the Dry Deep and back three
   times, through a storm and a boss, and once into the background and
   back. The fixed build runs 30 minutes with no reload, and Continue
   brings back the last save. After the third trip down, memory is
   within 10 % of where it started, as far as the phone lets you read
   it. Aim for a steady 60 frames a second and write down the worst ten
   seconds.
2. **The marker flips, or won't let go.** At the lookout, in A Boat of
   Your Own, it swaps between the stair's foot and its top about once a
   second, so a player who follows it never climbs. The lighthouse path
   does the same. After a riser, the tracker still says to ride it up
   when Kit is already at the surface. *Check:* a walker that only heads
   for the marker reaches the lookout within 60 s, and then the
   lighthouse door, with no swap back even if it stops or sidesteps at
   the stair's foot. The riser line clears within 1 s of surfacing, at
   Lanternroot and at the Palace.
3. **The marker points through walls.** The first one of the game runs
   through Nana Koa's hut and leaves Kit at her counter. Others run
   through a Stiltwick hut and Maw's wall. *Check:* the same walker
   passes all three with no stop over 3 s. From a fresh save, following
   only the marker, the first quest is handed in within five minutes.
4. **Port Barnacle's harbour holds the boat.** The whistled Sandpiper
   floats below a kerb or inside the breakwater. The tracker says 21 m
   by the stairs when she is 9 m ahead, and the next marker then pins
   her against the wall. Bring her to a clear berth outside the wall,
   point at her, and lead the way out through the harbour mouth.
   *Check:* whistle from ten spots on the quay and harbour floor, at
   high and at low tide. Kit boards within 20 s each time without a
   jump, and holding the stick at the next marker clears the harbour
   within 30 s. The Board prompt also shows within 2 s from under the
   hull.
5. **The camera ends up inside bosses.** Old Hunger is the worst: in
   portrait the frame is often one flat wall of blue or pink. Then come
   the sail and rails on Captain Scuttle's deck, and planks at the lens
   with Bosun Rustjaw. Look at Cindermaw and the Pearl Warden too.
   *Check:* film every phase in portrait and landscape, circling close
   and with Kit's back to a wall or rail. No frame has the lens inside a
   body, a hull or a sail.
6. **Old Hunger's flood phase doesn't explain itself.** Nothing says his
   tentacles are the target, every death gives the same roll tip, and a
   retry starts without the food you used. Say it in the tracker for
   that phase, make the death tip name what killed you, and top Kit up
   to three meals at the checkpoint, lent for that fight only. *Check:*
   a tester who has never seen the fight names the target within 20 s.
   Two deaths in a row each lead to a retry with three meals, and none
   are left over to sell.
7. **Boarding the Gull opens with a gang-up.** Several blows can land at
   once, and Kit can turn himself to a rail or away from the threat.
   Start with two pirates, space the blows, and turn him only toward a
   foe who can reach him. *Check:* in ten boardings no two hits land
   within 0.6 s of each other, and one dodge answers each blow.
8. **The tide clock stops at 0:16** during the boss step of Low Tide at
   the Marigold, so Race the Tide has no race. *Check:* start the race
   in that step. The clock reaches zero and the sea comes in. Early and
   late give different results. Rustjaw can still be reached and beaten,
   with a safe way off the sand.
9. **A boss cancels the happening you were in.** Raids and events vanish
   when a boss starts nearby. *Check:* the event waits, comes back after
   the fight with its count and the time it had left, and then pays once
   or fails.
10. **Boss text overlaps in portrait.** An echo boss writes its title
    over its own health bar, and the purse sits under a boss's name.
    *Check:* at 402x874, with the largest text setting, no two pieces of
    text touch in any boss or echo fight.
11. **Two things in plain sight look unfinished.** The event beacon is a
    pale column with a hard edge that can fill a third of the screen;
    give it a soft edge and fade it out within 15 m. The loading picture
    is older, faceted art with another planet and other clouds; replace
    it with today's sea and camp shore, and give the toy, the tip and
    the progress line room of their own. *Check:* beside a frame of the
    game, both look drawn by one hand, and the beacon still shows from
    across the water.
12. **Bare faces up close.** The camp cliff, the ground under the
    lookout, the thick steps and the seabed between landmarks go blank
    near the lens. The dotted fade on leaves and rocks breaks the clean
    line. *Check:* a full turn at 2 m from each shows ink lines, growth
    or props in every frame. No swim along the sea floor, or down the
    dive, goes 30 m without something to look at.
13. **Kit wedges between the camp hut and the rock behind it.** *Check:*
    walk, sprint and roll in from both ends, 20 tries. He always walks
    out within 2 s.
14. **Levels run ahead and are never explained.** Players were level 6
    on the second quest and three levels over by the lamp. Taper what
    weaker foes teach, show a giver's level beside the quest mark, and
    explain the bar colours once, at the first foe that isn't an even
    match. *Check:* two fresh runs. Story only never needs grinding.
    Story plus every happening on the way is never more than two levels
    over the quest in hand.
15. **Small dead ends.** The race has no arrow to the next ring. A row
    in the sell list only works on its small price; make the whole row
    work, one item a tap, and let food be bought five at a time. After
    the ending the log points at nothing; list the echoes, bounties and
    finds still open. With a mouse, the first right-click only takes the
    pointer, and chat is awkward to click into. The Whale Song happening
    never draws its whale. *Check:* do each one
    once, by touch or mouse, and it works the first time.
16. **Nobody has seen one whole run.** *Check:* on the build that ships,
    one fresh save goes from the storm to the end card in one piece, by
    touch, with no edited save and no debug move. It includes a death, a
    retry and a Continue, and it beats Old Hunger. Then one on the real
    phone.

## Five borrows

### 1. Every big fight has its own camera, and bodies are solid

**Lifts:** P4 6 → 7, G4 7 → 8, M7 7 → 8, with fixes 4 to 7 and 13. It
also protects W5 and M12.

**Build:**

- Give each of the six story bosses its own framing, set for portrait
  first. The camera backs off and rises until Kit's whole body and the
  part of the boss about to strike are both in view. It eases there in
  about half a second and never snaps.
- Old Hunger gets a wide framing for each of his three phases. On the
  Gull, any sail, rail or mast between the lens and Kit fades to a clean
  ink outline, not to dots.
- Everywhere else, the camera tucks in before a wall, an awning or a
  bush fills the view, and eases back in the open. If there is no room,
  it looks over Kit's shoulder. One surface never fills the screen.
- Bodies keep their distance. No foe stands inside Kit, and big foes
  push him aside.
- Things you hit move. At least a dozen crates, buoys, barrels and
  lanterns tip, roll or float, then settle: some at the camp, the
  Marigold, the Gull's deck and Port Barnacle's quay.

**How to check:** film each boss for three minutes in portrait. In 95 %
of wind-ups Kit and the striking part are both in frame, and in the rest
the warning shows at the screen's edge. The lens is inside something
solid for zero frames in all six fights and in a 15-minute walk through
the camp, the lookout, Stiltwick, the quay and the Palace. With the
floor warnings off, a tester dodges half of Old Hunger's blows by
watching his body.

**Source:** outside bar, since no zone passes 6 on P4. Breath of the
Wild, as the catalogue sets it out: "things you hit move, nothing you
walk on snags, and the camera pulls in rather than clipping through".
The gap is in the room's own P4, G4 and M7 notes ("Inside Old Hunger the
portrait frame is often one flat blue or pink wall").

### 2. A marker you can follow with your eyes shut

**Lifts:** W10 5 → 7, U9 6 → 8, with fixes 2 to 4. It also protects W1.

**Build:**

- The marker only ever stands on ground, water or a rope that Kit can
  reach from where he is, in a line he can walk, swim or sail without
  meeting a wall.
- A journey is a chain of named legs: "Up the lookout stair", "Along the
  quay to the Sandpiper", "Down the Trench chain". One leg shows at a
  time. It changes when Kit gets there, and never changes back unless he
  strays 15 m.
- Each leg ends on something you can see from its start. Where there is
  nothing, build it: a lantern post, a painted oar, a pennant, a gull on
  a pole. About 20 new signs should do for the thirteen quests.
- The marker and the sea chart show a small tick, up or down, when the
  goal is more than 4 m above or below Kit.
- Any lip up to half a metre, on a stair, kerb or dock, is walked and
  not jumped.
- If Kit gets no nearer for 20 s, a short trail of foam or glowing
  specks runs along the next 20 m, then fades.

**How to check:** a walker that knows nothing but the marker makes every
journey in all thirteen quests, on foot, by boat and by manta. It never
stops for more than 5 s, no leg swaps back, and every leg's end can be
seen from its start. It then walks the lookout, the lighthouse,
Stiltwick, the quay, Maw's keep and the Palace landing in both
directions, the quay at both tides. Last, one new player reaches the
lookout and boards at Port Barnacle without asking the way.

**Source:** outside bar, since no zone passes 6 on W10. Wind Waker's
"rule of a landmark always in view", and "no snag on a waymarked route".
The named legs take their shape from Sky Reach R2, whose waypoint "names
each leg … and points at single bridges, stairs and vents, never across
empty air" (its W10 note;
`sky-reach-clean-room/docs/media/hud/explore-p.jpg`).

### 3. One voice at a time on the screen

**Lifts:** U3 6 → 7, U11 7 → 8, P2 7 → 8, with fixes 6, 10 and 11.

**Build:**

- On a quiet walk the phone shows the sea chart, one line of what to do
  next, the marker, the thumb buttons and the small edge buttons.
  Nothing else. Health comes up when Kit is hurt or fighting, and the
  purse only when it changes, in a shop or in the bag.
- That one line is a slot in one fixed place: the next turn or action,
  with its count. A happening takes it over while Kit is in it, with its
  timer and tally. A boss takes it from the happening. The quest comes
  back after. They never stack.
- Short notices share one place, one at a time, about 2.5 s each. Loot
  from one fight adds up into one line, such as "3 shells, 40 sand
  dollars". During a boss, only danger shows.
- A new hint waits for the spoken line to finish. Chat stays behind its
  badge in a fight.
- No hint sits under a thumb button and no notice under the stick, in
  portrait or landscape. The thumb buttons never move.

**How to check:** capture twelve moments in portrait and landscape:
quiet walk, crab fight, raid, race, boss, echo, sail, dive, manta, aim,
talk, shop. Turn the phone in the middle of one event. No capture has
two notices at once, two lines of what to do, or text on text. The
middle of the screen holds only prompts, damage numbers, the marker and
the crosshair. In the first 15 minutes no hint starts while someone is
speaking.

**Source:** Mossgate R3, best on U3 at 7: "At rest only the book,
tracker, minimap and thumbs … an event can take over the next-step slot"
(its U3 note; `mossgate-clean-room/docs/media/hud/exploring-p.jpg`). The
same note warns of loot lines "three deep under the tracker", hence the
summed line.

### 4. Ring the bell at Halo Atoll, and something worth the money

**Lifts:** W6 7 → 8, M5 7 → 8. It also feeds M3 and M11.

**Build:**

- **The ring.** Once The Ray in the Net is done, the tide bell on Halo
  Atoll's islet offers a second choice beside the tide: a fight. The
  lagoon drains and leaves a bowl of wet sand. Six waves come, each
  mixing two kinds of foe that need different answers, with an elite in
  the third and the sixth. After every wave the sea takes back some
  sand, so the last is fought on a small dry patch.
- **Three tides to choose:** one at the level you first get there, one
  about level 12, one at level 20. The level 20 tide goes on until you
  fall, with medals at 3, 10 and 15 waves. You can walk out between
  waves with what you have won. At most two foes attack at once, and no
  raid or story scene breaks in.
- **Notices to pick.** The bounty board keeps its joke titles and adds
  three jobs, new each dawn. Port Barnacle and Lanternroot get a board
  of their own. Each card shows its level, its rule and its pay before
  you take it, and nothing counts until you do. One job is a fight with
  a condition (bat three bombs back, finish a golem with a heavy). One
  is a hunt for a marked beast on a bar that only low tide bares: take
  too long and the sea closes over it. One needs no fight (a race time,
  a cache, a vista). They pay sand dollars and named scraps, and little
  experience.
- **Something to save for.** At Emberroot Forge, Brakka tempers each of
  Kit's main weapons in five steps, for sand dollars and scraps that
  today are only sold. A step is a gain you can feel and see on the
  weapon. Prices climb from about 150 to about 900 a step, more than
  9,000 in all, on top of the boat's fittings.

**How to check:** all three tides are entered, lost, left and won by
touch, and the first takes four to six minutes. The bell still turns the
tide. Nine cards show across the three boards at one dawn, all
different, and at least six of them can't be finished by ordinary kills
on the story's path. The low-tide hunt is failed once and won once, and
each success pays once. A save fresh from the ending, with about 5,700
sand dollars, can buy less than two thirds of the tempering. At levels
5, 10 and 15 there is always one wanted thing about ten minutes of play
away.

**Source:** Cratefall R3, best on W6 at 8: "Each activity has its own
rule", with a "sealed multi-wave court", jobs by count, and an endless
run with medals at 3, 10 and 15 waves (`after-hours-long-shift-p.jpg`
and `contracts-p.jpg` in
`showcase-zone-clean-room/docs/media/features/`). Its weakness, jobs
that "pay for the same ordinary kills", is why six of the nine must not.
The money sink follows Mossgate R3's M5 note: 65 coins and five named
scraps for +12 % damage, "an upgrade worth buying"
(`mossgate-clean-room/docs/media/hud/shop-kiln-p.jpg`).

### 5. A port that keeps hours, and talk worth overhearing

**Lifts:** M1 7 → 8, A7 7 → 8, W8 7 → 8.

**Build:**

- Eight named people in Port Barnacle, and two each in the camp,
  Stiltwick and Lanternroot, keep a day of at least three stops. Odessa
  checks the moorings at low tide, a lamplighter goes round at dusk, a
  dockhand hauls nets from the quay to the market, and the day ends at
  the Soggy Biscuit. Each stop has its own work for the hands, and you
  can see them walk between stops. Rounds that already exist count, once
  a player can catch them. Anyone with a quest to give or finish stays
  marked and can be talked to on the way.
- They notice things. A raid sends them indoors and they cheer when it
  is won. They look up when the tide bell rings, and mention the last
  boss Kit beat.
- A slate on the quay tells how the last happenings really ended, also
  the ones that ran while Kit was away.
- Twelve true rumours, six above the sea and six below. Each names a
  real place ("Something blinks under Turtle Rock when the tide's right
  out"). The log keeps it, and the find is there. A rumoured find pays
  twice: what is in it, and a job on the board.
- Move some of the finds the game already has, so that at least ten of
  the thirteen main quests pass one in plain sight, within 20 m of the
  way, with a glint you can see from 30 m. The first bottle from Marin
  lies on the beach where Kit washes up.
- The adventurers' talk grows until no line comes twice in 30 minutes,
  and half of it is about something that just happened.

**How to check:** stand on the quay for two minutes at dawn, noon, dusk
and night. Each time at least two people walk somewhere and three work
with their hands, and no two of the four scenes match. Follow two of
them from stop to stop, and hand in a quest on the way. Sail away from
an event, come back, and read its true result on the slate. A plain
story run that never leaves the marked way comes within 20 m of at least
ten finds, where today it meets none. A tester follows three rumours
from the log to the find with no debug move.

**Source:** Signal Dunes R2 for the rounds: "Named adventurers and
vendors walk jobs between the well, gates and camps" (M1 note, 7;
`signal-dunes-clean-room/docs/media/features/market-life-p.jpg`). Pine
Hollow R2, best on W8 at 8, for the rumours: one names a real place,
"the journal records it", and the find "paid twice" (W8 note;
`pine-hollow-clean-room/docs/media/hud/journal-p.jpg` and
`hunting-board-p.jpg`). No zone passes 7 on M1 or A7. The slate comes
from the outside bar: a world that goes on without you, and notes before
live players.

## Projected scores

| Category | Now  | Then | Rows that change                          |
|----------|-----:|-----:|-------------------------------------------|
| G        | 8.17 | 8.33 | G4 7 → 8                                  |
| W        | 7.83 | 8.17 | W10 5 → 7, W6 7 → 8, W8 7 → 8             |
| M        | 7.67 | 8.00 | M1, M2, M5, M7 each 7 → 8                 |
| A        | 7.88 | 8.00 | A7 7 → 8                                  |
| U        | 7.30 | 7.80 | U3 6 → 7, U9 6 → 8, U2 and U11 7 → 8      |
| P        | 6.50 | 7.50 | P5 4 → 7, P4 6 → 7, P2 and P7 7 → 8       |
| Overall  | 7.56 | 7.97 | every category at 7.5 or more             |

- M2, U2 and P7 rise from fixes 14, 11 and 16, not from a borrow.
- **P5 rests on the phone.** If the crash fix isn't proven on a real
  iPhone, P5 stays at 4, P ends at 7.00 and the overall at 7.88.
- P3 stays at 7: fix 12 mends the named spots, but nobody has turned
  round in every place.
- U4 and P6 stay `?`.

**What takes it past 8.** The room lands about 0.03 short, and one P row
is worth just under 0.03. So it takes two of them: P3 and P4 at 8 bring
it to 8.02.

- *P3:* a full turn at close range in all 37 places, and the long
  seabed swims dressed as well as the port.
- *P4:* no clipping anywhere, not only in the boss fights.

Then the phone decides. If U4 and P6 come back at 8, the projected 7.97
becomes 7.98. At 5 each, it drops to 7.86.

## The last brief, item by item

Judged from the new review and the last brief, not from new play.

| Last round                           | Now                              |
|--------------------------------------|----------------------------------|
| Fix 1, the way to the Trench         | Closed; the dive is bare: fix 12 |
| Fix 2, the Throne's sockets          | Closed by the story runs         |
| Fix 3, Dark Lamp marker, Fitch       | Marker open: fix 2               |
| Fix 4, tracker names the live step   | Partly open: fixes 2 to 4        |
| Fix 5, food and a fair last boss     | Open: fixes 6 and 16             |
| Fix 6, hits on a seated or far hero  | Not reported; confirm            |
| Fix 7, Old Pincer off the trail      | A fair elite; confirm the 40 m   |
| Fix 8, how many attack at once       | Open on the Gull's deck: fix 7   |
| Fix 9, the Sandpiper at low tide     | Open at Port Barnacle: fix 4     |
| Fix 10, steps and docks, no jump     | Partly open: borrow 2            |
| Fix 11, mouse mode at phone width    | Not judged; confirm              |
| Borrow 1, bosses you answer          | Mostly closed; food is fix 6     |
| Borrow 2, hits with weight           | Closed; bosses barely flinch     |
| Borrow 3, a camera that pulls in     | Open: fix 5, borrow 1            |
| Borrow 4, the Dry Deep, lit, filled  | Closed but for the long descent  |
| Borrow 5, starts, stops, hand-ins    | Partly open: slopes; borrow 5    |

## Not this round

- New islands, main quests or bosses: depth and story already score 9.
- Feet that skate uphill and the weightless turn on the spot (A2).
- A flinch for bosses on ordinary hits (A3).
- More bodies for common pirates and port folk (A4, A6), and outfits for
  Kit (A1): they cost memory on the phone.
- A slow camera sweep at each vista (W7), and tougher weak elites (W4).
- Typed chat, choosing hotbar keys and bigger desktop text (U5, U10).
- Telling crowded minimap dots apart, and its low contrast (U6).
- How to get between the map's three layers (U7).
- Skimmer hidden under the surface line, and few land animals (A8).
- The sound: nobody has listened yet, and that is Jake's call (M10).

## Where the drafts differed

**Fixes.** Both lists agreed on the crash, the stairs, the walls, the
riser, the harbour, the boss camera, the flood phase, the tide clock,
the lost event, the echo title, the beacon and loading picture, the hut
wedge and the whole run.

- **Only Opus: bare faces, and levels as a fix.** Both kept: the review
  names them (P3, M2). Codex put levels inside a borrow. For the check I
  took Codex's "within two levels", since happenings should still teach
  something.
- **Only Codex: the first right-click and the chat focus.** Kept in fix
  15; the review notes both (M9, M4).
- **Only Codex: dialogue buttons and the bag at narrow desktop width.**
  Dropped as a fix: the review set those captures aside. It stays in the
  table above as "confirm".
- **Only Opus: Whale Song may have no whale.** The review doesn't
  mention it. Kept, in fix 15, by the coordinator: the game moves a
  point through the sea and nothing draws it (checked in the code).
- **Food on a retry.** Opus refills three meals; Codex lends two for
  that fight only. I took three, lent: a fight that beat a reviewer
  three times running needs the larger help, and lending stops farming.
- **Scuttle's deck.** Opus had it in the camera borrow, Codex in the
  flood fix. It is a fix of its own here.

**Borrows.**

- **Camera and marker.** Codex joined them in one borrow, Opus made two.
  I kept two: they are the two lowest rows a borrow can move (W10 5, P4
  6), and each needs its own check. Codex's six approaches, both ways
  and at both tides, are in the marker's check. Its rails beside lethal
  drops are out, since the review found no such drop. Loose props: Opus
  asked for 30, Codex for six; a dozen is enough to notice.
- **One line on the screen.** Both proposed it, from the same source. I
  kept Opus's text with Codex's rule for purse and health. Codex's
  regrouped log is out: the log already reads well.
- **A fight you choose.** Opus built a ring at Halo Atoll, Codex two
  watches off the bounty board. I took the ring, because the review asks
  for an arena and it uses the sea that leaves. Codex's low-tide hunt
  became one of the jobs, with its rule, level and pay shown up front.
  Opus's extra job by the real calendar is out, to keep it small.
- **Money.** Codex wanted two new boat fittings, Opus tempering, paint,
  figureheads and outfits. The boatwright already sells nine fittings,
  one of them for grip in turns, for 3,550 sand dollars in all
  (`driftwood-clean-room/docs/media/hud/shop-p.jpg`). So I kept only the
  tempering, which adds the long sink without new models.
- **A living port.** Opus asked for 24 people on rounds, Codex for
  three. I took 14: the review says rounds are in the code but were
  never caught, so the work is showing them. Codex's slate that reports
  real results is in.
- **Rumours.** Codex gave them a borrow with three, Opus 24 inside the
  port. I took twelve inside the port, paying a board job in place of
  Codex's boat plans, and moved existing finds, as Codex asked, instead
  of adding more.

**Scores.** The drafts projected 7.97 and 7.98. Codex had P4 and U3 at
8. I hold both at 7, because no zone has passed 6 on P4 or 7 on U3.
U9 at 8 would also pass every zone today (best 7), but both drafts and I
put it there: the log is already clear, and only the marker was wrong.
Opus counted U2 and U11, and I agree, since fixes 6 and 11 answer the
review's main complaint in each.

```json
{"room": "Driftwood Isle", "slug": "driftwood", "author": "merged",
 "review_sha": "a7e9b133dcec0460ba436767edca9a2940c8e2d3",
 "fix_first": [
  "The iPhone crash or reload, checked on a real phone",
  "The marker that flips at stairs or won't let go after a riser",
  "The marker through walls, Nana Koa's hut first",
  "Port Barnacle's harbour and the whistled boat",
  "The camera inside bosses",
  "Old Hunger's flood phase, its tip and the food on a retry",
  "The gang-up when boarding the Gull",
  "The tide clock frozen at 0:16",
  "Bosses that cancel a happening",
  "Boss text overlaps in portrait",
  "The hard-edged beacon and the old loading picture",
  "Bare faces up close and the thin seabed",
  "The wedge behind the camp hut",
  "Levels that run ahead, and unexplained colours",
  "Small dead ends: race arrow, sell row, log after the ending, mouse",
  "One whole run on the build that ships"],
 "borrows": [
  {"title": "Every big fight has its own camera, and bodies are solid",
   "criteria": ["P4", "G4", "M7"], "source": "outside"},
  {"title": "A marker you can follow with your eyes shut",
   "criteria": ["W10", "U9"], "source": "outside"},
  {"title": "One voice at a time on the screen",
   "criteria": ["U3", "U11", "P2"], "source": "Mossgate R3"},
  {"title": "Ring the bell at Halo Atoll, and something worth the money",
   "criteria": ["W6", "M5"], "source": "Cratefall R3"},
  {"title": "A port that keeps hours, and talk worth overhearing",
   "criteria": ["M1", "A7", "W8"], "source": "Signal Dunes R2"}],
 "projected": {"G": 8.33, "W": 8.17, "M": 8.0, "A": 8.0, "U": 7.8,
               "P": 7.5}}
```
