# Round-1 brief: Mossgate

> Written by: Claude (Opus 5.5, merger). Drafts by Claude (Opus 5.5)
> and Codex (GPT 6.2 sol), each blind.

- **Room:** Mossgate Hollow (`mossgate`,
  `~/projects/game-demos/mossgate-clean-room`)
- **Review:** `cleanroom-mossgate/REVIEW.md`, at SHA
  `3fa7f64919a847b1077499d4aa4972a02abca252` (the room is unchanged
  since; later commits are media and docs)
- **Catalogue:** `CATALOGUE.md` as rebuilt from each zone's newest
  round (Brasscap R2, Cratefall R3)
- **Author:** merged (from `opus.md` and `codex.md`)
- **Date:** 2026-12-03

| Category                | Score | ? |
|-------------------------|------:|--:|
| G Graphics              |  5.67 | 0 |
| W Zone, content, world  |  6.17 | 0 |
| M Good and fun MMO      |  6.33 | 0 |
| A Animated and detailed |  6.12 | 0 |
| U UI and HUD            |  5.10 | 1 |
| P Polished, no slop     |  5.17 | 1 |
| **Overall**             |  5.76 | 2 |

**Weakest categories:** U (5.10), P (5.17) and G (5.67); every
category is under 7. The low rows: U2 (0), W10, M1, U3 and U10 (4),
then G2, G4, W5, W6, A7, U11 and P1 to P4, P7 (5).

**Best, to keep:** the lamplighter pillar (lit fires wake the ground,
the staff's flame is a timer, First Light teaches it in four minutes);
a meadow of different toys (barrel, butts, boar, shrine spirit,
Thornring); the warm writing and finished parchment windows.

## 1. Fix first

Everything here is broken or missing today. Do all of it before the
borrows, and confirm each is still broken before fixing it.

1. **Cover the cold boot.** There is no loading screen (a blank page,
   a flat sky), and every boot shows the terrain and the pond from
   below before the title settles. Build a loading screen worth
   looking at: a painted view of the Hollow at first light, the
   zone's name, one line of the Hollow's lore, a practical tip that
   changes each load, and progress by part (the land, the folk, the
   creatures, the fires) that advances with real readiness. It stays
   until the title camera can draw its intended view, then fades into
   the title in about half a second. *Check:* a normal and a slowed
   cold boot in portrait, landscape and desktop: the loading screen
   from first paint, then the upright title, with no blank, sky-only
   or underside frame between (step the first two seconds frame by
   frame); three loads show three tips; Start and Continue each work
   with one tap.
2. **Point every waypoint at the current objective, by a walkable
   route.** The Meadow Wakes points at the South Gate, about 200 m off
   in the level 16-18 Barrow Downs, not at the meadow braziers; First
   Light's first arrow leads to the pond brazier before Wren, and into
   the yard wall rather than through the gate; an area goal points at
   the middle of the pond, not its brazier. *Check:* from a fresh save,
   follow the marker from the spawn to Wren, then to each open
   objective of the first three chapters in turn: the arrow and the
   map pin sit on a brazier or a person inside the chapter's own
   country, move on as each is done, and walking straight at the arrow
   never meets a wall.
3. **Get the Ford Brazier and the Millrace out of Old Gulper's reach.**
   The Ford Brazier, a level-1 objective, sits on an awkward ledge
   inside the leash of a level-10 elite, who kills a level-1 hero on
   the way in. The Millrace's gold finish drops a level-3 rider into
   the same elite, its medal card and his title draw on top of each
   other, and the bank out takes over a minute with no way back in
   sight. Put the brazier and its respawn on a dry path outside the
   leash, land the barrel in a pool away from any elite, and give a
   player who wants Gulper a separate, readable approach. *Check:* a
   level-1 hero lights every fire the chapter asks for and respawns at
   the Ford with Gulper never turning to them; finishing the Millrace
   at gold, silver and bronze on a level-3 save, no foe above level 5
   is within 40 m of the landing, the result card is alone on screen,
   and the mill path is regained on foot in under 30 s.
4. **No snag on a marked route, and a way out of every drop.** A
   straight walk stops dead on the Hollow yard wall, Fennick's props
   on the east road, the bank under the Archery Green and the cliff
   under the Ford Brazier; the Long Stair's top pitch is 51°; the
   ravine below the weir and the ford cost over a minute with no way
   back in sight. Open gaps or ramps at those four places, re-cut the
   Long Stair to 35° or less (or give it steps and landings), and give
   every place a player can drop into (the pool below the weir, the
   ford ravine, the quarry pit, the barrow cutting) a visible way out
   (steps, roots, a rope, a ramp) within 30 m of the landing. In talk,
   the hero stops at arm's length and never stands inside the
   speaker. *Check:* walk the yard exit, the east road, the Green
   approach and the Long Stair both ways with ordinary movement: no
   stall over 1 s. From each drop, back on a road within 30 s by hand.
   Talk to Wren twice: the bodies never intersect.
5. **Keep activity readouts apart.** In portrait the toasts run into
   the tracker, the archery clock and the tracker overlap by about 60
   x 61 px, and the Millrace result overlaps the elite's title; in
   landscape the extra fire button covers part of the tracker.
   *Check:* reproduce each state at 402 x 874 and 874 x 402 and
   measure: no two boxes intersect; a snuffer raid reports each
   changed fire once.
6. **Open the bounty board.** The board by the gate gives no prompt,
   even with wanted rewards waiting, and nothing opens the bounty
   window. *Check:* walk up, open it from its prompt, track a hunt and
   see progress after a kill; claim a finished elite bounty, see the
   acorns and the title or trophy update, and reopen it after Continue
   to see the claim kept and not payable twice.
7. **Make the stable and the root lift work.** Bryony's "Visit the
   stable" loops back to her greeting and Burdock's "Ride the root
   lift" does nothing. *Check:* the stable offers the loaner boar (and
   the owned boar once won over), and the loaner reaches the first
   Boar Run pennant; the lift carries you between the Lantern Market
   and the Hollow, stepping off on safe ground; both work again after
   walking away and back.
8. **Make Lamp Oil relight the flame.** It is used up but never
   relights, though it says "re-lights your flame anywhere". *Check:*
   let the flame go out away from any fire and use one bottle: the
   stack drops by one, the flame and its timer return, and the next
   brazier takes that flame.
9. **Put the finale in order, and end on a card.** Lighting the Cold
   Hearth plays "Morning, all the way down" while Old Hush still has
   most of his health, and there is no zone-complete card, only a
   chapter line and an epilogue talk. Play the banner once, when Old
   Hush falls; after the hand-in, show one zone-complete card with
   level, time played, fires lit, places found, course medals and
   keepsakes, from the save. *Check:* light the hearth with Old Hush
   alive, then die and return: nothing celebrates and the quest still
   asks for him; beat him: the banner, then the card, each once; the
   card can be seen again from the journal, and Continue keeps the
   cleared state.
10. **Restore the desktop aim toggle.** Right-click is the heavy attack
    and charge, not first-person aim. *Check:* with the bow and the
    sling, right-click and release stays in first person with the
    reticle, a second click returns to third person, switching to
    melee returns too; heavy works from its own key, and its key badge
    and Controls entry match.
11. **Let the staff reach a wisp.** Marsh wisps float outside melee
    reach with no lock or assist. Give wisps a visible dip into reach
    after they attack, and let a staff swing at a wisp within real
    reach lift to meet it. *Check:* at the intended level, bait a
    wisp's attack, dodge and land a staff hit in the dip, three times
    on ordinary ground; the assist never pulls toward a foe beyond the
    staff's reach.

## 2. Five borrows

### Borrow 1: A camera that frames the hero, the foe and the speaker

Lifts G4 5 → 6, M7 6 → 7, A3 6 → 7, A5 6 → 7, P3 5 → 6, P4 5 → 6
(with fix 4), A7 (with borrow 2).

**Build:** Today the portrait camera sits so close that the hero's hood
fills the middle and hides whoever you talk to or fight; it tucks into
walls, roofs and trunks on ordinary routes; hits land from off screen
with no warning; and small foes all wind up, flinch and die alike.

- **Follow camera.** Pull the boom back and up until, in portrait, the
  hero stands in the lower third and is no taller than about a fifth
  of the screen, with the road and the next landmark above; offset
  enough to see a small foe's feet and the staff's swing. Landscape
  and desktop keep the same framing, scaled. Free orbit stays outside
  fights.
- **Fights.** The camera eases (never snaps) so the hero and the foe
  you are hitting are both in frame and the foe is never behind the
  hood. A foe winding up on you from outside the view shows an ember
  mark at that screen edge, pointing at it, at least 0.6 s before the
  blow lands. Count every foe releasing an attack, ranged ones too,
  against a limit of two attackers in ordinary fights.
- **Read the blow.** Mosslings crouch before they leap and wisps dip
  and flare before they lunge; both show a readable recovery after.
  A staff hit holds a brief contact pause and knocks the foe back in
  the hit's direction, in place of the full-body red flash. A mossling
  and a wisp each die their own way.
- **Talk.** When you talk to anyone the camera moves to a close-up
  over the hero's shoulder: the speaker's face and hands in the upper
  half, the words below. Leaving returns to the follow camera in under
  half a second.
- **Collision.** The camera pulls in front of walls, roofs, trunks and
  cliff faces rather than passing through them, and thin things
  between it and the hero (a trunk, a lamp post) fade out instead of
  filling the screen.

*Check:* a fixed board of eight portrait frames (the yard wall at the
gate, the inn porch, the Ford respawn, the Archery Green bank, a
thicket trunk, a Lantern Market stall, a talk with Wren, Old Hush's
first exchange): no frame has the camera inside anything, each talk
shows the speaker's face, each fight shows hero and foe together. In a
pack fight with two foes placed behind the hero, the blows landed from
out of view and the edge marks shown before them are equal in number.
Run a mossling pack and a mixed marsh fight once with light attacks
only and once with dodges and punishes: the second takes fewer hits.
With damage numbers hidden, a viewer tells the two deaths apart.

**Source:** The outside bar for G4 and P4 (catalogue: the play camera
never inside a wall or porch, a fight keeps foe and hero in frame, a
spring arm that pulls in rather than clipping). Cratefall R3 for the
pieces that exist in a room: its M7 note ("a red edge arc warns of
off-screen hits"; at most two outdoor attackers, never more than one
measured at level 1), its A5 note (the mite's gather and leap, a
recovery window, deaths that break apart), and its seven-case framing
sheet at
`~/projects/game-demos/showcase-zone-clean-room/docs/media/alignment/camera-framing-after.jpg`.
Brasscap R2's A3 note (impacts hold a short beat) and A7 note (turns
and hand gestures read "once the talk camera pulls in").

### Borrow 2: Travellers on the roads, folk on their rounds, word in the Hollow

Lifts M1 4 → 6, M4 6 → 7, U10 4 → 6, A7 5 → 6, M3 6 → 7 (with fixes
6 and 7), U5 (with borrow 3).

**Build:** The Hollow's roads run on to the rest of the world, but
nobody else comes down them, its folk stand on one spot all day, and
there is no talk beyond conversations.

- **Travellers.** At least eight named travellers in the zone at once:
  other lamplighters, pilgrims and drovers, each with a name, a level,
  a light-hearted title over their head ("Mostly Dry", "Friend to
  Boars") and a look of their own (hood colour, hat, staff or bow).
  They come in by the gate roads, head for the country that fits their
  level, fight its foes, light their own lanterns, rest at the Kettle
  and Wick and leave again. They never join your fights, take your
  kills or loot, or touch your braziers. At least two are in sight in
  the Hollow or on the meadow road in the first five minutes.
- **They turn up.** When rain comes to the shrine, snuffers put a fire
  out, the Thornring closes or the Walking Hill passes, one or two
  travellers in that country arrive within a minute and say so; after
  a snuffer raid one walks to the fire that went out.
- **Word in the Hollow.** A chat icon with a count badge in a corner;
  an unread badge marks a line addressed to you. It opens to tabs
  (All, Hollow, Trade, System) with lines from travellers about what
  is going on, naming the real place (a raid at the Stile, a rare seen
  on the bog), and quick replies and emotes (a wave, "Morning!",
  "Thanks!", "Where did it go out?"). You cannot type. The traveller
  you answer replies within a few seconds. Out in the hills, about one
  line every 30 to 90 s; loot and level lines go to System, not the
  toast lane. On desktop it is a small dock, bottom left, that folds
  back to the icon. Buying and selling stay in Marigold's two tabs.
- **Folk on their rounds.** At least four of the Hollow's named folk
  walk a round of two to four stops over the day (Bryony feeding the
  boars and checking the stable latch, Wren going round the yard lamps
  at dusk and lighting each by hand, a neighbour carrying water from
  the pond to the inn), each with an idle and a speaking gesture that
  fit the work, plus three or four folk and soot sprites who give no
  quests doing small jobs. A quest giver keeps one post through their
  working hours, their map pin follows them, and they stop, face you
  for the talk, then finish their task.

*Check:* a 15-minute walk from a fresh save sees at least six named
travellers, receives at least ten chat lines, gets an answer from the
same traveller to every quick reply, and sees one traveller go to a
fire a snuffer put out. Five minutes watched from the yard without
input sees four folk at two different stops; at dusk the yard lamps
are lit by a person walking between them. Opening the drawer clears
the badge.

**Source:** Cratefall R3, the only room with M1 at 7: "Simulated
adventurers chat about what is happening, turn up at the supply drop
by name ... and answer quick replies"; its U10 note (a chat icon with
a count badge, channels, quick replies and emotes) and U5 note (a chat
window with tabs on desktop). Media:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/features/adventurers-p.jpg`
(a named level-4 adventurer with a title; they "never join the
player's party or touch their fights or loot") and
`features/zone-chat-p.jpg` (five tabs, four quick replies and emotes).
Folk rounds come from the A7 outside bar (NPCs on routines, an idle
and a talk loop each, ambient townsfolk who are not givers); its
weakness, "no NPC routines were seen", is why Cratefall is not the
source for that half. Brasscap R2's M1 and A7 notes show townsfolk
crossing the street on routines.

### Borrow 3: A HUD that rests

Lifts U3 4 → 6, U11 5 → 7, U5 6 → 7 (with borrow 2), P2 5 → 6 (U4's
measured layout too; it stays unscored until a real phone).

**Build:** Today health, XP, acorns, five menu buttons, the minimap
and the tracker all stay up on a quiet walk; toasts stack two or three
deep with repeats; a course clock is a separate readout; and the
desktop log keeps the opening instruction for good.

- **At rest** (no foe within about 20 m, full health): only the
  minimap, the tracked step as one chip under it, the waypoint, one
  menu button and the thumb buttons. Health and the target come up
  when a fight starts or health is below full and fade 4 s after; XP
  and acorns show for 2.5 s when they change, and in a shop. The five
  menu buttons fold into one. The flame timer shows only while you
  carry a flame.
- **One chip, one notice lane.** A course or archery clock takes over
  the tracker chip and gives it back when the course ends. One toast
  at a time, 2.5 s each, queued; repeats merge into one line with a
  count ("Snuffers put out 3 fires"); older lines go to the event log.
  A course result, a level-up and an elite's name never draw at once:
  the result goes first at the finish, the later one waits its turn.
- **The middle is the game's.** Between 30 % and 70 % of the width
  and 22 % and 75 % of the height, nothing but prompts, damage
  numbers, the reticle and the waypoint.
- **Thumbs that never move.** Near-fire, riding, aiming and talk
  actions share fixed right-thumb positions within each orientation;
  at most seven touch buttons in a fight, the primary about 18 % of
  the landscape screen's height, every other at least 44 pt; less-used
  actions go in the menu.
- **Desktop.** The key bar gets readable labels, a target frame shows
  in a fight, the tracker sits in the right column, and the chat dock
  folds to its icon.
- **Hints once.** A short list of first-time tips (moving and looking,
  your flame and its timer, refuelling at a fire, dodging, drawing a
  ranged weapon, mounting the boar, catching thistledown, the map),
  each shown once, the first time it matters, in words for the device
  in hand (taps on a phone, keys on desktop), then kept in Controls.
  The desktop log drops the opening instruction once Wren is found.

*Check:* in portrait, landscape and desktop, capture eight states
(rest, a pack fight, an elite, a course clock, the archery butts, the
barrel's finish, riding, a talk) and measure every HUD box: no two
overlap, the rest frame holds no more than five elements, and the
thumb buttons sit in the same place in every state of one
orientation. Trigger two alerts during a course: one toast at a time,
the clock still readable. In a 15-minute fresh run, log every toast
and tip: never two toasts on screen together, no tip shown twice, and
none again after Continue.

**Source:** The outside bar for U3 (Jake's HUD rulings: nothing
permanent and busy, one chip an activity takes over, one toast slot
for 2.5 s, HP only in combat, right-thumb buttons that never move;
Genshin and Where Winds Meet for how little shows at rest). Cratefall
R3 is the closest room: its U3 note ("HP is hidden until a fight
brings the target"), its U4 note (a landscape primary at about 18 %
of height, other buttons 44 to 50 px), its U5 note (hotbar with key
badges, tracker on the right, chat with tabs) and its U11 note ("each
tip ... appeared once, near the action that needed it, in player
terms"; six tips). Media:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/alignment/hud-budget-portrait.jpg`.

### Borrow 4: Every country its own ground, and roads that lead

Lifts G1 6 → 7, G2 5 → 6, G5 6 → 7, P1 5 → 6, P3 (with borrow 1),
W10 5 → 6 (after fixes 3 and 4), U7 6 → 7.

**Build:** Today the surface countries share one green and one grass,
lit ground goes a flat acid lime, and between the dressed places the
view is bare slope with round trees; walls, the Thornring's stones and
the quarry steps are plain blocks; a fork gives no hint which way to
go or how dangerous it is.

- **Six grounds.** Give each surface country its own ground colour,
  grass, tree shapes, small props and light, so a portrait frame of
  bare ground tells you where you are:
  - Dewfall Meadow (1-3): dewy gold-green grass, buttercups and
    clover, hay ricks and hurdles, birches and lone oaks, warm low sun.
  - Oldoak Thicket (4-6): a dark moss floor, bracken and ferns, fallen
    logs with shelf fungus, huge crowns, dappled blue-green shade.
  - Sedgemere Bog (7-9): olive and peat-brown, reeds and cotton grass,
    peat stacks, plank walks, dead snags, dark wet stone, low fog.
  - Giant's Quarry (10-12): pale cut stone, screes of rubble, chisel
    marks, hoists and spoil carts, moss only in the cracks.
  - Hob's Crag (13-15): heather purple and lichen grey, wind-bent
    thorns, cairns, a cold bright sky.
  - Barrow Downs (16-18): short pale turf and straw, standing stones,
    long mounds, silver-grey light low on the horizon.
- **The waking keeps the dawn.** A woken country warms toward its own
  colours with dew and opening flowers, never one lime; an asleep one
  is cool blue-grey mist with depth, not a beige wash.
- **Dress the walk.** Along every road, a dressed group of at least
  three things with a purpose (a shepherd's hut, a wayside shrine, a
  peat stack and spade, a fallen cart, a cairn with a lantern) every
  40 to 60 m, and at least three tree shapes per country, two of them
  seen in no neighbour. Carry each country's dressing onto the view
  beyond the road, so the silhouettes change as you cross over.
- **No plain blocks.** Yard walls become dry-stone with capstones and
  moss; the Thornring's stones become weathered menhirs with lichen
  and carving; the quarry steps get cut edges and wear; bare banded
  cliffs get ledges, roots and ivy. Dress the yard wall and the Ford
  bank from path height as well as from above.
- **Roads that lead.** At every fork, one landmark you can see from
  the fork (a gate lantern, the mill wheel, the Green's pennants) and
  a fingerpost naming where each way goes and its levels ("Sedgemere
  Bog, 7-9"). Drops of 4 m or more beside a road get a dry-stone
  wall, a hedge or a fence that reads from boar-back height. On the
  parchment map, label each surface country with its name and level
  band, and draw a dotted route to the tracked step through the same
  landmarks.

*Check:* (a) six frames, one per country, same hour and lens, cropped
to ground only and shuffled: a person matches all six to their
country. (b) Walk the pond-to-Stile lane, the Ford and Millrace
return, and the climb to the Archery Green, by day and at dusk, a
frame every 20 m: no frame shows only bare slope and trees, and at
each junction a player can name the next landmark and follow its
route on the map. (c) A close 360° orbit of a yard wall, a Thornring
stone, the quarry steps and a cliff face by the ford: every face shows
stone, cracks, moss or roots, none a flat colour.

**Source:** Brasscap R2 (G5, 8): "Each world reads at a glance by
shape, colour and light", and its weakness is the trap to avoid (the
mesa-top regions "share one red-orange ground"); its U7 note (a
parchment map with "a dotted route to the tracked step"). Cratefall
R3 (G2, 7): "each band carries its own dressing: pallets in Crate
Fields, containers and cranes on the docks, survey poles and plumb
rigs"; media, one frame per band:
`~/projects/game-demos/showcase-zone-clean-room/docs/media/zone/README.md`.
The fingerposts, landmarks and walled edges are the W10 outside bar
(a landmark always in view, a railed or blocked lethal edge wherever a
path runs beside it, the level band rising with distance from the
hub); Cratefall R3's M2 note adds "bands are labelled on gates and
map".

### Borrow 5: Old Hush, a fight you choose and finish

Lifts W5 6 → 7 (after fix 3), M12 6 → 7 (with fix 9), P7 6 → 7 (with
fix 9 and a fresh run).

**Build:** Today Old Hush is a proper final boss whose fire-and-cloak
idea uses the opening's mechanic, but the Cold Hearth reads as a flat
grey cave, the fight's tells and openings are hard to read on a phone,
and nobody has finished it by hand from a fresh start.

- **A deliberate entrance.** A quiet approach to the Cold Hearth with
  a rest brazier, roots framing the entrance and a clear prompt to
  enter Old Hush's ring; walking past it never starts the fight.
- **An arena that reads.** A dark flagstone floor with ash, roots and
  puddles in place of the flat plane, glowing roots and one visible
  hearth, readable at phone size.
- **Tell, answer, opening.** Signal the dark wave at least 1.4 s
  before it lands, with a clear safe lane. When the hearth catches,
  the cloak peels back into a visible opening of at least 3 s; only
  hits in the opening do full damage.
- **Two parts.** First the wave-and-flame exchange alone; then add one
  round of snuffers that visibly go for the hearth, so the fire must
  be kept as well as used.
- **The morning, then the card.** On the win, the morning spreads
  through the root hall before the epilogue, then the zone-complete
  card.

*Check:* at level 20, walk past the approach without starting the
fight, then enter. Try one exchange attacking through the cloak and
one dodging and using the flame: only the exposed opening pays full
damage. Die once on purpose and retry from the rest brazier. Then from
a fresh level-1 save, with ordinary play and no boosts, play all 13
chapters, win, read the card, and Continue from the title: the totals
match the journey and the defeat and hand-in are kept.

**Source:** Cratefall R3 (W5, 8): "taken deliberately through a
portal", "a shield broken by overloading a lit pylon, an
exposed-core window and adds", and "every killing blow on screen with
a 1.4 to 2.2 s tell". Nalati (clean room) (P7, 8): both reviewers
reached the end from a fresh level-1 save with no forged state, got
the completion card with level, tales, places and keepsakes, and
Continue restored the finished save.

## 3. Projected scores

After the fix-first list and the five borrows. Rows not listed keep
their merged score.

| Id  | Now | After | By                                     |
|-----|----:|------:|----------------------------------------|
| G1  |   6 |     7 | B4 grounds and waking; fix 1           |
| G2  |   5 |     6 | B4 dressing, no plain blocks           |
| G4  |   5 |     6 | B1 camera                              |
| G5  |   6 |     7 | B4 six grounds                         |
| W1  |   6 |     7 | fixes 2, 3                             |
| W5  |   5 |     7 | fix 3 (no elite by accident); B5       |
| W6  |   5 |     6 | fix 6 bounty board                     |
| W9  |   6 |     7 | fixes 2-4 (the troughs); B2 arrivals   |
| W10 |   4 |     6 | fixes 3, 4; B4 roads that lead         |
| M1  |   4 |     6 | B2 travellers, chat, rounds            |
| M3  |   6 |     7 | fixes 6, 7; B2 rounds                  |
| M4  |   6 |     7 | B2 chat                                |
| M7  |   6 |     7 | B1 framing, edge marks; fix 11         |
| M9  |   6 |     7 | fix 10 aim toggle                      |
| M12 |   6 |     7 | fix 9; B5                              |
| A3  |   6 |     7 | B1 contact pause, recoil, visible swing|
| A5  |   6 |     7 | B1 wind-ups and deaths; B5             |
| A7  |   5 |     6 | B2 rounds; B1 talk close-up            |
| U2  |   0 |     6 | fix 1 loading screen                   |
| U3  |   4 |     6 | B3                                     |
| U5  |   6 |     7 | B3 desktop; B2 chat dock               |
| U7  |   6 |     7 | B4 names, bands, dotted route          |
| U9  |   6 |     7 | fix 2 waypoints                        |
| U10 |   4 |     6 | B2 chat icon, badge, quick replies     |
| U11 |   5 |     7 | B3 hints once                          |
| P1  |   5 |     6 | B4 no plain blocks; fix 1              |
| P2  |   5 |     6 | B3 one lane; B4 grade                  |
| P3  |   5 |     6 | B4 dressed faces; B1 collision         |
| P4  |   5 |     6 | fix 4 snags; B1 collision              |
| P5  |   6 |     7 | fixes 1, 3 (boot frame, ravine)        |
| P7  |   5 |     7 | fix 9 card; B5 and the fresh run       |

| Category                | Now  | After |
|-------------------------|-----:|------:|
| G Graphics              | 5.67 |  6.33 |
| W Zone, content, world  | 6.17 |  6.75 |
| M Good and fun MMO      | 6.33 |  6.92 |
| A Animated and detailed | 6.12 |  6.50 |
| U UI and HUD            | 5.10 |  6.60 |
| P Polished, no slop     | 5.17 |  6.33 |
| **Overall**             | 5.76 |  6.57 |

Held back on purpose: G4 and A7 stop at 6 (no zone reaches 7 on
either); G2 stops at 6 (the caves and the quarry keep their kit
until a later pass); A6 stays 6 (the close-up shows faces but does
not remodel them); M5 stays 6 (Lamp Oil works, but late acorns still
have little to buy); W8 stays 6 (secrets still unhinted); U4 and P6
stay `?` until a real phone. P7 reaches 7 only if the fresh level-1
run to the card passes without boosts; without it, 6 (P 6.17,
overall 6.54).

## 4. Not this round

- Hinted secrets: small clues toward finds, map hints, a finds page
  with silhouettes and a count (W8).
- Side play pointed at the five chapter gates where quest-only play
  arrives a level short (M2, M6).
- A late acorn sink, rare loot and late-game shop stock (M5).
- Combat activities beyond the bounty board: camp clears with a
  payoff, rolling contracts (W6).
- The next goal on the minimap's rim, and its grey-out over the downs
  (U6).
- The hero's hood from behind, a gear doll on the character screen
  (A1, U8).
- Under-hill kin that are more than recolours (A4).
- Thicker rain, contact shadows or AO to seat props, and an art pass
  on the caves, quarry floors and dusk light (G3, G6).
- Fall damage, so the quarry jump is not the quickest way down (P4).
- A balance pass on boar times, dungeon bosses and Thornring waves.
- Player accounts, live chat and networked ghosts.
- A real-iPhone pass: touch feel, both orientations, frame rate, and
  a listening pass on the audio mix (U4, P6, M10).

## 5. Where the drafts differed

- **Roads that lead (opus borrow 5) vs Old Hush (codex borrow 3).**
  Kept Old Hush as borrow 5: W5, M12 and P7 sit in weak categories and
  the review's gap 5 asks for the Cold Hearth staged as a set piece.
  Opus's roads borrow is split: its snag removal and ways out of drops
  became fix 4 (the review names each spot under W10 and P4), its
  fingerposts and walled edges joined borrow 4.
- **Six grounds (opus borrow 4) vs meadow lanes (codex borrow 4).**
  Joined: opus's six grounds, dressing cadence and no plain blocks
  (they lift G, the third-weakest category, hardest), with codex's
  landmark at each fork, map bands and dotted route, and its three
  named stretches as the check. Codex's hinted secrets (W8) went to
  Not this round, as opus had them, to keep the borrow to one job.
  Codex's W9 timing targets were dropped from it: the troughs it
  measured come from fixes 2 to 4.
- **Camera (both borrow 1).** Joined: opus's framing numbers, talk
  close-up and collision, with codex's readable wind-ups, contact
  pause, directional recoil, distinct deaths and the two-attacker
  count including ranged foes. Codex had camera collision in a
  fix-first item; it lives here. Opus's soft-target lift for wisps
  became fix 11.
- **Travellers and folk (both borrow 2).** Opus's amounts (eight or
  more named travellers, chat tabs, a line every 30 to 90 s) are kept
  as they match the source's shape; codex's resident routines with
  work gestures, the traveller who walks to a snuffed fire and the
  unread badge for a line to you are folded in. Opus's six folk on
  rounds were cut to four, plus ambient folk, nearer codex's three.
- **HUD (both borrow 3).** Joined: opus's at-rest list, one lane,
  clear middle and hints once, with codex's course clock taking the
  tracker chip, fixed thumb slots and button sizes, and the desktop
  labels and target frame.
- **Boot.** Opus split the loading screen and the upside-down frame;
  codex joined them. Joined as fix 1, with opus's frame-by-frame check.
- **Ford and Millrace.** Opus had two items, codex one; joined as
  fix 3 with opus's numbers (40 m, level 5, 30 s) and codex's separate
  approach to Gulper.
- **Activity readouts (codex fix 5).** Kept as fix 5: the overlaps
  are measured in the review's U4 notes; opus had them only inside
  its HUD borrow.
- **Wisps (codex fix 11).** Kept: the review's M7 note names it.
- **Chapter gates (inside codex fix 2).** Dropped from fix first: the
  review lists it as a gap (10), not a broken step; moved to Not this
  round.
- **Zone-complete card.** Opus put it in fix 9, codex in its Old Hush
  borrow. Kept in fix 9: the review names the missing card as part of
  P7's failure, so it is a fix, and borrow 5 builds on it.
- **Projections.** Opus 6.53, codex 6.53; recomputed for these five:
  6.57.

```json
{"room": "Mossgate", "slug": "mossgate", "author": "merged",
 "review_sha": "3fa7f64919a847b1077499d4aa4972a02abca252",
 "fix_first": ["Cover the cold boot",
               "Waypoints point at the current objective",
               "Ford Brazier and Millrace out of Old Gulper's reach",
               "No snag on a marked route, a way out of every drop",
               "Activity readouts never overlap",
               "Bounty board opens and pays",
               "Stable and root lift work",
               "Lamp Oil relights the flame",
               "Finale on Old Hush's defeat, then a zone-complete card",
               "Desktop right-click aim toggle",
               "Staff can reach a wisp"],
 "borrows": [{"title": "A camera that frames the hero, the foe and the speaker",
              "criteria": ["G4", "M7", "A3", "A5", "P3", "P4"],
              "source": "outside (G4, P4 bar); Cratefall R3; Brasscap R2"},
             {"title": "Travellers on the roads, folk on their rounds, word in the Hollow",
              "criteria": ["M1", "M4", "U10", "A7", "M3", "U5"],
              "source": "Cratefall R3; outside (A7 bar); Brasscap R2"},
             {"title": "A HUD that rests",
              "criteria": ["U3", "U11", "U5", "P2"],
              "source": "outside (U3 bar); Cratefall R3"},
             {"title": "Every country its own ground, and roads that lead",
              "criteria": ["G1", "G2", "G5", "P1", "P3", "W10", "U7"],
              "source": "Brasscap R2; Cratefall R3; outside (W10 bar)"},
             {"title": "Old Hush, a fight you choose and finish",
              "criteria": ["W5", "M12", "P7"],
              "source": "Cratefall R3; Nalati (clean room)"}],
 "projected": {"G": 6.33, "W": 6.75, "M": 6.92, "A": 6.5, "U": 6.6,
               "P": 6.33}}
```
