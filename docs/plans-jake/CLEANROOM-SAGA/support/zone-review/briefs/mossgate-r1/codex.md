# Mossgate · R1 build brief

**Author** codex · **Date** 2026-12-03

**Review SHA** `3fa7f64919a847b1077499d4aa4972a02abca252`

**Reviewed overall** 5.76/10 · **G** 5.67 · **W** 6.17 · **M** 6.33 · **A** 6.12 · **U** 5.10 · **P** 5.17

**Weakest categories** U (UI and HUD), P (polish), and G (graphics). All six are under 7. U4 and P6 are unmeasured on the phone.

## Fix first

1. **Cover the cold boot.** A blank page and flat sky give way to a flash
   of the pond from below before the title settles. Put a painted view
   of the Hollow at first light on the first loading frame, with a
   lantern that fills as the world becomes ready and one line about
   carrying a flame. Handoff only once the title camera can draw its
   intended view. Record a normal and a slowed cold boot in portrait
   and landscape. The loading art appears first, the progress advances
   with readiness, and the next image is the upright title. Start and
   Continue each work with one tap once ready.
2. **Send the player to the current objective.** First Light can send
   the player to the pond before meeting Wren, or point through the
   yard wall. The Meadow Wakes sends a level-1 player to South Gate in
   the level 16–18 Barrow Downs. From a fresh save, follow the marker
   from the spawn to Wren, then through walkable openings to each
   reachable, unlit objective in turn. Pin the actual brazier and use
   the route through the gate when it matters. On accepting The Meadow
   Wakes, the map and tracker point to eligible meadow fires and move
   on as each is lit. At the five chapter gates for levels 3, 6, 8, 12
   and 20, show the level needed alongside a reachable hunt at the
   player's level, with tracking back to the chapter once eligible.
3. **Get the Ford and Millrace out of Gulper's leash.** The Ford Brazier
   is a level-1 objective on an awkward ledge inside a level-10 elite's
   reach. A gold Millrace drops a level-3 rider into the same encounter
   and leaves a steep climb out. Put the brazier and its respawn on a
   dry path outside the leash and end the course on a safe bank. A
   level-1 walk to the fire, a respawn there, and a level-3 gold finish
   each lead to a visible, walkable exit. Start walking from the barrel
   landing and regain the mill path within 30 seconds, with no elite
   aggro. A player seeking Gulper enters his ground by a separate,
   readable approach.
4. **Clear the routes and restore the camera around obstructions.** The
   Hollow wall, Fennick's props, the Archery Green bank and the Long
   Stair catch a player following a route. Roofs, trunks and rock can
   swallow the camera, including after a Ford respawn, and talking to
   Wren can put the hero inside her. Walk the yard exit, east road,
   Green approach and Long Stair in both directions with ordinary
   movement. Give the barrow cutting a visible route to its open head
   and make the quarry spur's route down legible beside the lift and
   bucket. At the yard wall, inn, Ford respawn and Green bank, turn a
   full circle at walking distance. The camera closes in before hitting
   scenery and recovers as the view opens. Start and leave Wren's
   dialogue twice without the bodies intersecting.
5. **Make activity readouts usable.** Portrait toasts cover the
   tracker, the archery clock intersects it, and the Millrace result
   overlaps the elite display. Landscape's extra fire action covers
   part of the tracker. Reproduce those states at 402 × 874 and
   874 × 402 and check they have disjoint bounds. A snuffer incident
   reports each changed fire once, the Millrace medal and time can be
   read on landing, and the tracker and fire action are readable
   together in landscape. The minimap keeps terrain and heading
   visible on an ordinary walk into the Barrow Downs.
6. **Open the bounty board.** At the board by the Hollow gate, there is
   no prompt and no way to claim a reward. Walk up, open it from the
   prompt, track a regular hunt, and see progress after a kill. Claim a
   completed elite bounty there, see the brass acorns and the first-kill
   title or trophy update, and reopen the board after Continue to check
   the claim is recorded and cannot pay twice.
7. **Get the stable and root lift working.** Bryony's stable option
   loops back to her greeting and Burdock's lift offer does nothing.
   Take the stable option to a loaner or to the owned boar if earned.
   From the loaner, pick up the first Boar Run pennant and recover a
   missed pennant on its marked approach. At the Lantern Market, take
   Burdock's lift and step off on safe ground in the Hollow. Walk
   away, return and use both services again through their visible
   prompts.
8. **Make Lamp Oil relight.** Using it away from a brazier consumes the
   bottle and leaves the staff dark. Let the flame expire away from any
   fire, then use one bottle through the pack. One bottle leaves the
   stack, the weapon flame and its timer both return, and the next
   eligible brazier takes that flame.
9. **Put the finale in order.** Lighting the Cold Hearth plays
   “Morning, all the way down” while Old Hush is still alive. Light it
   with him alive, then die and return once. In both cases the quest
   still calls for defeating him. On a normal kill after lighting the
   hearth, the banner plays once and the hand-in becomes available.
   Continue after the hand-in and verify the cleared state persists.
10. **Restore desktop aim.** A right-click charges melee heavy instead
    of toggling ranged aim. With both bow and sling, click and release
    to stay in first person with the reticle, click again to leave it,
    and switch to melee to return to third person. Put heavy on a
    separate visible binding. Verify tap and charge with the staff and
    keep its key badge and Controls entry in sync.
11. **Give melee a reachable opening against wisps.** A staff user can
    meet marsh wisps floating outside attack reach with no useful
    assist. At the intended level, bait a wisp's attack, dodge, then
    connect with a staff hit during a clearly visible descent or
    recovery. Repeat three times on ordinary terrain with aim assist
    limited to foes within the staff's real reach.

## Five borrows

### 1. Frame the foe and show the opening

**Expected change** G4 5 → 6, M7 6 → 7, A3 6 → 7, A5 6 → 7.

**Build**

Raise and pull back the portrait camera, with the lamplighter offset
enough to see a small foe's feet and the staff's swing. Keep free orbit
outside fights and give Wren and Brindle their own clear framing in
conversation and combat respectively. In the meadow and marsh, give
mosslings a crouch and a readable landing recovery, and let wisps dip
and flare before lunging. Give a staff strike a brief contact pause and
a directional recoil on the foe, with distinct death motions for a
mossling and a wisp. Warn at the relevant screen edge when an off-screen
attack begins. Count all threats releasing attacks, including ranged,
against a two-attacker limit in ordinary fights.

In portrait, capture Wren's full face and her speaking gesture. In a
mossling pack and a mixed marsh fight, keep the active target and
lamplighter visible for three wind-ups and three dodges. Turn away
during a wind-up and confirm the warning begins before damage, then run
each pack once with light attacks alone and once with dodges and
punishes. The second approach should take fewer hits in each fight.
Check video for separate wind-up, contact and recovery beats and verify
the two deaths read with damage numbers hidden.

**Source**

Outside bar for composition (catalogue G4, Wind Waker framing and a
play camera that holds hero and foe). Cratefall R3's merged M7 and A5
notes describe a limit of two ordinary attackers, a directional
red edge arc, and separate gather, strike and recovery motions. The merge measured one attacker at level 1.

### 2. Put neighbours and lamplighters on the road

**Expected change** M1 4 → 6, M4 6 → 7, A7 5 → 7, U10 4 → 6.

**Build**

Give the Hollow three short routines. Bryony feeds her boar and checks
the stable latch, a neighbour draws water at the pond and carries it
to the inn, and Wren checks the hearth and gate lantern. Give each an
idle and a speaking gesture that fit the work, pause the walk for a
conversation, then let the person finish their task. Keep the services
reachable from their usual places. Add two named lamplighters, played
by the game, who cross the yard and take the meadow lanes. When a
snuffer puts out a fire, let one notice and walk to inspect it. A
small speech icon gets an unread badge for a directly addressed
message. Inside, offer a local channel, a short history and two
contextual replies such as asking where a fire went out or thanking
the scout. The answer should refer to the fire that actually changed.
Keep buying and selling in Marigold's two tabs.

Watch five minutes from the yard without interacting and see all three
residents change places to do work. Catch both passing lamplighters by
name, see one react to a real snuffer incident, answer the message and
check that the same character replies. Opening the drawer clears the unread
badge. Close it, buy a treat, and sell one oddment through the visible
shop controls. Confirm the items and purse change once each.

**Source**

Cratefall R3's merged M1 and U10 notes describe named simulated
adventurers who walk the square, show up at an event and answer quick
replies through a phone badge. Its media library shows them in
`docs/media/features/adventurers-p.jpg`. Resident routines and
individual idle and talk loops come from the outside bar for A7
(a WoW or GW2 hub).

### 3. Make Old Hush a fight you choose and finish

**Expected change** W5 6 → 7 after repairs, M12 6 → 7, P7 5 → 7.

**Build**

Give the Cold Hearth a quiet approach with a rest brazier, roots
framing the entrance and a clear prompt to enter Old Hush's ring.
Inside, use a dark stone floor, glowing roots and one visible hearth
to make the arena readable on a phone. Signal the dark wave at least
1.4 seconds before it hits and give the player a clear safe lane.
When the hearth catches, show the cloak peel back into a visible
opening of at least 3 seconds. Use two
readable parts to the encounter. Establish the wave and flame exchange
first, then add one round of snuffers that visibly threaten the fire.
On a clean win, let the morning spread through the root hall before
the epilogue. After the hand-in, show one completion card with level,
fires lit, places found and course medals from the save.

At level 20, walk past the approach without starting the fight, then
enter deliberately. Try one exchange by attacking through the cloak
and one by dodging and using the flame. Only the exposed opening
should pay off with full damage. Deliberately die once and retry from
the rest brazier. Then run from a fresh level-1 save using normal
player actions through all 13 chapters, win, read the final card
and Continue from the title. Check the recorded totals against the
journey and confirm that continuing keeps the defeat and hand-in.

**Source**

Cratefall R3's merged W5 note shows a deliberate entrance, a readable
tell, a boss defence broken by a player action and a real opening
afterward. The tested lethal tells ran 1.4–2.2 seconds. Nalati's
merged P7 note records both lanes starting at level 1, fighting
the final boss and seeing the completion card. Continue restored
the finished save.

### 4. Give the meadow lanes something to follow

**Expected change** G2 5 → 6, G5 6 → 7, W8 6 → 7, W9 6 → 7, W10 5 → 6
after repairs, U7 6 → 7, P1 5 → 6.

**Build**

Dress the pond-to-Stile lane, the Ford and Millrace return, and the
climb to the Archery Green as three connected stretches. Use
dew and rounded hawthorn on the meadow slope, reeds and dark wet
stone along the bog water, and pale dry turf against wind-bent trees
on the climb. Carry each treatment onto the view beyond the road so
the ground and silhouettes change as the player crosses between
them. Use one landmark at each decision point
(a gate lantern, the mill wheel, or the Green's pennants), and bound
steep edges with a low wall or hedge that reads from horseback height.
Dress the blank yard wall and Ford bank from path height as well as
from above. On the parchment map, label surface regions with their
level bands and draw the path to the tracked step through the same
landmarks. Lead to three existing finds with small physical clues,
such as bent grass toward the Stile coffer and little lantern
reflections toward a dewdrop below the weir. Let each clue be visible
from the lane and reward a detour of 10–30 seconds.

With a fresh save and the aid a new player has, follow the early story
and walk the three stretches. Check by day and at dusk that a player
can name the next landmark at each junction and follow its route on the
map. From the normal path, make one full turn at the wall and bank and
check that both hold from the sides. Find at least two of the three
secrets from their clues. Time the first 15 minutes by the game clock. Aim for a new world
notice every 20–40 seconds on average, a meaningful interaction at
least every 2 minutes, two set pieces, and no gap between notices
over 60 seconds on the guided route. Count the things
seen in the world and the activities played.

**Source**

Brasscap R2's merged G2 and G5 notes show roads with their own ground
detail and places distinguished by shape, palette and light. W8 has
finds near routes and W9 records 29 notices, 21 interactions and three
set pieces on a 15-minute route. U7 describes a dotted route on the
parchment map. Visible clues for the short detours are Mossgate's
addition. The outside W10 bar supplies the readable landmark and
protected edge at each path decision.

### 5. Give course, fight and travel one HUD

**Expected change** U3 4 → 6, U5 6 → 7, U11 5 → 6, P2 5 → 6.

**Build**

At rest, keep the minimap, waypoint, one tracker chip and the actions
needed to move and interact. Surface XP and acorns on change, then
let them fade. Let a course clock take over the tracker chip and
restore the quest step when the course ends. Use one 2.5-second toast
slot for new information. Give the medal result priority at the weir
and let the event log hold older messages. Bring up health and the
active target for a fight. Near-fire, riding, aiming and talk actions
share fixed right-thumb positions within each orientation. At most
seven touch action buttons show in combat, with a primary about 18% of the landscape screen's
height and secondary targets of at least 44 pt. Put less-used actions in the
menu. On desktop, give the existing key bar readable labels, a target
frame, a right-side tracker and a dockable chat drawer.

Measure the yard, a pack fight, aiming, riding, Wren's dialogue,
archery and the Millrace result in both phone orientations and on
desktop. Verify the positions stay fixed as context changes and that
the centre of play keeps its prompt, reticle and waypoint legible.
Trigger two alerts during a course and watch them use one toast slot
with the timer still readable. Teach movement, dodge and ranged draw
on first use. Repeat each after Continue and confirm its hint is
retired and can be found in Controls.

**Source**

The outside bar in the catalogue's U3 and P2 notes calls for
one chip, one timed toast, health in combat, fixed thumb slots and
consistent finish in close views. Cratefall R3's U5 and U11 notes supply the desktop
hotbar, chat and action-timed hints, with the HUD media showing how
an activity's needs take over the shared screen space.

## Projected scores

| Category | Reviewed | After fixes | After five borrows |
| --- | ---: | ---: | ---: |
| G | 5.67 | 5.67 | 6.17 |
| W | 6.17 | 6.50 | 6.83 |
| M | 6.33 | 6.50 | 6.92 |
| A | 6.12 | 6.12 | 6.63 |
| U | 5.10 | 5.80 | 6.50 |
| P | 5.17 | 5.50 | 6.17 |
| **Overall** | **5.76** | **6.02** | **6.53** |

| Category | Criterion changes from the merged review |
| --- | --- |
| G | G2 5 → 6, G4 5 → 6, G5 6 → 7 |
| W | W1 6 → 7 (fix), W5 5 → 6 (fix) → 7, W6 5 → 6 (fix), W8 6 → 7, W9 6 → 7, W10 4 → 5 (fix) → 6 |
| M | M1 4 → 6, M3 6 → 7 (fix), M4 6 → 7, M7 6 → 7, M9 6 → 7 (fix), M12 6 → 7 |
| A | A3 6 → 7, A5 6 → 7, A7 5 → 7 |
| U | U2 0 → 6 (fix), U3 4 → 6, U5 6 → 7, U7 6 → 7, U9 6 → 7 (fix), U10 4 → 6, U11 5 → 6 |
| P | P1 5 → 6, P2 5 → 6, P4 5 → 6 (fix), P5 6 → 7 (fix), P7 5 → 7 |

The overall is the mean of six unrounded category scores. U4 and P6
stay `?` pending an on-device play pass. W9 and P7 depend on the timed
new-save route and full level-1-to-finale run passing respectively.

## Not this round

- A zone-wide art pass on the remaining hills, quarry, cave floors and dusk lighting.
- New currency sinks, rare loot tables and late-game shop stock.
- A full balance pass on boar times, dungeon bosses and Thornring waves.
- Player accounts, live chat and networked ghosts.
- Real iPhone touch feel, Safari frame pacing and a listening pass on the audio mix.

```json
{
  "room": "Mossgate",
  "slug": "mossgate",
  "author": "codex",
  "review_sha": "3fa7f64919a847b1077499d4aa4972a02abca252",
  "fix_first": [
    "Cover the cold boot",
    "Send the player to the current objective",
    "Get the Ford and Millrace out of Gulper's leash",
    "Clear the routes and restore the camera around obstructions",
    "Make activity readouts usable",
    "Open the bounty board",
    "Get the stable and root lift working",
    "Make Lamp Oil relight",
    "Put the finale in order",
    "Restore desktop aim",
    "Give melee a reachable opening against wisps"
  ],
  "borrows": [
    {
      "title": "Frame the foe and show the opening",
      "criteria": ["G4", "M7", "A3", "A5"],
      "source": "outside"
    },
    {
      "title": "Put neighbours and lamplighters on the road",
      "criteria": ["M1", "M4", "A7", "U10"],
      "source": "Cratefall R3"
    },
    {
      "title": "Make Old Hush a fight you choose and finish",
      "criteria": ["W5", "M12", "P7"],
      "source": "Cratefall R3"
    },
    {
      "title": "Give the meadow lanes something to follow",
      "criteria": ["G2", "G5", "W8", "W9", "W10", "U7", "P1"],
      "source": "Brasscap R2"
    },
    {
      "title": "Give course, fight and travel one HUD",
      "criteria": ["U3", "U5", "U11", "P2"],
      "source": "outside"
    }
  ],
  "projected": {"G": 6.17, "W": 6.83, "M": 6.92, "A": 6.63, "U": 6.5, "P": 6.17}
}
```
