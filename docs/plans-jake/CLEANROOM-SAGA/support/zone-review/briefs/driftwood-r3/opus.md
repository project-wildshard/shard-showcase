# Round-3 brief: Driftwood Isle

> Written by: Claude (Opus 5.6), one of two blind drafts

- **Room:** Driftwood Isle (`driftwood`). **Author:** opus.
  **Date:** 2026-12-22.
- **Review:** `cleanroom-driftwood-r3/REVIEW.md`, at
  `a7e9b133dcec0460ba436767edca9a2940c8e2d3`.
- **Overall:** 7.56, first of the nine rooms.
- **Weakest:** Polished 6.50, then UI 7.30. No row scored 0 to 2.

| Category        | Now  | Rows below 8                               |
|-----------------|-----:|--------------------------------------------|
| G Graphics      | 8.17 | G4 7                                       |
| W Zone, content | 7.83 | W10 **5**, W6 7, W8 7                      |
| M Fun MMO       | 7.67 | M1 7, M2 7, M5 7, M7 7                     |
| A Animated      | 7.88 | A2 7, A7 7                                 |
| U UI and HUD    | 7.30 | U3 **6**, U9 **6**, U2, U6, U10, U11 at 7  |
| P Polished      | 6.50 | P5 **4**, P4 **6**, P2 7, P3 7, P7 7       |

U4 and P6 are `?` until a real phone measures them.

**The aim.** The story, the style and the held-up sea are already past
the bar, so add no places and no main quests. The room is held back by a
crash, a guide that misleads and a camera that loses the big fights.
Mend those first, then give the finished player something to choose, buy
and overhear.

## Fix first

Confirm each is still broken before mending it.

1. **The game reloads or crashes on the iPhone.** Jake met it on his own
   phone, on this build; memory is suspected. A fix is already being
   built by someone else, so don't start a second one. *Check, on a real
   iPhone 17 Pro:* 30 minutes in one sitting through Port Barnacle, the
   drop into the Dry Deep and back, a storm and a boss, with no reload.
   Log memory and frame rate throughout. Three trips down and up end
   within 10 % of the memory they started with. Aim for a steady 60
   frames a second, and write down the worst ten seconds.
2. **The marker flips at stairs.** In A Boat of Your Own, at the
   lookout, it swaps between the stair's foot and its top about once a
   second, so a player who follows it never climbs. The lighthouse path
   does the same. *Check:* a walker that only heads for the marker
   reaches the lookout within 60 s and the lighthouse door without one
   swap back.
3. **The marker points through walls.** The first one of the game runs
   through Nana Koa's hut; others run through a Stiltwick hut and Maw's
   wall. After a riser, the tracker still says to ride it up when Kit is
   already at the surface. *Check:* the same walker passes each spot
   with no stop over 3 s, and the riser line clears within 1 s of
   surfacing.
4. **Port Barnacle's harbour holds the boat.** The whistled Sandpiper
   floats below a kerb or inside the breakwater, the tracker says 21 m
   by the stairs when she is 9 m ahead, and her marker then pins her
   against the wall. Bring her to a clear berth outside the wall and
   point at her. *Check:* whistle from ten spots on the quay and harbour
   floor. Each time Kit boards within 20 s without a jump, and holding
   the stick at the next marker clears the harbour within 30 s. At low
   tide the Board prompt also shows from under the hull.
5. **The camera ends up inside bosses.** Old Hunger is the worst: in
   portrait the frame is often one flat wall of blue or pink. Then
   Captain Scuttle's deck, Cindermaw, the Pearl Warden, and planks at
   the lens with Rustjaw. *Check:* film each fight in portrait and
   landscape; no frame has the lens inside a body, a hull or a sail.
6. **Old Hunger's flood phase doesn't explain itself.** Nothing says his
   tentacles are the target, every death gives the same roll tip, and a
   retry starts without the food you used. State the trick in the
   tracker for that phase, make the death tip name what killed you, and
   refill three meals at the checkpoint. *Check:* a tester who has never
   seen the fight names the target within 20 s, and every retry starts
   with at least three meals.
7. **The tide clock stops at 0:16** during the boss step of Low Tide at
   the Marigold, so Race the Tide has no race. *Check:* the clock
   reaches zero and the sea comes in, with a safe way out, whether or
   not Rustjaw is beaten.
8. **A boss cancels the happening you were in.** Raids and events vanish
   when a boss starts nearby. *Check:* the event pauses, comes back
   after the fight with the time it had left, and still pays or fails.
9. **Boss text overlaps in portrait.** An echo boss writes its title
   over its own health bar, and the purse sits under the boss's name.
   *Check:* at 402x874, no two pieces of text touch in any boss or echo
   fight.
10. **Two things in plain sight look unfinished.** The event beacon is a
    pale column with a hard edge that can fill a third of the screen;
    give it a soft edge and fade it out within 15 m. The loading picture
    is older, faceted art with another planet and other clouds; replace
    it with today's camp shore. *Check:* both, beside a frame of the
    game, look drawn by one hand.
11. **Bare faces up close.** The camp cliff, the ground under the
    lookout, the thick steps, and the seabed between landmarks go blank
    near the lens; the dotted fade on leaves and rocks breaks the clean
    line. *Check:* a full turn at 2 m from each shows ink lines, growth
    or props in every frame, and no swim along the sea floor or down the
    dive goes 30 m without something to look at.
12. **Kit wedges between the camp hut and the rock behind it.** *Check:*
    20 tries from every side; he always walks out within 2 s.
13. **Levels run ahead and are never explained.** Players were level 6
    on the second quest and three levels over by the lamp. Taper what
    weaker foes teach, show a giver's level beside the quest mark, and
    explain the bar colours once, at the first foe that isn't an even
    match. *Check:* a player who joins every happening on the way starts
    each main quest at most one level over it.
14. **Small dead ends.** The race has no arrow to the next ring. A row
    in the sell list only works on its small price; make the whole row
    work, and let food be bought five at a time. After the ending the
    log points at nothing; list the echoes, bounties and finds still
    open. Whale Song may still have no whale to see. *Check:* do each
    one once by touch.
15. **Nobody has seen one whole run.** *Check:* on the build that ships,
    one fresh save goes from the storm to the end card in one piece, by
    touch, with no edited save and no debug move, and beats Old Hunger.
    Then one on the real phone.

## Five borrows

### 1. Every big fight has its own camera, and bodies are solid

**Lifts:** P4 6 → 7, G4 7 → 8, M7 7 → 8. It also protects W5 and M12.

**Build:**

- Give each of the six story bosses its own framing, set for portrait
  first. The camera backs off and rises until Kit's whole body and the
  part of the boss that is about to strike are both in view. It eases
  there in about half a second and never snaps.
- Old Hunger gets a wide framing for each of his three phases. On
  Scuttle's deck, sails, rails and masts between the lens and Kit fade
  cleanly to an ink outline.
- When the lens meets a wall it slides in along the way it is looking,
  and stops before it goes through. If there is no room, it looks over
  Kit's shoulder and never fills the screen with one surface.
- Bodies keep their distance: no foe stands inside Kit, and big foes
  push him aside.
- Things you hit move. Crates, buoys, barrels, nets and lanterns tip,
  roll or float: at least 30 of them, spread over the camp, the
  Marigold, the Gull's deck and Port Barnacle's quay.
- On the Gull's deck, no two hits land within 0.6 s of each other, and
  the opening gang-up starts with two pirates.

**How to check:** film each boss for three minutes in portrait. Kit and
the striking part are both in frame for 95 % of wind-ups. The lens is
inside something solid for zero frames in a 15-minute run and in all six
fights. With the floor warnings off, a tester dodges half of Old
Hunger's blows by watching his body.

**Source:** outside bar, since no zone passes 6 on P4. The Legend of
Zelda: Breath of the Wild, as the catalogue sets it out: the camera
pulls in and never clips through, things you hit move, nothing you walk
on snags. Our own gap is in the review's P4, G4 and M7 notes ("Inside
Old Hunger the portrait frame is often one flat blue or pink wall").

### 2. A guide you can follow with your eyes shut

**Lifts:** W10 5 → 7 and U9 6 → 8, with fixes 2 to 4. It also protects
W1.

**Build:**

- The marker only ever stands on ground, water or a rope Kit can reach
  from where he is, in a line he can walk, swim or sail without meeting
  a wall.
- A journey is a chain of named legs: "Up the lookout stair", "Along the
  quay to the Sandpiper", "Down the Trench chain". One leg shows at a
  time. It changes when Kit gets there, and never changes back unless he
  strays 15 m.
- Each leg ends on something you can see from its start. Where there
  isn't one, build it: a lantern post, a painted oar, a pennant or a
  gull on a pole. About 20 to 30 new signs should do for the thirteen
  quests.
- The marker and the minimap show a small up or down tick when the goal
  is more than 4 m above or below Kit.
- Any lip up to half a metre, on stair, kerb or dock, is walked, not
  jumped.
- If Kit gets no nearer for 20 s, the guide draws a short trail of foam
  or glowing specks along the next 20 m, then lets it fade.

**How to check:** a walker that knows nothing but the marker plays all
thirteen quests' journeys on foot, by boat and by manta. It never stops
for more than 5 s, no leg swaps back, and every leg's end can be seen
from its start. Then one new player reaches the lookout and Port
Barnacle's boat without asking the way.

**Source:** outside bar, since no zone passes 6 on W10. The Wind Waker's
rule of a landmark always in view, and no snag on a marked route. The
named legs follow Sky Reach R2, whose waypoint "names each leg … and
points at single bridges, stairs and vents, never across empty air" (its
W10 note; still `sky-reach-clean-room/docs/media/hud/explore-p.jpg`).

### 3. One voice at a time on the screen

**Lifts:** U3 6 → 7, U11 7 → 8, P2 7 → 8 (with fixes 9 and 10).

**Build:**

- On a quiet walk the phone shows five things only: the menu, the
  sea-chart minimap, one line of what to do next, the marker and the
  thumb buttons.
- That one line is a slot. A happening takes it over while Kit is in it,
  a boss takes it over from the happening, and the quest comes back
  after. They never stack.
- There is one place for short notices. Each stays about 2.5 s, one at a
  time. Loot from one fight adds up into one line, such as "3 shells, 40
  sand dollars". Nothing but danger shows during a boss.
- A new hint waits for the spoken line to finish, and a spoken line
  shortens the notice before it. Chat stays behind its badge in a fight.
- No hint sits under a thumb button, and no notice under the stick, in
  portrait or landscape.

**How to check:** capture twelve moments in portrait and landscape:
quiet walk, crab fight, raid, race, boss, echo, sail, dive, manta, aim,
talk, shop. No capture has two notices at once or text on text. The
middle of the screen holds only prompts, damage numbers, the marker and
the crosshair. In the first 15 minutes no hint shows in the same second
as a spoken line starts.

**Source:** Mossgate R3, best on U3 at 7: "At rest only the book,
tracker, minimap and thumbs … an event can take over the next-step slot"
(its U3 note; still
`mossgate-clean-room/docs/media/hud/exploring-p.jpg`).

### 4. Ring the bell at Halo Atoll, and something worth the money

**Lifts:** W6 7 → 8, M5 7 → 8. It also feeds M3 and M11.

**Build:**

- **The ring.** Once The Ray in the Net is done, the bell on Halo
  Atoll's islet can be rung for a fight. The lagoon drains and leaves a
  bowl of wet sand. Six waves come, each mixing two kinds of foe that
  need different answers, with an elite in the third and sixth. After
  every wave the sea takes back some of the sand, so the last is fought
  in a small dry patch with the water round it.
- Three tides to choose at the bell: one for the level you first get
  there, one about level 12, one at level 20. The level 20 tide goes on
  until you fall, with medals at 3, 10 and 15 waves. You can walk out
  between waves with what you have won, and no raid, story scene or
  happening may break in.
- **Notices to pick.** The bounty board keeps its joke titles and adds
  three jobs, new each dawn, with a second board in Port Barnacle and a
  third in Lanternroot. One is a hunt with a condition (bat three bombs
  back, finish a golem with a heavy). One is at sea or in the Dry Deep.
  One needs no fight at all (a race time, a cache, a vista). One extra
  job a day follows the real calendar. They pay sand dollars and
  materials, and little experience.
- **Something to save for.** At Emberroot Forge, Brakka tempers each
  weapon in five steps for sand dollars and named scraps that are only
  sold today; each step can be seen on the weapon. In Port Barnacle, the
  boatwright paints hull and sail and carves figureheads, and a tailor
  sells four outfits that Kit also wears in the story scenes. In all,
  over 12,000 sand dollars' worth.

**How to check:** all three tides are entered, lost, left and won by
touch; the first takes four to six minutes. Nine job cards show across
three boards at one dawn, all of them different, and at least six of the
nine can't be finished by ordinary kills on the story's path. A save
fresh from the ending, with about 5,700 sand dollars, can afford less
than half of what is for sale. At levels 5, 10 and 15 there is always
one wanted thing about ten minutes of play away.

**Source:** Cratefall R3, best on W6 at 8: "Each activity has its own
rule", with a sealed court of waves, board jobs by count, and an endless
shift with medals at 3, 10 and 15 waves (`after-hours-long-shift-p.jpg`
and `contracts-p.jpg` in
`showcase-zone-clean-room/docs/media/features/`). The money sink follows
Mossgate R3's M5 note: 65 coins and five named scraps for +12 % damage,
"an upgrade worth buying"
(`mossgate-clean-room/docs/media/hud/shop-kiln-p.jpg`).

### 5. A port that keeps hours, and talk worth overhearing

**Lifts:** M1 7 → 8, A7 7 → 8, W8 7 → 8.

**Build:**

- Twelve named people in Port Barnacle, and four each in the camp,
  Stiltwick and Lanternroot, keep a day with at least three stops: open
  the stall, haul nets, mend a sail, light the lamps at dusk, end up at
  the Soggy Biscuit. Each stop has work for the hands, and you can see
  them walk between stops. Quest givers stay near their posts, so nobody
  has to be hunted for.
- They notice things. A raid sends them indoors and brings two out with
  boathooks. They cheer when it is won, look up when the tide bell
  rings, and mention the last boss you beat.
- Each of them knows one true rumour. It names a real place ("Something
  blinks under Turtle Rock when the tide's right out"), the log keeps
  it, and the spot is there. A rumoured find pays twice: what is in it,
  and a job on the board. Write 24 rumours, spread over both layers.
- Move or add finds so that every main quest passes at least two in
  plain sight, within 20 m of the way, with a glint you can see from 30
  m. The first bottle from Marin lies on the beach where Kit washes up.
- Taking in a vista moves the camera: a slow three-second sweep, with no
  rock in the way.
- The adventurers' talk grows until no line comes twice in 30 minutes,
  and half of it is about something that just happened.

**How to check:** stand on the quay for two minutes at dawn, noon, dusk
and night. Each time at least four people walk somewhere and three work
with their hands, and no two of the four scenes match. A plain story
run, never leaving the marked way, ends with at least ten finds on the
Finds page, where today it ends with none. A tester follows three
rumours from the log to the find without a debug move.

**Source:** Signal Dunes R2 for the rounds: "Named adventurers and
vendors walk jobs between the well, gates and camps" (M1 note, 7;
`signal-dunes-clean-room/docs/media/features/market-life-p.jpg`). Pine
Hollow R2, best on W8 at 8, for the rumours: one names a real place, the
journal keeps it, and the find "paid twice" (W8 note;
`pine-hollow-clean-room/docs/media/hud/journal-p.jpg` and
`hunting-board-p.jpg`). No zone passes 7 on M1 or A7, so the last point
there is the room's own to win.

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

- M2, U2 and P7 rise from fixes 13, 10 and 15, not from a borrow.
- **P5 rests on the phone.** If the crash fix isn't proven on a real
  iPhone, P5 stays at 4, P ends at 7.00 and the overall at 7.88.
- P3 stays at 7: fix 11 mends the named spots, but nobody has turned
  round in every place.

**What takes it past 8.** Each P row is worth 0.03 overall, so P3 and P4
at 8 would bring it to 8.02. That needs a full turn at close range in
all 37 places, and bodies that never clip outside the boss fights too.
After that, the phone decides: P6 and U4 have no score yet. A steady 60
on Jake's phone adds to the room's weakest category; a hot, stuttering
one pulls it down.

## The last brief, item by item

Judged from the new review and the room's notes, not from new play.

| Last round                            | Now                                |
|---------------------------------------|------------------------------------|
| Fix 1, Trench route                   | Closed; the dive is long and empty |
| Fix 2, Throne sockets                 | Closed; the story was finished     |
| Fix 3, Dark Lamp and Fitch            | Open: the path's marker flips      |
| Fix 4, tracker names the live step    | Partly open: fixes 2 to 4          |
| Fix 5, food and a fair last boss      | Open: fixes 6 and 15               |
| Fix 6, hits on a seated or far hero   | Not reported; confirm              |
| Fix 7, Old Pincer                     | Closed; a fair gate, but slow      |
| Fix 8, one or two attackers           | Open only on Scuttle's deck        |
| Fix 9, the Sandpiper freeing herself  | Open in Port Barnacle's harbour    |
| Fix 10, steps and docks without jumps | Partly open: the harbour kerb      |
| Borrow 1, bosses you answer           | Closed, bar the food between tries |
| Borrow 2, hits with weight            | Closed; bosses still barely flinch |
| Borrow 3, a camera that pulls in      | Open: borrow 1                     |
| Borrow 4, the Dry Deep lit and filled | Closed; the seabed above is thin   |
| Borrow 5, starts, stops and hand-ins  | Partly open: slopes and work idles |

## Not this round

- New islands, main quests or bosses: depth and story already score 9.
- Feet that skate uphill and the weightless turn on the spot (A2).
- A flinch for bosses on ordinary hits (A3).
- More bodies for common pirates and port folk (A4, A6).
- Typed chat, and choosing your own hotbar keys on desktop (U5, U10).
- Bigger desktop text on the map, purse and tracker (U5).
- Telling crowded minimap dots apart, and its low contrast (U6).
- How to get between the map's three layers (U7).
- Skimmer hidden under the surface line, and few land animals (A8).
- The view turning by itself with a mouse was mended after the review;
  the first right-click on desktop still only takes the mouse (M9).
- The sound: nobody has listened yet, and that is Jake's call (M10).

```json
{"room": "Driftwood Isle", "slug": "driftwood", "author": "opus",
 "review_sha": "a7e9b133dcec0460ba436767edca9a2940c8e2d3",
 "fix_first": [
  "The iPhone crash or reload, checked on a real phone",
  "The marker that flips at the lookout and lighthouse stairs",
  "Markers through walls, and the riser line",
  "Port Barnacle's harbour and the whistled boat",
  "The camera inside bosses",
  "Old Hunger's flood phase, its tip and the food on a retry",
  "The tide clock frozen at 0:16",
  "Bosses that cancel a happening",
  "Boss text overlaps in portrait",
  "The hard-edged beacon and the old loading picture",
  "Bare faces up close and the thin seabed",
  "The wedge behind the camp hut",
  "Levels that run ahead, and unexplained colours",
  "Small dead ends: race arrow, sell row, log after the ending, whale",
  "One whole run on the build that ships"],
 "borrows": [
  {"title": "Every big fight has its own camera, and bodies are solid",
   "criteria": ["P4", "G4", "M7"], "source": "outside"},
  {"title": "A guide you can follow with your eyes shut",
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
