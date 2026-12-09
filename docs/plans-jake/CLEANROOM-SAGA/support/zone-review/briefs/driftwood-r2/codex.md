# Driftwood Isle · Round 2

> Written by: codex
> **State:** draft, 2026-12-08.

Reviewed SHA `dca81c89a4da23c703b4d48c9bb3ecdd11f89099`.
Overall **6.68/10**. G 7.00, W 6.92, M 7.00, A 6.50, U 7.00,
P 5.67. The weakest categories are polish, animation and world
content, in that order. Combat fairness and the unfinished story run
have the most leverage on whether the zone is fun to finish.
[Round 2 merged review](../../cleanroom-driftwood-r2/REVIEW.md)

## Fix first

1. **Give the Drowned Court a route.** The chart and tracker send
   players across the Dry Deep floor toward an entrance that can only
   be reached from above. Guide them to a working ascent, then by sea
   toward Last Light to a marked dive directly over the Trench, then
   down to the Sunken Palace. Show the current leg in the tracker
   and on the matching chart layer. From the Forge Riser after the quest
   updates, follow those cues to trigger entry without outside help.
2. **Make the throne sockets usable.** Approaching the Throne of
   Tides stalls before the sockets. Give the dais a walkable approach
   and a clear standing spot for the shard prompt. From the previous
   story objective, walk to the dais by the marked route, set the
   shards and reach the next step without a jump or a rescue.
3. **Reach Fitch and clear stale objectives.** The Dark Lamp can
   point up a rock face, Fitch can wait on his cottage roof outside
   talk range, and tracker text can lag a hand-in or name the wrong
   pickup. Test The Dark Lamp from the landing through hand-in at two
   points in Fitch's routine, using the marked footpath and reaching
   Talk both times. Check the boat quest and the pest objective as
   well. The tracker and journal should name the active pickup or
   target area as soon as the objective changes.
4. **Retune the two late bosses.** At level 18 the Pearl Warden and
   at level 20 Old Hunger demand near-perfect dodging and a strong
   loadout. Tune health, damage and recovery around a weapon earned
   or clearly offered on the story route and a stock of at most six
   coconuts obtainable on that route. At each level, an input-only
   bot that evades about six in ten warned attacks should clear at
   least two of three fresh encounter attempts, aiming for 90–150 s
   of active fighting per clear.
5. **Give players control during threats.** Old Hunger can slam a
   player held seated on the throne, and the Warden can strike before
   a player can follow it up or down. Hand back movement and camera
   control before the first warning at the throne. At the Palace,
   give the player time to reach safe depth from either end of the
   fighting space. Check each transition in portrait and landscape.
   The entire warning and a usable escape fit before damage.
6. **Make the first plank and meadow attacks fair.** Old Pincer can
   aggro a fresh player reaching for the boat plank, three crabs can
   attack on the stair, and gull reinforcements can pile on from
   outside the melee plane. Move Pincer's aggro off the required
   path and signpost an optional approach with a readable level and
   threat marker. Allow one active attack on the player at a time on
   the starter path and at most two elsewhere, counting adds and the
   boss together. Show an edge warning for attacks outside the view and
   align real damage with the visible warning and solid cover. Walk
   the plank route twice at level 1 and sample a stair pull, a gull
   wave, Pincer's crush behind cover and a Warden add cycle.
7. **Keep the Sandpiper moving at low tide.** It repeatedly beaches
   on the Stepping Sands and Port Barnacle approaches. Mark a deep
   channel from the water on each approach, with a prompt to back
   off or refloat promptly when grounding is intentional. Sail both
   channels at high and low tide. Deliberately beach once at each
   landing and regain steerage within five seconds of acting.
8. **Clear the shore, stair and Deep snags.** Smooth the dock and
   wade-to-walk joins and the lip from the lookout stair to the deck.
   Clear the wedges behind the camp shack, near the Forge Riser and
   on the quest route through the Shell Dunes pit. Cross each
   affected leg in both directions using ordinary movement. Check
   both tides at shore joins and try entering and leaving the pit
   while tracking its quest. Cross without wedging, repeated inputs
   or a trip to camp.
9. **Repair view and screen failures.** The play camera clips into
   the hero or nearby props and can get pinned staring into rock.
   Walk and turn at the camp shack, lookout base, Deep rock faces
   and throne props, and approach the lighthouse cliff underwater.
   Check for a clear view at each spot, including the underwater
   terrain seams. At phone-width with mouse controls, open Nana's
   quest offer and the bag and trigger a hint. The choices remain
   tappable and all text and item details fit the screen.

**Done when** a fresh level-1 player gets the boat and reaches the
next band with a fitting or earned upgrade in the first 15 minutes,
then follows the normal story to the Tide Crown completion card.
Log one death and restart, one save and continue, and the return to
play after Keep exploring. Use ordinary inputs and earned gear and
supplies throughout.

## Five borrows

### 1. Make the late bosses show their openings

W5 6 → 7, M7 6 → 7 after the fairness fixes, A5 6 → 7.

**Build.** Give the Pearl Warden and Old Hunger one clearly posed
opening per existing phase. The Warden fans its fins before its lunge,
then stalls at a reachable depth with its plated gills spread. In Old
Hunger's rim phase, a tentacle rears back then catches on the stone
rim; after the flood, the angler turns broadside with its eye exposed
after a missed charge. Give each big swing at least 1.4 s of visible
body tell and each opening 2–3 s to land a counter. The floor cue
and the body should agree about when and where the hit lands. Carry
the pose-to-impact timing into a scuttler pinch and a gull dive so
the rule reads from the start. In portrait, record a dodge followed
by an ordinary punish in every phase and verify that a player who
just attacks through the big hits loses.

**Source.** Cratefall R3 makes its final fight a deliberate entry,
with three named phases and visibly punishable recoveries. The merged
W5 and A5 notes record 1.4–2.2 s tells on the killing blows and a
competent clear. Its 10 s portrait clip shows a 2.6 s punish window
that can visibly topple the boss. See
`showcase-zone-clean-room/docs/media/clips/titan-fist.mp4` (reviewed
`f565b754b7a8`, media `17710a1`).
[Cratefall R3 merged review](../../cleanroom-cratefall-r3/REVIEW.md)

### 2. Dress the route under the held-up sea

G2 6 → 7, P2 6 → 7.

**Build.** Give four legs or rooms a distinct large shape and a
small set of details visible at play distance. Lead from Lanternroot
toward the Forge Riser with shell lamps and the silhouettes of
ceiling roots, then bring up warm vent light at the Forge. Break the
Trench descent into three readable bands with overhanging shelves
and life gathered around them. Frame the Sunken Palace approach
with two ranks of carved, coral-grown columns and give the floor
and walls separate values so swimmers read at fight depth. Dress the
Maelstrom Keep with battered moorings and salt-streaked stone around
Maw's fighting ground. Keep sightlines and dodge lanes clear.
Capture an arrival, a point-blank view and a backward view at all
four, in portrait with the play camera. Each needs a readable
landmark and finished surfaces at both ranges.

**Source.** Mossgate R3's G2 and P2 notes show the density of its
settlements and roads at walking scale. Borders, coursed stone,
waymarks and small signs of use repeat across places in one style.
See `mossgate-clean-room/docs/media/zone/hollow-from-above-p.jpg`
for dressing around the roads and pond (reviewed `ae09fae`, media
`7d734bd`).
[Mossgate R3 merged review](../../cleanroom-mossgate-r3/REVIEW.md)

### 3. Put the next sight on the crossing

W9 6 → 7.

**Build.** Place eight chances to spot something new across three
legs after the first launch, between the Stepping Sands, Lighthouse
Rock and Stiltwick. Spread them along the marked channel, landings
and shore path. Use five sights or reveals, such as a reef shelf
showing below the shoal stakes, flying fish cutting across the bow
or a sail appearing through the pilings. Give three spots a short action
you can see from the route, such as sounding the shoal from a
mooring, reading a tide mark below the lighthouse or pulling a
drifting bottle off a line. Plan a safe look or landing every few
beats. Time two fresh 15-minute runs with different starting tides.
Target 20–40 s per new notice on average, a meaningful interaction
every 1–2 minutes and 1–3 set pieces per run. From minute five
onward keep any empty stretch under 75 s of movement. Count a sight once
and time by the game clock.

**Source.** Mossgate R3 spreads sightings, short actions, views and
larger reveals across its opening walk. Its merged W9 logs record
24 notices in 833 s and 39 in 900 s on different routes. The 6 s
portrait clip shows one action leading straight to a visible
change. See `mossgate-clean-room/docs/media/clips/light-a-brazier.mp4`
(reviewed `ae09fae`, media `7d734bd`).
[Mossgate R3 timings](../../cleanroom-mossgate-r3/REVIEW.md#w9-timings)

### 4. Frame the play camera from road to arena

G4 6 → 7, P3 6 → 7, P4 6 → 7 after the collision fixes.

**Build.** Give the camp-to-meadow path, lighthouse climb, port
landing and Palace approach one view each that reveals the next
landmark at normal walking or swimming height. Ease the follow
camera inward before it hits a wall and restore distance smoothly
when clear. At fight range keep the hero and the next threat or its
warning readable. Dress the backs and undersides exposed as the
player rounds the lookout, quay and Palace columns. At all four
approaches walk both ways and circle each landmark through four
headings at close and normal follow distance. Repeat in portrait and
landscape, and do one melee lap each at the Keep, Palace and throne.
Check for steady framing, readable warnings and finished return views.

**Source.** Outside bar, the catalogue's G4 and P4. Wind Waker
frames a landmark from the road and edge. The PS5-feel notes call
for a camera that pulls in before rock, and Jake's orbit check
asks the same scene to hold around the full turn.
[Catalogue composition](../../CATALOGUE.md#g4-composition) and
[physics](../../CATALOGUE.md#p4-physics-works).

### 5. Give steps, hits and hand-ins weight

A2 6 → 7, A3 6 → 7, A7 6 → 7.

**Build.** Give the castaway a planted first step, a distinct brake
and a weight shift when reversing. Check foot contact as the hero
starts, turns and stops on the meadow grade and joins the lookout
deck. Make the driftwood sword finisher and the anchor heavy sell
contact with a short hit pause and a creature flinch aligned to the
impact. A swing through air should continue through at speed.
Give Nana, Pip and Fitch one work idle and one distinct hand-in
reaction apiece, such as Nana lowering her kettle, Pip straightening
the bounty ledger or Fitch lifting a shutter to check the lamp.
Record a start-turn-stop sequence on each slope, a hit and a miss
for both weapons, and an approach and hand-in for each giver in
portrait. The weight shifts and reactions should read at normal
speed.

**Source.** Mossgate R3's A2, A3 and A7 notes show clear starts and
stops, short hit pauses and stagger, and pose changes at hand-in.
Its 6 s greatsword clip shows a charged hit and a whiff in one take.
See `mossgate-clean-room/docs/media/clips/greatsword.mp4` (reviewed
`ae09fae`, media `7d734bd`).
[Mossgate R3 merged review](../../cleanroom-mossgate-r3/REVIEW.md)

## Projected scores

These are estimates contingent on the checks above. U4 and P6
remain `?` pending real-phone evidence. Average the scored criteria
within each category, then the six category means.

| Category | Reviewed | After fixes | After borrows |
| --- | ---: | ---: | ---: |
| G | 7.00 | 7.00 | 7.33 |
| W | 6.92 | 7.08 | 7.25 |
| M | 7.00 | 7.25 | 7.33 |
| A | 6.50 | 6.50 | 7.00 |
| U | 7.00 | 7.10 | 7.10 |
| P | 5.67 | 6.50 | 7.00 |
| **Overall** | **6.68** | **6.91** | **7.17** |

- G2 and G4 each 6 → 7 from borrows.
- W10 5 → 7 from fixes. W5 and W9 each 6 → 7 from borrows.
- M6 and M12 each 6 → 7 from fixes. M7 5 → 6 from fixes, then
  6 → 7 from the boss borrow.
- A2, A3, A5 and A7 each 6 → 7 from borrows.
- U9 6 → 7 from fixes.
- P4 5 → 6 from fixes, then 6 → 7 from the camera borrow. P5 6 → 7
  and P7 4 → 7 from fixes. P2 and P3 each 6 → 7 from borrows.

P7 gets the larger jump only once a complete fresh run is recorded.
M12 needs a fresh player verdict after the ending.

Round 1 work still open and covered above includes the meadow and
lookout approaches, access to Fitch, the attack cap, camera
collision, channel marking, refloating and the fresh ending run.

## Not this round

- R1's broader quiet HUD is still open in mouse mode. HP, chat and
  competing chips need a separate pass.
- R1's fitting catalogue is still partial. The new review saw an
  early buy and little late spending pressure. Defer economy changes.
- R1's exact Ghost Tide rescue, talk pausing and closing on death,
  settlement storm and chase boundaries, and Marigold escape and
  pirate boarding are unverified in the fresh review.
- Defer kills-only leveling, grey low-level quest marks, and a
  retune of the endgame echoes.

```json
{
  "room": "Driftwood",
  "slug": "driftwood",
  "author": "codex",
  "review_sha": "dca81c89a4da23c703b4d48c9bb3ecdd11f89099",
  "fix_first": [
    "Give the Drowned Court a route",
    "Make the throne sockets usable",
    "Reach Fitch and clear stale objectives",
    "Retune the two late bosses",
    "Give players control during threats",
    "Make the first plank and meadow attacks fair",
    "Keep the Sandpiper moving at low tide",
    "Clear the shore, stair and Deep snags",
    "Repair view and screen failures"
  ],
  "borrows": [
    {
      "title": "Make the late bosses show their openings",
      "criteria": ["W5", "M7", "A5"],
      "source": "Cratefall R3"
    },
    {
      "title": "Dress the route under the held-up sea",
      "criteria": ["G2", "P2"],
      "source": "Mossgate R3"
    },
    {
      "title": "Put the next sight on the crossing",
      "criteria": ["W9"],
      "source": "Mossgate R3"
    },
    {
      "title": "Frame the play camera from road to arena",
      "criteria": ["G4", "P3", "P4"],
      "source": "outside"
    },
    {
      "title": "Give steps, hits and hand-ins weight",
      "criteria": ["A2", "A3", "A7"],
      "source": "Mossgate R3"
    }
  ],
  "projected": {"G": 7.33, "W": 7.25, "M": 7.33, "A": 7.00, "U": 7.10,
                "P": 7.00}
}
```
